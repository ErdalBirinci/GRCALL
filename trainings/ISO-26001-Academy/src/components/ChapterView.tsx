import React, { useState } from 'react';
import { Chapter, UserProfile } from '../types';
import { StoryPanel } from './StoryPanel';
import { ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, HelpCircle, ArrowRight, Award } from 'lucide-react';

interface ChapterViewProps {
  chapter: Chapter;
  user: UserProfile;
  onUpdateUser: (updatedUser: Partial<UserProfile>) => void;
  onBackToDashboard: () => void;
  onCompleteChapter: (chapterId: string, score: number) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  user,
  onUpdateUser,
  onBackToDashboard,
  onCompleteChapter,
}) => {
  const [currentPanelIndex, setCurrentPanelIndex] = useState(0);
  const [viewState, setViewState] = useState<'panels' | 'scenario' | 'quiz' | 'summary'>('panels');

  // Scenario state
  const scenariosList = chapter.scenarios && chapter.scenarios.length > 0
    ? chapter.scenarios
    : chapter.scenario
      ? [chapter.scenario]
      : [];
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const activeScenario = scenariosList[currentScenarioIndex];

  const [selectedScenarioOption, setSelectedScenarioOption] = useState<string | null>(null);
  const [scenarioAnswered, setScenarioAnswered] = useState(false);

  // Quiz state
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [chapterScore, setChapterScore] = useState(0);

  const handleNextPanel = () => {
    if (currentPanelIndex < chapter.panels.length - 1) {
      setCurrentPanelIndex(currentPanelIndex + 1);
    } else {
      if (scenariosList.length > 0) {
        setViewState('scenario');
      } else if (chapter.quiz.length > 0) {
        setViewState('quiz');
      } else {
        setViewState('summary');
      }
    }
  };

  const handlePrevPanel = () => {
    if (currentPanelIndex > 0) {
      setCurrentPanelIndex(currentPanelIndex - 1);
    } else {
      onBackToDashboard();
    }
  };

  const handleScenarioSubmit = () => {
    if (!selectedScenarioOption || !activeScenario) return;
    setScenarioAnswered(true);
    const chosen = activeScenario.options.find(o => o.id === selectedScenarioOption);
    if (chosen) {
      const newScore = Math.max(0, Math.min(100, user.ethicalScore + chosen.ethicalImpact));
      onUpdateUser({ ethicalScore: newScore });
    }
  };

  const handleScenarioContinue = () => {
    if (currentScenarioIndex < scenariosList.length - 1) {
      setCurrentScenarioIndex(currentScenarioIndex + 1);
      setSelectedScenarioOption(null);
      setScenarioAnswered(false);
    } else {
      if (chapter.quiz.length > 0) {
        setViewState('quiz');
      } else {
        setViewState('summary');
      }
    }
  };

  const handleQuizSelect = (questionIndex: number, optionIndex: number) => {
    if (quizSubmitted) return;
    setSelectedQuizAnswers({
      ...selectedQuizAnswers,
      [questionIndex]: optionIndex,
    });
  };

  const handleQuizSubmit = () => {
    let correctCount = 0;
    chapter.quiz.forEach((q, idx) => {
      if (selectedQuizAnswers[idx] === q.correctIndex) {
        correctCount++;
      }
    });
    const scorePercentage = Math.round((correctCount / chapter.quiz.length) * 100);
    setChapterScore(scorePercentage);
    setQuizSubmitted(true);
  };

  const handleFinishChapter = () => {
    onCompleteChapter(chapter.id, chapterScore);
    setViewState('summary');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Top Header / Progress */}
      <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div>
          <span className="bg-yellow-300 text-black text-xs font-black px-3 py-1 rounded-full border-2 border-black uppercase tracking-wider">
            Chapter {chapter.number} of 7
          </span>
          <h2 className="text-xl font-black text-gray-900 mt-1">{chapter.title}</h2>
          <p className="text-xs font-bold text-gray-600">{chapter.subtitle}</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <span className="text-xs font-bold text-gray-500 uppercase">Ethical Index</span>
            <div className="text-lg font-black text-emerald-600">{user.ethicalScore} / 100</div>
          </div>
          <button
            onClick={onBackToDashboard}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-black font-black rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
          >
            Dashboard
          </button>
        </div>
      </div>

      {/* VIEW 1: STORY PANELS */}
      {viewState === 'panels' && (
        <div className="space-y-6">
          <StoryPanel
            panel={chapter.panels[currentPanelIndex]}
            panelIndex={currentPanelIndex}
            totalPanels={chapter.panels.length}
          />

          <div className="flex justify-between items-center pt-4">
            <button
              onClick={handlePrevPanel}
              className="flex items-center space-x-2 px-6 py-3 bg-white hover:bg-gray-50 text-black font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>{currentPanelIndex === 0 ? 'Back to Hub' : 'Previous Panel'}</span>
            </button>

            <button
              onClick={handleNextPanel}
              className="flex items-center space-x-2 px-8 py-3 bg-yellow-400 hover:bg-yellow-300 text-black font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all transform hover:-translate-y-0.5"
            >
              <span>{currentPanelIndex === chapter.panels.length - 1 ? 'Start Interactive Challenge' : 'Next Panel'}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* VIEW 2: SCENARIO DECISION */}
      {viewState === 'scenario' && activeScenario && (
        <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex justify-between items-center">
            <div className="inline-block bg-purple-200 border-2 border-black px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-wider">
              Interactive Decision Challenge
            </div>
            {scenariosList.length > 1 && (
              <span className="font-black text-xs bg-yellow-300 border-2 border-black px-3 py-1 rounded-full">
                Scenario {currentScenarioIndex + 1} of {scenariosList.length}
              </span>
            )}
          </div>
          <h3 className="text-2xl font-black text-gray-900">{activeScenario.title}</h3>
          <p className="text-gray-700 font-medium text-lg leading-relaxed bg-gray-50 p-4 rounded-2xl border-2 border-black">
            {activeScenario.situation}
          </p>

          <div className="space-y-4">
            {activeScenario.options.map((opt) => {
              const isSelected = selectedScenarioOption === opt.id;
              return (
                <div
                  key={opt.id}
                  onClick={() => !scenarioAnswered && setSelectedScenarioOption(opt.id)}
                  className={`p-4 rounded-2xl border-3 border-black cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-yellow-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -translate-y-0.5'
                      : 'bg-white hover:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                  } ${scenarioAnswered && opt.isCorrect ? 'bg-emerald-100 border-emerald-600' : ''} ${
                    scenarioAnswered && isSelected && !opt.isCorrect ? 'bg-red-100 border-red-600' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full border-2 border-black flex items-center justify-center font-black mt-0.5 ${isSelected ? 'bg-black text-white' : 'bg-white'}`}>
                      {isSelected ? '✓' : ''}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{opt.text}</p>
                      {scenarioAnswered && (
                        <div className="mt-3 pt-3 border-t border-black/20 text-sm">
                          <p className={`font-black ${opt.isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>
                            {opt.isCorrect ? '✓ Correct Choice!' : '✗ Suboptimal Choice'}
                          </p>
                          <p className="text-gray-700 font-medium mt-1">{opt.feedback}</p>
                          <span className="inline-block mt-2 text-xs font-bold bg-black text-white px-2.5 py-1 rounded-md">
                            {opt.isoClause}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end pt-4">
            {!scenarioAnswered ? (
              <button
                disabled={!selectedScenarioOption}
                onClick={handleScenarioSubmit}
                className={`px-8 py-3 font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all ${
                  selectedScenarioOption
                    ? 'bg-yellow-400 hover:bg-yellow-300 text-black cursor-pointer'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Submit Decision
              </button>
            ) : (
              <button
                onClick={handleScenarioContinue}
                className="flex items-center space-x-2 px-8 py-3 bg-emerald-400 hover:bg-emerald-300 text-black font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
              >
                <span>{currentScenarioIndex < scenariosList.length - 1 ? 'Next Scenario' : (chapter.quiz.length > 0 ? 'Continue to Quiz' : 'Complete Chapter')}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* VIEW 3: QUIZ */}
      {viewState === 'quiz' && (
        <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex justify-between items-center">
            <span className="bg-cyan-200 border-2 border-black px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-wider">
              Knowledge Check Quiz
            </span>
            <span className="font-black text-sm text-gray-700">
              Question {currentQuizIndex + 1} of {chapter.quiz.length}
            </span>
          </div>

          {(() => {
            const q = chapter.quiz[currentQuizIndex];
            const currentSelected = selectedQuizAnswers[currentQuizIndex];
            return (
              <div className="space-y-6">
                <h3 className="text-xl font-black text-gray-900">{q.question}</h3>

                <div className="space-y-3">
                  {q.options.map((opt, oIdx) => {
                    const isPicked = currentSelected === oIdx;
                    let optionStyle = 'bg-white border-black hover:bg-gray-50';
                    if (quizSubmitted) {
                      if (oIdx === q.correctIndex) {
                        optionStyle = 'bg-emerald-100 border-emerald-600';
                      } else if (isPicked && oIdx !== q.correctIndex) {
                        optionStyle = 'bg-red-100 border-red-600';
                      }
                    } else if (isPicked) {
                      optionStyle = 'bg-yellow-200 border-black';
                    }

                    return (
                      <div
                        key={oIdx}
                        onClick={() => handleQuizSelect(currentQuizIndex, oIdx)}
                        className={`p-4 rounded-2xl border-3 cursor-pointer transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${optionStyle}`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-7 h-7 rounded-xl border-2 border-black flex items-center justify-center font-black ${isPicked ? 'bg-black text-white' : 'bg-white'}`}>
                            {String.fromCharCode(65 + oIdx)}
                          </div>
                          <span className="font-bold text-gray-900">{opt}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className="bg-gray-50 p-4 rounded-2xl border-2 border-black space-y-2">
                    <p className={`font-black text-sm ${currentSelected === q.correctIndex ? 'text-emerald-700' : 'text-red-700'}`}>
                      {currentSelected === q.correctIndex ? '✓ Correct Answer!' : '✗ Incorrect. The right answer was option ' + String.fromCharCode(65 + q.correctIndex)}
                    </p>
                    <p className="text-gray-700 font-medium text-sm">{q.explanation}</p>
                    <span className="inline-block text-xs font-black bg-black text-white px-2.5 py-1 rounded-md">
                      {q.isoReference}
                    </span>
                  </div>
                )}

                <div className="flex justify-between pt-4">
                  <button
                    disabled={currentQuizIndex === 0}
                    onClick={() => setCurrentQuizIndex(currentQuizIndex - 1)}
                    className={`px-6 py-2.5 font-black rounded-xl border-3 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                      currentQuizIndex === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-50 text-black'
                    }`}
                  >
                    Previous
                  </button>

                  {currentQuizIndex < chapter.quiz.length - 1 ? (
                    <button
                      disabled={currentSelected === undefined}
                      onClick={() => setCurrentQuizIndex(currentQuizIndex + 1)}
                      className={`px-8 py-2.5 font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                        currentSelected !== undefined ? 'bg-yellow-400 hover:bg-yellow-300 text-black cursor-pointer' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      Next Question
                    </button>
                  ) : !quizSubmitted ? (
                    <button
                      disabled={Object.keys(selectedQuizAnswers).length < chapter.quiz.length}
                      onClick={handleQuizSubmit}
                      className={`px-8 py-2.5 font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                        Object.keys(selectedQuizAnswers).length === chapter.quiz.length
                          ? 'bg-emerald-400 hover:bg-emerald-300 text-black cursor-pointer'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      Submit Quiz
                    </button>
                  ) : (
                    <button
                      onClick={handleFinishChapter}
                      className="px-8 py-2.5 bg-yellow-400 hover:bg-yellow-300 text-black font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                    >
                      Complete Chapter
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* VIEW 4: SUMMARY & KEY TAKEAWAYS */}
      {viewState === 'summary' && (
        <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6 text-center">
          <div className="w-20 h-20 bg-yellow-300 border-4 border-black rounded-full mx-auto flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Award className="w-10 h-10 text-black" />
          </div>

          <div>
            <span className="bg-emerald-200 border-2 border-black px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-wider">
              Chapter {chapter.number} Completed!
            </span>
            <h3 className="text-3xl font-black text-gray-900 mt-3">Fantastic Job, {user.name}!</h3>
            {chapter.quiz.length > 0 && (
              <p className="text-lg font-bold text-gray-700 mt-2">
                Quiz Score: <span className="text-emerald-600 font-black">{chapterScore}%</span>
              </p>
            )}
          </div>

          <div className="text-left bg-yellow-50 p-6 rounded-2xl border-3 border-black space-y-3">
            <h4 className="font-black text-lg text-gray-900 flex items-center space-x-2">
              <span>Key Takeaways for Chapter {chapter.number}</span>
            </h4>
            <ul className="space-y-2">
              {chapter.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2 font-bold text-gray-800">
                  <span className="text-emerald-600">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 flex justify-center space-x-4">
            <button
              onClick={onBackToDashboard}
              className="px-8 py-3 bg-yellow-400 hover:bg-yellow-300 text-black font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer transform hover:-translate-y-0.5 transition-all"
            >
              Return to Curriculum Map
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
