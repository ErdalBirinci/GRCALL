import React from 'react';
import { UserProgress } from '../types';
import { BarChart3, Award, Clock, BookOpen, CheckCircle2, X } from 'lucide-react';

interface AnalyticsModalProps {
  progress: UserProgress;
  onClose: () => void;
}

export const AnalyticsModal: React.FC<AnalyticsModalProps> = ({ progress, onClose }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const hrs = Math.floor(mins / 60);
    const remMins = mins % 60;
    if (hrs > 0) return `${hrs}h ${remMins}m`;
    return `${mins} min`;
  };

  const domainScores = [
    {
      domain: 'ISM Cyber Governance & Security Principles',
      score: Math.min(100, Math.round((progress.completedChapters.length / 6) * 100)),
      color: 'bg-amber-400'
    },
    {
      domain: 'Essential Eight Technical Controls (ML1-ML3)',
      score: 85,
      color: 'bg-emerald-400'
    },
    {
      domain: 'IRAP Audit Process & Report Formatting',
      score: progress.examCompleted ? (progress.examScore || 90) : 60,
      color: 'bg-cyan-400'
    },
    {
      domain: 'Evidence Verification & Technical Log Analysis',
      score: Math.min(100, 40 + progress.notes.length * 10),
      color: 'bg-purple-400'
    },
    {
      domain: 'Commonwealth Critical Infrastructure Case Studies',
      score: progress.totalScore > 500 ? 95 : 70,
      color: 'bg-rose-400'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white comic-border-lg rounded-3xl max-w-2xl w-full p-6 md:p-8 relative shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-200 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-400 border-2 border-slate-900 flex items-center justify-center text-slate-950 font-black">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-slate-900 text-amber-400 rounded">
                Assessor Performance Intelligence
              </span>
              <h2 className="text-xl font-black text-slate-900">IRAP Competency Radar & Progress Analytics</h2>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Key Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="p-3 bg-amber-50 border-2 border-slate-900 rounded-2xl text-center">
            <Clock className="w-5 h-5 mx-auto text-amber-600 mb-1" />
            <div className="text-[10px] font-black uppercase text-slate-500">Training Time</div>
            <div className="text-lg font-black text-slate-900">{formatTime(progress.timeSpentSeconds)}</div>
          </div>
          <div className="p-3 bg-emerald-50 border-2 border-slate-900 rounded-2xl text-center">
            <Award className="w-5 h-5 mx-auto text-emerald-600 mb-1" />
            <div className="text-[10px] font-black uppercase text-slate-500">Total Score</div>
            <div className="text-lg font-black text-slate-900">{progress.totalScore} XP</div>
          </div>
          <div className="p-3 bg-cyan-50 border-2 border-slate-900 rounded-2xl text-center">
            <BookOpen className="w-5 h-5 mx-auto text-cyan-600 mb-1" />
            <div className="text-[10px] font-black uppercase text-slate-500">Badges Unlocked</div>
            <div className="text-lg font-black text-slate-900">{progress.unlockedBadges.length} / 8</div>
          </div>
        </div>

        {/* Domain Bars */}
        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-3">
          Domain Competency Breakdown (% Readiness):
        </h3>
        <div className="space-y-3 mb-6">
          {domainScores.map((d) => (
            <div key={d.domain} className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-800">
                <span>{d.domain}</span>
                <span className="font-black text-slate-950">{d.score}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3.5 border-2 border-slate-900 overflow-hidden">
                <div
                  className={`h-full ${d.color} transition-all duration-500`}
                  style={{ width: `${d.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-slate-900 text-amber-400 font-black rounded-xl text-xs comic-border hover:bg-slate-800 transition-colors cursor-pointer"
        >
          Close Analytics Dashboard 📊
        </button>
      </div>
    </div>
  );
};
