import React from 'react';
import { Chapter } from '../types';
import { Printer } from 'lucide-react';

interface SummaryModalProps {
  completedSceneIds: string[];
  gameData: Chapter[];
  onClose: () => void;
}

export const SummaryModal: React.FC<SummaryModalProps> = ({ completedSceneIds, gameData, onClose }) => {
  return (
    <div className="print-dossier fixed inset-0 z-50 flex items-center justify-center p-4 bg-yellow-400/90 backdrop-blur-sm print:bg-white print:p-0 print:absolute print:inset-0 print:block">
      <div className="bg-white border-8 border-black w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative flex flex-col print:border-none print:shadow-none print:max-w-none print:h-auto print:max-h-none print:overflow-visible">
        <div className="sticky top-0 bg-white border-b-4 border-black p-4 flex justify-between items-center z-10 print:border-b-2 print:border-black print:mb-8 print:static">
          <h2 className="text-2xl font-black uppercase tracking-tighter italic print:text-4xl">DORA Mission Dossier</h2>
          <button 
            onClick={onClose}
            className="text-black hover:text-red-500 font-black text-3xl px-2 leading-none print:hidden"
          >
            &times;
          </button>
        </div>
        
        <div className="p-8 print:p-0">
          {completedSceneIds.length === 0 ? (
            <p className="text-lg font-bold uppercase text-center text-gray-500 print:hidden">No takeaways recorded yet. Proceed with the mission.</p>
          ) : (
            <div className="space-y-6 text-sm font-bold uppercase tracking-widest leading-relaxed print:text-base print:text-black">
              {gameData.map(chapter => {
                const completedScenesInChapter = chapter.scenes.filter(s => completedSceneIds.includes(s.id) && s.takeaway);
                if (completedScenesInChapter.length === 0) return null;
                return (
                  <div key={chapter.id} className="mb-6 print:mb-8 print:break-inside-avoid">
                    <h3 className="text-xl font-black bg-black text-white px-3 py-1 mb-4 inline-block print:text-2xl print:border-2 print:border-black print:bg-white print:text-black">{chapter.title}</h3>
                    <ul className="space-y-4">
                      {completedScenesInChapter.map(scene => (
                        <li key={scene.id} className="flex gap-4 border-l-4 border-yellow-400 pl-4 py-1 print:border-l-4 print:border-black">
                          <span className="text-xl flex-shrink-0 print:hidden">💡</span>
                          <span>{scene.takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
          
          <div className="mt-12 text-center border-t-4 border-black pt-8 flex gap-4 justify-center print:hidden">
            <button 
              onClick={() => window.print()}
              className="bg-white hover:bg-gray-100 text-black font-black uppercase tracking-widest border-4 border-black px-8 py-4 text-xl flex items-center gap-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
            >
              <Printer className="w-6 h-6" />
              PRINT DOSSIER
            </button>
            <button 
              onClick={onClose}
              className="bg-black hover:bg-gray-800 text-white font-black uppercase tracking-widest border-4 border-black px-12 py-4 text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.4)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
            >
              RESUME MISSION
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
