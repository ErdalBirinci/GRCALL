import React from 'react';
import { BranchOutcome, ChoiceOption } from '../types';
import { HeroAvatar, CHARACTERS_INFO } from './HeroAvatar';
import { Sparkles, RefreshCw, TrendingUp, TrendingDown, AlertTriangle, ShieldCheck } from 'lucide-react';

interface Props {
  option: ChoiceOption;
  branchOutcome: BranchOutcome;
  onExploreAlternate?: () => void;
  badgeTitle?: string;
}

export const BranchOutcomeCard: React.FC<Props> = ({
  option,
  branchOutcome,
  onExploreAlternate,
  badgeTitle,
}) => {
  const character = CHARACTERS_INFO[branchOutcome.characterId];
  const isPositiveSms = option.smsHealthImpact >= 0;
  const isPositiveAudit = option.auditReadinessImpact >= 0;

  return (
    <div
      className={`border-4 border-black rounded-2xl p-5 shadow-pop-lg animate-hero-pop relative overflow-hidden transition-all my-4 ${
        branchOutcome.consequenceLevel === 'success'
          ? 'bg-emerald-100 border-emerald-700'
          : branchOutcome.consequenceLevel === 'warning'
          ? 'bg-amber-100 border-amber-600'
          : 'bg-red-100 border-red-600'
      }`}
    >
      {/* Sound Effect Floating Tag */}
      {branchOutcome.soundEffect && (
        <div className="absolute top-3 right-4 bg-yellow-400 border-2 border-black font-black text-xs md:text-sm text-black px-3 py-1 rounded-lg transform rotate-2 shadow-[2px_2px_0px_0px_#000] z-10 animate-pulse">
          ⚡ {branchOutcome.soundEffect}
        </div>
      )}

      {/* Branch Header */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`text-xs font-black px-2.5 py-1 rounded-md border-2 border-black uppercase shadow-[2px_2px_0px_0px_#000] ${
            branchOutcome.consequenceLevel === 'success'
              ? 'bg-emerald-400 text-black'
              : branchOutcome.consequenceLevel === 'warning'
              ? 'bg-amber-400 text-black'
              : 'bg-red-500 text-white'
          }`}
        >
          {branchOutcome.branchTitle}
        </span>
        <span className="text-xs font-extrabold text-gray-700 uppercase">
          Narrative Outcome Branch
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-start gap-4">
        {/* Reacting Character Avatar */}
        <div className="flex flex-col items-center shrink-0">
          <HeroAvatar characterId={branchOutcome.characterId} size="lg" />
          <span className={`mt-2 text-xs font-black px-2 py-0.5 rounded-md border-2 border-black ${character.badgeBg}`}>
            {character.name}
          </span>
          <span className="text-[10px] font-bold text-gray-700 mt-0.5">{character.role}</span>
        </div>

        {/* Reaction Dialogue & Stats Impact */}
        <div className="flex-1 w-full space-y-3">
          <div className="bg-white border-3 border-black p-4 rounded-xl shadow-pop">
            <div className="flex items-center justify-between border-b-2 border-gray-200 pb-1.5 mb-2">
              <span className="text-[11px] font-black text-gray-500 uppercase tracking-wider">
                {branchOutcome.speechType === 'shout' ? '📣 CRITICAL REACTION' : '💬 SIMULATION CONSEQUENCE'}
              </span>
              <span className="text-xs font-black text-black">
                {option.isCorrect ? '✅ COMPLIANT PATH' : '⚠️ RISK / NON-CONFORMITY'}
              </span>
            </div>

            <p className="text-sm md:text-base font-bold text-black leading-relaxed">
              "{branchOutcome.narrativeText}"
            </p>
          </div>

          {/* Stat Changes & Explanation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Stat Ticker Badges */}
            <div className="bg-white border-2 border-black p-3 rounded-xl flex items-center justify-around shadow-pop-sm">
              <div className="flex items-center gap-1.5">
                {isPositiveSms ? (
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
                <span className="text-xs font-black text-black">SMS Health:</span>
                <span
                  className={`text-xs font-black px-2 py-0.5 rounded border border-black ${
                    isPositiveSms ? 'bg-emerald-300 text-black' : 'bg-red-300 text-black'
                  }`}
                >
                  {option.smsHealthImpact >= 0 ? `+${option.smsHealthImpact}%` : `${option.smsHealthImpact}%`}
                </span>
              </div>

              <div className="flex items-center gap-1.5 border-l-2 border-gray-300 pl-3">
                {isPositiveAudit ? (
                  <ShieldCheck className="w-4 h-4 text-cyan-600" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                )}
                <span className="text-xs font-black text-black">Audit:</span>
                <span
                  className={`text-xs font-black px-2 py-0.5 rounded border border-black ${
                    isPositiveAudit ? 'bg-cyan-300 text-black' : 'bg-amber-300 text-black'
                  }`}
                >
                  {option.auditReadinessImpact >= 0 ? `+${option.auditReadinessImpact}%` : `${option.auditReadinessImpact}%`}
                </span>
              </div>
            </div>

            {/* ISO Clause Guidance */}
            <div className="bg-white border-2 border-black p-3 rounded-xl text-xs font-bold text-gray-800 shadow-pop-sm flex items-center">
              <span>{option.explanation}</span>
            </div>
          </div>

          {/* Badge Unlocked Notification if earned */}
          {option.badgeToUnlock && badgeTitle && (
            <div className="inline-flex items-center gap-2 bg-yellow-400 border-2 border-black px-3 py-1.5 rounded-xl text-xs font-black text-black shadow-[2px_2px_0px_0px_#000] animate-bounce">
              <Sparkles className="w-4 h-4 text-black" />
              <span>BADGE UNLOCKED: {badgeTitle}!</span>
            </div>
          )}

          {/* Re-Explore Alternate Branch Action */}
          {onExploreAlternate && (
            <div className="pt-2 flex justify-end">
              <button
                onClick={onExploreAlternate}
                className="bg-white hover:bg-yellow-200 text-black font-black text-xs border-2 border-black px-3 py-1.5 rounded-lg shadow-pop-sm transition-transform active:translate-y-0.5 flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Explore Alternate Branch Path</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
