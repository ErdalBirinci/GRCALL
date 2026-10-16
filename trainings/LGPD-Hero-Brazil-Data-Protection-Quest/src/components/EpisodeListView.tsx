import React from 'react';
import { BookOpen, Shield, Flame, Award, ChevronRight, CheckCircle2, Zap } from 'lucide-react';
import { Episode, UserProfile } from '../types';
import { soundFX } from '../utils/sound';

interface EpisodeListViewProps {
  episodes: Episode[];
  user: UserProfile;
  onSelectEpisode: (id: number) => void;
  onOpenIncidentGame: () => void;
  onOpenExam: () => void;
}

export const EpisodeListView: React.FC<EpisodeListViewProps> = ({
  episodes,
  user,
  onSelectEpisode,
  onOpenIncidentGame,
  onOpenExam,
}) => {
  const completedCount = user.completedEpisodes.length;
  const progressPct = Math.round((completedCount / episodes.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-10">
      
      {/* Hero Welcome Banner */}
      <div className="bg-yellow-300 border-4 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-black text-yellow-300 font-mono text-xs font-bold px-4 py-1 rounded-bl-xl uppercase">
          Brazil Data Protection Academy
        </div>

        <div className="space-y-3 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-white border-2 border-black px-3 py-1 rounded-lg text-xs font-black uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <span>{user.avatar}</span>
            <span>{user.title} : {user.name}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black font-mono text-black uppercase">
            Master LGPD Law 13.709
          </h2>
          <p className="text-sm md:text-base font-bold text-gray-900 max-w-xl">
            Complete interactive comic episodes, conquer SambaCorp crisis simulations, and earn your official DPO Certification badge.
          </p>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)] text-center shrink-0 min-w-[200px]">
          <div className="text-xs font-black text-gray-500 uppercase mb-1">Training Progress</div>
          <div className="text-3xl font-black text-black font-mono mb-2">{progressPct}%</div>
          <div className="w-full bg-gray-200 h-3 rounded-full border-2 border-black overflow-hidden">
            <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${progressPct}%` }}></div>
          </div>
          <div className="text-xs font-bold text-gray-600 mt-2">{completedCount} of {episodes.length} Episodes Completed</div>
        </div>
      </div>

      {/* Quick Access Sim & Exam Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Incident Simulation Card */}
        <div className="bg-rose-100 border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-col justify-between space-y-4 hover:translate-y-[-2px] transition-transform">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-rose-500 text-white border-3 border-black rounded-xl flex items-center justify-center shrink-0 shadow-[3px_3px_0_0_rgba(0,0,0,1)] rotate-[-3deg]">
              <Flame className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs bg-black text-white font-bold px-2.5 py-0.5 rounded uppercase">Interactive Sim</span>
              <h3 className="text-xl font-black text-black font-mono uppercase mt-1">Friday Night Ransomware Crisis</h3>
              <p className="text-xs font-bold text-gray-800 mt-1">
                A massive data breach at SambaCorp! Test your DPO incident response skills under ANPD pressure.
              </p>
            </div>
          </div>

          <button
            onClick={() => { soundFX.playAlertSiren(); onOpenIncidentGame(); }}
            className="w-full bg-rose-500 hover:bg-rose-400 text-white font-black py-3 px-4 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all uppercase text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Launch Crisis Simulation</span>
            <ChevronRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* DPO Exam Card */}
        <div className="bg-yellow-200 border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-col justify-between space-y-4 hover:translate-y-[-2px] transition-transform">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-yellow-400 text-black border-3 border-black rounded-xl flex items-center justify-center shrink-0 shadow-[3px_3px_0_0_rgba(0,0,0,1)] rotate-[3deg]">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs bg-black text-yellow-300 font-bold px-2.5 py-0.5 rounded uppercase">Certification</span>
              <h3 className="text-xl font-black text-black font-mono uppercase mt-1">Certified DPO Master Exam</h3>
              <p className="text-xs font-bold text-gray-800 mt-1">
                Take the official 20-question certification exam to unlock your printable Brazilian LGPD certificate.
              </p>
            </div>
          </div>

          <button
            onClick={() => { soundFX.playClick(); onOpenExam(); }}
            className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-black py-3 px-4 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all uppercase text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Take Certification Exam</span>
            <ChevronRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

      </div>

      {/* Episodes Grid */}
      <div className="space-y-6">
        <div className="border-b-4 border-black pb-2 flex items-center justify-between">
          <h3 className="text-2xl font-black text-black font-mono uppercase">📖 Training Episodes</h3>
          <span className="text-xs font-bold text-gray-600">Complete all 5 to achieve master status</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {episodes.map(ep => {
            const isCompleted = user.completedEpisodes.includes(ep.id);
            return (
              <div
                key={ep.id}
                onClick={() => { soundFX.playPageTurn(); onSelectEpisode(ep.id); }}
                className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:translate-y-[-3px] transition-transform cursor-pointer flex flex-col justify-between space-y-4 relative group"
              >
                {isCompleted && (
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white font-black text-xs px-2.5 py-1 rounded-lg border-2 border-black flex items-center gap-1 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                    <CheckCircle2 className="w-4 h-4" /> Completed
                  </div>
                )}

                <div className="space-y-3">
                  <div className="w-12 h-12 bg-yellow-300 border-3 border-black rounded-xl flex items-center justify-center font-mono font-black text-lg shadow-[2px_2px_0_0_rgba(0,0,0,1)] group-hover:rotate-6 transition-transform">
                    0{ep.id}
                  </div>
                  <h4 className="text-lg font-black text-black font-mono">{ep.title}</h4>
                  <p className="text-xs font-bold text-gray-700 leading-relaxed">{ep.description}</p>
                </div>

                <div className="pt-4 border-t-2 border-black flex items-center justify-between">
                  <span className="text-xs font-black text-indigo-700 uppercase flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 fill-indigo-700" /> {ep.scenarios.length * 25} XP
                  </span>
                  <span className="text-xs font-black text-black group-hover:underline flex items-center gap-1">
                    Start Episode <ChevronRight className="w-4 h-4 stroke-[3]" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
