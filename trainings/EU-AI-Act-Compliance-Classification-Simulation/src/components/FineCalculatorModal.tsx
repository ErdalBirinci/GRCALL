import React, { useState } from 'react';
import { X, Calculator, Euro, AlertTriangle, ShieldCheck } from 'lucide-react';

interface FineCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FineCalculatorModal: React.FC<FineCalculatorModalProps> = ({ isOpen, onClose }) => {
  const [turnover, setTurnover] = useState<number>(50); // in Millions EUR
  const [infractionType, setInfractionType] = useState<'prohibited' | 'highRisk' | 'transparency'>('prohibited');

  if (!isOpen) return null;

  // EU AI Act Fine Rules:
  // Prohibited AI: up to €35M or 7% of global annual turnover
  // High-Risk (Article 9, 10, etc.): up to €15M or 3% of global annual turnover
  // Transparency (Article 52): up to €7.5M or 1.5% of global annual turnover

  let maxFlat = 35;
  let turnoverPct = 0.07;
  let title = 'Prohibited AI Practices (Article 5)';

  if (infractionType === 'highRisk') {
    maxFlat = 15;
    turnoverPct = 0.03;
    title = 'High-Risk AI Non-Compliance (Articles 9-15)';
  } else if (infractionType === 'transparency') {
    maxFlat = 7.5;
    turnoverPct = 0.015;
    title = 'Transparency Obligation Breach (Article 52)';
  }

  const turnoverFine = turnover * turnoverPct * 1000000; // in EUR
  const flatFine = maxFlat * 1000000;
  const calculatedFine = Math.max(turnoverFine, flatFine);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-2xl w-full shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="bg-yellow-300 border-b-4 border-black px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-300 p-2 rounded-lg">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-wider font-mono">
                EU AI Act Fine Simulator
              </h2>
              <p className="text-xs font-bold text-slate-800">
                Article 99 Penalty Calculator (Turnover vs. Statutory Maxima)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-white hover:bg-red-200 border-2 border-black p-2 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="bg-white border-3 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
              1. Select Infraction Category:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'prohibited', label: 'Prohibited AI (Art. 5)', desc: '€35M or 7%' },
                { id: 'highRisk', label: 'High-Risk (Art. 6-15)', desc: '€15M or 3%' },
                { id: 'transparency', label: 'Transparency (Art. 52)', desc: '€7.5M or 1.5%' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setInfractionType(item.id as any)}
                  className={`p-3 border-2 border-black rounded-xl text-left font-bold transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                    infractionType === item.id ? 'bg-red-300 text-black' : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  <span className="block text-xs font-black uppercase">{item.label}</span>
                  <span className="text-[10px] text-slate-700">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border-3 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-700">
                2. Company Global Annual Turnover:
              </label>
              <span className="font-mono text-base font-black text-blue-700 bg-blue-50 px-3 py-1 rounded border border-black">
                €{turnover} Million
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={turnover}
              onChange={(e) => setTurnover(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-bold text-slate-500 mt-1">
              <span>€10M (Startup)</span>
              <span>€250M (Mid-Market)</span>
              <span>€500M+ (Enterprise)</span>
            </div>
          </div>

          {/* Result Box */}
          <div className="bg-red-100 border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="w-6 h-6 text-red-700 shrink-0" />
              <h3 className="font-mono font-black text-sm uppercase text-red-900">
                Calculated Maximum EU Statutory Penalty:
              </h3>
            </div>
            <div className="bg-white border-3 border-black p-4 rounded-xl text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-3">
              <span className="font-mono text-3xl md:text-4xl font-black text-red-600">
                €{(calculatedFine / 1000000).toFixed(2)} Million
              </span>
              <span className="block text-xs font-bold text-slate-600 mt-1">
                (Whichever is higher between statutory flat cap and {(turnoverPct * 100)}% of global turnover)
              </span>
            </div>
            <p className="text-xs font-bold text-slate-800">
              <strong>Regulatory Rule:</strong> Under Article 99 of the EU AI Act, Member State competent authorities enforce deterrent fines. Compliance is always cheaper than non-compliance!
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-100 border-t-3 border-black px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 hover:bg-yellow-400 hover:text-black border-3 border-black px-6 py-2.5 rounded-xl font-black uppercase text-xs shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] transition-all"
          >
            Close Calculator
          </button>
        </div>
      </div>
    </div>
  );
};
