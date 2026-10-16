import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Plus, Trash2, Download, ChevronDown, ChevronRight, MessageSquare, Flag, FileText, Briefcase, FileSpreadsheet, Building2, UserCircle , Bell, Calendar, PieChart as PieChartIcon} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { BrandingContext, OnboardingData } from '../types';
import jsPDF from 'jspdf';
import 'jspdf-autotable';


export interface StakeholderFeedback {
  id: string;
  timestamp: string;
  comment: string;
  needsFollowUp: boolean;
}

interface Stakeholder {
  id: string;
  name: string;
  type: 'Internal' | 'External';
  interests: string;
  requirements: string;
  nextCommunicationDate?: string;
  feedback?: StakeholderFeedback[];
}

interface ManagementReviewProps {
  branding: BrandingContext;
  onboardingData: OnboardingData | null;
}

interface AgendaItem {
  id: string;
  content: string;
}

interface MRData {
  statusOfActions: AgendaItem[];
  changesInIssues: AgendaItem[];
  securityPerformance: AgendaItem[];
  feedback: AgendaItem[];
  decisions: AgendaItem[];
  resources: AgendaItem[];
}

const SECTION_TITLES: Record<keyof MRData, string> = {
  statusOfActions: '1. Status of Actions from Previous Reviews',
  changesInIssues: '2. Changes in External & Internal Issues',
  securityPerformance: '3. Information Security Performance & Effectiveness',
  feedback: '4. Feedback from Interested Parties',
  decisions: '5. Decisions related to Continual Improvement',
  resources: '6. Resource Allocations & Needs'
};

export function ManagementReview({ branding, onboardingData }: ManagementReviewProps) {
  const [meetingDate, setMeetingDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendees, setAttendees] = useState('');
  
  const [activeTab, setActiveTab] = useState<'minutes' | 'stakeholders'>('minutes');
  const [stakeholders, setStakeholders] = useState<Stakeholder[]>([]);
  const [newStakeholder, setNewStakeholder] = useState<Partial<Stakeholder>>({ type: 'Internal' });

  const [expandedStakeholder, setExpandedStakeholder] = useState<string | null>(null);
  const [newFeedback, setNewFeedback] = useState<{comment: string; needsFollowUp: boolean}>({comment: '', needsFollowUp: false});

  const handleAddFeedback = (stakeholderId: string) => {
    if (!newFeedback.comment.trim()) return;
    
    const updated = stakeholders.map(s => {
      if (s.id === stakeholderId) {
        const feedback = s.feedback || [];
        return {
          ...s,
          feedback: [...feedback, {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            comment: newFeedback.comment,
            needsFollowUp: newFeedback.needsFollowUp
          }]
        };
      }
      return s;
    });
    
    saveStakeholders(updated);
    setNewFeedback({comment: '', needsFollowUp: false});
  };

  const handleToggleFeedback = (stakeholderId: string) => {
    if (expandedStakeholder === stakeholderId) {
      setExpandedStakeholder(null);
    } else {
      setExpandedStakeholder(stakeholderId);
      setNewFeedback({comment: '', needsFollowUp: false});
    }
  };

  const handleToggleFollowUp = (stakeholderId: string, feedbackId: string) => {
    const updated = stakeholders.map(s => {
      if (s.id === stakeholderId && s.feedback) {
        return {
          ...s,
          feedback: s.feedback.map(f => f.id === feedbackId ? {...f, needsFollowUp: !f.needsFollowUp} : f)
        };
      }
      return s;
    });
    saveStakeholders(updated);
  };


  useEffect(() => {
    const saved = localStorage.getItem('isms_stakeholders');
    if (saved) {
      setStakeholders(JSON.parse(saved));
    } else {
      setStakeholders([
        { id: '1', name: 'Board of Directors', type: 'Internal', interests: 'Compliance, Risk Minimization', requirements: 'Quarterly Risk Reports' },
        { id: '2', name: 'Customers', type: 'External', interests: 'Data Privacy, Service Availability', requirements: 'Annual SOC2 / ISO 27001 Certificate' }
      ]);
    }
  }, []);

  const saveStakeholders = (updated: Stakeholder[]) => {
    setStakeholders(updated);
    localStorage.setItem('isms_stakeholders', JSON.stringify(updated));
  };

  const handleAddStakeholder = () => {
    if (!newStakeholder.name || !newStakeholder.interests) return;
    const item: Stakeholder = {
      id: Date.now().toString(),
      name: newStakeholder.name,
      type: newStakeholder.type as 'Internal' | 'External',
      interests: newStakeholder.interests,
      requirements: newStakeholder.requirements || ''
    };
    saveStakeholders([...stakeholders, item]);
    setNewStakeholder({ type: 'Internal', name: '', interests: '', requirements: '', nextCommunicationDate: '' });
  };

  const handleRemoveStakeholder = (id: string) => {
    saveStakeholders(stakeholders.filter(s => s.id !== id));
  };
  
  const [data, setData] = useState<MRData>({
    statusOfActions: [],
    changesInIssues: [],
    securityPerformance: [],
    feedback: [],
    decisions: [],
    resources: []
  });

  const [inputs, setInputs] = useState<Record<keyof MRData, string>>({
    statusOfActions: '',
    changesInIssues: '',
    securityPerformance: '',
    feedback: '',
    decisions: '',
    resources: ''
  });

  const handleAddItem = (section: keyof MRData) => {
    const content = inputs[section];
    if (!content.trim()) return;
    
    setData(prev => ({
      ...prev,
      [section]: [...prev[section], { id: Math.random().toString(36).substr(2, 9), content }]
    }));
    
    setInputs(prev => ({ ...prev, [section]: '' }));
  };

  const handleRemoveItem = (section: keyof MRData, id: string) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id)
    }));
  };

  const generatePDF = () => {
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    
    let currentY = margin;

    const companyName = onboardingData?.companyName || 'Our Company';
    const cisoName = onboardingData?.cisoName || 'Security Officer';
    
    // Draw Header
    let r = 15, g = 23, b = 42;
    if (branding.primaryColor && branding.primaryColor.startsWith('#')) {
      const hex = branding.primaryColor.replace('#', '');
      r = parseInt(hex.substring(0, 2), 16) || r;
      g = parseInt(hex.substring(2, 4), 16) || g;
      b = parseInt(hex.substring(4, 6), 16) || b;
    }

    doc.setDrawColor(r, g, b);
    doc.setLineWidth(0.5);
    doc.line(margin, currentY, pageWidth - margin, currentY);
    currentY += 8;

    if (branding.logoBase64) {
      try {
        const imgProps = doc.getImageProperties(branding.logoBase64);
        const imgWidth = 30;
        const imgHeight = (imgProps.height * imgWidth) / imgProps.width;
        doc.addImage(branding.logoBase64, 'PNG', pageWidth - margin - imgWidth, margin + 2, imgWidth, imgHeight);
      } catch (e) {
        console.error("Error adding logo", e);
      }
    }

    doc.setFontSize(14);
    doc.setTextColor(r, g, b);
    doc.setFont('helvetica', 'bold');
    doc.text(branding.headerText || 'COMPANY DOCUMENT', margin, currentY);
    currentY += 15;

    // Title
    doc.setFontSize(18);
    doc.setTextColor(0, 0, 0);
    doc.text('Management Review Minutes', margin, currentY);
    currentY += 10;
    
    // Meta data
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Date: ${meetingDate}`, margin, currentY);
    currentY += 6;
    doc.text(`Company: ${companyName}`, margin, currentY);
    currentY += 6;
    
    const splitAttendees = doc.splitTextToSize(`Attendees: ${attendees}`, pageWidth - margin * 2);
    doc.text(splitAttendees, margin, currentY);
    currentY += (splitAttendees.length * 5) + 5;
    
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, currentY, pageWidth - margin, currentY);
    currentY += 10;

    const checkPageBreak = (neededSpace: number) => {
      if (currentY + neededSpace > pageHeight - margin) {
        doc.addPage();
        currentY = margin;
        return true;
      }
      return false;
    };

    // Render Sections
    const sections: (keyof MRData)[] = [
      'statusOfActions', 'changesInIssues', 'securityPerformance', 
      'feedback', 'decisions', 'resources'
    ];

    sections.forEach(section => {
      checkPageBreak(15);
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(r, g, b);
      doc.text(SECTION_TITLES[section], margin, currentY);
      currentY += 8;

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(50, 50, 50);

      const items = data[section];
      if (items.length === 0) {
        doc.text('No items discussed.', margin + 5, currentY);
        currentY += 8;
      } else {
        items.forEach(item => {
          const bulletText = `• ${item.content}`;
          const splitText = doc.splitTextToSize(bulletText, pageWidth - margin * 2 - 5);
          
          checkPageBreak(splitText.length * 5);
          doc.text(splitText, margin + 5, currentY);
          currentY += (splitText.length * 5) + 3;
        });
      }
      currentY += 5;
    });

    // Signatures
    checkPageBreak(40);
    currentY += 10;
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.3);
    doc.line(margin, currentY, margin + 60, currentY);
    doc.line(pageWidth - margin - 60, currentY, pageWidth - margin, currentY);
    currentY += 5;
    
    doc.setFont('helvetica', 'bold');
    doc.text('Approved By (Top Management)', margin, currentY);
    doc.text(cisoName, pageWidth - margin - 60, currentY);
    currentY += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('Signature & Date', margin, currentY);
    doc.text('ISMS Representative', pageWidth - margin - 60, currentY);

    // Footer
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(branding.footerText || 'ISMS Documentation', margin, pageHeight - 10);
      doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin - 20, pageHeight - 10);
    }

    doc.save(`Management_Review_Minutes_${meetingDate}.pdf`);
  };

  const renderSection = (section: keyof MRData, placeholder: string) => {
    return (
      <div className="bg-white border border-slate-200 rounded p-4 shadow-sm mb-4">
        <h3 className="text-sm font-bold text-slate-800 mb-3">{SECTION_TITLES[section]}</h3>
        <ul className="space-y-2 mb-4">
          {data[section].length === 0 && (
            <li className="text-xs text-slate-400 italic">No entries yet.</li>
          )}
          {data[section].map((item) => (
            <li key={item.id} className="flex items-start gap-2 text-sm text-slate-700 bg-slate-50 p-2 rounded group">
              <span className="text-slate-400 mt-0.5">•</span>
              <span className="flex-1">{item.content}</span>
              <button 
                onClick={() => handleRemoveItem(section, item.id)}
                className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                title="Remove Item"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <input
            type="text"
            value={inputs[section]}
            onChange={(e) => setInputs(prev => ({ ...prev, [section]: e.target.value }))}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddItem(section);
              }
            }}
            placeholder={placeholder}
            className="flex-1 px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
          <button
            onClick={() => handleAddItem(section)}
            disabled={!inputs[section].trim()}
            className="bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 px-3 py-2 rounded text-sm font-bold transition-colors flex items-center justify-center gap-1 border border-slate-200"
          >
            <Plus className="w-4 h-4" /> ADD
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-slate-50/50 relative border border-slate-200/60 rounded-xl shadow-sm overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border-b border-slate-200/60 bg-white/80 backdrop-blur-md shrink-0 gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5 text-slate-800">
            <div className="w-8 h-8 rounded bg-purple-100 flex items-center justify-center text-purple-600">
              <Users className="w-5 h-5" />
            </div>
            <h2 className="text-base font-display font-bold tracking-tight">Management Review</h2>
          </div>
          
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('minutes')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all flex items-center gap-1.5 ${activeTab === 'minutes' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <FileText className="w-3.5 h-3.5" />
              Meeting Minutes
            </button>
            <button 
              onClick={() => setActiveTab('stakeholders')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all flex items-center gap-1.5 ${activeTab === 'stakeholders' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Stakeholder Register
            </button>
          </div>
        </div>
        
        {activeTab === 'minutes' && (
          <button 
            onClick={generatePDF}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded text-xs font-bold transition-colors shadow-sm"
          >
            <FileText className="w-4 h-4" />
            GENERATE PDF
          </button>
        )}
      </div>

      <div className="flex-1 overflow-auto p-4 lg:p-6">
        {activeTab === 'minutes' ? (
          <div className="flex flex-col gap-6 lg:flex-row h-full">
            {/* Left Column: Meeting Details */}
        <div className="w-full lg:w-72 flex-shrink-0 flex flex-col gap-4">
          <div className="bg-white border border-slate-200/60 p-5 rounded-xl shadow-sm">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2">Meeting Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Date</label>
                <input 
                  type="date" 
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Attendees</label>
                <textarea 
                  value={attendees}
                  onChange={(e) => setAttendees(e.target.value)}
                  placeholder="e.g. John Doe (CEO), Jane Smith (CISO)"
                  rows={4}
                  className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                <Download className="w-3 h-3" />
                Auditor Ready
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                This tool strictly follows ISO 27001 Clause 9.3 requirements for Management Review inputs and outputs. Ensure all sections are filled adequately.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Agenda & Inputs */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="mb-4">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Meeting Inputs (Clause 9.3.2)</h3>
          </div>
          
          {renderSection('statusOfActions', 'e.g. Action #12 from previous review closed.')}
          {renderSection('changesInIssues', 'e.g. New privacy legislation enacted in our region.')}
          {renderSection('securityPerformance', 'e.g. Zero major security incidents in Q3.')}
          {renderSection('feedback', 'e.g. Customer requested SOC2 compliance.')}

          <div className="my-4 pt-4 border-t border-slate-200">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Meeting Outputs (Clause 9.3.3)</h3>
          </div>

          {renderSection('decisions', 'e.g. Approved budget for new SIEM tool.')}
          {renderSection('resources', 'e.g. Hiring one additional security analyst.')}
          </div>
          </div>
        ) : (
          <div className="w-full max-w-5xl mx-auto flex flex-col gap-6">
            
            {stakeholders.filter(s => {
              if (!s.nextCommunicationDate) return false;
              const today = new Date();
              const nextDate = new Date(s.nextCommunicationDate);
              const diffDays = Math.ceil((nextDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
              return diffDays <= 30; // Upcoming or past due
            }).length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
                <h3 className="text-sm font-bold text-amber-800 flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Upcoming Communication Reminders
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {stakeholders.filter(s => {
                    if (!s.nextCommunicationDate) return false;
                    const today = new Date();
                    const nextDate = new Date(s.nextCommunicationDate);
                    const diffDays = Math.ceil((nextDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
                    return diffDays <= 30;
                  }).map(s => {
                    const today = new Date();
                    const nextDate = new Date(s.nextCommunicationDate!);
                    const diffDays = Math.ceil((nextDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
                    const isPastDue = diffDays < 0;
                    return (
                      <div key={`notif-${s.id}`} className="bg-white border border-amber-100 p-4 rounded-lg flex flex-col gap-2 shadow-sm">
                        <div className="flex items-start justify-between">
                          <div className="text-sm font-bold text-slate-800 line-clamp-1">{s.name}</div>
                          <div className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${isPastDue ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                            {isPastDue ? `Overdue: ${Math.abs(diffDays)}d` : `In ${diffDays}d`}
                          </div>
                        </div>
                        <div className="text-xs text-slate-600 line-clamp-2 min-h-[32px]">{s.requirements || 'General update required'}</div>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                          <Calendar className="w-3 h-3" />
                          {s.nextCommunicationDate}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-4">
                <Plus className="w-4 h-4 text-purple-600" />
                Add Stakeholder (Clause 4.2)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Name / Group</label>
                  <input
                    type="text"
                    value={newStakeholder.name || ''}
                    onChange={(e) => setNewStakeholder({...newStakeholder, name: e.target.value})}
                    placeholder="e.g. Regulatory Bodies"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Type</label>
                  <select
                    value={newStakeholder.type}
                    onChange={(e) => setNewStakeholder({...newStakeholder, type: e.target.value as any})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 bg-white"
                  >
                    <option value="Internal">Internal</option>
                    <option value="External">External</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Interests / Expectations</label>
                  <input
                    type="text"
                    value={newStakeholder.interests || ''}
                    onChange={(e) => setNewStakeholder({...newStakeholder, interests: e.target.value})}
                    placeholder="e.g. Compliance with local privacy laws"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">ISMS Communication Requirements</label>
                  <input
                    type="text"
                    value={newStakeholder.requirements || ''}
                    onChange={(e) => setNewStakeholder({...newStakeholder, requirements: e.target.value})}
                    placeholder="e.g. Provide annual report"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Next Communication Date</label>
                  <input
                    type="date"
                    value={newStakeholder.nextCommunicationDate || ''}
                    onChange={(e) => setNewStakeholder({...newStakeholder, nextCommunicationDate: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={handleAddStakeholder}
                  disabled={!newStakeholder.name || !newStakeholder.interests}
                  className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors"
                >
                  SAVE STAKEHOLDER
                </button>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Stakeholder</th>
                      <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Type</th>
                      <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Interests</th>
                      <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Communication Req.</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold text-slate-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {stakeholders.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center text-slate-400 text-sm">
                          No stakeholders recorded yet. Add one above.
                        </td>
                      </tr>
                    ) : (
                      stakeholders.map(s => (
                                                <React.Fragment key={s.id}>
                          <tr className="hover:bg-slate-50/50 transition-colors cursor-pointer" onClick={() => handleToggleFeedback(s.id)}>
                            <td className="px-4 py-3 text-sm font-semibold text-slate-800 flex items-center gap-2">
                              {expandedStakeholder === s.id ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                              {s.name}
                            </td>
                            <td className="px-4 py-3">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${s.type === 'Internal' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                                {s.type === 'Internal' ? <UserCircle className="w-3 h-3" /> : <Building2 className="w-3 h-3" />}
                                {s.type}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-sm text-slate-600">{s.interests}</td>
                            <td className="px-4 py-3 text-sm text-slate-600">{s.requirements || '-'}</td>
                            <td className="px-4 py-3 text-right">
                              <button
                                onClick={(e) => { e.stopPropagation(); handleRemoveStakeholder(s.id); }}
                                className="text-slate-400 hover:text-red-500 transition-colors p-1"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                          {expandedStakeholder === s.id && (
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                              <td colSpan={5} className="px-10 py-6">
                                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
                                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <MessageSquare className="w-4 h-4 text-blue-500" />
                                    Stakeholder Feedback & Comms
                                  </h4>
                                  
                                  <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2">
                                    {(!s.feedback || s.feedback.length === 0) ? (
                                      <div className="text-xs text-slate-400 italic">No feedback recorded yet.</div>
                                    ) : (
                                      s.feedback.map(f => (
                                        <div key={f.id} className="bg-slate-50 border border-slate-100 rounded-lg p-3 flex gap-3">
                                          <div className="pt-0.5">
                                            <button 
                                              onClick={() => handleToggleFollowUp(s.id, f.id)}
                                              className={`p-1 rounded transition-colors ${f.needsFollowUp ? 'bg-amber-100 text-amber-600' : 'bg-slate-200 text-slate-400 hover:bg-slate-300'}`}
                                              title={f.needsFollowUp ? "Needs Follow-up" : "Mark for Follow-up"}
                                            >
                                              <Flag className="w-3 h-3" />
                                            </button>
                                          </div>
                                          <div className="flex-1">
                                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                                              {new Date(f.timestamp).toLocaleString()}
                                            </div>
                                            <div className="text-xs text-slate-700 whitespace-pre-wrap">{f.comment}</div>
                                          </div>
                                        </div>
                                      ))
                                    )}
                                  </div>
                                  
                                  <div className="flex gap-2 items-start">
                                    <textarea
                                      value={newFeedback.comment}
                                      onChange={(e) => setNewFeedback({...newFeedback, comment: e.target.value})}
                                      placeholder="Add new feedback or communication note..."
                                      className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none h-16"
                                    />
                                    <div className="flex flex-col gap-2 shrink-0">
                                      <button
                                        onClick={() => handleAddFeedback(s.id)}
                                        disabled={!newFeedback.comment.trim()}
                                        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors h-[34px]"
                                      >
                                        ADD
                                      </button>
                                      <label className="flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
                                        <input 
                                          type="checkbox" 
                                          checked={newFeedback.needsFollowUp}
                                          onChange={(e) => setNewFeedback({...newFeedback, needsFollowUp: e.target.checked})}
                                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        <span className="font-medium">Follow-up</span>
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
