import React, { useState } from 'react';
import { CheckCircle2, Clock, AlertCircle, Plus, Trash2, CheckSquare } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface KanbanTask {
  id: string;
  title: string;
  category: string;
  status: 'todo' | 'in_progress' | 'done';
}

export const ComplianceKanban: React.FC = () => {
  const [tasks, setTasks] = useState<KanbanTask[]>([
    { id: '1', title: 'Appoint DPO (Data Protection Officer) for Mainland China operations', category: 'Governance', status: 'done' },
    { id: '2', title: 'Implement Separate Consent checkboxes for biometric / precise location data', category: 'Consent', status: 'in_progress' },
    { id: '3', title: 'Conduct CAC Standard Contract (SCC) filing for cross-border data export', category: 'Cross-Border', status: 'todo' },
    { id: '4', title: 'Establish 3-year PIPIA impact assessment logging pipeline (Art 55)', category: 'Audit', status: 'todo' },
    { id: '5', title: 'Draft localized Chinese privacy policy with clear rights disclosures', category: 'Transparency', status: 'in_progress' },
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('Consent');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    soundFx.playCorrect();
    setTasks([
      ...tasks,
      {
        id: Date.now().toString(),
        title: newTaskTitle.trim(),
        category: newTaskCategory,
        status: 'todo',
      },
    ]);
    setNewTaskTitle('');
  };

  const moveTask = (id: string, nextStatus: KanbanTask['status']) => {
    soundFx.playPageTurn();
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, status: nextStatus } : t))
    );
  };

  const deleteTask = (id: string) => {
    soundFx.playWrong();
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const columns: { id: KanbanTask['status']; label: string; color: string }[] = [
    { id: 'todo', label: 'TODO / ACTION REQUIRED', color: 'bg-red-100 border-red-700 text-red-900' },
    { id: 'in_progress', label: 'IN PROGRESS', color: 'bg-amber-100 border-amber-700 text-amber-900' },
    { id: 'done', label: 'VERIFIED COMPLIANT', color: 'bg-emerald-100 border-emerald-700 text-emerald-900' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="bg-white border-3 border-black rounded-2xl p-6 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-purple-600 border-2 border-black flex items-center justify-center text-white shrink-0 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <CheckSquare className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="bg-purple-100 text-purple-900 font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              EXECUTIVE TASK TRACKER
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
              PIPL Compliance Action Kanban Board
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-0.5">
              Organize, assign, and track corporate remediation tasks to ensure 100% PIPL audit readiness.
            </p>
          </div>
        </div>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAddTask} className="bg-amber-50/70 border-3 border-black rounded-2xl p-4 mb-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Add new PIPL compliance task (e.g. Audit cookie banner consent logs)..."
          className="flex-1 bg-white border-2 border-black rounded-xl px-4 py-2.5 text-xs font-bold text-slate-900 outline-none"
        />
        <select
          value={newTaskCategory}
          onChange={(e) => setNewTaskCategory(e.target.value)}
          className="bg-white border-2 border-black rounded-xl px-3 py-2.5 text-xs font-black"
        >
          <option value="Consent">Consent</option>
          <option value="Cross-Border">Cross-Border</option>
          <option value="Governance">Governance</option>
          <option value="Security">Security</option>
          <option value="Audit">Audit</option>
        </select>
        <button
          type="submit"
          className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-black text-xs uppercase rounded-xl border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>ADD TASK</span>
        </button>
      </form>

      {/* Kanban Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.id);
          return (
            <div key={col.id} className="bg-white border-3 border-black rounded-2xl p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col">
              <div className={`p-3 rounded-xl border-2 border-black font-black text-xs uppercase mb-4 flex items-center justify-between ${col.color}`}>
                <span>{col.label}</span>
                <span className="bg-white px-2 py-0.5 rounded border border-black">{colTasks.length}</span>
              </div>

              <div className="space-y-3 flex-1">
                {colTasks.length === 0 ? (
                  <div className="text-center py-8 text-xs font-bold text-slate-400 border-2 border-dashed border-slate-300 rounded-xl">
                    No tasks in this column
                  </div>
                ) : (
                  colTasks.map((t) => (
                    <div key={t.id} className="bg-amber-50/60 border-2 border-black p-3.5 rounded-xl shadow-[3px_3px_0_0_rgba(0,0,0,1)] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="bg-black text-amber-300 font-black text-[10px] px-2 py-0.5 rounded uppercase">
                          #{t.category}
                        </span>
                        <button
                          onClick={() => deleteTask(t.id)}
                          className="text-slate-400 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs font-extrabold text-slate-900 leading-snug">
                        {t.title}
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-300">
                        {col.id !== 'todo' && (
                          <button
                            onClick={() =>
                              moveTask(
                                t.id,
                                col.id === 'done' ? 'in_progress' : 'todo'
                              )
                            }
                            className="text-[10px] font-black uppercase text-slate-700 hover:text-black underline"
                          >
                            ← Back
                          </button>
                        )}
                        <div className="ml-auto flex gap-1">
                          {col.id !== 'done' && (
                            <button
                              onClick={() =>
                                moveTask(
                                  t.id,
                                  col.id === 'todo' ? 'in_progress' : 'done'
                                )
                              }
                              className="px-2.5 py-1 bg-black text-white rounded font-black text-[10px] uppercase hover:bg-slate-800"
                            >
                              Move →
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
