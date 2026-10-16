import React from 'react';
import { Award, X, Lock, CheckCircle2, Search, ShieldCheck, Trash2, Siren, ClipboardCheck, Zap, Timer, BookOpen, Clock, GraduationCap } from 'lucide-react';
import { INITIAL_BADGES } from '../data/badgesData';
import { soundManager } from '../utils/audioUtils';

interface BadgesModalProps {
  unlockedBadgeIds: string[];
  onClose: () => void;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({ unlockedBadgeIds, onClose }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search': return <Search className="w-6 h-6 text-purple-700" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-emerald-700" />;
      case 'Trash2': return <Trash2 className="w-6 h-6 text-red-700" />;
      case 'Lock': return <Lock className="w-6 h-6 text-blue-700" />;
      case 'Siren': return <Siren className="w-6 h-6 text-orange-700" />;
      case 'ClipboardCheck': return <ClipboardCheck className="w-6 h-6 text-cyan-700" />;
      case 'Award': return <Award className="w-6 h-6 text-yellow-700" />;
      case 'Zap': return <Zap className="w-6 h-6 text-yellow-600" />;
      case 'Timer': return <Timer className="w-6 h-6 text-purple-600" />;
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-indigo-700" />;
      case 'Clock': return <Clock className="w-6 h-6 text-green-700" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-yellow-500" />;
      default: return <Award className="w-6 h-6 text-yellow-700" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border-4 border-black rounded-3xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-[8px_8px_0px_0px_#00E5FF] overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-cyan-400 text-black p-5 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black p-2 rounded-lg border-2 border-black text-yellow-300">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-wide">PRIVACY CHAMPION BADGES</h2>
              <p className="text-xs font-bold text-gray-900">
                Unlocked {unlockedBadgeIds.length} of {INITIAL_BADGES.length} ISO 29151 Badges
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-white hover:bg-gray-100 p-2 rounded-full border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Grid of Badges */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
          {INITIAL_BADGES.map((badge) => {
            const isUnlocked = unlockedBadgeIds.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`border-3 border-black rounded-2xl p-4 flex items-start gap-4 transition-all ${
                  isUnlocked
                    ? 'bg-amber-50 shadow-[4px_4px_0px_0px_#000]'
                    : 'bg-gray-100 opacity-60 grayscale'
                }`}
              >
                {/* Badge Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl border-2 border-black flex items-center justify-center flex-shrink-0 ${
                    isUnlocked ? 'bg-yellow-300' : 'bg-gray-200'
                  }`}
                >
                  {getIcon(badge.iconName)}
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-black">{badge.title}</h3>
                    {isUnlocked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Lock className="w-4 h-4 text-gray-500" />
                    )}
                  </div>
                  <p className="text-xs font-bold text-gray-700 leading-snug">{badge.description}</p>
                  {badge.chapterId && (
                    <p className="text-[10px] font-black uppercase text-purple-900">
                      Chapter {badge.chapterId} Mastery
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
