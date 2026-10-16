import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, AlertTriangle, FileSpreadsheet, Info } from 'lucide-react';
import { FindingSeverity } from '../types';
import { soundFx } from '../utils/sound';

interface IsmsControlMatrixModalProps {
  isOpen: boolean;
  onClose: () => void;
  findingsLog: {
    moduleId: string;
    moduleTitle: string;
    clause: string;
    finding: FindingSeverity;
  }[];
}

interface AnnexAControl {
  id: string;
  category: 'Organizational' | 'People' | 'Physical' | 'Technological';
  title: string;
  clause: string;
  description: string;
  framework: string;
}

const ANNEX_A_CONTROLS: AnnexAControl[] = [
  {
    id: 'A.5.15',
    category: 'Organizational',
    title: 'Access Control Policy',
    clause: 'ISO 27001:2022 A.5.15 / SOC 2 CC6.1',
    description: 'Rules for granting, modifying, and revoking user access rights across all corporate assets.',
    framework: 'ISO 27001 / SOC 2',
  },
  {
    id: 'A.5.18',
    category: 'Organizational',
    title: 'Access Rights Management',
    clause: 'ISO 27001:2022 A.5.18',
    description: 'Formal process for provisioning, quarterly reviews, and immediate termination of access.',
    framework: 'ISO 27001',
  },
  {
    id: 'A.8.9',
    category: 'Technological',
    title: 'Configuration Management',
    clause: 'ISO 27001:2022 A.8.9 / SOC 2 CC6.8',
    description: 'Enforcing baseline security configurations across cloud infrastructure, databases, and servers.',
    framework: 'ISO 27001 / SOC 2',
  },
  {
    id: 'A.8.25',
    category: 'Technological',
    title: 'Secure Development Life Cycle (SDLC)',
    clause: 'ISO 27001:2022 A.8.25 / SOC 2 CC8.1',
    description: 'Mandatory code reviews, SAST scans, and separation of duties before production deployment.',
    framework: 'ISO 27001 / SOC 2',
  },
  {
    id: 'A.5.19',
    category: 'Organizational',
    title: 'Supplier Relationships & Vendor Risk',
    clause: 'ISO 27001:2022 A.5.19 / SOC 2 CC9.2',
    description: 'Annual security questionnaires, SOC 2 report reviews, and contractual SLA enforcement.',
    framework: 'ISO 27001 / SOC 2',
  },
  {
    id: 'A.5.24',
    category: 'Organizational',
    title: 'Information Security Incident Management',
    clause: 'ISO 27001:2022 A.5.24 / SOC 2 CC7.3',
    description: 'Detection, categorization, escalation, root cause analysis, and post-mortem reporting.',
    framework: 'ISO 27001 / SOC 2',
  },
  {
    id: 'A.5.35',
    category: 'Organizational',
    title: 'Independent Review of Security',
    clause: 'ISO 27001:2022 A.5.35',
    description: 'Annual management reviews, internal audits, and external certification audits.',
    framework: 'ISO 27001',
  },
  {
    id: 'A.7.1',
    category: 'Physical',
    title: 'Physical Security Perimeters & Clean Desk',
    clause: 'ISO 27001:2022 A.7.1 / TISAX VDA ISA 5.0',
    description: 'Access badges, CCTV retention, clean desk/screen policies, and prototype component isolation.',
    framework: 'ISO 27001 / TISAX',
  },
  {
    id: 'A.6.3',
    category: 'People',
    title: 'Information Security Awareness & Training',
    clause: 'ISO 27001:2022 A.6.3 / SOC 2 CC2.2',
    description: 'Onboarding training, annual refresher courses, and targeted phishing simulations.',
    framework: 'ISO 27001 / SOC 2',
  },
];

export const IsmsControlMatrixModal: React.FC<IsmsControlMatrixModalProps> = ({
  isOpen,
  onClose,
  findingsLog,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  if (!isOpen) return null;

  const getStatusForControl = (clause: string) => {
    const finding = findingsLog.find((f) => clause.toLowerCase().includes(f.clause.toLowerCase()) || f.clause.toLowerCase().includes(clause.toLowerCase()));
    if (!finding) return { status: 'UNAUDITED', color: 'bg-slate-100 text-slate-600 border-slate-300' };
    if (finding.finding === 'CONFORMITY') return { status: 'CONFORMITY', color: 'bg-emerald-300 text-emerald-950 border-emerald-900 font-black' };
    if (finding.finding === 'OFI') return { status: 'OFI (OPPORTUNITY)', color: 'bg-yellow-300 text-amber-950 border-amber-900 font-black' };
    if (finding.finding === 'MINOR_NC') return { status: 'MINOR NC', color: 'bg-orange-300 text-orange-950 border-orange-900 font-black' };
    return { status: 'MAJOR NC', color: 'bg-rose-300 text-rose-950 border-rose-900 font-black' };
  };

  const filteredControls = ANNEX_A_CONTROLS.filter(
    (c) => selectedCategory === 'ALL' || c.category === selectedCategory
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border-4 border-slate-950 shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] max-w-4xl w-full p-6 space-y-6 max-h-[90vh] flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between border-b-4 border-slate-950 pb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-400 rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <FileSpreadsheet className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-700 block">
                AUDIT READINESS MATRIX
              </span>
              <h2 className="text-xl md:text-2xl font-black uppercase text-slate-950 tracking-tight">
                ISO 27001:2022 & SOC 2 ISMS CONTROL MATRIX
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              soundFx.playPop();
            }}
            className="p-2 bg-slate-100 hover:bg-rose-100 rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-colors"
          >
            <X className="w-6 h-6 text-slate-950" />
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {['ALL', 'Organizational', 'Technological', 'People', 'Physical'].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                soundFx.playPop();
              }}
              className={`px-3 py-1.5 rounded-xl font-black text-xs uppercase border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-colors ${
                selectedCategory === cat ? 'bg-emerald-400 text-slate-950' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid of Controls */}
        <div className="overflow-y-auto space-y-3 pr-2 flex-1">
          {filteredControls.map((ctrl) => {
            const statusInfo = getStatusForControl(ctrl.id);

            return (
              <div
                key={ctrl.id}
                className="bg-slate-50 p-4 rounded-2xl border-3 border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] space-y-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-yellow-300 text-slate-950 font-black text-[10px] uppercase rounded border border-slate-950">
                      {ctrl.id}
                    </span>
                    <h3 className="text-sm font-black text-slate-950 uppercase">{ctrl.title}</h3>
                  </div>

                  <span className={`px-2.5 py-1 text-[10px] uppercase rounded-lg border ${statusInfo.color}`}>
                    {statusInfo.status}
                  </span>
                </div>

                <p className="text-xs font-bold text-slate-700 leading-relaxed">{ctrl.description}</p>
                <span className="text-[10px] font-black uppercase text-slate-500 block">
                  REF: {ctrl.clause} ({ctrl.framework})
                </span>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="pt-3 border-t-2 border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-slate-600 shrink-0">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-emerald-600" />
            <span>Complete module scenario steps to register official auditor rulings in this matrix.</span>
          </div>

          <button
            onClick={() => {
              onClose();
              soundFx.playPop();
            }}
            className="px-5 py-2 bg-emerald-400 text-slate-950 font-black text-xs uppercase rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-emerald-500 transition-colors"
          >
            CLOSE MATRIX
          </button>
        </div>
      </div>
    </div>
  );
};
