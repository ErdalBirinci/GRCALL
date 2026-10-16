import React from 'react';
import { Badge } from '../types';
import { X, Award, ShieldCheck, Lock } from 'lucide-react';

interface BadgesModalProps {
  isOpen: boolean;
  onClose: () => void;
  badges: Badge[];
}

export const BadgesModal: React.FC<BadgesModalProps> = ({ isOpen, onClose, badges }) => {
  if (!isOpen) return null;

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-amber-300 w-full max-w-3xl max-h-[90vh] rounded-3xl border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b-4 border-black flex items-center justify-between bg-yellow-400">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-black" />
            <h3 className="font-black text-xl text-black uppercase">
              COMIC BADGES & ACCOMPLISHMENTS ({unlockedCount}/{badges.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-black text-yellow-300 rounded-xl border-2 border-black hover:bg-rose-500 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-2xl border-3 border-black flex items-start gap-3 transition-all ${
                b.unlocked
                  ? 'bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-slate-200/70 opacity-60'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center font-black text-xl shrink-0 ${
                  b.unlocked ? 'bg-amber-300 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-gray-300 text-gray-600'
                }`}
              >
                {b.unlocked ? '🎖️' : <Lock className="w-5 h-5 text-gray-500" />}
              </div>

              <div className="space-y-1">
                <h4 className="font-black text-sm text-black uppercase flex items-center gap-1.5">
                  {b.title}
                  {b.unlocked && <span className="text-xs text-emerald-600 font-bold">✓ UNLOCKED</span>}
                </h4>
                <p className="text-xs text-gray-700 font-medium leading-snug">
                  {b.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
