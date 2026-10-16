import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, Plus, Trash2, Download, FileText, Users, PieChart as PieChartIcon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { BrandingContext, OnboardingData, TrainingRecord } from '../types';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
interface TrainingRecordsProps {
  branding: BrandingContext;
  onboardingData: OnboardingData | null;
}

export function TrainingRecords({ branding, onboardingData }: TrainingRecordsProps) {
  const [records, setRecords] = useState<TrainingRecord[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  
  const [employeeName, setEmployeeName] = useState('');
  const [department, setDepartment] = useState('');
  const [topic, setTopic] = useState('');
  const [dateCompleted, setDateCompleted] = useState('');
  const [status, setStatus] = useState<'Completed' | 'Pending'>('Completed');

  useEffect(() => {
    const saved = localStorage.getItem('isms_training_records');
    if (saved) {
      setRecords(JSON.parse(saved));
    }
  }, []);

  const saveRecords = (newRecords: TrainingRecord[]) => {
    setRecords(newRecords);
    localStorage.setItem('isms_training_records', JSON.stringify(newRecords));
  };

  const departmentStats = React.useMemo(() => {
    const stats: Record<string, number> = {};
    records.forEach(r => {
      stats[r.department] = (stats[r.department] || 0) + 1;
    });
    return Object.entries(stats).map(([name, value]) => ({ name, value }));
  }, [records]);
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];


  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord: TrainingRecord = {
      id: Math.random().toString(36).substr(2, 9),
      employeeName,
      department,
      topic,
      dateCompleted,
      status
    };
    saveRecords([...records, newRecord]);
    
    setEmployeeName('');
    setDepartment('');
    setTopic('');
    setDateCompleted('');
    setStatus('Completed');
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this record?')) {
      saveRecords(records.filter(r => r.id !== id));
    }
  };

  const generateCertificate = (record: TrainingRecord) => {
    if (record.status !== 'Completed') {
      alert('Certificates can only be generated for completed training.');
      return;
    }

    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const companyName = onboardingData?.companyName || 'Our Company';
    const cisoName = onboardingData?.cisoName || 'Security Officer';

    doc.setDrawColor(branding.primaryColor || '#0f172a');
    doc.setLineWidth(2);
    doc.rect(10, 10, 277, 190);
    
    doc.setLineWidth(0.5);
    doc.rect(12, 12, 273, 186);

    if (branding.logoBase64) {
      try {
        const imgProps = doc.getImageProperties(branding.logoBase64);
        const width = 40;
        const height = (imgProps.height * width) / imgProps.width;
        doc.addImage(branding.logoBase64, 'PNG', 20, 20, width, height);
      } catch (e) {
        console.error("Error adding logo", e);
      }
    }

    doc.setTextColor(branding.primaryColor || '#0f172a');
    doc.setFontSize(36);
    doc.setFont('helvetica', 'bold');
    doc.text('CERTIFICATE OF COMPLETION', 148.5, 60, { align: 'center' });

    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text('This is to certify that', 148.5, 80, { align: 'center' });

    doc.setFontSize(28);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor('#333333');
    doc.text(record.employeeName, 148.5, 100, { align: 'center' });

    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(branding.primaryColor || '#0f172a');
    doc.text(`of ${record.department} Department`, 148.5, 115, { align: 'center' });

    doc.text('has successfully completed the information security training on', 148.5, 130, { align: 'center' });

    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text(record.topic, 148.5, 145, { align: 'center' });

    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text(`Date of Completion: ${record.dateCompleted}`, 148.5, 160, { align: 'center' });

    doc.setDrawColor('#000000');
    doc.setLineWidth(0.5);
    doc.line(200, 180, 260, 180);
    doc.setFontSize(12);
    doc.text(cisoName, 230, 185, { align: 'center' });
    doc.text(companyName, 230, 190, { align: 'center' });

    doc.save(`Certificate_${record.employeeName.replace(/\s+/g, '_')}_${record.topic.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50/50 relative border border-slate-200/60 rounded-xl shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-5 border-b border-slate-200/60 bg-white/80 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-2 text-slate-700">
          <GraduationCap className="w-5 h-5 text-indigo-500" />
          <h2 className="text-base font-display font-bold tracking-tight text-slate-800">Training Records</h2>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-xs font-bold transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          {isAdding ? 'CANCEL' : 'ADD RECORD'}
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-5 border-b border-slate-200 shrink-0">
          <form onSubmit={handleAdd} className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Employee Name</label>
              <input required type="text" value={employeeName} onChange={e => setEmployeeName(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded text-sm" placeholder="e.g. Alice Smith" />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Department</label>
              <input required type="text" value={department} onChange={e => setDepartment(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded text-sm" placeholder="e.g. Engineering" />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Training Topic</label>
              <input required type="text" value={topic} onChange={e => setTopic(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded text-sm" placeholder="e.g. Phishing Awareness" />
            </div>
            <div className="w-32">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Date</label>
              <input required type="date" value={dateCompleted} onChange={e => setDateCompleted(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded text-sm" />
            </div>
            <div className="w-32">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Status</label>
              <select value={status} onChange={e => setStatus(e.target.value as 'Completed' | 'Pending')} className="w-full px-3 py-2 border border-slate-200 rounded text-sm">
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
            <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded text-sm font-bold transition-colors mb-[1px]">
              SAVE
            </button>
          </form>
        </div>
      )}

      <div className="flex-1 overflow-auto p-0">
        {records.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center p-8">
            <Users className="w-12 h-12 mb-3 text-slate-300" />
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">No Training Records</p>
            <p className="text-xs mt-2 max-w-md">
              Track security awareness training for employees. Log completed training to generate certificates.
            </p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-50 sticky top-0 border-b border-slate-200 z-10">
              <tr>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200">Employee Name</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200">Department</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200">Topic</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200">Date Completed</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200">Status</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-widest text-right border-b border-slate-200">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((record, idx) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={record.id} className="hover:bg-white transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 relative z-10">
                  <td className="px-4 py-3 text-sm font-medium text-slate-800">{record.employeeName}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{record.department}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{record.topic}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{record.dateCompleted || '-'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                      record.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {record.status === 'Completed' && (
                        <button 
                          onClick={() => generateCertificate(record)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="Generate Certificate"
                        >
                          <Award className="w-4 h-4" />
                        </button>
                      )}
                      <button 
                        onClick={() => handleDelete(record.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                        title="Delete Record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
