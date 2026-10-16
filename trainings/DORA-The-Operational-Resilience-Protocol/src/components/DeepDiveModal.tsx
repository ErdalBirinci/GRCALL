import React from 'react';
import { DeepDive } from '../types';

interface DeepDiveModalProps {
  deepDive: DeepDive;
  onClose: () => void;
}

export const DeepDiveModal: React.FC<DeepDiveModalProps> = ({ deepDive, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-yellow-400/90 backdrop-blur-sm">
      <div className="bg-white border-8 border-black w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative flex flex-col">
        <div className="sticky top-0 bg-white border-b-4 border-black p-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-black uppercase tracking-tighter italic">Classified Dossier</h2>
          <button 
            onClick={onClose}
            className="text-black hover:text-red-500 font-black text-3xl px-2 leading-none"
          >
            &times;
          </button>
        </div>
        
        <div className="p-8">
          <h3 className="text-4xl font-black mb-8 uppercase tracking-tighter italic border-b-8 border-black pb-4">{deepDive.title}</h3>
          
          <div className="space-y-6 text-sm font-bold uppercase tracking-widest leading-relaxed">
            {deepDive.content.map((paragraph, index) => (
              <p key={index} className="flex gap-4">
                 <span className="bg-black text-white px-2 py-0.5 h-max flex-shrink-0">{(index + 1).toString().padStart(2, '0')}</span>
                 <span>{paragraph}</span>
              </p>
            ))}
          </div>
          
          <div className="mt-12 text-center border-t-4 border-black pt-8">
            <button 
              onClick={onClose}
              className="bg-black hover:bg-gray-800 text-white font-black uppercase tracking-widest border-4 border-black px-12 py-4 text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.4)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
            >
              ACKNOWLEDGE & CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
