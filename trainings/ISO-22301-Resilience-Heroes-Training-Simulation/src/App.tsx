import React, { useState, useEffect } from 'react';
import { ChapterId, UserProgress, Badge } from './types';
import { CHAPTERS } from './data/chaptersData';
import { HeaderNavbar } from './components/HeaderNavbar';
import { ChapterViewer } from './components/ChapterViewer';
import { IsoHandbookModal } from './components/IsoHandbookModal';
import { BiaCalculatorTool } from './components/BiaCalculatorTool';
import { CrisisSimulator } from './components/CrisisSimulator';
import { FinalExam } from './components/FinalExam';
import { CertificateView } from './components/CertificateView';
import { BadgesModal } from './components/BadgesModal';
import { AuditChecklistDashboard } from './components/AuditChecklistDashboard';
import { FlashcardsModal } from './components/FlashcardsModal';
import { CapaBuilderTool } from './components/CapaBuilderTool';
import { ProgressAnalyticsModal } from './components/ProgressAnalyticsModal';
import { soundFx } from './utils/sound';
import {
  BookOpen,
  Calculator,
  Zap,
  Award,
  ChevronRight,
  ShieldCheck,
  Flame,
  Sparkles,
  Trophy,
  CheckSquare,
  Layers,
  FileCheck,
  BarChart3
} from 'lucide-react';

const INITIAL_BADGES: Badge[] = [
  { id: 'ch_1', title: 'Context Hero', description: 'Mastered Clause 4: Context, Interested Parties & BCMS Scope.', iconName: 'ShieldAlert', unlocked: false },
  { id: 'ch_2', title: 'Boardroom Commander', description: 'Secured Clause 5 Leadership Policy & Clause 6 SMART Objectives.', iconName: 'Award', unlocked: false },
  { id: 'ch_3', title: 'Support Master', description: 'Built Clause 7 Staff Awareness, Emergency Comm Protocols & Document Control.', iconName: 'Users', unlocked: false },
  { id: 'ch_4', title: 'Crisis Strategist', description: 'Executed Clause 8 BIA, MTPD, RTO, RPO & Continuity Strategies.', iconName: 'Zap', unlocked: false },
  { id: 'ch_5', title: 'Audit Commander', description: 'Executed Clause 9 Internal Audits, Management Review & Clause 10 Corrective Action.', iconName: 'CheckCircle2', unlocked: false },
  { id: 'badge_legend', title: 'ISO 22301 Lead Implementer Legend', description: 'Passed Auditor Alice’s 25-question Lead Implementer Certification Exam!', iconName: 'Trophy', unlocked: false },
  { id: 'badge_bia', title: 'BIA Calculator Genius', description: 'Explored the interactive Business Impact Analysis & RTO lab.', iconName: 'Calculator', unlocked: false },
  { id: 'badge_crisis', title: 'Crisis Command Veteran', description: 'Defended GlobalTech Solutions in the Incident Command sandbox simulator.', iconName: 'Zap', unlocked: false }
];

export default function App() {
  const [userProgress, setUserProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem('iso22301_Sim_progress');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return {
      userName: 'Alex Mercer',
      currentChapterId: ChapterId.CHAPTER_1,
      chapterScores: {
        [ChapterId.CHAPTER_1]: 0,
        [ChapterId.CHAPTER_2]: 0,
        [ChapterId.CHAPTER_3]: 0,
        [ChapterId.CHAPTER_4]: 0,
        [ChapterId.CHAPTER_5]: 0,
        [ChapterId.CHAPTER_6]: 0,
      },
      chapterCompleted: {
        [ChapterId.CHAPTER_1]: false,
        [ChapterId.CHAPTER_2]: false,
        [ChapterId.CHAPTER_3]: false,
        [ChapterId.CHAPTER_4]: false,
        [ChapterId.CHAPTER_5]: false,
        [ChapterId.CHAPTER_6]: false,
      },
      examScore: 0,
      examPassed: false,
      badges: INITIAL_BADGES,
      totalPoints: 0,
      soundEnabled: true,
      bookmarks: ['clause-4', 'metric-rto'],
    };
  });

  const [currentChapterId, setCurrentChapterId] = useState<ChapterId>(userProgress.currentChapterId || ChapterId.CHAPTER_1);
  const [activeView, setActiveView] = useState<'chapter' | 'exam' | 'certificate'>('chapter');

  // Modals state
  const [showHandbook, setShowHandbook] = useState(false);
  const [showBadges, setShowBadges] = useState(false);
  const [showBiaTool, setShowBiaTool] = useState(false);
  const [showCrisisSim, setShowCrisisSim] = useState(false);
  const [showAuditChecklist, setShowAuditChecklist] = useState(false);
  const [showFlashcards, setShowFlashcards] = useState(false);
  const [showCapaBuilder, setShowCapaBuilder] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);

  // Save progress on change
  useEffect(() => {
    try {
      localStorage.setItem('iso22301_Sim_progress', JSON.stringify(userProgress));
    } catch {
      // ignore
    }
  }, [userProgress]);

  const toggleBookmark = (id: string) => {
    setUserProgress((prev) => {
      const exists = prev.bookmarks.includes(id);
      const nextBM = exists ? prev.bookmarks.filter((b) => b !== id) : [...prev.bookmarks, id];
      return { ...prev, bookmarks: nextBM };
    });
  };

  const handleOpenBia = () => {
    setShowBiaTool(true);
    setUserProgress((prev) => ({
      ...prev,
      badges: prev.badges.map((b) => (b.id === 'badge_bia' ? { ...b, unlocked: true } : b)),
    }));
  };

  const handleOpenCrisis = () => {
    setShowCrisisSim(true);
    setUserProgress((prev) => ({
      ...prev,
      badges: prev.badges.map((b) => (b.id === 'badge_crisis' ? { ...b, unlocked: true } : b)),
    }));
  };

  const currentChapter = CHAPTERS.find((c) => c.id === currentChapterId) || CHAPTERS[0];

  return (
    <div className="min-h-screen bg-amber-50 text-slate-900 font-sans flex flex-col selection:bg-yellow-300 selection:text-black">
      {/* Header */}
      <HeaderNavbar
        userProgress={userProgress}
        setUserProgress={setUserProgress}
        onOpenHandbook={() => setShowHandbook(true)}
        onOpenBadges={() => setShowBadges(true)}
        onOpenBiaTool={handleOpenBia}
        onOpenCrisisSim={handleOpenCrisis}
        currentChapterId={currentChapterId}
        setCurrentChapterId={(id) => {
          setCurrentChapterId(id);
          setActiveView('chapter');
        }}
        onOpenExam={() => setActiveView('exam')}
      />

      {/* Main Container */}
      <main className="flex-1 pb-24">
        {activeView === 'chapter' && (
          <ChapterViewer
            chapter={currentChapter}
            userProgress={userProgress}
            setUserProgress={setUserProgress}
            onNextChapter={(nextId) => {
              setCurrentChapterId(nextId);
              setActiveView('chapter');
            }}
            onOpenExam={() => setActiveView('exam')}
          />
        )}

        {activeView === 'exam' && (
          <FinalExam
            userProgress={userProgress}
            setUserProgress={setUserProgress}
            onViewCertificate={() => setActiveView('certificate')}
            onBackToChapters={() => setActiveView('chapter')}
          />
        )}

        {activeView === 'certificate' && (
          <CertificateView
            userProgress={userProgress}
            setUserProgress={setUserProgress}
            onBack={() => setActiveView('chapter')}
          />
        )}
      </main>

      {/* Modals */}
      {showHandbook && (
        <IsoHandbookModal
          onClose={() => setShowHandbook(false)}
          bookmarks={userProgress.bookmarks}
          onToggleBookmark={toggleBookmark}
        />
      )}

      {showBadges && (
        <BadgesModal userProgress={userProgress} onClose={() => setShowBadges(false)} />
      )}

      {showBiaTool && <BiaCalculatorTool onClose={() => setShowBiaTool(false)} />}

      {showCrisisSim && <CrisisSimulator onClose={() => setShowCrisisSim(false)} />}

      {showAuditChecklist && <AuditChecklistDashboard onClose={() => setShowAuditChecklist(false)} />}

      {showFlashcards && <FlashcardsModal onClose={() => setShowFlashcards(false)} />}

      {showCapaBuilder && <CapaBuilderTool onClose={() => setShowCapaBuilder(false)} />}

      {showAnalytics && <ProgressAnalyticsModal userProgress={userProgress} onClose={() => setShowAnalytics(false)} />}

      {/* Quick Launch Sticky Bottom Dock for Mobile & Quick Access */}
      <div className="fixed bottom-3 left-1/2 transform -translate-x-1/2 z-30 bg-yellow-400 dark:bg-slate-900 border-3 border-black rounded-2xl shadow-md p-1.5 flex items-center gap-1.5 max-w-[98vw] overflow-x-auto">
        <button
          onClick={() => {
            soundFx.pop();
            setShowHandbook(true);
          }}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-white dark:bg-slate-800 text-black dark:text-white font-bangers text-xs rounded-xl border-2 border-black shadow-md hover:bg-slate-100 transition whitespace-nowrap"
        >
          <BookOpen className="w-4 h-4 text-sky-600" /> Handbook
        </button>

        <button
          onClick={() => {
            soundFx.pop();
            setShowAuditChecklist(true);
          }}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-300 text-black font-bangers text-xs rounded-xl border-2 border-black shadow-md hover:bg-emerald-200 transition whitespace-nowrap"
        >
          <CheckSquare className="w-4 h-4 text-emerald-800" /> Audit Check
        </button>

        <button
          onClick={() => {
            soundFx.pop();
            setShowFlashcards(true);
          }}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-cyan-300 text-black font-bangers text-xs rounded-xl border-2 border-black shadow-md hover:bg-cyan-200 transition whitespace-nowrap"
        >
          <Layers className="w-4 h-4 text-cyan-800" /> Flashcards
        </button>

        <button
          onClick={() => {
            soundFx.pop();
            setShowCapaBuilder(true);
          }}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-purple-300 text-black font-bangers text-xs rounded-xl border-2 border-black shadow-md hover:bg-purple-200 transition whitespace-nowrap"
        >
          <FileCheck className="w-4 h-4 text-purple-800" /> CAPA Log
        </button>

        <button
          onClick={() => {
            soundFx.pop();
            setShowAnalytics(true);
          }}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-amber-200 text-black font-bangers text-xs rounded-xl border-2 border-black shadow-md hover:bg-amber-100 transition whitespace-nowrap"
        >
          <BarChart3 className="w-4 h-4 text-amber-800" /> Analytics
        </button>

        <button
          onClick={handleOpenBia}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-cyan-400 text-black font-bangers text-xs rounded-xl border-2 border-black shadow-md hover:bg-cyan-300 transition whitespace-nowrap"
        >
          <Calculator className="w-4 h-4 text-cyan-900" /> BIA Lab
        </button>

        <button
          onClick={handleOpenCrisis}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-red-500 text-yellow-300 font-bangers text-xs rounded-xl border-2 border-black shadow-md hover:bg-red-400 transition whitespace-nowrap"
        >
          <Zap className="w-4 h-4 fill-yellow-300 text-yellow-300" /> Crisis
        </button>

        <button
          onClick={() => {
            soundFx.pop();
            setActiveView('exam');
          }}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-500 text-white font-bangers text-xs rounded-xl border-2 border-black shadow-md hover:bg-emerald-400 transition whitespace-nowrap"
        >
          <Trophy className="w-4 h-4 text-amber-300" /> Exam 🎓
        </button>
      </div>
    </div>
  );
}
