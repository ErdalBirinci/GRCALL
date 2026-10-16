/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  FileText, 
  AlertTriangle,
  Lightbulb, 
  CheckSquare, 
  Settings,
  Bell,
  Menu,
  BookOpen
} from 'lucide-react';
import { useGameState } from './hooks/useGameState';

import { Terminal } from './components/Terminal';
import { ComplianceDashboard } from './components/ComplianceDashboard';
import { ComplianceHeatmap } from './components/ComplianceHeatmap';
import { ScenarioModal } from './components/ScenarioModal';
import { JsonEditor } from './components/JsonEditor';
import { ActionOverlay } from './components/ActionOverlay';
import { RemediationChecklist } from './components/RemediationChecklist';
import { RiskExplorer } from './components/RiskExplorer';
import { AuditLogViewer } from './components/AuditLogViewer';
import { AfterActionReport } from './components/AfterActionReport';
import { FinalAuditReport } from './components/FinalAuditReport';
import { PipelineLogs } from './components/PipelineLogs';
import { RandomAuditEvent, AuditEventData } from './components/RandomAuditEvent';
import { IncidentResponseTree } from './components/IncidentResponseTree';
import { SlaTimer } from './components/SlaTimer';
import { CheckCircle2 } from 'lucide-react';
import { Tooltip } from './components/Tooltip';
import { GrcKnowledgeBase } from './components/GrcKnowledgeBase';
import { ControlMatrixView } from './components/ControlMatrixView';
import { ScenarioHistory } from './components/ScenarioHistory';
import { BadgesDisplay } from './components/BadgesDisplay';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scenarioModalOpen, setScenarioModalOpen] = useState(false);
  const [knowledgeBaseOpen, setKnowledgeBaseOpen] = useState(false);
  const [selectedScenarioId, setSelectedScenarioId] = useState('onboarding-crisis');
  const [activeMainView, setActiveMainView] = useState<'dashboard' | 'matrix' | 'risk-explorer'>('dashboard');
  const [activeTab, setActiveTab] = useState<'terminal' | 'editor' | 'logs'>('terminal');
  const [toast, setToast] = useState<{ visible: boolean; message: string } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hasTriggeredAuditEvent, setHasTriggeredAuditEvent] = useState(false);
  const [activeAuditEvent, setActiveAuditEvent] = useState<AuditEventData | null>(null);


  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const handleSave = () => {
      setIsSaving(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setIsSaving(false), 1500);
    };
    window.addEventListener('save-state', handleSave);
    return () => {
      window.removeEventListener('save-state', handleSave);
      clearTimeout(timeout);
    };
  }, []);

  
  const { state, remediateVulnerability, startScenario, completeScenario, addAuditLog, completeTask } = useGameState();

  const [overlayData, setOverlayData] = useState({ show: false, text: '', color: 'yellow' as any });

  const handleRemediate = (vulnId: string) => {
    remediateVulnerability(vulnId);
    setOverlayData({
      show: true,
      text: ["FIXED!", "SECURED!", "ZAP!", "POW!"][Math.floor(Math.random() * 4)],
      color: ["yellow", "cyan", "pink"][Math.floor(Math.random() * 3)] as any
    });
  };

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (state.activeScenario === 'The Insecure IaC Template' && state.scenarioStatus === 'in-progress' && !hasTriggeredAuditEvent) {
      timeout = setTimeout(() => {
         setActiveAuditEvent({
            id: 'shadow-it',
            title: 'Compliance Alert: Shadow IT Detected',
            description: 'The endpoint agent has detected a new unapproved SaaS application (CloudSync-Free) being used by the Marketing team to share files.',
            options: [
              { id: 'ignore', label: 'Ignore Alert', isCorrect: false, feedback: 'Ignoring Shadow IT violates SOC 2 CC6.1 and exposes the company to data leaks.' },
              { id: 'block', label: 'Block Application & Notify User', isCorrect: true, feedback: 'Shadow IT must be blocked until properly vetted by security.' },
              { id: 'approve', label: 'Add to Approved List', isCorrect: false, feedback: 'You cannot approve applications without a vendor security assessment.' }
            ]
         });
         setHasTriggeredAuditEvent(true);
      }, 15000); // Trigger after 15 seconds of playing Scenario 3
    }
    return () => clearTimeout(timeout);
  }, [state.activeScenario, state.scenarioStatus, hasTriggeredAuditEvent]);

  useEffect(() => {
    if (state.activeScenario === 'The Onboarding Crisis' && state.scenarioStatus === 'in-progress') {
      const mfaRemediated = state.vulnerabilities.find(v => v.id === 'vuln-mfa-admin')?.status === 'Remediated';
      if (mfaRemediated) {
        completeScenario();
      }
    } else if (state.activeScenario === 'The Leaky Pipeline' && state.scenarioStatus === 'in-progress') {
      const s3Remediated = state.vulnerabilities.find(v => v.id === 'vuln-s3-public')?.status === 'Remediated';
      const keyRemediated = state.vulnerabilities.find(v => v.id === 'vuln-exposed-key')?.status === 'Remediated';
      if (s3Remediated && keyRemediated) {
        completeScenario();
      }
    } else if (state.activeScenario === 'The Insecure IaC Template' && state.scenarioStatus === 'in-progress') {
      const publicRemediated = state.vulnerabilities.find(v => v.id === 'vuln-iac-public')?.status === 'Remediated';
      const encryptionRemediated = state.vulnerabilities.find(v => v.id === 'vuln-iac-encryption')?.status === 'Remediated';
      if (publicRemediated && encryptionRemediated) {
        completeScenario();
      }
    } else if (state.activeScenario === 'The Compromised Vendor' && state.scenarioStatus === 'in-progress') {
      const vendorRemediated = state.vulnerabilities.find(v => v.id === 'vuln-vendor-oauth')?.status === 'Remediated';
      const adminActionsCompleted = state.tasks.find(t => t.id === 'task-admin-actions')?.completed;
      if (vendorRemediated && adminActionsCompleted) {
        completeScenario();
      }
    }
    if (state.activeScenario !== prevScenarioRef.current) {
      setShowHint(false);
      prevScenarioRef.current = state.activeScenario;
    }
  }, [state.activeScenario, state.scenarioStatus, state.vulnerabilities, completeScenario]);
  const prevScenarioRef = React.useRef(state.activeScenario);
  
  
  const scenarioHints: Record<string, string> = {
    'The Onboarding Crisis': 'Use "get-adusers --filter mfa=false" in the terminal to find admins without MFA. Then switch to the Policy Editor and set mfaEnforced to true.',
    'The Leaky Pipeline': 'First, check the Pipeline Logs tab to find the exposed key ID. Use the terminal to "revoke-api-key --key-id <id>". Then, fix the S3 bucket access in the Policy Editor by modifying Principal or Effect.',
    'The Insecure IaC Template': 'Open the Policy Editor (IaC Template) and change publicAccess to false, and encryptionAtRest to true.',
    'The Compromised Vendor': 'Use "get-oauth-apps | filter riskLevel=high" in the terminal to find the rogue token. Then use "revoke-oauth-token --token-id <id>". Switch to the Response Plan tab to complete administrative reporting.',
    'The Unsecured S3 Bucket': 'Check the Policy Editor and disable public read access.'
  };
  const currentHint = state.activeScenario ? scenarioHints[state.activeScenario] : null;

  const complianceScore = Math.round(
    (state.complianceScores.soc2 + state.complianceScores.hipaa + state.complianceScores.iso27001) / 3
  );

  const initialPolicy = state.activeScenario === 'The Onboarding Crisis' ? JSON.stringify({
    "id": "cap-mfa-admin",
    "displayName": "Require MFA for Administrators",
    "state": "enabled",
    "conditions": {
      "users": {
        "includeRoles": ["Global Administrator", "Security Administrator"]
      },
      "clientAppTypes": ["all"]
    },
    "grantControls": {
      "operator": "OR",
      "builtInControls": ["mfa"],
      "mfaEnforced": false
    }
  }, null, 2) : state.activeScenario === 'The Leaky Pipeline' ? JSON.stringify({
    "Version": "2012-10-17",
    "Statement": [
      {
        "Sid": "PublicReadGetObject",
        "Effect": "Allow",
        "Principal": "*",
        "Action": "s3:GetObject",
        "Resource": "arn:aws:s3:::legacy-logs-01/*"
      }
    ]
  }, null, 2) : JSON.stringify({
    "resource": {
      "type": "storage_bucket",
      "name": "customer-data-backups-2026",
      "properties": {
        "location": "EU",
        "storageClass": "STANDARD",
        "publicAccess": true,
        "encryptionAtRest": false
      }
    }
  }, null, 2);
  
  const activeRisksCount = state.vulnerabilities.filter(v => v.status === 'Discovered').length;
  const criticalRisksCount = state.vulnerabilities.filter(v => v.severity === 'Critical' && v.status === 'Discovered').length;
  const completedTasksCount = state.tasks.filter(t => t.completed).length;
  const totalTasksCount = state.tasks.length;

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', tooltip: 'View your primary GRC overview and active risks', active: activeMainView === 'dashboard', onClick: () => setActiveMainView('dashboard') },
    { icon: BookOpen, label: 'Knowledge Base', tooltip: 'Access compliance frameworks and security concepts', active: false, onClick: () => setKnowledgeBaseOpen(true) },
    { icon: AlertTriangle, label: 'Threat Simulations', tooltip: 'Launch interactive security incident scenarios', active: false, onClick: () => setScenarioModalOpen(true) },
    { icon: CheckSquare, label: 'Control Matrix', tooltip: 'Explore interactive dependency map of cloud resources', active: activeMainView === 'matrix', onClick: () => setActiveMainView('matrix') },
    { icon: AlertTriangle, label: 'Risk Explorer', tooltip: 'Hierarchical view of vulnerabilities across the environment', active: activeMainView === 'risk-explorer', onClick: () => setActiveMainView('risk-explorer') },
    { icon: Settings, label: 'Audit Vault', tooltip: 'Review historical audit logs and reports', active: false, onClick: () => {} },
  ];

  return (
    <div className="flex h-screen w-full bg-yellow-50 text-black font-sans overflow-hidden relative">
      <ActionOverlay 
        text={overlayData.text} 
        isVisible={overlayData.show} 
        onComplete={() => setOverlayData({ ...overlayData, show: false })} 
        color={overlayData.color} 
      />
      <RandomAuditEvent 
        event={activeAuditEvent} 
        onClose={(logMsg, isSuccess) => {
          setActiveAuditEvent(null);
          addAuditLog({
            actor: 'you',
            action: isSuccess ? 'SECURITY_INCIDENT_RESOLVED' : 'SECURITY_INCIDENT_FAILED',
            detail: logMsg,
            status: isSuccess ? 'success' : 'failure'
          });
        }} 
      />
      {/* Sidebar - Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      
      {/* Sidebar Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-64 bg-amber-100 border-r-4 border-black transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col
      `}>
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200 font-display">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-black leading-tight">CloudComply</h1>
              <p className="text-[10px] text-slate-600 font-bold font-display tracking-wide tracking-wider uppercase">GRC Sandbox</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto hide-scrollbar flex flex-col">
        <nav className="p-4 space-y-2">
          {navItems.map((item, index) => (
            <Tooltip key={index} content={<div className="flex flex-col"><span className="font-bold mb-0.5">{item.label}</span><span className="text-slate-600 opacity-90">{item.tooltip}</span></div>} position="right" className="w-full">
              <button
                onClick={item.onClick}
                className={`w-full px-3 py-2 rounded-lg flex items-center gap-3 transition-colors ${
                  item.active 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'text-gray-800 hover:bg-yellow-50 hover:text-black'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${item.active ? 'bg-blue-600' : 'bg-slate-300'}`}></div>
                <item.icon className={`h-4 w-4 ${item.active ? 'text-blue-600' : 'text-slate-600'}`} />
                <span className={`text-sm ${item.active ? 'font-bold font-display tracking-wide' : 'font-medium'}`}>{item.label}</span>
              </button>
            </Tooltip>
          ))}
        </nav>

        <BadgesDisplay badges={state.badges} />

        <ScenarioHistory history={state.scenarioHistory} />

        </div>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-green-50 p-4 rounded-xl">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-green-700 uppercase">Sandbox Mode</span>
            </div>
            <p className="text-[11px] text-green-700 leading-relaxed mb-3 font-medium">
              Experiment with GRC scenarios without real-world consequences.
            </p>
            <div className="w-full bg-green-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-green-500 h-full w-2/3"></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Header / Status Bar */}
        <header className="h-16 bg-white border-b-4 border-black flex items-center justify-between px-4 sm:px-8 z-10">
          <div className="flex items-center gap-4 sm:gap-8">
            <button 
              className="lg:hidden p-2 -ml-2 text-gray-800 hover:bg-slate-100 rounded-md"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:flex flex-col">
              <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Simulation State</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm font-bold text-black">Active Environment: Sandbox</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal"><span className="font-bold mb-1 text-white">SLA Timer</span><span className="text-slate-600">Track your remediation speed against organizational service level agreements.</span></div>} position="bottom">
              <SlaTimer startTime={state.scenarioStartTime} status={state.scenarioStatus} endTime={state.scenarioEndTime} />
            </Tooltip>
            <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal"><span className="font-bold mb-1 text-white">Experience Points</span><span className="text-slate-600">Points earned by completing scenarios and resolving risks.</span></div>} position="bottom">
              <div className="hidden sm:flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-black font-mono">
                  {Math.floor(state.sessionPoints / 1000) + 1}
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-emerald-800 leading-none">LEVEL {Math.floor(state.sessionPoints / 1000) + 1}</span>
                  <span className="text-[10px] font-bold text-emerald-600 font-mono leading-none">{state.sessionPoints} XP</span>
                </div>
              </div>
            </Tooltip>
            
            <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal"><span className="font-bold mb-1 text-white">Overall Score</span><span className="text-slate-600">Your aggregate progress across all active compliance frameworks.</span></div>} position="bottom">
              <div className="hidden sm:flex items-center gap-4 bg-yellow-50 px-4 py-2 rounded-full border border-slate-100">
              <span className="text-sm font-bold text-gray-900">Overall Compliance</span>
              <div className="flex items-center gap-2">
                <div className="w-24 lg:w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full"
                    style={{ width: `${complianceScore}%` }}
                  ></div>
                </div>
                <span className="text-sm font-black text-blue-700 font-mono">{complianceScore}%</span>
              </div>
            </div>
            </Tooltip>
            
            <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal"><span className="font-bold mb-1 text-white">Notifications</span><span className="text-slate-600">View recent system events, warnings, and compliance alerts.</span></div>} position="bottom">
              <button className="relative w-8 h-8 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center text-gray-800 hover:text-black transition-colors">
                <Bell className="h-4 w-4" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full ring-2 ring-white"></span>
              </button>
            </Tooltip>
          </div>
        </header>

        {/* Content Bento Grid */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto relative">
          <div className="max-w-6xl mx-auto flex flex-col gap-4">
            
            {state.scenarioStatus === 'completed' && (
              state.activeScenario === 'Ransomware Outbreak' ? (
                <FinalAuditReport 
                  state={state} 
                  onRestart={() => {
                    setSelectedScenarioId('onboarding-crisis');
                    setScenarioModalOpen(true);
                  }} 
                />
              ) : (
                <AfterActionReport 
                  state={state} 
                  onNext={() => {
                    if (state.activeScenario === 'The Onboarding Crisis') {
                      setSelectedScenarioId('leaky-pipeline');
                    } else if (state.activeScenario === 'The Leaky Pipeline') {
                      setSelectedScenarioId('iac-compliance');
                    } else if (state.activeScenario === 'The Insecure IaC Template') {
                      setSelectedScenarioId('compromised-vendor');
                    } else if (state.activeScenario === 'The Compromised Vendor') {
                      setSelectedScenarioId('ransomware-outbreak');
                    }
                    setScenarioModalOpen(true);
                  }} 
                />
              )
            )}

            <ScenarioModal 
              isOpen={scenarioModalOpen} 
              scenarioId={selectedScenarioId}
              onClose={() => setScenarioModalOpen(false)} 
              onStart={(id, difficulty) => {
                setSelectedScenarioId(id);
                startScenario(id, difficulty);
                setActiveTab('terminal');
              }}
            />

            {/* Main Columns */}
            {activeMainView === "matrix" ? (
              <ControlMatrixView />
            ) : activeMainView === "risk-explorer" ? (
              <RiskExplorer 
                vulnerabilities={state.vulnerabilities} 
                onNavigateToRisk={(tab) => {
                  setActiveTab(tab);
                  setActiveMainView('dashboard');
                }} 
              />
            ) : activeMainView === "dashboard" ? (
            <>
            <div className="flex flex-col gap-4 w-full max-w-full">
              <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full">
                
                {/* Left Column */}
                <div className="flex flex-col gap-4 lg:col-span-2 xl:col-span-3">
                  {/* Active Scenario */}
                  <div className="comic-panel p-6 relative overflow-hidden flex flex-col min-h-[200px]">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <h2 className="text-2xl font-bold text-black font-display">Scenario: {state.activeScenario || 'Welcome to CloudComply'}</h2>
                    <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal"><span className="font-bold mb-1 text-white">Active Scenario</span><span className="text-slate-600">The current security threat simulation you are actively resolving. Follow the instructions to remediate.</span></div>} position="left">
                      <span className="px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold rounded-full uppercase cursor-help whitespace-nowrap mt-1">Active Scenario</span>
                    </Tooltip>
                  </div>
              <p className="text-gray-800 text-sm mb-6 max-w-xl flex-1">
                {state.activeScenario === 'The Onboarding Crisis' ? (
                  <span>You have identified that <strong className="text-black">Multi-Factor Authentication (MFA) is not enforced for Global Administrators</strong>. Run <code className="bg-slate-100 px-1 rounded font-mono">get-adusers --filter mfa=false</code> in the terminal to begin auditing, then apply a conditional access policy using the Policy Editor.</span>
                ) : state.activeScenario === 'The Leaky Pipeline' ? (
                  <span>Automated scans flagged a misconfigured CI/CD deployment. First, review the <strong className="text-black">Pipeline Logs</strong> to locate an exposed secret, then revoke it in the <strong className="text-black">Terminal</strong> using <code className="bg-slate-100 px-1 rounded font-mono">revoke-api-key</code>. Next, fix the public <code className="text-rose-600 font-mono">READ</code> access in the <strong className="text-black">Policy Editor</strong>.</span>
                ) : state.activeScenario === 'The Insecure IaC Template' ? (
                  <span>An Infrastructure as Code (IaC) template review revealed a cloud storage bucket configured with public access and missing encryption. Head to the <strong className="text-black">IaC Template</strong> editor to disable <code className="bg-slate-100 px-1 rounded font-mono">publicAccess</code> and enable <code className="bg-slate-100 px-1 rounded font-mono">encryptionAtRest</code> to comply with GDPR data protection requirements.</span>
                ) : state.activeScenario === 'The Compromised Vendor' ? (
                  <span>A breached third-party vendor is threatening your environment. Open the <strong className="text-black">Terminal</strong>, run <code className="bg-slate-100 px-1 rounded font-mono">get-oauth-apps | filter riskLevel=high</code> to identify their token, and execute <code className="bg-slate-100 px-1 rounded font-mono">revoke-oauth-token</code> to sever access. Finally, complete the <strong className="text-black">Response Plan</strong> to comply with NIS2 administrative reporting directives.</span>
                ) : (
                  <span>A ransomware attack is actively encrypting databases. Open the <strong className="text-black">Terminal</strong>, run <code className="bg-slate-100 px-1 rounded font-mono">isolate-subnet db-cluster</code> to contain the spread, and execute <code className="bg-slate-100 px-1 rounded font-mono">restore-backup --target db-cluster --from cold-storage</code> to recover encrypted data safely.</span>
                )}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto">
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-bold text-black">Explore Scenarios</span>
                  <Tooltip content="Launch Interactive Compliance Scenarios" position="bottom" className="w-full">
                  <button 
                    onClick={() => setScenarioModalOpen(true)}
                    className="w-full py-2 comic-button w-full"
                  >
                    THREAT SIMULATIONS
                  </button>
                  </Tooltip>
                </div>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-bold text-black">Assess Risks</span>
                  <Tooltip content="Run Automated Security Audits" position="bottom" className="w-full">
                  <button 
                    onClick={() => {}}
                    className="w-full py-2 comic-button w-full"
                  >
                    START ASSESSMENT
                  </button>
                  </Tooltip>
                </div>
              </div>
            </div>

{/* Remediation Workspace */}
            <div className="min-h-[400px] lg:h-[600px] flex flex-col bg-yellow-50 rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="flex justify-between items-center border-b border-slate-200">
                <div className="flex flex-1 overflow-x-auto hide-scrollbar">
                <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal"><span className="font-bold mb-1 text-white">Terminal</span><span className="text-slate-600">Execute CLI commands to audit resources or apply quick remediations.</span></div>} position="top" className="flex-1">
                <button 
                  onClick={() => setActiveTab('terminal')}
                  style={{ minWidth: "max-content" }}
                  className={`w-full py-2 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === 'terminal' ? 'bg-white text-black border-4 border-black border-b-0 rounded-t-xl' : 'bg-yellow-100 text-black border-4 border-black border-b-0 rounded-t-xl opacity-75 hover:opacity-100'}`}
                >
                  Terminal
                </button>
                </Tooltip>
                <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal"><span className="font-bold mb-1 text-white">Policy Editor</span><span className="text-slate-600">Modify configuration files, IAM policies, and IaC templates directly.</span></div>} position="top" className="flex-1">
                <button 
                  onClick={() => setActiveTab('editor')}
                  style={{ minWidth: "max-content" }}
                  className={`w-full py-2 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === 'editor' ? 'bg-white text-black border-4 border-black border-b-0 rounded-t-xl' : 'bg-yellow-100 text-black border-4 border-black border-b-0 rounded-t-xl opacity-75 hover:opacity-100'}`}
                >
                  Policy Editor
                </button>
                </Tooltip>
                {state.activeScenario === 'The Leaky Pipeline' && (
                  <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal"><span className="font-bold mb-1 text-white">Pipeline Logs</span><span className="text-slate-600">View recent build and deployment logs to identify exposed secrets.</span></div>} position="top" className="flex-1">
                  <button 
                    onClick={() => setActiveTab('logs')}
                    style={{ minWidth: "max-content" }}
                    className={`w-full py-2 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === 'logs' ? 'bg-white text-black border-4 border-black border-b-0 rounded-t-xl' : 'bg-yellow-100 text-black border-4 border-black border-b-0 rounded-t-xl opacity-75 hover:opacity-100'}`}
                  >
                    Pipeline Logs
                  </button>
                  </Tooltip>
                )}
                {state.activeScenario === 'The Compromised Vendor' && (
                  <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal"><span className="font-bold mb-1 text-white">Response Plan</span><span className="text-slate-600">Execute predefined incident response playbooks for compliance reporting.</span></div>} position="top" className="flex-1">
                  <button 
                    onClick={() => setActiveTab('incident-response')}
                    style={{ minWidth: "max-content" }}
                    className={`w-full py-2 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === 'incident-response' ? 'bg-white text-black border-4 border-black border-b-0 rounded-t-xl' : 'bg-yellow-100 text-black border-4 border-black border-b-0 rounded-t-xl opacity-75 hover:opacity-100'}`}
                  >
                    Response Plan
                  </button>
                  </Tooltip>
                )}
                </div>
                {currentHint && (
                  <button
                    onClick={() => setShowHint(!showHint)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 mr-2 text-xs font-bold rounded-lg transition-colors border shadow-sm ${showHint ? 'bg-amber-100 text-amber-700 border-amber-300' : 'comic-panel hover:bg-yellow-100'}`}
                  >
                    <Lightbulb className={`w-3.5 h-3.5 ${showHint ? 'text-amber-600' : 'text-amber-500'}`} />
                    {showHint ? 'Hide Hint' : 'Get Hint'}
                  </button>
                )}
              </div>
              
              {showHint && currentHint && (
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100 px-4 py-3 flex items-start gap-3 shadow-inner">
                   <div className="mt-0.5 p-1.5 bg-amber-100 rounded-lg"><Lightbulb className="w-4 h-4 text-amber-600" /></div>
                   <div>
                     <h4 className="text-[11px] font-bold text-amber-800 uppercase tracking-wider mb-1">GRC Guidance</h4>
                     <p className="text-[13px] text-amber-700 leading-relaxed font-medium">
                       {currentHint}
                     </p>
                   </div>
                </div>
              )}
              
              <div className="flex-1 p-2 bg-slate-100 overflow-hidden">
                {activeTab === 'terminal' ? (
                  <Terminal onRemediate={(vulnId) => {
                    handleRemediate(vulnId);
                    if (vulnId === 'vuln-exposed-key') {
                      addAuditLog({
                        actor: 'you',
                        action: 'API_KEY_REVOKED',
                        detail: 'Exposed API key was revoked and rotated. (SOC 2 CC6.1 satisfied)',
                        status: 'success'
                      });
                      setToast({ visible: true, message: 'Great job! The API key has been revoked.' });
                      setTimeout(() => setToast(null), 4000);
                    } else if (vulnId === 'vuln-vendor-oauth') {
                      addAuditLog({
                        actor: 'you',
                        action: 'OAUTH_TOKEN_REVOKED',
                        detail: 'Revoked compromised vendor OAuth token. (NIS2 satisfied)',
                        status: 'success'
                      });
                      setToast({ visible: true, message: 'Vendor connection severed! Token revoked successfully.' });
                      setTimeout(() => setToast(null), 4000);
                    }
                  }} />
                ) : activeTab === 'editor' ? (
                  <JsonEditor 
                    title={state.activeScenario === 'The Onboarding Crisis' ? 'Policy Editor (cap-001.json)' : state.activeScenario === 'The Leaky Pipeline' ? 'Bucket Policy (legacy-logs-01.json)' : 'IaC Template (main.json)'}
                    initialJson={initialPolicy} 
                    onDeploy={(json) => {
                      const parsed = JSON.parse(json);
                      if (state.activeScenario === 'The Onboarding Crisis') {
                        if (parsed?.grantControls?.mfaEnforced === true) {
                          handleRemediate('vuln-mfa-admin');
                          addAuditLog({
                            actor: 'you',
                            action: 'POLICY_DEPLOYED',
                            detail: 'Conditional Access Policy enforcing MFA updated. (CIS M365 1.1.1, SOC 2 CC6.3 satisfied)',
                            status: 'success'
                          });
                          setToast({ visible: true, message: 'Excellent! Policy deployed and MFA is now enforced for all admins.' });
                          setTimeout(() => setToast(null), 4000);
                          return { success: true };
                        }
                        return { success: false, hint: 'Make sure mfaEnforced is set to true to satisfy the policy requirements.' };
                      } else if (state.activeScenario === 'The Leaky Pipeline') {
                        // Check if it's denying public access or if Principal is no longer "*"
                        const hasPublicRead = parsed?.Statement?.some((stmt: any) => stmt.Effect === 'Allow' && stmt.Principal === '*' && stmt.Action === 's3:GetObject');
                        if (!hasPublicRead) {
                          handleRemediate('vuln-s3-public');
                          addAuditLog({
                            actor: 'you',
                            action: 'POLICY_DEPLOYED',
                            detail: 'S3 Bucket policy updated to block public read access. (OWASP A01:2021 satisfied)',
                            status: 'success'
                          });
                          setToast({ visible: true, message: 'Bucket secured! Public read access has been revoked.' });
                          setTimeout(() => setToast(null), 4000);
                          return { success: true };
                        }
                        return { success: false, hint: 'The policy still allows public ("*") to perform s3:GetObject. Modify Principal or Effect.' };
                      } else if (state.activeScenario === 'The Insecure IaC Template') {
                        let success = false;
                        let hint = 'Invalid policy configuration.';
                        const props = parsed?.resource?.properties;
                        
                        if (props) {
                          if (props.publicAccess === false && props.encryptionAtRest === true) {
                            handleRemediate('vuln-iac-public');
                            handleRemediate('vuln-iac-encryption');
                            addAuditLog({
                              actor: 'you',
                              action: 'TEMPLATE_UPDATED',
                              detail: 'IaC template secured: disabled public access, enabled encryption. (GDPR Art. 25/32 satisfied)',
                              status: 'success'
                            });
                            setToast({ visible: true, message: 'Template Secured! Public access disabled and encryption enabled.' });
                            setTimeout(() => setToast(null), 4000);
                            return { success: true };
                          } else if (props.publicAccess !== false) {
                            hint = 'Public access is still enabled. Change publicAccess to false to comply with GDPR data protection by default.';
                          } else if (props.encryptionAtRest !== true) {
                            handleRemediate('vuln-iac-public');
                            hint = 'Public access fixed, but encryption at rest is still missing. Change encryptionAtRest to true to comply with GDPR security of processing.';
                          }
                        }
                        return { success, hint };
                      }
                      return { success: false, hint: 'Invalid policy configuration.' };
                    }} 
                  />
                ) : activeTab === 'logs' ? (
                  <PipelineLogs />
                ) : activeTab === 'incident-response' ? (
                  <IncidentResponseTree onComplete={() => {
                     completeTask('task-admin-actions');
                     addAuditLog({
                        actor: 'you',
                        action: 'INCIDENT_RESPONSE_PLAN_COMPLETED',
                        detail: 'Administrative incident response actions logged and verified. (NIS2 satisfied)',
                        status: 'success'
                     });
                     setToast({ visible: true, message: 'Response plan executed successfully!' });
                     setTimeout(() => setToast(null), 4000);
                  }} />
                ) : null}
              </div>
            </div>
            </div>

            {/* Right Column (Sidebar) */}
            <div className="flex flex-col gap-4 lg:col-span-1 xl:col-span-1 h-full">
              {/* Active Risks */}
              <div className="bg-blue-600 rounded-2xl shadow-lg shadow-blue-200 p-6 flex flex-col justify-between text-white min-h-[160px] shrink-0">
              <div>
                <Tooltip content={<div className="flex flex-col max-w-[200px] whitespace-normal"><span className="font-bold mb-1 text-white">Active Risks</span><span className="text-slate-600">Total number of unresolved vulnerabilities currently affecting your infrastructure.</span></div>} position="top">
                  <div className="flex items-center justify-between mb-2 cursor-help">
                    <span className="text-[10px] font-bold uppercase opacity-80">Active Risks</span>
                    <AlertTriangle className="h-5 w-5 opacity-80" />
                  </div>
                </Tooltip>
                <div className="text-4xl font-black font-mono font-display">{activeRisksCount}</div>
              </div>
              <div className="flex items-end justify-between mt-4 lg:mt-0">
                <div>
                  <div className="text-[10px] font-bold opacity-80 uppercase">Critical</div>
                  <div className="flex gap-1 mt-1">
                    {Array.from({ length: criticalRisksCount }).map((_, i) => (
                      <div key={i} className="w-4 h-4 bg-white rounded-sm shadow-inner"></div>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - criticalRisksCount) }).map((_, i) => (
                      <div key={i + criticalRisksCount} className="w-4 h-4 bg-white/30 rounded-sm"></div>
                    ))}
                  </div>
                </div>
                <div className="text-xs font-bold">{criticalRisksCount} <span className="opacity-60 font-normal italic leading-none">require attention</span></div>
              </div>
              </div>
              <RemediationChecklist tasks={state.tasks} scenarioTitle={state.activeScenario} />
            </div>
            </div>
            <div className="flex flex-wrap gap-4 w-full">
              <ComplianceDashboard scores={state.complianceScores} />
              <ComplianceHeatmap history={state.scenarioHistory} currentScores={state.complianceScores} />
              <AuditLogViewer logs={state.auditLogs} />
            </div>
            </div>
            </>
            ) : null}
          </div>
        </main>
      </div>
      
      <GrcKnowledgeBase 
        isOpen={knowledgeBaseOpen} 
        onClose={() => setKnowledgeBaseOpen(false)} 
      />

      
      {/* Auto-saving Indicator */}
      <div 
        className={`fixed top-4 right-4 z-50 transition-all duration-300 transform ${isSaving ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}`}
      >
        <div className="bg-black text-white px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2 text-xs font-bold font-display tracking-wide">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          Auto-saving...
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
          <div className="bg-emerald-600 text-white px-5 py-4 rounded-2xl shadow-xl shadow-emerald-900/20 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-200" />
            <span className="font-bold text-sm tracking-wide">{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

