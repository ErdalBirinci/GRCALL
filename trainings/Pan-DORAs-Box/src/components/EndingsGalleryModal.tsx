import React from 'react';
import { X, Lock, Unlock, Trophy } from 'lucide-react';
import { events } from '../events';
import { getUnlockedEndings } from '../metaState';

interface Props {
  onClose: () => void;
}

export function EndingsGalleryModal({ onClose }: Props) {
  const unlocked = new Set(getUnlockedEndings());
  
  // Find all events that are endings
  const allEndings = Object.values(events).filter(ev => ev.isEnding);
  const completionPercentage = Math.round((unlocked.size / Math.max(1, allEndings.length)) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-xl w-full max-w-4xl h-[80vh] flex flex-col shadow-2xl overflow-hidden">
        
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 shrink-0">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-amber-500" />
            <h2 className="text-xl font-heading font-extrabold text-gray-900 tracking-widest uppercase">Endings Gallery</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition-colors p-1">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 bg-white shrink-0 border-b border-gray-100 flex justify-between items-center">
          <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Completion</span>
          <div className="flex items-center gap-4 w-1/2">
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-amber-400 rounded-full transition-all duration-1000"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
            <span className="font-mono font-bold text-amber-600">{unlocked.size}/{allEndings.length}</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {allEndings.map((ending, idx) => {
              const isUnlocked = unlocked.has(ending.id);
              
              return (
                <div 
                  key={ending.id}
                  className={`p-6 rounded-xl border-2 transition-all ${isUnlocked ? 'bg-white border-amber-200 shadow-sm' : 'bg-gray-100 border-gray-200 opacity-70'}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`font-bold font-heading tracking-tight ${isUnlocked ? 'text-gray-900 text-lg' : 'text-gray-500'}`}>
                      {isUnlocked ? ending.title : `Ending ${idx + 1}`}
                    </h3>
                    {isUnlocked ? (
                      <Unlock className="w-5 h-5 text-amber-500" />
                    ) : (
                      <Lock className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  
                  {isUnlocked ? (
                    <p className="text-sm text-gray-600 leading-relaxed font-medium">
                      {ending.description}
                    </p>
                  ) : (
                    <div className="h-20 flex items-center justify-center border border-dashed border-gray-300 rounded-lg bg-gray-50 mt-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Undiscovered Timeline</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
