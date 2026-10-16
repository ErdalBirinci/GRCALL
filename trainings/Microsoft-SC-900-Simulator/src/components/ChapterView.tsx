import React, { useState } from 'react';
import { Chapter } from '../types';
import { ComicPanel } from './ComicPanel';
import { CheckCircle2, HelpCircle, ArrowLeft, ArrowRight, Award, Zap, Lightbulb } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ChapterViewProps {
  chapter: Chapter;
  onCompleteChapter: (chapterId: number, xpReward: number) => void;
  onBackToChaptersList: () => void;
  playSound: (type: 'page' | 'sfx' | 'correct') => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  onCompleteChapter,
  onBackToChaptersList,
  playSound
}) => {
  const [panelIndex, setPanelIndex] = useState(0);
  const [inDecisionNode, setInDecisionNode] = useState(false);
  const [selectedDecisionOpt, setSelectedDecisionOpt] = useState<string | null>(null);

  const [inQuizMode, setInQuizMode] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentPanel = chapter.panels[panelIndex];

  const handleNextPanel = () => {
    if (panelIndex < chapter.panels.length - 1) {
      setPanelIndex(prev => prev + 1);
    } else if (chapter.decisionNode && !inDecisionNode) {
      setInDecisionNode(true);
    } else {
      setInQuizMode(true);
    }
  };

  const handlePrevPanel = () => {
    if (inQuizMode) {
      setInQuizMode(false);
    } else if (inDecisionNode) {
      setInDecisionNode(false);
    } else if (panelIndex > 0) {
      setPanelIndex(prev => prev - 1);
    }
  };

  const handleSelectDecision = (optionId: string) => {
    setSelectedDecisionOpt(optionId);
    const opt = chapter.decisionNode?.options.find(o => o.id === optionId);
    if (opt?.isCorrect) {
      playSound('correct');
    } else {
      playSound('sfx');
    }
  };

  const handleQuizAnswer = (qId: string, idx: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [qId]: idx }));
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    let correctCount = 0;
    chapter.quizQuestions.forEach(q => {
      if (quizAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });

    const isPassed = correctCount >= Math.ceil(chapter.quizQuestions.length * 0.6);
    if (isPassed) {
      playSound('correct');
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      setIsFinished(true);
      onCompleteChapter(chapter.id, 200 + correctCount * 50);
    } else {
      playSound('sfx');
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Header & Chapter Title */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <button
          onClick={onBackToChaptersList}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-black font-black text-xs uppercase border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ALL CHAPTERS</span>
        </button>

        <div className="text-center sm:text-right">
          <span className="font-black text-xs bg-amber-300 text-black px-2 py-0.5 rounded border border-black uppercase">
            {chapter.sc900Domain.toUpperCase()} DOMAIN ({chapter.domainPercentage})
          </span>
          <h2 className="font-black text-lg sm:text-xl text-black uppercase mt-1">
            {chapter.title}
          </h2>
        </div>
      </div>

      {/* Main Chapter Content Switcher */}
      {!inDecisionNode && !inQuizMode && (
        <ComicPanel
          panel={currentPanel}
          panelIndex={panelIndex}
          totalPanels={chapter.panels.length}
          onNext={handleNextPanel}
          onPrev={handlePrevPanel}
          playSound={playSound}
        />
      )}

      {/* Interactive Scenario / Decision Node */}
      {inDecisionNode && !inQuizMode && chapter.decisionNode && (
        <div className="bg-white border-4 border-black rounded-2xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex items-center gap-2">
            <span className="bg-red-500 text-white font-black text-xs px-3 py-1 rounded-md border-2 border-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              CRITICAL DECISION NODE
            </span>
            <span className="font-black text-xs text-slate-500 uppercase">
              {chapter.decisionNode.title}
            </span>
          </div>

          <div className="bg-amber-50 border-3 border-black p-5 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2">
            <h3 className="font-black text-lg text-black uppercase">TACTICAL SCENARIO</h3>
            <p className="font-extrabold text-base text-black leading-relaxed">
              {chapter.decisionNode.scenarioText}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-3">
            <span className="font-black text-xs text-black uppercase block">SELECT YOUR COMMAND RESPONSE:</span>
            {chapter.decisionNode.options.map(opt => {
              const isSelected = selectedDecisionOpt === opt.id;
              return (
                <div
                  key={opt.id}
                  onClick={() => handleSelectDecision(opt.id)}
                  className={`border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all ${
                    isSelected
                      ? opt.isCorrect
                        ? 'bg-emerald-100 border-emerald-600 ring-2 ring-emerald-500'
                        : 'bg-red-100 border-red-600 ring-2 ring-red-500'
                      : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  <p className="font-extrabold text-sm sm:text-base text-black">
                    {opt.text}
                  </p>

                  {isSelected && (
                    <div className={`mt-3 pt-3 border-t-2 border-black text-xs font-black ${
                      opt.isCorrect ? 'text-emerald-900' : 'text-red-900'
                    }`}>
                      <p>{opt.explanation}</p>
                      {opt.isCorrect && (
                        <div className="mt-2 inline-flex items-center gap-1 bg-emerald-400 text-black px-2 py-0.5 rounded border border-black uppercase">
                          <Zap className="w-3.5 h-3.5 fill-black" />
                          <span>+{opt.xpReward} XP GAINED!</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-black">
            <button
              onClick={handlePrevPanel}
              className="px-4 py-2 bg-slate-200 text-black font-black text-sm uppercase border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              ← BACK TO PANELS
            </button>

            <button
              onClick={() => setInQuizMode(true)}
              disabled={!selectedDecisionOpt}
              className="px-5 py-2.5 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 text-black font-black text-sm uppercase border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
            >
              CONTINUE TO QUIZ →
            </button>
          </div>
        </div>
      )}

      {/* Chapter Quiz Mode */}
      {inQuizMode && (
        <div className="bg-white border-4 border-black rounded-2xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <span className="bg-purple-400 text-white font-black text-xs px-3 py-1 rounded-md border-2 border-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              CHAPTER KNOWLEDGE CHECK
            </span>
            <span className="font-black text-xs text-slate-600 uppercase">
              {chapter.quizQuestions.length} EXAM QUESTIONS
            </span>
          </div>

          <div className="space-y-6">
            {chapter.quizQuestions.map((q, qIndex) => {
              const selectedIdx = quizAnswers[q.id];
              return (
                <div key={q.id} className="bg-slate-50 border-3 border-black p-5 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-3">
                  <p className="font-black text-base text-black">
                    Q{qIndex + 1}: {q.question}
                  </p>

                  <div className="space-y-2">
                    {q.options.map((optText, optIdx) => {
                      const isSelected = selectedIdx === optIdx;
                      const isCorrectOpt = optIdx === q.correctIndex;

                      let btnStyle = 'bg-white text-black border-2 border-black hover:bg-slate-100';
                      if (quizSubmitted) {
                        if (isCorrectOpt) {
                          btnStyle = 'bg-emerald-300 text-black border-2 border-black font-black';
                        } else if (isSelected && !isCorrectOpt) {
                          btnStyle = 'bg-red-200 text-black border-2 border-black';
                        }
                      } else if (isSelected) {
                        btnStyle = 'bg-amber-300 text-black border-2 border-black font-black';
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleQuizAnswer(q.id, optIdx)}
                          className={`w-full text-left p-3 rounded-lg text-xs sm:text-sm transition-all shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${btnStyle}`}
                        >
                          <span className="font-black mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                          <span>{optText}</span>
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="mt-3 bg-white border-2 border-black p-3 rounded-lg text-xs font-bold text-slate-800">
                      <span className="font-black uppercase text-purple-700 block mb-1">EXPLANATION:</span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-black">
            <button
              onClick={() => setInQuizMode(false)}
              className="px-4 py-2 bg-slate-200 text-black font-black text-sm uppercase border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              ← REVIEW SCENARIO
            </button>

            {!quizSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(quizAnswers).length < chapter.quizQuestions.length}
                className="px-6 py-3 bg-emerald-400 hover:bg-emerald-300 disabled:opacity-40 text-black font-black text-sm uppercase border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                SUBMIT ANSWERS
              </button>
            ) : (
              <button
                onClick={onBackToChaptersList}
                className="px-6 py-3 bg-amber-300 hover:bg-amber-200 text-black font-black text-sm uppercase border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                COMPLETE MISSIONS & RETURN →
              </button>
            )}
          </div>
        </div>
      )}

      {/* Key Takeaways Card */}
      <div className="bg-cyan-50 border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-2">
        <h4 className="font-black text-sm text-black uppercase flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-black" />
          <span>CHAPTER TAKEAWAYS RECAP</span>
        </h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold text-slate-800">
          {chapter.keyTakeaways.map((takeaway, tIdx) => (
            <li key={tIdx} className="flex items-start gap-1.5">
              <span className="text-cyan-600 font-black">✓</span>
              <span>{takeaway}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
