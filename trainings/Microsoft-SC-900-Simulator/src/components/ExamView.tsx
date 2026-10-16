import React, { useState, useEffect } from 'react';
import { PRACTICE_EXAM_QUESTIONS } from '../data/examData';
import { PracticeQuestion } from '../types';
import { Award, Clock, CheckCircle2, AlertTriangle, RefreshCw, HelpCircle, BarChart, Sparkles, Search, Filter } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ExamViewProps {
  onRecordExamScore: (scorePct: number) => void;
  playSound: (type: 'page' | 'sfx' | 'correct') => void;
}

export const ExamView: React.FC<ExamViewProps> = ({ onRecordExamScore, playSound }) => {
  const [examStarted, setExamStarted] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<number[]>([]);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(10800); // 180 minutes = 10800s (3 hours for 120 unique questions)

  // Review mode filter state
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'flagged' | 'concepts' | 'entra' | 'defender' | 'purview'>('all');
  const [reviewSearch, setReviewSearch] = useState('');

  const questions = PRACTICE_EXAM_QUESTIONS;
  const currentQ = questions[currentQIndex];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (examStarted && !examSubmitted && secondsRemaining > 0) {
      timer = setInterval(() => {
        setSecondsRemaining(prev => {
          if (prev <= 1) {
            handleSubmitExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [examStarted, examSubmitted, secondsRemaining]);

  const handleStartExam = () => {
    setExamStarted(true);
    setExamSubmitted(false);
    setUserAnswers({});
    setFlaggedQuestions([]);
    setCurrentQIndex(0);
    setSecondsRemaining(10800);
    setReviewFilter('all');
    setReviewSearch('');
    playSound('page');
  };

  const handleSelectOption = (optIdx: number) => {
    if (examSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [currentQ.id]: optIdx }));
    playSound('sfx');
  };

  const toggleFlag = (qId: number) => {
    setFlaggedQuestions(prev =>
      prev.includes(qId) ? prev.filter(id => id !== qId) : [...prev, qId]
    );
    playSound('sfx');
  };

  const handleSubmitExam = () => {
    setExamSubmitted(true);
    let correctCount = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const scorePct = Math.round((correctCount / questions.length) * 100);
    onRecordExamScore(scorePct);

    if (scorePct >= 70) {
      playSound('correct');
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    } else {
      playSound('sfx');
    }
  };

  const formatExamTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Calculate scores per domain
  const calculateDomainScore = (domainKey: string) => {
    const domainQs = questions.filter(q => q.sc900Domain === domainKey);
    if (domainQs.length === 0) return 0;
    let correct = 0;
    domainQs.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) correct++;
    });
    return Math.round((correct / domainQs.length) * 100);
  };

  const totalScorePct = examSubmitted
    ? Math.round((questions.filter(q => userAnswers[q.id] === q.correctAnswer).length / questions.length) * 100)
    : 0;

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Start Banner / Landing */}
      {!examStarted && (
        <div className="bg-amber-300 border-4 border-black rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-black text-amber-300 font-black text-xs px-3 py-1 rounded-lg uppercase">
            <Award className="w-4 h-4" />
            <span>OFFICIAL CERTIFICATION PREPARATION</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-black uppercase tracking-tight">
            MICROSOFT SC-900 EXAM SIMULATOR
          </h2>

          <p className="max-w-2xl mx-auto font-bold text-black text-sm sm:text-base leading-relaxed">
            Test your Microsoft Security, Compliance, and Identity knowledge under real timed exam conditions! Features 120 thorough, unique questions covering all 4 exam domains. Passing score is 70% (84/120 correct).
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto bg-white border-3 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-center text-xs font-black">
            <div>
              <span className="text-slate-500 uppercase block">QUESTIONS:</span>
              <span className="text-lg text-black">{questions.length} Qs</span>
            </div>
            <div>
              <span className="text-slate-500 uppercase block">TIME LIMIT:</span>
              <span className="text-lg text-black">180 MINS</span>
            </div>
            <div>
              <span className="text-slate-500 uppercase block">PASS SCORE:</span>
              <span className="text-lg text-emerald-600">70% (700)</span>
            </div>
            <div>
              <span className="text-slate-500 uppercase block">EXPLANATIONS:</span>
              <span className="text-lg text-cyan-600">FULL DEEP</span>
            </div>
          </div>

          <button
            onClick={handleStartExam}
            className="px-8 py-4 bg-cyan-400 hover:bg-cyan-300 text-black font-black text-base uppercase border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all"
          >
            START FULL PRACTICE EXAM NOW →
          </button>
        </div>
      )}

      {/* Active Exam Mode */}
      {examStarted && !examSubmitted && (
        <div className="space-y-6">
          {/* Exam Timer & Header Bar */}
          <div className="bg-slate-900 text-white border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="bg-amber-400 text-black font-black text-xs px-2.5 py-1 rounded border border-black uppercase">
                QUESTION {currentQIndex + 1} OF {questions.length}
              </span>
              <span className="font-extrabold text-xs text-slate-300 uppercase hidden sm:inline">
                DOMAIN: {currentQ.sc900Domain.toUpperCase()}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 font-mono font-black text-sm text-yellow-300 bg-black px-3 py-1.5 rounded-lg border border-slate-700">
                <Clock className="w-4 h-4 text-yellow-300 animate-pulse" />
                <span>TIME LEFT: {formatExamTime(secondsRemaining)}</span>
              </div>

              <button
                onClick={handleSubmitExam}
                className="px-4 py-1.5 bg-emerald-400 text-black font-black text-xs uppercase border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                SUBMIT EXAM
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Question Box */}
            <div className="lg:col-span-8 bg-white border-4 border-black rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
              <div className="flex items-center justify-between border-b-2 border-slate-200 pb-3">
                <span className="font-black text-xs bg-slate-100 text-black px-2.5 py-1 rounded border border-black uppercase">
                  {currentQ.difficulty} DIFFICULTY
                </span>

                <button
                  onClick={() => toggleFlag(currentQ.id)}
                  className={`flex items-center gap-1 font-black text-xs uppercase px-2.5 py-1 rounded border border-black ${
                    flaggedQuestions.includes(currentQ.id) ? 'bg-amber-300 text-black' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  📌 {flaggedQuestions.includes(currentQ.id) ? 'FLAGGED FOR REVIEW' : 'FLAG QUESTION'}
                </button>
              </div>

              <p className="font-black text-base sm:text-lg text-black leading-relaxed">
                {currentQ.question}
              </p>

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options.map((optText, optIdx) => {
                  const isSelected = userAnswers[currentQ.id] === optIdx;
                  return (
                    <div
                      key={optIdx}
                      onClick={() => handleSelectOption(optIdx)}
                      className={`border-3 border-black p-4 rounded-xl cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all flex items-start gap-3 ${
                        isSelected ? 'bg-amber-300 text-black font-black' : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-full border-2 border-black bg-white flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <p className="text-xs sm:text-sm font-extrabold">{optText}</p>
                    </div>
                  );
                })}
              </div>

              {/* Prev / Next */}
              <div className="flex items-center justify-between pt-4 border-t-2 border-black">
                <button
                  onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
                  disabled={currentQIndex === 0}
                  className="px-4 py-2 bg-slate-200 disabled:opacity-40 text-black font-black text-xs uppercase border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                >
                  ← PREVIOUS
                </button>

                <button
                  onClick={() => setCurrentQIndex(prev => Math.min(questions.length - 1, prev + 1))}
                  disabled={currentQIndex === questions.length - 1}
                  className="px-5 py-2 bg-cyan-400 disabled:opacity-40 text-black font-black text-xs uppercase border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                >
                  NEXT QUESTION →
                </button>
              </div>
            </div>

            {/* Question Matrix Sidebar */}
            <div className="lg:col-span-4 bg-white border-4 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4">
              <div className="flex items-center justify-between border-b-2 border-black pb-2">
                <span className="font-black text-xs text-black uppercase">
                  EXAM QUESTION MATRIX ({questions.length})
                </span>
                <span className="text-[10px] font-extrabold text-slate-500 uppercase">SCROLL FOR ALL</span>
              </div>

              <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 xl:grid-cols-8 gap-1.5 max-h-72 overflow-y-auto pr-1">
                {questions.map((q, idx) => {
                  const isAnswered = userAnswers[q.id] !== undefined;
                  const isFlagged = flaggedQuestions.includes(q.id);
                  const isCurrent = currentQIndex === idx;

                  let style = 'bg-slate-100 text-black border-slate-400 hover:bg-slate-200';
                  if (isCurrent) style = 'bg-cyan-300 text-black font-black border-black ring-2 ring-black';
                  else if (isAnswered) style = 'bg-emerald-300 text-black font-black border-black';
                  if (isFlagged) style += ' ring-2 ring-amber-500';

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQIndex(idx)}
                      className={`p-1.5 rounded-lg text-[11px] font-black border-2 text-center transition-all ${style}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t-2 border-slate-200 space-y-1 text-[11px] font-bold text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-emerald-300 border border-black rounded" />
                  <span>Answered ({Object.keys(userAnswers).length})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-slate-100 border border-slate-400 rounded" />
                  <span>Unanswered ({questions.length - Object.keys(userAnswers).length})</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Post-Exam Score Report */}
      {examSubmitted && (
        <div className="space-y-6">
          <div className={`border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center space-y-4 ${
            totalScorePct >= 70 ? 'bg-emerald-300' : 'bg-red-300'
          }`}>
            <span className="bg-black text-white font-black text-xs px-3 py-1 rounded uppercase">
              EXAM RESULTS REPORT
            </span>

            <h2 className="text-3xl sm:text-5xl font-black text-black uppercase">
              {totalScorePct >= 70 ? '🎉 CONGRATULATIONS! YOU PASSED!' : '⚠️ STUDY NEEDED - SCORE BELOW 70%'}
            </h2>

            <div className="text-6xl font-black text-black">
              {totalScorePct}% <span className="text-2xl font-bold">({totalScorePct * 10} / 1000)</span>
            </div>

            <p className="font-extrabold text-black text-sm max-w-xl mx-auto">
              {totalScorePct >= 70 
                ? 'Excellent work, Commander! You have demonstrated mastery across all Microsoft SC-900 domains.'
                : 'Review the detailed explanations below and replay chapter story missions to reinforce key concepts.'}
            </p>

            <button
              onClick={handleStartExam}
              className="px-6 py-3 bg-white text-black font-black text-sm uppercase border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              RETRACT PRACTICE EXAM
            </button>
          </div>

          {/* Domain Breakdown */}
          <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <h3 className="font-black text-lg text-black uppercase">SCORE BREAKDOWN BY SC-900 DOMAIN</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { domain: 'concepts', label: 'Domain 1: Concepts' },
                { domain: 'entra', label: 'Domain 2: Entra ID' },
                { domain: 'defender', label: 'Domain 3: Defender & Security' },
                { domain: 'purview', label: 'Domain 4: Purview & Compliance' },
              ].map(d => {
                const score = calculateDomainScore(d.domain);
                return (
                  <div key={d.domain} className="bg-slate-50 border-2 border-black p-4 rounded-xl text-center space-y-1">
                    <span className="font-black text-xs text-slate-500 uppercase block">{d.label}</span>
                    <span className={`text-2xl font-black ${score >= 70 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {score}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Question Review Breakdown */}
          <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-slate-200 pb-4">
              <div>
                <h3 className="font-black text-xl text-black uppercase">FULL QUESTION EXPLANATION REVIEW</h3>
                <p className="font-bold text-xs text-slate-600">Filter and search through all 120 unique SC-900 questions with detailed answer keys and explanations.</p>
              </div>

              {/* Search Bar */}
              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search review questions..."
                  value={reviewSearch}
                  onChange={(e) => setReviewSearch(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-black pl-9 pr-3 py-1.5 rounded-xl font-bold text-xs text-black"
                />
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-black">
              {[
                { id: 'all', label: `ALL (${questions.length})` },
                { id: 'incorrect', label: `INCORRECT (${questions.filter(q => userAnswers[q.id] !== q.correctAnswer).length})` },
                { id: 'flagged', label: `FLAGGED (${flaggedQuestions.length})` },
                { id: 'concepts', label: 'DOMAIN 1: CONCEPTS' },
                { id: 'entra', label: 'DOMAIN 2: ENTRA' },
                { id: 'defender', label: 'DOMAIN 3: DEFENDER' },
                { id: 'purview', label: 'DOMAIN 4: PURVIEW' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => {
                    setReviewFilter(f.id as typeof reviewFilter);
                    playSound('page');
                  }}
                  className={`px-3 py-1.5 rounded-lg border-2 border-black uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                    reviewFilter === f.id ? 'bg-amber-300 text-black transform -translate-y-0.5' : 'bg-white hover:bg-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="space-y-6">
              {questions
                .map((q, idx) => ({ q, originalIdx: idx }))
                .filter(({ q }) => {
                  const userAns = userAnswers[q.id];
                  const isCorrect = userAns === q.correctAnswer;
                  const isFlagged = flaggedQuestions.includes(q.id);

                  if (reviewFilter === 'incorrect' && isCorrect) return false;
                  if (reviewFilter === 'flagged' && !isFlagged) return false;
                  if (['concepts', 'entra', 'defender', 'purview'].includes(reviewFilter) && q.sc900Domain !== reviewFilter) return false;

                  if (reviewSearch.trim()) {
                    const term = reviewSearch.toLowerCase();
                    const matchQ = q.question.toLowerCase().includes(term);
                    const matchExp = q.explanation.toLowerCase().includes(term);
                    return matchQ || matchExp;
                  }

                  return true;
                })
                .map(({ q, originalIdx }) => {
                  const userAns = userAnswers[q.id];
                  const isCorrect = userAns === q.correctAnswer;
                  const isFlagged = flaggedQuestions.includes(q.id);

                  return (
                    <div key={q.id} className={`border-3 border-black p-5 rounded-2xl space-y-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                      isCorrect ? 'bg-emerald-50 border-emerald-600' : 'bg-red-50 border-red-600'
                    }`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-black text-xs uppercase bg-black text-white px-2.5 py-1 rounded">
                            Q{originalIdx + 1}: {q.sc900Domain.toUpperCase()}
                          </span>
                          {isFlagged && (
                            <span className="bg-amber-300 text-black border border-black font-black text-xs px-2 py-0.5 rounded">
                              📌 FLAGGED
                            </span>
                          )}
                        </div>
                        <span className={`font-black text-xs uppercase px-2.5 py-1 rounded border border-black ${
                          isCorrect ? 'bg-emerald-300 text-black' : 'bg-red-300 text-black'
                        }`}>
                          {isCorrect ? '✓ CORRECT' : '✗ INCORRECT'}
                        </span>
                      </div>

                      <p className="font-black text-sm text-black leading-relaxed">{q.question}</p>

                      <div className="space-y-1.5 text-xs font-bold">
                        {q.options.map((opt, oIdx) => (
                          <div key={oIdx} className={`p-2.5 rounded-lg border-2 ${
                            oIdx === q.correctAnswer 
                              ? 'bg-emerald-300 border-black font-black text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]' 
                              : oIdx === userAns ? 'bg-red-200 border-black text-black' : 'bg-white border-slate-300'
                          }`}>
                            <span className="font-black mr-1">{String.fromCharCode(65 + oIdx)}.</span> {opt}
                            {oIdx === q.correctAnswer && <span className="ml-2 font-black text-emerald-900">(CORRECT ANSWER)</span>}
                            {oIdx === userAns && oIdx !== q.correctAnswer && <span className="ml-2 font-black text-red-900">(YOUR SELECTION)</span>}
                          </div>
                        ))}
                      </div>

                      <div className="bg-white border-2 border-black p-3.5 rounded-xl text-xs font-extrabold text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        <span className="font-black text-purple-800 uppercase block mb-1">DEEP EXPLANATION & EXAM NUGGET:</span>
                        {q.explanation}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
