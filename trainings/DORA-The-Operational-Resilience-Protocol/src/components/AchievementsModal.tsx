import React from 'react';
import { achievements } from '../data';

interface AchievementsModalProps {
  unlockedIds: string[];
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({ unlockedIds, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-yellow-400/90 backdrop-blur-sm">
      <div className="bg-white border-8 border-black w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative flex flex-col">
        <div className="sticky top-0 bg-white border-b-4 border-black p-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-black uppercase tracking-tighter italic">Mission Badges</h2>
          <button 
            onClick={onClose}
            className="text-black hover:text-red-500 font-black text-3xl px-2 leading-none"
          >
            &times;
          </button>
        </div>
        
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement) => {
              const isUnlocked = unlockedIds.includes(achievement.id);
              return (
                <div 
                  key={achievement.id}
                  className={`border-4 border-black p-4 flex items-center gap-4 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
                    ${isUnlocked ? 'bg-white' : 'bg-gray-200 grayscale opacity-70'}
                  `}
                >
                  <div className={`w-16 h-16 border-4 border-black flex-shrink-0 flex items-center justify-center text-4xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
                    ${isUnlocked ? 'bg-yellow-400' : 'bg-gray-400'}
                  `}>
                    {isUnlocked ? achievement.icon : '🔒'}
                  </div>
                  <div>
                    <h3 className="text-lg font-black uppercase tracking-tighter italic mb-1">{achievement.title}</h3>
                    <p className="text-xs font-bold uppercase">{achievement.description}</p>
                    {isUnlocked && (
                      <span className="inline-block mt-2 text-[10px] bg-black text-white px-2 py-0.5 font-black uppercase">
                        UNLOCKED
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-12 text-center border-t-4 border-black pt-8">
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
