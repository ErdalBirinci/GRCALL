import React, { useState, useEffect } from 'react';
import { BrandingContext, OnboardingData } from '../types';
import { AlertTriangle, Plus, Calendar, Clock, Activity, Target } from 'lucide-react';
import { motion } from 'motion/react';

interface Incident {
  id: string;
  title: string;
  description: string;
  dateReported: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'Investigating' | 'Resolved' | 'Closed';
}

export function IncidentManagement({ branding, onboardingData }: { branding: BrandingContext; onboardingData: OnboardingData | null }) {
  const [incidents, setIncidents] = useState<Incident[]>(() => {
    const saved = localStorage.getItem('isms_incidents');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'INC-001', title: 'Phishing Email Campaign Detected', description: 'Multiple users reported suspicious emails pretending to be IT support.', dateReported: new Date(Date.now() - 2*24*60*60*1000).toISOString().split('T')[0], severity: 'High', status: 'Resolved' },
      { id: 'INC-002', title: 'Lost Company Laptop', description: 'Sales rep left laptop in a taxi. Device was MDM managed.', dateReported: new Date().toISOString().split('T')[0], severity: 'Medium', status: 'Investigating' },
    ];
  });
  
  const [newIncident, setNewIncident] = useState<Partial<Incident>>({ severity: 'Low', status: 'Open' });

  useEffect(() => {
    localStorage.setItem('isms_incidents', JSON.stringify(incidents));
  }, [incidents]);

  const addIncident = () => {
    if (!newIncident.title || !newIncident.description) return;
    const nextId = `INC-${String(incidents.length + 1).padStart(3, '0')}`;
    setIncidents([{
      id: nextId,
      title: newIncident.title,
      description: newIncident.description,
      dateReported: new Date().toISOString().split('T')[0],
      severity: newIncident.severity as any || 'Low',
      status: 'Open'
    }, ...incidents]);
    setNewIncident({ severity: 'Low', status: 'Open' });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Medium': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-red-50 text-red-600 border-red-100';
      case 'Investigating': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Resolved': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Closed': return 'bg-slate-100 text-slate-600 border-slate-200';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  return (
    <div className="h-full overflow-auto p-4 lg:p-6 bg-slate-50/50">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
              Information Security Incidents (A.16)
            </h1>
            <p className="text-sm text-slate-500 mt-1">Management of information security incidents and improvements.</p>
          </div>
          <div className="flex gap-3">
             <div className="bg-orange-50 border border-orange-100 rounded-lg p-3 text-center min-w-[90px]">
               <div className="text-2xl font-black text-orange-700">{incidents.filter(i => i.status !== 'Closed').length}</div>
               <div className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Active</div>
             </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-xl shadow-sm p-5">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-4 flex items-center gap-2">
             <Plus className="w-4 h-4 text-orange-500" />
             Report New Incident
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="md:col-span-3">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Incident Title</label>
              <input 
                type="text" 
                value={newIncident.title || ''}
                onChange={e => setNewIncident({...newIncident, title: e.target.value})}
                placeholder="e.g. Unauthorized access attempt"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Severity</label>
              <select 
                value={newIncident.severity || 'Low'}
                onChange={e => setNewIncident({...newIncident, severity: e.target.value as any})}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 bg-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <div className="md:col-span-4">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Description</label>
              <textarea 
                value={newIncident.description || ''}
                onChange={e => setNewIncident({...newIncident, description: e.target.value})}
                placeholder="Detailed description of the incident..."
                rows={2}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 resize-none"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button 
              onClick={addIncident}
              disabled={!newIncident.title || !newIncident.description}
              className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
            >
              LOG INCIDENT
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {incidents.length === 0 ? (
            <div className="col-span-full bg-white p-8 rounded-xl border border-slate-200/60 text-center text-slate-500 text-sm">
              No incidents reported. Good job!
            </div>
          ) : (
            incidents.map(incident => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={incident.id} 
                className="bg-white border border-slate-200/60 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Target className="w-3 h-3" />
                      {incident.id}
                      <span className="mx-1">•</span>
                      {incident.dateReported}
                    </div>
                    <h3 className="text-sm font-bold text-slate-800">{incident.title}</h3>
                  </div>
                  <span className={`shrink-0 border px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getSeverityColor(incident.severity)}`}>
                    {incident.severity}
                  </span>
                </div>
                
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg flex-1">
                  {incident.description}
                </p>

                <div className="flex items-center justify-between mt-2 pt-3 border-t border-slate-100">
                  <div className="text-xs font-semibold text-slate-500">Status:</div>
                  <select
                    value={incident.status}
                    onChange={(e) => setIncidents(incidents.map(i => i.id === incident.id ? {...i, status: e.target.value as any} : i))}
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border-0 focus:ring-1 focus:ring-orange-500 cursor-pointer ${getStatusColor(incident.status)}`}
                  >
                    <option value="Open">Open</option>
                    <option value="Investigating">Investigating</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
