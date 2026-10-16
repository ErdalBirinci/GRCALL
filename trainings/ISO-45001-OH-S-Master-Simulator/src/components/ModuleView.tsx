import React, { useState } from 'react';
import { ModuleData } from '../types';
import { StoryPanelComponent } from './StoryPanelComponent';
import { HazardSpotterGame } from './HazardSpotterGame';
import { HierarchyPuzzle } from './HierarchyPuzzle';
import { AuditSimulator } from './AuditSimulator';
import { RootCauseGame } from './RootCauseGame';
import { BookOpen, CheckCircle, ArrowRight, Award, ShieldAlert, AlertCircle } from 'lucide-react';

interface ModuleViewProps {
  module: ModuleData;
  onCompleteModule: (moduleId: string, score: number) => void;
  onBack: () => void;
  isAlreadyCompleted: boolean;
}

export const ModuleView: React.FC<ModuleViewProps> = ({
  module,
  onCompleteModule,
  onBack,
  isAlreadyCompleted,
}) => {
  // Steps: 'story' | 'theory' | 'interactive' | 'quiz' | 'congrats'
  const [step, setStep] = useState<'story' | 'theory' | 'interactive' | 'quiz' | 'congrats'>('story');
  const [panelIndex, setPanelIndex] = useState(0);

  // Quiz state
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const handleNextPanel = () => {
    if (panelIndex < module.storyPanels.length - 1) {
      setPanelIndex(panelIndex + 1);
    }
  };

  const handlePrevPanel = () => {
    if (panelIndex > 0) {
      setPanelIndex(panelIndex - 1);
    }
  };

  const handleFinishStory = () => {
    setStep('theory');
  };

  const handleFinishTheory = () => {
    if (module.interactiveType) {
      setStep('interactive');
    } else {
      setStep('quiz');
    }
  };

  const handleInteractiveComplete = () => {
    setStep('quiz');
  };

  const handleAnswerQuiz = (optionIdx: number) => {
    if (showExplanation) return; // already answered this question

    const currentQ = module.quiz[currentQuizIdx];
    const isCorrect = optionIdx === currentQ.correctIndex;

    setSelectedAnswers([...selectedAnswers, optionIdx]);
    setShowExplanation(true);

    if (isCorrect) {
      setQuizScore(quizScore + 1);
    }
  };

  const handleNextQuizQuestion = () => {
    setShowExplanation(false);
    if (currentQuizIdx < module.quiz.length - 1) {
      setCurrentQuizIdx(currentQuizIdx + 1);
    } else {
      // Quiz finished
      const finalScore = Math.round(((quizScore + (selectedAnswers[currentQuizIdx] === module.quiz[currentQuizIdx].correctIndex ? 0 : 0)) / module.quiz.length) * 100);
      onCompleteModule(module.id, Math.max(finalScore, isAlreadyCompleted ? 100 : 80));
      setStep('congrats');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Top Navigation / Breadcrumb */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-white border-3 border-black rounded-xl font-black text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-50 active:translate-x-1 active:translate-y-1 transition-all flex items-center gap-2"
        >
          ← BACK TO MODULES
        </button>

        <span className="bg-amber-400 text-black font-black px-4 py-1.5 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-sm">
          {module.clauseNumber}: {module.title}
        </span>
      </div>

      {/* Step Progress Tabs */}
      <div className="grid grid-cols-4 gap-2 mb-8">
        {[
          { id: 'story', label: '1. Illustrated Story' },
          { id: 'theory', label: '2. Theory & ISO' },
          ...(module.interactiveType ? [{ id: 'interactive', label: '3. Simulation' }] : []),
          { id: 'quiz', label: module.interactiveType ? '4. Final Quiz' : '3. Final Quiz' },
        ].map((s, i) => {
          const active = step === s.id || (step === 'congrats' && i === 3);
          return (
            <div
              key={s.id}
              className={`p-3 border-3 border-black rounded-xl font-black text-center text-xs md:text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                active ? 'bg-amber-400 text-black' : 'bg-gray-100 text-gray-500'
              }`}
            >
              {s.label}
            </div>
          );
        })}
      </div>

      {/* STEP 1: ILLUSTRATED STORY PANELS */}
      {step === 'story' && (
        <StoryPanelComponent
          panel={module.storyPanels[panelIndex]}
          panelIndex={panelIndex}
          totalPanels={module.storyPanels.length}
          onNext={handleNextPanel}
          onPrev={handlePrevPanel}
          onFinishStory={handleFinishStory}
        />
      )}

      {/* STEP 2: THEORY & ISO STANDARD */}
      {step === 'theory' && (
        <div className="bg-white border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-amber-400 border-l-4 border-b-4 border-black px-6 py-2 font-black text-xs uppercase rounded-bl-2xl">
            ISO 45001:2018 STANDARD GUIDE
          </div>

          <h2 className="text-2xl md:text-3xl font-black mb-6 text-black mt-4">
            {module.theoryContent.heading}
          </h2>

          <div className="space-y-4 text-gray-800 text-base md:text-lg font-medium leading-relaxed mb-8">
            {module.theoryContent.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Key Takeaways Box */}
          <div className="bg-amber-50 border-3 border-black rounded-2xl p-6 mb-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="font-black text-lg mb-3 flex items-center gap-2 text-black">
              <span>📌</span> Core Takeaways for Compliance:
            </h3>
            <ul className="space-y-2">
              {module.theoryContent.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="flex items-start gap-2 font-bold text-gray-900 text-sm md:text-base">
                  <span className="text-amber-600">✓</span> {takeaway}
                </li>
              ))}
            </ul>
          </div>

          {/* ISO Standard Official Quote */}
          <div className="bg-sky-50 border-3 border-black rounded-2xl p-6 mb-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2 font-black text-sm uppercase text-sky-900 mb-2">
              <BookOpen className="w-4 h-4" /> Official Standard Reference
            </div>
            <p className="font-serif italic font-bold text-gray-900 text-base md:text-lg">
              "{module.theoryContent.isoStandardQuote}"
            </p>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleFinishTheory}
              className="px-8 py-4 bg-amber-400 hover:bg-amber-500 text-black font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 transition-all text-lg flex items-center gap-2"
            >
              {module.interactiveType ? 'START INTERACTIVE SIMULATION →' : 'START KNOWLEDGE QUIZ →'}
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: INTERACTIVE MINI-GAME */}
      {step === 'interactive' && (
        <div>
          {module.interactiveType === 'hazard_spotter' && <HazardSpotterGame onComplete={handleInteractiveComplete} />}
          {module.interactiveType === 'hierarchy_puzzle' && <HierarchyPuzzle onComplete={handleInteractiveComplete} />}
          {module.interactiveType === 'audit_simulator' && <AuditSimulator onComplete={handleInteractiveComplete} />}
          {module.interactiveType === 'root_cause' && <RootCauseGame onComplete={handleInteractiveComplete} />}
        </div>
      )}

      {/* STEP 4: KNOWLEDGE CHECK QUIZ */}
      {step === 'quiz' && (
        <div className="bg-white border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 md:p-10 relative">
          <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-4">
            <span className="bg-black text-white px-3 py-1 font-black rounded-lg text-xs">
              QUESTION {currentQuizIdx + 1} OF {module.quiz.length}
            </span>
            <span className="font-bold text-xs text-amber-900 bg-amber-100 px-3 py-1 border-2 border-black rounded-lg">
              Ref: {module.quiz[currentQuizIdx].clauseRef}
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-black text-black mb-6">
            {module.quiz[currentQuizIdx].question}
          </h3>

          <div className="space-y-4 mb-8">
            {module.quiz[currentQuizIdx].options.map((option, idx) => {
              const isSelected = selectedAnswers[currentQuizIdx] === idx;
              const isCorrect = idx === module.quiz[currentQuizIdx].correctIndex;

              let btnStyle = 'bg-white hover:bg-amber-50 border-black';
              if (showExplanation) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-200 border-black font-black';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-200 border-black';
                } else {
                  btnStyle = 'bg-gray-100 opacity-60 border-black';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerQuiz(idx)}
                  disabled={showExplanation}
                  className={`w-full text-left p-4 border-3 rounded-xl font-bold text-base md:text-lg transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${btnStyle}`}
                >
                  <span className="inline-block w-8 h-8 rounded-full bg-black text-white text-center text-sm leading-8 mr-3 font-black">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <div className="mb-8 p-6 bg-amber-50 border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h4 className="font-black text-lg mb-2 flex items-center gap-2 text-black">
                {selectedAnswers[currentQuizIdx] === module.quiz[currentQuizIdx].correctIndex ? '✅ Correct Answer!' : '❌ Incorrect Answer.'}
              </h4>
              <p className="text-gray-800 font-medium text-base">
                {module.quiz[currentQuizIdx].explanation}
              </p>
            </div>
          )}

          {showExplanation && (
            <div className="flex justify-end">
              <button
                onClick={handleNextQuizQuestion}
                className="px-8 py-4 bg-amber-400 hover:bg-amber-500 text-black font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 transition-all text-lg flex items-center gap-2"
              >
                {currentQuizIdx < module.quiz.length - 1 ? 'NEXT QUESTION →' : 'FINISH MODULE 🎉'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* STEP 5: CONGRATULATIONS MODULE COMPLETE */}
      {step === 'congrats' && (
        <div className="bg-white border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 text-center">
          <div className="w-24 h-24 bg-emerald-400 border-4 border-black rounded-full mx-auto flex items-center justify-center text-5xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6 animate-bounce">
            🏆
          </div>

          <h2 className="text-3xl font-black text-black mb-3">
            Module Mastered Successfully!
          </h2>
          <p className="text-gray-700 font-bold text-lg mb-6 max-w-md mx-auto">
            You have completed {module.clauseNumber} ({module.title}) and unlocked its mastery badge.
          </p>

          <div className="flex justify-center gap-4">
            <button
              onClick={onBack}
              className="px-8 py-4 bg-amber-400 hover:bg-amber-500 text-black font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 transition-all text-lg"
            >
              RETURN TO MODULE DASHBOARD →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
