import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Award, CheckCircle, Sparkles, X } from 'lucide-react';
import { BadgeDefinition } from '../types';
import { playComicSound } from '../utils/audio';

interface BadgeUnlockModalProps {
  badges: BadgeDefinition[];
  audioEnabled: boolean;
  onClose: () => void;
  onViewCollection?: () => void;
}

export const BadgeUnlockModal: React.FC<BadgeUnlockModalProps> = ({
  badges,
  audioEnabled,
  onClose,
  onViewCollection,
}) => {
  useEffect(() => {
    if (badges.length > 0) {
      playComicSound('badge', audioEnabled);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.5 },
      });
    }
  }, [badges, audioEnabled]);

  if (!badges || badges.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-xs">
      <div className="bg-yellow-400 border-8 border-black rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-[12px_12px_0_0_rgba(0,0,0,1)] relative animate-bounce-short space-y-5 text-center">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black text-yellow-300 rounded-xl border-2 border-black font-black text-xs hover:bg-zinc-800 shadow-[2px_2px_0_0_rgba(255,255,255,1)]"
        >
          <X size={18} />
        </button>

        {/* Header Badge Title */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-black text-yellow-300 rounded-lg font-mono font-black text-xs uppercase border-2 border-black shadow-[3px_3px_0_0_rgba(255,255,255,1)]">
          <Sparkles size={16} className="animate-spin" />
          <span>NEW TITLE BADGE UNLOCKED!</span>
        </div>

        {/* Unlocked Badges List */}
        <div className="space-y-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className="bg-white p-5 rounded-2xl border-4 border-black shadow-[5px_5px_0_0_rgba(0,0,0,1)] space-y-3"
            >
              <div className="w-20 h-20 mx-auto bg-amber-100 rounded-2xl border-3 border-black flex items-center justify-center text-4xl shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                {b.icon}
              </div>

              <div>
                <span className="text-[10px] font-mono font-black uppercase bg-black text-white px-2 py-0.5 rounded">
                  {b.moduleName}
                </span>
                <h3 className="text-2xl font-black text-black uppercase mt-1 tracking-tight">
                  {b.title}
                </h3>
              </div>

              <p className="text-xs font-bold text-zinc-800 leading-relaxed px-2">
                "{b.description}"
              </p>

              <div className="bg-amber-50 p-2.5 rounded-xl border-2 border-black text-left flex items-center gap-2 text-xs font-mono font-bold text-emerald-800">
                <CheckCircle size={16} className="text-emerald-600 shrink-0" />
                <span>Earned: {b.thresholdDescription}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 bg-black text-yellow-300 font-black text-sm uppercase rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(255,255,255,1)] hover:bg-zinc-900 transition-transform active:translate-y-0.5"
          >
            Claim & Continue
          </button>

          {onViewCollection && (
            <button
              onClick={() => {
                onClose();
                onViewCollection();
              }}
              className="w-full sm:w-auto px-6 py-3 bg-white text-black font-black text-sm uppercase rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-yellow-100 flex items-center justify-center gap-2"
            >
              <Award size={18} />
              <span>View Trophy Case</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
