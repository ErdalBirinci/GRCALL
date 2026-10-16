import React, { useState } from 'react';
import { ShieldAlert, ArrowRight, CheckCircle2, RotateCcw, X } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface IncidentPlaybookModalProps {
  onClose: () => void;
}

interface PlaybookStep {
  id: string;
  title: string;
  situation: string;
  options: {
    label: string;
    nextStepId: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

const PLAYBOOK_STEPS: Record<string, PlaybookStep> = {
  step1: {
    id: 'step1',
    title: 'Phase 1: Detection & Initial Triage',
    situation: 'An automated alert triggers at 02:00 AM on a PROTECTED network: suspicious lateral movement detected from a VPN IP address to the domain controller.',
    options: [
      {
        label: 'A. Immediately wipe the domain controller server to stop potential ransomware.',
        nextStepId: 'failed_wipe',
        isCorrect: false,
        feedback: 'WRONG! Wiping immediately destroys forensic volatile RAM logs needed for ACSC analysis!'
      },
      {
        label: 'B. Isolate the affected host from network, capture volatile memory dump, and notify ACSC per ISM-0120 within 12 hours.',
        nextStepId: 'step2',
        isCorrect: true,
        feedback: 'EXCELLENT! Preserving RAM evidence and notifying the ACSC meets mandatory ISM requirements.'
      }
    ]
  },
  step2: {
    id: 'step2',
    title: 'Phase 2: Containment & Scope Identification',
    situation: 'Memory analysis confirms an adversary dumped LSASS domain admin hashes. The adversary is maintaining persistence via a rogue Kerberos Golden Ticket.',
    options: [
      {
        label: 'A. Reset Kerberos krbtgt account password twice and revoke active kerberos tickets domain-wide.',
        nextStepId: 'step3',
        isCorrect: true,
        feedback: 'CORRECT! Resetting krbtgt twice purges golden ticket persistence across the Active Directory forest.'
      },
      {
        label: 'B. Simply change the compromised admin user password and restart the server.',
        nextStepId: 'failed_ticket',
        isCorrect: false,
        feedback: 'INSUFFICIENT! Golden tickets remain valid even after user password changes until krbtgt is reset twice!'
      }
    ]
  },
  step3: {
    id: 'step3',
    title: 'Phase 3: Eradication & Post-Incident Report',
    situation: 'Threat actor persistence is eliminated. ACSC Cyber Threat Report is finalized with root cause analysis.',
    options: [
      {
        label: 'A. Complete Phase 3 Eradication & submit final incident report to the ACSC and Minister.',
        nextStepId: 'success',
        isCorrect: true,
        feedback: 'CONGRATULATIONS! You successfully managed a critical incident according to ISM & ACSC guidelines!'
      }
    ]
  }
};

export const IncidentPlaybookModal: React.FC<IncidentPlaybookModalProps> = ({ onClose }) => {
  const [currentStepId, setCurrentStepId] = useState('step1');
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);

  const step = PLAYBOOK_STEPS[currentStepId];

  const handleSelectOption = (idx: number, opt: PlaybookStep['options'][0]) => {
    setSelectedOptionIdx(idx);
    if (opt.isCorrect) {
      soundFx.playSuccess();
    } else {
      soundFx.playError();
    }
  };

  const handleAdvance = (nextId: string) => {
    soundFx.playClick();
    setSelectedOptionIdx(null);
    setCurrentStepId(nextId);
  };

  const handleRestart = () => {
    soundFx.playClick();
    setSelectedOptionIdx(null);
    setCurrentStepId('step1');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white comic-border-lg rounded-3xl max-w-2xl w-full p-6 md:p-8 relative shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-200 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500 border-2 border-slate-900 flex items-center justify-center text-white">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-slate-900 text-amber-400 rounded">
                ACSC IR Playbook
              </span>
              <h2 className="text-xl font-black text-slate-900">National Cyber Incident Decision Tree</h2>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step View */}
        {currentStepId === 'success' ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-emerald-400 rounded-2xl border-3 border-slate-900 mx-auto flex items-center justify-center mb-3">
              <CheckCircle2 className="w-10 h-10 text-slate-950" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">INCIDENT RESOLVED SUCCESSFULLY!</h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto mb-6">
              You executed proper ACSC containment, preserved forensic evidence, purged golden tickets, and satisfied Australian SOCI/ISM reporting obligations.
            </p>
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] cursor-pointer inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Practice Again</span>
            </button>
          </div>
        ) : currentStepId.startsWith('failed') ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-rose-500 rounded-2xl border-3 border-slate-900 mx-auto flex items-center justify-center mb-3 text-white font-black text-2xl">
              ⚠️
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">CRITICAL AUDIT ERROR</h3>
            <p className="text-xs text-rose-700 font-bold max-w-md mx-auto mb-6">
              {currentStepId === 'failed_wipe'
                ? 'Wiping the server destroyed critical forensic RAM logs needed to identify the adversary threat group.'
                : 'Failing to reset krbtgt allowed the adversary to maintain persistent domain access.'}
            </p>
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] cursor-pointer inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Incident Simulation</span>
            </button>
          </div>
        ) : (
          <div>
            <div className="bg-amber-50 p-4 rounded-2xl border-2 border-slate-900 mb-6">
              <span className="text-[10px] font-black uppercase text-amber-700 block mb-1">{step.title}</span>
              <p className="text-xs font-bold text-slate-900 leading-relaxed">{step.situation}</p>
            </div>

            <div className="space-y-3 mb-6">
              {step.options.map((opt, idx) => {
                const isSelected = selectedOptionIdx === idx;

                return (
                  <div key={idx}>
                    <button
                      onClick={() => handleSelectOption(idx, opt)}
                      className={`w-full p-3.5 rounded-xl border-2 text-xs text-left font-bold transition-all cursor-pointer ${
                        isSelected
                          ? opt.isCorrect
                            ? 'bg-emerald-400 border-slate-900 text-slate-950 font-black'
                            : 'bg-rose-400 border-slate-900 text-slate-950 font-black'
                          : 'bg-white hover:bg-slate-50 border-slate-900 text-slate-800'
                      }`}
                    >
                      {opt.label}
                    </button>

                    {isSelected && (
                      <div className={`mt-2 p-3 rounded-xl border-2 text-xs font-bold ${
                        opt.isCorrect ? 'bg-emerald-50 border-emerald-900 text-emerald-950' : 'bg-rose-50 border-rose-900 text-rose-950'
                      }`}>
                        {opt.feedback}
                        {opt.isCorrect && (
                          <button
                            onClick={() => handleAdvance(opt.nextStepId)}
                            className="mt-3 w-full py-2 bg-slate-900 text-amber-400 font-black rounded-lg text-xs comic-border cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <span>Proceed to Next Incident Phase</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
