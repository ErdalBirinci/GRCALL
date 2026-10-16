import React, { useState } from 'react';
import { RiskRegisterItem } from '../types';
import { Shield, Plus, Trash2, Edit3, X, Check, AlertTriangle, FileSpreadsheet } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface RiskRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: RiskRegisterItem[];
  onSaveItems: (items: RiskRegisterItem[]) => void;
}

export const RiskRegisterModal: React.FC<RiskRegisterModalProps> = ({
  isOpen,
  onClose,
  items,
  onSaveItems
}) => {
  const [riskList, setRiskList] = useState<RiskRegisterItem[]>(
    items.length > 0
      ? items
      : [
          {
            id: 'risk_1',
            riskEvent: 'Cloud Infrastructure Outage during Peak Sales',
            cause: 'Single-region database dependency and lack of auto-failover',
            consequence: '$500k revenue loss and severe customer churn',
            likelihood: 3,
            impact: 5,
            treatmentOption: 'share',
            treatmentAction: 'Multi-region active-active database replication and SLA contracts',
            residualLikelihood: 1,
            residualImpact: 3
          },
          {
            id: 'risk_2',
            riskEvent: 'Regulatory Data Privacy Fine (GDPR / AI Act)',
            cause: 'Unsanctioned AI model training on customer personal data',
            consequence: '4% global turnover fine and brand reputation damage',
            likelihood: 2,
            impact: 5,
            treatmentOption: 'avoid',
            treatmentAction: 'Implement automated PII scrubbing and strict legal review gates',
            residualLikelihood: 1,
            residualImpact: 2
          }
        ]
  );

  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<RiskRegisterItem, 'id'>>({
    riskEvent: '',
    cause: '',
    consequence: '',
    likelihood: 3,
    impact: 3,
    treatmentOption: 'modify',
    treatmentAction: '',
    residualLikelihood: 2,
    residualImpact: 2
  });

  if (!isOpen) return null;

  const handleAddOrUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playClick();

    if (editingId) {
      setRiskList(riskList.map(r => r.id === editingId ? { ...formData, id: editingId } : r));
      onSaveItems(riskList.map(r => r.id === editingId ? { ...formData, id: editingId } : r));
      setEditingId(null);
    } else {
      const newItem: RiskRegisterItem = {
        ...formData,
        id: 'risk_' + Date.now()
      };
      const updated = [newItem, ...riskList];
      setRiskList(updated);
      onSaveItems(updated);
    }

    setFormData({
      riskEvent: '',
      cause: '',
      consequence: '',
      likelihood: 3,
      impact: 3,
      treatmentOption: 'modify',
      treatmentAction: '',
      residualLikelihood: 2,
      residualImpact: 2
    });
  };

  const handleEdit = (item: RiskRegisterItem) => {
    soundFX.playClick();
    setEditingId(item.id);
    setFormData({
      riskEvent: item.riskEvent,
      cause: item.cause,
      consequence: item.consequence,
      likelihood: item.likelihood,
      impact: item.impact,
      treatmentOption: item.treatmentOption,
      treatmentAction: item.treatmentAction,
      residualLikelihood: item.residualLikelihood,
      residualImpact: item.residualImpact
    });
  };

  const handleDelete = (id: string) => {
    soundFX.playClick();
    const updated = riskList.filter(r => r.id !== id);
    setRiskList(updated);
    onSaveItems(updated);
  };

  const getRiskScoreClass = (score: number) => {
    if (score >= 15) return 'bg-rose-200 text-rose-900 border-rose-900';
    if (score >= 8) return 'bg-amber-200 text-amber-900 border-amber-900';
    return 'bg-emerald-200 text-emerald-900 border-emerald-900';
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-slate-900 rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-[8px_8px_0px_0px_#0f172a] overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-amber-400 p-4 px-6 flex items-center justify-between border-b-4 border-slate-900">
          <div className="flex items-center gap-3">
            <FileSpreadsheet className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-black uppercase font-mono tracking-wider">ISO 31000 Interactive Risk Register Builder</h2>
          </div>
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="p-1 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Add / Edit Form */}
          <form onSubmit={handleAddOrUpdate} className="bg-white border-3 border-slate-900 p-5 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] space-y-4">
            <h3 className="font-black text-slate-900 font-mono flex items-center gap-2">
              {editingId ? <Edit3 className="w-4 h-4 text-amber-600" /> : <Plus className="w-4 h-4 text-amber-600" />}
              {editingId ? 'Edit Risk Register Entry' : 'Add New ISO 31000 Risk Item'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-black uppercase font-mono text-slate-700 mb-1">Risk Event</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Supply chain disruption"
                  value={formData.riskEvent}
                  onChange={e => setFormData({ ...formData, riskEvent: e.target.value })}
                  className="w-full p-2.5 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase font-mono text-slate-700 mb-1">Cause / Source</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Single-source vendor dependency"
                  value={formData.cause}
                  onChange={e => setFormData({ ...formData, cause: e.target.value })}
                  className="w-full p-2.5 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase font-mono text-slate-700 mb-1">Consequence / Impact</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2-month manufacturing standstill"
                  value={formData.consequence}
                  onChange={e => setFormData({ ...formData, consequence: e.target.value })}
                  className="w-full p-2.5 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              <div>
                <label className="block text-[11px] font-black uppercase font-mono text-slate-700 mb-1">Likelihood (1-5)</label>
                <select
                  value={formData.likelihood}
                  onChange={e => setFormData({ ...formData, likelihood: Number(e.target.value) })}
                  className="w-full p-2 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                >
                  <option value={1}>1 - Rare</option>
                  <option value={2}>2 - Unlikely</option>
                  <option value={3}>3 - Possible</option>
                  <option value={4}>4 - Likely</option>
                  <option value={5}>5 - Almost Certain</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase font-mono text-slate-700 mb-1">Impact (1-5)</label>
                <select
                  value={formData.impact}
                  onChange={e => setFormData({ ...formData, impact: Number(e.target.value) })}
                  className="w-full p-2 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                >
                  <option value={1}>1 - Insignificant</option>
                  <option value={2}>2 - Minor</option>
                  <option value={3}>3 - Moderate</option>
                  <option value={4}>4 - Major</option>
                  <option value={5}>5 - Catastrophic</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase font-mono text-slate-700 mb-1">Treatment Strategy</label>
                <select
                  value={formData.treatmentOption}
                  onChange={e => setFormData({ ...formData, treatmentOption: e.target.value as 'avoid' | 'retain' | 'share' | 'modify' })}
                  className="w-full p-2 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                >
                  <option value="modify">Modify (Mitigate)</option>
                  <option value="share">Share / Transfer</option>
                  <option value="avoid">Avoid</option>
                  <option value="retain">Retain</option>
                </select>
              </div>

              <div className="md:col-span-3">
                <label className="block text-[11px] font-black uppercase font-mono text-slate-700 mb-1">Treatment Action Plan (Clause 6.5.2)</label>
                <input
                  type="text"
                  required
                  placeholder="Describe mitigation steps..."
                  value={formData.treatmentAction}
                  onChange={e => setFormData({ ...formData, treatmentAction: e.target.value })}
                  className="w-full p-2 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-[11px] font-black uppercase font-mono text-slate-700 mb-1">Residual Likelihood (1-5)</label>
                <select
                  value={formData.residualLikelihood}
                  onChange={e => setFormData({ ...formData, residualLikelihood: Number(e.target.value) })}
                  className="w-full p-2 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                >
                  <option value={1}>1 - Rare</option>
                  <option value={2}>2 - Unlikely</option>
                  <option value={3}>3 - Possible</option>
                  <option value={4}>4 - Likely</option>
                  <option value={5}>5 - Almost Certain</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-black uppercase font-mono text-slate-700 mb-1">Residual Impact (1-5)</label>
                <select
                  value={formData.residualImpact}
                  onChange={e => setFormData({ ...formData, residualImpact: Number(e.target.value) })}
                  className="w-full p-2 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                >
                  <option value={1}>1 - Insignificant</option>
                  <option value={2}>2 - Minor</option>
                  <option value={3}>3 - Moderate</option>
                  <option value={4}>4 - Major</option>
                  <option value={5}>5 - Catastrophic</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setFormData({
                      riskEvent: '',
                      cause: '',
                      consequence: '',
                      likelihood: 3,
                      impact: 3,
                      treatmentOption: 'modify',
                      treatmentAction: '',
                      residualLikelihood: 2,
                      residualImpact: 2
                    });
                  }}
                  className="px-4 py-2 bg-slate-200 text-slate-900 rounded-xl border-2 border-slate-900 font-bold text-xs uppercase"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a] text-xs uppercase flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" /> {editingId ? 'Update Risk Entry' : 'Add to Risk Register'}
              </button>
            </div>
          </form>

          {/* Risk Table */}
          <div className="space-y-3">
            <h3 className="text-lg font-black text-slate-900 font-mono uppercase flex items-center gap-2">
              <Shield className="w-5 h-5 text-amber-600" /> Active Risk Register ({riskList.length} Items)
            </h3>

            {riskList.length === 0 ? (
              <div className="bg-white border-3 border-slate-900 p-8 rounded-2xl text-center text-slate-500 font-medium">
                No risk items registered yet. Use the form above to add your first ISO 31000 risk entry!
              </div>
            ) : (
              <div className="space-y-3">
                {riskList.map((item) => {
                  const inherentScore = item.likelihood * item.impact;
                  const residualScore = item.residualLikelihood * item.residualImpact;

                  return (
                    <div
                      key={item.id}
                      className="bg-white border-3 border-slate-900 rounded-2xl p-4 shadow-[4px_4px_0px_0px_#0f172a] grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
                    >
                      <div className="lg:col-span-4 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded border text-[10px] font-black font-mono uppercase ${getRiskScoreClass(inherentScore)}`}>
                            Inherent: {inherentScore}
                          </span>
                          <span className="px-2 py-0.5 rounded border border-slate-900 bg-slate-100 text-slate-800 text-[10px] font-black font-mono uppercase">
                            {item.treatmentOption}
                          </span>
                        </div>
                        <h4 className="font-black text-slate-900 text-base">{item.riskEvent}</h4>
                        <p className="text-xs text-slate-600 font-medium"><strong>Cause:</strong> {item.cause}</p>
                      </div>

                      <div className="lg:col-span-5 space-y-1 text-xs text-slate-700">
                        <p><strong>Impact:</strong> {item.consequence}</p>
                        <p><strong>Treatment Plan:</strong> {item.treatmentAction}</p>
                      </div>

                      <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-200">
                        <div className="text-center">
                          <div className="text-[10px] font-mono uppercase font-bold text-slate-500">Residual</div>
                          <span className={`inline-block px-2.5 py-1 rounded-lg border text-xs font-black font-mono uppercase ${getRiskScoreClass(residualScore)}`}>
                            Score: {residualScore}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleEdit(item)}
                            className="p-2 bg-amber-100 hover:bg-amber-200 text-slate-900 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a]"
                            title="Edit"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-2 bg-rose-200 hover:bg-rose-300 text-slate-900 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a]"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white p-4 px-6 border-t-4 border-slate-900 flex justify-end">
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#f59e0b] text-xs uppercase"
          >
            Save & Return
          </button>
        </div>
      </div>
    </div>
  );
};
