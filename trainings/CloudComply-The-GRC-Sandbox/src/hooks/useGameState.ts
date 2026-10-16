import { useState, useEffect, useCallback } from 'react';
import { playSuccessChime, playLevelCompleteChime } from '../audio';
import { GameState, AuditLog } from '../types';

const STORAGE_KEY = 'cloudcomply_game_state';

const defaultState: GameState = {
  activeScenario: 'The Unsecured S3 Bucket',
  scenarioStatus: 'idle',
  scenarioStartTime: null,
  scenarioEndTime: null,
  complianceScores: {
    soc2: 64,
    hipaa: 78,
    iso27001: 52,
  },
  vulnerabilities: [
    { id: 'vuln-1', title: 'Public Read Access on S3 Bucket legacy-logs-01', severity: 'Critical', status: 'Discovered' },
    { id: 'vuln-2', title: 'Unencrypted RDS Instance legacy-db-v1', severity: 'High', status: 'Discovered' },
    { id: 'vuln-3', title: 'Excessive permissions on IAM role executor-test', severity: 'Medium', status: 'Discovered' }
  ],
  tasks: [
    { id: 'task-1', title: 'Review Initial Architecture Diagram', completed: true, frameworks: ['ISO 27001'] },
    { id: 'task-2', title: 'Identify S3 Data Exposure', completed: true, frameworks: ['SOC 2', 'HIPAA'] },
    { id: 'task-3', title: 'Apply Service Control Policy', completed: false, frameworks: ['SOC 2', 'ISO 27001'] }
  ],
  sessionPoints: 14250,
  auditLogs: [
    { id: 'log-1', timestamp: new Date(Date.now() - 3600000).toISOString(), actor: 'SYSTEM', action: 'SCAN_COMPLETE', detail: 'Automated vulnerability scan completed.', status: 'info' }
  ],
  scenarioHistory: [],
  badges: [
    {
      id: 'early-adopter',
      name: 'Early Adopter',
      description: 'Joined the CloudComply GRC Sandbox beta.',
      icon: 'star',
      earnedAt: Date.now()
    }
  ],
  difficulty: 'Medium',
};

export function useGameState() {
  const [state, setState] = useState<GameState>(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      if (item) {
        const parsed = JSON.parse(item);
        return {
          ...defaultState,
          ...parsed,
          auditLogs: parsed.auditLogs || defaultState.auditLogs,
          scenarioHistory: parsed.scenarioHistory || [],
          badges: parsed.badges || defaultState.badges,
          scenarioStatus: parsed.scenarioStatus || defaultState.scenarioStatus,
          scenarioStartTime: parsed.scenarioStartTime !== undefined ? parsed.scenarioStartTime : defaultState.scenarioStartTime,
          scenarioEndTime: parsed.scenarioEndTime !== undefined ? parsed.scenarioEndTime : defaultState.scenarioEndTime,
        };
      }
      return defaultState;
    } catch (error) {
      console.error('Error reading from localStorage', error);
      return defaultState;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(new CustomEvent('save-state'));
    } catch (error) {
      console.error('Error writing to localStorage', error);
    }
  }, [state]);

  const updateState = useCallback((updates: Partial<GameState>) => {
    setState(prev => ({ ...prev, ...updates }));
  }, []);

  const completeTask = useCallback((taskId: string) => {
    playSuccessChime();
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === taskId ? { ...t, completed: true } : t),
      sessionPoints: prev.sessionPoints + 150,
    }));
  }, []);

  const remediateVulnerability = useCallback((vulnId: string) => {
    playSuccessChime();
    setState(prev => {
      const updatedVulns = prev.vulnerabilities.map(v => 
        v.id === vulnId ? { ...v, status: 'Remediated' as const } : v
      );
      
      const isAlreadyRemediated = prev.vulnerabilities.find(v => v.id === vulnId)?.status === 'Remediated';
      if (isAlreadyRemediated) return prev;

      return {
        ...prev,
        vulnerabilities: updatedVulns,
        sessionPoints: prev.sessionPoints + 450,
        complianceScores: {
           soc2: Math.min(100, (prev.complianceScores.soc2 || 0) + 8),
           hipaa: Math.min(100, (prev.complianceScores.hipaa || (prev.complianceScores as any).hipaa || 0) + 4),
           iso27001: Math.min(100, (prev.complianceScores.iso27001 || 0) + 6),
        }
      };
    });
  }, []);
  
  const startScenario = useCallback((scenarioId: string, difficulty?: 'Easy' | 'Medium' | 'Hard') => {
    setState(prev => {
      const selectedDifficulty = difficulty || prev.difficulty;
      if (scenarioId === 'onboarding-crisis') {
        return {
          ...prev,
          difficulty: selectedDifficulty,
          activeScenario: 'The Onboarding Crisis',
          scenarioStatus: 'in-progress',
          scenarioStartTime: Date.now(),
          scenarioEndTime: null,
          complianceScores: {
            soc2: 45,
            hipaa: 55,
            iso27001: 30,
          },
          vulnerabilities: [
            { id: 'vuln-mfa-admin', title: 'MFA not enforced for Global Administrators', severity: 'Critical', status: 'Discovered' },
            { id: 'vuln-legacy-auth', title: 'Legacy Authentication is enabled', severity: 'High', status: 'Discovered' }
          ],
          tasks: selectedDifficulty === 'Easy' ? [
            { id: 'task-audit-mfa', title: 'Run automated audit script', completed: false, frameworks: ['SOC 2 (CC6.1)'] },
            { id: 'task-enforce-mfa', title: 'Apply automated MFA fix', completed: false, frameworks: ['SOC 2', 'ISO 27001 (A.9.4.2)'] }
          ] : selectedDifficulty === 'Medium' ? [
            { id: 'task-audit-mfa', title: 'Audit MFA status for administrators', completed: false, frameworks: ['SOC 2 (CC6.1)'] },
            { id: 'task-enforce-mfa', title: 'Enforce MFA via Conditional Access', completed: false, frameworks: ['SOC 2', 'ISO 27001 (A.9.4.2)'] }
          ] : [
            { id: 'task-audit-mfa', title: 'Conduct deep-dive forensic audit', completed: false, frameworks: ['SOC 2 (CC6.1)'] },
            { id: 'task-enforce-mfa', title: 'Implement strict MFA policies', completed: false, frameworks: ['SOC 2', 'ISO 27001 (A.9.4.2)'] }
          ],
          sessionPoints: prev.sessionPoints,
          auditLogs: [
            { id: `log-${Date.now()}`, timestamp: new Date().toISOString(), actor: 'SYSTEM', action: 'SCENARIO_STARTED', detail: 'The Onboarding Crisis initialized.', status: 'info' },
            ...prev.auditLogs
          ]
        };
      } else if (scenarioId === 'leaky-pipeline') {
        return {
          ...prev,
          difficulty: selectedDifficulty,
          activeScenario: 'The Leaky Pipeline',
          scenarioStatus: 'in-progress',
          scenarioStartTime: Date.now(),
          scenarioEndTime: null,
          complianceScores: {
            soc2: 60,
            hipaa: 65,
            iso27001: 50,
          },
          vulnerabilities: [
            { id: 'vuln-s3-public', title: 'S3 Bucket legacy-logs-01 has public READ access', severity: 'Critical', status: 'Discovered' },
            { id: 'vuln-exposed-key', title: 'Hardcoded API key exposed in CI/CD logs', severity: 'Critical', status: 'Discovered' }
          ],
          tasks: selectedDifficulty === 'Easy' ? [
            { id: 'task-s3-audit', title: 'Pause pipeline and notify team', completed: false, frameworks: ['HIPAA', 'SOC 2'] },
            { id: 'task-s3-remediate', title: 'Remediate S3 Public Access', completed: false, frameworks: ['SOC 2 (CC6.6)', 'HIPAA'] },
            { id: 'task-key-remediate', title: 'Revoke exposed API key', completed: false, frameworks: ['ISO 27001 (A.9.2.4)'] }
          ] : selectedDifficulty === 'Medium' ? [
            { id: 'task-s3-audit', title: 'Identify public buckets and review CI/CD logs', completed: false, frameworks: ['HIPAA', 'SOC 2'] },
            { id: 'task-s3-remediate', title: 'Remediate S3 Public Access', completed: false, frameworks: ['SOC 2 (CC6.6)', 'HIPAA'] },
            { id: 'task-key-remediate', title: 'Revoke and rotate exposed API key', completed: false, frameworks: ['ISO 27001 (A.9.2.4)'] }
          ] : [
            { id: 'task-s3-audit', title: 'Shut down CI/CD environment', completed: false, frameworks: ['HIPAA', 'SOC 2'] },
            { id: 'task-s3-remediate', title: 'Remediate S3 Public Access', completed: false, frameworks: ['SOC 2 (CC6.6)', 'HIPAA'] },
            { id: 'task-key-remediate', title: 'Revoke and rotate exposed API key', completed: false, frameworks: ['ISO 27001 (A.9.2.4)'] }
          ],
          sessionPoints: prev.sessionPoints,
          auditLogs: [
            { id: `log-${Date.now()}`, timestamp: new Date().toISOString(), actor: 'SYSTEM', action: 'SCENARIO_STARTED', detail: 'The Leaky Pipeline initialized.', status: 'info' },
            ...prev.auditLogs
          ]
        };
      } else if (scenarioId === 'iac-compliance') {
        return {
          ...prev,
          difficulty: selectedDifficulty,
          activeScenario: 'The Insecure IaC Template',
          scenarioStatus: 'in-progress',
          scenarioStartTime: Date.now(),
          scenarioEndTime: null,
          complianceScores: {
            soc2: 50,
            hipaa: 60,
            iso27001: 55,
          },
          vulnerabilities: [
            { id: 'vuln-iac-public', title: 'Infrastructure template allows public access', severity: 'Critical', status: 'Discovered' },
            { id: 'vuln-iac-encryption', title: 'Storage bucket missing encryption at rest', severity: 'High', status: 'Discovered' }
          ],
          tasks: selectedDifficulty === 'Easy' ? [
            { id: 'task-iac-public', title: 'Ask for an extension to fix compliance issues', completed: false, frameworks: ['SOC 2 (CC6.6)'] },
            { id: 'task-iac-encryption', title: 'Enable encryptionAtRest in IaC template', completed: false, frameworks: ['HIPAA', 'ISO 27001 (A.10.1.1)'] }
          ] : selectedDifficulty === 'Medium' ? [
            { id: 'task-iac-public', title: 'Disable publicAccess in IaC template', completed: false, frameworks: ['SOC 2 (CC6.6)'] },
            { id: 'task-iac-encryption', title: 'Enable encryptionAtRest in IaC template', completed: false, frameworks: ['HIPAA', 'ISO 27001 (A.10.1.1)'] }
          ] : [
            { id: 'task-iac-public', title: 'Block release and mandate security review', completed: false, frameworks: ['SOC 2 (CC6.6)'] },
            { id: 'task-iac-encryption', title: 'Enable encryptionAtRest in IaC template', completed: false, frameworks: ['HIPAA', 'ISO 27001 (A.10.1.1)'] }
          ],
          sessionPoints: prev.sessionPoints,
          auditLogs: [
            { id: `log-${Date.now()}`, timestamp: new Date().toISOString(), actor: 'SYSTEM', action: 'SCENARIO_STARTED', detail: 'The Insecure IaC Template initialized.', status: 'info' },
            ...prev.auditLogs
          ]
        };
      } else if (scenarioId === 'compromised-vendor') {
        return {
          ...prev,
          difficulty: selectedDifficulty,
          activeScenario: 'The Compromised Vendor',
          scenarioStatus: 'in-progress',
          scenarioStartTime: Date.now(),
          scenarioEndTime: null,
          complianceScores: {
            soc2: 40,
            hipaa: 45,
            iso27001: 50,
          },
          vulnerabilities: [
            { id: 'vuln-vendor-oauth', title: 'Active OAuth tokens for compromised vendor (AnalyticsPro)', severity: 'Critical', status: 'Discovered' }
          ],
          tasks: selectedDifficulty === 'Easy' ? [
            { id: 'task-list-oauth', title: 'Monitor vendor connection', completed: false, frameworks: ['SOC 2', 'ISO 27001'] },
            { id: 'task-revoke-oauth', title: 'Revoke tokens for compromised vendor', completed: false, frameworks: ['SOC 2', 'ISO 27001'] },
            { id: 'task-admin-actions', title: 'Complete administrative incident response', completed: false, frameworks: ['SOC 2 (CC7.3)', 'HIPAA'] }
          ] : selectedDifficulty === 'Medium' ? [
            { id: 'task-list-oauth', title: 'Identify active OAuth connections', completed: false, frameworks: ['SOC 2', 'ISO 27001'] },
            { id: 'task-revoke-oauth', title: 'Temporarily revoke tokens for compromised vendor', completed: false, frameworks: ['SOC 2', 'ISO 27001'] },
            { id: 'task-admin-actions', title: 'Complete administrative incident response', completed: false, frameworks: ['SOC 2 (CC7.3)', 'HIPAA'] }
          ] : [
            { id: 'task-list-oauth', title: 'Assume full compromise and initiate lockdown', completed: false, frameworks: ['SOC 2', 'ISO 27001'] },
            { id: 'task-revoke-oauth', title: 'Revoke tokens for compromised vendor', completed: false, frameworks: ['SOC 2', 'ISO 27001'] },
            { id: 'task-admin-actions', title: 'Complete administrative incident response', completed: false, frameworks: ['SOC 2 (CC7.3)', 'HIPAA'] }
          ],
          sessionPoints: prev.sessionPoints,
          auditLogs: [
            { id: `log-${Date.now()}`, timestamp: new Date().toISOString(), actor: 'SYSTEM', action: 'SCENARIO_STARTED', detail: 'The Compromised Vendor initialized.', status: 'info' },
            ...prev.auditLogs
          ]
        };
      } else if (scenarioId === 'ransomware-outbreak') {
        return {
          ...prev,
          difficulty: selectedDifficulty,
          activeScenario: 'Ransomware Outbreak',
          scenarioStatus: 'in-progress',
          scenarioStartTime: Date.now(),
          scenarioEndTime: null,
          complianceScores: {
            soc2: 30,
            hipaa: 20,
            iso27001: 25,
          },
          vulnerabilities: [
            { id: 'vuln-ransomware-active', title: 'Active Ransomware encrypting DB cluster', severity: 'Critical', status: 'Discovered' }
          ],
          tasks: selectedDifficulty === 'Easy' ? [
            { id: 'task-isolate-network', title: 'Use the automated containment tool', completed: false, frameworks: ['ISO 27001', 'SOC 2'] },
            { id: 'task-restore-backup', title: 'Initiate restoration from cold backups', completed: false, frameworks: ['HIPAA', 'SOC 2'] }
          ] : selectedDifficulty === 'Medium' ? [
            { id: 'task-isolate-network', title: 'Manually isolate the affected subnets', completed: false, frameworks: ['ISO 27001', 'SOC 2'] },
            { id: 'task-restore-backup', title: 'Initiate restoration from cold backups', completed: false, frameworks: ['HIPAA', 'SOC 2'] }
          ] : [
            { id: 'task-isolate-network', title: 'Pull the plug on the entire data center', completed: false, frameworks: ['ISO 27001', 'SOC 2'] },
            { id: 'task-restore-backup', title: 'Initiate restoration from cold backups', completed: false, frameworks: ['HIPAA', 'SOC 2'] }
          ],
          sessionPoints: prev.sessionPoints,
          auditLogs: [
            { id: `log-${Date.now()}`, timestamp: new Date().toISOString(), actor: 'SYSTEM', action: 'SCENARIO_STARTED', detail: 'Ransomware Outbreak initialized.', status: 'info' },
            ...prev.auditLogs
          ]
        };
      }
      return prev;
    });
  }, []);

  const completeScenario = useCallback(() => {
    playLevelCompleteChime();
    setState(prev => {
      const endTime = Date.now();
      
      const slaMinutes = prev.difficulty === 'Hard' ? 5 : prev.difficulty === 'Medium' ? 15 : 25;
      const pointsMultiplier = prev.difficulty === 'Hard' ? 2 : prev.difficulty === 'Medium' ? 1.5 : 1;
      
      const isWithinSla = prev.scenarioStartTime && (endTime - prev.scenarioStartTime <= slaMinutes * 60 * 1000);
      
      const newScores = isWithinSla ? {
        soc2: Math.min(100, (prev.complianceScores.soc2 || 0) + 15),
        hipaa: Math.min(100, (prev.complianceScores.hipaa || (prev.complianceScores as any).hipaa || 0) + 15),
        iso27001: Math.min(100, (prev.complianceScores.iso27001 || 0) + 15),
      } : prev.complianceScores;

      const bonusLog = isWithinSla ? [{
        id: `log-${Date.now()}-bonus`,
        timestamp: new Date().toISOString(),
        actor: 'SYSTEM',
        action: 'SLA_ACHIEVED',
        detail: `Remediation completed within ${slaMinutes}-minute SLA. Perfect score bonus awarded!`,
        status: 'success' as const
      }] : [];


      const newBadges = [...(prev.badges || [])];
      let earnedNewBadge = false;

      // Check Speed Demon badge
      if (isWithinSla && !newBadges.find(b => b.id === 'speed-demon')) {
        newBadges.push({
          id: 'speed-demon',
          name: 'Speed Demon',
          description: 'Completed a scenario within the 15-minute SLA.',
          icon: 'zap',
          earnedAt: Date.now()
        });
        earnedNewBadge = true;
      }

      // Check Scenario Specific Badges
      if (prev.activeScenario === 'The Onboarding Crisis' && !newBadges.find(b => b.id === 'mfa-champion')) {
        newBadges.push({
          id: 'mfa-champion',
          name: 'Identity Defender',
          description: 'Secured Azure AD by enforcing MFA policies.',
          icon: 'shield',
          earnedAt: Date.now()
        });
        earnedNewBadge = true;
      }
      
      if (prev.activeScenario === 'The Leaky Pipeline' && !newBadges.find(b => b.id === 'secret-keeper')) {
        newBadges.push({
          id: 'secret-keeper',
          name: 'Secret Keeper',
          description: 'Successfully revoked and remediated exposed API keys.',
          icon: 'lock',
          earnedAt: Date.now()
        });
        earnedNewBadge = true;
      }

      if (prev.activeScenario === 'The Compromised Vendor' && !newBadges.find(b => b.id === 'vendor-slayer')) {
        newBadges.push({
          id: 'vendor-slayer',
          name: 'Vendor Slasher',
          description: 'Revoked rogue OAuth tokens from a third-party vendor.',
          icon: 'award',
          earnedAt: Date.now()
        });
        earnedNewBadge = true;
      }
      
      if (prev.activeScenario === 'Ransomware Outbreak' && !newBadges.find(b => b.id === 'ransomware-hero')) {
        newBadges.push({
          id: 'ransomware-hero',
          name: 'Ransomware Hero',
          description: 'Successfully mitigated a ransomware attack and restored data.',
          icon: 'shield',
          earnedAt: Date.now()
        });
        earnedNewBadge = true;
      }

      if (earnedNewBadge) {
        bonusLog.push({
          id: `log-${Date.now()}-badge`,
          timestamp: new Date().toISOString(),
          actor: 'SYSTEM',
          action: 'BADGE_EARNED',
          detail: 'You have earned a new badge!',
          status: 'success'
        });
      }

      const pointsEarned = Math.floor((isWithinSla ? 1000 : 500) * pointsMultiplier);

      return {
        ...prev,
        badges: newBadges,
        scenarioStatus: 'completed',
        scenarioEndTime: endTime,
        complianceScores: newScores,
        sessionPoints: prev.sessionPoints + pointsEarned,
        scenarioHistory: [
          {
            id: `hist-${Date.now()}`,
            scenarioName: prev.activeScenario || 'Unknown Scenario',
            startTime: prev.scenarioStartTime || Date.now(),
            endTime: endTime,
            durationMs: endTime - (prev.scenarioStartTime || Date.now()),
            finalScores: newScores,
            pointsEarned: pointsEarned,
          },
          ...prev.scenarioHistory
        ],
        auditLogs: [
          {
            id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date().toISOString(),
            actor: 'SYSTEM',
            action: 'SCENARIO_COMPLETED',
            detail: `${prev.activeScenario} completed successfully.`,
            status: 'success'
          },
          ...bonusLog,
          ...prev.auditLogs
        ]
      };
    });
  }, []);

  const addAuditLog = useCallback((log: Omit<AuditLog, 'id' | 'timestamp'>) => {
    setState(prev => ({
      ...prev,
      auditLogs: [
        {
          ...log,
          id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          timestamp: new Date().toISOString()
        },
        ...prev.auditLogs
      ]
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(defaultState);
  }, []);

  return {
    state,
    updateState,
    completeTask,
    remediateVulnerability,
    startScenario,
    completeScenario,
    resetProgress,
    addAuditLog
  };
}
