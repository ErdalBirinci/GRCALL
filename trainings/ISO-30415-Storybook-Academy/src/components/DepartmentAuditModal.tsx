import React, { useState } from 'react';
import { AuditItem } from '../types';
import { INITIAL_AUDIT_ITEMS } from '../data/auditData';
import { ArrowLeft, CheckCircle, AlertTriangle, ShieldCheck, CheckSquare, Sparkles } from 'lucide-react';

interface DepartmentAuditModalProps {
  onBackToDashboard: () => void;
  onAuditComplete: () => void;
}

export const DepartmentAuditModal: React.FC<DepartmentAuditModalProps> = ({
  onBackToDashboard,
  onAuditComplete,
}) => {
  const [auditItems, setAuditItems] = useState<AuditItem[]>(INITIAL_AUDIT_ITEMS);
  const [selectedItem, setSelectedItem] = useState<AuditItem | null>(auditItems[0]);

  const handleApplyFix = (itemId: string) => {
    const updated = auditItems.map(item => {
      if (item.id === itemId) {
        return { ...item, status: 'compliant' as const };
      }
      return item;
    });
    setAuditItems(updated);
    if (selectedItem && selectedItem.id === itemId) {
      setSelectedItem({ ...selectedItem, status: 'compliant' });
    }

    // Check if all are compliant
    if (updated.every(i => i.status === 'compliant')) {
      onAuditComplete();
    }
  };

  const compliantCount = auditItems.filter(i => i.status === 'compliant').length;
  const isAllCompliant = compliantCount === auditItems.length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-cyan-100 border-3 border-black p-6 rounded-3xl shadow-[5px_5px_0_0_rgba(0,0,0,1)]">
        <div>
          <button
            onClick={onBackToDashboard}
            className="inline-flex items-center space-x-2 text-xs font-black uppercase bg-white border-2 border-black px-3 py-1.5 rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-slate-100 mb-3"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          
          <h1 className="text-2xl sm:text-3xl font-black text-black uppercase font-sans">
            🏢 InnovaCorp Workplace Audit Mission
          </h1>
          <p className="text-xs font-bold text-slate-700">
            Inspect departmental nonconformities and apply ISO 30415 corrective actions.
          </p>
        </div>

        <div className="bg-white border-2 border-black px-4 py-2 rounded-xl shadow-[3px_3px_0_0_rgba(0,0,0,1)] text-right">
          <div className="text-xs font-black uppercase text-slate-600">Audit Status</div>
          <div className="text-sm font-black text-cyan-700">{compliantCount} / {auditItems.length} Resolved</div>
        </div>
      </div>

      {/* Audit Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left List of Departments & Items */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
            <h3 className="font-black text-lg text-black uppercase flex items-center space-x-2">
              <CheckSquare className="w-5 h-5 text-cyan-600" />
              <span>Department Checklists</span>
            </h3>

            <div className="space-y-3">
              {auditItems.map((item) => {
                const isSelected = selectedItem?.id === item.id;
                const isResolved = item.status === 'compliant';

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className={`p-4 border-3 border-black rounded-2xl cursor-pointer transition-all shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-center justify-between ${
                      isSelected ? 'bg-amber-200' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <div className="text-[10px] font-black uppercase text-purple-700">{item.department}</div>
                      <div className="font-black text-sm text-black">{item.itemTitle}</div>
                    </div>

                    <div>
                      {isResolved ? (
                        <span className="bg-emerald-400 text-black border-2 border-black px-2.5 py-1 rounded-full text-xs font-black flex items-center space-x-1">
                          <CheckCircle className="w-3 h-3 fill-black text-emerald-400" />
                          <span>Fixed</span>
                        </span>
                      ) : (
                        <span className="bg-rose-300 text-black border-2 border-black px-2.5 py-1 rounded-full text-xs font-black flex items-center space-x-1">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Audit Finding</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Inspection Detail Box */}
        <div className="lg:col-span-7">
          {selectedItem ? (
            <div className="bg-white border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] space-y-6">
              
              <div className="flex items-center justify-between">
                <span className="bg-purple-100 text-purple-800 border-2 border-black px-3 py-1 rounded-full font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                  {selectedItem.clause}
                </span>
                <span className="text-xs font-black uppercase text-slate-500">
                  Department: {selectedItem.department}
                </span>
              </div>

              <h2 className="text-2xl font-black text-black uppercase">
                {selectedItem.itemTitle}
              </h2>

              <div className="bg-rose-50 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] space-y-2">
                <div className="text-xs font-black uppercase text-rose-700 flex items-center space-x-1">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Identified Nonconformity</span>
                </div>
                <p className="text-sm font-bold text-slate-800">
                  {selectedItem.description}
                </p>
              </div>

              <div className="bg-amber-50 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] space-y-2">
                <div className="text-xs font-black uppercase text-amber-800 flex items-center space-x-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Recommended ISO 30415 Corrective Action</span>
                </div>
                <p className="text-sm font-bold text-slate-800">
                  {selectedItem.correctiveAction}
                </p>
              </div>

              <div className="pt-4 border-t-2 border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-black uppercase text-slate-500">Current Status</div>
                  <div className={`text-base font-black ${selectedItem.status === 'compliant' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {selectedItem.status === 'compliant' ? '✓ Compliant & Resolved' : '⚠ Non-Compliant Finding'}
                  </div>
                </div>

                {selectedItem.status !== 'compliant' ? (
                  <button
                    onClick={() => handleApplyFix(selectedItem.id)}
                    className="px-6 py-3.5 bg-emerald-400 hover:bg-emerald-300 border-3 border-black rounded-2xl font-black text-black text-sm flex items-center space-x-2 shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
                  >
                    <CheckCircle className="w-5 h-5" />
                    <span>Apply Corrective Action</span>
                  </button>
                ) : (
                  <div className="bg-emerald-100 border-2 border-black px-4 py-2 rounded-xl text-xs font-black uppercase text-emerald-800 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                    Corrective Action Verified ✓
                  </div>
                )}
              </div>

            </div>
          ) : null}
        </div>

      </div>

      {/* Completion Banner */}
      {isAllCompliant && (
        <div className="bg-amber-200 border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0_0_rgba(0,0,0,1)] text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-400 border-3 border-black rounded-full mx-auto flex items-center justify-center shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
            <Sparkles className="w-8 h-8 text-black" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-black uppercase">
            🎉 Workplace Audit Mission Completed!
          </h2>
          <p className="text-sm font-bold text-slate-800 max-w-xl mx-auto">
            All InnovaCorp departments have successfully achieved ISO 30415 compliance. You are ready for the final certification exam!
          </p>
          <button
            onClick={onBackToDashboard}
            className="px-8 py-4 bg-purple-400 hover:bg-purple-300 border-3 border-black rounded-2xl font-black text-black text-base shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
          >
            Return to Dashboard & Take Exam
          </button>
        </div>
      )}

    </div>
  );
};
