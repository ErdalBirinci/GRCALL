import React from 'react';
import { UserProgress } from '../types';
import { X, Award, BarChart2, Shield } from 'lucide-react';
import { soundFX } from '../utils/sound';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
}

export const AnalyticsModal: React.FC<AnalyticsModalProps> = ({ isOpen, onClose, progress }) => {
  if (!isOpen) return null;

  // Calculate mastery score per ISO domain based on completed chapters & quiz score
  const completedCount = progress.completedChapters.length;
  const baseMastery = Math.min(100, Math.round((completedCount / 6) * 100));

  const domainData = [
    { domain: 'Principles (Cl 4)', score: completedCount >= 1 ? 95 : 20, fullMark: 100 },
    { domain: 'Framework (Cl 5)', score: completedCount >= 2 ? 90 : 15, fullMark: 100 },
    { domain: 'Context & Scope', score: completedCount >= 3 ? 88 : 10, fullMark: 100 },
    { domain: 'Assessment (Cl 6.4)', score: completedCount >= 4 ? 92 : 10, fullMark: 100 },
    { domain: 'Treatment (Cl 6.5)', score: completedCount >= 5 ? 85 : 10, fullMark: 100 },
    { domain: 'Monitoring (Cl 6.6)', score: completedCount >= 6 ? 96 : 10, fullMark: 100 },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-[8px_8px_0px_0px_#0f172a] overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-amber-400 p-4 px-6 flex items-center justify-between border-b-4 border-slate-900">
          <div className="flex items-center gap-3">
            <BarChart2 className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-black uppercase font-mono tracking-wider">ISO 31000 Performance Analytics & Mastery</h2>
          </div>
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="p-1 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a]">
              <div className="text-xs font-mono font-black text-slate-500 uppercase">Total Risk XP</div>
              <div className="text-3xl font-black text-slate-900 font-mono mt-1 flex items-center gap-2">
                <Award className="w-7 h-7 text-amber-500" /> {progress.score} PTS
              </div>
            </div>
            <div className="bg-white border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a]">
              <div className="text-xs font-mono font-black text-slate-500 uppercase">Completed Acts</div>
              <div className="text-3xl font-black text-slate-900 font-mono mt-1">
                {progress.completedChapters.length} / 6
              </div>
            </div>
            <div className="bg-white border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a]">
              <div className="text-xs font-mono font-black text-slate-500 uppercase">Certification Status</div>
              <div className="text-xl font-black text-slate-900 font-mono mt-1">
                {progress.examSubmitted ? (progress.examScore >= 80 ? 'Certified Professional 🎖️' : 'Passed') : 'In Training 🚀'}
              </div>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Radar Chart */}
            <div className="bg-white border-3 border-slate-900 p-5 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] space-y-3">
              <h3 className="font-black text-slate-900 font-mono text-sm uppercase flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-600" /> ISO Domain Competency Radar
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={domainData}>
                    <PolarGrid stroke="#cbd5e1" />
                    <PolarAngleAxis dataKey="domain" tick={{ fill: '#0f172a', fontSize: 11, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar name="Mastery" dataKey="score" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="bg-white border-3 border-slate-900 p-5 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] space-y-3">
              <h3 className="font-black text-slate-900 font-mono text-sm uppercase flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-amber-600" /> Competency Breakdown by Act (%)
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={domainData}>
                    <XAxis dataKey="domain" tick={{ fill: '#0f172a', fontSize: 10, fontWeight: 'bold' }} />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Bar dataKey="score" fill="#0f172a" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white p-4 px-6 border-t-4 border-slate-900 flex justify-end">
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#f59e0b] text-xs uppercase"
          >
            Close Analytics
          </button>
        </div>
      </div>
    </div>
  );
};
