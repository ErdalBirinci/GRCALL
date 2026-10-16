import React from 'react';
import { X, Scale } from 'lucide-react';

interface RegulatoryComparatorModalProps {
  onClose: () => void;
}

export const RegulatoryComparatorModal: React.FC<RegulatoryComparatorModalProps> = ({ onClose }) => {
  const comparison = [
    {
      feature: 'Nature of Standard',
      osha: 'Legal statutory regulation (Government mandated in the USA)',
      iso45001: 'International voluntary management system standard (Global best practice)'
    },
    {
      feature: 'Core Framework',
      osha: 'Compliance with specific safety rules and statutory limits',
      iso45001: 'PDCA (Plan-Do-Check-Act) cycle & risk-based thinking'
    },
    {
      feature: 'Worker Participation',
      osha: 'Mandates basic reporting rights and OSHA Form 300 logs',
      iso45001: 'Deep consultation and active participation of non-managerial workers at all levels'
    },
    {
      feature: 'Continuous Improvement',
      osha: 'Focused on avoiding fines and meeting minimum legal thresholds',
      iso45001: 'Mandatory continual improvement (Clause 10) to exceed baseline compliance'
    },
    {
      feature: 'Management Leadership',
      osha: 'Focuses primarily on plant managers and safety officers',
      iso45001: 'Places ultimate personal accountability directly on Top Management (Clause 5)'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] max-w-4xl w-full p-6 md:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-500 text-white font-black w-10 h-10 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center hover:bg-red-600"
        >
          <X className="w-6 h-6 stroke-[3]" />
        </button>

        <div className="flex items-center gap-3 mb-6 border-b-2 border-black pb-4">
          <div className="w-12 h-12 bg-amber-400 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-2xl">
            ⚖️
          </div>
          <div>
            <h3 className="text-2xl font-black text-black">OSHA vs. ISO 45001 Comparator</h3>
            <p className="text-xs font-bold text-gray-600">Regulatory Compliance vs. Management System Framework</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-3 border-black text-left">
            <thead>
              <tr className="bg-amber-300 border-b-3 border-black text-black font-black text-sm uppercase">
                <th className="p-3 border-r-2 border-black">Comparison Dimension</th>
                <th className="p-3 border-r-2 border-black">OSHA (Statutory Regulation)</th>
                <th className="p-3">ISO 45001 (Management System)</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black text-xs md:text-sm font-bold">
              {comparison.map((item, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="p-3 border-r-2 border-black font-black text-amber-900">{item.feature}</td>
                  <td className="p-3 border-r-2 border-black text-gray-800">{item.osha}</td>
                  <td className="p-3 text-gray-800">{item.iso45001}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 text-right">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-black text-amber-400 font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:bg-gray-800"
          >
            Close Comparator
          </button>
        </div>
      </div>
    </div>
  );
};
