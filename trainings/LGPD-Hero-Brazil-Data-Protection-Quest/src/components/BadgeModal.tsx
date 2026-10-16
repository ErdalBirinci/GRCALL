import React from 'react';
import { X, Trophy, Shield, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { UserProfile } from '../types';
import { soundFX } from '../utils/sound';

interface BadgeModalProps {
  user: UserProfile;
  onClose: () => void;
}

export const BadgeModal: React.FC<BadgeModalProps> = ({ user, onClose }) => {
  const allBadges = [
    { id: 'recruit', name: 'LGPD Recruit', desc: 'Started your compliance journey', icon: '🛡️', unlocked: true },
    { id: 'ep1', name: 'Territorial Master', desc: 'Mastered LGPD Extraterritoriality & Scope', icon: '🇧🇷', unlocked: user.completedEpisodes.includes(1) },
    { id: 'ep2', name: 'Legal Basis Guru', desc: 'Conquered the 10 Bases and Principles', icon: '⚖️', unlocked: user.completedEpisodes.includes(2) },
    { id: 'ep3', name: 'Data Rights Defender', desc: 'Mastered Titular Rights & DPO duties', icon: '👤', unlocked: user.completedEpisodes.includes(3) },
    { id: 'ep4', name: 'Crisis Commander', desc: 'Survived Friday Night Ransomware Incident', icon: '🔥', unlocked: user.completedEpisodes.includes(4) },
    { id: 'ep5', name: 'Global Privacy Ace', desc: 'Mastered International Transfers & ANPD', icon: '🌐', unlocked: user.completedEpisodes.includes(5) },
    { id: 'exam', name: 'Certified DPO Master', desc: 'Passed the 20-question Master Exam with 80%+', icon: '🏆', unlocked: !!user.examScore && user.examScore >= 80 },
  ];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl w-full max-w-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="bg-yellow-400 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <Trophy className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black text-black font-mono uppercase">Hero Badge Cabinet</h2>
              <p className="text-xs font-bold text-gray-800">Your collected compliance achievements & trophies</p>
            </div>
          </div>
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="w-10 h-10 bg-white hover:bg-rose-200 border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="bg-white border-3 border-black rounded-xl p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-gray-500 uppercase">Current DPO Rank</div>
              <div className="text-xl font-black text-black">{user.title} ({user.name})</div>
            </div>
            <div className="bg-yellow-300 border-2 border-black px-4 py-2 rounded-lg font-black text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              {user.xp} XP Earned
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {allBadges.map((badge, idx) => (
              <div
                key={idx}
                className={`border-3 border-black rounded-xl p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-start gap-4 transition-all ${
                  badge.unlocked ? 'bg-yellow-100/70' : 'bg-gray-100 opacity-60 grayscale'
                }`}
              >
                <div className="text-4xl w-14 h-14 bg-white border-2 border-black rounded-xl flex items-center justify-center shrink-0 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                  {badge.icon}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="font-mono font-black text-black text-sm">{badge.name}</span>
                    {badge.unlocked ? (
                      <span className="text-xs bg-emerald-500 text-white font-bold px-1.5 py-0.2 rounded">Unlocked</span>
                    ) : (
                      <span className="text-xs bg-gray-400 text-white font-bold px-1.5 py-0.2 rounded">Locked</span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-gray-700">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t-3 border-black flex justify-end">
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-black px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] uppercase text-sm"
          >
            Close Cabinet
          </button>
        </div>

      </div>
    </div>
  );
};
