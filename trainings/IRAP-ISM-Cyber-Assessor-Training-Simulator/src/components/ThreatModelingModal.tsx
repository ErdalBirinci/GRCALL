import React, { useState } from 'react';
import { Shield, ShieldAlert, ArrowRight, Check, X, Zap } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface ThreatModelingModalProps {
  onClose: () => void;
}

interface AttackStage {
  id: string;
  stageName: string;
  threatActorAction: string;
  mitigatingControl: string;
  mitigationE8: string;
  ismId: string;
}

const ATTACK_CHAIN: AttackStage[] = [
  {
    id: 'stage1',
    stageName: '1. Initial Access',
    threatActorAction: 'Spearphishing email with malicious macro-enabled Excel attachment sent to ASD contractor.',
    mitigatingControl: 'Configure Microsoft Office Macro Settings & Application Control',
    mitigationE8: 'Configure Office Macro Settings',
    ismId: 'ISM-1522'
  },
  {
    id: 'stage2',
    stageName: '2. Execution',
    threatActorAction: 'Attempting to run unauthorized PowerShell script and execute unapproved binaries in AppData.',
    mitigatingControl: 'Application Control strictly blocking non-whitelisted executables and DLLs.',
    mitigationE8: 'Application Control',
    ismId: 'ISM-1493'
  },
  {
    id: 'stage3',
    stageName: '3. Privilege Escalation',
    threatActorAction: 'Exploiting unpatched Windows kernel vulnerability (CVE-2024-XXXX) to dump LSASS domain credentials.',
    mitigatingControl: 'Patch Operating Systems within 48h & LSASS Credential Guard protection.',
    mitigationE8: 'Patch Operating Systems',
    ismId: 'ISM-1681'
  },
  {
    id: 'stage4',
    stageName: '4. Lateral Movement',
    threatActorAction: 'Attempting remote RDP/SSH login to Protected SCIF database using compromised admin credentials.',
    mitigatingControl: 'Mandatory FIDO2 Hardware Multi-Factor Authentication (MFA) for all administrative paths.',
    mitigationE8: 'Multi-Factor Authentication',
    ismId: 'ISM-0580'
  },
  {
    id: 'stage5',
    stageName: '5. Impact & Exfiltration',
    threatActorAction: 'Deploying double-extortion ransomware and attempting to delete cloud backup snapshots.',
    mitigatingControl: 'Immutable Air-Gapped Regular Backups with MFA-protected deletion locks.',
    mitigationE8: 'Regular Backups',
    ismId: 'ISM-1511'
  }
];

export const ThreatModelingModal: React.FC<ThreatModelingModalProps> = ({ onClose }) => {
  const [enabledControls, setEnabledControls] = useState<Record<string, boolean>>({
    stage1: true,
    stage2: true,
    stage3: true,
    stage4: true,
    stage5: true
  });

  const toggleControl = (stageId: string) => {
    soundFx.playAudit();
    setEnabledControls(prev => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  // Determine if attack path is severed
  const firstBlockedStage = ATTACK_CHAIN.find(s => enabledControls[s.id]);
  const isChainBreached = Object.values(enabledControls).every(val => !val);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white comic-border-lg rounded-3xl max-w-3xl w-full p-6 md:p-8 relative shadow-2xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-200 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500 border-2 border-slate-900 flex items-center justify-center text-white">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-slate-900 text-amber-400 rounded">
                Interactive Cyber Threat Simulation
              </span>
              <h2 className="text-xl font-black text-slate-900">ACSC Attack Chain & Defense Matrix</h2>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Threat Status Banner */}
        <div className={`p-4 rounded-2xl border-3 border-slate-900 mb-6 flex items-center gap-3 ${
          isChainBreached ? 'bg-rose-100 text-rose-950' : 'bg-emerald-100 text-emerald-950'
        }`}>
          {isChainBreached ? (
            <>
              <ShieldAlert className="w-8 h-8 text-rose-600 shrink-0" />
              <div>
                <div className="font-black text-sm uppercase">SYSTEM BREACHED - ALL CONTROLS DISABLED!</div>
                <div className="text-xs font-semibold">The adversary successfully exfiltrated Protected Commonwealth data.</div>
              </div>
            </>
          ) : (
            <>
              <Shield className="w-8 h-8 text-emerald-600 shrink-0" />
              <div>
                <div className="font-black text-sm uppercase">ATTACK CHAIN SEVERED AT STAGE: {firstBlockedStage?.stageName}</div>
                <div className="text-xs font-semibold">
                  Mitigated by <strong className="underline">{firstBlockedStage?.mitigationE8}</strong> ({firstBlockedStage?.ismId}).
                </div>
              </div>
            </>
          )}
        </div>

        {/* Interactive Attack Chain Timeline */}
        <div className="space-y-3 mb-6">
          {ATTACK_CHAIN.map((stage) => {
            const isProtected = enabledControls[stage.id];

            return (
              <div
                key={stage.id}
                className={`p-4 rounded-2xl border-2 border-slate-900 transition-all ${
                  isProtected
                    ? 'bg-emerald-50/70 border-emerald-900'
                    : 'bg-rose-50/70 border-rose-900'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-black text-slate-900 text-xs uppercase bg-white px-2.5 py-1 rounded-lg border border-slate-900">
                    {stage.stageName}
                  </span>
                  <button
                    onClick={() => toggleControl(stage.id)}
                    className={`px-3 py-1 rounded-lg border-2 border-slate-900 text-xs font-black cursor-pointer flex items-center gap-1.5 transition-transform active:scale-95 ${
                      isProtected
                        ? 'bg-emerald-400 text-slate-950 shadow-[2px_2px_0px_#0f172a]'
                        : 'bg-rose-400 text-slate-950 shadow-[2px_2px_0px_#0f172a]'
                    }`}
                  >
                    {isProtected ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                    <span>{isProtected ? 'Control Active (Shielded)' : 'Control Disabled (Exposed)'}</span>
                  </button>
                </div>

                <p className="text-xs font-medium text-slate-700 mb-2">
                  <strong className="text-rose-700">Threat Action: </strong>
                  {stage.threatActorAction}
                </p>

                <div className="bg-white p-2.5 rounded-xl border border-slate-300 text-xs flex items-center justify-between">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    <span>{stage.mitigationE8}</span>
                    <span className="text-[10px] font-mono bg-slate-900 text-amber-300 px-1.5 py-0.5 rounded">
                      {stage.ismId}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500">{stage.mitigatingControl}</span>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-slate-900 text-amber-400 font-black rounded-xl text-xs comic-border hover:bg-slate-800 transition-colors cursor-pointer"
        >
          Close Threat Canvas 🛡️
        </button>
      </div>
    </div>
  );
};
