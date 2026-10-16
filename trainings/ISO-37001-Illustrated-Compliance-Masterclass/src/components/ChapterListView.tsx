import React, { useState } from 'react';
import { ISO_CHAPTERS } from '../data/iso37001Data';
import { ChapterId, UserProgress } from '../types';
import { BookOpen, CheckCircle, Lock, Play, Shield, Award, Sparkles, Star, ShieldAlert } from 'lucide-react';
import { AuditLabModal } from './AuditLabModal';
import { ClauseMatrixModal } from './ClauseMatrixModal';

interface ChapterListViewProps {
  progress: UserProgress;
  onSelectChapter: (id: ChapterId) => void;
  onViewCertificate: () => void;
  onAddScore: (points: number) => void;
}

export const ChapterListView: React.FC<ChapterListViewProps> = ({
  progress,
  onSelectChapter,
  onViewCertificate,
  onAddScore
}) => {
  const [isAuditLabOpen, setIsAuditLabOpen] = useState(false);
  const [isClauseMatrixOpen, setIsClauseMatrixOpen] = useState(false);
  const allCompleted = progress.completedChapters.length === ISO_CHAPTERS.length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 halftone-bg min-h-screen">
      
      {/* Hero Banner */}
      <div className="bg-amber-300 story-border p-6 md:p-10 rounded-2xl mb-8 relative overflow-hidden shadow-xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <Shield className="w-96 h-96 text-slate-900" />
        </div>
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider story-border-sm mb-3">
            <Sparkles className="w-3.5 h-3.5" /> ISO 37001 Masterclass Edition
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4 font-serif">
            The Anti-Bribery Illustrated Adventure
          </h1>
          <p className="text-slate-800 text-base md:text-lg font-medium leading-relaxed mb-6">
            Step into the shoes of Chief Compliance Officer Clara at Apex Global. Master ISO 37001 through 7 immersive illustrated chapters, high-stakes corporate dilemmas, and rigorous compliance exams!
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {allCompleted && (
              <button
                onClick={onViewCertificate}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-6 py-3 rounded-xl story-button inline-flex items-center gap-2 text-base animate-bounce-slow shadow-lg cursor-pointer"
              >
                <Award className="w-5 h-5 text-yellow-300" />
                Claim Certificate
              </button>
            )}

            <button
              onClick={() => setIsAuditLabOpen(true)}
              className="bg-slate-900 hover:bg-slate-800 text-yellow-300 font-black px-5 py-3 rounded-xl story-button inline-flex items-center gap-2 text-sm uppercase tracking-wider cursor-pointer shadow-md"
            >
              <ShieldAlert className="w-4 h-4 text-yellow-400" />
              Launch Audit Lab
            </button>

            <button
              onClick={() => setIsClauseMatrixOpen(true)}
              className="bg-white hover:bg-slate-100 text-slate-900 font-black px-5 py-3 rounded-xl story-button inline-flex items-center gap-2 text-sm uppercase tracking-wider cursor-pointer shadow-md"
            >
              <BookOpen className="w-4 h-4 text-indigo-600" />
              ISO Clause Matrix
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Modules Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        <div 
          onClick={() => setIsAuditLabOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 rounded-2xl story-border flex items-center justify-between cursor-pointer hover:shadow-xl transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-yellow-400 text-slate-900 p-3 rounded-xl story-border-sm group-hover:rotate-6 transition-transform">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-yellow-300">Interactive Training Module</span>
              <h3 className="text-lg font-black mt-0.5">Compliance Audit Lab: Red Flag Inspector</h3>
              <p className="text-xs text-blue-100 mt-1">Audit real vendor contracts & spot offshore bribery risks.</p>
            </div>
          </div>
          <span className="bg-white text-slate-900 text-xs font-black px-4 py-2 rounded-xl story-button shrink-0">
            Open Lab
          </span>
        </div>

        <div 
          onClick={() => setIsClauseMatrixOpen(true)}
          className="bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 p-6 rounded-2xl story-border flex items-center justify-between cursor-pointer hover:shadow-xl transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-slate-900 text-amber-300 p-3 rounded-xl story-border-sm group-hover:-rotate-6 transition-transform">
              <BookOpen className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-slate-800">Reference Database</span>
              <h3 className="text-lg font-black mt-0.5">ISO 37001 Clause Matrix Explorer</h3>
              <p className="text-xs text-slate-800 mt-1">Explore Clauses 4 through 10 requirements & controls.</p>
            </div>
          </div>
          <span className="bg-slate-950 text-amber-300 text-xs font-black px-4 py-2 rounded-xl story-button shrink-0">
            Explore Matrix
          </span>
        </div>
      </div>

      {/* Chapters Grid Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Choose Your Chapter</h2>
          <p className="text-sm text-slate-600">Complete chapters sequentially or explore completed modules anytime.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl story-border-sm font-bold text-sm text-slate-800">
          Completed: <span className="text-emerald-600 font-black">{progress.completedChapters.length} / 7</span>
        </div>
      </div>

      {/* Chapters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ISO_CHAPTERS.map((ch) => {
          const isCompleted = progress.completedChapters.includes(ch.id);
          const isUnlocked = ch.id === 1 || progress.completedChapters.includes((ch.id - 1) as ChapterId);
          const score = progress.chapterScores[ch.id] || 0;

          return (
            <div
              key={ch.id}
              className={`story-border rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 bg-white ${
                !isUnlocked ? 'opacity-75 bg-slate-50' : 'hover:-translate-y-1 hover:shadow-xl'
              }`}
            >
              <div>
                {/* Issue Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-slate-900 text-amber-300 text-xs font-black px-3 py-1 rounded-lg story-border-sm">
                    MODULE #{ch.id}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                    <span>⏱️ {ch.estimatedMinutes} mins</span>
                  </div>
                </div>

                {/* ISO Clause Tag */}
                <div className="text-xs font-bold text-indigo-600 uppercase tracking-wide mb-1">
                  {ch.isoClause}
                </div>

                {/* Title */}
                <h3 className="text-xl font-black text-slate-900 mb-2 leading-snug">
                  {ch.title}
                </h3>
                
                <p className="text-xs font-black text-amber-800 mb-3">
                  {ch.subtitle}
                </p>

                {/* Summary */}
                <p className="text-slate-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                  {ch.summary}
                </p>
              </div>

              <div>
                {/* Status & Score */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-slate-100 mb-4">
                  <div className="flex items-center gap-1.5">
                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Completed ({score} pts)
                      </span>
                    ) : isUnlocked ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-md">
                        <Play className="w-3.5 h-3.5 text-blue-600" /> Ready to Play
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 bg-slate-200 px-2.5 py-1 rounded-md">
                        <Lock className="w-3.5 h-3.5 text-slate-500" /> Locked
                      </span>
                    )}
                  </div>
                  
                  {isCompleted && (
                    <div className="flex text-amber-500">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <button
                  onClick={() => isUnlocked && onSelectChapter(ch.id)}
                  disabled={!isUnlocked}
                  className={`w-full py-3 px-4 rounded-xl font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 ${
                    isUnlocked
                      ? 'bg-yellow-400 hover:bg-yellow-500 text-slate-900 story-button cursor-pointer'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed border-2 border-slate-300'
                  }`}
                >
                  {isUnlocked ? (
                    <>
                      <BookOpen className="w-4 h-4" />
                      {isCompleted ? 'Re-read Chapter' : 'Start Reading & Simulation'}
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Complete Previous Chapter
                    </>
                  )}
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Footer Banner */}
      {allCompleted && (
        <div className="mt-12 bg-emerald-100 story-border p-8 rounded-2xl text-center">
          <Award className="w-16 h-16 text-emerald-700 mx-auto mb-3" />
          <h3 className="text-2xl font-black text-slate-900 mb-2">All 7 Chapters Mastered!</h3>
          <p className="text-slate-700 max-w-xl mx-auto mb-6 text-sm font-medium">
            You have successfully navigated every anti-bribery challenge, due diligence hurdle, financial control test, and audit requirement under ISO 37001.
          </p>
          <button
            onClick={onViewCertificate}
            className="bg-slate-900 hover:bg-slate-800 text-amber-300 font-black px-8 py-4 rounded-xl story-button text-base uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
          >
            <Award className="w-5 h-5 text-amber-300" />
            View Official Certificate
          </button>
        </div>
      )}

      {/* Modals */}
      <AuditLabModal
        isOpen={isAuditLabOpen}
        onClose={() => setIsAuditLabOpen(false)}
        onAddScore={onAddScore}
      />

      <ClauseMatrixModal
        isOpen={isClauseMatrixOpen}
        onClose={() => setIsClauseMatrixOpen(false)}
      />

    </div>
  );
};

