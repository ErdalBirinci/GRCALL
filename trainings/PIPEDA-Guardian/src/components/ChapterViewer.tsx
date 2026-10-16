import React, { useState } from 'react';
import { ScenarioChapter, ChoiceOption, UserProgress } from '../types';
import { ComicPanel } from './ComicPanel';
import { soundEffects } from '../utils/soundEffects';
import { Award, ArrowRight, CheckCircle, ShieldCheck, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ChapterViewerProps {
  chapter: ScenarioChapter;
  progress: UserProgress;
  onCompleteChapter: (chapterId: string, badgeToUnlock: string, earnedScore: number) => void;
  onNavigateNextChapter: () => void;
}

export const ChapterViewer: React.FC<ChapterViewerProps> = ({
  chapter,
  progress,
  onCompleteChapter,
  onNavigateNextChapter
}) => {
  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const [recordedChoices, setRecordedChoices] = useState<Record<string, ChoiceOption>>({});
  const [isEpisodeFinished, setIsEpisodeFinished] = useState(false);

  const currentPanel = chapter.panels[activePanelIndex];

  const handleMakeChoice = (panelId: string, option: ChoiceOption) => {
    setRecordedChoices(prev => ({ ...prev, [panelId]: option }));
  };

  const handleNextPanel = () => {
    if (activePanelIndex < chapter.panels.length - 1) {
      setActivePanelIndex(prev => prev + 1);
    } else {
      // Finished all panels in this chapter!
      let totalEarnedPoints = 0;
      Object.values(recordedChoices).forEach((opt: ChoiceOption) => {
        totalEarnedPoints += opt.points;
      });

      soundEffects.playBadgeUnlock();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });

      setIsEpisodeFinished(true);
      onCompleteChapter(chapter.id, chapter.badgeToUnlock, totalEarnedPoints);
    }
  };

  const handlePrevPanel = () => {
    if (activePanelIndex > 0) {
      setActivePanelIndex(prev => prev - 1);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      
      {/* Episode Header Banner */}
      <div className="bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-400 border-4 border-black p-5 md:p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="bg-black text-yellow-300 font-mono text-xs px-2.5 py-1 rounded font-black uppercase tracking-wider border border-white">
              EPISODE {chapter.episodeNumber}
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black mt-1">
              {chapter.title}
            </h2>
            <p className="text-sm font-bold text-gray-800 mt-1">
              {chapter.subtitle}
            </p>
          </div>

          <div className="bg-white border-2 border-black p-3 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-center">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-600 block">
              CHAPTER BADGE
            </span>
            <div className="flex items-center gap-1.5 font-black text-xs text-black mt-0.5">
              <Award className="w-4 h-4 text-pink-600" />
              <span>{chapter.badgeToUnlock}</span>
            </div>
          </div>
        </div>
      </div>

      {!isEpisodeFinished ? (
        <div>
          {/* Active Panel View */}
          <ComicPanel
            panel={currentPanel}
            panelIndex={activePanelIndex}
            totalPanels={chapter.panels.length}
            selectedChoiceId={recordedChoices[currentPanel.id]?.id}
            onMakeChoice={handleMakeChoice}
            onNextPanel={handleNextPanel}
            onPrevPanel={activePanelIndex > 0 ? handlePrevPanel : undefined}
          />
        </div>
      ) : (
        /* Episode Victory Summary Screen */
        <div className="bg-white border-4 border-black rounded-2xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center space-y-6 my-6">
          <div className="inline-block bg-yellow-300 border-3 border-black p-4 rounded-full text-5xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            🏆
          </div>

          <div>
            <h3 className="text-3xl font-black text-black">
              EPISODE {chapter.episodeNumber} COMPLETED!
            </h3>
            <p className="text-sm font-bold text-gray-700 mt-2 max-w-lg mx-auto">
              You guided Apex Global through high-stakes PIPEDA challenges and earned the{' '}
              <span className="text-pink-600 font-black">{chapter.badgeToUnlock}</span> badge!
            </p>
          </div>

          <div className="bg-cyan-50 border-2 border-black p-4 rounded-xl max-w-md mx-auto shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <h4 className="font-extrabold text-xs uppercase tracking-widest text-black mb-2">
              EXECUTIVE COMPLIANCE SUMMARY
            </h4>
            <div className="text-xs text-gray-800 space-y-1 text-left">
              <p>✔ Principles applied in this chapter: <strong>PIPEDA Schedule 1</strong></p>
              <p>✔ OPC Inspector Verdict: <strong>PASSED WITH HONORS</strong></p>
              <p>✔ PIPEDA Badge Unlocked: <strong>{chapter.badgeToUnlock}</strong></p>
            </div>
          </div>

          <div className="pt-4 flex justify-center">
            <button
              onClick={() => {
                soundEffects.playPageFlip();
                onNavigateNextChapter();
              }}
              className="bg-yellow-400 hover:bg-yellow-300 text-black border-3 border-black px-8 py-3.5 rounded-2xl text-base font-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              <span>CONTINUE TO NEXT EPISODE</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
