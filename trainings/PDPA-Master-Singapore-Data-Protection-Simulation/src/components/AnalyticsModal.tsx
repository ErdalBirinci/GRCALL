import React from 'react';
import {
  X,
  BarChart3,
  Award,
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Target,
  Sparkles
} from 'lucide-react';
import { UserProgress } from '../types';
import { soundManager } from '../utils/soundEffects';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
}

export const AnalyticsModal: React.FC<AnalyticsModalProps> = ({
  isOpen,
  onClose,
  progress,
}) => {
  if (!isOpen) return null;

  const totalEpisodes = 8;
  const completedCount = progress.completedEpisodes.length;
  const completionRate = Math.round((completedCount / totalEpisodes) * 100);

  // Breakdown of PDPA Obligations mastery based on completed chapters
  const obligationsData = [
    { title: 'Consent & Purpose Obligation', score: progress.completedEpisodes.includes('episode-1') ? 100 : 35, color: 'bg-emerald-400' },
    { title: 'Notification & Access Obligation', score: progress.completedEpisodes.includes('episode-2') ? 100 : 20, color: 'bg-blue-400' },
    { title: 'Protection & Security Safeguards', score: progress.completedEpisodes.includes('episode-3') ? 100 : 40, color: 'bg-purple-400' },
    { title: 'Data Breach Notification (72H)', score: progress.completedEpisodes.includes('episode-4') ? 100 : 15, color: 'bg-rose-400' },
    { title: 'Do Not Call (DNC) Registry', score: progress.completedEpisodes.includes('episode-5') ? 100 : 30, color: 'bg-pink-400' },
    { title: 'PDPC Enforcement & Rulings', score: progress.completedEpisodes.includes('episode-6') ? 100 : 10, color: 'bg-amber-400' },
    { title: 'AI Governance & Cross-Border', score: progress.completedEpisodes.includes('episode-7') ? 100 : 25, color: 'bg-cyan-400' },
  ];

  const formatTimeMinutes = (secs: number) => {
    const mins = Math.floor(secs / 60);
    return `${mins} mins`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-3xl w-full p-4 sm:p-6 shadow-[10px_10px_0_#000] relative space-y-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b-4 border-black pb-3 bg-purple-300 -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 p-4 rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <div className="bg-black text-purple-300 p-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-mono font-black text-base sm:text-lg text-black uppercase leading-tight">
                PDPA COMPLIANCE ANALYTICS & MASTERY METRICS
              </h3>
              <p className="font-sans text-xs font-bold text-slate-800">
                Performance metrics for Trainee: {progress.userName} ({progress.companyName})
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="p-1.5 bg-white hover:bg-slate-100 border-2 border-black rounded-xl shadow-[2px_2px_0_#000] transition-all"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-amber-100 border-2 border-black p-3 rounded-2xl shadow-[2px_2px_0_#000]">
            <span className="font-mono text-[10px] font-extrabold text-amber-900 uppercase block">COMPLIANCE SCORE</span>
            <span className="font-mono font-black text-2xl text-black">{progress.score} PTS</span>
          </div>

          <div className="bg-blue-100 border-2 border-black p-3 rounded-2xl shadow-[2px_2px_0_#000]">
            <span className="font-mono text-[10px] font-extrabold text-blue-900 uppercase block">SIMULATION TIME</span>
            <span className="font-mono font-black text-2xl text-black">{formatTimeMinutes(progress.totalTimeSpentSeconds)}</span>
          </div>

          <div className="bg-purple-100 border-2 border-black p-3 rounded-2xl shadow-[2px_2px_0_#000]">
            <span className="font-mono text-[10px] font-extrabold text-purple-900 uppercase block">BADGES EARNED</span>
            <span className="font-mono font-black text-2xl text-black">{progress.unlockedBadges.length}/8</span>
          </div>

          <div className="bg-emerald-100 border-2 border-black p-3 rounded-2xl shadow-[2px_2px_0_#000]">
            <span className="font-mono text-[10px] font-extrabold text-emerald-900 uppercase block">CURRICULUM %</span>
            <span className="font-mono font-black text-2xl text-black">{completionRate}%</span>
          </div>
        </div>

        {/* Breakdown Bars */}
        <div className="bg-amber-50 border-3 border-black p-4 sm:p-5 rounded-2xl shadow-[4px_4px_0_#000] space-y-3">
          <h4 className="font-mono font-extrabold text-xs uppercase text-black flex items-center justify-between border-b-2 border-black pb-2">
            <span className="flex items-center gap-1.5">
              <Target className="w-4 h-4 text-purple-700" />
              PDPA OBLIGATION MASTERY BREAKDOWN
            </span>
            <span className="text-[10px] bg-black text-yellow-300 px-2 py-0.5 rounded">STATUTORY AUDIT READY</span>
          </h4>

          <div className="space-y-2.5">
            {obligationsData.map((ob, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-mono font-bold text-black">
                  <span>{ob.title}</span>
                  <span>{ob.score}%</span>
                </div>
                <div className="w-full bg-white h-3.5 rounded-full border-2 border-black overflow-hidden shadow-[1px_1px_0_#000]">
                  <div
                    className={`h-full ${ob.color} transition-all duration-500`}
                    style={{ width: `${ob.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Close */}
        <div className="text-right">
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-black hover:bg-slate-800 text-white font-mono font-extrabold text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
          >
            CLOSE ANALYTICS
          </button>
        </div>
      </div>
    </div>
  );
};
