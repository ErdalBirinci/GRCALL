import React from 'react';
import { INITIAL_BADGES } from '../data/badges';
import { soundEffects } from '../utils/soundEffects';
import { X, Award, ShieldCheck, Lock } from 'lucide-react';

interface BadgesModalProps {
  unlockedBadgeIds: string[];
  onClose: () => void;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({ unlockedBadgeIds, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white border-6 border-black rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={() => {
            soundEffects.playPop();
            onClose();
          }}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 border-2 border-black p-2 rounded-full text-black"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 border-b-3 border-black pb-4 mb-6">
          <div className="bg-pink-400 text-black p-2.5 rounded-xl border-2 border-black text-2xl font-black">
            🏆
          </div>
          <div>
            <h2 className="text-2xl font-black text-black">
              PIPEDA Privacy Superpower Badges
            </h2>
            <p className="text-xs font-bold text-gray-700">
              Unlocked: {unlockedBadgeIds.length} / {INITIAL_BADGES.length} Badges
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {INITIAL_BADGES.map(badge => {
            const isUnlocked = unlockedBadgeIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border-3 border-black flex items-start gap-3 transition-all ${
                  isUnlocked 
                    ? 'bg-amber-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' 
                    : 'bg-gray-100 opacity-60 grayscale'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center text-2xl shrink-0 ${
                  isUnlocked ? 'bg-yellow-300' : 'bg-gray-200'
                }`}>
                  {isUnlocked ? badge.icon : <Lock className="w-5 h-5 text-gray-500" />}
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-sm text-black">{badge.title}</h4>
                    {isUnlocked && (
                      <span className="text-[10px] bg-emerald-300 text-black px-1.5 py-0.5 rounded border border-black font-black uppercase">
                        UNLOCKED
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-gray-700 leading-snug">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
