import React, { useState } from 'react';
import { X, Package, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

interface Scope3SimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Scope3SimulatorModal: React.FC<Scope3SimulatorModalProps> = ({ isOpen, onClose }) => {
  const [category, setCategory] = useState<number>(1);
  const [spend, setSpend] = useState<number>(5000000); // USD
  const [intensityFactor, setIntensityFactor] = useState<number>(0.35); // kg CO2e / $

  if (!isOpen) return null;

  const categories = [
    { id: 1, name: 'Category 1: Purchased Goods & Services', desc: 'Raw materials, components, and outsourced services.' },
    { id: 2, name: 'Category 2: Capital Goods', desc: 'Buildings, machinery, IT hardware, and vehicles.' },
    { id: 3, name: 'Category 3: Fuel- & Energy-Related Activities', desc: 'Upstream extraction and transmission losses.' },
    { id: 4, name: 'Category 4: Upstream Transportation & Distribution', desc: 'Third-party logistics, freight shipping, and warehousing.' },
    { id: 5, name: 'Category 5: Waste Generated in Operations', desc: 'Landfill, incineration, and wastewater treatment.' }
  ];

  const currentCat = categories.find(c => c.id === category)!;
  const calculatedEmissions = (spend * intensityFactor) / 1000; // tCO2e

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-2xl w-full p-6 shadow-[8px_8px_0_0_#000] relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-3 border-black mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-400 border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000]">
              <Package className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-black">Scope 3 Value Chain Hotspot Analyzer</h2>
              <p className="text-xs font-bold text-gray-700">ISO 14064-1 Indirect Value Chain Quantification</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-rose-300 hover:bg-rose-400 border-2 border-black rounded-lg flex items-center justify-center font-black shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Category selector */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`p-3 border-2 border-black rounded-xl text-center font-black text-xs transition-all ${
                  category === c.id ? 'bg-yellow-300 shadow-[3px_3px_0_0_#000] translate-x-[-2px] translate-y-[-2px]' : 'bg-white hover:bg-gray-100'
                }`}
              >
                Cat {c.id}
              </button>
            ))}
          </div>

          <div className="bg-white border-3 border-black p-5 rounded-xl shadow-[4px_4px_0_0_#000] space-y-4">
            <div>
              <span className="bg-black text-yellow-300 text-xs font-black px-2 py-0.5 uppercase">Selected Category</span>
              <h3 className="text-lg font-black mt-1 text-black">{currentCat.name}</h3>
              <p className="text-xs font-semibold text-gray-700 mt-1">{currentCat.desc}</p>
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-gray-700 mb-1">Annual Procurement Spend ($ USD)</label>
              <input
                type="number"
                value={spend}
                onChange={e => setSpend(Number(e.target.value))}
                className="w-full p-3 border-2 border-black rounded-lg font-bold bg-amber-50"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-gray-700 mb-1">Emission Intensity Factor (kg CO2e / $)</label>
              <input
                type="number"
                step="0.01"
                value={intensityFactor}
                onChange={e => setIntensityFactor(Number(e.target.value))}
                className="w-full p-3 border-2 border-black rounded-lg font-bold bg-amber-50"
              />
            </div>
          </div>

          <div className="bg-yellow-300 border-3 border-black p-5 rounded-2xl shadow-[5px_5px_0_0_#000] flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase text-black">Estimated Scope 3 Emissions:</span>
              <p className="text-3xl font-black text-black">{calculatedEmissions.toFixed(2)} <span className="text-lg">tCO2e</span></p>
            </div>
            <div className="bg-black text-yellow-300 p-3 rounded-xl font-black text-xs uppercase">
              ISO Compliant
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 font-black px-6 py-3 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#555] hover:bg-gray-800 transition-all uppercase text-sm"
          >
            Close Analyzer
          </button>
        </div>

      </div>
    </div>
  );
};
