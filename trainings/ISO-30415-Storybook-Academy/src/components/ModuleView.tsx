import React, { useState } from 'react';
import { ModuleData } from '../types';
import { ArrowLeft, ArrowRight, CheckCircle, HelpCircle, BookOpen, ShieldCheck, Zap, Award, Sparkles, MessageSquare } from 'lucide-react';

interface ModuleViewProps {
  module: ModuleData;
  onBackToDashboard: () => void;
  onCompleteModule: (moduleId: number, score: number) => void;
  onNextModule: (nextModuleId: number) => void;
  totalModules: number;
}

export const ModuleView: React.FC<ModuleViewProps> = ({
  module,
  onBackToDashboard,
  onCompleteModule,
  onNextModule,
  totalModules,
}) => {
  const [currentPanelIndex, setCurrentPanelIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'story' | 'theory' | 'scenario' | 'quiz'>('story');
  
  // Scenario state
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [scenarioAnswered, setScenarioAnswered] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const totalPanels = module.storyPanels.length;
  const currentPanel = module.storyPanels[currentPanelIndex];

  // Calculate quiz score if submitted
  const calculateQuizScore = () => {
    let correct = 0;
    module.quiz.forEach(q => {
      if (quizAnswers[q.id] === q.correctIndex) {
        correct++;
      }
    });
    return Math.round((correct / module.quiz.length) * 100);
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    const score = calculateQuizScore();
    onCompleteModule(module.id, score);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Navigation & Module Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-amber-100 border-3 border-black p-6 rounded-3xl shadow-[5px_5px_0_0_rgba(0,0,0,1)]">
        <div>
          <button
            onClick={onBackToDashboard}
            className="inline-flex items-center space-x-2 text-xs font-black uppercase bg-white border-2 border-black px-3 py-1.5 rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-slate-100 mb-3"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-400 border-2 border-black rounded-xl flex items-center justify-center font-black text-lg shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              {module.id}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-black uppercase font-sans">
                {module.title}
              </h1>
              <p className="text-xs font-bold text-slate-700">
                {module.subtitle} • <span className="text-purple-700">{module.isoClauses}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'story', label: 'Illustrated Story', icon: MessageSquare, color: 'bg-amber-300' },
            { id: 'theory', label: 'Theory Guide', icon: BookOpen, color: 'bg-emerald-300' },
            { id: 'scenario', label: 'Scenario', icon: Zap, color: 'bg-cyan-300' },
            { id: 'quiz', label: 'Quiz', icon: HelpCircle, color: 'bg-purple-300' },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2 border-2 border-black rounded-xl font-black text-xs uppercase flex items-center space-x-1.5 shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-all ${
                  isActive ? `${tab.color} scale-105` : 'bg-white text-black hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: STORY READER */}
      {activeTab === 'story' && (
        <div className="space-y-6">
          <div className="bg-white border-4 border-black rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0_0_rgba(0,0,0,1)] relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-amber-300 border-2 border-black px-3 py-1 rounded-full font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              Panel {currentPanelIndex + 1} of {totalPanels}
            </div>

            {/* Story Speech Bubble Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-6">
              
              {/* Character Avatar Box */}
              <div className="md:col-span-4 flex flex-col items-center justify-center text-center space-y-3">
                <div className={`w-32 h-32 sm:w-40 sm:h-40 ${currentPanel.avatarBg} border-4 border-black rounded-3xl flex items-center justify-center shadow-[6px_6px_0_0_rgba(0,0,0,1)] relative rotate-[-2deg]`}>
                  <span className="text-5xl font-black text-black">
                    {currentPanel.speaker.charAt(0)}
                  </span>
                  <div className="absolute -bottom-3 bg-white border-2 border-black px-3 py-1 rounded-full font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                    {currentPanel.expression.toUpperCase()}
                  </div>
                </div>

                <div>
                  <h3 className="font-black text-lg text-black uppercase">{currentPanel.speaker}</h3>
                  <p className="text-xs font-bold text-slate-600">{currentPanel.speakerRole}</p>
                </div>
              </div>

              {/* Speech Bubble Box */}
              <div className="md:col-span-8">
                <div className="relative bg-amber-50 border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
                  
                  {/* Story Speech Bubble Tail */}
                  <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-r-[16px] border-r-amber-50 border-b-[12px] border-b-transparent filter drop-shadow-[-2px_0_0_#000]" />

                  <div className="text-lg sm:text-xl font-black text-black leading-relaxed font-sans">
                    "{currentPanel.dialogue}"
                  </div>

                  {currentPanel.actionNote && (
                    <div className="bg-white border-2 border-black px-4 py-2 rounded-xl text-xs font-black uppercase text-rose-600 shadow-[2px_2px_0_0_rgba(0,0,0,1)] inline-block">
                      📌 Action: {currentPanel.actionNote}
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Story Panel Controls */}
            <div className="flex items-center justify-between pt-6 border-t-2 border-slate-200">
              <button
                onClick={() => setCurrentPanelIndex(prev => Math.max(0, prev - 1))}
                disabled={currentPanelIndex === 0}
                className={`px-5 py-2.5 border-3 border-black rounded-xl font-black text-sm flex items-center space-x-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-all ${
                  currentPanelIndex === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-white hover:bg-slate-100 text-black'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Panel</span>
              </button>

              <div className="flex space-x-1.5">
                {module.storyPanels.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPanelIndex(idx)}
                    className={`w-3.5 h-3.5 rounded-full border-2 border-black transition-all ${
                      idx === currentPanelIndex ? 'bg-rose-500 scale-125' : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => {
                  if (currentPanelIndex < totalPanels - 1) {
                    setCurrentPanelIndex(prev => prev + 1);
                  } else {
                    setActiveTab('theory');
                  }
                }}
                className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 border-3 border-black rounded-xl font-black text-sm flex items-center space-x-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)] text-black"
              >
                <span>{currentPanelIndex === totalPanels - 1 ? "Read Theory Guide" : "Next Panel"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* TAB 2: THEORY GUIDE */}
      {activeTab === 'theory' && (
        <div className="bg-white border-4 border-black rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0_0_rgba(0,0,0,1)] space-y-6">
          <div className="inline-block bg-emerald-300 border-2 border-black px-3 py-1 rounded-full font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            ISO 30415 Core Standard Guide
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-black uppercase">
            {module.theoryContent.heading}
          </h2>

          <div className="space-y-4 text-base font-bold text-slate-800 leading-relaxed">
            {module.theoryContent.paragraphs.map((para, idx) => (
              <p key={idx} className="bg-slate-50 p-4 border-2 border-black rounded-2xl shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                {para}
              </p>
            ))}
          </div>

          <div className="bg-amber-50 border-3 border-black rounded-2xl p-6 space-y-3 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
            <h3 className="font-black text-lg text-black uppercase flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Key ISO 30415 Takeaways</span>
            </h3>
            <ul className="space-y-2">
              {module.theoryContent.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-sm font-black text-slate-800">
                  <span className="text-rose-600 font-black">✓</span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={() => setActiveTab('story')}
              className="px-5 py-2.5 bg-white border-3 border-black rounded-xl font-black text-sm flex items-center space-x-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Review Story</span>
            </button>
            <button
              onClick={() => setActiveTab('scenario')}
              className="px-5 py-2.5 bg-cyan-300 hover:bg-cyan-200 border-3 border-black rounded-xl font-black text-sm flex items-center space-x-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)] text-black"
            >
              <span>Solve Scenario</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: INTERACTIVE SCENARIO */}
      {activeTab === 'scenario' && (
        <div className="bg-white border-4 border-black rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0_0_rgba(0,0,0,1)] space-y-6">
          <div className="flex items-center justify-between">
            <span className="bg-cyan-300 border-2 border-black px-3 py-1 rounded-full font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              Department: {module.interactiveScenario.department}
            </span>
            <span className="text-xs font-black uppercase text-slate-500">Interactive Decision Game</span>
          </div>

          <h2 className="text-2xl font-black text-black uppercase">
            {module.interactiveScenario.title}
          </h2>

          <div className="bg-slate-50 border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] space-y-2">
            <div className="text-xs font-black uppercase text-rose-600">Context</div>
            <p className="text-sm font-bold text-slate-800">{module.interactiveScenario.context}</p>
          </div>

          <div className="text-lg font-black text-black">
            ❓ {module.interactiveScenario.question}
          </div>

          <div className="space-y-3">
            {module.interactiveScenario.choices.map((choice) => {
              const isSelected = selectedChoiceId === choice.id;
              let btnStyle = "bg-white hover:bg-slate-50 text-black";
              if (scenarioAnswered) {
                if (choice.isCorrect) {
                  btnStyle = "bg-emerald-200 border-emerald-600 text-black";
                } else if (isSelected && !choice.isCorrect) {
                  btnStyle = "bg-rose-200 border-rose-600 text-black";
                }
              }

              return (
                <div
                  key={choice.id}
                  onClick={() => {
                    if (!scenarioAnswered) {
                      setSelectedChoiceId(choice.id);
                      setScenarioAnswered(true);
                    }
                  }}
                  className={`p-4 border-3 border-black rounded-2xl font-black text-sm sm:text-base shadow-[4px_4px_0_0_rgba(0,0,0,1)] cursor-pointer transition-all ${btnStyle} ${
                    !scenarioAnswered ? 'hover:-translate-y-0.5' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span>{choice.text}</span>
                    {scenarioAnswered && choice.isCorrect && (
                      <span className="ml-2 bg-emerald-500 text-white px-2 py-0.5 rounded text-xs">Correct!</span>
                    )}
                  </div>
                  
                  {scenarioAnswered && isSelected && (
                    <div className="mt-3 pt-3 border-t-2 border-black/20 text-xs font-bold">
                      <span className="font-black text-rose-700">Feedback [{choice.isoClause}]:</span> {choice.feedback}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {scenarioAnswered && (
            <div className="flex justify-between pt-4">
              <button
                onClick={() => {
                  setScenarioAnswered(false);
                  setSelectedChoiceId(null);
                }}
                className="px-4 py-2 bg-white border-2 border-black rounded-xl font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
              >
                Try Again
              </button>
              <button
                onClick={() => setActiveTab('quiz')}
                className="px-5 py-2.5 bg-purple-300 hover:bg-purple-200 border-3 border-black rounded-xl font-black text-sm flex items-center space-x-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)] text-black"
              >
                <span>Proceed to Quiz</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: QUIZ */}
      {activeTab === 'quiz' && (
        <div className="bg-white border-4 border-black rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0_0_rgba(0,0,0,1)] space-y-8">
          <div className="flex items-center justify-between">
            <div className="inline-block bg-purple-300 border-2 border-black px-3 py-1 rounded-full font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              Module Knowledge Check
            </div>
            <span className="text-xs font-black uppercase text-slate-500">{module.quiz.length} Questions</span>
          </div>

          <div className="space-y-8">
            {module.quiz.map((q, qIndex) => {
              const selectedOptionIndex = quizAnswers[q.id];
              const isCorrect = selectedOptionIndex === q.correctIndex;

              return (
                <div key={q.id} className="bg-slate-50 border-3 border-black p-6 rounded-2xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="font-black text-base sm:text-lg text-black">
                      Q{qIndex + 1}. {q.question}
                    </h3>
                    <span className="text-xs font-black bg-purple-100 border border-purple-300 px-2.5 py-1 rounded-lg text-purple-800">
                      {q.isoClause}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {q.options.map((option, optIdx) => {
                      const isChosen = selectedOptionIndex === optIdx;
                      let optionStyle = "bg-white border-2 border-black text-black hover:bg-slate-100";
                      
                      if (quizSubmitted) {
                        if (optIdx === q.correctIndex) {
                          optionStyle = "bg-emerald-200 border-2 border-emerald-700 text-black font-black";
                        } else if (isChosen && !isCorrect) {
                          optionStyle = "bg-rose-200 border-2 border-rose-700 text-black";
                        }
                      } else if (isChosen) {
                        optionStyle = "bg-amber-200 border-2 border-black font-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]";
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={quizSubmitted}
                          onClick={() => setQuizAnswers({ ...quizAnswers, [q.id]: optIdx })}
                          className={`p-3.5 rounded-xl text-left font-bold text-sm sm:text-base transition-all ${optionStyle}`}
                        >
                          <div className="flex items-center space-x-3">
                            <span className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center text-xs font-black bg-white">
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{option}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className={`p-4 border-2 border-black rounded-xl text-xs sm:text-sm font-bold ${
                      isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                    }`}>
                      <div className="font-black uppercase mb-1">
                        {isCorrect ? "✓ Correct!" : "✗ Incorrect."}
                      </div>
                      <div>{q.explanation}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t-2 border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            {!quizSubmitted ? (
              <button
                onClick={handleQuizSubmit}
                disabled={Object.keys(quizAnswers).length < module.quiz.length}
                className={`w-full sm:w-auto px-8 py-4 border-3 border-black rounded-2xl font-black text-black text-lg shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all ${
                  Object.keys(quizAnswers).length < module.quiz.length
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-emerald-400 hover:bg-emerald-300 active:translate-x-1 active:translate-y-1 active:shadow-none'
                }`}
              >
                Submit Quiz & Complete Module
              </button>
            ) : (
              <div className="w-full flex flex-col sm:flex-row items-center justify-between bg-amber-200 p-4 border-3 border-black rounded-2xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] gap-4">
                <div>
                  <div className="font-black text-lg uppercase text-black">
                    Quiz Score: {calculateQuizScore()}%
                  </div>
                  <div className="text-xs font-bold text-slate-700">
                    Module completed and progress saved!
                  </div>
                </div>

                <div className="flex space-x-3 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      setQuizSubmitted(false);
                      setQuizAnswers({});
                    }}
                    className="px-4 py-2 bg-white border-2 border-black rounded-xl font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
                  >
                    Retake Quiz
                  </button>

                  {module.id < totalModules ? (
                    <button
                      onClick={() => onNextModule(module.id + 1)}
                      className="px-6 py-3 bg-amber-400 hover:bg-amber-300 border-3 border-black rounded-xl font-black text-sm flex items-center space-x-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)] text-black"
                    >
                      <span>Next Module</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={onBackToDashboard}
                      className="px-6 py-3 bg-cyan-400 hover:bg-cyan-300 border-3 border-black rounded-xl font-black text-sm flex items-center space-x-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)] text-black"
                    >
                      <span>Return to Dashboard</span>
                      <Sparkles className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
