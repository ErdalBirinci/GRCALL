import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, AlertOctagon, FileText, Printer, Plus, Trash2 } from 'lucide-react';
import { FindingType } from '../types';
import { playComicPop, playSuccessChime } from '../utils/audio';

interface AuditChecklistItem {
  id: string;
  clauseRef: string;
  requirement: string;
  evidenceQuestion: string;
  auditorNotes: string;
  finding: FindingType;
}

const DEFAULT_ITEMS: AuditChecklistItem[] = [
  {
    id: 'ac_1',
    clauseRef: '7.1.5.2',
    requirement: 'Measuring equipment must be calibrated or verified at specified intervals.',
    evidenceQuestion: 'Inspect physical calibration stickers on micrometers in Machine Shop B.',
    auditorNotes: 'Gauge mic-04 sticker illegible; past due by 14 days. No quarantine log.',
    finding: 'Major NC',
  },
  {
    id: 'ac_2',
    clauseRef: '8.4.2',
    requirement: 'Organization shall control externally provided processes, products, and services.',
    evidenceQuestion: 'Check if raw titanium bar stock vendor is listed on Approved Supplier List.',
    auditorNotes: 'Titanium LLC listed on ASL with annual audit score of 94%. Certificates on file.',
    finding: 'Conformity',
  },
  {
    id: 'ac_3',
    clauseRef: '9.2.2',
    requirement: 'Select auditors and conduct audits to ensure objectivity and impartiality.',
    evidenceQuestion: 'Verify who conducted the Q3 Internal Audit of the Quality Assurance department.',
    auditorNotes: 'QA Lead audited QA department self-records.',
    finding: 'Major NC',
  },
  {
    id: 'ac_4',
    clauseRef: '5.2.2',
    requirement: 'Quality policy must be available as documented info and understood.',
    evidenceQuestion: 'Interview 3 assembly operators regarding Quality Policy commitments.',
    auditorNotes: 'Operators understood customer satisfaction goal but could not recall continual improvement commitment.',
    finding: 'OFI',
  },
];

export const AuditChecklistBuilder: React.FC = () => {
  const [department, setDepartment] = useState<string>('Manufacturing & Quality Assurance');
  const [leadAuditor, setLeadAuditor] = useState<string>('Inspector Nova (Lead Auditor)');
  const [auditDate, setAuditDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [items, setItems] = useState<AuditChecklistItem[]>(DEFAULT_ITEMS);

  const [newClause, setNewClause] = useState<string>('8.5.1');
  const [newReq, setNewReq] = useState<string>('');
  const [newQuestion, setNewQuestion] = useState<string>('');

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReq.trim() || !newQuestion.trim()) return;
    playComicPop();

    const newItem: AuditChecklistItem = {
      id: `ac_${Date.now()}`,
      clauseRef: newClause,
      requirement: newReq.trim(),
      evidenceQuestion: newQuestion.trim(),
      auditorNotes: 'Pending audit sampling review...',
      finding: 'Conformity',
    };

    setItems((prev) => [...prev, newItem]);
    setNewReq('');
    setNewQuestion('');
  };

  const handleUpdateFinding = (id: string, finding: FindingType) => {
    playSuccessChime();
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, finding } : item))
    );
  };

  const handleUpdateNotes = (id: string, notes: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, auditorNotes: notes } : item))
    );
  };

  const handleDeleteItem = (id: string) => {
    playComicPop();
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handlePrintReport = () => {
    playComicPop();
    window.print();
  };

  const majorCount = items.filter((i) => i.finding === 'Major NC').length;
  const minorCount = items.filter((i) => i.finding === 'Minor NC').length;
  const ofiCount = items.filter((i) => i.finding === 'OFI').length;
  const conformityCount = items.filter((i) => i.finding === 'Conformity').length;

  return (
    <div className="bg-white border-4 border-black rounded-2xl p-5 md:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-3 border-black pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-cyan-500 text-black font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              ISO 19011 AUDIT TRAIL ENGINE
            </span>
            <span className="bg-black text-yellow-300 font-mono font-black text-xs px-2.5 py-0.5 rounded border border-black">
              Lead Auditor Tool
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-black tracking-tight uppercase">
            AUDIT CHECKLIST & FINDINGS REPORT BUILDER
          </h3>
        </div>

        <button
          onClick={handlePrintReport}
          className="px-4 py-2 bg-yellow-400 hover:bg-yellow-300 rounded-xl border-3 border-black font-black text-xs text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 self-start transition-transform hover:scale-105"
        >
          <Printer className="w-4 h-4 text-black" />
          <span>Export Formal Audit Report</span>
        </button>
      </div>

      {/* Audit Meta Parameters Header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-cyan-50 border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
        <div>
          <label className="font-black text-xs text-cyan-950 uppercase block mb-1">
            AUDITED DEPARTMENT / SCOPE:
          </label>
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full bg-white border-2 border-black rounded-lg px-3 py-1.5 font-bold text-xs text-black"
          />
        </div>
        <div>
          <label className="font-black text-xs text-cyan-950 uppercase block mb-1">
            LEAD AUDITOR NAME:
          </label>
          <input
            type="text"
            value={leadAuditor}
            onChange={(e) => setLeadAuditor(e.target.value)}
            className="w-full bg-white border-2 border-black rounded-lg px-3 py-1.5 font-bold text-xs text-black"
          />
        </div>
        <div>
          <label className="font-black text-xs text-cyan-950 uppercase block mb-1">
            AUDIT DATE:
          </label>
          <input
            type="date"
            value={auditDate}
            onChange={(e) => setAuditDate(e.target.value)}
            className="w-full bg-white border-2 border-black rounded-lg px-3 py-1.5 font-bold text-xs text-black"
          />
        </div>
      </div>

      {/* Summary Scorecard Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="bg-emerald-100 border-2 border-black p-3 rounded-xl font-black text-xs text-black flex items-center justify-between">
          <span>CONFORMITIES</span>
          <span className="text-base font-mono bg-emerald-400 px-2 py-0.5 rounded border border-black">
            {conformityCount}
          </span>
        </div>
        <div className="bg-yellow-100 border-2 border-black p-3 rounded-xl font-black text-xs text-black flex items-center justify-between">
          <span>OFI (OPPORTUNITIES)</span>
          <span className="text-base font-mono bg-yellow-400 px-2 py-0.5 rounded border border-black">
            {ofiCount}
          </span>
        </div>
        <div className="bg-amber-100 border-2 border-black p-3 rounded-xl font-black text-xs text-black flex items-center justify-between">
          <span>MINOR NCs</span>
          <span className="text-base font-mono bg-amber-400 px-2 py-0.5 rounded border border-black">
            {minorCount}
          </span>
        </div>
        <div className="bg-rose-100 border-2 border-black p-3 rounded-xl font-black text-xs text-black flex items-center justify-between">
          <span>MAJOR NCs</span>
          <span className="text-base font-mono bg-rose-400 text-black px-2 py-0.5 rounded border border-black">
            {majorCount}
          </span>
        </div>
      </div>

      {/* Interactive Audit Checklist Items */}
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={`border-3 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3 ${
              item.finding === 'Major NC'
                ? 'bg-rose-50'
                : item.finding === 'Minor NC'
                ? 'bg-amber-50'
                : item.finding === 'OFI'
                ? 'bg-yellow-50'
                : 'bg-emerald-50'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-black/20 pb-2">
              <div className="flex items-center gap-2">
                <span className="font-mono font-black text-xs bg-black text-yellow-300 px-2.5 py-0.5 rounded border border-black">
                  Clause {item.clauseRef}
                </span>
                <span className="font-black text-xs text-black">Audit Check #{idx + 1}</span>
              </div>

              {/* Finding Selection Button Group */}
              <div className="flex items-center gap-1 overflow-x-auto">
                {(['Conformity', 'OFI', 'Minor NC', 'Major NC'] as FindingType[]).map((f) => {
                  const isSelected = item.finding === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => handleUpdateFinding(item.id, f)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all border border-black ${
                        isSelected
                          ? f === 'Major NC'
                            ? 'bg-rose-500 text-white font-black scale-105'
                            : f === 'Minor NC'
                            ? 'bg-amber-400 text-black font-black scale-105'
                            : f === 'OFI'
                            ? 'bg-yellow-400 text-black font-black scale-105'
                            : 'bg-emerald-400 text-black font-black scale-105'
                          : 'bg-white text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {f}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => handleDeleteItem(item.id)}
                  className="p-1 hover:bg-rose-200 rounded text-rose-700 ml-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Requirement & Evidence Prompt */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <span className="font-black text-[10px] text-gray-600 uppercase block mb-0.5">
                  ISO 9001 STANDARD REQUIREMENT:
                </span>
                <p className="text-xs font-bold text-black bg-white p-2.5 rounded-lg border border-black">
                  {item.requirement}
                </p>
              </div>

              <div>
                <span className="font-black text-[10px] text-gray-600 uppercase block mb-0.5">
                  AUDITOR EVIDENCE TEST PROMPT:
                </span>
                <p className="text-xs font-bold text-black bg-white p-2.5 rounded-lg border border-black">
                  {item.evidenceQuestion}
                </p>
              </div>
            </div>

            {/* Auditor Notes & Findings Rationale */}
            <div>
              <span className="font-black text-[10px] text-gray-700 uppercase block mb-0.5">
                OBJECTIVE EVIDENCE & FINDING RATIONALE NOTES:
              </span>
              <textarea
                rows={2}
                value={item.auditorNotes}
                onChange={(e) => handleUpdateNotes(item.id, e.target.value)}
                className="w-full bg-white border-2 border-black rounded-lg p-2 font-bold text-xs text-black focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Add Custom Audit Check Form */}
      <form onSubmit={handleAddItem} className="bg-amber-50 border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-3">
        <h4 className="font-black text-xs text-black uppercase tracking-wider flex items-center gap-1">
          <Plus className="w-4 h-4 text-black" /> Add Custom Audit Checklist Requirement
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Clause (e.g. 8.5.1)"
            value={newClause}
            onChange={(e) => setNewClause(e.target.value)}
            className="bg-white border-2 border-black rounded-lg px-3 py-1.5 font-mono font-bold text-xs text-black"
          />
          <input
            type="text"
            placeholder="Requirement description..."
            value={newReq}
            onChange={(e) => setNewReq(e.target.value)}
            className="sm:col-span-3 bg-white border-2 border-black rounded-lg px-3 py-1.5 font-bold text-xs text-black"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Auditor evidence verification question..."
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            className="flex-1 bg-white border-2 border-black rounded-lg px-3 py-1.5 font-bold text-xs text-black"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-emerald-400 hover:bg-emerald-300 border-2 border-black rounded-lg font-black text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
          >
            Add Requirement
          </button>
        </div>
      </form>
    </div>
  );
};
