import React from 'react';
import { X, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface AchievementsModalProps {
  isOpen: boolean;
  onClose: () => void;
  badges: string[];
  xp: number;
  completedChaptersCount: number;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  isOpen,
  onClose,
  badges,
  xp,
  completedChaptersCount
}) => {
  if (!isOpen) return null;

  const allBadges = [
    { id: 'csms_expert', title: 'CSMS Guardian', desc: 'Completed Chapter 1 on Cybersecurity Management System' },
    { id: 'tara_master', title: 'TARA Specialist', desc: 'Completed Chapter 2 on Threat Analysis and Risk Assessment' },
    { id: 'architect', title: 'Concept Architect', desc: 'Completed Chapter 3 on Cybersecurity Goals and Concept' },
    { id: 'coder', title: 'Secure Coder', desc: 'Completed Chapter 4 on Product Development and Implementation' },
    { id: 'tester', title: 'Assurance Auditor', desc: 'Completed Chapter 5 on Verification and CSAL levels' },
    { id: 'lifelong', title: 'Lifelong Defender', desc: 'Completed Chapter 6 on Operations, Incidents, and Decommissioning' },
    { id: 'master', title: 'ISO 21434 Master', desc: 'Passed the Final Master Certification Exam with 70%+' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-slate-900 rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-[10px_10px_0_0_#38bdf8] relative my-8 max-h-[85vh] flex flex-col">
        {/* Close */}
        <button
          onClick={() => { soundFX.playClick(); onClose(); }}
          className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-rose-100 border-2 border-slate-900 rounded-xl font-black text-slate-700 hover:text-rose-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-sky-300 border-3 border-slate-900 rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#0f172a]">
            <Trophy className="w-6 h-6 text-slate-900" />
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-wider bg-slate-900 text-yellow-300 px-2 py-0.5 rounded-md">
              Achievements
            </span>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Badges & XP Progress</h3>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-yellow-300 border-3 border-slate-900 rounded-2xl p-4 shadow-[3px_3px_0_0_#0f172a]">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase">
              <Sparkles className="w-4 h-4 text-amber-800" /> Total XP Earned
            </div>
            <div className="text-3xl font-black text-slate-900 mt-1">{xp} XP</div>
          </div>
          <div className="bg-sky-200 border-3 border-slate-900 rounded-2xl p-4 shadow-[3px_3px_0_0_#0f172a]">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase">
              <Trophy className="w-4 h-4 text-sky-800" /> Chapters Done
            </div>
            <div className="text-3xl font-black text-slate-900 mt-1">{completedChaptersCount}/6</div>
          </div>
        </div>

        {/* Badges List */}
        <h4 className="font-black text-slate-900 mb-4 text-lg">Unlocked Badges</h4>
        <div className="space-y-3 overflow-y-auto flex-1 pr-2">
          {allBadges.map((b) => {
            const isUnlocked = badges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border-3 border-slate-900 flex items-center gap-4 shadow-[3px_3px_0_0_#0f172a] ${
                  isUnlocked ? 'bg-emerald-50' : 'bg-slate-100 opacity-60'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl border-2 border-slate-900 flex items-center justify-center shrink-0 ${isUnlocked ? 'bg-yellow-300 text-slate-900' : 'bg-slate-300 text-slate-500'}`}>
                  <Trophy className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h5 className="font-black text-slate-900 text-base">{b.title}</h5>
                    {isUnlocked && (
                      <span className="flex items-center gap-1 text-xs font-black bg-emerald-200 text-emerald-950 px-2 py-0.5 rounded-full border border-slate-900">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Unlocked
                      </span>
                    )}
                  </div>
                  <p className="text-slate-600 text-xs font-medium mt-1">{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
