import React, { useState } from 'react';
import { PlayerState, DailyMission } from '../types';
import { getTodayDateString, getDailyMissionForDate } from '../data/dailyMissionsData';
import { CharacterAvatar } from './CharacterAvatar';
import { Shield, Sparkles, Flame, CheckCircle2, Zap, ArrowRight, HelpCircle, Award, Clock, AlertTriangle } from 'lucide-react';

interface Props {
  playerState: PlayerState;
  onCompleteDailyMission: (rewardXp: number) => void;
  onNavigateTab?: (tab: string) => void;
}

export const DailyMissionWidget: React.FC<Props> = ({
  playerState,
  onCompleteDailyMission,
  onNavigateTab,
}) => {
  const todayStr = getTodayDateString();
  const mission: DailyMission = getDailyMissionForDate(todayStr);

  const isCompletedToday =
    playerState.lastCompletedDailyDate === todayStr ||
    (playerState.dailyCompletedDates && playerState.dailyCompletedDates.includes(todayStr));

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const currentStreak = playerState.dailyStreak || 0;

  const handleOptionClick = (index: number) => {
    if (isSubmitted || isCompletedToday) return;
    setSelectedOption(index);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || !mission.quizQuestion || isCompletedToday) return;

    setIsSubmitted(true);
    const isCorrect = selectedOption === mission.quizQuestion.correctIndex;

    if (isCorrect) {
      setFeedback({
        isCorrect: true,
        message: `EXCELLENT WORK, GUARDIAN! ${mission.quizQuestion.explanation}`,
      });
      onCompleteDailyMission(mission.xpReward);
    } else {
      setFeedback({
        isCorrect: false,
        message: `INCORRECT CHOICE. ${mission.quizQuestion.explanation} Review and try again!`,
      });
    }
  };

  const handleTryAgain = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setFeedback(null);
  };

  // Calculate hours until next daily mission (midnight)
  const now = new Date();
  const hoursRemaining = 23 - now.getHours();
  const minutesRemaining = 59 - now.getMinutes();

  return (
    <div className="app-panel bg-gradient-to-br from-yellow-300 via-amber-200 to-yellow-400 p-5 rounded-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden bg-halftone-dots space-y-4">
      {/* Top Banner Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-3">
        <div className="flex items-center gap-2">
          <div className="bg-black text-yellow-300 p-2 rounded-xl border-2 border-yellow-400 shadow flex items-center gap-1.5 font-app-header text-lg">
            <Zap className="w-5 h-5 fill-yellow-300 text-yellow-300" />
            DAILY NESA MISSION
          </div>
          <span className="font-app-header text-xs bg-white text-black px-3 py-1 rounded-full border-2 border-black font-bold">
            {todayStr}
          </span>
        </div>

        {/* Daily Streak & Refresh Countdown */}
        <div className="flex items-center gap-3">
          <div className="app-panel bg-rose-500 text-white px-3 py-1 rounded-xl border-2 border-black font-app-header text-sm flex items-center gap-1">
            <Flame className="w-4 h-4 fill-amber-300 text-amber-300 animate-bounce" />
            <span>STREAK: {currentStreak} DAYS</span>
          </div>

          <div className="bg-black/80 text-yellow-300 px-3 py-1 rounded-xl font-mono text-xs flex items-center gap-1 border border-yellow-400">
            <Clock className="w-3.5 h-3.5" />
            <span>REFRESH IN {hoursRemaining}h {minutesRemaining}m</span>
          </div>
        </div>
      </div>

      {/* Main Mission Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        {/* Left Character Avatar & Mission Details */}
        <div className="md:col-span-4 bg-white p-4 rounded-xl border-3 border-black space-y-3">
          <div className="flex items-center gap-3">
            <CharacterAvatar
              characterId={mission.characterId}
              size="md"
              expression={isCompletedToday ? 'victorious' : 'serious'}
            />
            <div>
              <span className="font-app-header text-xs bg-yellow-300 px-2 py-0.5 rounded border border-black font-bold block w-fit">
                {mission.nesaRef}
              </span>
              <h4 className="font-app-header text-lg text-black leading-tight mt-1">
                {mission.title}
              </h4>
              <p className="font-sans-ui text-xs font-semibold text-gray-700">
                {mission.subtitle}
              </p>
            </div>
          </div>

          <p className="font-sans-ui text-xs text-gray-800 leading-relaxed bg-amber-50 p-2.5 rounded-lg border border-black/20">
            {mission.description}
          </p>

          <div className="flex items-center justify-between pt-1">
            <div className="font-app-header text-sm text-black flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
              REWARD: <span className="bg-yellow-400 px-2 py-0.5 rounded border border-black text-black">+{mission.xpReward} XP</span>
            </div>

            {isCompletedToday ? (
              <span className="bg-emerald-500 text-white font-app-header text-xs px-2.5 py-1 rounded-lg border border-black flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> COMPLETED!
              </span>
            ) : (
              <span className="bg-rose-500 text-white font-app-header text-xs px-2.5 py-1 rounded-lg border border-black">
                ACTIVE TASK
              </span>
            )}
          </div>
        </div>

        {/* Right Task Execution / Quiz Box */}
        <div className="md:col-span-8 bg-white p-4 rounded-xl border-3 border-black space-y-3">
          {isCompletedToday ? (
            <div className="bg-emerald-100 p-6 rounded-xl border-2 border-black text-center space-y-3 app-pop">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-app-header text-2xl text-black">
                TODAY'S MISSION ACCOMPLISHED! 🎉
              </h3>
              <p className="font-sans-ui text-sm font-semibold text-gray-800 max-w-md mx-auto">
                You earned <strong className="text-black">+{mission.xpReward} XP</strong> and maintained a <strong className="text-black">{currentStreak}-Day Compliance Streak</strong>!
              </p>
              <p className="font-sans-ui text-xs text-gray-600 italic">
                Come back tomorrow at midnight for your next NESA Information Assurance Challenge.
              </p>
              {onNavigateTab && (
                <div className="flex justify-center gap-2 pt-2">
                  <button
                    onClick={() => onNavigateTab('control_matrix')}
                    className="app-btn bg-cyan-400 hover:bg-cyan-300 text-black px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1"
                  >
                    Explore Control Matrix <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onNavigateTab('risk_matrix')}
                    className="app-btn bg-purple-400 hover:bg-purple-300 text-black px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1"
                  >
                    Play Risk Matrix <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : mission.quizQuestion ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-app-header text-base text-black border-b-2 border-black pb-1.5">
                <HelpCircle className="w-5 h-5 text-yellow-500" />
                DAILY COMPLIANCE CHALLENGE:
              </div>

              <p className="font-sans-ui text-sm font-bold text-gray-900 leading-snug">
                {mission.quizQuestion.question}
              </p>

              {/* Options */}
              <div className="space-y-2">
                {mission.quizQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  let optionClass = 'bg-gray-50 border-gray-300 hover:bg-yellow-100 text-black';

                  if (isSelected) {
                    optionClass = 'bg-yellow-300 border-black font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]';
                  }

                  if (isSubmitted) {
                    if (idx === mission.quizQuestion?.correctIndex) {
                      optionClass = 'bg-emerald-300 border-black font-bold text-black';
                    } else if (isSelected && idx !== mission.quizQuestion?.correctIndex) {
                      optionClass = 'bg-rose-300 border-black font-bold text-black';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(idx)}
                      disabled={isSubmitted}
                      className={`w-full text-left p-3 rounded-xl border-2 font-sans-ui text-xs sm:text-sm transition ${optionClass}`}
                    >
                      <span className="font-app-header mr-2 text-black">
                        [{String.fromCharCode(65 + idx)}]
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {/* Action & Feedback */}
              {feedback && (
                <div
                  className={`p-3 rounded-xl border-2 border-black font-sans-ui text-xs font-semibold ${
                    feedback.isCorrect ? 'bg-emerald-100 text-emerald-950' : 'bg-rose-100 text-rose-950'
                  }`}
                >
                  {feedback.message}
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                {!isSubmitted ? (
                  <button
                    onClick={handleCheckAnswer}
                    disabled={selectedOption === null}
                    className={`app-btn px-6 py-2 rounded-xl font-app-header text-base ${
                      selectedOption !== null
                        ? 'bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-black'
                        : 'bg-gray-200 text-gray-400 border-2 border-gray-300 cursor-not-allowed'
                    }`}
                  >
                    SUBMIT ANSWER & CLAIM +{mission.xpReward} XP ⚡
                  </button>
                ) : !feedback?.isCorrect ? (
                  <button
                    onClick={handleTryAgain}
                    className="app-btn bg-rose-500 hover:bg-rose-600 text-white px-5 py-2 rounded-xl font-app-header text-sm"
                  >
                    TRY AGAIN ↺
                  </button>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
