import React, { useState } from 'react';
import { ArrowLeft, CheckSquare, Square, Printer, Shield, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface ComplianceChecklistProps {
  onBack: () => void;
  onAddXp: (amount: number) => void;
}

interface ChecklistItem {
  id: string;
  clause: string;
  title: string;
  description: string;
  checked: boolean;
}

export const ComplianceAuditChecklist: React.FC<ComplianceChecklistProps> = ({ onBack, onAddXp }) => {
  const [items, setItems] = useState<ChecklistItem[]>([
    {
      id: 'c5_1',
      clause: 'Clause 5',
      title: 'CSMS Policy & Top Management Commitment',
      description: 'Establish organizational cybersecurity policy, define roles, and assign cybersecurity responsibilities.',
      checked: true
    },
    {
      id: 'c6_1',
      clause: 'Clause 6',
      title: 'Supplier Cybersecurity Interface Agreements (DIA)',
      description: 'Establish formal agreements with Tier-1 and Tier-2 suppliers regarding work product delivery and vulnerability SLAs.',
      checked: true
    },
    {
      id: 'c8_1',
      clause: 'Clause 8',
      title: 'Item Definition & Functional Boundaries',
      description: 'Define item functionality, operational environment, interfaces, and external server dependencies.',
      checked: false
    },
    {
      id: 'c15_1',
      clause: 'Clause 15',
      title: 'TARA (Threat Analysis & Risk Assessment)',
      description: 'Identify assets, threat scenarios, attack paths, SFOP impact, and attack feasibility to establish risk levels.',
      checked: false
    },
    {
      id: 'c10_1',
      clause: 'Clause 10',
      title: 'Cybersecurity Goals Formulation',
      description: 'Derive high-level cybersecurity goals from TARA results to mitigate unacceptable risks.',
      checked: false
    },
    {
      id: 'c11_1',
      clause: 'Clause 11',
      title: 'Cybersecurity Concept Architecture',
      description: 'Allocate cybersecurity requirements to hardware components (HSM) and software modules.',
      checked: false
    },
    {
      id: 'c12_1',
      clause: 'Clause 12',
      title: 'Hardware Security Module (HSM) & Secure Boot',
      description: 'Implement root-of-trust, secure boot verification, and isolated cryptographic key storage.',
      checked: false
    },
    {
      id: 'c13_1',
      clause: 'Clause 13',
      title: 'Secure Coding & Implementation Standards',
      description: 'Enforce static code analysis (SAST), memory safety, and secure coding guidelines.',
      checked: false
    },
    {
      id: 'c14_1',
      clause: 'Clause 14',
      title: 'Verification, Fuzz Testing & Penetration Testing',
      description: 'Verify requirements and validate operational security through rigorous fuzzing and pen testing.',
      checked: false
    },
    {
      id: 'c16_1',
      clause: 'Clause 16',
      title: 'Post-Development Vulnerability Monitoring & VSOC',
      description: 'Establish continuous CVE monitoring, incident response, and encrypted OTA patch dispatch workflows.',
      checked: false
    }
  ]);

  const toggleItem = (id: string) => {
    soundFX.playClick();
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const nextState = !item.checked;
        if (nextState) onAddXp(20);
        return { ...item, checked: nextState };
      }
      return item;
    }));
  };

  const completedCount = items.filter(i => i.checked).length;
  const progressPct = Math.round((completedCount / items.length) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6 print:hidden">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>

        <button
          onClick={() => { soundFX.playClick(); window.print(); }}
          className="flex items-center gap-2 font-black bg-yellow-300 hover:bg-yellow-400 border-3 border-slate-900 px-5 py-2.5 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <Printer className="w-5 h-5" />
          <span>Print Audit Report</span>
        </button>
      </div>

      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-2 border-slate-200 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-black uppercase bg-slate-900 text-yellow-300 px-2.5 py-0.5 rounded border border-slate-900">
                ISO 21434 Audit Readiness
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900">Compliance Audit Checklist</h2>
            <p className="text-slate-600 text-sm">Track audit items across all clauses for UN R155 type approval readiness.</p>
          </div>
          <div className="bg-sky-100 border-3 border-slate-900 px-4 py-2 rounded-2xl shadow-[3px_3px_0_0_#0f172a] text-center">
            <div className="text-xs font-black uppercase text-slate-600">Audit Readiness</div>
            <div className="text-2xl font-black text-slate-900">{progressPct}%</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200 border-3 border-slate-900 rounded-full h-4 overflow-hidden p-0.5 shadow-[2px_2px_0_0_#0f172a]">
          <div
            className="bg-emerald-400 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Checklist items */}
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`p-4 rounded-2xl border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] cursor-pointer transition-all flex items-start gap-4 ${
                item.checked ? 'bg-emerald-50/70 border-emerald-900' : 'bg-white hover:bg-slate-50'
              }`}
            >
              <div className="mt-0.5 text-slate-900 shrink-0">
                {item.checked ? (
                  <CheckSquare className="w-6 h-6 text-emerald-700 fill-emerald-200" />
                ) : (
                  <Square className="w-6 h-6 text-slate-400" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-black uppercase bg-amber-200 text-slate-900 px-2 py-0.5 rounded border border-slate-900">
                    {item.clause}
                  </span>
                  <h4 className={`font-black text-base ${item.checked ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 font-medium">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
