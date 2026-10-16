import React from 'react';
import { UserProfile, Chapter } from '../types';
import { chapters } from '../data/chaptersData';
import { Shield, BookOpen, Award, CheckCircle2, Play, Lock, Clock, Sparkles } from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  onSelectChapter: (chapterId: string) => void;
  onOpenGlossary: () => void;
  onOpenCertificate: () => void;
  onOpenGapAnalysis: () => void;
  onOpenClauseLibrary: () => void;
  onResetProgress: () => void;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  onSelectChapter,
  onOpenGlossary,
  onOpenCertificate,
  onOpenGapAnalysis,
  onOpenClauseLibrary,
  onResetProgress,
  onLogout,
}) => {
  const completedCount = user.completedChapters.length;
  const progressPercentage = Math.round((completedCount / chapters.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Top Banner */}
      <div className="bg-yellow-300 p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <Shield className="w-64 h-64 text-black" />
        </div>

        <div className="space-y-3 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-black text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span>ISO 26001 Academy</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-800 font-bold max-w-xl text-base">
            Your 45-minute interactive mission to master ISO 26001 Social Responsibility standards, corporate governance, and ethical auditing.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 relative z-10">
          <button
            onClick={onOpenGlossary}
            className="flex items-center space-x-2 px-4 py-3 bg-white hover:bg-gray-50 text-black font-black rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all text-sm"
          >
            <BookOpen className="w-5 h-5" />
            <span>ISO Glossary</span>
          </button>

          <button
            onClick={onOpenClauseLibrary}
            className="flex items-center space-x-2 px-4 py-3 bg-purple-200 hover:bg-purple-100 text-black font-black rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all text-sm"
          >
            <Shield className="w-5 h-5" />
            <span>Clause Library</span>
          </button>

          <button
            onClick={onOpenGapAnalysis}
            className="flex items-center space-x-2 px-4 py-3 bg-blue-200 hover:bg-blue-100 text-black font-black rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all text-sm"
          >
            <Sparkles className="w-5 h-5" />
            <span>Gap Audit Tool</span>
          </button>

          {completedCount === chapters.length && (
            <button
              onClick={onOpenCertificate}
              className="flex items-center space-x-2 px-5 py-3 bg-emerald-400 hover:bg-emerald-300 text-black font-black rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all animate-bounce text-sm"
            >
              <Award className="w-5 h-5" />
              <span>View Certificate</span>
            </button>
          )}

          <button
            onClick={onLogout}
            className="flex items-center space-x-2 px-4 py-3 bg-red-200 hover:bg-red-100 text-black font-black rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all text-sm"
          >
            <span>Profili Değiştir / Çıkış</span>
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-2">
          <span className="text-xs font-black text-gray-500 uppercase tracking-wider">Course Progress</span>
          <div className="flex justify-between items-end">
            <div className="text-3xl font-black text-gray-900">{completedCount} / {chapters.length}</div>
            <span className="text-sm font-bold text-emerald-600">{progressPercentage}% Complete</span>
          </div>
          <div className="w-full bg-gray-100 h-3 rounded-full border-2 border-black overflow-hidden mt-2">
            <div className="bg-yellow-400 h-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-2">
          <span className="text-xs font-black text-gray-500 uppercase tracking-wider">Ethical Index Meter</span>
          <div className="flex justify-between items-end">
            <div className="text-3xl font-black text-emerald-600">{user.ethicalScore} <span className="text-lg text-gray-400">/100</span></div>
            <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-md border border-black">
              {user.ethicalScore >= 75 ? 'Exemplary' : 'Needs Review'}
            </span>
          </div>
          <div className="w-full bg-gray-100 h-3 rounded-full border-2 border-black overflow-hidden mt-2">
            <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${user.ethicalScore}%` }}></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-2 flex flex-col justify-between">
          <div>
            <span className="text-xs font-black text-gray-500 uppercase tracking-wider">Estimated Time</span>
            <div className="text-3xl font-black text-gray-900 flex items-center space-x-2 mt-1">
              <Clock className="w-7 h-7 text-yellow-500" />
              <span>45 Minutes</span>
            </div>
          </div>
          <p className="text-xs font-bold text-gray-600">Deep interactive simulation with scenarios & audit boss battle.</p>
        </div>
      </div>

      {/* Chapters Curriculum Grid */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-black text-gray-900">Training Modules & Simulation Chapters</h2>
          <button
            onClick={onResetProgress}
            className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
          >
            Reset Progress
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((ch, idx) => {
            const isCompleted = user.completedChapters.includes(ch.id);
            const isUnlocked = idx === 0 || user.completedChapters.includes(chapters[idx - 1].id);

            return (
              <div
                key={ch.id}
                onClick={() => isUnlocked && onSelectChapter(ch.id)}
                className={`p-6 rounded-3xl border-4 border-black transition-all flex flex-col justify-between ${
                  isUnlocked
                    ? 'bg-white hover:bg-yellow-50/50 cursor-pointer shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transform hover:-translate-y-1'
                    : 'bg-gray-100 opacity-70 cursor-not-allowed shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-black border-2 border-black ${isCompleted ? 'bg-emerald-200 text-emerald-900' : 'bg-yellow-200 text-black'}`}>
                      Chapter {ch.number}
                    </span>
                    <div className="flex items-center space-x-1 text-xs font-bold text-gray-600">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{ch.estimatedMinutes} min</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-black text-gray-900 leading-tight">{ch.title}</h3>
                  <p className="text-xs font-bold text-gray-600">{ch.subtitle}</p>
                  <p className="text-sm font-medium text-gray-700 line-clamp-3">{ch.description}</p>
                </div>

                <div className="pt-6 mt-4 border-t-2 border-gray-100 flex justify-between items-center">
                  {isCompleted ? (
                    <div className="flex items-center space-x-1.5 text-emerald-700 font-black text-sm">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Completed</span>
                    </div>
                  ) : isUnlocked ? (
                    <div className="flex items-center space-x-1.5 text-black font-black text-sm bg-yellow-400 px-3 py-1.5 rounded-xl border-2 border-black">
                      <Play className="w-4 h-4 fill-black" />
                      <span>Start Chapter</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-1.5 text-gray-500 font-black text-sm">
                      <Lock className="w-4 h-4" />
                      <span>Complete Previous</span>
                    </div>
                  )}

                  <span className="text-xs font-bold text-gray-400">{ch.quiz.length} Quiz Qs</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
