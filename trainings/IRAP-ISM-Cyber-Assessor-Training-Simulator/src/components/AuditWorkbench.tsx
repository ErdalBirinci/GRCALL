import React, { useState } from 'react';
import { AuditArtifact } from '../types';
import { Search, ShieldAlert, CheckCircle, XCircle, AlertTriangle, FileCode2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const AUDIT_ARTIFACTS: AuditArtifact[] = [
  {
    id: 'art-01',
    title: 'Active Directory Group Policy - Macro Blocking (GPO Export)',
    category: 'Active Directory GPO',
    rawContent: `<GPO_Setting>
  <Name>Block macros from running in Office files from the Internet</Name>
  <State>Disabled</State>
  <MacroSecurityLevel>VBA_Warnings_User_Override</MacroSecurityLevel>
  <SignedMacrosOnly>False</SignedMacrosOnly>
</GPO_Setting>`,
    isCompliant: false,
    ismControlId: 'ISM-1600',
    vulnerabilityDescription: 'Macro blocking is set to "Disabled" and warning allows users to override macro security popups! This enables weaponized malware macros to execute upon opening internet attachments.',
    remediationAdvice: 'Set GPO State to "Enabled" for "Block macros from running in Office files from the Internet" and enforce signed macro execution only.'
  },
  {
    id: 'art-02',
    title: 'Entra ID Conditional Access Policy - Remote MFA Config',
    category: 'Identity & Access',
    rawContent: `{
  "displayName": "Require MFA for Remote Portal Access",
  "state": "enabled",
  "conditions": {
    "users": { "includeUsers": ["All"] },
    "clientAppTypes": ["browser", "mobileAppsAndDesktopClients"],
    "locations": { "includeLocations": ["All"] }
  },
  "grantControls": {
    "operator": "OR",
    "builtInControls": ["mfa"],
    "authenticationStrength": { "id": "fido2-hardware-key-required" }
  }
}`,
    isCompliant: true,
    ismControlId: 'ISM-0580',
    vulnerabilityDescription: 'No vulnerability detected. The conditional access policy strictly enforces phishing-resistant FIDO2 hardware key MFA for all users.',
    remediationAdvice: 'Maintain policy in active enforcement mode and audit hardware token enrollment logs quarterly.'
  },
  {
    id: 'art-03',
    title: 'AWS S3 Snapshot Backup Vault Configuration (JSON)',
    category: 'Cloud Storage & Backups',
    rawContent: `{
  "BucketName": "gov-health-protected-backups-syd",
  "Region": "ap-southeast-2",
  "ObjectLockConfiguration": {
    "ObjectLockEnabled": "Enabled",
    "Rule": {
      "DefaultRetention": { "Mode": "COMPLIANCE", "Days": 90 }
    }
  },
  "KMSKeyId": "arn:aws:kms:ap-southeast-2:123456789012:key/aaca-aes256-hsm"
}`,
    isCompliant: true,
    ismControlId: 'ISM-1240',
    vulnerabilityDescription: 'No vulnerability detected. Object Lock in COMPLIANCE mode guarantees immutable, ransomware-proof backup retention with ASD Approved AES-256 KMS key.',
    remediationAdvice: 'Conduct monthly simulated backup restoration drills and record CISO signoff logs.'
  },
  {
    id: 'art-04',
    title: 'Domain Controller User Rights Assignment - Privileged Account Web Access',
    category: 'User Management',
    rawContent: `[User Rights Assignment]
SeNetworkLogonRight = *S-1-5-32-544 (Administrators)
ProxyAccessAllowedUsers = Domain Admins, Enterprise Admins
InternetProxyBypass = True
EmailAccountAssigned = admin.john@agency.gov.au`,
    isCompliant: false,
    ismControlId: 'ISM-1401',
    vulnerabilityDescription: 'Domain Admins are allowed direct internet proxy access and have an active corporate email address assigned to their privileged account! This violates least privilege and exposes admin credentials to spear-phishing.',
    remediationAdvice: 'Remove internet/email privileges from all Domain Admin accounts. Enforce Privileged Access Workstations (PAWs) with zero web access.'
  }
];

export const AuditWorkbench: React.FC = () => {
  const [selectedArtifactId, setSelectedArtifactId] = useState<string>(AUDIT_ARTIFACTS[0].id);
  const [userVerdicts, setUserVerdicts] = useState<Record<string, { verdict: boolean; score: number }>>({});

  const activeArtifact = AUDIT_ARTIFACTS.find(a => a.id === selectedArtifactId) || AUDIT_ARTIFACTS[0];
  const activeVerdict = userVerdicts[activeArtifact.id];

  const handleVerdict = (isCompliant: boolean) => {
    const isCorrect = isCompliant === activeArtifact.isCompliant;
    setUserVerdicts(prev => ({
      ...prev,
      [activeArtifact.id]: {
        verdict: isCompliant,
        score: isCorrect ? 100 : 0
      }
    }));
  };

  return (
    <div className="max-w-6xl mx-auto py-6 px-4">
      <div className="bg-slate-900 text-white comic-border-lg rounded-2xl p-6 mb-6 shadow-xl bg-halftone-cyan">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black comic-border">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-amber-400">
              Phase 2 Audit Evidence Analysis Workbench
            </h2>
            <p className="text-slate-300 text-xs md:text-sm font-medium">
              Inspect simulated technical evidence artifacts, spot security gaps, and verify ISM control compliance!
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Artifact List */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider mb-2">
            📋 Evidence Queue:
          </h3>

          {AUDIT_ARTIFACTS.map((artifact) => {
            const isSelected = artifact.id === selectedArtifactId;
            const verdict = userVerdicts[artifact.id];

            return (
              <button
                key={artifact.id}
                onClick={() => setSelectedArtifactId(artifact.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-400 border-slate-900 text-slate-950 font-extrabold shadow-[4px_4px_0px_#0f172a]'
                    : 'bg-white border-slate-900 hover:bg-slate-50 text-slate-800 shadow-[2px_2px_0px_#0f172a]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold mb-1">
                  <span className="opacity-80">{artifact.category}</span>
                  {verdict && (
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase border border-slate-900 ${
                      verdict.verdict === artifact.isCompliant
                        ? 'bg-emerald-400 text-slate-950'
                        : 'bg-rose-400 text-slate-950'
                    }`}>
                      {verdict.verdict === artifact.isCompliant ? 'PASS' : 'FAIL'}
                    </span>
                  )}
                </div>
                <div className="text-sm font-bold truncate">{artifact.title}</div>
                <div className="text-[11px] font-semibold text-slate-600 mt-1">
                  ISM Ref: {artifact.ismControlId}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Code Viewer & Audit Verdict Inspector */}
        <div className="lg:col-span-8 bg-white comic-border-lg rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-slate-200">
            <div>
              <span className="bg-cyan-500 text-slate-950 text-xs font-extrabold px-2.5 py-0.5 rounded comic-border uppercase">
                {activeArtifact.category}
              </span>
              <h3 className="text-lg font-black text-slate-900 mt-1">
                {activeArtifact.title}
              </h3>
            </div>
            <div className="bg-slate-100 px-3 py-1 rounded-lg border border-slate-300 font-mono text-xs font-bold text-slate-700">
              Ref: {activeArtifact.ismControlId}
            </div>
          </div>

          {/* Raw Code / Policy Viewer */}
          <div className="mb-6">
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <FileCode2 className="w-4 h-4 text-amber-500" />
              Raw Configuration / Log Artifact Captured during Audit:
            </label>
            <div className="bg-slate-950 text-cyan-400 p-4 rounded-xl border-2 border-slate-900 font-mono text-xs md:text-sm overflow-x-auto shadow-inner leading-relaxed">
              <pre>{activeArtifact.rawContent}</pre>
            </div>
          </div>

          {/* Assessor Verdict Prompt */}
          {!activeVerdict ? (
            <div className="bg-amber-50 border-2 border-slate-900 p-4 rounded-xl comic-border-yellow mb-4">
              <h4 className="font-extrabold text-slate-900 text-sm mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                IRAP Assessor Evaluation: Is this artifact COMPLIANT or NON-COMPLIANT with the ISM?
              </h4>
              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => handleVerdict(true)}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Mark COMPLIANT</span>
                </button>

                <button
                  onClick={() => handleVerdict(false)}
                  className="flex-1 bg-rose-500 hover:bg-rose-400 text-white font-black py-3 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <XCircle className="w-5 h-5" />
                  <span>Mark NON-COMPLIANT (Gap Found)</span>
                </button>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-5 rounded-xl border-3 comic-border text-sm mb-4 ${
                activeVerdict.verdict === activeArtifact.isCompliant
                  ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                  : 'bg-rose-100 border-rose-600 text-rose-950'
              }`}
            >
              <div className="font-black text-base mb-2 flex items-center gap-2">
                {activeVerdict.verdict === activeArtifact.isCompliant ? (
                  <>
                    <CheckCircle className="w-6 h-6 text-emerald-600" />
                    <span>CORRECT AUDIT FINDING! (+100 pts)</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-6 h-6 text-rose-600" />
                    <span>INCORRECT VERDICT!</span>
                  </>
                )}
              </div>

              <div className="space-y-2 mt-3 text-xs md:text-sm">
                <div>
                  <strong className="block text-slate-900 font-extrabold uppercase">Technical Analysis:</strong>
                  <p>{activeArtifact.vulnerabilityDescription}</p>
                </div>
                <div>
                  <strong className="block text-slate-900 font-extrabold uppercase">IRAP Assessor Recommendation:</strong>
                  <p>{activeArtifact.remediationAdvice}</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
