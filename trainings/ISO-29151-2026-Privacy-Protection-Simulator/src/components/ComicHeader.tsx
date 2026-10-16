import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Grid, Award, BookOpen, Clock, UserCheck, Users, Target, GitBranch, Zap, History, CheckSquare, Flame, X, Sparkles, Sliders, Headphones, AudioLines, Trophy } from 'lucide-react';
import { soundManager } from '../utils/audioUtils';
import { ttsService } from '../utils/ttsUtils';
import { getRankForScore } from '../data/rankingsData';
import { RankingsModal } from './RankingsModal';

interface ComicHeaderProps {
  userName: string;
  onUpdateUserName: (name: string) => void;
  currentChapter: number;
  totalChapters: number;
  currentStepIndex?: number;
  totalSteps?: number;
  stepTitles?: string[];
  onSelectStep?: (stepIndex: number) => void;
  isExamMode?: boolean;
  examAnsweredCount?: number;
  totalExamQuestions?: number;
  score: number;
  unlockedBadgesCount: number;
  totalBadgesCount: number;
  completedMissionsCount?: number;
  totalMissionsCount?: number;
  streakCount?: number;
  timeSpentSeconds: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  halftoneEnabled: boolean;
  onToggleHalftone: () => void;
  onOpenGlossary: () => void;
  onOpenBadges: () => void;
  onOpenCharacterBios?: () => void;
  onOpenDailyMissions?: () => void;
  onOpenScenarioArchive?: () => void;
  onOpenPopQuiz?: () => void;
  onOpenPrivacyTimeline?: () => void;
  onOpenAuditChecklist?: () => void;
  onOpenCommunityWall?: () => void;
  onOpenPolicySandbox?: () => void;
  onOpenSkillTree?: () => void;
  onSelectChapter: (chapterNum: number) => void;
  onStartExam: () => void;
}

export const ComicHeader: React.FC<ComicHeaderProps> = ({
  userName,
  onUpdateUserName,
  currentChapter,
  totalChapters,
  currentStepIndex = 0,
  totalSteps = 1,
  stepTitles = [],
  onSelectStep,
  isExamMode = false,
  examAnsweredCount = 0,
  totalExamQuestions = 25,
  score,
  unlockedBadgesCount,
  totalBadgesCount,
  completedMissionsCount = 0,
  totalMissionsCount = 6,
  streakCount = 1,
  timeSpentSeconds,
  soundEnabled,
  onToggleSound,
  halftoneEnabled,
  onToggleHalftone,
  onOpenGlossary,
  onOpenBadges,
  onOpenCharacterBios,
  onOpenDailyMissions,
  onOpenScenarioArchive,
  onOpenPopQuiz,
  onOpenPrivacyTimeline,
  onOpenAuditChecklist,
  onOpenCommunityWall,
  onOpenPolicySandbox,
  onOpenSkillTree,
  onSelectChapter,
  onStartExam,
}) => {
  const [isStreakModalOpen, setIsStreakModalOpen] = useState<boolean>(false);
  const [isRankingsModalOpen, setIsRankingsModalOpen] = useState<boolean>(false);
  const [isNarratorOn, setIsNarratorOn] = useState<boolean>(() => ttsService.isAutoNarrateEnabled());
  const [isSpeaking, setIsSpeaking] = useState<boolean>(() => ttsService.isSpeaking());

  // Derive current rank dynamically based on score
  const currentRank = getRankForScore(score);

  useEffect(() => {
    const unsubscribe = ttsService.subscribe(() => {
      setIsNarratorOn(ttsService.isAutoNarrateEnabled());
      setIsSpeaking(ttsService.isSpeaking());
    });
    return () => unsubscribe();
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <header className="sticky top-0 z-40 bg-yellow-300 border-b-4 border-black shadow-[0px_4px_0px_0px_#000] px-4 py-2.5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand Logo Banner */}
        <div className="flex items-center gap-3">
          <div className="bg-black text-yellow-300 font-black text-xl px-3 py-1 rounded-lg border-2 border-black -skew-x-6 shadow-[2px_2px_0px_0px_#FF3366]">
            ISO 29151
          </div>
          <div>
            <h1 className="text-base font-black tracking-tight text-black flex items-center gap-1.5">
              PRIVACY CHAMPION SIMULATOR
              <span className="bg-red-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded border border-black uppercase">
                2026 Edition
              </span>
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs font-black text-gray-800 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-black" />
                {formatTime(timeSpentSeconds)}
              </span>
              <span className="text-xs font-black text-purple-900 border-l border-black pl-2 flex items-center gap-1.5">
                <span>Score: {score} pts</span>
                {/* Dynamic Auditor Rank Badge */}
                <button
                  onClick={() => {
                    soundManager.playPop();
                    setIsRankingsModalOpen(true);
                  }}
                  className={`px-2 py-0.5 rounded-lg border-2 border-black text-[11px] font-black flex items-center gap-1 shadow-[1.5px_1.5px_0px_0px_#000] cursor-pointer transition-transform hover:scale-105 active:scale-95 ${currentRank.badgeBg} ${currentRank.textColor}`}
                  title={`Current Auditor Rank: ${currentRank.title}. Click to view Rankings & Leaderboard!`}
                >
                  <span className="text-xs animate-bounce">{currentRank.icon}</span>
                  <span className="hidden sm:inline">{currentRank.title}</span>
                </button>
              </span>
              <button
                onClick={() => {
                  soundManager.playPop();
                  setIsStreakModalOpen(true);
                }}
                className="ml-1 bg-orange-400 hover:bg-orange-500 text-black text-xs font-black px-2 py-0.5 rounded-lg border-2 border-black shadow-[1.5px_1.5px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
                title="View Daily Streak Status"
              >
                <Flame className="w-3.5 h-3.5 text-orange-950 fill-orange-500 animate-pulse" />
                <span>{streakCount} {streakCount === 1 ? 'Day' : 'Days'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* User Profile & Chapter Jumper */}
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {/* User Name Input Pill */}
          <div className="flex items-center bg-white border-2 border-black rounded-lg px-2.5 py-1 shadow-[2px_2px_0px_0px_#000]">
            <UserCheck className="w-3.5 h-3.5 text-gray-700 mr-1.5" />
            <input
              type="text"
              value={userName}
              onChange={(e) => onUpdateUserName(e.target.value)}
              placeholder="Your Champion Name"
              className="text-xs font-black text-black bg-transparent border-none focus:outline-none w-28 sm:w-36"
            />
          </div>

          {/* Chapter Dropdown */}
          <select
            value={currentChapter}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (val === 8) onStartExam();
              else onSelectChapter(val);
            }}
            className="text-xs font-black bg-white border-2 border-black rounded-lg px-2.5 py-1.5 shadow-[2px_2px_0px_0px_#000] focus:outline-none cursor-pointer"
          >
            {Array.from({ length: totalChapters }, (_, i) => i + 1).map((ch) => (
              <option key={ch} value={ch}>
                Chapter {ch} / {totalChapters}
              </option>
            ))}
            <option value={8}>🎓 GRAND CERTIFICATION EXAM</option>
          </select>

          {/* Glossary Modal Button */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenGlossary();
            }}
            className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ISO Handbook</span>
          </button>

          {/* Badges Modal Button */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenBadges();
            }}
            className="bg-cyan-400 hover:bg-cyan-500 text-black text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
          >
            <Award className="w-3.5 h-3.5" />
            <span>{unlockedBadgesCount}/{totalBadgesCount}</span>
          </button>

          {/* Character Roster Modal Button */}
          {onOpenCharacterBios && (
            <button
              onClick={() => {
                soundManager.playPop();
                onOpenCharacterBios();
              }}
              className="bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
            >
              <Users className="w-3.5 h-3.5 text-black" />
              <span className="hidden sm:inline">Personas</span>
            </button>
          )}

          {/* Daily Missions Modal Button */}
          {onOpenDailyMissions && (
            <button
              onClick={() => {
                soundManager.playPop();
                onOpenDailyMissions();
              }}
              className="bg-emerald-400 hover:bg-emerald-500 text-black text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
            >
              <Target className="w-3.5 h-3.5 text-black" />
              <span>Missions ({completedMissionsCount}/{totalMissionsCount})</span>
            </button>
          )}

          {/* Scenario Archive Modal Button */}
          {onOpenScenarioArchive && (
            <button
              onClick={() => {
                soundManager.playPop();
                onOpenScenarioArchive();
              }}
              className="bg-purple-600 hover:bg-purple-700 text-yellow-300 text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
            >
              <GitBranch className="w-3.5 h-3.5 text-yellow-300" />
              <span className="hidden sm:inline">Scenario Tree</span>
            </button>
          )}

          {/* Pop Quiz Button */}
          {onOpenPopQuiz && (
            <button
              onClick={() => {
                soundManager.playPop();
                onOpenPopQuiz();
              }}
              className="bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
            >
              <Zap className="w-3.5 h-3.5 text-black fill-current animate-pulse" />
              <span className="hidden sm:inline">Pop Quiz</span>
            </button>
          )}

          {/* Privacy History Timeline Button */}
          {onOpenPrivacyTimeline && (
            <button
              onClick={() => {
                soundManager.playPop();
                onOpenPrivacyTimeline();
              }}
              className="bg-rose-500 hover:bg-rose-600 text-white text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
            >
              <History className="w-3.5 h-3.5 text-yellow-300" />
              <span className="hidden sm:inline">Privacy Timeline</span>
            </button>
          )}

          {/* Audit Checklist Sidebar Button */}
          {onOpenAuditChecklist && (
            <button
              onClick={() => {
                soundManager.playPop();
                onOpenAuditChecklist();
              }}
              className="bg-emerald-400 hover:bg-emerald-500 text-black text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
            >
              <CheckSquare className="w-3.5 h-3.5 text-black" />
              <span className="hidden sm:inline">Audit Checklist</span>
            </button>
          )}

          {/* Privacy Community Wall Button */}
          {onOpenCommunityWall && (
            <button
              onClick={() => {
                soundManager.playPop();
                onOpenCommunityWall();
              }}
              className="bg-purple-900 hover:bg-purple-950 text-yellow-300 text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
            >
              <Users className="w-3.5 h-3.5 text-yellow-300" />
              <span className="hidden sm:inline">Community Wall</span>
            </button>
          )}

          {/* Policy Sandbox Button */}
          {onOpenPolicySandbox && (
            <button
              onClick={() => {
                soundManager.playPop();
                onOpenPolicySandbox();
              }}
              className="bg-cyan-400 hover:bg-cyan-500 text-black text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
            >
              <Sliders className="w-3.5 h-3.5 text-black" />
              <span className="hidden sm:inline">Policy Sandbox</span>
            </button>
          )}

          {/* Skill Tree Button */}
          {onOpenSkillTree && (
            <button
              onClick={() => {
                soundManager.playPop();
                onOpenSkillTree();
              }}
              className="bg-purple-600 hover:bg-purple-700 text-yellow-300 text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
            >
              <GitBranch className="w-3.5 h-3.5 text-yellow-300" />
              <span className="hidden sm:inline">Skill Tree</span>
            </button>
          )}

          {/* Rankings Button */}
          <button
            onClick={() => {
              soundManager.playPop();
              setIsRankingsModalOpen(true);
            }}
            className="bg-amber-400 hover:bg-amber-500 text-black text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105"
            title="View Auditor Rankings & Leaderboard"
          >
            <Trophy className="w-3.5 h-3.5 text-black" />
            <span className="hidden sm:inline">Rankings</span>
          </button>

          {/* Narrator Voice Toggle */}
          <button
            onClick={() => {
              soundManager.playPop();
              const nextVal = !isNarratorOn;
              ttsService.setAutoNarrate(nextVal);
            }}
            title={
              isNarratorOn
                ? "Disable Narrator Voice (Auto Web Speech narration)"
                : "Enable Narrator Voice (Auto Web Speech narration)"
            }
            className={`text-xs font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-105 ${
              isNarratorOn
                ? 'bg-amber-400 text-black shadow-[2px_2px_0px_0px_#000]'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Headphones className={`w-3.5 h-3.5 ${isNarratorOn ? 'text-black animate-bounce' : 'text-gray-600'}`} />
            <span className="hidden sm:inline">
              {isNarratorOn ? (isSpeaking ? 'Narrating...' : 'Narrator ON') : 'Narrator OFF'}
            </span>
          </button>

          {/* Audio Toggle */}
          <button
            onClick={onToggleSound}
            title="Toggle Sound Effects"
            className={`p-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] cursor-pointer ${
              soundEnabled ? 'bg-emerald-400 text-black' : 'bg-gray-300 text-gray-700'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Halftone BG Toggle */}
          <button
            onClick={onToggleHalftone}
            title="Toggle Comic Halftone Grid"
            className={`p-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] cursor-pointer ${
              halftoneEnabled ? 'bg-orange-400 text-black' : 'bg-gray-300 text-gray-700'
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Comic Step Progress Track Bar */}
      <div className="max-w-7xl mx-auto mt-2 pt-2 border-t-2 border-black/80 flex flex-col md:flex-row items-center justify-between gap-2.5 text-xs">
        {!isExamMode ? (
          <>
            {/* Left Track Badge & Percentage */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="bg-black text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider -skew-x-6 shadow-[2px_2px_0px_0px_#FF3366]">
                ⚡ STEP TRACK
              </span>
              <span className="font-black text-black text-xs">
                Step {Math.min(currentStepIndex + 1, totalSteps)} of {totalSteps}
              </span>
              <span className="bg-white border-2 border-black px-2 py-0.5 rounded-lg font-black text-[10px] text-purple-900 shadow-[1px_1px_0px_0px_#000]">
                {Math.round(((currentStepIndex + 1) / totalSteps) * 100)}%
              </span>
            </div>

            {/* Step Segments / Nodes */}
            <div className="flex-1 w-full flex items-center justify-center gap-1.5 px-2 overflow-x-auto py-0.5">
              {Array.from({ length: totalSteps }, (_, idx) => {
                const isCompleted = idx < currentStepIndex;
                const isCurrent = idx === currentStepIndex;
                const stepTitle = stepTitles[idx] || `Step ${idx + 1}`;

                return (
                  <button
                    key={idx}
                    onClick={() => {
                      if (onSelectStep) {
                        soundManager.playPop();
                        onSelectStep(idx);
                      }
                    }}
                    title={`Jump to ${stepTitle}`}
                    className={`flex-1 min-w-[36px] max-w-[140px] h-7 rounded-lg border-2 border-black flex items-center justify-center font-black text-[11px] transition-all cursor-pointer relative group ${
                      isCurrent
                        ? 'bg-cyan-400 text-black shadow-[2px_2px_0px_0px_#000] scale-105 ring-2 ring-black font-extrabold -skew-x-2'
                        : isCompleted
                        ? 'bg-emerald-400 text-black hover:bg-emerald-300 shadow-[1px_1px_0px_0px_#000]'
                        : 'bg-white/80 text-gray-700 hover:bg-white shadow-[1px_1px_0px_0px_#000]'
                    }`}
                  >
                    <span className="truncate px-1">
                      {isCompleted ? '✓ ' : ''}{idx + 1}
                    </span>

                    {/* Comic Pop-up Tooltip */}
                    <div className="absolute top-full mt-1 hidden group-hover:flex flex-col items-center z-50 pointer-events-none">
                      <div className="bg-black text-yellow-300 text-[10px] font-black px-2.5 py-1 rounded-md border border-black whitespace-nowrap shadow-[2px_2px_0px_0px_#FF3366]">
                        Step {idx + 1}: {stepTitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Continuous Fill Track Bar */}
            <div className="w-full md:w-36 h-3 bg-white border-2 border-black rounded-full overflow-hidden p-0.5 shadow-[2px_2px_0px_0px_#000] flex-shrink-0">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-600 rounded-full transition-all duration-300"
                style={{ width: `${((currentStepIndex + 1) / totalSteps) * 100}%` }}
              />
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider -skew-x-6 shadow-[2px_2px_0px_0px_#000]">
                🎓 CERTIFICATION EXAM PROGRESS
              </span>
              <span className="font-black text-black text-xs">
                Answered: {examAnsweredCount} / {totalExamQuestions} Questions
              </span>
            </div>

            <div className="flex-1 w-full max-w-xl h-3.5 bg-white border-2 border-black rounded-full overflow-hidden p-0.5 shadow-[2px_2px_0px_0px_#000]">
              <div
                className="h-full bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 rounded-full transition-all duration-300"
                style={{ width: `${((examAnsweredCount || 0) / (totalExamQuestions || 25)) * 100}%` }}
              />
            </div>

            <span className="bg-white border-2 border-black px-2.5 py-0.5 rounded-lg font-black text-[10px] text-black flex-shrink-0 shadow-[1px_1px_0px_0px_#000]">
              Passing Target: 80%
            </span>
          </>
        )}
      </div>

      {/* Daily Engagement Streak Modal */}
      {isStreakModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsStreakModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border-4 border-black rounded-3xl p-6 shadow-[12px_12px_0px_0px_#FF5500] max-w-md w-full space-y-4 my-auto relative overflow-hidden"
          >
            {/* Top Flame Header */}
            <div className="bg-orange-400 p-4 -mx-6 -mt-6 border-b-4 border-black flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-black text-orange-400 p-2 rounded-2xl border-2 border-black -skew-x-6 shadow-[2px_2px_0px_0px_#000]">
                  <Flame className="w-7 h-7 text-orange-400 fill-orange-400 animate-pulse" />
                </div>
                <div>
                  <span className="bg-black text-yellow-300 font-black text-[9px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                    RETENTION MOMENTUM
                  </span>
                  <h3 className="text-xl font-black text-black leading-none mt-0.5">
                    Daily Streak Tracker
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setIsStreakModalOpen(false)}
                className="bg-white hover:bg-gray-100 p-1.5 rounded-xl border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Streak Counter Card */}
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 border-3 border-black p-4 rounded-2xl text-center space-y-2 shadow-[3px_3px_0px_0px_#000]">
              <div className="inline-flex items-center justify-center gap-2 bg-black text-orange-400 px-4 py-1.5 rounded-full border-2 border-black text-2xl font-black shadow-[2px_2px_0px_0px_#FF3366]">
                <Flame className="w-6 h-6 text-orange-400 fill-orange-400 animate-bounce" />
                <span>{streakCount} {streakCount === 1 ? 'DAY STREAK' : 'DAYS STREAK'}</span>
              </div>
              <p className="text-xs font-bold text-gray-800">
                You've engaged with the ISO 29151 simulation for <span className="font-black text-black">{streakCount} consecutive day{streakCount === 1 ? '' : 's'}</span>!
              </p>
            </div>

            {/* Milestones Track */}
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase text-gray-700 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                Streak Milestones & Rewards
              </h4>

              <div className="space-y-2">
                {[
                  { days: 1, title: 'Novice Auditor', reward: '+10 XP', icon: '🌱' },
                  { days: 3, title: 'Privacy Sentinel', reward: '+50 XP', icon: '⚡' },
                  { days: 7, title: 'ISO Guardian', reward: '+150 XP & Special Badge', icon: '🛡️' },
                  { days: 14, title: 'Master Compliance Officer', reward: '+300 XP & Trophy', icon: '🏆' },
                ].map((m) => {
                  const isReached = streakCount >= m.days;
                  return (
                    <div
                      key={m.days}
                      className={`border-2 border-black p-2.5 rounded-xl flex items-center justify-between text-xs font-bold ${
                        isReached
                          ? 'bg-emerald-100 border-emerald-900 shadow-[2px_2px_0px_0px_#000]'
                          : 'bg-gray-50 opacity-70'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{m.icon}</span>
                        <div>
                          <p className="font-black text-black">{m.days}-Day Streak: {m.title}</p>
                          <p className="text-[10px] text-gray-600">{m.reward}</p>
                        </div>
                      </div>

                      <span
                        className={`text-[9px] font-black px-2 py-0.5 rounded border border-black ${
                          isReached ? 'bg-emerald-400 text-black' : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {isReached ? '✓ UNLOCKED' : `${m.days - streakCount}d LEFT`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setIsStreakModalOpen(false)}
                className="w-full bg-black hover:bg-gray-800 text-white font-black text-xs py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#FF5500] cursor-pointer"
              >
                CONTINUE SIMULATION
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rankings & Leaderboard Modal */}
      {isRankingsModalOpen && (
        <RankingsModal
          score={score}
          userName={userName}
          onClose={() => setIsRankingsModalOpen(false)}
        />
      )}
    </header>
  );
};
