import React, { useState } from 'react';
import { CHAPTERS } from '../data/simulationData';
import { Chapter, ChapterScenario, ScenarioChoice } from '../types';
import { StoryPanel } from './StoryPanel';
import { MessageSquare, CheckCircle2, ArrowRight, Shield, Award, AlertCircle } from 'lucide-react';

interface ChapterViewProps {
  currentChapterId: number;
  onCompleteScenario: (scenarioId: string, complianceDelta: number, budgetDelta: number) => void;
  onCompleteChapter: (chapterId: number) => void;
  onSelectChapter: (id: number) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  currentChapterId,
  onCompleteScenario,
  onCompleteChapter,
  onSelectChapter
}) => {
  const chapter = CHAPTERS.find((c) => c.id === currentChapterId) || CHAPTERS[0];
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<ScenarioChoice | null>(null);
  const [scenarioCompleted, setScenarioCompleted] = useState(false);

  const currentScenario: ChapterScenario = chapter.scenarios[activeScenarioIdx] || chapter.scenarios[0];

  const handleChoose = (choice: ScenarioChoice) => {
    setSelectedChoice(choice);
    setScenarioCompleted(true);
    onCompleteScenario(currentScenario.id, choice.complianceImpact, choice.budgetImpact);
  };

  const handleNextScenario = () => {
    setSelectedChoice(null);
    setScenarioCompleted(false);
    if (activeScenarioIdx < chapter.scenarios.length - 1) {
      setActiveScenarioIdx(activeScenarioIdx + 1);
    } else {
      onCompleteChapter(chapter.id);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Chapter Selection Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            onClick={() => {
              onSelectChapter(ch.id);
              setActiveScenarioIdx(0);
              setSelectedChoice(null);
              setScenarioCompleted(false);
            }}
            className={`px-4 py-2 rounded-xl font-bold text-xs border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] shrink-0 transition-all flex items-center gap-2 ${
              ch.id === currentChapterId
                ? 'bg-yellow-300 text-zinc-900 translate-y-0.5 shadow-none'
                : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-amber-100'
            }`}
          >
            <span>Chapter {ch.id}</span>
            {ch.id < currentChapterId && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
          </button>
        ))}
      </div>

      {/* Chapter Title & Objectives */}
      <StoryPanel title={chapter.title} soundEffect="*EPISODE START*">
        <div className="space-y-4">
          <p className="text-sm md:text-base font-bold text-indigo-700 dark:text-indigo-300 italic">
            "{chapter.subtitle}"
          </p>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {chapter.description}
          </p>

          <div className="bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-zinc-700 rounded-xl p-4 shadow-[3px_3px_0px_#18181b] space-y-2">
            <h4 className="font-black text-xs uppercase tracking-wider text-zinc-500">Learning Objectives (학습 목표):</h4>
            <ul className="list-disc list-inside text-xs space-y-1 text-zinc-800 dark:text-zinc-200 font-medium">
              {chapter.learningObjectives.map((obj, i) => (
                <li key={i}>{obj}</li>
              ))}
            </ul>
          </div>
        </div>
      </StoryPanel>

      {/* Scenario Panel */}
      <StoryPanel title={`Scenario ${activeScenarioIdx + 1}: ${currentScenario.title}`} soundEffect={currentScenario.dialogues[0]?.soundEffect || '*ACTION*'}>
        <div className="space-y-6">
          <p className="text-xs md:text-sm font-medium text-zinc-600 dark:text-zinc-400 bg-amber-100 dark:bg-amber-950/60 p-3 rounded-lg border border-zinc-900">
            📍 <strong>Situation:</strong> {currentScenario.situation}
          </p>

          {/* Speech Bubbles */}
          <div className="space-y-4 py-2">
            {currentScenario.dialogues.map((dlg, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 ${idx % 2 === 1 ? 'flex-row-reverse text-right' : ''}`}
              >
                <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-black flex items-center justify-center border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] shrink-0 text-sm">
                  {dlg.speaker === 'Agent Jin (You)' ? '🛡️' : dlg.speaker.includes('CEO') ? '👔' : '💻'}
                </div>
                <div className={`relative max-w-xl p-4 rounded-2xl border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] text-xs md:text-sm font-bold ${
                  idx % 2 === 1 ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-900 dark:text-indigo-100' : 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                }`}>
                  <strong className="block text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">{dlg.speaker}</strong>
                  <p className="leading-relaxed">{dlg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Decision Choices */}
          <div className="space-y-3 pt-4 border-t-2 border-dashed border-zinc-300 dark:border-zinc-700">
            <h4 className="font-black text-xs uppercase tracking-wider text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-600" /> Choose Your Decision as CISO:
            </h4>

            {!scenarioCompleted ? (
              <div className="grid grid-cols-1 gap-3">
                {currentScenario.choices.map((choice) => (
                  <button
                    key={choice.id}
                    onClick={() => handleChoose(choice)}
                    className="w-full text-left p-4 bg-white dark:bg-zinc-800 hover:bg-yellow-100 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 font-bold rounded-xl border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] transition-all text-xs md:text-sm flex items-start justify-between gap-4 group"
                  >
                    <span className="leading-relaxed">{choice.text}</span>
                    <span className="shrink-0 bg-indigo-600 text-white p-1 rounded group-hover:bg-indigo-700">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-4 animate-fadeIn">
                <div className={`p-4 rounded-xl border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] ${selectedChoice?.isCorrect ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-100' : 'bg-rose-100 dark:bg-rose-950 text-rose-900 dark:text-rose-100'}`}>
                  <div className="flex items-center gap-2 font-black text-sm mb-2">
                    {selectedChoice?.isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <AlertCircle className="w-5 h-5 text-rose-600" />}
                    <span>{selectedChoice?.isCorrect ? 'Compliant & Correct Decision!' : 'Non-Compliance / Risk Detected!'}</span>
                  </div>
                  <p className="text-xs leading-relaxed font-medium mb-2">{selectedChoice?.feedback}</p>
                  <div className="text-[10px] uppercase tracking-wider font-bold opacity-75">
                    Regulation Reference: {selectedChoice?.clauseReference}
                  </div>
                </div>

                <button
                  onClick={handleNextScenario}
                  className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-zinc-900 font-black rounded-xl border-3 border-zinc-900 shadow-[4px_4px_0px_#18181b] transition-all text-sm uppercase tracking-wide flex items-center justify-center gap-2"
                >
                  <span>{activeScenarioIdx < chapter.scenarios.length - 1 ? 'Next Scenario in Chapter' : 'Complete Chapter & Continue'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </StoryPanel>

      {/* Chapter Summary Takeaways */}
      <StoryPanel title="Chapter Summary Takeaways (핵심 요약)" soundEffect="*KEY-POINTS*">
        <ul className="space-y-2">
          {chapter.summaryPoints.map((pt, i) => (
            <li key={i} className="flex items-start gap-2 text-xs md:text-sm font-medium text-zinc-800 dark:text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0 mt-1.5 border border-zinc-900"></span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </StoryPanel>
    </div>
  );
};
