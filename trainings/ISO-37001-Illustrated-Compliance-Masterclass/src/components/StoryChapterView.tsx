import React, { useState } from 'react';
import { ChapterData, ScenarioData } from '../types';
import { ChevronLeft, ChevronRight, ArrowRight, Shield, Award, AlertTriangle, CheckCircle2, BookOpen } from 'lucide-react';

interface StoryChapterViewProps {
  chapter: ChapterData;
  onBackToList: () => void;
  onCompleteChapter: (chapterId: number, score: number) => void;
}

export const StoryChapterView: React.FC<StoryChapterViewProps> = ({
  chapter,
  onBackToList,
  onCompleteChapter
}) => {
  const [currentPanelIndex, setCurrentPanelIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'panels' | 'scenarios' | 'quiz' | 'result'>('panels');
  
  // Scenarios state (looping through all scenarios in chapter.scenarios)
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({});
  const [scenarioAnswered, setScenarioAnswered] = useState<Record<string, boolean>>({});

  // Quiz state
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const panels = chapter.panels;
  const currentPanel = panels[currentPanelIndex];

  const handleNextPanel = () => {
    if (currentPanelIndex < panels.length - 1) {
      setCurrentPanelIndex(prev => prev + 1);
    } else {
      setViewMode('scenarios');
    }
  };

  const handlePrevPanel = () => {
    if (currentPanelIndex > 0) {
      setCurrentPanelIndex(prev => prev - 1);
    }
  };

  const handleScenarioSubmit = (scenarioId: string, choiceId: string) => {
    setSelectedChoices(prev => ({ ...prev, [scenarioId]: choiceId }));
    setScenarioAnswered(prev => ({ ...prev, [scenarioId]: true }));
  };

  const handleNextScenarioOrQuiz = () => {
    if (currentScenarioIndex < chapter.scenarios.length - 1) {
      setCurrentScenarioIndex(prev => prev + 1);
    } else {
      setViewMode('quiz');
    }
  };

  const handleQuizAnswer = (optionIdx: number) => {
    if (quizSubmitted) return;
    setSelectedQuizOption(optionIdx);
  };

  const handleQuizSubmitAnswer = () => {
    if (selectedQuizOption === null) return;
    const currentQ = chapter.quiz[currentQuizIndex];
    if (selectedQuizOption === currentQ.correctIndex) {
      setQuizScore(prev => prev + Math.round(200 / chapter.quiz.length));
    }
    setQuizSubmitted(true);
  };

  const handleNextQuizQuestion = () => {
    if (currentQuizIndex < chapter.quiz.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedQuizOption(null);
      setQuizSubmitted(false);
    } else {
      const totalScore = 100 + quizScore;
      setViewMode('result');
      onCompleteChapter(chapter.id, totalScore);
    }
  };

  const currentScenario: ScenarioData = chapter.scenarios[currentScenarioIndex];
  const isScenarioAnswered = scenarioAnswered[currentScenario?.id] || false;
  const currentChoiceId = selectedChoices[currentScenario?.id];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 halftone-bg min-h-screen">
      
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-2xl story-border shadow-md">
        <button
          onClick={onBackToList}
          className="flex items-center gap-1.5 font-black text-sm bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl story-button cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Exit to Chapters
        </button>

        <div className="text-center">
          <span className="text-xs font-black bg-yellow-400 px-2.5 py-1 rounded story-border-sm uppercase">
            Chapter {chapter.id} of 7
          </span>
          <h2 className="text-sm font-black text-slate-900 mt-1 hidden sm:block">
            {chapter.title}
          </h2>
        </div>

        <div className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200">
          {chapter.isoClause}
        </div>
      </div>

      {/* VIEW MODE 1: STORY PANELS */}
      {viewMode === 'panels' && (
        <div className="space-y-6">
          
          <div className={`story-border rounded-3xl p-6 md:p-10 ${currentPanel.bgTint || 'bg-white'} relative overflow-hidden shadow-2xl transition-all duration-300 min-h-[380px] flex flex-col justify-between`}>
            
            {currentPanel.soundEffect && (
              <div className="absolute top-6 right-6 bg-red-600 text-yellow-300 text-lg md:text-2xl font-black px-4 py-2 rounded-2xl story-border-sm rotate-6 animate-bounce-slow shadow-lg tracking-widest z-10">
                {currentPanel.soundEffect}
              </div>
            )}

            <div className="flex items-center gap-3 mb-6">
              <div className={`${currentPanel.avatarBg} w-12 h-12 rounded-2xl story-border-sm flex items-center justify-center text-white shadow-md`}>
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Speaker</span>
                <h3 className="text-lg font-black text-slate-900">{currentPanel.speaker}</h3>
              </div>
            </div>

            <div className="speech-bubble p-6 md:p-8 my-4 relative">
              <p className="text-slate-900 text-lg md:text-xl font-bold leading-relaxed">
                "{currentPanel.text}"
              </p>
            </div>

            <div className="flex items-center justify-between pt-6 border-t-2 border-slate-200 mt-6">
              <button
                onClick={handlePrevPanel}
                disabled={currentPanelIndex === 0}
                className={`flex items-center gap-1 px-4 py-2 rounded-xl font-black text-sm uppercase cursor-pointer ${
                  currentPanelIndex === 0
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-2 border-slate-300'
                    : 'bg-white hover:bg-slate-100 text-slate-900 story-button'
                }`}
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>

              <div className="text-xs font-black text-slate-600">
                Story Panel {currentPanelIndex + 1} of {panels.length}
              </div>

              <button
                onClick={handleNextPanel}
                className="flex items-center gap-1 px-6 py-2.5 rounded-xl font-black text-sm uppercase bg-yellow-400 hover:bg-yellow-500 text-slate-900 story-button cursor-pointer"
              >
                {currentPanelIndex === panels.length - 1 ? 'Start Branching Scenarios' : 'Next Panel'} <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          <div className="flex justify-center gap-2">
            {panels.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPanelIndex(idx)}
                className={`h-3 rounded-full transition-all cursor-pointer ${
                  idx === currentPanelIndex ? 'w-8 bg-yellow-400 story-border-sm' : 'w-3 bg-slate-300'
                }`}
                title={`Jump to panel ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      )}

      {/* VIEW MODE 2: INTERACTIVE SCENARIOS (4 per chapter) */}
      {viewMode === 'scenarios' && currentScenario && (
        <div className="bg-white story-border rounded-3xl p-6 md:p-10 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="inline-flex items-center gap-2 bg-amber-400 text-slate-900 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider story-border-sm">
              <AlertTriangle className="w-4 h-4" /> Scenario {currentScenarioIndex + 1} of {chapter.scenarios.length}
            </div>
            <span className="text-xs font-bold text-indigo-700">
              ISO Clause: {chapter.isoClause}
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-2">
            {currentScenario.title}
          </h2>
          <p className="text-sm font-bold text-indigo-700 mb-6">
            {currentScenario.subtitle}
          </p>

          <div className="bg-slate-50 story-border-sm rounded-2xl p-5 mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-black text-slate-900">{currentScenario.characterName}</span>
              <span className="text-xs bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-bold">{currentScenario.characterRole}</span>
            </div>
            <p className="text-slate-800 text-base font-medium leading-relaxed">
              "{currentScenario.situation}"
            </p>
          </div>

          {!isScenarioAnswered ? (
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-700 uppercase tracking-wider mb-3">
                Choose your compliance action:
              </h3>
              {currentScenario.choices.map((choice) => (
                <button
                  key={choice.id}
                  onClick={() => handleScenarioSubmit(currentScenario.id, choice.id)}
                  className="w-full text-left p-5 rounded-2xl bg-white hover:bg-amber-50 story-border-sm transition-all font-bold text-slate-900 flex items-start gap-4 group cursor-pointer"
                >
                  <div className="bg-yellow-400 text-slate-900 w-8 h-8 rounded-xl story-border-sm flex items-center justify-center font-black shrink-0 group-hover:scale-110 transition-transform">
                    →
                  </div>
                  <span className="text-base leading-snug">{choice.text}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {(() => {
                const chosen = currentScenario.choices.find(c => c.id === currentChoiceId)!;
                return (
                  <div className={`story-border rounded-2xl p-6 ${chosen.isCompliant ? 'bg-emerald-50 border-emerald-900' : 'bg-rose-50 border-rose-900'}`}>
                    <div className="flex items-center gap-2 mb-3">
                      {chosen.isCompliant ? (
                        <div className="bg-emerald-600 text-white p-2 rounded-xl story-border-sm">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                      ) : (
                        <div className="bg-rose-600 text-white p-2 rounded-xl story-border-sm">
                          <AlertTriangle className="w-6 h-6" />
                        </div>
                      )}
                      <div>
                        <span className={`text-xs font-black uppercase px-2.5 py-1 rounded story-border-sm ${chosen.isCompliant ? 'bg-emerald-200 text-emerald-900' : 'bg-rose-200 text-rose-900'}`}>
                          {chosen.isCompliant ? 'Compliant Decision!' : 'Non-Compliant Decision!'}
                        </span>
                        <h4 className="text-lg font-black text-slate-900 mt-1">
                          {chosen.clauseReference}
                        </h4>
                      </div>
                    </div>

                    <p className="text-slate-800 font-medium text-base mb-4 leading-relaxed">
                      {chosen.feedback}
                    </p>

                    <div className="flex items-center gap-4 text-sm font-black">
                      <span className={chosen.complianceScoreImpact > 0 ? 'text-emerald-700' : 'text-rose-700'}>
                        Compliance Impact: {chosen.complianceScoreImpact > 0 ? `+${chosen.complianceScoreImpact}` : chosen.complianceScoreImpact} pts
                      </span>
                    </div>
                  </div>
                );
              })()}

              <button
                onClick={handleNextScenarioOrQuiz}
                className="w-full py-4 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black rounded-2xl story-button uppercase tracking-wider text-base flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                {currentScenarioIndex < chapter.scenarios.length - 1 ? 'Next Scenario Dilemma' : 'Proceed to Chapter Quiz'} <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

        </div>
      )}

      {/* VIEW MODE 3: CHAPTER QUIZ */}
      {viewMode === 'quiz' && (
        <div className="bg-white story-border rounded-3xl p-6 md:p-10 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <span className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider story-border-sm">
              ISO 37001 Knowledge Check ({currentQuizIndex + 1}/{chapter.quiz.length})
            </span>
            <span className="text-xs font-bold text-slate-500">
              Score: {quizScore} pts
            </span>
          </div>

          {(() => {
            const currentQ = chapter.quiz[currentQuizIndex];
            return (
              <div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-6 leading-snug">
                  {currentQ.question}
                </h3>

                <div className="space-y-3 mb-8">
                  {currentQ.options.map((option, idx) => {
                    let btnStyle = "bg-white hover:bg-amber-50 text-slate-900 cursor-pointer";
                    if (quizSubmitted) {
                      if (idx === currentQ.correctIndex) {
                        btnStyle = "bg-emerald-200 border-emerald-900 text-emerald-900 font-black cursor-default";
                      } else if (idx === selectedQuizOption) {
                        btnStyle = "bg-rose-200 border-rose-900 text-rose-900 cursor-default";
                      }
                    } else if (selectedQuizOption === idx) {
                      btnStyle = "bg-yellow-200 border-slate-900 text-slate-900 font-black cursor-pointer";
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleQuizAnswer(idx)}
                        disabled={quizSubmitted}
                        className={`w-full text-left p-4 rounded-2xl story-border-sm transition-all font-bold text-sm md:text-base flex items-center gap-4 ${btnStyle}`}
                      >
                        <div className="w-8 h-8 rounded-xl bg-slate-900 text-yellow-300 font-black flex items-center justify-center shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </div>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className="bg-slate-50 story-border-sm rounded-2xl p-5 mb-6">
                    <span className="text-xs font-black text-indigo-700 bg-indigo-100 px-2.5 py-1 rounded">
                      {currentQ.clause}
                    </span>
                    <p className="text-slate-800 text-sm font-medium mt-2 leading-relaxed">
                      {currentQ.explanation}
                    </p>
                  </div>
                )}

                <div className="flex justify-end">
                  {!quizSubmitted ? (
                    <button
                      onClick={handleQuizSubmitAnswer}
                      disabled={selectedQuizOption === null}
                      className={`px-6 py-3 rounded-xl font-black uppercase text-sm tracking-wider ${
                        selectedQuizOption === null
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-2 border-slate-300'
                          : 'bg-yellow-400 hover:bg-yellow-500 text-slate-900 story-button cursor-pointer'
                      }`}
                    >
                      Submit Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuizQuestion}
                      className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl story-button uppercase text-sm tracking-wider flex items-center gap-2 cursor-pointer"
                    >
                      {currentQuizIndex < chapter.quiz.length - 1 ? 'Next Question' : 'Complete Chapter'} <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })()}

        </div>
      )}

      {/* VIEW MODE 4: CHAPTER RESULT */}
      {viewMode === 'result' && (
        <div className="bg-emerald-100 story-border rounded-3xl p-8 md:p-12 text-center shadow-2xl">
          <div className="bg-yellow-400 w-20 h-20 rounded-3xl story-border mx-auto flex items-center justify-center mb-6 shadow-lg animate-bounce-slow">
            <Award className="w-10 h-10 text-slate-900" />
          </div>

          <span className="bg-red-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider story-border-sm">
            Chapter {chapter.id} Mastered!
          </span>

          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-3 mb-2">
            Fantastic Compliance Work!
          </h2>
          <p className="text-slate-700 font-medium max-w-md mx-auto mb-8 text-base">
            You successfully navigated all 4 branching scenarios, completed the ISO 37001 exam questions, and earned the <strong className="text-slate-900">{chapter.badgeReward.name}</strong> badge!
          </p>

          <div className="bg-white story-border-sm rounded-2xl p-6 max-w-sm mx-auto mb-8 shadow-sm">
            <span className="text-xs font-black text-slate-500 uppercase">Badge Unlocked</span>
            <h4 className="text-lg font-black text-slate-900 mt-1">{chapter.badgeReward.name}</h4>
            <p className="text-xs text-slate-600 mt-1">{chapter.badgeReward.description}</p>
          </div>

          <button
            onClick={onBackToList}
            className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black px-8 py-4 rounded-2xl story-button text-base uppercase tracking-wider inline-flex items-center gap-2 shadow-lg cursor-pointer"
          >
            Return to Chapter Map <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

    </div>
  );
};
