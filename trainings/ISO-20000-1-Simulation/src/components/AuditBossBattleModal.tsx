import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { BossBattle, BossOption, UserProgress } from '../types';
import { HeroAvatar, CHARACTERS_INFO } from './HeroAvatar';
import { Swords, AlertTriangle, ShieldCheck, ShieldAlert, CheckCircle2, XCircle, Trophy, RefreshCw, ArrowRight, Sparkles, HeartPulse } from 'lucide-react';

interface Props {
  bossBattle: BossBattle;
  onClose: () => void;
  onCompleteBossBattle: (passed: boolean, badgeId?: string, smsBoost?: number, auditBoost?: number) => void;
  userSmsHealth: number;
  userAuditReadiness: number;
}

export const AuditBossBattleModal: React.FC<Props> = ({
  bossBattle,
  onClose,
  onCompleteBossBattle,
  userSmsHealth,
  userAuditReadiness,
}) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<BossOption | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, BossOption>>({});
  const [isBattleFinished, setIsBattleFinished] = useState<boolean>(false);

  // Live battle stat tracking
  const [battleSms, setBattleSms] = useState<number>(userSmsHealth);
  const [battleAudit, setBattleAudit] = useState<number>(userAuditReadiness);

  const currentQuestion = bossBattle.questions[currentQuestionIdx];
  const character = CHARACTERS_INFO[bossBattle.bossAvatarId];

  const handleSelectOption = (option: BossOption) => {
    setSelectedOption(option);
    setUserAnswers((prev) => ({ ...prev, [currentQuestionIdx]: option }));

    // Update live stats
    setBattleSms((prev) => Math.min(100, Math.max(0, prev + option.smsImpact)));
    setBattleAudit((prev) => Math.min(100, Math.max(0, prev + option.auditImpact)));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < bossBattle.questions.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      // Calculate final score
      const correctAnswersCount = (Object.values(userAnswers) as BossOption[]).filter((ans) => ans.isCorrect).length;
      const scorePercent = Math.round((correctAnswersCount / bossBattle.questions.length) * 100);
      const isVictory = scorePercent >= bossBattle.requiredScorePercent;

      if (isVictory) {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
        });
      }

      setIsBattleFinished(true);
    }
  };

  const handleResetBattle = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setUserAnswers({});
    setIsBattleFinished(false);
    setBattleSms(userSmsHealth);
    setBattleAudit(userAuditReadiness);
  };

  // Final outcome calculation
  const correctCount = (Object.values(userAnswers) as BossOption[]).filter((ans) => ans.isCorrect).length;
  const finalScorePercent = bossBattle.questions.length > 0
    ? Math.round((correctCount / bossBattle.questions.length) * 100)
    : 0;
  const isPassed = finalScorePercent >= bossBattle.requiredScorePercent;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-slate-900 border-4 border-yellow-400 text-white rounded-3xl max-w-3xl w-full p-6 shadow-[0_0_50px_rgba(234,179,8,0.3)] relative my-8 overflow-hidden">
        {/* Animated Background Pulse */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header Bar */}
        <div className="flex items-center justify-between border-b-2 border-slate-700 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="bg-red-600 text-white font-black text-xs px-3 py-1 rounded-lg border border-black uppercase animate-pulse flex items-center gap-1">
              <Swords className="w-4 h-4" /> HIGH-STAKES AUDIT BATTLE
            </span>
            <span className="text-xs font-black text-yellow-400 uppercase tracking-wider">
              Chapter {bossBattle.chapterId} Boss
            </span>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white font-black text-xs border border-slate-600 px-2.5 py-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            ✕ Exit Battle
          </button>
        </div>

        {/* Live Battle Stat Ticker Header */}
        <div className="bg-slate-800 border-2 border-slate-700 p-3 rounded-2xl flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-700">
              <HeartPulse className="w-4 h-4 text-red-500 animate-pulse" />
              <span className="text-xs font-extrabold text-slate-300">SMS Health:</span>
              <span className={`text-xs font-black ${battleSms >= 70 ? 'text-emerald-400' : 'text-red-400'}`}>
                {battleSms}%
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-700">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-extrabold text-slate-300">Audit Readiness:</span>
              <span className="text-xs font-black text-cyan-400">
                {battleAudit}%
              </span>
            </div>
          </div>

          <div className="text-xs font-extrabold text-yellow-300">
            Pass Threshold: {bossBattle.requiredScorePercent}%
          </div>
        </div>

        {!isBattleFinished ? (
          <div className="space-y-5">
            {/* Boss Character Intro Card */}
            <div className="bg-slate-800 border-3 border-yellow-400/80 p-4 rounded-2xl flex flex-col md:flex-row items-center gap-4 relative">
              <div className="flex flex-col items-center shrink-0">
                <HeroAvatar characterId={bossBattle.bossAvatarId} size="lg" />
                <span className={`mt-2 text-xs font-black px-2 py-0.5 rounded border border-black ${character.badgeBg}`}>
                  {bossBattle.bossName}
                </span>
                <span className="text-[10px] font-bold text-slate-300 mt-0.5">{bossBattle.bossTitle}</span>
              </div>

              <div className="flex-1 space-y-2">
                <div className="bg-slate-900 border-2 border-slate-700 p-3 rounded-xl">
                  <span className="text-[10px] font-black uppercase text-yellow-400 block mb-0.5">
                    📣 AUDITOR CHALLENGE:
                  </span>
                  <p className="text-xs md:text-sm font-extrabold text-white italic">
                    "{bossBattle.bossQuote}"
                  </p>
                </div>
                <p className="text-xs text-slate-300 font-medium">{bossBattle.description}</p>
              </div>
            </div>

            {/* Question Counter Indicator */}
            <div className="flex items-center justify-between text-xs font-black text-slate-300">
              <span className="text-yellow-400">
                QUESTION {currentQuestionIdx + 1} OF {bossBattle.questions.length}
              </span>
              <div className="flex gap-1.5">
                {currentQuestion.clauseRefs.map((ref) => (
                  <span key={ref} className="bg-cyan-900 text-cyan-200 border border-cyan-500 text-[10px] px-2 py-0.5 rounded font-mono">
                    {ref}
                  </span>
                ))}
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-slate-800 border-2 border-slate-700 p-5 rounded-2xl space-y-3">
              <h4 className="text-base font-black text-yellow-300">
                {currentQuestion.scenarioTitle}
              </h4>
              <p className="text-xs md:text-sm font-bold text-slate-100 leading-relaxed bg-slate-900/90 p-3.5 rounded-xl border border-slate-700">
                {currentQuestion.scenarioText}
              </p>

              {/* Options */}
              <div className="space-y-2.5 pt-2">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedOption?.id === option.id;

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleSelectOption(option)}
                      className={`w-full text-left p-4 rounded-xl border-2 font-bold text-xs md:text-sm transition-all flex flex-col gap-2 ${
                        isSelected
                          ? option.isCorrect
                            ? 'bg-emerald-950 border-emerald-400 text-emerald-100 ring-2 ring-emerald-400'
                            : 'bg-red-950 border-red-400 text-red-100 ring-2 ring-red-400'
                          : 'bg-slate-900 hover:bg-slate-700 border-slate-700 text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option.text}</span>
                        {isSelected && (
                          <span className="text-xs font-black px-2 py-0.5 rounded border border-black uppercase ml-2 shrink-0">
                            {option.isCorrect ? '✅ COMPLIANT' : '❌ DEFECT'}
                          </span>
                        )}
                      </div>

                      {/* Stat Preview Badges */}
                      <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800">
                        <span className={option.smsImpact >= 0 ? 'text-emerald-400' : 'text-red-400'}>
                          SMS Health: {option.smsImpact >= 0 ? `+${option.smsImpact}` : option.smsImpact}%
                        </span>
                        <span className={option.auditImpact >= 0 ? 'text-cyan-400' : 'text-amber-400'}>
                          Audit Readiness: {option.auditImpact >= 0 ? `+${option.auditImpact}` : option.auditImpact}%
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Boss Feedback Box when an option is selected */}
              {selectedOption && (
                <div
                  className={`p-4 rounded-xl border-2 text-xs font-bold animate-hero-pop space-y-1.5 ${
                    selectedOption.isCorrect
                      ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200'
                      : 'bg-red-950/80 border-red-500 text-red-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-black uppercase text-xs">
                    <span>{selectedOption.isCorrect ? '🎯 AUDITOR VERDICT: ACCEPTED' : '🚨 AUDITOR VERDICT: NON-CONFORMITY'}</span>
                    <span>Clause Guidance: {currentQuestion.explanation}</span>
                  </div>
                  <p className="leading-relaxed">"{selectedOption.feedback}"</p>
                </div>
              )}
            </div>

            {/* Next / Submit Question Footer */}
            <div className="flex justify-end pt-2">
              <button
                onClick={handleNextQuestion}
                disabled={!selectedOption}
                className="bg-yellow-400 hover:bg-yellow-300 disabled:opacity-40 text-black font-black text-sm px-6 py-3 rounded-xl border-2 border-black shadow-pop transition-transform active:translate-y-0.5 flex items-center gap-2"
              >
                <span>{currentQuestionIdx < bossBattle.questions.length - 1 ? 'Next Challenge Question' : 'View Audit Results'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Final Battle Outcome Screen */
          <div className="space-y-6 text-center py-4">
            <div className="flex justify-center">
              {isPassed ? (
                <div className="bg-emerald-500 p-4 rounded-full border-4 border-black text-black shadow-pop animate-bounce">
                  <Trophy className="w-16 h-16" />
                </div>
              ) : (
                <div className="bg-red-600 p-4 rounded-full border-4 border-black text-white shadow-pop animate-pulse">
                  <ShieldAlert className="w-16 h-16" />
                </div>
              )}
            </div>

            <div>
              <span className={`text-xs font-black uppercase px-3 py-1 rounded-md border-2 border-black ${isPassed ? 'bg-emerald-400 text-black' : 'bg-red-500 text-white'}`}>
                {isPassed ? '🏆 AUDIT CERTIFIED SUCCESS' : '🚨 FAILED AUDIT / MAJOR NC'}
              </span>

              <h3 className="text-2xl md:text-3xl font-black text-white mt-3">
                {isPassed ? `${bossBattle.bossName} Grants Certification!` : `Audit Failed under ${bossBattle.bossName}!`}
              </h3>

              <p className="text-xs md:text-sm font-bold text-slate-300 max-w-lg mx-auto mt-2">
                {isPassed
                  ? `Outstanding execution! You achieved a score of ${finalScorePercent}% (Pass threshold: ${bossBattle.requiredScorePercent}%). Your multi-clause ISO knowledge has protected TechCorp!`
                  : `You scored ${finalScorePercent}% (Required: ${bossBattle.requiredScorePercent}%). Critical non-conformities were flagged during the multi-clause evaluation.`}
              </p>
            </div>

            {/* Score Breakdown Table */}
            <div className="bg-slate-800 border-2 border-slate-700 p-4 rounded-2xl max-w-md mx-auto space-y-2 text-xs font-bold text-slate-200">
              <div className="flex justify-between border-b border-slate-700 pb-1.5">
                <span>Total Questions Evaluated:</span>
                <span className="text-white font-black">{bossBattle.questions.length}</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-1.5">
                <span>Correct Compliant Choices:</span>
                <span className="text-emerald-400 font-black">{correctCount}</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-1.5">
                <span>Audit Score Percentage:</span>
                <span className={isPassed ? 'text-emerald-400 font-black' : 'text-red-400 font-black'}>
                  {finalScorePercent}%
                </span>
              </div>
              <div className="flex justify-between pt-1">
                <span>Badge Reward Status:</span>
                <span className="text-yellow-400 font-black">
                  {isPassed ? `Unlocked: ${bossBattle.badgeRewardTitle}` : 'Locked'}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-3 pt-4">
              {!isPassed && (
                <button
                  onClick={handleResetBattle}
                  className="bg-white hover:bg-slate-100 text-black font-black text-xs border-2 border-black px-4 py-2.5 rounded-xl shadow-pop transition-transform active:translate-y-0.5 flex items-center gap-1.5"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Retry Audit Battle</span>
                </button>
              )}

              <button
                onClick={() => {
                  onCompleteBossBattle(
                    isPassed,
                    isPassed ? bossBattle.badgeRewardId : undefined,
                    isPassed ? 15 : -10,
                    isPassed ? 20 : -15
                  );
                  onClose();
                }}
                className={`font-black text-xs border-2 border-black px-6 py-2.5 rounded-xl shadow-pop transition-transform active:translate-y-0.5 ${
                  isPassed ? 'bg-yellow-400 hover:bg-yellow-300 text-black' : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                {isPassed ? 'Claim Audit Rewards & Return' : 'Accept Audit Findings & Return'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
