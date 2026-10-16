import React, { useState, useEffect } from 'react';
import { Info, X } from 'lucide-react';

const DORA_FACTS = [
  "DORA stands for the Digital Operational Resilience Act, harmonizing rules across 27 EU member states.",
  "It applies to over 22,000 financial entities, including crypto-asset service providers.",
  "Critical third-party ICT providers like major cloud services will be directly overseen by European regulators.",
  "Fines for critical third-party providers can reach up to 1% of their average daily worldwide turnover.",
  "DORA shifts the focus from purely financial resilience to comprehensive operational and cyber resilience.",
  "Entities must perform Threat-Led Penetration Testing (TLPT) to simulate sophisticated cyber attacks.",
  "The regulation requires keeping a comprehensive register of all information assets and third-party dependencies.",
  "Major ICT-related incidents must be reported to competent authorities using a standardized template."
];

interface DidYouKnowPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DidYouKnowPopup: React.FC<DidYouKnowPopupProps> = ({ isOpen, onClose }) => {
  const [fact, setFact] = useState('');

  useEffect(() => {
    if (isOpen) {
      const randomFact = DORA_FACTS[Math.floor(Math.random() * DORA_FACTS.length)];
      setFact(randomFact);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-16 right-4 z-50 animate-in slide-in-from-right-8 fade-in duration-300 max-w-sm">
      <div className="bg-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative">
        <button 
          onClick={onClose}
          className="absolute -top-3 -right-3 bg-yellow-400 border-2 border-black w-6 h-6 flex items-center justify-center font-black hover:bg-red-400 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="flex gap-3 items-start">
          <div className="bg-blue-400 p-2 border-2 border-black">
            <Info className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-black uppercase italic tracking-wider text-sm mb-1">Did you know?</h4>
            <p className="font-bold text-sm text-gray-700 leading-tight">
              {fact}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
