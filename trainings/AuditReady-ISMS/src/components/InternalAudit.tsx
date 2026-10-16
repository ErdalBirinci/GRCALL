import React, { useState, useEffect } from 'react';
import { BrandingContext, OnboardingData } from '../types';
import { ClipboardCheck, Plus, Calendar, ShieldAlert, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface AuditPlan {
  id: string;
  scope: string;
  auditor: string;
  plannedDate: string;
  status: 'Planned' | 'In Progress' | 'Completed';
  findings: number;
}

export function InternalAudit({ branding, onboardingData }: { branding: BrandingContext; onboardingData: OnboardingData | null }) {
  const [auditPlans, setAuditPlans] = useState<AuditPlan[]>(() => {
    const saved = localStorage.getItem('isms_audit_plans');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', scope: 'HR Security (Clause 6)', auditor: 'External Consultant', plannedDate: new Date().toISOString().split('T')[0], status: 'Planned', findings: 0 },
      { id: '2', scope: 'Asset Management (Clause 8)', auditor: 'Jane Doe', plannedDate: new Date(Date.now() - 30*24*60*60*1000).toISOString().split('T')[0], status: 'Completed', findings: 2 },
    ];
  });
  
  const [newPlan, setNewPlan] = useState<Partial<AuditPlan>>({});

  useEffect(() => {
    localStorage.setItem('isms_audit_plans', JSON.stringify(auditPlans));
  }, [auditPlans]);

  const addPlan = () => {
    if (!newPlan.scope || !newPlan.plannedDate) return;
    setAuditPlans([...auditPlans, {
      id: Date.now().toString(),
      scope: newPlan.scope,
      auditor: newPlan.auditor || 'TBD',
      plannedDate: newPlan.plannedDate,
      status: 'Planned',
      findings: 0
    }]);
    setNewPlan({});
  };

  return (
    <div className="h-full overflow-auto p-4 lg:p-6 bg-slate-50/50">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <ClipboardCheck className="w-6 h-6 text-indigo-600" />
              Internal Audit Program (Clause 9.2)
            </h1>
            <p className="text-sm text-slate-500 mt-1">Plan, establish, implement and maintain an audit programme.</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-3 text-center min-w-[100px]">
               <div className="text-2xl font-black text-indigo-700">{auditPlans.length}</div>
               <div className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Total Audits</div>
             </div>
             <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-3 text-center min-w-[100px]">
               <div className="text-2xl font-black text-emerald-700">{auditPlans.filter(a => a.status === 'Completed').length}</div>
               <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Completed</div>
             </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-xl shadow-sm p-5">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-4 flex items-center gap-2">
             <Plus className="w-4 h-4 text-indigo-500" />
             Schedule New Audit
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Audit Scope / Domain</label>
              <input 
                type="text" 
                value={newPlan.scope || ''}
                onChange={e => setNewPlan({...newPlan, scope: e.target.value})}
                placeholder="e.g. Access Control (Clause 9)"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Lead Auditor</label>
              <input 
                type="text" 
                value={newPlan.auditor || ''}
                onChange={e => setNewPlan({...newPlan, auditor: e.target.value})}
                placeholder="e.g. John Doe"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Planned Date</label>
              <input 
                type="date" 
                value={newPlan.plannedDate || ''}
                onChange={e => setNewPlan({...newPlan, plannedDate: e.target.value})}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button 
              onClick={addPlan}
              disabled={!newPlan.scope || !newPlan.plannedDate}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
            >
              ADD TO SCHEDULE
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Scope / Domain</th>
                <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Auditor</th>
                <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-right text-[10px] font-bold text-slate-500 uppercase tracking-wider">Findings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditPlans.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-400 text-sm">
                    No audits scheduled.
                  </td>
                </tr>
              ) : (
                auditPlans.sort((a, b) => new Date(b.plannedDate).getTime() - new Date(a.plannedDate).getTime()).map(plan => (
                  <tr key={plan.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-3 text-sm font-semibold text-slate-800">{plan.scope}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{plan.auditor}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {plan.plannedDate}
                    </td>
                    <td className="px-4 py-3">
                      <select 
                        value={plan.status}
                        onChange={(e) => setAuditPlans(auditPlans.map(p => p.id === plan.id ? {...p, status: e.target.value as any} : p))}
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border-0 focus:ring-1 focus:ring-indigo-500 cursor-pointer ${
                          plan.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
                          plan.status === 'In Progress' ? 'bg-amber-100 text-amber-700' :
                          'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <option value="Planned">Planned</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {plan.status === 'Completed' ? (
                        <div className="flex items-center justify-end gap-2">
                          <input 
                            type="number" 
                            min="0" 
                            value={plan.findings}
                            onChange={(e) => setAuditPlans(auditPlans.map(p => p.id === plan.id ? {...p, findings: parseInt(e.target.value) || 0} : p))}
                            className="w-16 px-2 py-1 border border-slate-200 rounded text-sm text-center focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          />
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Findings</span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">-</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
