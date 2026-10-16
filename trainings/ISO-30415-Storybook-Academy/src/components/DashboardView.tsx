import React from 'react';
import { MODULES_DATA } from '../data/modulesData';
import { UserProgress } from '../types';
import { BookOpen, CheckCircle, Award, CheckSquare, ArrowRight, ShieldCheck, Zap, Sparkles, Clock, Target, BarChart2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface DashboardViewProps {
  progress: UserProgress;
  onSelectModule: (moduleId: number) => void;
  onStartAudit: () => void;
  onStartExam: () => void;
  onOpenCertificate: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  onSelectModule,
  onStartAudit,
  onStartExam,
  onOpenCertificate,
}) => {
  const completedCount = progress.completedModules.length;
  const isAllModulesComplete = completedCount === MODULES_DATA.length;
  const examPassed = progress.examPassed;

  const chartData = MODULES_DATA.map((m) => ({
    name: `M${m.id}`,
    score: progress.quizScores[m.id] !== undefined ? progress.quizScores[m.id] : 0,
    title: m.title,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Storybook Hero Cover Banner */}
      <div className="relative bg-amber-200 border-4 border-black rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0_0_rgba(0,0,0,1)] overflow-hidden">
        {/* Halftone / storytelling dots background */}
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-rose-500 text-white px-4 py-1.5 border-2 border-black rounded-full font-black text-xs uppercase tracking-wider shadow-[3px_3px_0_0_rgba(0,0,0,1)] rotate-[-1deg]">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Official ISO 30415:2021 Masterclass</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-black tracking-tight leading-none uppercase font-sans">
              THE <span className="bg-cyan-300 px-2 border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] inline-block rotate-1">INCLUSION</span> QUEST!
            </h1>

            <p className="text-lg font-bold text-slate-800 leading-relaxed max-w-2xl bg-white/80 p-4 border-3 border-black rounded-2xl shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
              Master ISO 30415 Diversity and Inclusion in a 45+ minute storybook adventure! Join Dr. Maya, Sam, and Vance at InnovaCorp as you audit departments, solve real workplace scenarios, and earn your official certification.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => {
                  const nextModule = MODULES_DATA.find(m => !progress.completedModules.includes(m.id))?.id || 1;
                  onSelectModule(nextModule);
                }}
                className="px-6 py-4 bg-amber-400 hover:bg-amber-300 border-3 border-black rounded-2xl font-black text-black text-lg flex items-center space-x-3 shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              >
                <Zap className="w-6 h-6 text-rose-600 fill-rose-600 animate-bounce" />
                <span>{completedCount === 0 ? "Start Training Journey" : "Continue Journey"}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onStartAudit}
                className="px-6 py-4 bg-cyan-300 hover:bg-cyan-200 border-3 border-black rounded-2xl font-black text-black text-lg flex items-center space-x-2 shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              >
                <CheckSquare className="w-6 h-6" />
                <span>Workplace Audit Mission</span>
              </button>

              {examPassed && (
                <button
                  onClick={onOpenCertificate}
                  className="px-6 py-4 bg-purple-400 hover:bg-purple-300 border-3 border-black rounded-2xl font-black text-black text-lg flex items-center space-x-2 shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all animate-pulse"
                >
                  <Award className="w-6 h-6 text-amber-200 fill-amber-200" />
                  <span>View Certificate</span>
                </button>
              )}
            </div>
          </div>

          {/* Storybook Hero Card Graphic */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] rotate-2 max-w-xs text-center space-y-4">
              <div className="w-20 h-20 bg-amber-400 border-3 border-black rounded-full mx-auto flex items-center justify-center shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                <ShieldCheck className="w-10 h-10 text-black" />
              </div>
              <div className="bg-rose-100 border-2 border-black p-3 rounded-xl font-black text-xs uppercase text-rose-700">
                "ISO 30415 makes diversity a living operational system, not just a poster!"
              </div>
              <div className="text-xs font-bold text-slate-500">— Dr. Maya, Lead Auditor</div>
              
              <div className="pt-2 border-t-2 border-slate-200 flex justify-around text-xs font-black">
                <div>
                  <div className="text-slate-500">Modules</div>
                  <div className="text-base text-black">{completedCount}/8</div>
                </div>
                <div>
                  <div className="text-slate-500">Est. Time</div>
                  <div className="text-base text-rose-600">45+ Min</div>
                </div>
                <div>
                  <div className="text-slate-500">Status</div>
                  <div className="text-base text-emerald-600">{examPassed ? "Certified" : "In Training"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiz Performance Analytics Chart */}
      <div className="bg-white border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-cyan-300 border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <BarChart2 className="w-5 h-5 text-black" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-black uppercase">
                Academy Performance Analytics
              </h2>
              <p className="text-xs font-bold text-slate-600">Module Quiz Score Breakdown (0% - 100%)</p>
            </div>
          </div>
          <div className="bg-amber-100 border-2 border-black px-3 py-1.5 rounded-xl font-black text-xs uppercase">
            Completed: {completedCount} / 8 Modules
          </div>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 30, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fontWeight: 900, fill: '#000' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fontWeight: 900, fill: '#000' }} />
              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white border-2 border-black p-3 rounded-xl shadow-[3px_3px_0_0_rgba(0,0,0,1)] text-xs font-black">
                        <div>{data.name}: {data.title}</div>
                        <div className="text-rose-600 mt-1">Quiz Score: {data.score}%</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="score" fill="#fde047" stroke="#000" strokeWidth={2} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Modules Grid Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-black uppercase font-sans tracking-tight">
              📚 Training Curriculum (8 Modules)
            </h2>
            <p className="text-slate-700 font-bold text-sm">
              Complete each module, solve the interactive story scenarios, and pass the quizzes.
            </p>
          </div>
          
          <div className="bg-white border-3 border-black px-4 py-2 rounded-xl shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-center space-x-2 text-sm font-black">
            <Clock className="w-4 h-4 text-rose-600" />
            <span>Total Estimated Time: ~48 Minutes</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MODULES_DATA.map((module) => {
            const isCompleted = progress.completedModules.includes(module.id);
            const score = progress.quizScores[module.id];

            return (
              <div
                key={module.id}
                onClick={() => onSelectModule(module.id)}
                className={`group relative bg-white border-3 border-black rounded-2xl p-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between ${
                  isCompleted ? 'bg-emerald-50/60' : ''
                }`}
              >
                {/* Completed Stamp Badge */}
                {isCompleted && (
                  <div className="absolute -top-3 -right-3 bg-emerald-400 text-black border-2 border-black px-3 py-1 rounded-full font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)] rotate-6 flex items-center space-x-1">
                    <CheckCircle className="w-3.5 h-3.5 fill-black text-emerald-400" />
                    <span>Passed</span>
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-amber-300 border-2 border-black rounded-xl flex items-center justify-center font-black text-lg shadow-[2px_2px_0_0_rgba(0,0,0,1)] group-hover:rotate-6 transition-transform">
                      {module.id}
                    </div>
                    <span className="text-xs font-black bg-slate-100 border-2 border-black px-2.5 py-1 rounded-lg text-slate-700 flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-rose-600" />
                      <span>{module.estimatedMinutes} min</span>
                    </span>
                  </div>

                  <h3 className="font-black text-lg text-black leading-snug group-hover:text-rose-600 transition-colors">
                    {module.title}
                  </h3>

                  <p className="text-xs font-bold text-slate-600 line-clamp-2">
                    {module.subtitle}
                  </p>

                  <div className="text-[11px] font-black uppercase text-purple-700 bg-purple-50 border border-purple-200 px-2 py-1 rounded-md">
                    {module.isoClauses}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t-2 border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500">
                    {score !== undefined ? `Quiz: ${score}%` : 'Interactive Scenarios'}
                  </span>
                  <div className="w-8 h-8 bg-amber-300 border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)] group-hover:bg-amber-400">
                    <ArrowRight className="w-4 h-4 text-black" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Final Mission & Certification Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        
        {/* Workplace Audit Card */}
        <div className="bg-cyan-100 border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="inline-block bg-cyan-400 text-black border-2 border-black px-3 py-1 rounded-full font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              Interactive Simulation Mission
            </div>
            <h3 className="text-2xl font-black text-black uppercase">
              🏢 InnovaCorp Workplace Audit
            </h3>
            <p className="text-sm font-bold text-slate-700 leading-relaxed">
              Step into the shoes of an ISO 30415 auditor! Inspect InnovaCorp departments (HR, Facilities, Supply Chain) and apply correct corrective actions for compliance infractions.
            </p>
          </div>
          <button
            onClick={onStartAudit}
            className="w-full py-3.5 bg-cyan-400 hover:bg-cyan-300 border-3 border-black rounded-2xl font-black text-black text-base flex items-center justify-center space-x-2 shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
          >
            <CheckSquare className="w-5 h-5" />
            <span>Launch Workplace Audit Mission</span>
          </button>
        </div>

        {/* Final Exam & Certification Card */}
        <div className="bg-purple-100 border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="inline-block bg-purple-400 text-black border-2 border-black px-3 py-1 rounded-full font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              Mastery Examination
            </div>
            <h3 className="text-2xl font-black text-black uppercase">
              🎓 Final Certification Exam
            </h3>
            <p className="text-sm font-bold text-slate-700 leading-relaxed">
              Take the 20-question comprehensive ISO 30415 mastery exam. Score 80% or higher to unlock your official D&I Practitioner Certificate!
            </p>
          </div>
          <button
            onClick={onStartExam}
            className="w-full py-3.5 bg-purple-400 hover:bg-purple-300 border-3 border-black rounded-2xl font-black text-black text-base flex items-center justify-center space-x-2 shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
          >
            <Award className="w-5 h-5" />
            <span>{examPassed ? "Retake Final Exam" : "Start Certification Exam"}</span>
          </button>
        </div>

      </div>

    </div>
  );
};
