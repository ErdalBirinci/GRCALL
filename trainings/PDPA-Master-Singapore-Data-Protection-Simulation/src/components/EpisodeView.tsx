import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  XCircle,
  Sparkles,
  Award,
  AlertTriangle,
  FileText,
  RotateCcw
} from 'lucide-react';
import { Episode, ChoiceOption } from '../types';
import { ComicPanel } from './ComicPanel';
import { soundManager } from '../utils/soundEffects';

interface EpisodeViewProps {
  episode: Episode;
  onBackToDashboard: () => void;
  onCompleteEpisode: (episodeId: Episode['id'], bonusScore: number, newBadgeId?: string) => void;
}

export const EpisodeView: React.FC<EpisodeViewProps> = ({
  episode,
  onBackToDashboard,
  onCompleteEpisode,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, ChoiceOption>>({});
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>({});
  const [isChapterFinished, setIsChapterFinished] = useState(false);
  const [sessionScore, setSessionScore] = useState(0);

  const currentSlide = episode.slides[currentSlideIndex];
  const totalSlides = episode.slides.length;

  const handleSelectChoice = (slideId: string, choice: ChoiceOption) => {
    if (selectedChoices[slideId]) return; // Choice locked once selected

    if (choice.isCorrect) {
      soundManager.playCorrect();
      setSessionScore((prev) => prev + choice.impactScore);
    } else {
      soundManager.playWrong();
    }

    setSelectedChoices((prev) => ({ ...prev, [slideId]: choice }));
  };

  const handleChecklistToggle = (itemId: string) => {
    soundManager.playPop();
    setChecklistState((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleNextSlide = () => {
    soundManager.playPop();
    if (currentSlideIndex < totalSlides - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
    } else {
      // Episode complete!
      soundManager.playFanfare();
      setIsChapterFinished(true);
    }
  };

  const handlePrevSlide = () => {
    soundManager.playPop();
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
    }
  };

  const handleFinishEpisode = () => {
    // Map episode to corresponding badge unlock if earned
    const badgeMap: Record<string, string> = {
      'episode-1': 'nric-guardian',
      'episode-2': 'consent-master',
      'episode-3': 'security-fortress',
      'episode-4': 'breach-responder',
      'episode-5': 'dnc-sentinel',
      'episode-6': 'pdpc-judge',
      'episode-7': 'ai-governor',
    };

    const earnedBadge = badgeMap[episode.id];
    onCompleteEpisode(episode.id, sessionScore, earnedBadge);
    onBackToDashboard();
  };

  const selectedChoiceForSlide = selectedChoices[currentSlide.id];

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Bar Navigation & Progress Meter */}
      <div className="bg-yellow-300 border-4 border-black rounded-2xl p-3 sm:p-4 shadow-[6px_6px_0_#000] flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            soundManager.playPop();
            onBackToDashboard();
          }}
          className="flex items-center gap-1.5 bg-white hover:bg-slate-100 text-black font-mono font-extrabold text-xs px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>CHAPTERS HUB</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="font-mono font-extrabold text-xs sm:text-sm text-black uppercase">
            {episode.title}
          </span>
        </div>

        {/* Slide Progress Dots / Meter */}
        <div className="flex items-center gap-1">
          {episode.slides.map((s, idx) => (
            <div
              key={s.id}
              className={`w-3 h-3 rounded-full border-2 border-black ${
                idx === currentSlideIndex
                  ? 'bg-red-500 scale-125'
                  : idx < currentSlideIndex
                  ? 'bg-emerald-400'
                  : 'bg-white'
              }`}
            />
          ))}
        </div>
      </div>

      {!isChapterFinished ? (
        <div className="space-y-6">
          {/* Main Comic Graphic Panel */}
          <ComicPanel
            slide={currentSlide}
            currentSlideIndex={currentSlideIndex}
            totalSlides={totalSlides}
          />

          {/* Interactive Choices / Decision Card Area */}
          {currentSlide.choices && currentSlide.choices.length > 0 && (
            <div className="bg-white border-4 border-black rounded-2xl p-4 sm:p-6 shadow-[8px_8px_0_#000] space-y-4">
              <h4 className="font-mono font-extrabold text-sm uppercase text-black flex items-center gap-2 border-b-2 border-black pb-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                DPO COMPLIANCE DECISION: CHOOSE YOUR ACTION
              </h4>

              <div className="grid grid-cols-1 gap-3">
                {currentSlide.choices.map((choice) => {
                  const isSelected = selectedChoiceForSlide?.id === choice.id;
                  const hasMadeChoice = Boolean(selectedChoiceForSlide);

                  return (
                    <button
                      key={choice.id}
                      disabled={hasMadeChoice}
                      onClick={() => handleSelectChoice(currentSlide.id, choice)}
                      className={`text-left p-4 rounded-xl border-3 border-black font-sans font-bold text-sm sm:text-base transition-all shadow-[4px_4px_0_#000] ${
                        hasMadeChoice
                          ? choice.isCorrect
                            ? 'bg-emerald-100 border-emerald-950 text-emerald-950'
                            : isSelected
                            ? 'bg-rose-100 border-rose-950 text-rose-950'
                            : 'bg-slate-100 text-slate-400 opacity-60'
                          : 'bg-yellow-100 hover:bg-yellow-200 text-black hover:border-black active:translate-y-0.5'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-6 h-6 rounded-full border-2 border-black shrink-0 flex items-center justify-center font-mono font-extrabold text-xs mt-0.5 ${
                            hasMadeChoice
                              ? choice.isCorrect
                                ? 'bg-emerald-500 text-white'
                                : isSelected
                                ? 'bg-rose-500 text-white'
                                : 'bg-slate-300'
                              : 'bg-yellow-400 text-black'
                          }`}
                        >
                          {choice.isCorrect && hasMadeChoice ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : !choice.isCorrect && isSelected ? (
                            <XCircle className="w-4 h-4" />
                          ) : (
                            choice.id.split('-').pop()?.toUpperCase()
                          )}
                        </div>
                        <span className="leading-snug">{choice.text}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Instant Reaction & Statutory Explanation Feedback Box */}
              {selectedChoiceForSlide && (
                <div
                  className={`p-4 rounded-xl border-3 border-black shadow-[4px_4px_0_#000] space-y-2 ${
                    selectedChoiceForSlide.isCorrect
                      ? 'bg-emerald-100 border-emerald-950 text-emerald-950'
                      : 'bg-rose-100 border-rose-950 text-rose-950'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono font-extrabold text-xs uppercase border-b border-black/20 pb-1">
                    <span className="flex items-center gap-1.5">
                      {selectedChoiceForSlide.isCorrect ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-emerald-700" />
                          <span>COMPLIANCE VERDICT: APPROVED (+{selectedChoiceForSlide.impactScore} PTS)</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-4 h-4 text-rose-700" />
                          <span>COMPLIANCE VERDICT: STATUTORY VIOLATION</span>
                        </>
                      )}
                    </span>
                    {selectedChoiceForSlide.pdpaSectionRef && (
                      <span className="bg-black text-white px-2 py-0.5 rounded text-[10px]">
                        {selectedChoiceForSlide.pdpaSectionRef}
                      </span>
                    )}
                  </div>

                  <p className="font-sans font-bold text-sm leading-relaxed">
                    {selectedChoiceForSlide.reactionText}
                  </p>

                  <p className="font-sans text-xs font-medium border-t border-black/10 pt-2">
                    <strong>LEGAL RATIONALE:</strong> {selectedChoiceForSlide.explanation}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Interactive Checklist Mode (e.g. Slide 5 of Ep 1) */}
          {currentSlide.comicStyle === 'interactive-checklist' && currentSlide.checklistItems && (
            <div className="bg-white border-4 border-black rounded-2xl p-4 sm:p-6 shadow-[8px_8px_0_#000] space-y-4">
              <h4 className="font-mono font-extrabold text-sm uppercase text-black flex items-center gap-2 border-b-2 border-black pb-2">
                <FileText className="w-4 h-4 text-blue-600" />
                INTERACTIVE NRIC AUDIT: EVALUATE EACH PRACTICE
              </h4>

              <div className="space-y-3">
                {currentSlide.checklistItems.map((item) => {
                  const userChecked = checklistState[item.id] ?? false;

                  return (
                    <div
                      key={item.id}
                      className="border-2 border-black p-3.5 rounded-xl bg-amber-50 shadow-[2px_2px_0_#000] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="font-sans font-bold text-xs sm:text-sm text-black">
                          {item.text}
                        </p>
                        <p className="text-[11px] font-medium text-slate-700">
                          {item.explanation}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`font-mono font-extrabold text-[11px] px-3 py-1 rounded-lg border-2 border-black shadow-[1px_1px_0_#000] ${
                            item.isCompliant
                              ? 'bg-emerald-300 text-emerald-950'
                              : 'bg-rose-300 text-rose-950'
                          }`}
                        >
                          {item.isCompliant ? 'COMPLIANT' : 'NON-COMPLIANT'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Case Investigation Mode (e.g. Ep 6) */}
          {currentSlide.comicStyle === 'case-investigation' && currentSlide.investigationDetails && (
            <div className="bg-slate-900 border-4 border-black text-white rounded-2xl p-4 sm:p-6 shadow-[8px_8px_0_#000] space-y-4">
              <div className="flex items-center justify-between border-b-2 border-slate-700 pb-2">
                <span className="bg-red-600 text-white font-mono font-extrabold text-xs px-2.5 py-1 rounded border border-black uppercase">
                  CONFIDENTIAL PDPC CASE FILE
                </span>
                <span className="font-mono text-xs font-bold text-amber-400">
                  SUBJECT: {currentSlide.investigationDetails.companyName}
                </span>
              </div>

              <p className="font-sans text-xs sm:text-sm leading-relaxed text-slate-200">
                {currentSlide.investigationDetails.incidentDescription}
              </p>

              {/* Evidence Dossier */}
              <div className="space-y-2 pt-2">
                <h5 className="font-mono text-xs font-extrabold uppercase text-amber-400">
                  EVIDENCE DOSSIER ATTACHMENTS
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {currentSlide.investigationDetails.evidenceFiles.map((ev, i) => (
                    <div key={i} className="bg-slate-800 border border-slate-700 p-2.5 rounded-lg">
                      <span className="font-mono font-extrabold text-cyan-400 block mb-0.5">{ev.label}</span>
                      <p className="font-sans text-slate-300 text-[11px]">{ev.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Slide Bottom Controls: Prev & Next Slide */}
          <div className="flex items-center justify-between bg-yellow-200 border-4 border-black rounded-2xl p-4 shadow-[6px_6px_0_#000]">
            <button
              onClick={handlePrevSlide}
              disabled={currentSlideIndex === 0}
              className={`flex items-center gap-1 font-mono font-extrabold text-xs px-4 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000] transition-all ${
                currentSlideIndex === 0
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-slate-300 shadow-none'
                  : 'bg-white hover:bg-slate-100 text-black active:translate-y-0.5'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>PREVIOUS PANEL</span>
            </button>

            <span className="font-mono font-extrabold text-xs text-black hidden sm:inline">
              SLIDE {currentSlideIndex + 1} / {totalSlides}
            </span>

            <button
              onClick={handleNextSlide}
              className="flex items-center gap-1 bg-black hover:bg-slate-800 text-white font-mono font-extrabold text-xs px-5 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all"
            >
              <span>{currentSlideIndex === totalSlides - 1 ? 'FINISH CHAPTER' : 'NEXT PANEL'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Chapter Completion Summary Screen */
        <div className="bg-gradient-to-br from-amber-100 via-yellow-200 to-amber-200 border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[10px_10px_0px_#000] text-center space-y-6">
          <div className="w-20 h-20 bg-yellow-400 rounded-3xl border-4 border-black flex items-center justify-center mx-auto shadow-[4px_4px_0_#000] animate-bounce">
            <Award className="w-10 h-10 text-black" />
          </div>

          <div>
            <span className="bg-emerald-500 text-white font-mono font-extrabold text-xs px-3 py-1 rounded-full border border-black uppercase tracking-wider">
              CHAPTER DEFEATED!
            </span>
            <h2 className="font-mono font-black text-2xl sm:text-4xl text-black uppercase mt-2">
              {episode.title} COMPLETED
            </h2>
            <p className="font-sans font-bold text-slate-700 text-sm mt-1 max-w-lg mx-auto">
              Outstanding work Agent! You have successfully mastered the statutory principles and scenarios in this chapter.
            </p>
          </div>

          {/* Key Takeaways Review */}
          <div className="bg-white border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0_#000] text-left max-w-2xl mx-auto space-y-2">
            <h4 className="font-mono font-extrabold text-xs uppercase text-black border-b-2 border-black pb-1">
              KEY STATUTORY TAKEAWAYS
            </h4>
            <ul className="space-y-1.5 text-xs font-bold text-slate-800">
              {episode.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <button
              onClick={handleFinishEpisode}
              className="bg-emerald-400 hover:bg-emerald-300 text-black font-mono font-extrabold text-base px-8 py-3.5 rounded-2xl border-3 border-black shadow-[4px_4px_0_#000] active:translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>CLAIM REWARDS & RETURN TO HUB</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
