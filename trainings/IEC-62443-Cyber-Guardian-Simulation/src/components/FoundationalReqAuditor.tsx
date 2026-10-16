import React, { useState } from 'react';
import { FOUNDATIONAL_REQUIREMENTS } from '../data/iecCoreData';
import { soundFx } from '../utils/soundEffects';
import { Shield, CheckCircle2, XCircle, AlertTriangle, Info } from 'lucide-react';

export const FoundationalReqAuditor: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [activeControls, setActiveControls] = useState<Record<string, boolean>>({
    'fr1_mfa': true,
    'fr1_unique': true,
    'fr2_rbac': true,
    'fr2_dual_auth': false,
    'fr3_whitelisting': true,
    'fr3_signed_fw': false,
    'fr4_tls': true,
    'fr5_dpi_firewall': true,
    'fr5_diode': false,
    'fr6_siem': true,
    'fr7_prp': false,
  });

  const toggleControl = (key: string) => {
    soundFx.playClick();
    setActiveControls(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const calculateAuditScore = (): number => {
    const total = Object.keys(activeControls).length;
    const active = Object.values(activeControls).filter(Boolean).length;
    return Math.round((active / total) * 100);
  };

  const auditScore = calculateAuditScore();

  return (
    <div className="bg-yellow-50 border-4 border-black rounded-xl p-5 md:p-6 shadow-[8px_8px_0px_#000] my-6">
      <div className="border-b-4 border-black pb-4 mb-5">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-black text-yellow-400 font-black text-xs px-2.5 py-1 rounded">IEC 62443-3-3 AUDITOR</span>
          <span className="bg-emerald-300 text-emerald-950 font-extrabold text-xs px-2.5 py-1 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
            7 FOUNDATIONAL REQUIREMENTS
          </span>
        </div>
        <h3 className="font-black text-xl md:text-2xl text-black">FR1-FR7 AUDIT & GAP ANALYSIS</h3>
      </div>

      <p className="text-sm font-bold text-slate-800 mb-6 bg-white p-3 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
        💡 <strong>Audit Mandate:</strong> Toggle the security controls currently active in your plant to calculate your Achieved Security Level (SL-A) and reveal compliance gaps!
      </p>

      {/* Audit Checklist by FR */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {FOUNDATIONAL_REQUIREMENTS.map((fr) => (
          <div key={fr.id} className="bg-white border-3 border-black p-4 rounded-lg shadow-[3px_3px_0px_#000]">
            <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-3">
              <span className="bg-black text-yellow-400 font-black text-xs px-2 py-0.5 rounded">{fr.id}</span>
              <h4 className="font-extrabold text-sm text-black">{fr.name.split('(')[0]}</h4>
            </div>

            <p className="text-xs text-slate-600 mb-3">{fr.description}</p>

            <div className="space-y-2 text-xs font-bold">
              {fr.id === 'FR1' && (
                <>
                  <button
                    onClick={() => toggleControl('fr1_unique')}
                    className={`w-full text-left p-2 border-2 border-black rounded flex items-center justify-between ${
                      activeControls['fr1_unique'] ? 'bg-emerald-200 text-emerald-950' : 'bg-red-100 text-red-950'
                    }`}
                  >
                    <span>Unique accounts for every operator (No shared admin)</span>
                    {activeControls['fr1_unique'] ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-red-700" />}
                  </button>
                  <button
                    onClick={() => toggleControl('fr1_mfa')}
                    className={`w-full text-left p-2 border-2 border-black rounded flex items-center justify-between ${
                      activeControls['fr1_mfa'] ? 'bg-emerald-200 text-emerald-950' : 'bg-red-100 text-red-950'
                    }`}
                  >
                    <span>Multi-Factor Auth (MFA) for remote/wireless access</span>
                    {activeControls['fr1_mfa'] ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-red-700" />}
                  </button>
                </>
              )}

              {fr.id === 'FR2' && (
                <>
                  <button
                    onClick={() => toggleControl('fr2_rbac')}
                    className={`w-full text-left p-2 border-2 border-black rounded flex items-center justify-between ${
                      activeControls['fr2_rbac'] ? 'bg-emerald-200 text-emerald-950' : 'bg-red-100 text-red-950'
                    }`}
                  >
                    <span>Role-Based Access Control (RBAC) enforced on HMIs</span>
                    {activeControls['fr2_rbac'] ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-red-700" />}
                  </button>
                  <button
                    onClick={() => toggleControl('fr2_dual_auth')}
                    className={`w-full text-left p-2 border-2 border-black rounded flex items-center justify-between ${
                      activeControls['fr2_dual_auth'] ? 'bg-emerald-200 text-emerald-950' : 'bg-red-100 text-red-950'
                    }`}
                  >
                    <span>Dual-authorization required for SIS valve overrides</span>
                    {activeControls['fr2_dual_auth'] ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-red-700" />}
                  </button>
                </>
              )}

              {fr.id === 'FR3' && (
                <>
                  <button
                    onClick={() => toggleControl('fr3_whitelisting')}
                    className={`w-full text-left p-2 border-2 border-black rounded flex items-center justify-between ${
                      activeControls['fr3_whitelisting'] ? 'bg-emerald-200 text-emerald-950' : 'bg-red-100 text-red-950'
                    }`}
                  >
                    <span>Application whitelisting on engineering workstations</span>
                    {activeControls['fr3_whitelisting'] ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-red-700" />}
                  </button>
                  <button
                    onClick={() => toggleControl('fr3_signed_fw')}
                    className={`w-full text-left p-2 border-2 border-black rounded flex items-center justify-between ${
                      activeControls['fr3_signed_fw'] ? 'bg-emerald-200 text-emerald-950' : 'bg-red-100 text-red-950'
                    }`}
                  >
                    <span>Cryptographically signed PLC firmware validation</span>
                    {activeControls['fr3_signed_fw'] ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-red-700" />}
                  </button>
                </>
              )}

              {fr.id === 'FR4' && (
                <button
                  onClick={() => toggleControl('fr4_tls')}
                  className={`w-full text-left p-2 border-2 border-black rounded flex items-center justify-between ${
                    activeControls['fr4_tls'] ? 'bg-emerald-200 text-emerald-950' : 'bg-red-100 text-red-950'
                  }`}
                >
                  <span>TLS 1.3 encryption on SCADA web & database channels</span>
                  {activeControls['fr4_tls'] ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-red-700" />}
                </button>
              )}

              {fr.id === 'FR5' && (
                <>
                  <button
                    onClick={() => toggleControl('fr5_dpi_firewall')}
                    className={`w-full text-left p-2 border-2 border-black rounded flex items-center justify-between ${
                      activeControls['fr5_dpi_firewall'] ? 'bg-emerald-200 text-emerald-950' : 'bg-red-100 text-red-950'
                    }`}
                  >
                    <span>Deep Packet Inspection (DPI) industrial firewalls</span>
                    {activeControls['fr5_dpi_firewall'] ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-red-700" />}
                  </button>
                  <button
                    onClick={() => toggleControl('fr5_diode')}
                    className={`w-full text-left p-2 border-2 border-black rounded flex items-center justify-between ${
                      activeControls['fr5_diode'] ? 'bg-emerald-200 text-emerald-950' : 'bg-red-100 text-red-950'
                    }`}
                  >
                    <span>Unidirectional Data Diode on Level 3 to Level 4 boundary</span>
                    {activeControls['fr5_diode'] ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-red-700" />}
                  </button>
                </>
              )}

              {fr.id === 'FR6' && (
                <button
                  onClick={() => toggleControl('fr6_siem')}
                  className={`w-full text-left p-2 border-2 border-black rounded flex items-center justify-between ${
                    activeControls['fr6_siem'] ? 'bg-emerald-200 text-emerald-950' : 'bg-red-100 text-red-950'
                  }`}
                >
                  <span>Centralized Syslog & OT Network Anomaly Detection (NDR)</span>
                  {activeControls['fr6_siem'] ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-red-700" />}
                </button>
              )}

              {fr.id === 'FR7' && (
                <button
                  onClick={() => toggleControl('fr7_prp')}
                  className={`w-full text-left p-2 border-2 border-black rounded flex items-center justify-between ${
                    activeControls['fr7_prp'] ? 'bg-emerald-200 text-emerald-950' : 'bg-red-100 text-red-950'
                  }`}
                >
                  <span>Redundant Ring Architecture (PRP/HSR) & DoS Rate-Limiting</span>
                  {activeControls['fr7_prp'] ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-red-700" />}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Audit Rating Score */}
      <div className="bg-emerald-200 border-4 border-black p-5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[6px_6px_0px_#000] mb-6">
        <div>
          <div className="text-xs font-black uppercase text-emerald-950">PLANT AUDIT COMPLIANCE SCORE:</div>
          <div className="text-3xl font-black text-black">{auditScore}% ACHIEVED</div>
        </div>
        <div className="bg-black text-yellow-300 font-extrabold text-xs px-3 py-2 rounded">
          {auditScore >= 80 ? 'HIGH SL-A CONFORMITY' : 'GAP REMEDIATION REQUIRED'}
        </div>
      </div>

      {/* Completion Button */}
      <div className="text-right">
        <button
          onClick={() => {
            soundFx.playSuccess();
            onComplete();
          }}
          className="bg-black hover:bg-slate-800 text-yellow-400 border-2 border-black font-black text-sm px-6 py-3 rounded-lg shadow-[4px_4px_0px_#fff] active:translate-x-1 active:translate-y-1 transition-all"
        >
          COMPLETE AUDIT & CONTINUE ➔
        </button>
      </div>
    </div>
  );
};
