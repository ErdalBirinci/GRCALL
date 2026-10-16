import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileText, Plus, ShieldAlert, Sparkles, Trash2 } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface CapaItem {
  id: string;
  incidentTitle: string;
  clauseRef: string;
  rootCause: string;
  correctiveAction: string;
  status: 'Open' | 'Under Investigation' | 'Implemented & Verified';
}

const INITIAL_CAPAS: CapaItem[] = [
  {
    id: 'capa-1',
    incidentTitle: 'Server room power outage backup generator failure',
    clauseRef: 'Clause 8.3 & 8.5',
    rootCause: 'Fuel transfer pump filter clogged due to lack of quarterly testing.',
    correctiveAction: 'Replaced fuel filter, updated generator maintenance schedule to monthly, and conducted full-load test.',
    status: 'Implemented & Verified'
  },
  {
    id: 'capa-2',
    incidentTitle: 'Secondary staff unaware of remote crisis portal credentials',
    clauseRef: 'Clause 7.2 & 7.3',
    rootCause: 'Onboarding training lacked practical drills for backup SSO login.',
    correctiveAction: 'Integrated mandatory quarterly SSO roleplay drill for all department leads.',
    status: 'Under Investigation'
  }
];

export function CapaBuilderTool({ onClose }: { onClose: () => void }) {
  const [capas, setCapas] = useState<CapaItem[]>(() => {
    try {
      const saved = localStorage.getItem('iso22301_capa_list');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_CAPAS;
  });

  const [newTitle, setNewTitle] = useState('');
  const [newClause, setNewClause] = useState('Clause 8.4');
  const [newRootCause, setNewRootCause] = useState('');
  const [newAction, setNewAction] = useState('');

  const handleAddCapa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newRootCause.trim()) return;

    soundFx.successChime();
    const item: CapaItem = {
      id: `capa-${Date.now()}`,
      incidentTitle: newTitle,
      clauseRef: newClause,
      rootCause: newRootCause,
      correctiveAction: newAction || 'Pending corrective action plan definition',
      status: 'Open'
    };

    const next = [item, ...capas];
    setCapas(next);
    try {
      localStorage.setItem('iso22301_capa_list', JSON.stringify(next));
    } catch {
      // ignore
    }

    setNewTitle('');
    setNewRootCause('');
    setNewAction('');
  };

  const deleteCapa = (id: string) => {
    soundFx.pop();
    const next = capas.filter((c) => c.id !== id);
    setCapas(next);
    try {
      localStorage.setItem('iso22301_capa_list', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const updateStatus = (id: string, status: CapaItem['status']) => {
    soundFx.pop();
    const next = capas.map((c) => (c.id === id ? { ...c, status } : c));
    setCapas(next);
    try {
      localStorage.setItem('iso22301_capa_list', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-3xl shadow-md max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-purple-500 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 text-black fill-purple-200" />
            <div>
              <h2 className="text-2xl font-bangers tracking-wide text-white">ISO 22301 Corrective Action (CAPA) Builder</h2>
              <p className="text-xs font-bold text-purple-100">Clause 10.1 Non-Conformity & Root Cause Management</p>
            </div>
          </div>
          <button
            onClick={() => {
              soundFx.pop();
              onClose();
            }}
            className="w-9 h-9 bg-black text-white font-bangers rounded-xl border-2 border-black flex items-center justify-center hover:bg-slate-800 transition shadow-md text-lg"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Add Form */}
          <form onSubmit={handleAddCapa} className="bg-white border-3 border-black p-4 rounded-2xl shadow-md space-y-3">
            <h3 className="font-bangers text-lg text-black flex items-center gap-2">
              <Plus className="w-5 h-5 text-purple-600" /> Log New Incident / Non-Conformity
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Incident Title (e.g. Gateway timeout)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="px-3 py-2 bg-amber-50 border-2 border-black rounded-xl font-medium text-sm text-black outline-none"
                required
              />
              <select
                value={newClause}
                onChange={(e) => setNewClause(e.target.value)}
                className="px-3 py-2 bg-amber-50 border-2 border-black rounded-xl font-medium text-sm text-black outline-none"
              >
                <option value="Clause 4.3">Clause 4 - Scope</option>
                <option value="Clause 5.1">Clause 5 - Leadership</option>
                <option value="Clause 6.1">Clause 6 - Risk</option>
                <option value="Clause 7.2">Clause 7 - Competence</option>
                <option value="Clause 8.4">Clause 8 - BCP Execution</option>
                <option value="Clause 9.2">Clause 9 - Internal Audit</option>
                <option value="Clause 10.1">Clause 10 - Corrective Action</option>
              </select>
              <input
                type="text"
                placeholder="Root Cause Analysis"
                value={newRootCause}
                onChange={(e) => setNewRootCause(e.target.value)}
                className="px-3 py-2 bg-amber-50 border-2 border-black rounded-xl font-medium text-sm text-black outline-none"
                required
              />
            </div>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Corrective Action Plan (CAP) steps"
                value={newAction}
                onChange={(e) => setNewAction(e.target.value)}
                className="flex-1 px-3 py-2 bg-amber-50 border-2 border-black rounded-xl font-medium text-sm text-black outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2 bg-purple-500 text-white font-bangers rounded-xl border-2 border-black shadow-md hover:bg-purple-400 transition"
              >
                Add CAPA Record
              </button>
            </div>
          </form>

          {/* Existing Capas */}
          <div className="space-y-4">
            <h3 className="font-bangers text-xl text-black">Active CAPA Registry ({capas.length})</h3>
            {capas.map((c) => (
              <div key={c.id} className="bg-white border-3 border-black p-4 rounded-2xl shadow-md space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-yellow-300 text-black font-bangers text-xs rounded-lg border border-black">
                      {c.clauseRef}
                    </span>
                    <h4 className="font-bangers text-lg text-black">{c.incidentTitle}</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={c.status}
                      onChange={(e) => updateStatus(c.id, e.target.value as CapaItem['status'])}
                      className={`px-3 py-1 font-bangers text-xs rounded-xl border-2 border-black outline-none ${
                        c.status === 'Implemented & Verified'
                          ? 'bg-emerald-300 text-black'
                          : c.status === 'Under Investigation'
                          ? 'bg-yellow-300 text-black'
                          : 'bg-red-300 text-black'
                      }`}
                    >
                      <option value="Open">Open</option>
                      <option value="Under Investigation">Under Investigation</option>
                      <option value="Implemented & Verified">Implemented & Verified</option>
                    </select>
                    <button
                      onClick={() => deleteCapa(c.id)}
                      className="p-1 bg-red-500 text-white rounded-lg border-2 border-black hover:bg-red-400 transition shadow-md"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-200">
                  <div>
                    <span className="font-bangers text-slate-500 block">Root Cause:</span>
                    <p className="font-medium text-slate-800">{c.rootCause}</p>
                  </div>
                  <div>
                    <span className="font-bangers text-slate-500 block">Corrective Action Plan (CAP):</span>
                    <p className="font-medium text-slate-800">{c.correctiveAction}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
