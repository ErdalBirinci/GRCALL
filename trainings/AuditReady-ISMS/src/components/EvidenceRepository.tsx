import React, { useState, useEffect } from 'react';
import { BrandingContext, OnboardingData } from '../types';
import { FolderArchive, Plus, Link, FileText, Upload, Calendar, CheckCircle, Clock, Trash2, Search, Filter } from 'lucide-react';
import { motion } from 'motion/react';

interface Evidence {
  id: string;
  title: string;
  controlId: string;
  type: 'Document' | 'Screenshot' | 'Log' | 'Link';
  url: string;
  uploadDate: string;
  status: 'Draft' | 'Approved' | 'Archived';
}

export function EvidenceRepository({ branding, onboardingData }: { branding: BrandingContext; onboardingData: OnboardingData | null }) {
  const [evidenceList, setEvidenceList] = useState<Evidence[]>(() => {
    const saved = localStorage.getItem('isms_evidence');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'ev-1', title: 'Q1 Access Review Log', controlId: '9.2', type: 'Log', url: '#', uploadDate: new Date().toISOString().split('T')[0], status: 'Approved' },
      { id: 'ev-2', title: 'Data Center Access Logs', controlId: '11.1', type: 'Document', url: '#', uploadDate: new Date(Date.now() - 5*24*60*60*1000).toISOString().split('T')[0], status: 'Draft' },
    ];
  });
  
  const [newEvidence, setNewEvidence] = useState<Partial<Evidence>>({ type: 'Document', status: 'Draft' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterControl, setFilterControl] = useState('');

  useEffect(() => {
    localStorage.setItem('isms_evidence', JSON.stringify(evidenceList));
  }, [evidenceList]);

  const addEvidence = () => {
    if (!newEvidence.title || !newEvidence.controlId) return;
    const nextId = `ev-${Date.now()}`;
    setEvidenceList([{
      id: nextId,
      title: newEvidence.title,
      controlId: newEvidence.controlId,
      type: newEvidence.type as any || 'Document',
      url: newEvidence.url || '#',
      uploadDate: new Date().toISOString().split('T')[0],
      status: newEvidence.status as any || 'Draft'
    }, ...evidenceList]);
    setNewEvidence({ type: 'Document', status: 'Draft', controlId: '', title: '', url: '' });
  };

  const removeEvidence = (id: string) => {
    setEvidenceList(evidenceList.filter(e => e.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Draft': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Archived': return 'bg-slate-100 text-slate-600 border-slate-200';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Document': return <FileText className="w-4 h-4 text-blue-500" />;
      case 'Screenshot': return <Upload className="w-4 h-4 text-purple-500" />;
      case 'Log': return <Calendar className="w-4 h-4 text-orange-500" />;
      case 'Link': return <Link className="w-4 h-4 text-indigo-500" />;
      default: return <FileText className="w-4 h-4 text-slate-500" />;
    }
  };

  const filteredEvidence = evidenceList.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase()) || e.controlId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesControl = filterControl ? e.controlId === filterControl : true;
    return matchesSearch && matchesControl;
  });

  const uniqueControls = Array.from(new Set(evidenceList.map(e => e.controlId))).sort();

  return (
    <div className="h-full overflow-auto p-4 lg:p-6 bg-slate-50/50">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <FolderArchive className="w-6 h-6 text-indigo-600" />
              Evidence Repository
            </h1>
            <p className="text-sm text-slate-500 mt-1">Link documents, screenshots, and logs to ISO 27001 / Annex A controls.</p>
          </div>
          <div className="flex gap-3">
             <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-3 text-center min-w-[90px]">
               <div className="text-2xl font-black text-indigo-700">{evidenceList.length}</div>
               <div className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Total Items</div>
             </div>
             <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-3 text-center min-w-[90px]">
               <div className="text-2xl font-black text-emerald-700">{evidenceList.filter(e => e.status === 'Approved').length}</div>
               <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Approved</div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white border border-slate-200/60 rounded-xl shadow-sm p-5">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Plus className="w-4 h-4 text-indigo-500" />
                 Upload Evidence
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Title / Description</label>
                  <input 
                    type="text" 
                    value={newEvidence.title || ''}
                    onChange={e => setNewEvidence({...newEvidence, title: e.target.value})}
                    placeholder="e.g. Q2 Penetration Test Report"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Control ID (Annex A)</label>
                  <input 
                    type="text" 
                    value={newEvidence.controlId || ''}
                    onChange={e => setNewEvidence({...newEvidence, controlId: e.target.value})}
                    placeholder="e.g. A.12.6.1"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Type</label>
                    <select 
                      value={newEvidence.type || 'Document'}
                      onChange={e => setNewEvidence({...newEvidence, type: e.target.value as any})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
                    >
                      <option value="Document">Document</option>
                      <option value="Screenshot">Screenshot</option>
                      <option value="Log">Log</option>
                      <option value="Link">Link</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status</label>
                    <select 
                      value={newEvidence.status || 'Draft'}
                      onChange={e => setNewEvidence({...newEvidence, status: e.target.value as any})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Approved">Approved</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">URL / File Link</label>
                  <input 
                    type="text" 
                    value={newEvidence.url || ''}
                    onChange={e => setNewEvidence({...newEvidence, url: e.target.value})}
                    placeholder="https://drive.google.com/..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div className="pt-2">
                  <button 
                    onClick={addEvidence}
                    disabled={!newEvidence.title || !newEvidence.controlId}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    ADD EVIDENCE
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-slate-200/60 rounded-xl shadow-sm p-5">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Filter className="w-4 h-4 text-slate-500" />
                 Filters
              </h3>
              <div className="space-y-4">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input 
                    type="text" 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    placeholder="Search by title or control..."
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <select 
                    value={filterControl}
                    onChange={e => setFilterControl(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
                  >
                    <option value="">All Controls</option>
                    {uniqueControls.map(c => (
                      <option key={c} value={c}>Control {c}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white border border-slate-200/60 rounded-xl shadow-sm overflow-hidden h-[calc(100vh-200px)] flex flex-col">
              <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center shrink-0">
                <h3 className="text-sm font-bold text-slate-800">Repository Items</h3>
                <span className="text-xs font-medium text-slate-500">{filteredEvidence.length} items found</span>
              </div>
              <div className="flex-1 overflow-auto p-2">
                <div className="grid grid-cols-1 gap-3">
                  {filteredEvidence.length === 0 ? (
                    <div className="p-8 text-center text-slate-400 text-sm">
                      No evidence found matching your criteria.
                    </div>
                  ) : (
                    filteredEvidence.map(evidence => (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={evidence.id} 
                        className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4 group"
                      >
                        <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                          {getTypeIcon(evidence.type)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase tracking-wider">
                              {evidence.controlId}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${getStatusColor(evidence.status)}`}>
                              {evidence.status}
                            </span>
                          </div>
                          <h4 className="text-sm font-semibold text-slate-800 truncate">{evidence.title}</h4>
                          <div className="flex items-center gap-3 text-[10px] font-medium text-slate-500 mt-1">
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {evidence.uploadDate}</span>
                            <span className="flex items-center gap-1"><Link className="w-3 h-3" /> {evidence.type}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <a 
                            href={evidence.url !== '#' ? evidence.url : undefined}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
                            title="Open Link"
                          >
                            <Link className="w-4 h-4" />
                          </a>
                          <button 
                            onClick={() => removeEvidence(evidence.id)}
                            className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
