import React, { useState } from 'react';
import { Chapter } from '../types';
import { ArrowLeft, CheckCircle2, Wrench, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface CaseStudySimulatorProps {
  chapter: Chapter;
  onBack: () => void;
  onCompleteCaseStudy: (chapterId: number) => void;
}

export const CaseStudySimulator: React.FC<CaseStudySimulatorProps> = ({
  chapter,
  onBack,
  onCompleteCaseStudy
}) => {
  const [selectedTaskAnswers, setSelectedTaskAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!chapter.caseStudy) return null;

  const handleSelectOption = (taskId: string, optionIdx: number) => {
    if (submitted) return;
    setSelectedTaskAnswers(prev => ({ ...prev, [taskId]: optionIdx }));
    soundFX.playClick();
  };

  const allAnswered = chapter.caseStudy.tasks.every(t => selectedTaskAnswers[t.id] !== undefined);

  const handleSubmit = () => {
    setSubmitted(true);
    soundFX.playSuccess();
    onCompleteCaseStudy(chapter.id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900 transition-transform active:translate-y-0.5"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Chapter</span>
        </button>

        <div className="flex items-center gap-2 bg-sky-200 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] font-black text-slate-900">
          <Wrench className="w-5 h-5 text-sky-800" />
          <span>Interactive Case Study</span>
        </div>
      </div>

      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-10 shadow-[8px_8px_0_0_#0f172a] relative overflow-hidden">
        <div className="inline-block bg-sky-300 border-2 border-slate-900 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider mb-4 shadow-[2px_2px_0_0_#0f172a]">
          {chapter.title}
        </div>

        <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-3">{chapter.caseStudy.title}</h2>
        <p className="text-slate-700 text-base mb-6 leading-relaxed font-medium">{chapter.caseStudy.description}</p>

        {/* Scenario Box */}
        <div className="bg-amber-50 border-3 border-slate-900 rounded-2xl p-5 mb-8 shadow-[4px_4px_0_0_#0f172a]">
          <div className="flex items-center gap-2 mb-2 font-black text-slate-900">
            <Sparkles className="w-5 h-5 text-amber-600 fill-amber-400" />
            <span>Scenario Details</span>
          </div>
          <p className="text-slate-800 font-medium text-base leading-relaxed">
            {chapter.caseStudy.scenario}
          </p>
        </div>

        {/* Tasks */}
        <div className="space-y-8 mb-8">
          {chapter.caseStudy.tasks.map((task, idx) => (
            <div key={task.id} className="bg-slate-50 border-3 border-slate-900 rounded-2xl p-6 shadow-[4px_4px_0_0_#0f172a]">
              <h4 className="text-lg font-black text-slate-900 mb-4">
                Task {idx + 1}: {task.prompt}
              </h4>

              <div className="space-y-3">
                {task.options.map((opt, optIdx) => {
                  const isSelected = selectedTaskAnswers[task.id] === optIdx;
                  let style = "bg-white border-slate-900 hover:bg-yellow-50 text-slate-900";

                  if (submitted) {
                    if (opt.correct) {
                      style = "bg-emerald-200 border-emerald-900 text-emerald-950 font-bold";
                    } else if (isSelected) {
                      style = "bg-rose-200 border-rose-900 text-rose-950 font-bold";
                    } else {
                      style = "bg-slate-100 border-slate-300 text-slate-400 opacity-60";
                    }
                  } else if (isSelected) {
                    style = "bg-yellow-200 border-slate-900 font-bold";
                  }

                  return (
                    <div key={optIdx}>
                      <button
                        disabled={submitted}
                        onClick={() => handleSelectOption(task.id, optIdx)}
                        className={`w-full text-left p-4 rounded-xl border-3 shadow-[3px_3px_0_0_#0f172a] transition-all flex items-center justify-between gap-4 ${style}`}
                      >
                        <span className="font-semibold text-sm md:text-base">{opt.text}</span>
                        {submitted && opt.correct && <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />}
                      </button>
                      {submitted && isSelected && (
                        <div className={`mt-2 p-3 rounded-xl border-2 text-sm font-medium ${opt.correct ? 'bg-emerald-50 border-emerald-400 text-emerald-900' : 'bg-rose-50 border-rose-400 text-rose-900'}`}>
                          {opt.correct ? 'Correct! ' : 'Incorrect: '} {opt.hint}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Submit or Back */}
        <div className="flex items-center justify-between pt-6 border-t-3 border-slate-900">
          <button
            onClick={() => { soundFX.playClick(); onBack(); }}
            className="font-black px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] text-slate-900"
          >
            Return to Chapter
          </button>

          {!submitted ? (
            <button
              disabled={!allAnswered}
              onClick={handleSubmit}
              className={`font-black px-8 py-3 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] flex items-center gap-2 ${allAnswered ? 'bg-yellow-300 hover:bg-yellow-400 text-slate-900 cursor-pointer' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
            >
              <span>Submit Case Solution</span>
            </button>
          ) : (
            <button
              onClick={() => { soundFX.playClick(); onBack(); }}
              className="font-black px-8 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-500 border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] text-slate-900 flex items-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Case Completed! Continue Training</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
