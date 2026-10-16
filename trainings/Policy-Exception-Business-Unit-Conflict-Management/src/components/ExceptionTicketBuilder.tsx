import React, { useState } from 'react';
import { ExceptionTicket } from '../types';
import { COMPENSATING_CONTROLS_CATALOG } from '../data/controlsCatalog';
import { soundFX } from '../utils/soundEffects';
import { FileText, ShieldCheck, Clock, CheckCircle2, AlertTriangle, Send } from 'lucide-react';

interface ExceptionTicketBuilderProps {
  onCompleteModule4?: (ticket: ExceptionTicket) => void;
}

export const ExceptionTicketBuilder: React.FC<ExceptionTicketBuilderProps> = ({ onCompleteModule4 }) => {
  const [title, setTitle] = useState('Titan Corp Data Retention & Staging Build Waiver');
  const [businessUnit, setBusinessUnit] = useState('Enterprise Sales & R&D');
  const [requesterName, setRequesterName] = useState('Marcus Vance & Dr. Elena Rostova');
  const [policyViolated, setPolicyViolated] = useState('ISO 27001 A.8.24 (Encryption at Rest) & A.8.28 (Secure Coding Pipeline)');
  const [justification, setJustification] = useState('Securing $12M Titan Corp contract and enabling Project Titan TechSummit release window.');
  const [durationDays, setDurationDays] = useState<number>(90);
  const [selectedControls, setSelectedControls] = useState<string[]>([
    'ctrl-net-seg',
    'ctrl-kms-cmk',
    'ctrl-ebpf-light',
    'ctrl-auto-sunset'
  ]);
  const [isSignedByCISO, setIsSignedByCISO] = useState(true);
  const [isSignedByCounsel, setIsSignedByCounsel] = useState(true);
  const [isSignedByRequester, setIsSignedByRequester] = useState(true);
  const [submittedTicket, setSubmittedTicket] = useState<ExceptionTicket | null>(null);

  const toggleControl = (id: string) => {
    soundFX.playSound('CLICK');
    if (selectedControls.includes(id)) {
      setSelectedControls(selectedControls.filter((c) => c !== id));
    } else {
      setSelectedControls([...selectedControls, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playSound('APPROVED!');

    const ticket: ExceptionTicket = {
      id: `EXC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      title,
      businessUnit,
      requesterName,
      requesterRole: 'VP of Business Unit',
      policyViolated,
      businessJustification: justification,
      inherentRiskLevel: 'High',
      selectedControls,
      durationDays,
      residualRiskLevel: 'Low',
      riskOwner: requesterName,
      approvalStatus: 'Approved',
      timestamp: new Date().toISOString().split('T')[0]
    };

    setSubmittedTicket(ticket);

    if (onCompleteModule4) {
      onCompleteModule4(ticket);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-2 sm:p-4 md:p-6 select-none">
      {/* Header Banner */}
      <div className="bg-yellow-300 border-3 sm:border-4 border-black p-3 sm:p-4 shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 sm:gap-3 transform -rotate-0.5">
        <div>
          <div className="bg-black text-yellow-300 font-black px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-xs uppercase inline-block border border-yellow-300 mb-1">
            MODULE 4: FORMAL EXCEPTION TICKET BUILDER
          </div>
          <h2 className="font-black text-lg sm:text-xl text-black uppercase tracking-tight">
            ISO 27001 & NIST SP 800-39 Formal Risk Acceptance Ticket
          </h2>
        </div>
        <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-black shrink-0" />
      </div>

      {!submittedTicket ? (
        <form onSubmit={handleSubmit} className="bg-white border-3 sm:border-4 border-black p-4 sm:p-6 shadow-[5px_5px_0px_#000] sm:shadow-[8px_8px_0px_#000] space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="font-black text-[11px] sm:text-xs uppercase text-black block mb-1">
                1. EXCEPTION REQUEST TITLE
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-zinc-50 border-2 border-black p-2 font-bold text-xs sm:text-sm text-black focus:outline-none focus:bg-yellow-50"
                required
              />
            </div>

            <div>
              <label className="font-black text-[11px] sm:text-xs uppercase text-black block mb-1">
                2. REQUESTING BUSINESS UNIT & OWNER
              </label>
              <input
                type="text"
                value={requesterName}
                onChange={(e) => setRequesterName(e.target.value)}
                className="w-full bg-zinc-50 border-2 border-black p-2 font-bold text-xs sm:text-sm text-black focus:outline-none focus:bg-yellow-50"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="font-black text-[11px] sm:text-xs uppercase text-black block mb-1">
                3. VIOLATED BASELINE SECURITY POLICY
              </label>
              <input
                type="text"
                value={policyViolated}
                onChange={(e) => setPolicyViolated(e.target.value)}
                className="w-full bg-zinc-50 border-2 border-black p-2 font-bold text-xs sm:text-sm text-black focus:outline-none focus:bg-yellow-50"
                required
              />
            </div>

            <div>
              <label className="font-black text-[11px] sm:text-xs uppercase text-black block mb-1">
                4. SUNSET EXPIRED DURATION (DAYS)
              </label>
              <select
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                className="w-full bg-zinc-50 border-2 border-black p-2 font-black text-xs sm:text-sm text-black focus:outline-none focus:bg-yellow-50 cursor-pointer"
              >
                <option value={30}>30 Days (High Priority Review)</option>
                <option value={60}>60 Days (Standard Window)</option>
                <option value={90}>90 Days (Maximum ISO Sunset Expiration)</option>
                <option value={180}>180 Days (Requires Board Re-approval)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-black text-[11px] sm:text-xs uppercase text-black block mb-1">
              5. BUSINESS JUSTIFICATION & REVENUE VALUE
            </label>
            <textarea
              value={justification}
              onChange={(e) => setJustification(e.target.value)}
              rows={2}
              className="w-full bg-zinc-50 border-2 border-black p-2 font-bold text-xs sm:text-sm text-black focus:outline-none focus:bg-yellow-50"
              required
            />
          </div>

          {/* Compensating Controls Attachment Grid */}
          <div>
            <label className="font-black text-[11px] sm:text-xs uppercase text-black block mb-2">
              6. ATTACHED COMPENSATING CONTROLS
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COMPENSATING_CONTROLS_CATALOG.map((ctrl) => {
                const isSelected = selectedControls.includes(ctrl.id);
                return (
                  <button
                    key={ctrl.id}
                    type="button"
                    onClick={() => toggleControl(ctrl.id)}
                    className={`p-2 sm:p-2.5 text-left border-2 border-black font-extrabold text-xs transition-all shadow-[2px_2px_0px_#000] flex items-center justify-between gap-2 cursor-pointer ${
                      isSelected ? 'bg-emerald-300 text-black border-2 sm:border-3' : 'bg-zinc-50 text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    <span className="truncate">{ctrl.name}</span>
                    <span className="text-[9px] sm:text-[10px] uppercase font-black px-1.5 py-0.5 bg-black text-white rounded shrink-0">
                      {isSelected ? 'ATTACHED' : 'ADD'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Signature Verification Block */}
          <div className="bg-amber-50 border-2 sm:border-3 border-black p-3 sm:p-4 shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000]">
            <h4 className="font-black text-[11px] sm:text-xs uppercase text-black mb-3 pb-1 border-b border-black">
              7. MULTI-SIGNATURE C-LEVEL RISK APPROVAL BLOCK
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
              <label className="flex items-center gap-2 cursor-pointer bg-white p-2 border border-black text-xs font-black">
                <input
                  type="checkbox"
                  checked={isSignedByCISO}
                  onChange={(e) => setIsSignedByCISO(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600"
                />
                <span>CISO Sign-Off (Tech Risk)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer bg-white p-2 border border-black text-xs font-black">
                <input
                  type="checkbox"
                  checked={isSignedByCounsel}
                  onChange={(e) => setIsSignedByCounsel(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600"
                />
                <span>General Counsel (Legal)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer bg-white p-2 border border-black text-xs font-black">
                <input
                  type="checkbox"
                  checked={isSignedByRequester}
                  onChange={(e) => setIsSignedByRequester(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600"
                />
                <span>Risk Owner (Business Lead)</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-base uppercase py-3 border-3 border-black shadow-[4px_4px_0px_#000] active:translate-y-0.5 transition-transform flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5 text-yellow-300" />
            <span>REGISTER FORMAL EXCEPTION TICKET & SIGN-OFF</span>
          </button>
        </form>
      ) : (
        /* Render Formal Approved Ticket Certificate */
        <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_#000] space-y-6 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:12px_12px]">
          <div className="flex items-center justify-between border-b-4 border-black pb-3">
            <div>
              <span className="bg-emerald-400 text-black font-black text-xs px-2.5 py-0.5 uppercase border border-black shadow-[2px_2px_0px_#000]">
                STATUS: {submittedTicket.approvalStatus.toUpperCase()}
              </span>
              <h3 className="font-black text-2xl text-black mt-2">
                TICKET REF: {submittedTicket.id}
              </h3>
            </div>
            <ShieldCheck className="w-10 h-10 text-emerald-600" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-extrabold text-black">
            <div className="bg-zinc-50 p-3 border-2 border-black">
              <span className="text-zinc-500 uppercase block">Title:</span>
              <span className="text-sm font-black">{submittedTicket.title}</span>
            </div>
            <div className="bg-zinc-50 p-3 border-2 border-black">
              <span className="text-zinc-500 uppercase block">Risk Owner:</span>
              <span className="text-sm font-black">{submittedTicket.riskOwner}</span>
            </div>
            <div className="bg-zinc-50 p-3 border-2 border-black">
              <span className="text-zinc-500 uppercase block">Policy Violated:</span>
              <span>{submittedTicket.policyViolated}</span>
            </div>
            <div className="bg-zinc-50 p-3 border-2 border-black">
              <span className="text-zinc-500 uppercase block">Sunset Expiration:</span>
              <span className="text-red-600 font-black">{submittedTicket.durationDays} Days from {submittedTicket.timestamp}</span>
            </div>
          </div>

          <div className="bg-yellow-100 border-2 border-black p-3 text-xs font-extrabold">
            <span className="text-black uppercase font-black block mb-1">Business Justification:</span>
            <p className="text-zinc-900">{submittedTicket.businessJustification}</p>
          </div>

          <div className="bg-emerald-50 border-2 border-black p-3 text-xs font-extrabold">
            <span className="text-black uppercase font-black block mb-2">Compensating Controls Package:</span>
            <ul className="list-disc pl-5 space-y-1">
              {submittedTicket.selectedControls.map((cid) => {
                const c = COMPENSATING_CONTROLS_CATALOG.find((item) => item.id === cid);
                return <li key={cid}>{c ? `${c.name} (${c.isoReference})` : cid}</li>;
              })}
            </ul>
          </div>

          <div className="border-t-2 border-black pt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-black text-emerald-800">
            <span>✅ Signed & Sealed by CISO, General Counsel & Risk Owner</span>
            <span>Audited under ISO 27001 Annex A.5.31 Standards</span>
          </div>
        </div>
      )}
    </div>
  );
};
