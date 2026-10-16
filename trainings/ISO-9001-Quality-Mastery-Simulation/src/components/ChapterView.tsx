import React, { useState } from 'react';
import { Chapter } from '../types';
import { ComicPanel } from './ComicPanel';
import { CheckCircle2, XCircle, ChevronRight, ChevronLeft, Award, HelpCircle, ArrowRight } from 'lucide-react';
import { playSuccessChime, playErrorBuzzer, playComicPop } from '../utils/audio';

interface ChapterViewProps {
  chapters: Chapter[];
  currentChapterId: number;
  onSelectChapter: (id: number) => void;
  completedChapterIds: number[];
  onCompleteChapter: (chapterId: number, score: number) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapters,
  currentChapterId,
  onSelectChapter,
  completedChapterIds,
  onCompleteChapter,
}) => {
  const chapter = chapters.find((c) => c.id === currentChapterId) || chapters[0];

  // Quiz State
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  // Exercise State (Policy Builder / Matching / Risk)
  const [policySelected, setPolicySelected] = useState<number[]>([]);
  const [policyValidated, setPolicyValidated] = useState<boolean>(false);

  // Handle quiz option click
  const handleSelectOption = (questionId: string, optionId: string) => {
    if (submittedQuiz) return;
    setUserAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    playComicPop();
  };

  const handleGradeQuiz = () => {
    let correctCount = 0;
    chapter.quiz.forEach((q) => {
      const selected = userAnswers[q.id];
      const correctOption = q.options.find((o) => o.isCorrect);
      if (selected && correctOption && selected === correctOption.id) {
        correctCount++;
      }
    });

    const scorePct = Math.round((correctCount / chapter.quiz.length) * 100);
    setQuizScore(scorePct);
    setSubmittedQuiz(true);

    if (scorePct >= 66) {
      playSuccessChime();
      onCompleteChapter(chapter.id, scorePct);
    } else {
      playErrorBuzzer();
    }
  };

  const handleNextChapter = () => {
    if (currentChapterId < chapters.length) {
      setSubmittedQuiz(false);
      setUserAnswers({});
      onSelectChapter(currentChapterId + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevChapter = () => {
    if (currentChapterId > 1) {
      setSubmittedQuiz(false);
      setUserAnswers({});
      onSelectChapter(currentChapterId - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-8">
      {/* Chapter Navigation Header Pills */}
      <div className="bg-white p-3 rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between gap-2 overflow-x-auto">
        {chapters.map((c) => {
          const isCurrent = c.id === currentChapterId;
          const isDone = completedChapterIds.includes(c.id);
          return (
            <button
              key={c.id}
              onClick={() => {
                setSubmittedQuiz(false);
                setUserAnswers({});
                onSelectChapter(c.id);
              }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap border-2 ${
                isCurrent
                  ? 'bg-amber-300 text-black border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] scale-105'
                  : isDone
                  ? 'bg-emerald-100 text-emerald-900 border-emerald-800'
                  : 'bg-gray-100 text-gray-700 border-gray-400 hover:bg-gray-200'
              }`}
            >
              {isDone ? '✅' : `Ch ${c.id}`}
              <span className="hidden sm:inline">: Clause {c.clause}</span>
            </button>
          );
        })}
      </div>

      {/* Main Chapter Banner */}
      <div className="bg-amber-400 p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-block bg-black text-amber-300 font-mono font-black text-xs uppercase px-3 py-1 rounded-md border border-black mb-2">
              CHAPTER {chapter.id} of 8 • CLAUSE {chapter.clause}
            </div>
            <h2 className="text-2xl md:text-4xl font-black text-black tracking-tight leading-tight uppercase">
              {chapter.title}
            </h2>
            <p className="text-base md:text-lg font-bold text-gray-900 mt-1">
              {chapter.subtitle}
            </p>
          </div>
          <div className="bg-white p-4 rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3">
            <span className="text-2xl">⏱️</span>
            <div>
              <p className="text-xs font-bold text-gray-600">Estimated Duration</p>
              <p className="font-black text-sm text-black">{chapter.estimatedMinutes} Minutes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Comic Panel Story Sequence */}
      <section className="space-y-4">
        <h3 className="font-black text-xl text-black uppercase tracking-wider flex items-center gap-2">
          <span>🎬</span> COMIC SCENARIO & DIALOGUE
        </h3>
        {chapter.comicPanels.map((panel) => (
          <ComicPanel key={panel.id} panel={panel} />
        ))}
      </section>

      {/* Theory & Clause Analysis */}
      <section className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
        <h3 className="font-black text-2xl text-black uppercase tracking-wider flex items-center gap-2">
          <span>📖</span> ISO 9001 CLAUSE ANALYSIS & THEORY
        </h3>

        <div className="grid grid-cols-1 gap-6">
          {chapter.theorySections.map((sec, idx) => (
            <div
              key={idx}
              className="bg-slate-50 p-5 rounded-2xl border-2 border-black space-y-3"
            >
              <h4 className="font-black text-lg text-black">{sec.heading}</h4>
              <p className="text-sm md:text-base text-gray-800 leading-relaxed font-normal">
                {sec.content}
              </p>

              {sec.bulletPoints && (
                <ul className="space-y-1.5 pl-2">
                  {sec.bulletPoints.map((bp, bidx) => (
                    <li key={bidx} className="flex items-start gap-2 text-xs md:text-sm text-gray-900 font-medium">
                      <span className="text-amber-500 font-bold">▶</span>
                      <span>{bp}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.isoClauseReference && (
                <div className="bg-cyan-100 border-2 border-black p-2.5 rounded-xl font-mono text-xs font-bold text-cyan-900 flex items-center gap-2">
                  <span>📜 REFERENCE:</span>
                  <span>{sec.isoClauseReference}</span>
                </div>
              )}

              {sec.comicTip && (
                <div className="bg-rose-100 border-2 border-black p-2.5 rounded-xl text-xs font-bold text-rose-900 flex items-center gap-2">
                  <span>🦸 INSPECTOR NOVA TIP:</span>
                  <span>{sec.comicTip}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Exercise Section */}
      {chapter.interactiveExercise && (
        <section className="bg-cyan-300 p-6 md:p-8 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🧩</span>
            <div>
              <h3 className="font-black text-xl text-black uppercase">
                INTERACTIVE LAB: {chapter.interactiveExercise.title}
              </h3>
              <p className="text-xs font-bold text-gray-800">
                {chapter.interactiveExercise.instruction}
              </p>
            </div>
          </div>

          {/* Exercise Content: Policy Builder */}
          {chapter.interactiveExercise.type === 'policy_builder' && (
            <div className="bg-white p-5 rounded-2xl border-3 border-black space-y-4">
              <p className="text-sm font-bold text-gray-900">
                Check all items that MUST be included in an ISO 5.2 Quality Policy:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {chapter.interactiveExercise.data.map((item: any, i: number) => {
                  const isChecked = policySelected.includes(i);
                  return (
                    <button
                      key={i}
                      onClick={() => {
                        playComicPop();
                        setPolicySelected((prev) =>
                          isChecked ? prev.filter((x) => x !== i) : [...prev, i]
                        );
                      }}
                      className={`p-3 rounded-xl border-2 border-black text-left text-xs md:text-sm font-bold transition-all ${
                        isChecked
                          ? 'bg-amber-300 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                          : 'bg-slate-100 text-gray-700 hover:bg-slate-200'
                      }`}
                    >
                      {isChecked ? '☑️ ' : '⬜ '} {item.text}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => {
                  setPolicyValidated(true);
                  playSuccessChime();
                }}
                className="px-4 py-2 bg-black text-amber-300 font-black text-xs uppercase rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:scale-105 transition-transform"
              >
                Validate Policy Composition
              </button>

              {policyValidated && (
                <div className="bg-emerald-100 border-2 border-black p-4 rounded-xl text-xs md:text-sm text-emerald-900 font-bold space-y-1">
                  <p>🎉 Excellent! Clause 5.2 explicitly requires customer satisfaction, compliance commitments, and continual improvement!</p>
                </div>
              )}
            </div>
          )}

          {/* Scenario Decision or Matching */}
          {(chapter.interactiveExercise.type === 'scenario_decision' ||
            chapter.interactiveExercise.type === 'clause_matching' ||
            chapter.interactiveExercise.type === 'risk_matrix') && (
            <div className="bg-white p-5 rounded-2xl border-3 border-black space-y-3">
              <div className="grid grid-cols-1 gap-3">
                {chapter.interactiveExercise.data.map((item: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-3 bg-amber-50 rounded-xl border-2 border-black flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <span className="font-bold text-xs md:text-sm text-gray-900">
                      {item.label || item.hazard || item.phase}
                    </span>
                    <span className="font-mono font-black text-xs bg-black text-yellow-300 px-2.5 py-1 rounded-md border border-black self-start sm:self-auto">
                      {item.correctCategory || item.action || item.targetClauses?.join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Chapter Mastery Quiz */}
      <section className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
        <div className="flex items-center justify-between border-b-4 border-black pb-4">
          <h3 className="font-black text-2xl text-black uppercase tracking-wider flex items-center gap-2">
            <span>🎯</span> CHAPTER {chapter.id} MASTERY QUIZ
          </h3>
          <span className="font-mono font-black text-xs bg-amber-300 px-3 py-1 rounded-lg border-2 border-black">
            {chapter.quiz.length} QUESTIONS
          </span>
        </div>

        <div className="space-y-6">
          {chapter.quiz.map((q, qidx) => {
            const selectedOptId = userAnswers[q.id];
            return (
              <div
                key={q.id}
                className="bg-slate-50 p-5 md:p-6 rounded-2xl border-3 border-black space-y-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-black text-base md:text-lg text-black leading-snug">
                    {qidx + 1}. {q.question}
                  </h4>
                  {q.clauseRef && (
                    <span className="font-mono text-[10px] bg-black text-cyan-300 font-bold px-2 py-0.5 rounded border border-black">
                      Ref: {q.clauseRef}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {q.options.map((opt) => {
                    const isSelected = selectedOptId === opt.id;
                    let btnStyle = 'bg-white text-gray-800 border-gray-300 hover:bg-amber-50';

                    if (submittedQuiz) {
                      if (opt.isCorrect) {
                        btnStyle = 'bg-emerald-300 text-black border-black font-black';
                      } else if (isSelected && !opt.isCorrect) {
                        btnStyle = 'bg-rose-300 text-black border-black line-through font-bold';
                      }
                    } else if (isSelected) {
                      btnStyle = 'bg-amber-300 text-black border-black font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]';
                    }

                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectOption(q.id, opt.id)}
                        disabled={submittedQuiz}
                        className={`w-full text-left p-3.5 rounded-xl border-2 text-xs md:text-sm transition-all flex items-start gap-3 ${btnStyle}`}
                      >
                        <span className="font-mono font-black uppercase text-xs">
                          [{opt.id}]
                        </span>
                        <span className="flex-1">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Card upon submission */}
                {submittedQuiz && (
                  <div className="bg-amber-100 border-2 border-black p-3.5 rounded-xl text-xs font-semibold text-gray-900 space-y-1">
                    <p className="font-black text-black text-xs uppercase">💡 EXPLANATION:</p>
                    <p>{q.options.find((o) => o.isCorrect)?.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Submit Quiz Action */}
        {!submittedQuiz ? (
          <button
            onClick={handleGradeQuiz}
            disabled={Object.keys(userAnswers).length < chapter.quiz.length}
            className={`w-full py-4 rounded-2xl font-black text-base uppercase tracking-wider border-3 border-black transition-transform ${
              Object.keys(userAnswers).length >= chapter.quiz.length
                ? 'bg-amber-400 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-[1.01]'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed border-gray-400'
            }`}
          >
            Submit Quiz Answers ({Object.keys(userAnswers).length}/{chapter.quiz.length})
          </button>
        ) : (
          <div className="bg-black text-white p-6 rounded-2xl border-4 border-black space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-amber-400 uppercase">Quiz Results</p>
                <h4 className="text-2xl font-black text-white">
                  Score: {quizScore}% {quizScore >= 66 ? '🎉 PASSED!' : '❌ RETRY REQUIRED'}
                </h4>
              </div>
              <div className="text-3xl font-black text-amber-300">{quizScore}%</div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => {
                  setSubmittedQuiz(false);
                  setUserAnswers({});
                }}
                className="w-full sm:w-auto px-5 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs uppercase rounded-xl border border-white"
              >
                Retry Quiz
              </button>

              {currentChapterId < chapters.length && quizScore >= 66 && (
                <button
                  onClick={handleNextChapter}
                  className="w-full sm:w-auto px-6 py-2.5 bg-amber-400 text-black font-black text-xs uppercase rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] hover:scale-105 transition-transform flex items-center justify-center gap-2"
                >
                  <span>Proceed to Chapter {currentChapterId + 1}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Prev / Next Bottom Nav */}
      <div className="flex items-center justify-between pt-4">
        <button
          onClick={handlePrevChapter}
          disabled={currentChapterId <= 1}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs uppercase border-2 border-black ${
            currentChapterId > 1
              ? 'bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-amber-100'
              : 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Chapter</span>
        </button>

        <span className="font-mono text-xs font-bold text-gray-700">
          Chapter {currentChapterId} of {chapters.length}
        </span>

        <button
          onClick={handleNextChapter}
          disabled={currentChapterId >= chapters.length}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs uppercase border-2 border-black ${
            currentChapterId < chapters.length
              ? 'bg-amber-400 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:scale-105'
              : 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
          }`}
        >
          <span>Next Chapter</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
