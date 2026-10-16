import React from 'react';
import { X, Award, CheckCircle2, Lock } from 'lucide-react';
import { MODULES_DATA } from '../data/modulesData';

interface TrophyRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  completedModules: number[];
}

export const TrophyRoomModal: React.FC<TrophyRoomModalProps> = ({ isOpen, onClose, completedModules }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-2xl w-full shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="bg-yellow-300 border-b-4 border-black px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-300 p-2 rounded-lg">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-wider font-mono">
                Hall of Compliance & Badges
              </h2>
              <p className="text-xs font-bold text-slate-800">
                Unlocked Credentials ({completedModules.length}/5 Completed)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-white hover:bg-red-200 border-2 border-black p-2 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          {MODULES_DATA.map((module) => {
            const isUnlocked = completedModules.includes(module.id);
            return (
              <div
                key={module.id}
                className={`border-3 border-black rounded-xl p-4 flex items-center justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                  isUnlocked ? 'bg-emerald-100' : 'bg-slate-100 opacity-70'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                      isUnlocked ? 'bg-yellow-300' : 'bg-slate-300'
                    }`}
                  >
                    {isUnlocked ? <Award className="w-6 h-6 text-black" /> : <Lock className="w-5 h-5 text-slate-600" />}
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-black uppercase text-slate-600 block">
                      Module 0{module.id} Badge
                    </span>
                    <h3 className="font-black text-base text-black font-mono">
                      {module.badgeName}
                    </h3>
                    <p className="text-xs font-bold text-slate-700">
                      {module.subtitle}
                    </p>
                  </div>
                </div>
                <div>
                  {isUnlocked ? (
                    <span className="bg-emerald-300 border-2 border-black px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <CheckCircle2 className="w-4 h-4" /> Unlocked
                    </span>
                  ) : (
                    <span className="bg-slate-200 border-2 border-black px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider text-slate-600">
                      Locked
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="bg-slate-100 border-t-3 border-black px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 hover:bg-yellow-400 hover:text-black border-3 border-black px-6 py-2.5 rounded-xl font-black uppercase text-xs shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] transition-all"
          >
            Close Trophy Room
          </button>
        </div>
      </div>
    </div>
  );
};
