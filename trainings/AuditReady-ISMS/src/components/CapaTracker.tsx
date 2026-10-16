import React, { useState, useEffect } from 'react';
import { SoaControl } from '../data/soaControls';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { motion } from 'motion/react';
import { Activity, Plus, Trash2, CheckCircle, AlertCircle, Printer, BarChart2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';
import { BrandingContext, OnboardingData } from '../types';

interface CAPA {
  id: string;
  source: string;
  description: string;
  status: 'Open' | 'Closed';
  owner: string;
  dueDate: string;
}

export const CapaTracker = ({ branding, onboardingData }: { branding?: BrandingContext, onboardingData?: OnboardingData | null }) => {
  const [capas, setCapas] = useState<CAPA[]>([]);
  const [activeTab, setActiveTab] = useState<'capa' | 'audit'>('capa');
  const [auditChecklist, setAuditChecklist] = useState<(SoaControl & { checked: boolean, notes: string })[]>([]);

  useEffect(() => {
    // load capas
    const savedCapas = localStorage.getItem('isms_capas');
    if (savedCapas) setCapas(JSON.parse(savedCapas));

    // load checklist based on applicable controls
    const savedSoa = localStorage.getItem('isms_soa_controls');
    if (savedSoa) {
      const soa: SoaControl[] = JSON.parse(savedSoa);
      const applicableControls = soa.filter(c => c.applicable).map(c => ({
        ...c,
        checked: false,
        notes: ''
      }));
      setAuditChecklist(applicableControls);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      localStorage.setItem('isms_capas', JSON.stringify(capas));
    }, 5000);
    return () => clearInterval(interval);
  }, [capas]);
  
  const toggleAuditCheck = (id: string) => {
    setAuditChecklist(prev => prev.map(c => c.id === id ? { ...c, checked: !c.checked } : c));
  };

  const updateAuditNotes = (id: string, notes: string) => {
    setAuditChecklist(prev => prev.map(c => c.id === id ? { ...c, notes } : c));
  };
  
  const exportChecklistPDF = () => {
    const doc = new jsPDF('p', 'pt', 'a4');
    doc.setFontSize(16);
    doc.text('Internal Audit Checklist', 40, 40);
    
    doc.setFontSize(10);
    const tableData = auditChecklist.map(c => [
      c.id,
      c.control,
      c.checked ? 'Yes' : 'No',
      c.notes || ''
    ]);
    
    // @ts-ignore
    doc.autoTable({
      startY: 60,
      head: [['Control ID', 'Description', 'Checked', 'Audit Notes']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [244, 63, 94] }
    });
    
    doc.save('Internal_Audit_Checklist.pdf');
  };

  const exportCapaReportPDF = () => {
    const doc = new jsPDF('p', 'pt', 'a4');
    
    // Add Branding Header
    if (branding?.logoBase64) {
      try {
        doc.addImage(branding.logoBase64, 'PNG', 40, 30, 100, 30);
      } catch (e) {
        console.error("Error adding logo to PDF:", e);
      }
    }
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    if (branding?.headerText) {
      doc.text(branding.headerText, doc.internal.pageSize.getWidth() - 40, 45, { align: 'right' });
    }
    if (onboardingData?.companyName) {
      doc.text(onboardingData.companyName, doc.internal.pageSize.getWidth() - 40, 58, { align: 'right' });
    }
    
    // Title
    doc.setFontSize(16);
    doc.setTextColor(20, 20, 20);
    doc.text('Non-Conformity & CAPA Summary Report', 40, 100);
    
    // Generate Table Data
    const tableData = capas.map(c => [
      c.id,
      c.source,
      c.description,
      c.status,
      c.owner || 'Unassigned',
      c.dueDate || '-'
    ]);
    
    // @ts-ignore
    doc.autoTable({
      startY: 120,
      head: [['ID', 'Source', 'Description', 'Status', 'Owner', 'Due Date']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [225, 29, 72] }, // Rose-600
      styles: { fontSize: 9 }
    });
    
    // Add Branding Footer
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      if (branding?.footerText) {
        doc.text(branding.footerText, 40, doc.internal.pageSize.getHeight() - 30);
      }
      doc.text(`Page ${i} of ${pageCount}`, doc.internal.pageSize.getWidth() - 40, doc.internal.pageSize.getHeight() - 30, { align: 'right' });
    }
    
    doc.save('CAPA_Audit_Report.pdf');
  };


  const [source, setSource] = useState('');
  const [description, setDescription] = useState('');
  const [owner, setOwner] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleAdd = () => {
    if (!description || !source) return;
    const newCapa: CAPA = {
      id: Date.now().toString(),
      source,
      description,
      status: 'Open',
      owner,
      dueDate
    };
    setCapas([...capas, newCapa]);
    setDescription('');
    setSource('');
    setOwner('');
    setDueDate('');
  };

  const removeCapa = (id: string) => {
    setCapas(capas.filter(c => c.id !== id));
  };

  const toggleStatus = (id: string) => {
    setCapas(capas.map(c => c.id === id ? { ...c, status: c.status === 'Open' ? 'Closed' : 'Open' } : c));
  };

  const capaStats = React.useMemo(() => {
    let open = 0, closed = 0;
    capas.forEach(c => {
      if (c.status === 'Open') open++;
      else closed++;
    });
    return [
      { name: 'Open', value: open, color: '#ef4444' },
      { name: 'Closed', value: closed, color: '#10b981' }
    ];
  }, [capas]);


  return (
    <div className="flex flex-col h-full bg-slate-50/50 relative border border-slate-200/60 rounded-xl shadow-sm overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border-b border-slate-200/60 bg-white/80 backdrop-blur-md shrink-0 gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-base font-display font-bold tracking-tight text-slate-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-rose-500" />
            Audits & CAPA
          </h2>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('capa')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${activeTab === 'capa' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
            >
              CAPA Tracker
            </button>
            <button 
              onClick={() => setActiveTab('audit')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${activeTab === 'audit' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Internal Audit Checklist
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {activeTab === 'capa' && (
            <>
              <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-2 py-1 rounded-full">{capas.length} Actions</span>
              <button onClick={exportCapaReportPDF} className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-sm">
                <Printer className="w-4 h-4" /> PRINT REPORT
              </button>
            </>
          )}
          {activeTab === 'audit' && (
            <button onClick={exportChecklistPDF} className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-xs font-semibold transition-all shadow-sm">
              <Download className="w-4 h-4" /> EXPORT PDF
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-5 flex gap-5">
        {activeTab === 'capa' ? (
          <>
        {/* Left Form */}
        <div className="w-80 flex-shrink-0 flex flex-col gap-5 overflow-y-auto min-h-0">
          <div className="bg-white rounded-xl border border-slate-200/60 overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">New CAPA</h3>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Source</label>
                <input type="text" value={source} onChange={e => setSource(e.target.value)} placeholder="e.g. Audit Finding" className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Issue description..." className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all resize-none h-20" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Owner</label>
                <input type="text" value={owner} onChange={e => setOwner(e.target.value)} placeholder="Assignee name" className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Due Date</label>
                <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all" />
              </div>
              <button 
                onClick={handleAdd}
                disabled={!description || !source}
                className="w-full mt-4 bg-rose-600 hover:bg-rose-700 active:scale-95 disabled:bg-slate-300 disabled:active:scale-100 text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-all shadow-sm shadow-rose-500/20 flex items-center justify-center gap-2"
              >
                <Plus className="w-3.5 h-3.5" /> ADD CAPA
              </button>
            </div>
          </div>
        </div>

        {/* Right List */}
        <div className="flex-1 bg-white border border-slate-200/60 rounded-xl shadow-sm overflow-hidden flex flex-col min-w-0">
          <div className="p-4 border-b border-slate-800 bg-slate-900 text-slate-100 shrink-0">
            <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400" />
              CAPA Register
            </h3>
          </div>
          <div className="flex-1 overflow-auto p-0">
            {capas.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center bg-slate-50/50">
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.5 }} className="w-20 h-20 rounded-3xl bg-white border border-slate-200 shadow-lg shadow-slate-200/50 flex items-center justify-center mb-5 relative"><div className="absolute inset-0 bg-rose-500/10 rounded-3xl animate-pulse" /><Activity className="w-10 h-10 text-rose-500 relative z-10" /></motion.div>
                <p className="text-sm font-bold">NO CAPA LOGGED</p>
                <p className="text-xs mt-1">Use the form to log actions.</p>
              </div>
        ) : (
              <table className="w-full text-left border-collapse text-xs whitespace-nowrap">
                <thead>
                  <tr className="bg-slate-50/80 backdrop-blur-md text-slate-500 uppercase tracking-widest text-[10px] sticky top-0 z-10 border-b border-slate-200">
                    <th className="p-3 font-bold w-12 text-center">Status</th>
                    <th className="p-3 font-bold">Source & Description</th>
                    <th className="p-3 font-bold">Owner</th>
                    <th className="p-3 font-bold">Due Date</th>
                    <th className="p-3 font-bold w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {capas.map(capa => (
                    <tr key={capa.id} className="hover:bg-slate-50/80 transition-all duration-200 hover:shadow-sm">
                      <td className="p-3 text-center">
                        <button onClick={() => toggleStatus(capa.id)} className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${capa.status === 'Closed' ? 'text-emerald-500 bg-emerald-50' : 'text-slate-300 hover:text-slate-400 bg-slate-100'}`}>
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      </td>
                      <td className="p-3 whitespace-normal min-w-[200px]">
                        <div className="font-semibold text-slate-800">{capa.source}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{capa.description}</div>
                      </td>
                      <td className="p-3">{capa.owner}</td>
                      <td className="p-3">{capa.dueDate}</td>
                      <td className="p-3 text-center">
                        <button onClick={() => removeCapa(capa.id)} className="text-slate-400 hover:text-red-500 transition-colors focus:outline-none">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
          </>
        ) : (
          <div className="flex-1 bg-white border border-slate-200/60 rounded-xl shadow-sm flex flex-col min-w-0 overflow-hidden">
            <div className="p-4 border-b border-slate-800 bg-slate-900 text-slate-100 shrink-0">
              <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Audit Checklist ({auditChecklist.filter(c => c.checked).length} / {auditChecklist.length} Checked)
              </h3>
            </div>
            <div className="flex-1 overflow-auto p-0">
              {auditChecklist.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-sm">No applicable controls found in SoA. Please configure your Statement of Applicability first.</div>
          ) : (
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50/80 backdrop-blur-md text-slate-500 uppercase tracking-widest text-[10px] sticky top-0 z-10 border-b border-slate-200">
                      <th className="p-3 font-bold w-12 text-center">Status</th>
                      <th className="p-3 font-bold w-24">Control ID</th>
                      <th className="p-3 font-bold">Description</th>
                      <th className="p-3 font-bold">Audit Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {auditChecklist.map(c => (
                      <tr key={c.id} className="hover:bg-slate-50/80 transition-all">
                        <td className="p-3 text-center">
                          <button onClick={() => toggleAuditCheck(c.id)} className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${c.checked ? 'text-emerald-500 bg-emerald-50' : 'text-slate-300 hover:text-slate-400 bg-slate-100'}`}>
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        </td>
                        <td className="p-3 font-bold text-slate-800">{c.id}</td>
                        <td className="p-3 whitespace-normal max-w-sm">{c.control}</td>
                        <td className="p-3">
                          <input 
                            type="text" 
                            value={c.notes} 
                            onChange={(e) => updateAuditNotes(c.id, e.target.value)}
                            placeholder="Enter findings..." 
                            className="w-full px-2 py-1.5 border border-slate-200 bg-white rounded text-xs focus:outline-none focus:border-rose-500"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
