import React from 'react';
import { X, Award, Shield, AlertTriangle } from 'lucide-react';
import { SIMULATION_DATA } from '../data/chapters';

interface AchievementsModalProps {
  onClose: () => void;
  achievements: string[];
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({ onClose, achievements }) => {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white border-8 border-black max-w-4xl w-full p-6 relative shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] my-8 flex flex-col max-h-[90vh]">
        <button 
          onClick={onClose}
          className="absolute -top-6 -right-6 bg-[#FF3E3E] border-4 border-black p-2 hover:bg-red-600 transition-transform hover:scale-110 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <X size={32} className="text-white" />
        </button>
        
        <div className="flex items-center gap-4 mb-8 border-b-8 border-black pb-4">
          <Award size={48} className="text-black" />
          <h2 className="text-4xl font-black uppercase tracking-tighter">Mission Achievements</h2>
        </div>

        <div className="bg-[#FFD600] border-4 border-black p-4 mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <p className="font-bold uppercase tracking-wider text-black text-center">
            Complete chapters without any errors to unlock these digital stickers!
          </p>
        </div>

        <div className="flex-1 overflow-y-auto pr-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SIMULATION_DATA.map((chapter) => {
              const isUnlocked = achievements.includes(chapter.id);
              
              return (
                <div 
                  key={chapter.id} 
                  className={`border-4 border-black p-4 flex items-start gap-4 transition-all ${
                    isUnlocked 
                      ? "bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-1 hover:rotate-0" 
                      : "bg-gray-200 opacity-70 grayscale"
                  }`}
                >
                  <div className={`w-16 h-16 flex-shrink-0 flex items-center justify-center border-4 border-black rounded-full ${isUnlocked ? 'bg-[#00D1FF] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'bg-gray-400'}`}>
                    {isUnlocked ? <Shield size={32} className="text-black" /> : <AlertTriangle size={32} className="text-gray-600" />}
                  </div>
                  <div>
                    <h3 className="font-black uppercase text-lg leading-tight mb-1">{chapter.title}</h3>
                    <p className={`text-sm font-bold ${isUnlocked ? 'text-[#FF3E3E]' : 'text-gray-500'}`}>
                      {isUnlocked ? 'FLAWLESS VICTORY!' : 'LOCKED'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
