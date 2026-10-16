import React from 'react';
import { soundFx } from '../utils/audioSynth';

interface AppHeaderProps {
  userName: string;
  setUserName: (name: string) => void;
  xp: number;
  currentChapterId: number;
  completedChapterIds: number[];
  onSelectChapter: (id: number) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenHandbook: () => void;
  onOpenExam: () => void;
  onOpenAchievements: () => void;
  onOpenCertificate?: () => void;
  onOpenKnowledgeCheck?: () => void;
  onOpenStreak?: () => void;
  onOpenCheatSheet?: () => void;
  onOpenKnowledgeTree?: () => void;
  onOpenDailyMission?: () => void;
  onOpenSocialCard?: () => void;
  isDailyMissionCompleted?: boolean;
  streakDays?: number;
  timeSpentSeconds: number;
  examPassed?: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  userName,
  setUserName,
  xp,
  currentChapterId,
  completedChapterIds,
  onSelectChapter,
  soundEnabled,
  onToggleSound,
  onOpenHandbook,
  onOpenExam,
  onOpenAchievements,
  onOpenCertificate,
  onOpenKnowledgeCheck,
  onOpenStreak,
  onOpenCheatSheet,
  onOpenKnowledgeTree,
  onOpenDailyMission,
  onOpenSocialCard,
  isDailyMissionCompleted,
  streakDays = 1,
  timeSpentSeconds,
  examPassed,
}) => {
  // Calculate Level based on XP
  const level = Math.floor(xp / 150) + 1;
  const levelTitles = [
    'Rookie SecOps',
    'Cloud Guardian',
    'PII Shield Analyst',
    'Senior ISO Strategist',
    'Chief Compliance Officer',
    'ISO 27017 & 27018 Master',
  ];
  const currentTitle = levelTitles[Math.min(level - 1, levelTitles.length - 1)];

  // Format timer
  const minutes = Math.floor(timeSpentSeconds / 60);
  const seconds = timeSpentSeconds % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <header className="sticky top-0 z-40 bg-amber-400 border-b-4 border-black shadow-bold text-slate-900">
      {/* Tier 1: Primary Header Bar */}
      <div className="max-w-7xl mx-auto px-3 py-2 sm:px-4 sm:py-2.5 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Branding & User Profile */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div 
            onClick={() => onSelectChapter(1)}
            className="cursor-pointer flex items-center gap-2 bg-yellow-300 hover:bg-yellow-200 border-2 border-black px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl shadow-bold-sm transition-transform active:scale-95 shrink-0"
          >
            <span className="text-xl sm:text-2xl animate-bounce">⚡</span>
            <div>
              <h1 className="font-bangers text-lg sm:text-xl md:text-2xl tracking-wide text-black leading-none uppercase shrink-0">
                ISO 27017 & 27018
              </h1>
              <span className="font-bebas text-[10px] sm:text-xs text-rose-700 tracking-wider block font-bold leading-none mt-0.5">
                Lead Masterclass
              </span>
            </div>
          </div>

          {/* User Profile Badge */}
          <div className="flex items-center gap-2 bg-white border-2 border-black px-2.5 py-1 rounded-xl shadow-bold-sm shrink-0">
            <span className="text-base sm:text-lg">🦸</span>
            <div className="flex flex-col">
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Agent Name..."
                className="font-body font-bold text-xs bg-transparent border-b border-black/30 focus:border-black outline-none w-24 sm:w-28 text-slate-900"
                title="Click to edit your hero name"
              />
              <span className="text-[10px] font-bold text-cyan-800 uppercase tracking-tight whitespace-nowrap">
                Lvl {level}: {currentTitle}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Chapter Stepper Ribbon */}
        <div className="flex items-center gap-1 sm:gap-1.5 bg-amber-300 border-2 border-black p-1 rounded-xl shadow-bold-sm shrink-0 overflow-x-auto">
          <span className="font-bebas text-xs font-bold text-slate-900 px-1 hidden lg:inline">CHAPTERS:</span>
          {[1, 2, 3, 4, 5, 6].map((chId) => {
            const isCurrent = chId === currentChapterId;
            const isCompleted = completedChapterIds.includes(chId);

            return (
              <button
                key={chId}
                onClick={() => {
                  soundFx.playPop();
                  if (chId === 6) {
                    onOpenExam();
                  } else {
                    onSelectChapter(chId);
                  }
                }}
                className={`flex items-center justify-center font-bangers text-xs sm:text-sm h-7 w-7 sm:h-8 sm:w-8 rounded-lg border-2 border-black transition-all shrink-0 cursor-pointer ${
                  isCurrent
                    ? 'bg-rose-500 text-white scale-105 shadow-bold-sm ring-2 ring-black'
                    : isCompleted
                    ? 'bg-emerald-400 text-black hover:bg-emerald-300'
                    : 'bg-white text-slate-800 hover:bg-yellow-100'
                }`}
                title={chId === 6 ? 'Final Certification Exam' : `Chapter ${chId}`}
              >
                {isCompleted ? '✓' : chId === 6 ? '🎓' : chId}
              </button>
            );
          })}
        </div>

        {/* Right: Essential Quick Stats */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Timer Display */}
          <div className="flex items-center gap-1 bg-amber-100 border-2 border-black px-2.5 py-1 rounded-xl text-xs font-bold font-mono shadow-bold-sm shrink-0">
            <span>⏱️</span>
            <span>{formattedTime}</span>
          </div>

          {/* XP Badge */}
          <div className="flex items-center gap-1 bg-cyan-300 border-2 border-black px-2.5 py-1 rounded-xl text-xs font-bold font-body shadow-bold-sm shrink-0">
            <span>⭐</span>
            <span>{xp} XP</span>
          </div>

          {/* Mute/Unmute Audio */}
          <button
            onClick={onToggleSound}
            className={`border-2 border-black p-1.5 rounded-xl shadow-bold-sm transition-transform active:scale-95 shrink-0 cursor-pointer ${
              soundEnabled ? 'bg-emerald-300 hover:bg-emerald-400' : 'bg-slate-200 text-slate-500'
            }`}
            title={soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>
        </div>
      </div>

      {/* Tier 2: Dedicated Tools & Utilities Ribbon */}
      <div className="bg-amber-300/90 border-t-2 border-black/30 px-3 py-1.5 sm:px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          
          {/* Left: Study & Reference Tools */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Daily Mission Button */}
            {onOpenDailyMission && (
              <button
                onClick={() => {
                  soundFx.playPop();
                  onOpenDailyMission();
                }}
                className={`flex items-center gap-1.5 border-2 border-black px-2.5 py-1 rounded-xl font-bebas text-xs sm:text-sm font-bold shadow-bold-sm transition-transform active:scale-95 cursor-pointer shrink-0 whitespace-nowrap ${
                  isDailyMissionCompleted
                    ? 'bg-amber-200 hover:bg-amber-100 text-black'
                    : 'bg-yellow-400 hover:bg-yellow-300 text-black animate-pulse'
                }`}
                title="Daily Clause Research Mission (+150 XP)"
              >
                <span>🎯</span>
                <span>Daily Mission</span>
                {!isDailyMissionCompleted ? (
                  <span className="bg-rose-600 text-white text-[10px] px-1.5 py-0.2 rounded-full font-sans font-bold leading-none">
                    +150 XP
                  </span>
                ) : (
                  <span className="text-emerald-700">✓</span>
                )}
              </button>
            )}

            {/* Handbook Button */}
            <button
              onClick={() => {
                soundFx.playPop();
                onOpenHandbook();
              }}
              className="flex items-center gap-1.5 bg-white hover:bg-cyan-100 border-2 border-black px-2.5 py-1 rounded-xl font-bebas text-xs sm:text-sm font-bold shadow-bold-sm transition-transform active:scale-95 shrink-0 whitespace-nowrap cursor-pointer"
              title="Open Standard Controls Handbook"
            >
              <span>📖</span>
              <span>Handbook</span>
            </button>

            {/* ISO Knowledge Tree Button */}
            {onOpenKnowledgeTree && (
              <button
                onClick={() => {
                  soundFx.playPop();
                  onOpenKnowledgeTree();
                }}
                className="flex items-center gap-1.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 border-2 border-black px-2.5 py-1 rounded-xl font-bebas text-xs sm:text-sm font-bold shadow-bold-sm transition-transform active:scale-95 shrink-0 whitespace-nowrap cursor-pointer"
                title="Interactive ISO 27017/27018 Knowledge Tree Diagram"
              >
                <span>🌳</span>
                <span>Knowledge Tree</span>
              </button>
            )}

            {/* PDF Cheat Sheet Button */}
            {onOpenCheatSheet && (
              <button
                onClick={() => {
                  soundFx.playPop();
                  onOpenCheatSheet();
                }}
                className="flex items-center gap-1.5 bg-rose-400 hover:bg-rose-500 text-white border-2 border-black px-2.5 py-1 rounded-xl font-bebas text-xs sm:text-sm font-bold shadow-bold-sm transition-transform active:scale-95 shrink-0 whitespace-nowrap cursor-pointer"
                title="Printable / Downloadable ISO 27017 & 27018 PDF Cheat Sheet"
              >
                <span>📄</span>
                <span>PDF Cheat Sheet</span>
              </button>
            )}
          </div>

          {/* Right: Gamification & Rewards Tools */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Knowledge Check Drag & Drop Button */}
            {onOpenKnowledgeCheck && (
              <button
                onClick={() => {
                  soundFx.playPop();
                  onOpenKnowledgeCheck();
                }}
                className="flex items-center gap-1.5 bg-yellow-300 hover:bg-yellow-200 text-black border-2 border-black px-2.5 py-1 rounded-xl font-bebas text-xs sm:text-sm font-bold shadow-bold-sm transition-transform active:scale-95 shrink-0 whitespace-nowrap cursor-pointer"
                title="Drag & Drop Control Matcher Mini-game"
              >
                <span>🎯</span>
                <span>Knowledge Check</span>
              </button>
            )}

            {/* Study Streak Button */}
            {onOpenStreak && (
              <button
                onClick={() => {
                  soundFx.playPop();
                  onOpenStreak();
                }}
                className="flex items-center gap-1.5 bg-amber-200 hover:bg-amber-100 text-slate-950 border-2 border-black px-2.5 py-1 rounded-xl font-bebas text-xs sm:text-sm font-bold shadow-bold-sm transition-transform active:scale-95 shrink-0 whitespace-nowrap cursor-pointer"
                title="View Study Streak & Claim Rewards"
              >
                <span>🔥</span>
                <span>{streakDays}d Streak</span>
              </button>
            )}

            {/* Achievements Button */}
            <button
              onClick={() => {
                soundFx.playPop();
                onOpenAchievements();
              }}
              className="flex items-center gap-1 bg-white hover:bg-yellow-200 border-2 border-black px-2 py-1 rounded-xl font-bebas text-xs sm:text-sm font-bold shadow-bold-sm transition-transform active:scale-95 shrink-0 cursor-pointer"
              title="Trophy Room & Achievements"
            >
              <span>🏆</span>
              <span className="hidden sm:inline">Trophies</span>
            </button>

            {/* Certificate & Social Card Shortcuts (If Exam Passed) */}
            {examPassed && (
              <div className="flex items-center gap-1.5 shrink-0">
                {onOpenCertificate && (
                  <button
                    onClick={() => {
                      soundFx.playFanfare();
                      onOpenCertificate();
                    }}
                    className="flex items-center gap-1 bg-rose-500 hover:bg-rose-600 text-white border-2 border-black px-2.5 py-1 rounded-xl font-bangers text-xs sm:text-sm shadow-bold-sm animate-pulse shrink-0 cursor-pointer"
                    title="View & Print Official Certificate"
                  >
                    📜 Cert
                  </button>
                )}

                {onOpenSocialCard && (
                  <button
                    onClick={() => {
                      soundFx.playFanfare();
                      onOpenSocialCard();
                    }}
                    className="flex items-center gap-1 bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-black px-2.5 py-1 rounded-xl font-bangers text-xs sm:text-sm shadow-bold-sm shrink-0 cursor-pointer"
                    title="Generate Social Media Card (1200x630 PNG)"
                  >
                    🖼️ Social Card
                  </button>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
