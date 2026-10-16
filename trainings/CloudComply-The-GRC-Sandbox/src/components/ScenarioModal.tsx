import React, { useState } from 'react';
import { ShieldAlert, BookOpen, CheckCircle, X, TerminalSquare, AlertTriangle, Star } from 'lucide-react';

interface ScenarioModalProps {
  isOpen: boolean;
  scenarioId: string;
  onClose: () => void;
  onStart: (scenarioId: string, difficulty: 'Easy' | 'Medium' | 'Hard') => void;
}

const scenarios = [
  { id: 'onboarding-crisis', title: 'The Onboarding Crisis', stars: 2, competency: 'IAM & Access Control' },
  { id: 'leaky-pipeline', title: 'The Leaky Pipeline', stars: 3, competency: 'DevSecOps' },
  { id: 'iac-compliance', title: 'The Insecure IaC Template', stars: 3, competency: 'Cloud Architecture' },
  { id: 'compromised-vendor', title: 'The Compromised Vendor', stars: 4, competency: 'Incident Response' },
  { id: 'ransomware-outbreak', title: 'Ransomware Outbreak', stars: 5, competency: 'Disaster Recovery' },
];

export function ScenarioModal({ isOpen, scenarioId: initialScenarioId, onClose, onStart }: ScenarioModalProps) {
  const [selectedScenarioId, setSelectedScenarioId] = useState(initialScenarioId);
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  
  if (!isOpen) return null;

  const isScenario1 = selectedScenarioId === 'onboarding-crisis';
  const isScenario2 = selectedScenarioId === 'leaky-pipeline';
  const isScenario3 = selectedScenarioId === 'iac-compliance';
  const isScenario4 = selectedScenarioId === 'compromised-vendor';
  const isScenario5 = selectedScenarioId === 'ransomware-outbreak';

  const getNarrativeChoices = () => {
    if (isScenario1) {
      return {
        question: "How do you want to handle the initial audit?",
        choices: [
          { level: 'Easy', title: 'Aggressive Patching', text: "Run an automated script that highlights exactly what to do." },
          { level: 'Medium', title: 'Cautious Audit', text: "Review the logs manually with standard tooling." },
          { level: 'Hard', title: 'Deep-Dive Forensic', text: "Perform a deep-dive forensic analysis under executive pressure." }
        ] as const
      };
    } else if (isScenario2) {
      return {
        question: "The pipeline is currently running. What's your immediate action?",
        choices: [
          { level: 'Easy', title: 'Safe Pause', text: "Pause the pipeline and notify the team before investigating." },
          { level: 'Medium', title: 'Live Investigation', text: "Investigate while it runs to avoid downtime." },
          { level: 'Hard', title: 'Total Shutdown', text: "Shut down the entire CI/CD environment immediately!" }
        ] as const
      };
    } else if (isScenario3) {
      return {
        question: "The infrastructure team is pushing for a release.",
        choices: [
          { level: 'Easy', title: 'Negotiate Extension', text: "Ask them for an extension to fix the compliance issues." },
          { level: 'Medium', title: 'Hotfix Delay', text: "Fix the template now, delaying the release slightly." },
          { level: 'Hard', title: 'Strict Blockade', text: "Block the release and mandate a full security review." }
        ] as const
      };
    } else if (isScenario4) {
      return {
        question: "The vendor claims the breach is contained.",
        choices: [
          { level: 'Easy', title: 'Trust & Monitor', text: "Trust their assessment but monitor the connection." },
          { level: 'Medium', title: 'Temporary Revocation', text: "Temporarily revoke access until a full report is provided." },
          { level: 'Hard', title: 'Total Lockdown', text: "Assume full compromise and initiate a total lockdown." }
        ] as const
      };
    } else {
      return {
        question: "The database is encrypting rapidly.",
        choices: [
          { level: 'Easy', title: 'Automated Containment', text: "Use the automated containment tool." },
          { level: 'Medium', title: 'Manual Isolation', text: "Manually isolate the affected subnets." },
          { level: 'Hard', title: 'Pull the Plug', text: "Pull the plug on the entire data center." }
        ] as const
      };
    }
  };

  const narrative = getNarrativeChoices();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-5xl comic-panel overflow-hidden flex flex-col md:flex-row max-h-[90vh] animate-zoom-in">
        
        {/* Left Column: Scenario List */}
        <div className="w-full md:w-1/3 bg-yellow-50 border-r border-slate-100 p-6 overflow-y-auto flex-shrink-0">
          <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-4">Select Scenario</h3>
          <div className="flex flex-col gap-3">
            {scenarios.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedScenarioId(s.id)}
                className={`p-4 rounded-xl text-left border transition-all ${
                  selectedScenarioId === s.id
                    ? 'bg-blue-50 border-blue-500 shadow-sm'
                    : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-yellow-50'
                }`}
              >
                <div className="font-bold text-black mb-1">{s.title}</div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-slate-200 text-black text-[9px] font-bold uppercase px-2 py-0.5 rounded-full">
                    {s.competency}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-bold text-gray-800 uppercase mr-1">Difficulty:</span>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < s.stars ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`}
                    />
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Details */}
        <div className="w-full md:w-2/3 flex flex-col">
          {/* Header */}
          <div className="bg-slate-900 p-6 text-white relative flex-shrink-0">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-slate-600 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-2.5 py-1 bg-blue-500/20 text-blue-300 text-[10px] font-bold rounded-full uppercase tracking-wider">
                {isScenario1 ? 'Scenario 1' : isScenario2 ? 'Scenario 2' : isScenario3 ? 'Scenario 3' : isScenario4 ? 'Scenario 4' : 'Scenario 5'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 font-display">
              {isScenario1 ? 'The Onboarding Crisis' : isScenario2 ? 'The Leaky Pipeline' : isScenario3 ? 'The Insecure IaC Template' : isScenario4 ? 'The Compromised Vendor' : 'Ransomware Outbreak'}
            </h2>
            <p className="text-slate-600 text-sm max-w-lg">
              {isScenario1 
                ? "You've just been hired as the lead Cloud Security Engineer for a fictional company. On your first day, you discover a critical oversight in the tenant configuration."
                : isScenario2 
                ? "An automated deployment workflow for the log analytics service appears to be misconfigured, and automated scans have raised urgent alerts regarding public data exposure."
                : isScenario3 
                ? "A recent code review of the company's Infrastructure as Code (IaC) templates revealed a potential GDPR violation in how customer data backups are stored."
                : isScenario4 
                ? "A third-party SaaS provider (AnalyticsPro) integrated into your tenant has reported a major breach, threatening your organization's compliance with NIS2."
                : "Multiple monitoring alerts indicate that a severe ransomware infection is actively encrypting production database clusters. Time is of the essence."
              }
            </p>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1">
            <div className="space-y-6">
              <section>
                <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-3 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-500" />
                  Incident Brief
                </h3>
                <p className="text-sm text-gray-900 leading-relaxed bg-rose-50 p-4 rounded-xl border border-rose-100">
                  {isScenario1 ? (
                    <>A recent internal audit flagged that the <code className="font-mono text-xs bg-slate-200 px-1 rounded">Global Administrator</code> role in your Azure AD tenant is currently completely unprotected. There are no Conditional Access Policies enforcing MFA, leaving the environment vulnerable to credential stuffing attacks. You must implement a secure policy immediately.</>
                  ) : isScenario2 ? (
                    <>During a routine pipeline execution for the new logging service, a developer accidentally committed an AWS IAM access key directly into the <code className="font-mono text-xs bg-slate-200 px-1 rounded">deploy.yml</code> file. To make matters worse, the deployment script configured an S3 bucket with <code className="font-mono text-xs bg-slate-200 px-1 rounded">public-read</code> access. You must revoke the key and secure the bucket.</>
                  ) : isScenario3 ? (
                    <>The DevOps team is attempting to push an Azure Resource Manager (ARM) template to provision new blob storage for customer backups. However, the template explicitly sets <code className="font-mono text-xs bg-slate-200 px-1 rounded">publicAccess: true</code> and <code className="font-mono text-xs bg-slate-200 px-1 rounded">encryptionAtRest: false</code>. This violates GDPR requirements. You need to modify the template before it gets merged.</>
                  ) : isScenario4 ? (
                    <>AnalyticsPro, a SaaS application connected to your environment, has suffered a massive data breach. They have broad OAuth permissions in your tenant (<code className="font-mono text-xs bg-slate-200 px-1 rounded">AuditLog.Read.All</code>, <code className="font-mono text-xs bg-slate-200 px-1 rounded">SecurityEvents.ReadWrite.All</code>). You must immediately sever this connection to prevent lateral movement and comply with NIS2 incident response directives.</>
                  ) : (
                    <>At 3:00 AM, the NOC observed sudden massive I/O spikes across your main databases. Shortly after, ransom notes appeared in the storage arrays. The malware is spreading via compromised internal service accounts. You need to instantly isolate affected subnets and start the recovery process before the whole data center is lost.</>
                  )}
                </p>
              </section>

              <section>
                <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  Choose Your Path
                </h3>
                <p className="text-sm font-bold font-display tracking-wide text-black mb-3">{narrative.question}</p>
                <div className="flex flex-col gap-3">
                  {narrative.choices.map(choice => {
                    const level = choice.level as 'Easy' | 'Medium' | 'Hard';
                    return (
                      <button
                        key={level}
                        onClick={() => setDifficulty(level)}
                        className={`p-4 rounded-xl border text-sm text-left transition-all ${
                          difficulty === level 
                            ? level === 'Easy' ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm'
                            : level === 'Medium' ? 'comic-panel-pink text-amber-800 shadow-sm'
                            : 'comic-panel-pink text-rose-800 shadow-sm'
                            : 'bg-white border-slate-200 text-gray-900 hover:bg-yellow-50'
                        }`}
                      >
                        <div className="font-bold mb-1 text-[15px]">
                          {choice.title}
                        </div>
                        <div className="text-xs mb-2 opacity-90">
                          {choice.text}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                            level === 'Easy' ? 'bg-emerald-100 text-emerald-700' 
                            : level === 'Medium' ? 'bg-amber-100 text-amber-700' 
                            : 'bg-rose-100 text-rose-700'
                          }`}>
                            {level}
                          </span>
                          <span className="text-xs font-medium opacity-80">
                            {level === 'Easy' ? '25m SLA • 1x Points' : level === 'Medium' ? '15m SLA • 1.5x Points' : '5m SLA • 2x Points'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section>
                <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-500" />
                  Objective & Frameworks
                </h3>
                <div className="bg-yellow-50 border border-slate-200 rounded-xl p-4">
                  <p className="text-sm text-black mb-3 font-medium">
                    {isScenario1 
                       ? "Your goal is to audit the current administrative users and deploy a Conditional Access Policy to enforce MFA for all privileged roles."
                      : isScenario2
                      ? "Investigate the CI/CD logs in the terminal to identify the exposed key, then use the Policy Editor to deploy a secure bucket policy blocking public access."
                      : isScenario3
                      ? "Navigate to the IaC Template editor, set publicAccess to false, and enable encryptionAtRest to bring the infrastructure into compliance."
                      : isScenario4
                      ? "Use the terminal to filter and list high-risk OAuth connections (e.g. get-oauth-apps | filter riskLevel=high) and revoke the compromised token for AnalyticsPro."
                      : "Execute incident response playbooks. First, use the terminal to isolate infected subnets (e.g., isolate-subnet db-cluster), then initiate a restoration sequence from immutable cold backups."
                    }
                  </p>
                  <div className="space-y-2">
                    {isScenario1 ? (
                      <>
                        <div className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <p className="text-xs text-gray-900">
                            <strong className="text-black">CIS Microsoft 365 (1.1.1):</strong> Ensure multifactor authentication is enabled for all users in administrative roles.
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <p className="text-xs text-gray-900">
                            <strong className="text-black">SOC 2 (CC6.3):</strong> The entity authorizes logical access to system components based on role and enforces multi-factor authentication.
                          </p>
                        </div>
                      </>
                    ) : isScenario2 ? (
                      <>
                        <div className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <p className="text-xs text-gray-900">
                            <strong className="text-black">OWASP Top 10 (A01:2021):</strong> Broken Access Control (S3 public access).
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <p className="text-xs text-gray-900">
                            <strong className="text-black">SOC 2 (CC6.1 & CC6.6):</strong> Logical access security and prevention of unauthorized exposure of secrets/keys.
                          </p>
                        </div>
                      </>
                    ) : isScenario3 ? (
                      <>
                        <div className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <p className="text-xs text-gray-900">
                            <strong className="text-black">GDPR Art. 25:</strong> Data protection by design and by default (disabling public access).
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <p className="text-xs text-gray-900">
                            <strong className="text-black">GDPR Art. 32:</strong> Security of processing (implementing pseudonymisation and encryption of personal data).
                          </p>
                        </div>
                      </>
                    ) : isScenario4 ? (
                      <>
                        <div className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <p className="text-xs text-gray-900">
                            <strong className="text-black">NIS2 Directive (Art. 21):</strong> Supply chain security and incident handling. You must manage risks from third-party suppliers.
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <p className="text-xs text-gray-900">
                            <strong className="text-black">SOC 2 (CC6.1 & CC6.7):</strong> Logical access security and restricting transmission of information.
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <p className="text-xs text-gray-900">
                            <strong className="text-black">ISO 27001 (A.16):</strong> Information security incident management.
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <p className="text-xs text-gray-900">
                            <strong className="text-black">HIPAA Security Rule:</strong> Contingency Plan (164.308(a)(7)) and Data Backup Plan.
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </section>
            </div>
          </div>
          
          {/* Footer */}
          <div className="p-4 sm:p-6 border-t border-slate-100 bg-yellow-50 flex justify-end gap-3 mt-auto flex-shrink-0">
            <button 
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-bold text-gray-900 hover:text-black hover:bg-slate-200 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={() => {
                onStart(selectedScenarioId, difficulty);
                onClose();
              }}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center gap-2"
            >
              {isScenario1 ? <CheckCircle className="w-4 h-4" /> : <TerminalSquare className="w-4 h-4" />}
              {isScenario1 ? "Start Audit" : isScenario2 ? "Begin Investigation" : isScenario3 ? "Review Template" : isScenario5 ? "Isolate & Recover" : "Initiate Response"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
