import React, { useState } from 'react';
import { ModuleData, Question, UserProgress } from '../types';
import { ComicPanel } from './ComicPanel';
import { QuickKnowledgeCheckModal } from './QuickKnowledgeCheckModal';
import { KNOWLEDGE_CHECKS_BY_MODULE } from '../data/knowledgeCheckData';
import { comicSound } from '../utils/sound';
import { 
  CheckCircle2, 
  HelpCircle, 
  BookOpen, 
  Award, 
  ArrowRight, 
  RotateCcw,
  Building,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

interface ModuleViewerProps {
  module: ModuleData;
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onNavigateNext: () => void;
}

export const ModuleViewer: React.FC<ModuleViewerProps> = ({
  module,
  progress,
  onUpdateProgress,
  onNavigateNext
}) => {
  const [activeTab, setActiveTab] = useState<'comic' | 'theory' | 'quiz'>('comic');
  const [activeTopicIndex, setActiveTopicIndex] = useState(0);

  // Quick Knowledge Check Pop-up State
  const [isKcModalOpen, setIsKcModalOpen] = useState(false);
  const [kcScores, setKcScores] = useState<Record<string, number>>({});

  // Quiz state
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const currentTopic = module.subTopics[activeTopicIndex] || module.subTopics[0];

  // Retrieve knowledge check data for the active module and active topic/slide
  const moduleKnowledgeChecks = KNOWLEDGE_CHECKS_BY_MODULE[module.id] || {};
  const currentKnowledgeCheck = moduleKnowledgeChecks[activeTopicIndex] || moduleKnowledgeChecks[0];
  const activeKcKey = `${module.id}_${activeTopicIndex}`;
  const currentKcScore = kcScores[activeKcKey];

  const handleSelectAnswer = (qId: string, optionId: string) => {
    if (quizSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [qId]: optionId }));
    comicSound.playClick();
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    let correctCount = 0;
    module.questions.forEach(q => {
      const selected = q.options.find(o => o.id === userAnswers[q.id]);
      if (selected && selected.isCorrect) {
        correctCount++;
      }
    });

    const scorePercent = Math.round((correctCount / module.questions.length) * 100);
    if (scorePercent >= 70) {
      comicSound.playSuccess();
    } else {
      comicSound.playWarning();
    }

    onUpdateProgress(prev => ({
      ...prev,
      quizScores: { ...prev.quizScores, [module.id]: scorePercent },
      completedModules: prev.completedModules.includes(module.id) 
        ? prev.completedModules 
        : [...prev.completedModules, module.id]
    }));
  };

  const handleRetakeQuiz = () => {
    setUserAnswers({});
    setQuizSubmitted(false);
    comicSound.playClick();
  };

  const isModuleCompleted = progress.completedModules.includes(module.id);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Module Title Hero Banner */}
      <div className={`rounded-2xl border-4 border-slate-900 bg-gradient-to-r ${module.color} p-6 shadow-[8px_8px_0_0_#0f172a] text-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-4`}>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-slate-900 text-yellow-300 text-xs font-black px-3 py-1 rounded-full border border-yellow-300 uppercase tracking-widest">
              {module.badgeText}
            </span>
            <span className="bg-white/90 text-slate-900 text-xs font-bold px-2.5 py-1 rounded border border-slate-900">
              Clause: {module.clauseNumber}
            </span>
            <span className="bg-white/90 text-slate-900 text-xs font-bold px-2 py-1 rounded border border-slate-900">
              ⏱ ~{module.estimatedMinutes} mins
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black italic tracking-tight text-slate-900 drop-shadow-[1px_1px_0_#fff]">
            {module.title}
          </h2>
          <p className="text-sm font-bold text-slate-900/90 mt-1 max-w-3xl">
            {module.subtitle}
          </p>
        </div>

        {/* Completion Pill */}
        {isModuleCompleted && (
          <div className="bg-emerald-400 text-slate-900 font-black px-4 py-2 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center gap-2 self-start md:self-auto">
            <CheckCircle2 className="w-6 h-6 text-slate-900" />
            <div>
              <div className="text-xs uppercase tracking-wider">STATUS</div>
              <div className="text-sm font-black">MODULE PASSED</div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Mode Tabs */}
      <div className="flex flex-wrap items-center gap-3 border-b-4 border-slate-900 pb-2">
        <button
          onClick={() => {
            setActiveTab('comic');
            comicSound.playClick();
          }}
          className={`px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center gap-2 transition-all ${
            activeTab === 'comic' 
              ? 'bg-yellow-400 text-slate-900 scale-105' 
              : 'bg-white hover:bg-yellow-100 text-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Comic Episode</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('theory');
            comicSound.playClick();
          }}
          className={`px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center gap-2 transition-all ${
            activeTab === 'theory' 
              ? 'bg-cyan-400 text-slate-900 scale-105' 
              : 'bg-white hover:bg-cyan-100 text-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Deep-Dive Theory ({module.subTopics.length} Topics)</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('quiz');
            comicSound.playClick();
          }}
          className={`px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center gap-2 transition-all ${
            activeTab === 'quiz' 
              ? 'bg-rose-400 text-slate-900 scale-105' 
              : 'bg-white hover:bg-rose-100 text-slate-800'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Module Quiz ({module.questions.length} Questions)</span>
          {progress.quizScores[module.id] !== undefined && (
            <span className="bg-slate-900 text-yellow-300 text-[10px] px-1.5 py-0.5 rounded font-black">
              {progress.quizScores[module.id]}%
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: COMIC EPISODE PANELS */}
      {activeTab === 'comic' && (
        <div className="space-y-6">
          {module.comicPanels.map(panel => (
            <ComicPanel key={panel.id} panel={panel} />
          ))}

          {/* END OF COMIC SLIDE KNOWLEDGE CHECK BANNER */}
          <div className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-400 border-4 border-slate-900 rounded-2xl p-5 shadow-[6px_6px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-600 text-yellow-300 border-2 border-slate-900 rounded-2xl flex items-center justify-center font-black shrink-0">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="bg-slate-900 text-yellow-300 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                  END OF COMIC SLIDE CHECK
                </span>
                <h4 className="text-base font-black text-slate-900 mt-0.5">
                  Quick Terminology Knowledge Check
                </h4>
                <p className="text-xs font-bold text-slate-900/80">
                  Verify your understanding of key PIMS concepts before moving to deep-dive theory.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                comicSound.playClick();
                setIsKcModalOpen(true);
              }}
              className="bg-purple-600 hover:bg-purple-500 text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center gap-2 whitespace-nowrap self-start sm:self-auto hover:scale-105 transition-all"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>Take Quick Pop-Up Quiz</span>
              {currentKcScore !== undefined && (
                <span className="bg-yellow-300 text-slate-900 text-[10px] px-2 py-0.5 rounded font-black">
                  Passed ({currentKcScore}%)
                </span>
              )}
            </button>
          </div>

          <div className="flex justify-end mt-4">
            <button
              onClick={() => {
                setActiveTab('theory');
                comicSound.playClick();
              }}
              className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-black px-6 py-3 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] flex items-center gap-2"
            >
              <span>Continue to Deep-Dive Theory</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: DEEP-DIVE THEORY */}
      {activeTab === 'theory' && (
        <div className="space-y-6">
          {/* Sub-topic tabs */}
          <div className="flex flex-wrap gap-2">
            {module.subTopics.map((st, idx) => (
              <button
                key={st.id}
                onClick={() => {
                  setActiveTopicIndex(idx);
                  comicSound.playClick();
                }}
                className={`px-4 py-2 rounded-lg text-xs font-black border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] flex items-center gap-1.5 ${
                  activeTopicIndex === idx 
                    ? 'bg-cyan-400 text-slate-900' 
                    : 'bg-slate-100 text-slate-700 hover:bg-white'
                }`}
              >
                <span>{st.title}</span>
                {kcScores[`${module.id}_${idx}`] !== undefined && (
                  <span className="bg-emerald-300 text-slate-900 text-[9px] px-1.5 py-0.2 rounded font-black border border-slate-900">
                    ✓ {kcScores[`${module.id}_${idx}`]}%
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Active Sub-topic Content */}
          <div className="bg-white border-4 border-slate-900 rounded-2xl p-6 shadow-[6px_6px_0_0_#0f172a] space-y-6">
            <div className="border-b-2 border-slate-900 pb-3 flex items-center justify-between">
              <div>
                <span className="bg-purple-200 text-slate-900 text-xs font-black px-2.5 py-1 rounded border border-slate-900 uppercase">
                  {currentTopic.clauseNumber}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
                  {currentTopic.title}
                </h3>
              </div>
            </div>

            <p className="text-base font-bold text-slate-800 leading-relaxed bg-amber-50 p-4 rounded-xl border-2 border-slate-900">
              {currentTopic.summary}
            </p>

            {/* Deep Dive Points */}
            <div className="space-y-3">
              <h4 className="font-black text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-600" />
                Comprehensive ISO/IEC 27701 Requirement Breakdown:
              </h4>

              <div className="space-y-2">
                {currentTopic.deepDive.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg border border-slate-300">
                    <span className="bg-slate-900 text-yellow-300 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                      {pIdx + 1}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="bg-emerald-50 border-3 border-slate-900 p-4 rounded-xl space-y-2 shadow-[3px_3px_0_0_#0f172a]">
              <h5 className="font-black text-emerald-950 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-4 h-4 text-emerald-700" /> Key Takeaways for ISO Audit Success:
              </h5>
              <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm font-bold text-slate-800">
                {currentTopic.keyTakeaways.map((kt, kIdx) => (
                  <li key={kIdx}>{kt}</li>
                ))}
              </ul>
            </div>

            {/* Real World Case Study */}
            <div className="bg-blue-50 border-3 border-slate-900 p-5 rounded-xl space-y-3 shadow-[3px_3px_0_0_#0f172a]">
              <div className="flex items-center gap-2 border-b border-slate-900 pb-2">
                <Building className="w-5 h-5 text-blue-700" />
                <h5 className="font-black text-slate-900 text-sm uppercase">
                  Real-World Industry Case Study: {currentTopic.realWorldExample.title}
                </h5>
              </div>

              <div className="text-xs font-black text-blue-900 uppercase">
                Company: {currentTopic.realWorldExample.company}
              </div>

              <div className="text-xs sm:text-sm font-semibold text-slate-800 bg-white p-3 rounded-lg border border-slate-300">
                <strong>Scenario:</strong> {currentTopic.realWorldExample.scenario}
              </div>

              <div className="text-xs sm:text-sm font-bold text-emerald-950 bg-emerald-100 p-3 rounded-lg border border-slate-900">
                <strong>ISO 27701 Implementation Solution:</strong> {currentTopic.realWorldExample.isoSolution}
              </div>
            </div>

            {/* END OF TOPIC SLIDE KNOWLEDGE CHECK BOX */}
            <div className="bg-amber-100 border-3 border-slate-900 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[3px_3px_0_0_#0f172a]">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-yellow-400 border-2 border-slate-900 rounded-xl flex items-center justify-center font-black">
                  <Sparkles className="w-5 h-5 text-slate-900" />
                </div>
                <div>
                  <h5 className="font-black text-xs uppercase text-slate-900">
                    End-of-Slide Knowledge Check
                  </h5>
                  <p className="text-xs font-bold text-slate-700">
                    Test your terminology understanding for "{currentTopic.title}"
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  comicSound.playClick();
                  setIsKcModalOpen(true);
                }}
                className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black text-xs px-4 py-2.5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto"
              >
                <Sparkles className="w-4 h-4 text-purple-700" />
                <span>Launch Pop-Up Quiz</span>
                {currentKcScore !== undefined && (
                  <span className="bg-emerald-300 text-slate-900 text-[10px] px-1.5 py-0.2 rounded font-black border border-slate-900">
                    {currentKcScore}%
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center mt-4">
            <button
              onClick={() => {
                setActiveTopicIndex(prev => Math.max(0, prev - 1));
                comicSound.playClick();
              }}
              disabled={activeTopicIndex === 0}
              className="bg-slate-200 disabled:opacity-50 text-slate-900 font-bold text-xs px-4 py-2 rounded-lg border-2 border-slate-900"
            >
              Previous Topic
            </button>

            {activeTopicIndex < module.subTopics.length - 1 ? (
              <button
                onClick={() => {
                  setActiveTopicIndex(prev => prev + 1);
                  comicSound.playClick();
                }}
                className="bg-cyan-400 text-slate-900 font-black text-xs px-5 py-2.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a]"
              >
                Next Topic →
              </button>
            ) : (
              <button
                onClick={() => {
                  setActiveTab('quiz');
                  comicSound.playClick();
                }}
                className="bg-rose-400 text-slate-900 font-black text-xs px-5 py-2.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a]"
              >
                Take Module Quiz →
              </button>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: MODULE KNOWLEDGE CHECK QUIZ */}
      {activeTab === 'quiz' && (
        <div className="space-y-6 bg-white border-4 border-slate-900 rounded-2xl p-6 shadow-[6px_6px_0_0_#0f172a]">
          <div className="border-b-2 border-slate-900 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black text-slate-900">
                Module {module.id} Knowledge Check
              </h3>
              <p className="text-xs font-bold text-slate-600">
                Answer all questions to verify your understanding. Passing score: 70%+
              </p>
            </div>

            {quizSubmitted && (
              <div className="bg-yellow-300 text-slate-900 font-black text-sm px-4 py-1.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a]">
                Score: {progress.quizScores[module.id] || 0}%
              </div>
            )}
          </div>

          <div className="space-y-6">
            {module.questions.map((q, qIndex) => {
              const selectedOptId = userAnswers[q.id];

              return (
                <div key={q.id} className="bg-slate-50 border-3 border-slate-900 p-5 rounded-xl space-y-3 shadow-[3px_3px_0_0_#0f172a]">
                  <div className="flex items-start gap-2">
                    <span className="bg-slate-900 text-yellow-300 font-black text-xs px-2.5 py-1 rounded">
                      Q{qIndex + 1}
                    </span>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                        {q.question}
                      </h4>
                      <span className="text-[10px] font-black uppercase text-slate-500">
                        Clause: {q.clauseRef}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 pl-2">
                    {q.options.map(opt => {
                      const isSelected = selectedOptId === opt.id;
                      let btnBg = 'bg-white hover:bg-slate-100 text-slate-900';

                      if (quizSubmitted) {
                        if (opt.isCorrect) {
                          btnBg = 'bg-emerald-300 text-slate-900 border-emerald-900 font-black';
                        } else if (isSelected && !opt.isCorrect) {
                          btnBg = 'bg-rose-300 text-slate-900 border-rose-900 font-bold';
                        }
                      } else if (isSelected) {
                        btnBg = 'bg-cyan-300 text-slate-900 font-bold ring-2 ring-slate-900';
                      }

                      return (
                        <div key={opt.id} className="space-y-1">
                          <button
                            onClick={() => handleSelectAnswer(q.id, opt.id)}
                            disabled={quizSubmitted}
                            className={`w-full text-left p-3 rounded-lg border-2 border-slate-900 text-xs sm:text-sm transition-all ${btnBg}`}
                          >
                            {opt.text}
                          </button>

                          {quizSubmitted && isSelected && (
                            <div className="text-xs font-bold p-2.5 bg-yellow-100 border border-slate-900 rounded text-slate-900">
                              <strong>Explanation:</strong> {opt.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quiz Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-slate-900">
            {quizSubmitted ? (
              <div className="flex items-center gap-3 w-full justify-between">
                <button
                  onClick={handleRetakeQuiz}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-900 font-black text-xs px-4 py-2.5 rounded-xl border-2 border-slate-900 flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Quiz</span>
                </button>

                <button
                  onClick={() => {
                    comicSound.playSuccess();
                    onNavigateNext();
                  }}
                  className="bg-emerald-400 hover:bg-emerald-300 text-slate-900 font-black text-sm px-6 py-3 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] flex items-center gap-2"
                >
                  <span>Complete & Proceed to Next Step</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(userAnswers).length < module.questions.length}
                className="bg-rose-500 hover:bg-rose-400 disabled:opacity-50 text-white font-black text-sm px-8 py-3 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] w-full sm:w-auto"
              >
                Submit Answers ({Object.keys(userAnswers).length}/{module.questions.length})
              </button>
            )}
          </div>
        </div>
      )}

      {/* QUICK KNOWLEDGE CHECK POP-UP QUIZ MODAL */}
      {currentKnowledgeCheck && (
        <QuickKnowledgeCheckModal
          isOpen={isKcModalOpen}
          onClose={() => setIsKcModalOpen(false)}
          knowledgeCheck={currentKnowledgeCheck}
          onCompleted={(scorePercent) => {
            setKcScores(prev => ({
              ...prev,
              [activeKcKey]: scorePercent
            }));
          }}
        />
      )}
    </div>
  );
};
