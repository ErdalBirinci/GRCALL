import React from 'react';
import { Award, X, Shield, FileText, Heart, AlertTriangle, Building, Gavel, Check } from 'lucide-react';
import { CHAPTERS } from '../data/chaptersData';
import { comicAudio } from '../utils/audio';

interface BadgesModalProps {
  isOpen: boolean;
  unlockedBadges: string[];
  onClose: () => void;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({ isOpen, unlockedBadges, onClose }) => {
  if (!isOpen) return null;

  const iconMap: Record<string, React.ReactNode> = {
    Shield: <Shield className="w-8 h-8" />,
    FileText: <FileText className="w-8 h-8" />,
    Heart: <Heart className="w-8 h-8" />,
    AlertTriangle: <AlertTriangle className="w-8 h-8" />,
    Building: <Building className="w-8 h-8" />,
    Gavel: <Gavel className="w-8 h-8" />
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-purple-100 border-4 border-black w-full max-w-2xl rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col overflow-hidden max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-purple-500 border-b-4 border-black p-4 flex items-center justify-between text-white shadow-[0_4px_0_0_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-yellow-400 text-black font-black flex items-center justify-center border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <Award className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="font-black text-lg md:text-xl text-white uppercase tracking-tight">
                Statutory Badges
              </h2>
              <p className="text-xs font-bold text-purple-100 uppercase">
                Unlocked {unlockedBadges.length} of 6 Achievements
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              comicAudio.playPop();
              onClose();
            }}
            className="w-10 h-10 bg-white hover:bg-yellow-200 text-black border-2 border-black rounded-lg font-black flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1 bg-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CHAPTERS.map((ch) => {
              const badge = ch.badgeToUnlock;
              const isUnlocked = unlockedBadges.includes(badge.id);

              return (
                <div
                  key={badge.id}
                  className={`p-4 rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-start gap-3 relative overflow-hidden transition-all ${
                    isUnlocked
                      ? 'bg-yellow-200 border-black'
                      : 'bg-slate-100 border-slate-400 opacity-60 grayscale'
                  }`}
                >
                  {/* Badge Icon Box */}
                  <div
                    className={`w-14 h-14 rounded-xl border-2 border-black flex items-center justify-center flex-shrink-0 shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${
                      isUnlocked ? 'bg-amber-400 text-black' : 'bg-slate-300 text-slate-600'
                    }`}
                  >
                    {iconMap[badge.icon] || <Award className="w-8 h-8" />}
                  </div>

                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-sm text-black uppercase">{badge.name}</h4>
                      {isUnlocked && (
                        <span className="bg-emerald-400 border border-black text-black text-[10px] font-black px-1.5 py-0.5 rounded flex items-center gap-0.5 shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
                          <Check className="w-3 h-3" /> UNLOCKED
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-slate-800 leading-snug">
                      {badge.description}
                    </p>
                    <div className="text-[10px] font-extrabold uppercase text-purple-900 mt-1">
                      Episode {ch.id}: {ch.title}
                    </div>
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
