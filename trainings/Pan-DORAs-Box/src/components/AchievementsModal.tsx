import React from 'react';
import { ACHIEVEMENTS } from '../achievements';
import { X, Award } from 'lucide-react';

interface Props {
  unlockedIds: string[];
  onClose: () => void;
}

export function AchievementsModal({ unlockedIds, onClose }: Props) {
  const unlockedCount = unlockedIds.length;
  const totalCount = ACHIEVEMENTS.length;
  const progress = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-xl w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl overflow-hidden">
        
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-orange-500" />
            <h2 className="text-xl font-heading font-extrabold text-gray-900 tracking-widest uppercase">Career Certificates</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 border-b border-gray-200 bg-white">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs uppercase text-gray-500 font-bold tracking-wider">Completion</span>
            <span className="text-[11px] font-bold text-teal-600">{unlockedCount} / {totalCount} ({progress}%)</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
            <div className="h-full bg-teal-500 transition-all duration-1000" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1 bg-white min-h-[300px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ACHIEVEMENTS.map(achievement => {
              const isUnlocked = unlockedIds.includes(achievement.id);
              return (
                <div 
                  key={achievement.id} 
                  className={`p-4 rounded-lg border shadow-sm flex gap-4 transition-all duration-300 ${
                    isUnlocked 
                      ? 'border-orange-200 bg-orange-50' 
                      : 'border-gray-200 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className={`text-3xl ${isUnlocked ? '' : 'grayscale opacity-30'}`}>
                    {achievement.icon}
                  </div>
                  <div>
                    <h3 className={`font-bold ${isUnlocked ? 'text-gray-900' : 'text-gray-500'}`}>
                      {isUnlocked ? achievement.name : '???'}
                    </h3>
                    <p className="text-[11px] font-medium text-gray-500 mt-1 leading-relaxed">
                      {isUnlocked ? achievement.description : 'Keep playing to unlock this certificate.'}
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
}
