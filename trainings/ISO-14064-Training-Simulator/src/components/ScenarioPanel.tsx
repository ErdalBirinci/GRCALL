import React, { useState } from 'react';
import { ScenarioDialogue, QuizQuestion } from '../types';
import { ArrowRight, CheckCircle2, XCircle, Sparkles } from 'lucide-react';

interface ScenarioPanelProps {
  dialogues: ScenarioDialogue[];
  interactivePrompt?: {
    question: string;
    options: {
      text: string;
      isCorrect: boolean;
      feedback: string;
    }[];
  };
  quiz?: QuizQuestion[];
  onCompleteScenario: () => void;
}

export const ScenarioPanel: React.FC<ScenarioPanelProps> = ({
  dialogues,
  interactivePrompt,
  quiz,
  onCompleteScenario
}) => {
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [answeredPrompt, setAnsweredPrompt] = useState(false);

  // Quiz state
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<number, number>>({});
  const [showQuizResults, setShowQuizResults] = useState(false);

  const isDialogueDone = currentDialogueIndex >= dialogues.length;
  const isPromptPhase = isDialogueDone && interactivePrompt && !answeredPrompt;
  const isQuizPhase = isDialogueDone && (!interactivePrompt || answeredPrompt) && quiz && !showQuizResults && currentQuizIndex < quiz.length;
  const isFinished = isDialogueDone && (!interactivePrompt || answeredPrompt) && (!quiz || showQuizResults || currentQuizIndex >= (quiz?.length || 0));

  const handleNextDialogue = () => {
    if (currentDialogueIndex < dialogues.length) {
      setCurrentDialogueIndex(prev => prev + 1);
    }
  };

  const handleSelectPromptOption = (index: number) => {
    setSelectedOptionIndex(index);
    setAnsweredPrompt(true);
  };

  const handleAnswerQuiz = (optionIndex: number) => {
    setSelectedQuizAnswers(prev => ({ ...prev, [currentQuizIndex]: optionIndex }));
  };

  const handleNextQuizQuestion = () => {
    if (quiz && currentQuizIndex + 1 < quiz.length) {
      setCurrentQuizIndex(prev => prev + 1);
    } else {
      setShowQuizResults(true);
    }
  };

  const currentDialogue = dialogues[currentDialogueIndex];

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 font-sans">
      {/* Storyline Container Frame */}
      <div className="bg-amber-50 border-4 border-black rounded-xl shadow-[8px_8px_0_0_#000] p-6 relative overflow-hidden">
        
        {/* Halftone dot texture overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Top Header tag */}
        <div className="flex items-center justify-between mb-6 border-b-3 border-black pb-3">
          <div className="flex items-center gap-2">
            <span className="bg-yellow-400 text-black border-2 border-black font-black px-3 py-1 text-xs uppercase transform -rotate-2 shadow-[2px_2px_0_0_#000]">
              STORY PANEL #{currentDialogueIndex + 1}
            </span>
            <span className="text-xs font-bold text-gray-700 uppercase">
              ISO 14064 Interactive Storyline
            </span>
          </div>
          <div className="text-xs font-black bg-black text-white px-3 py-1 rounded">
            STEP {Math.min(currentDialogueIndex + 1, dialogues.length)} / {dialogues.length}
          </div>
        </div>

        {/* Dialogues Phase */}
        {!isDialogueDone && currentDialogue && (
          <div className="space-y-6 my-4">
            {/* Sound Effect Banner */}
            {currentDialogue.soundEffect && (
              <div className="flex justify-center my-2">
                <span className="bg-yellow-300 text-black border-3 border-black px-5 py-1 text-2xl font-black uppercase tracking-widest transform rotate-3 shadow-[4px_4px_0_0_#000] animate-pulse">
                  {currentDialogue.soundEffect}
                </span>
              </div>
            )}

            {/* Character Speech Bubble Layout */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-white border-3 border-black p-6 rounded-2xl shadow-[5px_5px_0_0_#000] relative">
              {/* Character Avatar */}
              <div className="flex flex-col items-center shrink-0">
                <div className="w-20 h-20 bg-amber-200 border-3 border-black rounded-2xl flex items-center justify-center text-4xl shadow-[3px_3px_0_0_#000] transform -rotate-3">
                  {currentDialogue.avatar}
                </div>
                <span className="mt-2 font-black text-xs uppercase bg-black text-yellow-300 px-2 py-0.5 rounded">
                  {currentDialogue.speaker}
                </span>
              </div>

              {/* Speech Bubble Tail / Text */}
              <div className="flex-1 relative">
                <div className="absolute -left-3 top-4 hidden sm:block w-4 h-4 bg-white border-l-3 border-t-3 border-black transform -rotate-45" />
                <p className="text-lg sm:text-xl font-bold text-gray-900 leading-relaxed font-sans">
                  "{currentDialogue.text}"
                </p>
                {currentDialogue.explanation && (
                  <div className="mt-3 p-3 bg-yellow-50 border-2 border-black rounded-lg text-xs font-bold text-amber-900">
                    💡 <strong>ISO 14064 Insight:</strong> {currentDialogue.explanation}
                  </div>
                )}
              </div>
            </div>

            {/* Next Button */}
            <div className="flex justify-end pt-4">
              <button
                onClick={handleNextDialogue}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-black px-6 py-3 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all flex items-center gap-2 text-base uppercase tracking-wider"
              >
                Next Panel <ArrowRight className="w-5 h-5 stroke-[3]" />
              </button>
            </div>
          </div>
        )}

        {/* Interactive Decision Prompt Phase */}
        {isPromptPhase && interactivePrompt && (
          <div className="space-y-6 my-4 bg-white border-3 border-black p-6 rounded-2xl shadow-[6px_6px_0_0_#000]">
            <div className="flex items-center gap-2">
              <span className="bg-purple-600 text-white border-2 border-black px-3 py-1 text-xs font-black uppercase">
                ⚡ Interactive Challenge
              </span>
            </div>
            <h3 className="text-xl font-black text-gray-900">
              {interactivePrompt.question}
            </h3>

            <div className="space-y-3">
              {interactivePrompt.options.map((option, idx) => {
                const isSelected = selectedOptionIndex === idx;
                let btnStyle = 'bg-white hover:bg-amber-100 border-black';
                if (answeredOption(isSelected, option.isCorrect, answeredPrompt)) {
                  btnStyle = option.isCorrect 
                    ? 'bg-emerald-200 border-emerald-600 font-bold' 
                    : 'bg-rose-200 border-rose-600 font-bold';
                }

                return (
                  <button
                    key={idx}
                    disabled={answeredPrompt}
                    onClick={() => handleSelectPromptOption(idx)}
                    className={`w-full text-left p-4 border-3 rounded-xl shadow-[3px_3px_0_0_#000] transition-all flex items-start justify-between gap-4 ${btnStyle}`}
                  >
                    <span className="font-bold text-gray-900 text-base">{option.text}</span>
                    {answeredPrompt && isSelected && (
                      option.isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                      ) : (
                        <XCircle className="w-6 h-6 text-rose-700 shrink-0" />
                      )
                    )}
                  </button>
                );
              })}
            </div>

            {answeredPrompt && selectedOptionIndex !== null && (
              <div className={`p-4 border-3 border-black rounded-xl shadow-[3px_3px_0_0_#000] ${
                interactivePrompt.options[selectedOptionIndex].isCorrect ? 'bg-emerald-100' : 'bg-rose-100'
              }`}>
                <p className="font-black text-base mb-1">
                  {interactivePrompt.options[selectedOptionIndex].isCorrect ? '🎉 Correct Decision!' : '❌ Incorrect Decision!'}
                </p>
                <p className="text-sm font-semibold text-gray-800">
                  {interactivePrompt.options[selectedOptionIndex].feedback}
                </p>
                <button
                  onClick={() => {
                    setAnsweredPrompt(true);
                  }}
                  className="mt-4 bg-black text-yellow-300 font-black px-5 py-2 border-2 border-black rounded-lg text-sm uppercase shadow-[3px_3px_0_0_#555] hover:bg-gray-800 transition-all flex items-center gap-2"
                >
                  Continue Story <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Quiz Phase */}
        {isQuizPhase && quiz && !showQuizResults && (
          <div className="space-y-6 my-4 bg-white border-3 border-black p-6 rounded-2xl shadow-[6px_6px_0_0_#000]">
            <div className="flex items-center justify-between">
              <span className="bg-sky-400 text-black border-2 border-black px-3 py-1 text-xs font-black uppercase">
                📝 Knowledge Check ({currentQuizIndex + 1} / {quiz.length})
              </span>
            </div>
            
            <h3 className="text-xl font-black text-gray-900">
              {quiz[currentQuizIndex].question}
            </h3>

            <div className="space-y-3">
              {quiz[currentQuizIndex].options.map((opt, oIdx) => {
                const isSelected = selectedQuizAnswers[currentQuizIndex] === oIdx;
                return (
                  <button
                    key={oIdx}
                    onClick={() => handleAnswerQuiz(oIdx)}
                    className={`w-full text-left p-4 border-3 rounded-xl shadow-[3px_3px_0_0_#000] transition-all flex items-center justify-between font-bold text-base ${
                      isSelected ? 'bg-yellow-300 border-black translate-x-[-2px] translate-y-[-2px]' : 'bg-white hover:bg-gray-50 border-black'
                    }`}
                  >
                    <span>{opt}</span>
                    <div className={`w-6 h-6 rounded-full border-2 border-black flex items-center justify-center ${isSelected ? 'bg-black text-yellow-300' : 'bg-white'}`}>
                      {isSelected ? '✓' : ''}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-4">
              <button
                disabled={selectedQuizAnswers[currentQuizIndex] === undefined}
                onClick={handleNextQuizQuestion}
                className={`font-black px-6 py-3 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] flex items-center gap-2 uppercase tracking-wider ${
                  selectedQuizAnswers[currentQuizIndex] !== undefined
                    ? 'bg-yellow-400 hover:bg-yellow-500 cursor-pointer'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {currentQuizIndex + 1 < quiz.length ? 'Next Question' : 'See Results'} <ArrowRight className="w-5 h-5 stroke-[3]" />
              </button>
            </div>
          </div>
        )}

        {/* Quiz Results Summary */}
        {showQuizResults && quiz && (
          <div className="space-y-6 my-4 bg-white border-3 border-black p-6 rounded-2xl shadow-[6px_6px_0_0_#000]">
            <div className="text-center">
              <span className="bg-emerald-400 text-black border-2 border-black px-4 py-1 text-sm font-black uppercase">
                🏆 Chapter Quiz Complete!
              </span>
              <h3 className="text-2xl font-black mt-3 text-gray-900">
                Great Job, Carbon Hero!
              </h3>
            </div>

            <div className="space-y-4">
              {quiz.map((q, qIdx) => {
                const userAns = selectedQuizAnswers[qIdx];
                const isCorrect = userAns === q.correctIndex;
                return (
                  <div key={q.id} className={`p-4 border-2 border-black rounded-xl ${isCorrect ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                    <div className="flex items-start gap-2">
                      {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />}
                      <div>
                        <p className="font-bold text-sm text-gray-900">{q.question}</p>
                        <p className="text-xs font-semibold mt-1 text-gray-700">
                          Your answer: <span className={isCorrect ? 'text-emerald-800 font-bold' : 'text-rose-800 font-bold'}>{q.options[userAns]}</span>
                        </p>
                        {!isCorrect && (
                          <p className="text-xs font-semibold text-emerald-800 mt-0.5">
                            Correct answer: {q.options[q.correctIndex]}
                          </p>
                        )}
                        <p className="text-xs text-gray-600 mt-2 bg-white p-2 border border-black rounded">
                          📖 <strong>Explanation:</strong> {q.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={onCompleteScenario}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-black px-8 py-3 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center gap-2 uppercase tracking-wider text-base"
              >
                Complete Chapter & Claim Badge <Sparkles className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* If no quiz or prompt, finished */}
        {isFinished && (!quiz || showQuizResults) && (!interactivePrompt || answeredPrompt) && !quiz && (
          <div className="text-center py-8 space-y-4 bg-white border-3 border-black p-6 rounded-2xl shadow-[6px_6px_0_0_#000]">
            <span className="text-5xl">🎉</span>
            <h3 className="text-2xl font-black uppercase">Episode Scenario Completed!</h3>
            <p className="font-bold text-gray-700">You have mastered this training episode.</p>
            <button
              onClick={onCompleteScenario}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-black px-8 py-3 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all uppercase tracking-wider text-base inline-flex items-center gap-2"
            >
              Finish Chapter & Claim Badge <Sparkles className="w-5 h-5" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

function answeredOption(isSelected: boolean, isCorrect: boolean, answeredPrompt: boolean) {
  return answeredPrompt && isSelected;
}
