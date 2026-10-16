import React, { useState } from 'react';
import { Chapter } from '../types';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, Sparkles, Wrench, HelpCircle, Shield } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface StoryReaderProps {
  chapter: Chapter;
  onBack: () => void;
  onCompleteChapter: (chapterId: number, xpEarned: number) => void;
  onStartCaseStudy: (chapterId: number) => void;
  onStartQuiz: (chapterId: number) => void;
}

export const StoryReader: React.FC<StoryReaderProps> = ({
  chapter,
  onBack,
  onCompleteChapter,
  onStartCaseStudy,
  onStartQuiz
}) => {
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [feedbackState, setFeedbackState] = useState<Record<string, boolean>>({});

  const scene = chapter.scenes[currentSceneIdx];
  const isLastScene = currentSceneIdx === chapter.scenes.length - 1;

  const handleOptionSelect = (optionId: string, isCorrect: boolean, xp: number) => {
    setSelectedAnswers(prev => ({ ...prev, [scene.id]: optionId }));
    setFeedbackState(prev => ({ ...prev, [scene.id]: isCorrect }));

    if (isCorrect) {
      soundFX.playSuccess();
      onCompleteChapter(chapter.id, xp);
    } else {
      soundFX.playClick();
    }
  };

  const getAvatarBg = (avatar: string) => {
    switch (avatar) {
      case 'alex': return 'bg-sky-400 border-sky-900';
      case 'hax': return 'bg-rose-400 border-rose-900';
      case 'nova': return 'bg-amber-400 border-amber-900';
      case 'arthur': return 'bg-emerald-400 border-emerald-900';
      default: return 'bg-purple-400 border-purple-900';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900 transition-transform active:translate-y-0.5"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Modules</span>
        </button>

        <div className="flex items-center gap-2 bg-yellow-300 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] font-black text-slate-900">
          <Shield className="w-5 h-5 text-slate-900" />
          <span>{chapter.title}</span>
        </div>
      </div>

      {/* Story Visual Container */}
      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-10 shadow-[8px_8px_0_0_#0f172a] relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 w-48 h-48 bg-yellow-100 rounded-bl-full opacity-50 pointer-events-none border-b-2 border-l-2 border-slate-900" />

        {/* Scene Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-6 pb-4 border-b-3 border-slate-900">
          <div>
            <span className="text-xs font-black uppercase tracking-wider bg-slate-900 text-yellow-300 px-2.5 py-1 rounded-md border border-slate-900">
              {scene.subtitle}
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 mt-2">{scene.title}</h2>
          </div>
          <div className="text-sm font-black bg-sky-200 border-2 border-slate-900 px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#0f172a]">
            Scene {currentSceneIdx + 1} of {chapter.scenes.length}
          </div>
        </div>

        {/* Dialogues list */}
        <div className="space-y-6 mb-8">
          {scene.dialogues.map((dlg, idx) => (
            <div key={idx} className="flex flex-col sm:flex-row items-start gap-4">
              {/* Character Avatar Box */}
              <div className="flex items-center sm:flex-col gap-2 shrink-0">
                <div className={`w-16 h-16 rounded-2xl border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center justify-center font-black text-2xl text-slate-900 ${getAvatarBg(dlg.avatar)}`}>
                  {dlg.speaker.charAt(0)}
                </div>
                <div className="text-left sm:text-center">
                  <div className="text-xs font-black text-slate-900">{dlg.speaker}</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase">{dlg.role}</div>
                </div>
              </div>

              {/* Speech Bubble */}
              <div className="flex-1 bg-amber-50 border-3 border-slate-900 rounded-2xl p-5 shadow-[4px_4px_0_0_#0f172a] relative">
                {dlg.soundEffect && (
                  <div className="absolute -top-4 right-4 bg-rose-500 text-white font-black text-xs px-3 py-1 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] transform rotate-3 animate-pulse">
                    {dlg.soundEffect}
                  </div>
                )}
                <p className="text-slate-900 text-base md:text-lg font-medium leading-relaxed">
                  "{dlg.text}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Prompt / Decision Dilemma */}
        {scene.interactivePrompt && (
          <div className="bg-sky-100 border-3 border-slate-900 rounded-2xl p-6 shadow-[5px_5px_0_0_#0f172a] mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-amber-600 fill-amber-400" />
              <h3 className="text-lg font-black text-slate-900">Engineering Challenge & Decision</h3>
            </div>
            <p className="text-slate-800 font-bold mb-4 text-base">{scene.interactivePrompt.question}</p>

            <div className="space-y-3">
              {scene.interactivePrompt.options.map((opt) => {
                const isSelected = selectedAnswers[scene.id] === opt.id;
                const answered = selectedAnswers[scene.id] !== undefined;
                const isCorrectOption = opt.isCorrect;

                let btnStyle = "bg-white hover:bg-yellow-50 text-slate-900 border-slate-900";
                if (answered) {
                  if (isCorrectOption) {
                    btnStyle = "bg-emerald-200 border-emerald-900 text-emerald-950 font-bold";
                  } else if (isSelected) {
                    btnStyle = "bg-rose-200 border-rose-900 text-rose-950 font-bold";
                  } else {
                    btnStyle = "bg-slate-100 border-slate-300 text-slate-400 opacity-60";
                  }
                }

                return (
                  <div key={opt.id}>
                    <button
                      disabled={answered}
                      onClick={() => handleOptionSelect(opt.id, opt.isCorrect, opt.xpReward)}
                      className={`w-full text-left p-4 rounded-xl border-3 shadow-[3px_3px_0_0_#0f172a] transition-all flex items-center justify-between gap-4 ${btnStyle}`}
                    >
                      <span className="font-semibold text-sm md:text-base">{opt.text}</span>
                      {answered && isCorrectOption && <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />}
                      {answered && isSelected && !isCorrectOption && <XCircle className="w-6 h-6 text-rose-700 shrink-0" />}
                    </button>
                    {answered && isSelected && (
                      <div className={`mt-2 p-3 rounded-xl border-2 text-sm font-medium ${isCorrectOption ? 'bg-emerald-50 border-emerald-400 text-emerald-900' : 'bg-rose-50 border-rose-400 text-rose-900'}`}>
                        {opt.feedback}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Scene Controls */}
        <div className="flex items-center justify-between pt-6 border-t-3 border-slate-900">
          <button
            disabled={currentSceneIdx === 0}
            onClick={() => { soundFX.playClick(); setCurrentSceneIdx(prev => Math.max(0, prev - 1)); }}
            className={`font-black px-5 py-2.5 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center gap-2 ${currentSceneIdx === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-white hover:bg-slate-100 text-slate-900'}`}
          >
            <ArrowLeft className="w-4 h-4" /> Previous Scene
          </button>

          {!isLastScene ? (
            <button
              onClick={() => { soundFX.playClick(); setCurrentSceneIdx(prev => prev + 1); }}
              className="font-black px-6 py-2.5 rounded-xl bg-yellow-300 hover:bg-yellow-400 border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] text-slate-900 flex items-center gap-2"
            >
              Next Scene <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex items-center gap-3">
              {chapter.caseStudy && (
                <button
                  onClick={() => { soundFX.playClick(); onStartCaseStudy(chapter.id); }}
                  className="font-black px-5 py-2.5 rounded-xl bg-sky-300 hover:bg-sky-400 border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] text-slate-900 flex items-center gap-2"
                >
                  <Wrench className="w-4 h-4" /> Case Study
                </button>
              )}
              <button
                onClick={() => { soundFX.playClick(); onStartQuiz(chapter.id); }}
                className="font-black px-6 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-500 border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] text-slate-900 flex items-center gap-2"
              >
                <HelpCircle className="w-4 h-4" /> Take Chapter Quiz <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
