import React, { useState } from 'react';
import { PlayerState } from '../types';
import {
  CAREER_TRACKS_DATABASE,
  CareerTrack,
  CareerElective,
  isTrackUnlocked,
  isElectiveUnlocked
} from '../data/careerPathsData';
import {
  Award,
  ShieldCheck,
  Network,
  Siren,
  Lock,
  Unlock,
  CheckCircle2,
  Sparkles,
  Zap,
  ArrowRight,
  ChevronRight,
  HelpCircle,
  X,
  Play,
  RotateCcw,
  Check,
  FileText
} from 'lucide-react';

interface Props {
  playerState: PlayerState;
  onSelectTrack: (trackId: string) => void;
  onCompleteElective: (electiveId: string, rewardXp: number) => void;
  onNavigateTab?: (tab: string) => void;
}

export const CareerPathsView: React.FC<Props> = ({
  playerState,
  onSelectTrack,
  onCompleteElective,
  onNavigateTab
}) => {
  const [activeTrackId, setActiveTrackId] = useState<string>(
    playerState.selectedTrackId || 'auditor'
  );
  const [selectedElective, setSelectedElective] = useState<CareerElective | null>(null);

  // Interactive elective simulator state
  const [simAnswers, setSimAnswers] = useState<Record<string, boolean>>({});
  const [simSubmitted, setSimSubmitted] = useState(false);

  const selectedTrack =
    CAREER_TRACKS_DATABASE.find((t) => t.id === activeTrackId) || CAREER_TRACKS_DATABASE[0];

  const completedElectives = playerState.completedElectiveIds || [];

  const handleSelectTrackClick = (trackId: string) => {
    setActiveTrackId(trackId);
    onSelectTrack(trackId);
  };

  const handleLaunchElective = (elective: CareerElective) => {
    setSelectedElective(elective);
    setSimAnswers({});
    setSimSubmitted(false);
  };

  const handleToggleAnswer = (itemId: string, val: boolean) => {
    if (simSubmitted) return;
    setSimAnswers((prev) => ({
      ...prev,
      [itemId]: val
    }));
  };

  const handleSubmitSim = () => {
    setSimSubmitted(true);
  };

  const calculateSimScore = (elective: CareerElective) => {
    let correctCount = 0;
    elective.scenario.items.forEach((item) => {
      const userVal = simAnswers[item.id];
      if (userVal === item.isCompliant) {
        correctCount++;
      }
    });
    return {
      correctCount,
      total: elective.scenario.items.length,
      passed: correctCount === elective.scenario.items.length
    };
  };

  const handleFinishSim = () => {
    if (!selectedElective) return;
    const score = calculateSimScore(selectedElective);
    if (score.passed) {
      onCompleteElective(selectedElective.id, selectedElective.xpReward);
    }
    setSelectedElective(null);
  };

  const getTrackIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      case 'Network':
        return <Network className="w-6 h-6" />;
      case 'Siren':
        return <Siren className="w-6 h-6" />;
      default:
        return <Award className="w-6 h-6" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="app-panel bg-gradient-to-r from-purple-300 via-indigo-200 to-cyan-300 p-6 rounded-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-halftone-dots space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-black text-yellow-300 rounded-2xl border-2 border-yellow-400 flex items-center justify-center shadow shrink-0">
              <Award className="w-7 h-7 text-yellow-300" />
            </div>
            <div>
              <h2 className="font-app-header text-2xl sm:text-3xl text-black">
                NESA CAREER PATHS & ELECTIVES
              </h2>
              <p className="font-sans-ui text-xs font-bold text-gray-800">
                Unlock specialized CNI cybersecurity tracks, complete interactive micro-simulations, and earn career endorsements.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-black text-yellow-300 px-4 py-2 rounded-xl border-2 border-yellow-400 font-app-header text-xs shadow flex items-center gap-2">
              <Zap className="w-4 h-4 fill-yellow-300" />
              SPECIALIZATION XP: {completedElectives.length * 60} XP
            </div>
            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab('final_exam')}
                className="app-btn bg-emerald-400 hover:bg-emerald-300 text-black px-4 py-2 rounded-xl font-app-header text-xs sm:text-sm flex items-center gap-1.5 shadow"
              >
                Go to Final Exam 🎓 <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Player Specialization Status Bar */}
        <div className="bg-white p-4 rounded-xl border-3 border-black flex flex-wrap items-center justify-between gap-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-sans-ui">
          <div className="flex items-center gap-3">
            <span className="font-app-header text-xs text-gray-500 uppercase">ACTIVE SPECIALIZATION:</span>
            <span className="bg-black text-yellow-300 font-app-header px-3 py-1 rounded text-sm border border-yellow-400">
              {selectedTrack.title}
            </span>
          </div>

          <div className="text-xs font-bold text-gray-700">
            Elective Modules Mastered: <span className="text-purple-700 font-app-header text-base">{completedElectives.length}</span> Completed
          </div>
        </div>
      </div>

      {/* Career Tracks Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {CAREER_TRACKS_DATABASE.map((track) => {
          const unlocked = isTrackUnlocked(track, playerState);
          const isSelected = activeTrackId === track.id;
          const trackElectiveIds = track.electives.map((e) => e.id);
          const completedInTrack = trackElectiveIds.filter((id) => completedElectives.includes(id)).length;
          const isFullyMastered = trackElectiveIds.length > 0 && completedInTrack === trackElectiveIds.length;

          return (
            <div
              key={track.id}
              onClick={() => handleSelectTrackClick(track.id)}
              className={`app-panel p-5 rounded-2xl border-3 border-black cursor-pointer transition-all flex flex-col justify-between space-y-4 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] ${
                isSelected
                  ? 'bg-yellow-200 ring-4 ring-black scale-[1.02]'
                  : 'bg-white hover:bg-yellow-50'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-xl border-2 border-black bg-black text-yellow-300 shadow`}>
                    {getTrackIcon(track.iconName)}
                  </div>

                  {isFullyMastered ? (
                    <span className="bg-emerald-400 text-black font-app-header text-[11px] px-2.5 py-0.5 rounded border border-black flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> MASTERED
                    </span>
                  ) : isSelected ? (
                    <span className="bg-black text-yellow-300 font-app-header text-[11px] px-2.5 py-0.5 rounded border border-yellow-400">
                      ACTIVE
                    </span>
                  ) : unlocked ? (
                    <span className="bg-cyan-200 text-black font-app-header text-[11px] px-2.5 py-0.5 rounded border border-black flex items-center gap-1">
                      <Unlock className="w-3.5 h-3.5 text-cyan-800" /> UNLOCKED
                    </span>
                  ) : (
                    <span className="bg-rose-100 text-rose-800 font-app-header text-[11px] px-2 py-0.5 rounded border border-rose-300 flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5 text-rose-600" /> REQ: LVL {track.requiredLevel}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-app-header text-lg text-black leading-snug">{track.shortTitle}</h3>
                  <p className="font-sans-ui text-xs font-semibold text-gray-700 line-clamp-2 mt-1">
                    {track.subtitle}
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-black/20 text-xs font-sans-ui font-bold">
                <div className="flex justify-between items-center text-gray-600">
                  <span>Modules Progress:</span>
                  <span className="text-black">{completedInTrack} / {track.electives.length}</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full border border-black overflow-hidden">
                  <div
                    className="bg-purple-600 h-full transition-all"
                    style={{
                      width: `${(completedInTrack / (track.electives.length || 1)) * 100}%`
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Highlighted Career Track Details & Elective Deck */}
      <div className="app-panel bg-white p-6 rounded-2xl border-4 border-black space-y-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-halftone-dots">
        {/* Track Overview Header */}
        <div className={`p-5 rounded-xl border-3 border-black bg-gradient-to-r ${selectedTrack.bgGradient} space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="bg-black text-yellow-300 font-app-header text-xs px-2.5 py-0.5 rounded border border-yellow-400 mr-2">
                TARGET ROLE: {selectedTrack.targetRole}
              </span>
              <h3 className="font-app-header text-2xl text-black mt-1">
                {selectedTrack.title}
              </h3>
            </div>

            <button
              onClick={() => onSelectTrack(selectedTrack.id)}
              className="app-btn bg-black text-yellow-300 hover:bg-gray-900 px-4 py-2 rounded-xl font-app-header text-sm flex items-center gap-1.5 border border-yellow-400 shadow"
            >
              Set as Primary Track <Check className="w-4 h-4" />
            </button>
          </div>

          <p className="font-sans-ui text-xs sm:text-sm font-semibold text-gray-900 leading-relaxed">
            {selectedTrack.description}
          </p>
        </div>

        {/* Elective Modules Header */}
        <div className="flex items-center justify-between border-b-2 border-black pb-2">
          <h4 className="font-app-header text-xl text-black flex items-center gap-2">
            <FileText className="w-6 h-6 text-purple-600" />
            ELECTIVE INTERACTIVE MICRO-SIMULATIONS
          </h4>
          <span className="font-app-header text-xs bg-purple-200 px-3 py-1 rounded border border-black">
            {selectedTrack.electives.length} Available Electives
          </span>
        </div>

        {/* Elective List Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedTrack.electives.map((elective) => {
            const isCompleted = completedElectives.includes(elective.id);
            const unlocked = isElectiveUnlocked(elective, playerState);

            return (
              <div
                key={elective.id}
                className={`app-panel p-5 rounded-2xl border-3 border-black space-y-4 flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                  isCompleted
                    ? 'bg-emerald-50 border-emerald-800'
                    : unlocked
                    ? 'bg-white hover:bg-yellow-50'
                    : 'bg-gray-100 opacity-80'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="bg-black text-yellow-300 font-app-header text-xs px-2.5 py-0.5 rounded">
                      {elective.code}
                    </span>
                    {isCompleted ? (
                      <span className="bg-emerald-400 text-black font-app-header text-xs px-2.5 py-0.5 rounded border border-black flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> COMPLETED (+{elective.xpReward} XP)
                      </span>
                    ) : unlocked ? (
                      <span className="bg-yellow-300 text-black font-app-header text-xs px-2.5 py-0.5 rounded border border-black">
                        +{elective.xpReward} XP REWARD
                      </span>
                    ) : (
                      <span className="bg-rose-200 text-rose-900 font-app-header text-xs px-2 py-0.5 rounded border border-rose-400 flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" /> {elective.unlockRequirementText}
                      </span>
                    )}
                  </div>

                  <h5 className="font-app-header text-lg text-black leading-snug">{elective.title}</h5>
                  <p className="font-sans-ui text-xs font-semibold text-gray-700 leading-relaxed">
                    {elective.description}
                  </p>

                  <div className="font-sans-ui text-[11px] font-bold text-purple-800 bg-purple-50 p-2 rounded-lg border border-purple-200">
                    📌 NESA Reference: {elective.nesaRef}
                  </div>
                </div>

                <div className="pt-2 border-t border-black/20 flex justify-end">
                  {unlocked ? (
                    <button
                      onClick={() => handleLaunchElective(elective)}
                      className={`app-btn px-5 py-2 rounded-xl font-app-header text-xs sm:text-sm flex items-center gap-1.5 shadow ${
                        isCompleted
                          ? 'bg-white text-black border-2 border-black hover:bg-yellow-100'
                          : 'bg-yellow-400 text-black hover:bg-yellow-300'
                      }`}
                    >
                      <Play className="w-4 h-4 fill-black" />
                      {isCompleted ? 'Replay Simulation' : 'Launch Simulation'}
                    </button>
                  ) : (
                    <button
                      disabled
                      className="px-4 py-2 rounded-xl font-app-header text-xs text-gray-400 bg-gray-200 border-2 border-gray-300 cursor-not-allowed flex items-center gap-1"
                    >
                      <Lock className="w-3.5 h-3.5" /> Locked
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Micro-Simulation Modal */}
      {selectedElective && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="app-panel bg-white p-6 sm:p-8 rounded-2xl border-4 border-black max-w-2xl w-full space-y-6 app-pop shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] bg-halftone-dots my-auto">
            {/* Modal Header Bar */}
            <div className="flex items-center justify-between border-b-3 border-black pb-3">
              <div className="flex items-center gap-2">
                <span className="bg-black text-yellow-300 font-app-header px-3 py-1 rounded text-xl">
                  {selectedElective.code}
                </span>
                <div>
                  <h3 className="font-app-header text-xl sm:text-2xl text-black">
                    {selectedElective.title}
                  </h3>
                  <p className="font-sans-ui text-xs text-gray-600 font-bold">
                    {selectedElective.nesaRef}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedElective(null)}
                className="app-btn bg-rose-500 text-white p-1.5 rounded-lg border-2 border-black"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Scenario Prompt */}
            <div className="bg-yellow-100 p-4 rounded-xl border-3 border-black space-y-2">
              <div className="font-app-header text-sm text-gray-800 uppercase flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600" />
                SIMULATION INSTRUCTIONS:
              </div>
              <p className="font-sans-ui text-xs sm:text-sm font-bold text-black leading-relaxed">
                {selectedElective.scenario.prompt}
              </p>
            </div>

            {/* Interactive Items Evaluator */}
            <div className="space-y-4">
              {selectedElective.scenario.items.map((item, idx) => {
                const userChoice = simAnswers[item.id];
                const isCorrect = userChoice === item.isCompliant;

                return (
                  <div
                    key={item.id}
                    className="app-panel p-4 rounded-xl bg-amber-50 border-3 border-black space-y-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  >
                    <div>
                      <div className="font-app-header text-base text-black flex items-center gap-2">
                        <span className="bg-black text-yellow-300 px-2 py-0.5 rounded text-xs">
                          ITEM #{idx + 1}
                        </span>
                        {item.label}
                      </div>
                      <p className="font-sans-ui text-xs text-gray-700 font-medium mt-1">
                        {item.details}
                      </p>
                    </div>

                    {/* Decision Buttons */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleToggleAnswer(item.id, true)}
                        disabled={simSubmitted}
                        className={`app-btn px-4 py-2 rounded-xl font-app-header text-xs flex items-center gap-1.5 ${
                          userChoice === true
                            ? 'bg-emerald-400 text-black border-2 border-black font-bold scale-105'
                            : 'bg-white text-black border-2 border-black hover:bg-emerald-100'
                        }`}
                      >
                        <Check className="w-4 h-4" /> COMPLIANT
                      </button>

                      <button
                        onClick={() => handleToggleAnswer(item.id, false)}
                        disabled={simSubmitted}
                        className={`app-btn px-4 py-2 rounded-xl font-app-header text-xs flex items-center gap-1.5 ${
                          userChoice === false
                            ? 'bg-rose-400 text-black border-2 border-black font-bold scale-105'
                            : 'bg-white text-black border-2 border-black hover:bg-rose-100'
                        }`}
                      >
                        <X className="w-4 h-4" /> NON-COMPLIANT
                      </button>
                    </div>

                    {/* Feedback if submitted */}
                    {simSubmitted && (
                      <div
                        className={`p-3 rounded-lg border-2 border-black text-xs font-sans-ui font-bold ${
                          isCorrect ? 'bg-emerald-100 text-emerald-950' : 'bg-rose-100 text-rose-950'
                        }`}
                      >
                        {userChoice === true
                          ? item.feedbackIfCompliant
                          : item.feedbackIfNonCompliant}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Action Bar */}
            {!simSubmitted ? (
              <div className="flex justify-end pt-2 border-t border-black/20">
                <button
                  onClick={handleSubmitSim}
                  disabled={
                    Object.keys(simAnswers).length < selectedElective.scenario.items.length
                  }
                  className={`app-btn px-8 py-3 rounded-xl font-app-header text-base flex items-center gap-2 ${
                    Object.keys(simAnswers).length === selectedElective.scenario.items.length
                      ? 'bg-yellow-400 text-black hover:bg-yellow-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-gray-200 text-gray-400 opacity-50 cursor-not-allowed'
                  }`}
                >
                  Verify Compliance Audit <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="space-y-4 app-pop border-t border-black/20 pt-4">
                {calculateSimScore(selectedElective).passed ? (
                  <div className="bg-emerald-100 border-3 border-emerald-600 p-4 rounded-xl space-y-2 text-emerald-950">
                    <div className="font-app-header text-xl text-emerald-900 flex items-center gap-2">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                      SIMULATION COMPLETED WITH FULL MARKS! 🎉
                    </div>
                    <p className="font-sans-ui text-xs font-bold">
                      You earned +{selectedElective.xpReward} XP towards your {selectedTrack.title}!
                    </p>
                  </div>
                ) : (
                  <div className="bg-rose-100 border-3 border-rose-600 p-4 rounded-xl space-y-2 text-rose-950">
                    <div className="font-app-header text-xl text-rose-900 flex items-center gap-2">
                      <X className="w-6 h-6 text-rose-600" />
                      COMPLIANCE AUDIT DISCREPANCY DETECTED
                    </div>
                    <p className="font-sans-ui text-xs font-bold">
                      Review the NESA feedback items above and retry the simulation.
                    </p>
                  </div>
                )}

                <div className="flex justify-end gap-3">
                  {!calculateSimScore(selectedElective).passed && (
                    <button
                      onClick={() => {
                        setSimAnswers({});
                        setSimSubmitted(false);
                      }}
                      className="app-btn bg-amber-300 text-black hover:bg-amber-200 px-6 py-2.5 rounded-xl font-app-header text-sm flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" /> Retry
                    </button>
                  )}

                  <button
                    onClick={handleFinishSim}
                    className="app-btn bg-black text-yellow-300 hover:bg-gray-900 px-8 py-2.5 rounded-xl font-app-header text-base"
                  >
                    Finish & Return
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
