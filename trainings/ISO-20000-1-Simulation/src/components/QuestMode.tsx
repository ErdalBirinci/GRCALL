import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CHAPTERS_DATA } from '../data/chaptersData';
import { BOSS_BATTLES_DATA } from '../data/bossBattlesData';
import { HeroPanel } from './HeroPanel';
import { BranchOutcomeCard } from './BranchOutcomeCard';
import { DecisionTreeVisualizer } from './DecisionTreeVisualizer';
import { AuditBossBattleModal } from './AuditBossBattleModal';
import { ChoiceOption, UserProgress, BossBattle } from '../types';
import { CheckCircle2, ChevronRight, ChevronLeft, GitBranch, HeartPulse, ShieldCheck, Sparkles, RefreshCw, Swords, ShieldAlert } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
}

export const QuestMode: React.FC<Props> = ({ progress, onUpdateProgress }) => {
  const [currentChapterId, setCurrentChapterId] = useState<number>(progress.currentChapterId || 1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, ChoiceOption>>({});
  const [showTreeVisualizer, setShowTreeVisualizer] = useState<boolean>(false);
  const [lastImpactTicker, setLastImpactTicker] = useState<{ smsDelta: number; auditDelta: number } | null>(null);
  const [activeBossBattle, setActiveBossBattle] = useState<BossBattle | null>(null);

  const activeChapter = CHAPTERS_DATA.find((c) => c.id === currentChapterId) || CHAPTERS_DATA[0];
  const chapterBossBattle = BOSS_BATTLES_DATA.find((b) => b.chapterId === currentChapterId);

  const handleSelectOption = (panelId: string, option: ChoiceOption) => {
    const previousOption = selectedOptions[panelId];

    // Calculate net deltas if replacing a previous choice
    const previousSmsDelta = previousOption ? previousOption.smsHealthImpact : 0;
    const previousAuditDelta = previousOption ? previousOption.auditReadinessImpact : 0;

    const netSmsDelta = option.smsHealthImpact - previousSmsDelta;
    const netAuditDelta = option.auditReadinessImpact - previousAuditDelta;

    setSelectedOptions((prev) => ({ ...prev, [panelId]: option }));
    setLastImpactTicker({ smsDelta: netSmsDelta, auditDelta: netAuditDelta });

    // Trigger confetti if correct!
    if (option.isCorrect) {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
      });
    }

    // Update global progress state
    onUpdateProgress((prev) => {
      const updatedSmsHealth = Math.min(100, Math.max(0, prev.smsHealth + netSmsDelta));
      const updatedAuditReadiness = Math.min(100, Math.max(0, prev.auditReadiness + netAuditDelta));

      const updatedBadges = [...prev.unlockedBadges];
      if (option.badgeToUnlock && !updatedBadges.includes(option.badgeToUnlock)) {
        updatedBadges.push(option.badgeToUnlock);
      }

      const completedChapters = [...prev.completedChapters];
      if (option.isCorrect && !completedChapters.includes(activeChapter.id)) {
        completedChapters.push(activeChapter.id);
      }

      return {
        ...prev,
        smsHealth: updatedSmsHealth,
        auditReadiness: updatedAuditReadiness,
        unlockedBadges: updatedBadges,
        completedChapters: completedChapters,
      };
    });
  };

  const handleResetChapterDecisions = () => {
    setSelectedOptions({});
    setLastImpactTicker(null);
  };

  const handleNextChapter = () => {
    if (currentChapterId < CHAPTERS_DATA.length) {
      const nextId = currentChapterId + 1;
      setCurrentChapterId(nextId);
      setSelectedOptions({});
      setLastImpactTicker(null);
      onUpdateProgress((prev) => ({ ...prev, currentChapterId: nextId }));
    }
  };

  const handlePrevChapter = () => {
    if (currentChapterId > 1) {
      const prevId = currentChapterId - 1;
      setCurrentChapterId(prevId);
      setSelectedOptions({});
      setLastImpactTicker(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Real-time SMS Health & Decision Engine Status Bar */}
      <div className="bg-slate-900 border-4 border-black text-white p-4 rounded-2xl shadow-pop-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-yellow-400 p-2.5 rounded-xl text-black border-2 border-black font-black">
            <HeartPulse className="w-6 h-6 animate-pulse text-red-600" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-black text-base md:text-lg text-yellow-300 uppercase tracking-wide">
                Branching Narrative Engine
              </h2>
              <span className="bg-yellow-400 text-black border border-black text-[10px] font-black px-2 py-0.5 rounded uppercase">
                Interactive Simulation
              </span>
            </div>
            <p className="text-xs text-slate-300 font-medium">
              Every decision branches the story and impacts SMS Health in real-time
            </p>
          </div>
        </div>

        {/* Live Stat Badges */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <div className="bg-slate-800 border-2 border-slate-700 px-3.5 py-2 rounded-xl text-center flex-1 md:flex-initial">
            <span className="text-[10px] font-black text-slate-400 uppercase block">SMS Health</span>
            <span className={`text-base font-black ${progress.smsHealth >= 75 ? 'text-emerald-400' : progress.smsHealth >= 50 ? 'text-amber-400' : 'text-red-400'}`}>
              {progress.smsHealth}%
            </span>
          </div>

          <div className="bg-slate-800 border-2 border-slate-700 px-3.5 py-2 rounded-xl text-center flex-1 md:flex-initial">
            <span className="text-[10px] font-black text-slate-400 uppercase block">Audit Readiness</span>
            <span className="text-base font-black text-cyan-400">
              {progress.auditReadiness}%
            </span>
          </div>

          <button
            onClick={() => setShowTreeVisualizer(!showTreeVisualizer)}
            className={`font-black text-xs border-2 border-black px-3.5 py-2.5 rounded-xl shadow-pop-sm transition-transform active:translate-y-0.5 flex items-center gap-1.5 ${
              showTreeVisualizer
                ? 'bg-yellow-400 text-black'
                : 'bg-white text-black hover:bg-yellow-100'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span>{showTreeVisualizer ? 'Hide Branch Tree' : 'View Decision Tree'}</span>
          </button>
        </div>
      </div>

      {/* Impact Ticker Popup Animation */}
      {lastImpactTicker && (
        <div className="bg-yellow-300 border-3 border-black p-3 rounded-xl shadow-pop text-black text-xs font-black flex items-center justify-between animate-hero-pop">
          <span className="flex items-center gap-1.5 uppercase">
            ⚡ DECISION CONSEQUENCE REGISTERED IN SMS SIMULATION:
          </span>
          <div className="flex items-center gap-3">
            <span className={lastImpactTicker.smsDelta >= 0 ? 'text-emerald-800' : 'text-red-800'}>
              SMS Health: {lastImpactTicker.smsDelta >= 0 ? `+${lastImpactTicker.smsDelta}` : lastImpactTicker.smsDelta}%
            </span>
            <span className={lastImpactTicker.auditDelta >= 0 ? 'text-cyan-800' : 'text-amber-800'}>
              Audit Readiness: {lastImpactTicker.auditDelta >= 0 ? `+${lastImpactTicker.auditDelta}` : lastImpactTicker.auditDelta}%
            </span>
          </div>
        </div>
      )}

      {/* Decision Tree Visualizer Component */}
      {showTreeVisualizer && (
        <DecisionTreeVisualizer
          chapter={activeChapter}
          selectedOptions={selectedOptions}
          onResetChapterDecisions={handleResetChapterDecisions}
          onSelectOption={handleSelectOption}
        />
      )}

      {/* Chapter Map Navigation */}
      <div className="bg-yellow-300 border-4 border-black rounded-2xl p-4 shadow-pop">
        <div className="flex items-center justify-between mb-3 border-b-2 border-black pb-2">
          <h2 className="font-black text-sm md:text-base text-black uppercase flex items-center gap-2">
            🗺️ ISO 20000-1 Graphic Novel Quest Map
          </h2>
          <span className="text-xs font-bold text-black">
            Chapter {activeChapter.id} of {CHAPTERS_DATA.length}
          </span>
        </div>

        {/* Chapter Grid Buttons */}
        <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
          {CHAPTERS_DATA.map((ch) => {
            const isCompleted = progress.completedChapters.includes(ch.id);
            const isActive = ch.id === currentChapterId;

            return (
              <button
                key={ch.id}
                onClick={() => {
                  setCurrentChapterId(ch.id);
                  setSelectedOptions({});
                  setLastImpactTicker(null);
                }}
                className={`py-2 px-1 rounded-xl border-2 font-black text-xs transition-all flex flex-col items-center justify-center gap-1 shadow-[2px_2px_0px_0px_#000] ${
                  isActive
                    ? 'bg-black text-yellow-400 border-black ring-2 ring-yellow-400 scale-105'
                    : isCompleted
                    ? 'bg-emerald-400 text-black border-black hover:bg-emerald-300'
                    : 'bg-white text-black border-black hover:bg-yellow-100'
                }`}
              >
                <span>Ch {ch.id}</span>
                {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-black" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Chapter Header Banner */}
      <div className="bg-cyan-100 border-4 border-black rounded-2xl p-6 shadow-pop relative overflow-hidden bg-theme-cyan">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-block bg-yellow-400 border-2 border-black font-black text-xs px-2.5 py-0.5 rounded-md uppercase mb-2 shadow-[2px_2px_0px_0px_#000]">
              {activeChapter.clauseRef}
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-black leading-tight">
              Chapter {activeChapter.id}: {activeChapter.title}
            </h2>
            <p className="text-sm font-bold text-cyan-900 mt-1">{activeChapter.subtitle}</p>
            <p className="text-xs md:text-sm text-black font-medium mt-2 leading-relaxed bg-white/80 p-3 rounded-xl border-2 border-black">
              {activeChapter.summary}
            </p>
          </div>

          <div className="shrink-0 bg-white border-3 border-black p-4 rounded-xl shadow-pop text-center">
            <span className="text-xs font-black text-gray-500 uppercase block">Chapter Badge</span>
            <div className="text-3xl my-1">{activeChapter.badgeReward.icon}</div>
            <span className="text-xs font-black text-black block">{activeChapter.badgeReward.title}</span>
            {progress.unlockedBadges.includes(activeChapter.badgeReward.id) ? (
              <span className="inline-block mt-1 bg-emerald-400 text-black border border-black text-[10px] font-black px-2 py-0.5 rounded">
                UNLOCKED!
              </span>
            ) : (
              <span className="inline-block mt-1 bg-gray-200 text-gray-700 border border-black text-[10px] font-black px-2 py-0.5 rounded">
                LOCKED
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Story Panels & Interleaved Branch Outcome Cards */}
      <div className="space-y-6">
        {activeChapter.panels.map((panel) => {
          const selectedOpt = selectedOptions[panel.id];

          return (
            <React.Fragment key={panel.id}>
              <HeroPanel
                panel={panel}
                onSelectOption={(opt) => handleSelectOption(panel.id, opt)}
                selectedOptionId={selectedOpt?.id || null}
              />

              {/* Dynamic Branch Outcome Panel when option selected */}
              {selectedOpt && selectedOpt.branchOutcome && (
                <BranchOutcomeCard
                  option={selectedOpt}
                  branchOutcome={selectedOpt.branchOutcome}
                  badgeTitle={activeChapter.badgeReward.title}
                  onExploreAlternate={() => {
                    const alternateOpt = panel.options?.find((o) => o.id !== selectedOpt.id);
                    if (alternateOpt) {
                      handleSelectOption(panel.id, alternateOpt);
                    }
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Chapter Audit Boss Battle Challenge Banner */}
      {chapterBossBattle && (
        <div className="bg-slate-900 border-4 border-yellow-400 text-white rounded-2xl p-6 shadow-pop relative overflow-hidden my-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-red-600 p-3.5 rounded-2xl border-2 border-black text-white shrink-0 animate-bounce">
                <Swords className="w-8 h-8" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-yellow-400 text-black border border-black text-[10px] font-black px-2 py-0.5 rounded uppercase">
                    End-of-Chapter Challenge
                  </span>
                  <span className="text-xs font-black text-red-400 uppercase tracking-wide">
                    Multi-Clause Audit Evaluation
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-black text-yellow-300">
                  Audit Boss Battle: {chapterBossBattle.bossName} ({chapterBossBattle.bossTitle})
                </h3>
                <p className="text-xs md:text-sm font-medium text-slate-300 mt-0.5">
                  {chapterBossBattle.description}
                </p>
              </div>
            </div>

            <button
              onClick={() => setActiveBossBattle(chapterBossBattle)}
              className="bg-yellow-400 hover:bg-yellow-300 text-black font-black text-sm px-6 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] transition-all active:translate-y-0.5 flex items-center gap-2 shrink-0"
            >
              <Swords className="w-5 h-5 text-black" />
              <span>ENGAGE AUDIT BOSS BATTLE</span>
            </button>
          </div>
        </div>
      )}

      {/* Chapter Footer Navigation Controls */}
      <div className="flex items-center justify-between pt-4 border-t-4 border-black">
        <button
          onClick={handlePrevChapter}
          disabled={currentChapterId === 1}
          className="bg-white hover:bg-gray-100 disabled:opacity-40 text-black font-black border-3 border-black rounded-xl px-5 py-3 shadow-pop transition-transform active:translate-y-0.5 flex items-center gap-2 text-sm"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Previous Chapter</span>
        </button>

        <button
          onClick={handleNextChapter}
          disabled={currentChapterId === CHAPTERS_DATA.length}
          className="bg-yellow-400 hover:bg-yellow-300 disabled:opacity-40 text-black font-black border-3 border-black rounded-xl px-6 py-3 shadow-pop transition-transform active:translate-y-0.5 flex items-center gap-2 text-sm"
        >
          <span>Next Chapter</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Render Audit Boss Battle Modal */}
      {activeBossBattle && (
        <AuditBossBattleModal
          bossBattle={activeBossBattle}
          onClose={() => setActiveBossBattle(null)}
          userSmsHealth={progress.smsHealth}
          userAuditReadiness={progress.auditReadiness}
          onCompleteBossBattle={(passed, badgeId, smsBoost, auditBoost) => {
            onUpdateProgress((prev) => {
              const updatedSms = Math.min(100, Math.max(0, prev.smsHealth + (smsBoost || 0)));
              const updatedAudit = Math.min(100, Math.max(0, prev.auditReadiness + (auditBoost || 0)));

              const updatedBadges = [...prev.unlockedBadges];
              if (passed && badgeId && !updatedBadges.includes(badgeId)) {
                updatedBadges.push(badgeId);
              }

              return {
                ...prev,
                smsHealth: updatedSms,
                auditReadiness: updatedAudit,
                unlockedBadges: updatedBadges,
              };
            });
          }}
        />
      )}
    </div>
  );
};
