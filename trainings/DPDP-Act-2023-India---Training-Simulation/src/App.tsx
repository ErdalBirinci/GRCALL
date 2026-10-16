import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, BookOpen, Award, Calculator, Clock, Play, CheckCircle, RotateCcw, Trophy, ArrowRight, Sparkles, FileText, ChevronRight, Flame } from 'lucide-react';
import { UserProgress } from './types';
import { CHAPTERS } from './data/chaptersData';
import { Navbar } from './components/Navbar';
import { ChapterView } from './components/ChapterView';
import { ActExplorerModal } from './components/ActExplorerModal';
import { PenaltyCalculatorModal } from './components/PenaltyCalculatorModal';
import { BadgesModal } from './components/BadgesModal';
import { FinalExam } from './components/FinalExam';
import { CertificateView } from './components/CertificateView';
import { DailyStreakBanner } from './components/DailyStreakBanner';
import { QuickFactsSidebar } from './components/QuickFactsSidebar';
import { OverallProgressRadialChart } from './components/OverallProgressRadialChart';
import { evaluateDailyStreak, getFormattedDateString } from './utils/streak';
import { comicAudio } from './utils/audio';

const STORAGE_KEY = 'dpdp_act_2023_simulation_v1';

const defaultProgress: UserProgress = {
  completedChapters: [],
  currentChapter: 1,
  currentPanelIndex: 0,
  totalXp: 0,
  complianceScore: 100,
  unlockedBadges: [],
  timeSpentSeconds: 0,
  examScore: null,
  examCompleted: false,
  candidateName: '',
  certificateId: null,
  certificateDate: null,
  scenarioAnswers: {},
  streakCount: 1,
  longestStreak: 1,
  lastLoginDate: null,
  lastStreakClaimDate: null,
  todayBonusAwarded: 0,
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return { ...defaultProgress, ...JSON.parse(saved) };
        } catch (e) {
          console.error('Failed to parse saved progress', e);
        }
      }
    }
    return defaultProgress;
  });

  const [currentView, setCurrentView] = useState<'home' | 'chapter' | 'exam' | 'certificate'>('home');
  const [isActExplorerOpen, setIsActExplorerOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState(false);
  const [streakNotification, setStreakNotification] = useState<string | null>(null);
  const [dateOffset, setDateOffset] = useState<number>(0);

  // Evaluate daily streak on initial mount
  useEffect(() => {
    const result = evaluateDailyStreak(progress);
    if (result.bonusClaimed) {
      setProgress(result.updatedProgress);
      setStreakNotification(result.message);
      comicAudio.playSuccessFanfare();
      setTimeout(() => setStreakNotification(null), 6000);
    }
  }, []);

  const handleSimulateNextDay = () => {
    const nextOffset = dateOffset + 1;
    setDateOffset(nextOffset);
    const simulatedDateStr = getFormattedDateString(nextOffset);
    const result = evaluateDailyStreak(progress, simulatedDateStr);

    setProgress(result.updatedProgress);
    setStreakNotification(result.message);
    comicAudio.playSuccessFanfare();
    setTimeout(() => setStreakNotification(null), 5000);
  };

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [progress]);

  // Live timer for engagement tracking
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        timeSpentSeconds: prev.timeSpentSeconds + 1,
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleStartChapter = (chapterId: number) => {
    comicAudio.playPop();
    setProgress((prev) => ({
      ...prev,
      currentChapter: chapterId,
      currentPanelIndex: 0,
    }));
    setCurrentView('chapter');
  };

  const handleMakeChoice = (scenarioId: string, choiceId: string, isCorrect: boolean, impactScore: number) => {
    setProgress((prev) => {
      const alreadyAnswered = prev.scenarioAnswers[scenarioId];
      if (alreadyAnswered) return prev; // Avoid double counting XP

      const newAnswers = { ...prev.scenarioAnswers, [scenarioId]: choiceId };
      const newXp = prev.totalXp + (isCorrect ? impactScore : 5);

      return {
        ...prev,
        scenarioAnswers: newAnswers,
        totalXp: newXp,
      };
    });
  };

  const handleCompleteChapter = () => {
    const chapter = CHAPTERS.find((c) => c.id === progress.currentChapter);
    if (!chapter) return;

    setProgress((prev) => {
      const newCompleted = prev.completedChapters.includes(chapter.id)
        ? prev.completedChapters
        : [...prev.completedChapters, chapter.id];

      const badgeId = chapter.badgeToUnlock.id;
      const newBadges = prev.unlockedBadges.includes(badgeId)
        ? prev.unlockedBadges
        : [...prev.unlockedBadges, badgeId];

      return {
        ...prev,
        completedChapters: newCompleted,
        unlockedBadges: newBadges,
        totalXp: prev.totalXp + 50, // Bonus for completing episode
      };
    });

    // Automatically navigate to next chapter or home
    if (progress.currentChapter < CHAPTERS.length) {
      setProgress((prev) => ({
        ...prev,
        currentChapter: prev.currentChapter + 1,
        currentPanelIndex: 0,
      }));
    } else {
      setCurrentView('home');
    }
  };

  const handleExamSubmit = (scorePct: number, passed: boolean) => {
    const certId = `DPDP-2023-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const certDate = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    setProgress((prev) => ({
      ...prev,
      examScore: scorePct,
      examCompleted: passed,
      certificateId: certId,
      certificateDate: certDate,
      totalXp: prev.totalXp + (passed ? 200 : 50),
    }));

    if (passed) {
      setCurrentView('certificate');
    }
  };

  const handleResetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProgress(defaultProgress);
    setCurrentView('home');
  };

  const currentChapterObj = CHAPTERS.find((c) => c.id === progress.currentChapter) || CHAPTERS[0];

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-slate-900 font-sans selection:bg-yellow-300 selection:text-black">
      {/* Top Sticky Navbar */}
      <Navbar
        progress={progress}
        onOpenActExplorer={() => setIsActExplorerOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenBadges={() => setIsBadgesOpen(true)}
        onResetProgress={handleResetProgress}
        onNavigateHome={() => setCurrentView('home')}
      />

      {/* Main App Container */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {/* HOME / EPISODE LAUNCHER VIEW */}
          {currentView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Hero Banner */}
              <div className="bg-yellow-400 border-4 border-black p-6 md:p-10 rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] relative overflow-hidden space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="bg-black text-yellow-300 font-black text-xs px-3 py-1 rounded-md uppercase tracking-wider border border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 fill-current" />
                    45-MINUTE INTERACTIVE SIMULATION
                  </div>

                  <div className="flex items-center gap-2 bg-white border-2 border-black px-3 py-1 rounded-lg text-xs font-black text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                    <Clock className="w-4 h-4 text-amber-600" />
                    <span>Total Time Tracked: {Math.floor(progress.timeSpentSeconds / 60)} mins</span>
                  </div>
                </div>

                <div className="space-y-2 max-w-3xl">
                  <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-black drop-shadow-[2px_2px_0_rgba(255,255,255,1)]">
                    DPDP ACT 2023 INDIA
                  </h1>
                  <h2 className="text-lg md:text-2xl font-black text-slate-900 uppercase">
                    Master India's Digital Personal Data Protection Act Through Interactive Scenarios & Real-World Audits!
                  </h2>
                  <p className="text-xs md:text-sm font-extrabold text-slate-800 leading-relaxed">
                    Step into the shoes of Privacy Inspector Priya, CEO Aarav, and Data Principal Ananya! Navigate 6 interactive episodes, solve dark pattern audits, lead breach command centers, calculate ₹250 Crore fines, and earn your official DPDP Act 2023 Certificate.
                  </p>
                </div>

                {/* Quick Action Bar */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => handleStartChapter(progress.currentChapter)}
                    className="bg-black text-yellow-300 hover:bg-slate-900 font-black text-sm uppercase px-6 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-2 active:translate-y-0.5"
                  >
                    <Play className="w-5 h-5 fill-current text-yellow-300" />
                    {progress.completedChapters.length === 0
                      ? 'Start Episode 1: Genesis & Scope'
                      : `Resume Episode ${progress.currentChapter}`}
                  </button>

                  <button
                    onClick={() => {
                      comicAudio.playPop();
                      setCurrentView('exam');
                    }}
                    className="bg-white hover:bg-yellow-100 text-black font-black text-sm uppercase px-5 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-2 active:translate-y-0.5"
                  >
                    <Award className="w-5 h-5 text-purple-700" />
                    Take Certification Exam
                  </button>
                </div>

                {/* Prominent Daily Streak Hero System */}
                <div className="pt-2">
                  <DailyStreakBanner
                    progress={progress}
                    onSimulateNextDay={handleSimulateNextDay}
                    streakNotification={streakNotification}
                  />
                </div>
              </div>

              {/* Progress Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-cyan-100 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-400 border-2 border-black flex items-center justify-center font-black text-xl text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                    {progress.completedChapters.length}/6
                  </div>
                  <div>
                    <div className="font-black text-sm uppercase text-black">Episodes Completed</div>
                    <div className="text-xs font-bold text-slate-700">6 Episode Interactive Series</div>
                  </div>
                </div>

                <div className="bg-orange-100 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-orange-400 border-2 border-black flex items-center justify-center font-black text-xl text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                    <Flame className="w-6 h-6 text-yellow-200 fill-current" />
                  </div>
                  <div>
                    <div className="font-black text-sm uppercase text-black">Daily Streak</div>
                    <div className="text-xs font-bold text-slate-700">{progress.streakCount || 1} Days Active</div>
                  </div>
                </div>

                <div className="bg-amber-100 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-400 border-2 border-black flex items-center justify-center font-black text-xl text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-center text-sm leading-none">
                    {progress.totalXp}
                  </div>
                  <div>
                    <div className="font-black text-sm uppercase text-black">Compliance XP</div>
                    <div className="text-xs font-bold text-slate-700">Earned via Decisions</div>
                  </div>
                </div>

                <div className="bg-purple-100 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-purple-400 border-2 border-black flex items-center justify-center font-black text-xl text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                    {progress.unlockedBadges.length}/6
                  </div>
                  <div>
                    <div className="font-black text-sm uppercase text-black">Statutory Badges</div>
                    <div className="text-xs font-bold text-slate-700">Statutory Mastery</div>
                  </div>
                </div>
              </div>

              {/* Main Catalog & Quick Facts Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                {/* Left Section: Episodes Catalog & Certificate */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Episodes Grid Header */}
                  <div className="flex items-center justify-between border-b-3 border-black pb-2">
                    <h2 className="font-black text-xl md:text-2xl text-black uppercase tracking-tight flex items-center gap-2">
                      <BookOpen className="w-6 h-6 text-black" />
                      Episode Catalog (~45 Min Runtime)
                    </h2>
                    <span className="text-xs font-black bg-yellow-400 border border-black px-2.5 py-1 rounded-md shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
                      ALL 6 EPISODES UNLOCKED
                    </span>
                  </div>

                  {/* Episodes Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {CHAPTERS.map((ch) => {
                      const isCompleted = progress.completedChapters.includes(ch.id);

                      return (
                        <div
                          key={ch.id}
                          className="bg-white border-3 border-black rounded-2xl shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-col justify-between overflow-hidden hover:-translate-y-1 transition-all"
                        >
                          <div className="p-5 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="bg-yellow-400 text-black border-2 border-black font-black text-xs px-2.5 py-0.5 rounded-md uppercase shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
                                EPISODE {ch.id}
                              </span>
                              <span className="text-[11px] font-extrabold uppercase text-slate-600 bg-slate-100 border border-black px-2 py-0.5 rounded">
                                ~{ch.estimatedMinutes} Mins
                              </span>
                            </div>

                            <h3 className="font-black text-lg text-black uppercase leading-tight">
                              {ch.title}
                            </h3>
                            <p className="text-xs font-bold text-slate-700 leading-snug">
                              {ch.subtitle}
                            </p>
                            <p className="text-xs font-medium text-slate-600 line-clamp-3">
                              {ch.summary}
                            </p>
                          </div>

                          <div className="p-4 bg-slate-50 border-t-2 border-black flex items-center justify-between">
                            {isCompleted ? (
                              <span className="text-xs font-black uppercase text-emerald-700 flex items-center gap-1">
                                <CheckCircle className="w-4 h-4 text-emerald-600" /> Episode Completed
                              </span>
                            ) : (
                              <span className="text-xs font-bold uppercase text-slate-500">
                                Badge: {ch.badgeToUnlock.name}
                              </span>
                            )}

                            <button
                              onClick={() => handleStartChapter(ch.id)}
                              className="bg-black text-yellow-300 hover:bg-slate-900 font-black text-xs uppercase px-3.5 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-1"
                            >
                              <span>Play</span>
                              <ChevronRight className="w-4 h-4 text-yellow-300" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Certificate Banner Callout */}
                  <div className="bg-purple-200 border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1 max-w-xl">
                      <h3 className="font-black text-xl text-black uppercase flex items-center gap-2">
                        <Award className="w-6 h-6 text-purple-900" />
                        Ready to Claim Your Official DPDP Act 2023 Certificate?
                      </h3>
                      <p className="text-xs md:text-sm font-bold text-purple-950">
                        Take the 20-question mastery exam anytime. Scoring 75%+ unlocks your printable, verifiable certificate signed by Inspector Priya!
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        comicAudio.playPop();
                        if (progress.examCompleted) {
                          setCurrentView('certificate');
                        } else {
                          setCurrentView('exam');
                        }
                      }}
                      className="bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs md:text-sm uppercase px-6 py-3 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-2"
                    >
                      <Award className="w-5 h-5 text-black" />
                      {progress.examCompleted ? 'View Unlocked Certificate' : 'Launch Final Assessment'}
                    </button>
                  </div>
                </div>

                {/* Right Section: Radial Progress Chart & Quick Legal Facts Sidebar */}
                <div className="lg:col-span-1 sticky top-20 space-y-6">
                  <OverallProgressRadialChart
                    completedChaptersCount={progress.completedChapters.length}
                    totalChaptersCount={CHAPTERS.length}
                    totalXp={progress.totalXp}
                    examCompleted={progress.examCompleted}
                  />
                  <QuickFactsSidebar />
                </div>
              </div>
            </motion.div>
          )}

          {/* CHAPTER VIEW */}
          {currentView === 'chapter' && (
            <motion.div
              key="chapter"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <ChapterView
                chapter={currentChapterObj}
                currentPanelIndex={progress.currentPanelIndex}
                totalChapters={CHAPTERS.length}
                scenarioAnswers={progress.scenarioAnswers}
                onPanelChange={(idx) =>
                  setProgress((prev) => ({ ...prev, currentPanelIndex: idx }))
                }
                onMakeChoice={handleMakeChoice}
                onCompleteChapter={handleCompleteChapter}
                onNavigateHome={() => setCurrentView('home')}
              />
            </motion.div>
          )}

          {/* EXAM VIEW */}
          {currentView === 'exam' && (
            <motion.div
              key="exam"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <FinalExam
                onExamSubmit={handleExamSubmit}
                onResetExam={() => {
                  setProgress((prev) => ({ ...prev, examScore: null, examCompleted: false }));
                }}
                candidateName={progress.candidateName}
                onUpdateCandidateName={(name) =>
                  setProgress((prev) => ({ ...prev, candidateName: name }))
                }
              />
            </motion.div>
          )}

          {/* CERTIFICATE VIEW */}
          {currentView === 'certificate' && progress.certificateId && (
            <motion.div
              key="certificate"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <CertificateView
                candidateName={progress.candidateName}
                scorePct={progress.examScore || 100}
                certificateId={progress.certificateId}
                issueDate={progress.certificateDate || 'August 2026'}
                onRetake={() => setCurrentView('exam')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modals */}
      <ActExplorerModal isOpen={isActExplorerOpen} onClose={() => setIsActExplorerOpen(false)} />
      <PenaltyCalculatorModal isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
      <BadgesModal
        isOpen={isBadgesOpen}
        unlockedBadges={progress.unlockedBadges}
        onClose={() => setIsBadgesOpen(false)}
      />
    </div>
  );
}
