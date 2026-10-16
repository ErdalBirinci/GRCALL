import React, { useState, useEffect } from 'react';
import { ChapterId, UserProgress } from './types';
import { COMIC_CHAPTERS } from './data/comicStoryChapters';
import { INITIAL_BADGES } from './data/badges';
import { Navbar } from './components/Navbar';
import { ChapterViewer } from './components/ChapterViewer';
import { PrinciplesExplorer } from './components/PrinciplesExplorer';
import { RroshCalculator } from './components/RroshCalculator';
import { AccessRequestSimulator } from './components/AccessRequestSimulator';
import { FinalBossAudit } from './components/FinalBossAudit';
import { CertificateModal } from './components/CertificateModal';
import { BadgesModal } from './components/BadgesModal';
import { ToolkitModal } from './components/ToolkitModal';
import { GlossaryModal } from './components/GlossaryModal';
import { PipedaMindmapModal } from './components/PipedaMindmapModal';
import { NotesDrawer } from './components/NotesDrawer';
import { ComplianceReportExporter } from './components/ComplianceReportExporter';
import { ProvincialLawsMatrix } from './components/ProvincialLawsMatrix';
import { BreachLogRegister } from './components/BreachLogRegister';
import { CustomScenarioSandbox } from './components/CustomScenarioSandbox';
import { soundEffects } from './utils/soundEffects';
import { BookOpen, Award, ShieldCheck, ArrowRight, Sparkles, CheckCircle2, FileText, Search, GitMerge, Bookmark } from 'lucide-react';

const STORAGE_KEY = 'pipeda_guardian_progress_v2';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          // Fallback
        }
      }
    }
    return {
      completedChapters: [],
      currentChapter: 'intro',
      score: 0,
      maxScore: 1200,
      timeSpentSeconds: 0,
      unlockedBadges: [],
      chapterChoices: {},
      userName: 'Privacy Officer'
    };
  });

  const [isBadgesOpen, setIsBadgesOpen] = useState(false);
  const [isToolkitOpen, setIsToolkitOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [isMindmapOpen, setIsMindmapOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isNoirMode, setIsNoirMode] = useState(false);

  // Save to localStorage whenever progress changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [progress]);

  // Track session timer
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => ({
        ...prev,
        timeSpentSeconds: prev.timeSpentSeconds + 1
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSelectChapter = (chapterId: ChapterId) => {
    setProgress(prev => ({ ...prev, currentChapter: chapterId }));
  };

  const handleCompleteChapter = (chapterId: string, badgeToUnlock: string, earnedScore: number) => {
    setProgress(prev => {
      const completed = prev.completedChapters.includes(chapterId as ChapterId)
        ? prev.completedChapters
        : [...prev.completedChapters, chapterId as ChapterId];

      const badges = prev.unlockedBadges.includes(badgeToUnlock)
        ? prev.unlockedBadges
        : [...prev.unlockedBadges, badgeToUnlock];

      return {
        ...prev,
        completedChapters: completed,
        unlockedBadges: badges,
        score: prev.score + earnedScore
      };
    });
  };

  const handleNavigateNextChapter = () => {
    const sequence: ChapterId[] = [
      'intro',
      'principles',
      'consent_collection',
      'breach_crisis',
      'cross_border',
      'access_requests',
      'final_boss'
    ];

    const currentIdx = sequence.indexOf(progress.currentChapter);
    if (currentIdx !== -1 && currentIdx < sequence.length - 1) {
      handleSelectChapter(sequence[currentIdx + 1]);
    } else {
      handleSelectChapter('final_boss');
    }
  };

  const handlePassExam = (scoreData: { correct: number; total: number; percentage: number; passed: boolean; date: string }) => {
    setProgress(prev => {
      const badges = [...prev.unlockedBadges];
      if (scoreData.passed && !badges.includes('PIPEDA Grand Guardian')) {
        badges.push('PIPEDA Grand Guardian');
      }
      if (scoreData.percentage === 100 && !badges.includes('Perfect Score')) {
        badges.push('Perfect Score');
      }

      return {
        ...prev,
        unlockedBadges: badges,
        examScore: scoreData
      };
    });

    if (scoreData.passed) {
      setIsCertificateOpen(true);
    }
  };

  const handleResetProgress = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
    setProgress({
      completedChapters: [],
      currentChapter: 'intro',
      score: 0,
      maxScore: 1200,
      timeSpentSeconds: 0,
      unlockedBadges: [],
      chapterChoices: {},
      userName: 'Privacy Officer'
    });
  };

  const activeComicChapter = COMIC_CHAPTERS.find(c => c.id === progress.currentChapter);

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-yellow-300 selection:text-black transition-colors ${
      isNoirMode ? 'bg-zinc-950 text-gray-100 grayscale-[0.2]' : 'bg-amber-50 text-black'
    }`}>
      
      {/* Sticky Top Navbar */}
      <Navbar
        progress={progress}
        currentChapterId={progress.currentChapter}
        onSelectChapter={handleSelectChapter}
        onOpenBadges={() => setIsBadgesOpen(true)}
        onOpenToolkit={() => setIsToolkitOpen(true)}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenMindmap={() => setIsMindmapOpen(true)}
        onOpenNotes={() => setIsNotesOpen(true)}
        onToggleNoirMode={() => setIsNoirMode(!isNoirMode)}
        isNoirMode={isNoirMode}
        onResetProgress={handleResetProgress}
      />

      {/* Main App Container */}
      <main className="flex-1 pb-16">
        
        {/* Render Active View Based on Selected Chapter */}
        {activeComicChapter ? (
          <ChapterViewer
            chapter={activeComicChapter}
            progress={progress}
            onCompleteChapter={handleCompleteChapter}
            onNavigateNextChapter={handleNavigateNextChapter}
          />
        ) : progress.currentChapter === 'principles' ? (
          <PrinciplesExplorer />
        ) : progress.currentChapter === 'final_boss' ? (
          <FinalBossAudit
            userName={progress.userName}
            onPassExam={handlePassExam}
            onOpenCertificate={() => setIsCertificateOpen(true)}
          />
        ) : progress.currentChapter === 'toolkit' ? (
          <div className="max-w-5xl mx-auto px-4 py-6 space-y-8">
            <RroshCalculator />
            <AccessRequestSimulator />
            <BreachLogRegister />
            <CustomScenarioSandbox />
            <ProvincialLawsMatrix />
            <ComplianceReportExporter progress={progress} />
          </div>
        ) : null}

        {/* Global Quick Action Bar & Scenario Navigation */}
        <div className="max-w-5xl mx-auto px-4 mt-8">
          <div className="bg-white border-4 border-black p-5 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="font-extrabold text-sm text-black">
                PIPEDA Training Simulation Directory
              </h4>
              <p className="text-xs font-bold text-gray-600">
                Jump directly to any episode, tool, or practice lab in the curriculum.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <button
                onClick={() => handleSelectChapter('principles')}
                className="bg-cyan-200 hover:bg-cyan-300 text-black border-2 border-black px-3 py-1.5 rounded-lg font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                10 Principles Deck
              </button>
              <button
                onClick={() => handleSelectChapter('toolkit')}
                className="bg-emerald-200 hover:bg-emerald-300 text-black border-2 border-black px-3 py-1.5 rounded-lg font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                RROSH, Breach Logs & Redaction Labs
              </button>
              <button
                onClick={() => handleSelectChapter('final_boss')}
                className="bg-yellow-300 hover:bg-yellow-400 text-black border-2 border-black px-3 py-1.5 rounded-lg font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                OPC Final Audit Exam
              </button>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-black text-white border-t-4 border-yellow-300 py-6 px-4 text-center text-xs font-mono">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div>
            <p className="font-bold">
              PIPEDA Guardian: Graphic Novel Training Simulator
            </p>
            <p className="text-gray-400 text-[11px] mt-0.5">
              Canada Personal Information Protection and Electronic Documents Act (Schedule 1 & Section 10.1)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="bg-yellow-300 text-black px-2 py-0.5 rounded font-black text-[10px]">
              100% Client-Side Executable
            </span>
            <span className="bg-pink-500 text-white px-2 py-0.5 rounded font-black text-[10px]">
              Zero External AI APIs
            </span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      {isBadgesOpen && (
        <BadgesModal
          unlockedBadgeIds={progress.unlockedBadges}
          onClose={() => setIsBadgesOpen(false)}
        />
      )}

      {isToolkitOpen && (
        <ToolkitModal
          onClose={() => setIsToolkitOpen(false)}
        />
      )}

      {isCertificateOpen && (
        <CertificateModal
          userName={progress.userName}
          onUpdateUserName={(newName) => setProgress(prev => ({ ...prev, userName: newName }))}
          onClose={() => setIsCertificateOpen(false)}
          examScore={progress.examScore}
        />
      )}

      {isGlossaryOpen && (
        <GlossaryModal
          onClose={() => setIsGlossaryOpen(false)}
        />
      )}

      {isMindmapOpen && (
        <PipedaMindmapModal
          onClose={() => setIsMindmapOpen(false)}
        />
      )}

      {isNotesOpen && (
        <NotesDrawer
          onClose={() => setIsNotesOpen(false)}
        />
      )}

    </div>
  );
}
