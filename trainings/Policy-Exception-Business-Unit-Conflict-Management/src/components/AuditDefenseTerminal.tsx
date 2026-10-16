import React, { useState } from 'react';
import { ExceptionTicket } from '../types';
import { soundFX } from '../utils/soundEffects';
import { Terminal, Shield, CheckCircle2, FileCheck, Eye, Lock, HardDrive } from 'lucide-react';

interface AuditDefenseTerminalProps {
  ticket?: ExceptionTicket | null;
  onCompleteModule5?: () => void;
}

export const AuditDefenseTerminal: React.FC<AuditDefenseTerminalProps> = ({ ticket, onCompleteModule5 }) => {
  const [activeTab, setActiveTab] = useState<'evidence' | 'telemetry' | 'opinion'>('evidence');
  const [hasInspectedAll, setHasInspectedAll] = useState(false);

  const defaultTicket: ExceptionTicket = ticket || {
    id: 'EXC-2026-89',
    title: 'Titan Corp Data Retention & Staging Build Waiver',
    businessUnit: 'Enterprise Sales & R&D',
    requesterName: 'Marcus Vance & Dr. Elena Rostova',
    requesterRole: 'VP of Business Unit',
    policyViolated: 'ISO 27001 A.8.24 (Encryption at Rest) & A.8.28 (Secure Coding Pipeline)',
    businessJustification: 'Securing $12M Titan Corp contract and enabling Project Titan TechSummit release window.',
    inherentRiskLevel: 'High',
    selectedControls: ['ctrl-net-seg', 'ctrl-kms-cmk', 'ctrl-ebpf-light', 'ctrl-auto-sunset'],
    durationDays: 90,
    residualRiskLevel: 'Low',
    riskOwner: 'Marcus Vance',
    approvalStatus: 'Approved',
    timestamp: '2026-02-01'
  };

  const sampleTelemetryLogs = [
    {
      timestamp: '2026-02-01 09:14:22',
      event: 'KMS_BYOK_KEY_GENERATE',
      details: 'Customer KMS Key Pair Provisioned in HSM (Tenant: TitanCorp_EU)',
      status: 'VERIFIED'
    },
    {
      timestamp: '2026-02-01 11:30:05',
      event: 'EBPF_PROBE_DEPLOY',
      details: 'Lightweight kernel collector attached to build nodes 01-50',
      status: 'VERIFIED'
    },
    {
      timestamp: '2026-02-01 14:00:00',
      event: 'CISO_BOARD_SIG_VERIFY',
      details: 'Multi-signature board approval logged to immutable ledger',
      status: 'VERIFIED'
    },
    {
      timestamp: '2026-05-02 00:00:01',
      event: 'SUNSET_KILLSWITCH_EXECUTE',
      details: 'Automated 90-day bot executed key revocation & policy reset',
      status: 'VERIFIED'
    }
  ];

  const handleInspectTelemetry = () => {
    soundFX.playSound('COMPLIANCE CLEAR!');
    setActiveTab('telemetry');
    setHasInspectedAll(true);
  };

  const handleGenerateOpinion = () => {
    soundFX.playSound('APPROVED!');
    setActiveTab('opinion');
    if (onCompleteModule5) {
      onCompleteModule5();
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-2 sm:p-4 md:p-6 select-none">
      {/* Header Banner */}
      <div className="bg-emerald-400 border-3 sm:border-4 border-black p-3 sm:p-4 shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 sm:gap-3 transform -rotate-0.5">
        <div>
          <div className="bg-black text-emerald-300 font-black px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-xs uppercase inline-block border border-emerald-300 mb-1">
            MODULE 5: EXTERNAL COMPLIANCE EVIDENCE TERMINAL
          </div>
          <h2 className="font-black text-lg sm:text-xl text-black uppercase tracking-tight">
            ISO/IEC 27001:2022 & SOC 2 Type II Evidence Chain
          </h2>
        </div>
        <Terminal className="w-6 h-6 sm:w-8 sm:h-8 text-black shrink-0" />
      </div>

      {/* Terminal Sub-Navigation */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 border-b-2 border-black pb-2">
        <button
          onClick={() => setActiveTab('evidence')}
          className={`px-2.5 sm:px-3 py-1 sm:py-1.5 font-black text-[10px] sm:text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-1 sm:gap-1.5 cursor-pointer ${
            activeTab === 'evidence' ? 'bg-yellow-300 text-black' : 'bg-white text-zinc-700'
          }`}
        >
          <FileCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span>1. Registry</span>
        </button>

        <button
          onClick={handleInspectTelemetry}
          className={`px-2.5 sm:px-3 py-1 sm:py-1.5 font-black text-[10px] sm:text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-1 sm:gap-1.5 cursor-pointer ${
            activeTab === 'telemetry' ? 'bg-yellow-300 text-black' : 'bg-white text-zinc-700'
          }`}
        >
          <HardDrive className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span>2. Telemetry Logs</span>
        </button>

        <button
          onClick={handleGenerateOpinion}
          className={`px-2.5 sm:px-3 py-1 sm:py-1.5 font-black text-[10px] sm:text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-1 sm:gap-1.5 cursor-pointer ${
            activeTab === 'opinion' ? 'bg-emerald-400 text-black' : 'bg-white text-zinc-700'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span>3. Audit Opinion</span>
        </button>
      </div>

      {/* Tab 1: Exception Registry View */}
      {activeTab === 'evidence' && (
        <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_#000] space-y-4">
          <div className="flex items-center justify-between pb-2 border-b-2 border-black">
            <span className="font-black text-sm uppercase text-black">
              EVIDENCE DOCKET: {defaultTicket.id}
            </span>
            <span className="bg-black text-white text-xs font-black px-2 py-0.5">
              REGISTERED IN IMMUTABLE LEDGER
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-bold text-black">
            <div className="bg-zinc-50 p-3 border border-black">
              <span className="text-zinc-500 uppercase block">Ticket Identifier:</span>
              <span className="font-black text-sm">{defaultTicket.id}</span>
            </div>
            <div className="bg-zinc-50 p-3 border border-black">
              <span className="text-zinc-500 uppercase block">Risk Owner Accountable:</span>
              <span className="font-black text-sm">{defaultTicket.riskOwner}</span>
            </div>
            <div className="bg-zinc-50 p-3 border border-black">
              <span className="text-zinc-500 uppercase block">Violated Policy Framework:</span>
              <span>{defaultTicket.policyViolated}</span>
            </div>
            <div className="bg-zinc-50 p-3 border border-black">
              <span className="text-zinc-500 uppercase block">Hard Sunset Limit:</span>
              <span className="text-emerald-700 font-black">{defaultTicket.durationDays} Days (Enforced)</span>
            </div>
          </div>

          <button
            onClick={handleInspectTelemetry}
            className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-black text-sm uppercase py-3 border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            <span>INSPECT TIMESTAMPED CONTROL TELEMETRY LOGS</span>
          </button>
        </div>
      )}

      {/* Tab 2: Control Telemetry Terminal */}
      {activeTab === 'telemetry' && (
        <div className="bg-zinc-950 text-emerald-400 border-4 border-black p-5 shadow-[8px_8px_0px_#000] font-mono text-xs space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2 text-zinc-400">
            <span className="font-bold uppercase flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              AUDIT_LOG_CHAIN_OF_CUSTODY.RAW
            </span>
            <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 border border-emerald-800">
              HASH_SHA256_VERIFIED
            </span>
          </div>

          <div className="space-y-2">
            {sampleTelemetryLogs.map((log, idx) => (
              <div key={idx} className="bg-zinc-900/80 p-2.5 border border-zinc-800 rounded flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-zinc-500 mr-2">[{log.timestamp}]</span>
                  <span className="text-yellow-300 font-bold mr-2">{log.event}</span>
                  <p className="text-zinc-300 mt-0.5 text-[11px]">{log.details}</p>
                </div>
                <span className="bg-emerald-900 text-emerald-200 text-[10px] font-bold px-1.5 py-0.5 rounded">
                  {log.status}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={handleGenerateOpinion}
            className="w-full bg-emerald-400 hover:bg-emerald-300 text-black font-black font-sans text-sm uppercase py-3 border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>GENERATE UNQUALIFIED CLEAN AUDIT REPORT</span>
          </button>
        </div>
      )}

      {/* Tab 3: Final Unqualified Audit Certificate */}
      {activeTab === 'opinion' && (
        <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_#000] text-center space-y-4 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:12px_12px]">
          <div className="inline-block bg-yellow-300 border-3 border-black px-4 py-1 font-black text-sm uppercase transform -rotate-1 shadow-[3px_3px_0px_#000]">
            OFFICIAL AUDIT REPORT CERTIFICATE
          </div>

          <h3 className="font-black text-3xl text-black uppercase tracking-tight">
            UNQUALIFIED CLEAN AUDIT OPINION
          </h3>

          <p className="font-extrabold text-sm text-zinc-800 max-w-2xl mx-auto leading-relaxed">
            "The enterprise Policy Exception Management framework demonstrates full compliance with ISO/IEC 27001:2022 Annex A controls and NIST SP 800-39 risk governance principles. All policy exceptions were appropriately authorized, monitored via compensating controls, and strictly expired upon sunset limits."
          </p>

          <div className="inline-flex items-center gap-2 bg-emerald-100 border-2 border-black px-4 py-2 font-black text-xs text-emerald-900">
            <CheckCircle2 className="w-5 h-5 text-emerald-700" />
            <span>ISO 27001 & SOC 2 TYPE II CERTIFICATIONS CERTIFIED GREEN</span>
          </div>
        </div>
      )}
    </div>
  );
};
