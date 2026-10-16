import React, { useState } from 'react';
import { Chapter } from '../types';
import { BookOpen, CheckCircle2, Play, Wrench, HelpCircle, Award, Sparkles, ShieldAlert, Search, FileText, CheckCheck, Clock, Zap, Trophy } from 'lucide-react';
import { soundFX } from '../utils/audio';
import { glossaryTerms } from '../data/curriculumData';

interface ChapterSelectionProps {
  chapters: Chapter[];
  completedChapters: number[];
  quizScores: Record<number, number>;
  caseStudyCompleted: Record<number, boolean>;
  onSelectChapter: (chapterId: number) => void;
  onOpenExam: () => void;
  examPassed: boolean;
  xp: number;
  onNavigateTool: (tool: 'tara_calc' | 'vsoc_sim' | 'audit_checklist' | 'arch_viz') => void;
}

export const ChapterSelection: React.FC<ChapterSelectionProps> = ({
  chapters,
  completedChapters,
  quizScores,
  caseStudyCompleted,
  onSelectChapter,
  onOpenExam,
  examPassed,
  xp,
  onNavigateTool
}) => {
  const [glossarySearch, setGlossarySearch] = useState('');
  const allCompleted = completedChapters.length >= chapters.length;

  const filteredGlossary = glossaryTerms.filter(item =>
    item.term.toLowerCase().includes(glossarySearch.toLowerCase()) ||
    item.definition.toLowerCase().includes(glossarySearch.toLowerCase()) ||
    item.clause.toLowerCase().includes(glossarySearch.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      {/* Hero Banner Story Style */}
      <div className="bg-yellow-300 border-4 border-slate-900 rounded-3xl p-6 md:p-10 shadow-[6px_6px_0_0_#0f172a] relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <ShieldAlert className="w-80 h-80 text-slate-900" />
        </div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-block bg-slate-900 text-yellow-300 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest border-2 border-slate-900 mb-4 shadow-[2px_2px_0_0_#fff]">
            Interactive Story Masterclass • 45+ Min Rigorous Training
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4 font-sans">
            Master ISO 21434 Automotive Cybersecurity!
          </h2>
          <p className="text-slate-800 text-base md:text-lg font-medium mb-6 leading-relaxed">
            Join Chief Security Officer Alex, Hacker Hax, and Lead Engineer Nova in an immersive 6-chapter journey. Learn CSMS, TARA, threat modeling, secure coding, and verification with zero paid AI dependency.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <button
              onClick={() => {
                soundFX.playClick();
                const nextUnfinished = chapters.find(c => !completedChapters.includes(c.id))?.id || 1;
                onSelectChapter(nextUnfinished);
              }}
              className="bg-slate-900 hover:bg-slate-800 text-yellow-300 font-black px-6 py-3.5 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0_0_#fde047] transform active:translate-y-1 transition-all flex items-center gap-2 text-base"
            >
              <Play className="w-5 h-5 fill-yellow-300" />
              <span>{completedChapters.length === 0 ? 'Start Chapter 1' : 'Continue Training'}</span>
            </button>
            {allCompleted && (
              <button
                onClick={() => { soundFX.playClick(); onOpenExam(); }}
                className="bg-rose-500 hover:bg-rose-600 text-white font-black px-6 py-3.5 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] transform active:translate-y-1 transition-all flex items-center gap-2 text-base animate-bounce"
              >
                <Award className="w-5 h-5" />
                <span>{examPassed ? 'View Certificate' : 'Take Final Master Exam!'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats & Widgets Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-sky-100 border-3 border-slate-900 rounded-2xl p-4 shadow-[4px_4px_0_0_#0f172a] flex items-center gap-4">
          <div className="w-12 h-12 bg-sky-300 border-2 border-slate-900 rounded-xl flex items-center justify-center font-black text-slate-900 shadow-[2px_2px_0_0_#0f172a]">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-black uppercase text-slate-600">Progress</div>
            <div className="text-xl font-black text-slate-900">{completedChapters.length} / {chapters.length} Chapters</div>
          </div>
        </div>

        <div className="bg-amber-100 border-3 border-slate-900 rounded-2xl p-4 shadow-[4px_4px_0_0_#0f172a] flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-300 border-2 border-slate-900 rounded-xl flex items-center justify-center font-black text-slate-900 shadow-[2px_2px_0_0_#0f172a]">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-black uppercase text-slate-600">Total XP Earned</div>
            <div className="text-xl font-black text-slate-900">{xp} XP</div>
          </div>
        </div>

        <div className="bg-emerald-100 border-3 border-slate-900 rounded-2xl p-4 shadow-[4px_4px_0_0_#0f172a] flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-300 border-2 border-slate-900 rounded-xl flex items-center justify-center font-black text-slate-900 shadow-[2px_2px_0_0_#0f172a]">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-black uppercase text-slate-600">Est. Training Time</div>
            <div className="text-xl font-black text-slate-900">45+ Minutes</div>
          </div>
        </div>

        <div className="bg-purple-100 border-3 border-slate-900 rounded-2xl p-4 shadow-[4px_4px_0_0_#0f172a] flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-300 border-2 border-slate-900 rounded-xl flex items-center justify-center font-black text-slate-900 shadow-[2px_2px_0_0_#0f172a]">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-black uppercase text-slate-600">Standard Compliance</div>
            <div className="text-xl font-black text-slate-900">ISO 21434 & UN R155</div>
          </div>
        </div>
      </div>

      {/* Advanced Engineering Toolkits Section */}
      <div className="bg-slate-900 text-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#fde047] space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-black uppercase bg-yellow-300 text-slate-900 px-2.5 py-1 rounded-md border border-slate-900">
              Professional Engineering Suite
            </span>
            <h3 className="text-2xl font-black text-yellow-300 mt-2">Interactive Automotive Security Toolkits</h3>
            <p className="text-slate-300 text-sm">Practical ISO 21434 tools for threat analysis, incident response, compliance auditing, and E/E architecture exploration.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            onClick={() => { soundFX.playClick(); onNavigateTool('tara_calc'); }}
            className="bg-slate-800 hover:bg-slate-700 border-3 border-slate-700 hover:border-yellow-300 p-5 rounded-2xl cursor-pointer transition-all shadow-[4px_4px_0_0_#0f172a] group"
          >
            <div className="w-10 h-10 bg-yellow-300 text-slate-900 rounded-xl flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#0f172a]">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-black text-white text-base group-hover:text-yellow-300 transition-colors">TARA Calculator</h4>
            <p className="text-xs text-slate-400 mt-1">Clause 15 Risk Assessment & CSAL determination tool.</p>
          </div>

          <div
            onClick={() => { soundFX.playClick(); onNavigateTool('vsoc_sim'); }}
            className="bg-slate-800 hover:bg-slate-700 border-3 border-slate-700 hover:border-yellow-300 p-5 rounded-2xl cursor-pointer transition-all shadow-[4px_4px_0_0_#0f172a] group"
          >
            <div className="w-10 h-10 bg-rose-400 text-slate-900 rounded-xl flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#0f172a]">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h4 className="font-black text-white text-base group-hover:text-yellow-300 transition-colors">VSOC Simulator</h4>
            <p className="text-xs text-slate-400 mt-1">Clause 16 Live incident triage & secure OTA patching.</p>
          </div>

          <div
            onClick={() => { soundFX.playClick(); onNavigateTool('audit_checklist'); }}
            className="bg-slate-800 hover:bg-slate-700 border-3 border-slate-700 hover:border-yellow-300 p-5 rounded-2xl cursor-pointer transition-all shadow-[4px_4px_0_0_#0f172a] group"
          >
            <div className="w-10 h-10 bg-emerald-300 text-slate-900 rounded-xl flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#0f172a]">
              <FileText className="w-5 h-5" />
            </div>
            <h4 className="font-black text-white text-base group-hover:text-yellow-300 transition-colors">Audit Checklist</h4>
            <p className="text-xs text-slate-400 mt-1">ISO 21434 compliance tracker & report generator.</p>
          </div>

          <div
            onClick={() => { soundFX.playClick(); onNavigateTool('arch_viz'); }}
            className="bg-slate-800 hover:bg-slate-700 border-3 border-slate-700 hover:border-yellow-300 p-5 rounded-2xl cursor-pointer transition-all shadow-[4px_4px_0_0_#0f172a] group"
          >
            <div className="w-10 h-10 bg-sky-300 text-slate-900 rounded-xl flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#0f172a]">
              <BookOpen className="w-5 h-5" />
            </div>
            <h4 className="font-black text-white text-base group-hover:text-yellow-300 transition-colors">Architecture Viewer</h4>
            <p className="text-xs text-slate-400 mt-1">HSM, gateways, and SecOC key management explorer.</p>
          </div>
        </div>
      </div>

      {/* Student Study Suite Section */}
      <div className="bg-amber-100 text-slate-900 border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b-2 border-slate-300 pb-4">
          <div>
            <span className="text-xs font-black uppercase bg-slate-900 text-yellow-300 px-2.5 py-1 rounded-md border border-slate-900">
              Personal Progress & Study Suite
            </span>
            <h3 className="text-2xl font-black text-slate-900 mt-2">Learning Tools & Analytics</h3>
            <p className="text-slate-600 text-sm">Track your progress, review concepts, and utilize offline tools.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <div
            onClick={() => { soundFX.playClick(); onNavigateTool('analytics'); }}
            className="bg-white hover:bg-yellow-50 border-3 border-slate-900 hover:border-sky-500 p-5 rounded-2xl cursor-pointer transition-all shadow-[4px_4px_0_0_#0f172a] group"
          >
            <div className="w-10 h-10 bg-sky-300 text-slate-900 rounded-xl flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#0f172a]">
              <Trophy className="w-5 h-5" />
            </div>
            <h4 className="font-black text-slate-900 text-sm group-hover:text-sky-700 transition-colors">Analytics</h4>
          </div>

          <div
            onClick={() => { soundFX.playClick(); onNavigateTool('flashcards'); }}
            className="bg-white hover:bg-yellow-50 border-3 border-slate-900 hover:border-emerald-500 p-5 rounded-2xl cursor-pointer transition-all shadow-[4px_4px_0_0_#0f172a] group"
          >
            <div className="w-10 h-10 bg-emerald-300 text-slate-900 rounded-xl flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#0f172a]">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h4 className="font-black text-slate-900 text-sm group-hover:text-emerald-700 transition-colors">Flashcards</h4>
          </div>

          <div
            onClick={() => { soundFX.playClick(); onNavigateTool('notes'); }}
            className="bg-white hover:bg-yellow-50 border-3 border-slate-900 hover:border-amber-500 p-5 rounded-2xl cursor-pointer transition-all shadow-[4px_4px_0_0_#0f172a] group"
          >
            <div className="w-10 h-10 bg-amber-300 text-slate-900 rounded-xl flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#0f172a]">
              <BookOpen className="w-5 h-5" />
            </div>
            <h4 className="font-black text-slate-900 text-sm group-hover:text-amber-700 transition-colors">My Notes</h4>
          </div>

          <div
            onClick={() => { soundFX.playClick(); onNavigateTool('timer'); }}
            className="bg-white hover:bg-yellow-50 border-3 border-slate-900 hover:border-rose-500 p-5 rounded-2xl cursor-pointer transition-all shadow-[4px_4px_0_0_#0f172a] group"
          >
            <div className="w-10 h-10 bg-rose-300 text-slate-900 rounded-xl flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#0f172a]">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="font-black text-slate-900 text-sm group-hover:text-rose-700 transition-colors">Study Timer</h4>
          </div>

          <div
            onClick={() => { soundFX.playClick(); onNavigateTool('resources'); }}
            className="bg-white hover:bg-yellow-50 border-3 border-slate-900 hover:border-indigo-500 p-5 rounded-2xl cursor-pointer transition-all shadow-[4px_4px_0_0_#0f172a] group"
          >
            <div className="w-10 h-10 bg-indigo-300 text-slate-900 rounded-xl flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#0f172a]">
              <FileText className="w-5 h-5" />
            </div>
            <h4 className="font-black text-slate-900 text-sm group-hover:text-indigo-700 transition-colors">Cheat Sheets</h4>
          </div>

          <div
            onClick={() => { soundFX.playClick(); onNavigateTool('practice_exam'); }}
            className="bg-white hover:bg-yellow-50 border-3 border-slate-900 hover:border-fuchsia-500 p-5 rounded-2xl cursor-pointer transition-all shadow-[4px_4px_0_0_#0f172a] group"
          >
            <div className="w-10 h-10 bg-fuchsia-300 text-slate-900 rounded-xl flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#0f172a]">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h4 className="font-black text-slate-900 text-sm group-hover:text-fuchsia-700 transition-colors">Practice Exam</h4>
          </div>
        </div>
      </div>

      {/* Chapters Grid Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-sky-400 border-2 border-slate-900 rounded-lg flex items-center justify-center font-black text-slate-900 shadow-[2px_2px_0_0_#0f172a]">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">Training Chapters ({completedChapters.length}/6 Completed)</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((chapter) => {
            const isCompleted = completedChapters.includes(chapter.id);
            const hasQuizScore = quizScores[chapter.id] !== undefined;
            const hasCaseStudy = !!chapter.caseStudy;
            const isCaseStudyDone = caseStudyCompleted[chapter.id];

            return (
              <div
                key={chapter.id}
                onClick={() => { soundFX.playClick(); onSelectChapter(chapter.id); }}
                className={`bg-white border-4 border-slate-900 rounded-2xl p-6 shadow-[5px_5px_0_0_#0f172a] hover:shadow-[7px_7px_0_0_#0f172a] hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                  isCompleted ? 'bg-emerald-50/40' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-black uppercase tracking-wider bg-amber-200 text-slate-900 px-2.5 py-1 rounded-md border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a]">
                      {chapter.clauseRange}
                    </span>
                    {isCompleted ? (
                      <span className="flex items-center gap-1 text-xs font-black bg-emerald-300 text-slate-900 px-2 py-0.5 rounded-full border border-slate-900">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-900" /> Done
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-300">
                        Chapter {chapter.id}
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-black text-slate-900 mb-2 group-hover:text-amber-600 transition-colors line-clamp-2">
                    {chapter.title}
                  </h4>

                  <p className="text-slate-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {chapter.summary}
                  </p>
                </div>

                <div className="pt-4 border-t-2 border-slate-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                    {hasCaseStudy && (
                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded border ${isCaseStudyDone ? 'bg-emerald-100 border-emerald-400 text-emerald-800' : 'bg-amber-100 border-amber-300 text-amber-800'}`}>
                        <Wrench className="w-3 h-3" /> Case Study
                      </span>
                    )}
                    <span className={`flex items-center gap-1 px-2 py-0.5 rounded border ${hasQuizScore ? 'bg-emerald-100 border-emerald-400 text-emerald-800' : 'bg-slate-100 border-slate-300 text-slate-600'}`}>
                      <HelpCircle className="w-3 h-3" /> {hasQuizScore ? `${quizScores[chapter.id]}%` : 'Quiz'}
                    </span>
                  </div>

                  <div className="w-8 h-8 bg-yellow-300 border-2 border-slate-900 rounded-lg flex items-center justify-center shadow-[2px_2px_0_0_#0f172a] group-hover:bg-yellow-400">
                    <Play className="w-4 h-4 fill-slate-900 text-slate-900" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ISO 21434 Quick Glossary Explorer Module */}
      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0_0_#0f172a]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 pb-4 border-b-2 border-slate-200">
          <div>
            <h3 className="text-xl font-black text-slate-900">ISO 21434 Quick Glossary Explorer</h3>
            <p className="text-sm text-slate-600">Search core terms, clauses, and definitions instantly.</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search term or clause..."
              value={glossarySearch}
              onChange={(e) => setGlossarySearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border-3 border-slate-900 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredGlossary.map((item, idx) => (
            <div key={idx} className="bg-slate-50 border-2 border-slate-900 rounded-xl p-4 shadow-[3px_3px_0_0_#0f172a]">
              <div className="flex items-center justify-between mb-1">
                <span className="font-black text-slate-900 text-base">{item.term}</span>
                <span className="text-[10px] font-black bg-amber-200 text-slate-900 px-2 py-0.5 rounded border border-slate-900">
                  {item.clause}
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{item.definition}</p>
            </div>
          ))}
          {filteredGlossary.length === 0 && (
            <div className="col-span-full py-6 text-center text-slate-500 font-medium">
              No matching glossary terms found.
            </div>
          )}
        </div>
      </div>

      {/* Final Exam Section banner if all chapters done */}
      {allCompleted && (
        <div className="bg-gradient-to-r from-rose-200 via-yellow-200 to-amber-300 border-4 border-slate-900 rounded-3xl p-8 shadow-[6px_6px_0_0_#0f172a] text-center">
          <Sparkles className="w-12 h-12 text-slate-900 mx-auto mb-3" />
          <h3 className="text-3xl font-black text-slate-900 mb-2">All Chapters Completed!</h3>
          <p className="text-slate-800 max-w-xl mx-auto mb-6 font-medium">
            You have mastered CSMS, TARA, threat analysis, secure development, and verification. Ready to earn your official ISO 21434 Master Practitioner Certificate?
          </p>
          <button
            onClick={() => { soundFX.playClick(); onOpenExam(); }}
            className="bg-slate-900 hover:bg-slate-800 text-yellow-300 font-black px-8 py-4 rounded-2xl border-3 border-slate-900 shadow-[4px_4px_0_0_#fde047] transform active:translate-y-1 text-lg inline-flex items-center gap-3"
          >
            <Award className="w-6 h-6 text-yellow-300" />
            <span>{examPassed ? 'View Official Certificate' : 'Start Final Master Exam'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
