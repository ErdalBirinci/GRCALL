import React, { useEffect } from 'react';
import { BADGE_DEFINITIONS } from '../data/badges';
import { Award, Sparkles, X } from 'lucide-react';

interface Props {
  badgeId: string | null;
  onClose: () => void;
}

export const BadgeUnlockToast: React.FC<Props> = ({ badgeId, onClose }) => {
  useEffect(() => {
    if (badgeId) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [badgeId, onClose]);

  if (!badgeId) return null;

  const badge = BADGE_DEFINITIONS.find(b => b.id === badgeId);
  if (!badge) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full animate-bounce font-sans pointer-events-auto">
      <div className="bg-yellow-300 border-4 border-black rounded-2xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative flex items-start gap-3">
        <div className="bg-rose-500 text-white p-2.5 rounded-xl border-2 border-black shrink-0">
          <Award className="w-8 h-8" />
        </div>

        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-display font-extrabold text-xs text-black uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" /> NEW BADGE UNLOCKED!
            </span>
            <button
              onClick={onClose}
              className="p-1 hover:bg-black/10 rounded font-bold text-black"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h4 className="font-comic text-xl text-slate-900 leading-tight">
            {badge.title}
          </h4>

          <p className="text-xs text-slate-900 font-semibold leading-snug">
            {badge.description}
          </p>

          <div className="pt-1">
            <span className="bg-black text-yellow-300 font-mono text-[10px] px-2 py-0.5 rounded font-extrabold uppercase">
              {badge.comicTag}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
