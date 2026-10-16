import React, { useState } from 'react';
import { X, Search, BookOpen, ShieldAlert } from 'lucide-react';

interface GwpLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface GwpEntry {
  gas: string;
  formula: string;
  gwp100: number;
  source: string;
  category: string;
}

const GWP_DATA: GwpEntry[] = [
  { gas: 'Carbon Dioxide', formula: 'CO2', gwp100: 1, source: 'IPCC AR6', category: 'Direct GHG' },
  { gas: 'Methane (Fossil)', formula: 'CH4', gwp100: 29.8, source: 'IPCC AR6', category: 'Direct GHG' },
  { gas: 'Nitrous Oxide', formula: 'N2O', gwp100: 273, source: 'IPCC AR6', category: 'Direct GHG' },
  { gas: 'Hydrofluorocarbon HFC-134a', formula: 'CH2FCF3', gwp100: 1530, source: 'IPCC AR6', category: 'Fugitive / Refrigerant' },
  { gas: 'Sulfur Hexafluoride', formula: 'SF6', gwp100: 25200, source: 'IPCC AR6', category: 'Electrical Insulating' },
  { gas: 'Perfluoromethane (PFC-14)', formula: 'CF4', gwp100: 7380, source: 'IPCC AR6', category: 'Industrial Process' },
  { gas: 'Nitrogen Trifluoride', formula: 'NF3', gwp100: 17400, source: 'IPCC AR6', category: 'Semiconductor Mfg' }
];

export const GwpLibraryModal: React.FC<GwpLibraryModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filtered = GWP_DATA.filter(item => 
    item.gas.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.formula.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-2xl w-full p-6 shadow-[8px_8px_0_0_#000] relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-3 border-black mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-400 border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000]">
              <BookOpen className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-black">IPCC GWP Reference Library</h2>
              <p className="text-xs font-bold text-gray-700">Global Warming Potentials (100-year horizon) per ISO 14064-1</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-rose-300 hover:bg-rose-400 border-2 border-black rounded-lg flex items-center justify-center font-black shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Search */}
        <div className="mb-4 relative">
          <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search gas or chemical formula (e.g. SF6, Methane)..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border-2 border-black rounded-xl font-bold text-sm shadow-[3px_3px_0_0_#000]"
          />
        </div>

        {/* Table */}
        <div className="bg-white border-3 border-black rounded-xl overflow-hidden shadow-[4px_4px_0_0_#000]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-yellow-300 border-b-3 border-black text-xs font-black uppercase">
                <th className="p-3 border-r-2 border-black">Greenhouse Gas</th>
                <th className="p-3 border-r-2 border-black">Formula</th>
                <th className="p-3 border-r-2 border-black">GWP (100-yr)</th>
                <th className="p-3">Category</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black text-sm font-bold">
              {filtered.map((item, idx) => (
                <tr key={idx} className="hover:bg-amber-50">
                  <td className="p-3 border-r-2 border-black">{item.gas}</td>
                  <td className="p-3 border-r-2 border-black font-mono bg-amber-100">{item.formula}</td>
                  <td className="p-3 border-r-2 border-black font-black text-emerald-700">{item.gwp100}</td>
                  <td className="p-3 text-xs text-gray-700">{item.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 font-black px-6 py-3 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#555] hover:bg-gray-800 transition-all uppercase tracking-wider text-sm"
          >
            Close Library
          </button>
        </div>

      </div>
    </div>
  );
};
