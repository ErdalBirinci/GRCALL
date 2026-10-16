import React from 'react';
import { UserProgress } from '../types';
import { CHAPTERS_DATA } from '../data/chaptersData';
import { Award, X, CheckCircle2 } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
}

export const BadgeModal: React.FC<Props> = ({ isOpen, onClose, progress }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-3xl w-full p-6 md:p-8 shadow-pop-xl relative bg-dots space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b-3 border-black pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-purple-400 text-black p-3 rounded-2xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-black uppercase">Superhero Badges Gallery</h2>
              <p className="text-xs font-bold text-gray-700">
                Unlocked {progress.unlockedBadges.length} of {CHAPTERS_DATA.length} ISO 20000-1 Mastery Badges!
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="bg-red-400 hover:bg-red-500 text-black border-2 border-black p-2 rounded-xl shadow-pop-sm transition-transform active:translate-y-0.5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto pr-1">
          {CHAPTERS_DATA.map((ch) => {
            const isUnlocked = progress.unlockedBadges.includes(ch.badgeReward.id);

            return (
              <div
                key={ch.badgeReward.id}
                className={`p-4 rounded-2xl border-3 transition-all flex flex-col items-center text-center space-y-2 shadow-pop-sm ${
                  isUnlocked ? 'bg-yellow-100 border-black' : 'bg-gray-100 border-gray-400 opacity-60'
                }`}
              >
                <div className="text-4xl my-1">{ch.badgeReward.icon}</div>
                <h4 className="font-black text-sm text-black line-clamp-1">{ch.badgeReward.title}</h4>
                <p className="text-[11px] font-bold text-gray-700 leading-tight">{ch.badgeReward.description}</p>
                <span
                  className={`mt-2 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-black ${
                    isUnlocked ? 'bg-emerald-400 text-black' : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {isUnlocked ? '✅ UNLOCKED' : '🔒 CHAPTER LOCK'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
