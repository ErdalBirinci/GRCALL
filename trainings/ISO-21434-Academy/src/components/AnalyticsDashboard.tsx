import React from 'react';
import { ArrowLeft, TrendingUp, Target, Award, Calendar, BarChart2 } from 'lucide-react';
import { soundFX } from '../utils/audio';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { chapters } from '../data/curriculumData';

interface AnalyticsDashboardProps {
  onBack: () => void;
  xp: number;
  quizScores: Record<number, number>;
  completedChapters: number[];
  streak: { count: number, lastDate: string };
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ onBack, xp, quizScores, completedChapters, streak }) => {
  const quizData = chapters.map(ch => ({
    name: `Ch ${ch.id}`,
    score: quizScores[ch.id] || 0
  }));

  const averageScore = quizData.reduce((acc, curr) => acc + curr.score, 0) / (quizData.length || 1);
  const completionRate = Math.round((completedChapters.length / chapters.length) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>
        <div className="flex items-center gap-2 bg-yellow-300 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] font-black text-slate-900">
          <BarChart2 className="w-5 h-5" />
          <span>Progress Analytics Dashboard</span>
        </div>
      </div>

      <div className="space-y-6">
        {/* Top metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-sky-100 border-3 border-slate-900 rounded-2xl p-5 shadow-[4px_4px_0_0_#0f172a]">
            <div className="flex items-center gap-2 mb-2 text-sky-800">
              <TrendingUp className="w-5 h-5" />
              <h3 className="font-black text-sm uppercase">Total XP</h3>
            </div>
            <div className="text-4xl font-black text-slate-900">{xp}</div>
          </div>
          
          <div className="bg-emerald-100 border-3 border-slate-900 rounded-2xl p-5 shadow-[4px_4px_0_0_#0f172a]">
            <div className="flex items-center gap-2 mb-2 text-emerald-800">
              <Target className="w-5 h-5" />
              <h3 className="font-black text-sm uppercase">Completion</h3>
            </div>
            <div className="text-4xl font-black text-slate-900">{completionRate}%</div>
          </div>

          <div className="bg-amber-100 border-3 border-slate-900 rounded-2xl p-5 shadow-[4px_4px_0_0_#0f172a]">
            <div className="flex items-center gap-2 mb-2 text-amber-800">
              <Award className="w-5 h-5" />
              <h3 className="font-black text-sm uppercase">Avg Quiz Score</h3>
            </div>
            <div className="text-4xl font-black text-slate-900">{Math.round(averageScore)}%</div>
          </div>

          <div className="bg-rose-100 border-3 border-slate-900 rounded-2xl p-5 shadow-[4px_4px_0_0_#0f172a]">
            <div className="flex items-center gap-2 mb-2 text-rose-800">
              <Calendar className="w-5 h-5" />
              <h3 className="font-black text-sm uppercase">Daily Streak</h3>
            </div>
            <div className="text-4xl font-black text-slate-900">{streak.count} <span className="text-lg">days</span></div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[8px_8px_0_0_#0f172a]">
            <h3 className="text-xl font-black text-slate-900 mb-6">Quiz Performance Matrix</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={quizData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" />
                  <XAxis 
                    dataKey="name" 
                    tick={{fontFamily: 'inherit', fontWeight: 900, fill: '#0f172a'}} 
                    axisLine={{stroke: '#0f172a', strokeWidth: 2}}
                  />
                  <YAxis 
                    domain={[0, 100]} 
                    tick={{fontFamily: 'inherit', fontWeight: 900, fill: '#0f172a'}}
                    axisLine={{stroke: '#0f172a', strokeWidth: 2}}
                  />
                  <Tooltip 
                    cursor={{fill: '#f1f5f9'}}
                    contentStyle={{borderRadius: '0.75rem', border: '3px solid #0f172a', fontWeight: '900', boxShadow: '4px 4px 0 0 #0f172a'}}
                  />
                  <Bar dataKey="score" fill="#fde047" stroke="#0f172a" strokeWidth={3} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[8px_8px_0_0_#0f172a]">
            <h3 className="text-xl font-black text-slate-900 mb-6">Learning Trajectory</h3>
            <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50">
               {/* As a static offline app, real historical XP data isn't tracked over time yet, so we show a conceptual visualization or a message */}
               <TrendingUp className="w-12 h-12 text-slate-300 mb-4" />
               <p className="font-bold text-slate-500 text-center px-8">
                 Keep completing chapters and daily streaks to populate your learning trajectory graph. Data tracks locally in your browser.
               </p>
               <div className="mt-4 px-4 py-2 bg-yellow-300 border-2 border-slate-900 rounded-xl font-black text-sm shadow-[2px_2px_0_0_#0f172a]">
                 {completedChapters.length} / {chapters.length} Milestones Reached
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
