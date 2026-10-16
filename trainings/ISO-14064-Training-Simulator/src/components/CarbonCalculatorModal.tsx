import React, { useState } from 'react';
import { X, Calculator, Zap, Flame, Plane, ArrowRight, CheckCircle2 } from 'lucide-react';

interface CarbonCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CarbonCalculatorModal: React.FC<CarbonCalculatorModalProps> = ({ isOpen, onClose }) => {
  const [naturalGas, setNaturalGas] = useState<number>(10000); // kWh or therms equivalent
  const [diesel, setDiesel] = useState<number>(2500); // litres
  const [electricity, setElectricity] = useState<number>(50000); // kWh
  const [flights, setFlights] = useState<number>(15000); // km

  if (!isOpen) return null;

  // Emission factors (simplified standard factors)
  // Natural gas: ~0.18 kg CO2e / kWh
  // Diesel: ~2.68 kg CO2e / litre
  // Electricity (Grid average): ~0.40 kg CO2e / kWh
  // Flights (Medium haul): ~0.15 kg CO2e / passenger-km

  const scope1Emissions = (naturalGas * 0.18 + diesel * 2.68) / 1000; // tCO2e
  const scope2Emissions = (electricity * 0.40) / 1000; // tCO2e
  const scope3Emissions = (flights * 0.15) / 1000; // tCO2e
  const totalEmissions = scope1Emissions + scope2Emissions + scope3Emissions;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-2xl w-full p-6 shadow-[8px_8px_0_0_#000] relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-3 border-black mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000]">
              <Calculator className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-black">ISO 14064 Carbon Footprint Calculator</h2>
              <p className="text-xs font-bold text-gray-700">Calculate Scope 1, 2, and 3 emissions instantly</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-rose-300 hover:bg-rose-400 border-2 border-black rounded-lg flex items-center justify-center font-black shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
            <label className="block text-sm font-black text-gray-900 mb-1 flex items-center gap-2">
              <Flame className="w-4 h-4 text-orange-600" /> Natural Gas Consumed (kWh / yr)
            </label>
            <input
              type="number"
              value={naturalGas}
              onChange={e => setNaturalGas(Number(e.target.value))}
              className="w-full p-3 border-2 border-black rounded-lg font-bold text-lg bg-amber-50/50"
            />
          </div>

          <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
            <label className="block text-sm font-black text-gray-900 mb-1 flex items-center gap-2">
              <Flame className="w-4 h-4 text-rose-600" /> Diesel Fleet Fuel (Litres / yr)
            </label>
            <input
              type="number"
              value={diesel}
              onChange={e => setDiesel(Number(e.target.value))}
              className="w-full p-3 border-2 border-black rounded-lg font-bold text-lg bg-amber-50/50"
            />
          </div>

          <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
            <label className="block text-sm font-black text-gray-900 mb-1 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" /> Purchased Grid Electricity (kWh / yr)
            </label>
            <input
              type="number"
              value={electricity}
              onChange={e => setElectricity(Number(e.target.value))}
              className="w-full p-3 border-2 border-black rounded-lg font-bold text-lg bg-amber-50/50"
            />
          </div>

          <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
            <label className="block text-sm font-black text-gray-900 mb-1 flex items-center gap-2">
              <Plane className="w-4 h-4 text-sky-600" /> Business Air Travel (Passenger-km / yr)
            </label>
            <input
              type="number"
              value={flights}
              onChange={e => setFlights(Number(e.target.value))}
              className="w-full p-3 border-2 border-black rounded-lg font-bold text-lg bg-amber-50/50"
            />
          </div>
        </div>

        {/* Results Breakdown */}
        <div className="mt-6 bg-yellow-300 border-3 border-black p-5 rounded-2xl shadow-[5px_5px_0_0_#000]">
          <h3 className="text-lg font-black uppercase text-black mb-3">📊 Quantification Summary (tCO2e)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <div className="bg-white p-3 border-2 border-black rounded-xl">
              <span className="text-xs font-bold text-gray-600 uppercase">Scope 1 (Direct)</span>
              <p className="text-xl font-black text-black">{scope1Emissions.toFixed(2)} <span className="text-xs">t</span></p>
            </div>
            <div className="bg-white p-3 border-2 border-black rounded-xl">
              <span className="text-xs font-bold text-gray-600 uppercase">Scope 2 (Energy)</span>
              <p className="text-xl font-black text-black">{scope2Emissions.toFixed(2)} <span className="text-xs">t</span></p>
            </div>
            <div className="bg-white p-3 border-2 border-black rounded-xl">
              <span className="text-xs font-bold text-gray-600 uppercase">Scope 3 (Indirect)</span>
              <p className="text-xl font-black text-black">{scope3Emissions.toFixed(2)} <span className="text-xs">t</span></p>
            </div>
          </div>
          <div className="bg-black text-yellow-300 p-4 rounded-xl border-2 border-black flex items-center justify-between">
            <span className="font-black uppercase text-sm">Total GHG Inventory:</span>
            <span className="text-2xl font-black">{totalEmissions.toFixed(2)} tCO2e</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 font-black px-6 py-3 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#555] hover:bg-gray-800 transition-all uppercase tracking-wider text-sm"
          >
            Close Calculator
          </button>
        </div>

      </div>
    </div>
  );
};
