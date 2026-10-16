import React, { useState } from 'react';
import { Chapter, StoryScene, ScenarioChoice, QuizQuestion } from '../types';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, Award, Sparkles, HelpCircle } from 'lucide-react';

interface ChapterViewProps {
  chapter: Chapter;
  onCompleteChapter: (chapterId: number, score: number) => void;
  onGoBack: () => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  onCompleteChapter,
  onGoBack
}) => {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, ScenarioChoice>>({});
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const currentScene: StoryScene = chapter.scenes[currentSceneIndex];
  const totalScenes = chapter.scenes.length;

  const handleSelectChoice = (sceneId: string, choice: ScenarioChoice) => {
    setSelectedChoices(prev => ({ ...prev, [sceneId]: choice }));
  };

  const handleNextScene = () => {
    if (currentSceneIndex < totalScenes - 1) {
      setCurrentSceneIndex(prev => prev + 1);
    } else {
      setShowQuiz(true);
    }
  };

  const handlePrevScene = () => {
    if (showQuiz) {
      setShowQuiz(false);
    } else if (currentSceneIndex > 0) {
      setCurrentSceneIndex(prev => prev - 1);
    }
  };

  const handleQuizOptionSelect = (qIndex: number, optIndex: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [qIndex]: optIndex }));
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    chapter.quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) {
        correctCount++;
      }
    });
    const percentage = Math.round((correctCount / chapter.quiz.length) * 100);
    setQuizScore(percentage);
    setQuizSubmitted(true);
    onCompleteChapter(chapter.id, percentage);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-6 bg-white border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_0_#000]">
        <button
          onClick={onGoBack}
          className="flex items-center gap-2 px-4 py-2 bg-neutral-100 hover:bg-neutral-200 border-2 border-black rounded-xl font-bold text-sm shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="text-center">
          <span className="text-xs font-black uppercase tracking-widest bg-yellow-300 px-3 py-1 border border-black rounded-full shadow-[1px_1px_0_0_#000]">
            Chapter {chapter.id} of 8
          </span>
          <h2 className="text-lg font-black text-neutral-900 mt-1">{chapter.title}</h2>
        </div>

        <div className="text-xs font-bold text-neutral-700 bg-emerald-100 border border-emerald-400 px-3 py-1.5 rounded-xl">
          {showQuiz ? 'Final Quiz' : `Scene ${currentSceneIndex + 1}/${totalScenes}`}
        </div>
      </div>

      {!showQuiz ? (
        /* Interactive Scene View */
        <div className="space-y-6">
          {/* Scene Title Banner */}
          <div className="bg-gradient-to-r from-amber-200 via-yellow-100 to-emerald-200 border-3 border-black rounded-2xl p-4 shadow-[5px_5px_0_0_#000] flex items-center justify-between">
            <div>
              <span className="text-xs font-black text-neutral-600 uppercase tracking-wide">{currentScene.subtitle}</span>
              <h3 className="text-xl md:text-2xl font-black text-neutral-900">{currentScene.title}</h3>
            </div>
            <div className="text-3xl">🎨</div>
          </div>

          {/* Dialogues Panel */}
          <div className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-6">
            <div className="space-y-6">
              {currentScene.dialogues.map((dialogue) => {
                const isNarrator = dialogue.speaker === 'narrator';
                return (
                  <div
                    key={dialogue.id}
                    className={`flex items-start gap-4 ${
                      dialogue.speaker === 'alex' ? 'flex-row' : dialogue.speaker === 'carl' || dialogue.speaker === 'arthur' ? 'flex-row-reverse' : 'flex-col items-center'
                    }`}
                  >
                    {!isNarrator && (
                      <div className="flex-shrink-0 w-14 h-14 bg-amber-200 border-3 border-black rounded-2xl flex items-center justify-center text-3xl shadow-[3px_3px_0_0_#000]">
                        {dialogue.avatar}
                      </div>
                    )}

                    <div
                      className={`relative max-w-2xl p-5 rounded-2xl border-3 border-black shadow-[4px_4px_0_0_#000] ${
                        isNarrator
                          ? 'w-full bg-yellow-100 text-center font-bold text-neutral-800'
                          : dialogue.speaker === 'alex'
                          ? 'bg-emerald-50 text-neutral-900'
                          : dialogue.speaker === 'brenda'
                          ? 'bg-pink-50 text-neutral-900'
                          : dialogue.speaker === 'arthur'
                          ? 'bg-purple-50 text-neutral-900'
                          : 'bg-sky-50 text-neutral-900'
                      }`}
                    >
                      {!isNarrator && (
                        <div className="text-xs font-black text-neutral-500 uppercase tracking-wide mb-1">
                          {dialogue.speakerName}
                        </div>
                      )}
                      <p className="text-base md:text-lg font-medium leading-relaxed">
                        {dialogue.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Choice for the Scene */}
            {currentScene.interactiveChoice && (
              <div className="mt-8 pt-6 border-t-3 border-black space-y-4">
                <div className="flex items-center gap-2 bg-yellow-300 border-2 border-black px-4 py-2 rounded-xl font-black text-sm w-fit shadow-[2px_2px_0_0_#000]">
                  <span>⚡</span> ISO Decision Challenge
                </div>

                <h4 className="text-lg font-black text-neutral-900">
                  {currentScene.interactiveChoice.question}
                </h4>

                <div className="grid grid-cols-1 gap-3">
                  {currentScene.interactiveChoice.choices.map((choice) => {
                    const isSelected = selectedChoices[currentScene.id]?.id === choice.id;
                    return (
                      <button
                        key={choice.id}
                        onClick={() => handleSelectChoice(currentScene.id, choice)}
                        className={`text-left p-4 rounded-xl border-3 border-black font-bold transition-all shadow-[3px_3px_0_0_#000] flex items-start justify-between gap-4 ${
                          isSelected
                            ? choice.isCorrect
                              ? 'bg-emerald-200 border-black'
                              : 'bg-rose-200 border-black'
                            : 'bg-white hover:bg-neutral-50'
                        }`}
                      >
                        <span className="text-sm md:text-base leading-relaxed">{choice.text}</span>
                        {isSelected && (
                          <span className="flex-shrink-0">
                            {choice.isCorrect ? <CheckCircle className="w-6 h-6 text-emerald-800" /> : <XCircle className="w-6 h-6 text-rose-800" />}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedChoices[currentScene.id] && (
                  <div
                    className={`p-4 rounded-xl border-3 border-black font-medium text-sm shadow-[3px_3px_0_0_#000] ${
                      selectedChoices[currentScene.id].isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                    }`}
                  >
                    <div className="font-black mb-1">
                      {selectedChoices[currentScene.id].isCorrect ? '✅ Correct!' : '❌ Not quite right:'}
                    </div>
                    {selectedChoices[currentScene.id].explanation}
                  </div>
                )}
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-6 border-t-3 border-black">
              <button
                onClick={handlePrevScene}
                disabled={currentSceneIndex === 0}
                className="flex items-center gap-2 px-5 py-2.5 bg-neutral-200 hover:bg-neutral-300 disabled:opacity-40 disabled:cursor-not-allowed border-2 border-black rounded-xl font-bold text-sm shadow-[3px_3px_0_0_#000]"
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>

              <button
                onClick={handleNextScene}
                className="flex items-center gap-2 px-6 py-2.5 bg-emerald-400 hover:bg-emerald-500 border-3 border-black rounded-xl font-black text-sm shadow-[4px_4px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
              >
                {currentSceneIndex === totalScenes - 1 ? 'Take Chapter Quiz 📝' : 'Next Scene'} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Checkpoint Quiz View */
        <div className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-6">
          <div className="flex items-center justify-between border-b-3 border-black pb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider bg-purple-200 px-3 py-1 border border-black rounded-full shadow-[1px_1px_0_0_#000]">
                Knowledge Check
              </span>
              <h3 className="text-2xl font-black text-neutral-900 mt-2">Chapter {chapter.id} Exam</h3>
            </div>
            <button
              onClick={() => setShowQuiz(false)}
              className="text-sm font-bold text-neutral-600 underline hover:text-black"
            >
              Review Scenes
            </button>
          </div>

          <div className="space-y-8">
            {chapter.quiz.map((q, qIndex) => {
              const chosenOpt = quizAnswers[qIndex];
              const isCorrect = chosenOpt === q.correctIndex;

              return (
                <div key={q.id} className="bg-neutral-50 border-3 border-black rounded-2xl p-6 shadow-[4px_4px_0_0_#000] space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-base md:text-lg font-black text-neutral-900">
                      Q{qIndex + 1}. {q.question}
                    </h4>
                    <span className="text-xs font-bold bg-amber-200 border border-black px-2.5 py-1 rounded-md flex-shrink-0">
                      {q.clauseRef}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {q.options.map((opt, optIndex) => {
                      const isSelected = chosenOpt === optIndex;
                      let btnStyle = 'bg-white hover:bg-neutral-100 border-black';

                      if (quizSubmitted) {
                        if (optIndex === q.correctIndex) {
                          btnStyle = 'bg-emerald-200 border-black font-black';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'bg-rose-200 border-black';
                        }
                      } else if (isSelected) {
                        btnStyle = 'bg-yellow-200 border-black font-bold';
                      }

                      return (
                        <button
                          key={optIndex}
                          onClick={() => handleQuizOptionSelect(qIndex, optIndex)}
                          disabled={quizSubmitted}
                          className={`text-left p-3.5 rounded-xl border-2 font-medium text-sm shadow-[2px_2px_0_0_#000] transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {quizSubmitted && optIndex === q.correctIndex && <CheckCircle className="w-5 h-5 text-emerald-800 flex-shrink-0" />}
                          {quizSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-800 flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="p-3 bg-white border-2 border-black rounded-xl text-xs font-medium text-neutral-700">
                      <span className="font-black text-neutral-900">Explanation:</span> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Submit / Results footer */}
          <div className="pt-6 border-t-3 border-black flex flex-col sm:flex-row items-center justify-between gap-4">
            {!quizSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(quizAnswers).length < chapter.quiz.length}
                className="w-full sm:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 disabled:cursor-not-allowed border-3 border-black rounded-xl font-black text-base shadow-[4px_4px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
              >
                Submit Chapter Exam 🎯
              </button>
            ) : (
              <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="bg-yellow-200 border-3 border-black px-5 py-3 rounded-xl font-black text-lg shadow-[4px_4px_0_0_#000] flex items-center gap-3">
                  <span>🏆</span> Quiz Score: {quizScore}% {quizScore >= 75 ? '(Passed! 🎉)' : '(Needs Review)'}
                </div>

                <button
                  onClick={onGoBack}
                  className="w-full sm:w-auto px-6 py-3.5 bg-emerald-400 hover:bg-emerald-500 border-3 border-black rounded-xl font-black text-base shadow-[4px_4px_0_0_#000]"
                >
                  Return to Dashboard →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
