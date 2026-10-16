import React from 'react';
import { BarChart3, Trophy, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { UserProgress } from '../types';
import { CHAPTERS } from '../data/chaptersData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { soundFx } from '../utils/sound';

export function ProgressAnalyticsModal({ userProgress, onClose }: { userProgress: UserProgress; onClose: () => void }) {
  const chartData = CHAPTERS.map((ch) => ({
    name: `Ep. ${ch.number}`,
    title: ch.title.split(':')[0],
    score: userProgress.chapterScores[ch.id] || 0,
    completed: userProgress.chapterCompleted[ch.id] ? 100 : 0,
  }));

  const totalPossible = CHAPTERS.length * 100;
  const currentTotalScore = Object.values(userProgress.chapterScores).reduce((a, b) => a + b, 0);
  const overallPct = Math.min(100, Math.round((currentTotalScore / totalPossible) * 100));

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-3xl shadow-md max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-emerald-400 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-black fill-emerald-200" />
            <div>
              <h2 className="text-2xl font-bangers tracking-wide text-black">Performance Analytics & Heatmap</h2>
              <p className="text-xs font-bold text-slate-800">ISO 22301 Simulation Mastery Dashboard</p>
            </div>
          </div>
          <button
            onClick={() => {
              soundFx.pop();
              onClose();
            }}
            className="w-9 h-9 bg-black text-white font-bangers rounded-xl border-2 border-black flex items-center justify-center hover:bg-slate-800 transition shadow-md text-lg"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white border-3 border-black p-4 rounded-2xl shadow-md text-center">
              <span className="text-xs font-bangers text-slate-500 block">Overall Mastery</span>
              <span className="text-3xl font-bangers text-emerald-600">{overallPct}%</span>
            </div>
            <div className="bg-white border-3 border-black p-4 rounded-2xl shadow-md text-center">
              <span className="text-xs font-bangers text-slate-500 block">Total Points</span>
              <span className="text-3xl font-bangers text-amber-500">{currentTotalScore} pts</span>
            </div>
            <div className="bg-white border-3 border-black p-4 rounded-2xl shadow-md text-center">
              <span className="text-xs font-bangers text-slate-500 block">Exam Status</span>
              <span className="text-lg font-bangers text-cyan-600">{userProgress.examPassed ? 'PASSED 🎓' : 'PENDING'}</span>
            </div>
          </div>

          {/* Recharts Bar Chart */}
          <div className="bg-white border-3 border-black p-4 rounded-2xl shadow-md">
            <h3 className="font-bangers text-lg text-black mb-4">Episode Score Breakdown</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" stroke="#888888" tick={{ fontSize: 12, fontFamily: 'Bangers' }} />
                  <YAxis stroke="#888888" domain={[0, 100]} tick={{ fontSize: 12, fontFamily: 'Bangers' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FEF3C7',
                      borderColor: '#000000',
                      borderWidth: '2px',
                      borderRadius: '12px',
                      fontFamily: 'Bangers',
                    }}
                  />
                  <Bar dataKey="score" fill="#FACC15" stroke="#000000" strokeWidth={2} radius={[8, 8, 0, 0]}>
                    {chartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#FACC15' : '#38BDF8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
