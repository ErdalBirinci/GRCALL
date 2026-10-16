import React, { useState } from 'react';
import { X, FileText, Printer, CheckCircle2, Building2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ReportGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReportGeneratorModal: React.FC<ReportGeneratorModalProps> = ({ isOpen, onClose }) => {
  const [companyName, setCompanyName] = useState('EcoCorp Global Inc.');
  const [reportingYear, setReportingYear] = useState('2025');
  const [boundaryApproach, setBoundaryApproach] = useState('Operational Control');
  const [scope1, setScope1] = useState('775');
  const [scope2, setScope2] = useState('1460');
  const [scope3, setScope3] = useState('3580');
  const [generated, setGenerated] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = () => {
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    setGenerated(true);
  };

  const totalEmissions = Number(scope1) + Number(scope2) + Number(scope3);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-3xl w-full p-6 shadow-[8px_8px_0_0_#000] relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-3 border-black mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-400 border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000]">
              <FileText className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-black">ISO 14064-1 GHG Report Generator</h2>
              <p className="text-xs font-bold text-gray-700">Clause 9 Compliant Greenhouse Gas Assertion Document</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-rose-300 hover:bg-rose-400 border-2 border-black rounded-lg flex items-center justify-center font-black shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {!generated ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
                <label className="block text-xs font-black uppercase text-gray-700 mb-1">Organization Name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={e => setCompanyName(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-lg font-bold bg-amber-50"
                />
              </div>
              <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
                <label className="block text-xs font-black uppercase text-gray-700 mb-1">Reporting Period (Year)</label>
                <input
                  type="text"
                  value={reportingYear}
                  onChange={e => setReportingYear(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-lg font-bold bg-amber-50"
                />
              </div>
            </div>

            <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
              <label className="block text-xs font-black uppercase text-gray-700 mb-1">Organizational Boundary Approach</label>
              <select
                value={boundaryApproach}
                onChange={e => setBoundaryApproach(e.target.value)}
                className="w-full p-2.5 border-2 border-black rounded-lg font-bold bg-amber-50"
              >
                <option value="Operational Control">Operational Control</option>
                <option value="Financial Control">Financial Control</option>
                <option value="Equity Share">Equity Share</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
                <label className="block text-xs font-black uppercase text-gray-700 mb-1">Scope 1 (tCO2e)</label>
                <input
                  type="number"
                  value={scope1}
                  onChange={e => setScope1(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-lg font-bold bg-amber-50"
                />
              </div>
              <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
                <label className="block text-xs font-black uppercase text-gray-700 mb-1">Scope 2 (tCO2e)</label>
                <input
                  type="number"
                  value={scope2}
                  onChange={e => setScope2(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-lg font-bold bg-amber-50"
                />
              </div>
              <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
                <label className="block text-xs font-black uppercase text-gray-700 mb-1">Scope 3 (tCO2e)</label>
                <input
                  type="number"
                  value={scope3}
                  onChange={e => setScope3(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-lg font-bold bg-amber-50"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={handleGenerate}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-black px-6 py-3 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] uppercase tracking-wider flex items-center gap-2"
              >
                Generate Official GHG Report <FileText className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0_0_#000] font-sans space-y-4">
              <div className="border-b-3 border-black pb-4 flex justify-between items-start">
                <div>
                  <span className="bg-black text-yellow-300 text-xs font-black px-2 py-0.5 uppercase">ISO 14064-1:2018</span>
                  <h3 className="text-2xl font-black uppercase mt-1">Greenhouse Gas Emissions Report</h3>
                  <p className="text-sm font-bold text-gray-700">{companyName} — Reporting Year {reportingYear}</p>
                </div>
                <div className="text-right">
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-3 py-1 border-2 border-black rounded">
                    VERIFIED READY
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm font-semibold bg-amber-50 p-4 border-2 border-black rounded-xl">
                <div><strong>Boundary Consolidation:</strong> {boundaryApproach}</div>
                <div><strong>GWP Source:</strong> IPCC AR6 (100-yr horizon)</div>
                <div><strong>Quantification Standard:</strong> ISO 14064-1 Clause 5-8</div>
                <div><strong>Report Date:</strong> {new Date().toLocaleDateString()}</div>
              </div>

              <div className="space-y-2">
                <h4 className="font-black uppercase text-sm">Emissions Breakdown Summary</h4>
                <div className="space-y-2 font-bold text-sm">
                  <div className="flex justify-between p-3 bg-gray-50 border-2 border-black rounded-lg">
                    <span>Scope 1 (Direct GHG Emissions):</span>
                    <span>{scope1} tCO2e</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 border-2 border-black rounded-lg">
                    <span>Scope 2 (Energy Indirect GHG Emissions):</span>
                    <span>{scope2} tCO2e</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 border-2 border-black rounded-lg">
                    <span>Scope 3 (Other Indirect GHG Emissions):</span>
                    <span>{scope3} tCO2e</span>
                  </div>
                  <div className="flex justify-between p-4 bg-yellow-300 border-3 border-black rounded-xl text-lg font-black">
                    <span>Total Carbon Inventory:</span>
                    <span>{totalEmissions} tCO2e</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-amber-100 border-2 border-black rounded-xl text-xs font-bold text-amber-900">
                📜 <strong>Management Assertion:</strong> This GHG inventory has been prepared in accordance with ISO 14064-1 requirements and is ready for independent third-party verification under ISO 14064-3.
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setGenerated(false)}
                className="bg-gray-200 hover:bg-gray-300 text-black font-black px-5 py-2.5 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#555] uppercase text-xs"
              >
                ← Edit Parameters
              </button>
              <button
                onClick={() => window.print()}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-black px-6 py-2.5 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] uppercase text-sm flex items-center gap-2"
              >
                Print / Export Report <Printer className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
