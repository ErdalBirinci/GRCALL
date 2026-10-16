import React, { useState, useEffect } from 'react';
import { UserPlus, CheckCircle, Clock, FileEdit, UserCheck } from 'lucide-react';

interface ApprovalData {
  status: 'Draft' | 'Pending Approval' | 'Approved';
  owner: string;
  approver: string;
}

interface DocumentApprovalWorkflowProps {
  documentType: string | null;
  approvalData: ApprovalData;
  onUpdateApproval: (data: ApprovalData) => void;
}

export function DocumentApprovalWorkflow({ documentType, approvalData, onUpdateApproval }: DocumentApprovalWorkflowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [localData, setLocalData] = useState<ApprovalData>(approvalData);

  useEffect(() => {
    setLocalData(approvalData);
  }, [approvalData]);

  if (!documentType) return null;

  const handleSave = () => {
    onUpdateApproval(localData);
    setIsEditing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Pending Approval': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved': return <CheckCircle className="w-3.5 h-3.5" />;
      case 'Pending Approval': return <Clock className="w-3.5 h-3.5" />;
      default: return <FileEdit className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="bg-white border border-slate-200/60 rounded-xl shadow-sm overflow-hidden mb-4 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border ${getStatusColor(approvalData.status)}`}>
          {getStatusIcon(approvalData.status)}
          {approvalData.status}
        </div>
        
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5">
            <UserPlus className="w-4 h-4 text-slate-400" />
            <span className="text-slate-500 font-medium">Owner:</span>
            <span className="font-semibold text-slate-800">{approvalData.owner || 'Unassigned'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-slate-400" />
            <span className="text-slate-500 font-medium">Approver:</span>
            <span className="font-semibold text-slate-800">{approvalData.approver || 'Unassigned'}</span>
          </div>
        </div>
      </div>

      <div>
        {isEditing ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-slate-500">Status</label>
              <select 
                value={localData.status}
                onChange={(e) => setLocalData({...localData, status: e.target.value as any})}
                className="text-sm border border-slate-200 rounded px-2 py-1"
              >
                <option value="Draft">Draft</option>
                <option value="Pending Approval">Pending Approval</option>
                <option value="Approved">Approved</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-slate-500">Owner</label>
              <input 
                type="text" 
                value={localData.owner}
                onChange={(e) => setLocalData({...localData, owner: e.target.value})}
                className="text-sm border border-slate-200 rounded px-2 py-1 w-24"
                placeholder="Name"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-slate-500">Approver</label>
              <input 
                type="text" 
                value={localData.approver}
                onChange={(e) => setLocalData({...localData, approver: e.target.value})}
                className="text-sm border border-slate-200 rounded px-2 py-1 w-24"
                placeholder="Name"
              />
            </div>
            <button 
              onClick={handleSave}
              className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded"
            >
              Save
            </button>
            <button 
              onClick={() => setIsEditing(false)}
              className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button 
            onClick={() => setIsEditing(true)}
            className="px-3 py-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors flex items-center gap-1.5"
          >
            <FileEdit className="w-3.5 h-3.5" />
            Update Workflow
          </button>
        )}
      </div>
    </div>
  );
}
