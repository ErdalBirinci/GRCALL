import React from 'react';
import { X, BookOpen, ShieldCheck, HelpCircle } from 'lucide-react';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-yellow-50 border-4 border-black max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-600 text-white font-black p-2 border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-red-700 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6 border-b-4 border-black pb-3">
          <div className="bg-black text-yellow-300 p-2 border-2 border-black">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase text-black">Quantitative Risk Glossary</h2>
            <p className="text-xs font-bold text-gray-700">FAIR, NIST SP 800-30 & Open FAIR Reference Guide</p>
          </div>
        </div>

        <div className="space-y-4 text-sm font-medium">
          <div className="bg-white border-2 border-black p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
            <h3 className="font-black text-base text-red-600 mb-1">1. FAIR Framework (Factor Analysis of Information Risk)</h3>
            <p className="text-gray-800">
              An international standard for quantitative information risk management. FAIR breaks risk down into measurable components: Loss Event Frequency (LEF) and Probable Loss Magnitude (PLM).
            </p>
          </div>

          <div className="bg-white border-2 border-black p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
            <h3 className="font-black text-base text-blue-600 mb-1">2. Annual Loss Expectancy (ALE)</h3>
            <p className="text-gray-800">
              The probabilistic financial loss expected per year from a given risk scenario. Calculated as: <br/>
              <code className="bg-yellow-200 px-2 py-0.5 border border-black font-bold">ALE = Loss Event Frequency (LEF) × Probable Loss Magnitude (PLM)</code>
            </p>
          </div>

          <div className="bg-white border-2 border-black p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
            <h3 className="font-black text-base text-emerald-600 mb-1">3. Loss Event Frequency (LEF) & Vulnerability</h3>
            <p className="text-gray-800">
              LEF is how often a threat agent attempts to attack (Threat Event Frequency - TEF) multiplied by the probability that the control fails (Vulnerability). <br/>
              <code className="bg-yellow-200 px-2 py-0.5 border border-black font-bold">LEF = TEF × Vulnerability (%)</code>
            </p>
          </div>

          <div className="bg-white border-2 border-black p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
            <h3 className="font-black text-base text-purple-600 mb-1">4. Probable Loss Magnitude (PLM)</h3>
            <p className="text-gray-800">
              The financial impact per loss event, divided into Primary Loss (direct asset damage, response costs) and Secondary Loss (regulatory fines, litigation, reputation/churn).
            </p>
          </div>

          <div className="bg-white border-2 border-black p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
            <h3 className="font-black text-base text-amber-700 mb-1">5. NIST SP 800-30 & ISACA Risk IT</h3>
            <p className="text-gray-800">
              Frameworks providing guidance on conducting risk assessments, translating technical vulnerabilities into business impacts, and aligning risk governance with enterprise value.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t-2 border-black flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 px-6 py-2 border-2 border-black font-black shadow-[3px_3px_0_0_rgba(255,255,0,1)] hover:bg-gray-800 cursor-pointer"
          >
            Got It, Back to Simulation!
          </button>
        </div>
      </div>
    </div>
  );
};
