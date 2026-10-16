import React, { useState } from 'react';
import { soundEffects } from '../utils/soundEffects';
import { ProvincialLawsMatrix } from './ProvincialLawsMatrix';
import { BreachLogRegister } from './BreachLogRegister';
import { CustomScenarioSandbox } from './CustomScenarioSandbox';
import { X, CheckSquare, Square, FileText, Globe, Scale, ShieldAlert, Sparkles } from 'lucide-react';

interface ToolkitModalProps {
  onClose: () => void;
}

export const ToolkitModal: React.FC<ToolkitModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'checklist' | 'comparison' | 'provincial' | 'breach_register' | 'sandbox'>('checklist');

  const [checklist, setChecklist] = useState([
    { id: 'c1', label: 'Designated a Chief Privacy Officer (CPO) with published contact details.', checked: true },
    { id: 'c2', label: 'Updated public privacy policy in plain, non-legalese language (Principle 8).', checked: true },
    { id: 'c3', label: 'Established express opt-in mechanisms for sensitive data (health, financial, biometrics).', checked: false },
    { id: 'c4', label: 'Executed binding Data Processing Agreements (DPAs) with all cloud vendors (Principle 1.3).', checked: true },
    { id: 'c5', label: 'Created a mandatory 24-month breach log register under PIPEDA Section 10.3.', checked: true },
    { id: 'c6', label: 'Implemented a 30-day Subject Access Request (SAR) intake and redaction protocol.', checked: false },
    { id: 'c7', label: 'Established data destruction and anonymization retention schedules (Principle 5).', checked: false }
  ]);

  const toggleChecklist = (id: string) => {
    soundEffects.playPop();
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border-6 border-black rounded-3xl max-w-5xl w-full p-6 md:p-8 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={() => {
            soundEffects.playPop();
            onClose();
          }}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 border-2 border-black p-2 rounded-full text-black"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-400 text-black p-2.5 rounded-xl border-2 border-black text-2xl font-black">
              🧰
            </div>
            <div>
              <h2 className="text-2xl font-black text-black">
                PIPEDA Compliance Toolkit & Practice Center
              </h2>
              <p className="text-xs font-bold text-gray-700">
                Operational tools, audit readiness checklists, breach logs & scenario sandbox.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center bg-gray-100 border-2 border-black rounded-xl p-1 gap-1">
            <button
              onClick={() => { soundEffects.playPop(); setActiveTab('checklist'); }}
              className={`px-3 py-1.5 rounded-lg font-black text-xs transition-all ${
                activeTab === 'checklist' ? 'bg-yellow-300 text-black border border-black' : 'text-gray-700'
              }`}
            >
              Audit Checklist
            </button>
            <button
              onClick={() => { soundEffects.playPop(); setActiveTab('comparison'); }}
              className={`px-3 py-1.5 rounded-lg font-black text-xs transition-all ${
                activeTab === 'comparison' ? 'bg-yellow-300 text-black border border-black' : 'text-gray-700'
              }`}
            >
              CPPA / GDPR
            </button>
            <button
              onClick={() => { soundEffects.playPop(); setActiveTab('provincial'); }}
              className={`px-3 py-1.5 rounded-lg font-black text-xs transition-all ${
                activeTab === 'provincial' ? 'bg-yellow-300 text-black border border-black' : 'text-gray-700'
              }`}
            >
              Provincial Matrix
            </button>
            <button
              onClick={() => { soundEffects.playPop(); setActiveTab('breach_register'); }}
              className={`px-3 py-1.5 rounded-lg font-black text-xs transition-all ${
                activeTab === 'breach_register' ? 'bg-yellow-300 text-black border border-black' : 'text-gray-700'
              }`}
            >
              Breach Register (Sec 10.3)
            </button>
            <button
              onClick={() => { soundEffects.playPop(); setActiveTab('sandbox'); }}
              className={`px-3 py-1.5 rounded-lg font-black text-xs transition-all ${
                activeTab === 'sandbox' ? 'bg-yellow-300 text-black border border-black' : 'text-gray-700'
              }`}
            >
              Scenario Sandbox ⚡
            </button>
          </div>
        </div>

        {activeTab === 'checklist' && (
          <div className="space-y-4">
            <h3 className="font-black text-sm uppercase tracking-wider text-black">
              CORPORATE PIPEDA AUDIT READINESS CHECKLIST
            </h3>
            <div className="space-y-2">
              {checklist.map(item => (
                <div
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  className={`p-3 rounded-xl border-2 border-black cursor-pointer flex items-start gap-3 transition-all ${
                    item.checked ? 'bg-emerald-100 text-black' : 'bg-white text-gray-800'
                  }`}
                >
                  {item.checked ? (
                    <CheckSquare className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                  )}
                  <span className="text-xs font-bold leading-snug">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'comparison' && (
          <div className="space-y-4 overflow-x-auto">
            <table className="w-full text-left text-xs border-3 border-black rounded-xl overflow-hidden">
              <thead className="bg-yellow-300 border-b-2 border-black font-black uppercase">
                <tr>
                  <th className="p-3 border-r-2 border-black">Feature</th>
                  <th className="p-3 border-r-2 border-black">PIPEDA (Current)</th>
                  <th className="p-3 border-r-2 border-black">CPPA (Bill C-27 Reform)</th>
                  <th className="p-3">EU GDPR</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black bg-white font-medium">
                <tr>
                  <td className="p-3 border-r-2 border-black font-bold">Max Penalties</td>
                  <td className="p-3 border-r-2 border-black">$100,000 for specific offenses</td>
                  <td className="p-3 border-r-2 border-black font-bold text-rose-700">3-5% global revenue or $25M</td>
                  <td className="p-3 font-bold text-rose-700">4% global revenue or €20M</td>
                </tr>
                <tr>
                  <td className="p-3 border-r-2 border-black font-bold">Breach Timing</td>
                  <td className="p-3 border-r-2 border-black">As soon as feasible</td>
                  <td className="p-3 border-r-2 border-black">As soon as feasible</td>
                  <td className="p-3">72 hours</td>
                </tr>
                <tr>
                  <td className="p-3 border-r-2 border-black font-bold">Right to Erasure</td>
                  <td className="p-3 border-r-2 border-black">Withdraw consent subject to legal limits</td>
                  <td className="p-3 border-r-2 border-black">Explicit right to dispose personal info</td>
                  <td className="p-3">Explicit Right to be Forgotten</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'provincial' && <ProvincialLawsMatrix />}
        {activeTab === 'breach_register' && <BreachLogRegister />}
        {activeTab === 'sandbox' && <CustomScenarioSandbox />}

      </div>
    </div>
  );
};
