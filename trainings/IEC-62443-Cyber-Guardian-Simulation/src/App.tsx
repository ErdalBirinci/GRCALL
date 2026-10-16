import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { StoryPanel } from './components/StoryPanel';
import { ZoneConduitArchitect } from './components/ZoneConduitArchitect';
import { RiskSLCalculator } from './components/RiskSLCalculator';
import { FoundationalReqAuditor } from './components/FoundationalReqAuditor';
import { IncidentSimulator } from './components/IncidentSimulator';
import { ExamView } from './components/ExamView';
import { CertificateView } from './components/CertificateView';
import { HandbookModal } from './components/HandbookModal';
import { AchievementsModal } from './components/AchievementsModal';
import { QuickGlossaryModal } from './components/QuickGlossaryModal';
import { KnowledgeCheckModal, KNOWLEDGE_CHECKS, SPONTANEOUS_KNOWLEDGE_CHECKS, KnowledgeCheckQuestion } from './components/KnowledgeCheckModal';
import { DailyMissionBriefing } from './components/DailyMissionBriefing';
import { VisualProgressMap } from './components/VisualProgressMap';
import { CHAPTERS } from './data/storyChapters';
import { ACHIEVEMENTS, SUBDOMAIN_MASTERIES } from './data/iecCoreData';
import { ChapterId, StoryChoice, UserProgress } from './types';
import { soundFx } from './utils/soundEffects';
import { Shield, ArrowRight, ArrowLeft, Award, Sparkles, BookOpen, Clock, CheckCircle2 } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'iec62443_guardian_progress_v2';

export default function App() {
  const [currentChapterId, setCurrentChapterId] = useState<ChapterId>('ch1-breach');
  const [currentPanelIndex, setCurrentPanelIndex] = useState(0);
  const [panelDirection, setPanelDirection] = useState<number>(1);
  const [timeSpentSeconds, setTimeSpentSeconds] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [completedChapters, setCompletedChapters] = useState<ChapterId[]>([]);
  const [userName, setUserName] = useState('OT Security Specialist');
  const [examScorePercent, setExamScorePercent] = useState<number | null>(null);

  // Modals
  const [isHandbookOpen, setIsHandbookOpen] = useState(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [glossaryTerm, setGlossaryTerm] = useState<string | null>(null);
  const [isBriefingOpen, setIsBriefingOpen] = useState(true);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [showEmbeddedMap, setShowEmbeddedMap] = useState(true);

  // Knowledge Check State
  const [completedKnowledgeChecks, setCompletedKnowledgeChecks] = useState<string[]>([]);
  const [correctKnowledgeCheckIds, setCorrectKnowledgeCheckIds] = useState<string[]>([]);
  const [activeKnowledgeCheck, setActiveKnowledgeCheck] = useState<KnowledgeCheckQuestion | null>(null);
  const [isKnowledgeCheckOpen, setIsKnowledgeCheckOpen] = useState(false);
  const [knowledgeStreak, setKnowledgeStreak] = useState(0);

  const handleOpenGlossary = (term?: string) => {
    setGlossaryTerm(term || null);
    setIsGlossaryOpen(true);
  };

  // Load progress from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed: UserProgress = JSON.parse(saved);
        if (parsed.currentChapterId) setCurrentChapterId(parsed.currentChapterId);
        if (parsed.totalScore) setTotalScore(parsed.totalScore);
        if (parsed.timeSpentSeconds) setTimeSpentSeconds(parsed.timeSpentSeconds);
        if (parsed.unlockedAchievements) setUnlockedAchievements(parsed.unlockedAchievements);
        if (parsed.correctKnowledgeCheckIds) setCorrectKnowledgeCheckIds(parsed.correctKnowledgeCheckIds);
        if (parsed.completedChapters) setCompletedChapters(parsed.completedChapters);
        if (parsed.userName) setUserName(parsed.userName);
      }
    } catch {
      // fallback
    }
  }, []);

  // Save progress & Timer tick
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpentSeconds(prev => {
        const next = prev + 1;
        // Auto-save every 5 seconds
        if (next % 5 === 0) {
          const progress: UserProgress = {
            currentChapterId,
            completedChapters,
            scores: {},
            totalScore,
            timeSpentSeconds: next,
            unlockedAchievements,
            correctKnowledgeCheckIds,
            examAnswers: {},
            examCompleted: !!examScorePercent,
            userName,
            createdAt: new Date().toISOString()
          };
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentChapterId, completedChapters, totalScore, unlockedAchievements, userName, examScorePercent]);

  // Unlock Achievement Helper
  const triggerUnlockAchievement = (achId: string) => {
    if (!unlockedAchievements.includes(achId)) {
      setUnlockedAchievements(prev => [...prev, achId]);
      soundFx.playBadgeUnlock();
    }
  };

  const currentChapter = CHAPTERS.find(c => c.id === currentChapterId) || CHAPTERS[0];
  const totalPanels = currentChapter.panels.length;
  const activePanel = currentChapter.panels[currentPanelIndex];

  const handleChoiceSelected = (choice: StoryChoice) => {
    if (choice.isCorrect) {
      setTotalScore(prev => prev + choice.points);
      // Chapter specific unlocks
      if (currentChapterId === 'ch1-breach') triggerUnlockAchievement('ach_purdue_pioneer');
      if (currentChapterId === 'ch3-foundational-reqs') triggerUnlockAchievement('ach_fr_champion');
      if (currentChapterId === 'ch5-vendor-patch') triggerUnlockAchievement('ach_patch_guardian');
      if (currentChapterId === 'ch6-component-security') triggerUnlockAchievement('ach_sdlc_hero');
    }
  };

  const handleNextPanel = () => {
    soundFx.playClick();
    setPanelDirection(1);

    // Check 50% Knowledge Check
    const midPointIndex = Math.floor(totalPanels / 2);
    const check50Id = `${currentChapterId}-50`;
    let milestoneTriggered = false;

    if (
      currentPanelIndex + 1 === midPointIndex &&
      !completedKnowledgeChecks.includes(check50Id) &&
      KNOWLEDGE_CHECKS[check50Id]
    ) {
      setActiveKnowledgeCheck(KNOWLEDGE_CHECKS[check50Id]);
      setIsKnowledgeCheckOpen(true);
      milestoneTriggered = true;
    }

    // Check 100% Knowledge Check before advancing chapter
    const check100Id = `${currentChapterId}-100`;
    if (
      currentPanelIndex === totalPanels - 1 &&
      !completedKnowledgeChecks.includes(check100Id) &&
      KNOWLEDGE_CHECKS[check100Id]
    ) {
      setActiveKnowledgeCheck(KNOWLEDGE_CHECKS[check100Id]);
      setIsKnowledgeCheckOpen(true);
      return;
    }

    // Spontaneous Knowledge Check trigger between fixed milestones
    if (!milestoneTriggered && currentPanelIndex > 0 && currentPanelIndex < totalPanels - 1) {
      const spontList = SPONTANEOUS_KNOWLEDGE_CHECKS[currentChapterId];
      if (spontList && spontList.length > 0) {
        const uncompletedSpont = spontList.find(sq => !completedKnowledgeChecks.includes(sq.id));
        if (uncompletedSpont) {
          const currentProgressPercent = Math.round(((currentPanelIndex + 1) / totalPanels) * 100);
          // Trigger if progress matches target or ~35% chance on intermediate panels
          if (
            Math.abs(currentProgressPercent - uncompletedSpont.milestonePercent) <= 15 ||
            Math.random() < 0.35
          ) {
            setActiveKnowledgeCheck(uncompletedSpont);
            setIsKnowledgeCheckOpen(true);
          }
        }
      }
    }

    if (currentPanelIndex < totalPanels - 1) {
      setCurrentPanelIndex(prev => prev + 1);
    } else {
      // Chapter completed
      if (!completedChapters.includes(currentChapterId)) {
        setCompletedChapters(prev => [...prev, currentChapterId]);
      }

      // Auto advance chapter
      const chapterOrder: ChapterId[] = [
        'ch1-breach', 'ch2-zones-conduits', 'ch3-foundational-reqs',
        'ch4-risk-sl', 'ch5-vendor-patch', 'ch6-component-security',
        'ch7-incident-command', 'ch8-final-exam'
      ];
      const idx = chapterOrder.indexOf(currentChapterId);
      if (idx < chapterOrder.length - 1) {
        setCurrentChapterId(chapterOrder[idx + 1]);
        setCurrentPanelIndex(0);
      }
    }
  };

  const handleKnowledgeCheckCompleted = (isCorrect: boolean) => {
    if (activeKnowledgeCheck) {
      setCompletedKnowledgeChecks(prev => [...prev, activeKnowledgeCheck.id]);
      if (isCorrect) {
        setKnowledgeStreak(prev => {
          const nextStreak = prev + 1;
          const streakBonus = nextStreak > 1 ? 50 * nextStreak : 0;
          setTotalScore(s => s + 100 + streakBonus);
          return nextStreak;
        });

        // Track correct question and evaluate Sub-Domain Mastery Badges
        setCorrectKnowledgeCheckIds(prev => {
          const updated = Array.from(new Set([...prev, activeKnowledgeCheck.id]));

          // Evaluate Sub-Domain Masteries
          SUBDOMAIN_MASTERIES.forEach(sub => {
            const isMastered = sub.questionIds.every(qId => updated.includes(qId));
            if (isMastered && !unlockedAchievements.includes(sub.achievementId)) {
              triggerUnlockAchievement(sub.achievementId);
              setTotalScore(s => s + 250); // Mastery Badge Bonus
            }
          });

          return updated;
        });
      } else {
        setKnowledgeStreak(0);
      }
      // If 100% check completed, auto-advance chapter
      if (activeKnowledgeCheck.milestonePercent === 100 && currentPanelIndex === totalPanels - 1) {
        if (!completedChapters.includes(currentChapterId)) {
          setCompletedChapters(prev => [...prev, currentChapterId]);
        }
        const chapterOrder: ChapterId[] = [
          'ch1-breach', 'ch2-zones-conduits', 'ch3-foundational-reqs',
          'ch4-risk-sl', 'ch5-vendor-patch', 'ch6-component-security',
          'ch7-incident-command', 'ch8-final-exam'
        ];
        const idx = chapterOrder.indexOf(currentChapterId);
        if (idx < chapterOrder.length - 1) {
          setCurrentChapterId(chapterOrder[idx + 1]);
          setCurrentPanelIndex(0);
        }
      }
    }
  };

  const handlePrevPanel = () => {
    soundFx.playClick();
    setPanelDirection(-1);
    if (currentPanelIndex > 0) {
      setCurrentPanelIndex(prev => prev - 1);
    }
  };

  const handleSelectChapter = (chId: ChapterId) => {
    setPanelDirection(1);
    setCurrentChapterId(chId);
    setCurrentPanelIndex(0);
  };

  const handleToolComplete = (badgeId: string) => {
    triggerUnlockAchievement(badgeId);
    setTotalScore(prev => prev + 150);
    handleNextPanel();
  };

  const handleExamCompleted = (scorePercent: number, correctCount: number) => {
    setExamScorePercent(scorePercent);
    setTotalScore(prev => prev + correctCount * 50);

    if (scorePercent >= 80) {
      triggerUnlockAchievement('ach_certified_guardian');
    }
  };

  const handleResetApp = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setCurrentChapterId('ch1-breach');
    setCurrentPanelIndex(0);
    setTotalScore(0);
    setKnowledgeStreak(0);
    setUnlockedAchievements([]);
    setCompletedChapters([]);
    setExamScorePercent(null);
  };

  return (
    <div className="min-h-screen bg-yellow-100 text-slate-900 font-sans flex flex-col selection:bg-yellow-400 selection:text-black">
      {/* Top Navbar */}
      <Navbar
        currentChapterId={currentChapterId}
        timeSpentSeconds={timeSpentSeconds}
        totalScore={totalScore}
        unlockedAchievementsCount={unlockedAchievements.length}
        knowledgeStreak={knowledgeStreak}
        onOpenHandbook={() => setIsHandbookOpen(true)}
        onOpenGlossary={() => handleOpenGlossary()}
        onOpenAchievements={() => setIsAchievementsOpen(true)}
        onOpenBriefing={() => setIsBriefingOpen(true)}
        onOpenMap={() => setIsMapOpen(true)}
        onSelectChapter={handleSelectChapter}
      />

      {/* Main Chapter Content Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 md:p-6">
        {/* Toggleable Visual Progress Map Section */}
        {showEmbeddedMap && (
          <VisualProgressMap
            currentChapterId={currentChapterId}
            completedChapters={completedChapters}
            onSelectChapter={handleSelectChapter}
            isEmbedded={true}
          />
        )}

        {/* Chapter Title Cover Card */}
        <div className="bg-yellow-400 border-4 border-black rounded-2xl p-5 md:p-6 mb-6 shadow-[8px_8px_0px_#000]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="bg-black text-yellow-400 font-black text-xs px-2.5 py-1 rounded">
                {currentChapter.title}
              </span>
              <span className="bg-white text-black font-black text-xs px-2.5 py-1 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
                EST. {currentChapter.estimatedTimeMinutes} MIN
              </span>
            </div>

            <div className="flex items-center gap-1 font-mono text-xs font-black bg-purple-300 text-purple-950 border-2 border-black px-2.5 py-1 rounded">
              <span>STANDARDS:</span>
              {currentChapter.partReference.map(p => (
                <span key={p} className="bg-black text-yellow-300 px-1 py-0.5 rounded">IEC {p}</span>
              ))}
            </div>
          </div>

          <h2 className="font-black text-2xl md:text-3xl text-black uppercase italic mb-2">
            {currentChapter.subtitle}
          </h2>
          <p className="font-serif text-sm md:text-base text-slate-900 italic font-medium">
            "{currentChapter.coverSummary}"
          </p>
        </div>

        {/* Render Active Panel / Interactive Tool / Exam / Certificate */}
        {currentChapterId === 'ch8-final-exam' && examScorePercent !== null ? (
          <CertificateView
            userName={userName}
            onUpdateUserName={setUserName}
            examScorePercent={examScorePercent}
            totalScore={totalScore}
            timeSpentSeconds={timeSpentSeconds}
            onResetApp={handleResetApp}
          />
        ) : currentChapter.interactiveTool === 'exam' ? (
          <ExamView onExamCompleted={handleExamCompleted} />
        ) : (
          <>
            {/* Story Panel wrapped in AnimatePresence for smooth slide transitions */}
            <AnimatePresence mode="wait" custom={panelDirection}>
              {activePanel && (
                <StoryPanel
                  key={activePanel.id}
                  panel={activePanel}
                  panelIndex={currentPanelIndex}
                  totalPanels={totalPanels}
                  onChoiceSelected={handleChoiceSelected}
                  onOpenGlossary={handleOpenGlossary}
                  direction={panelDirection}
                />
              )}
            </AnimatePresence>

            {/* Embed Interactive Tools on last panel of respective chapters */}
            {currentPanelIndex === totalPanels - 1 && currentChapter.interactiveTool === 'zone-builder' && (
              <ZoneConduitArchitect onComplete={() => handleToolComplete('ach_zone_architect')} />
            )}

            {currentPanelIndex === totalPanels - 1 && currentChapter.interactiveTool === 'fr-auditor' && (
              <FoundationalReqAuditor onComplete={() => handleToolComplete('ach_fr_champion')} />
            )}

            {currentPanelIndex === totalPanels - 1 && currentChapter.interactiveTool === 'sl-calculator' && (
              <RiskSLCalculator onComplete={() => handleToolComplete('ach_risk_master')} />
            )}

            {currentPanelIndex === totalPanels - 1 && currentChapter.interactiveTool === 'incident-command' && (
              <IncidentSimulator onComplete={() => handleToolComplete('ach_incident_commander')} />
            )}

            {/* Navigation Controls */}
            {!currentChapter.interactiveTool || currentPanelIndex < totalPanels - 1 ? (
              <div className="flex items-center justify-between mt-6 bg-white border-4 border-black p-4 rounded-xl shadow-[6px_6px_0px_#000]">
                <button
                  onClick={handlePrevPanel}
                  disabled={currentPanelIndex === 0}
                  className="flex items-center gap-2 bg-yellow-200 hover:bg-yellow-300 text-black border-2 border-black font-black text-xs md:text-sm px-4 py-2.5 rounded-lg shadow-[2px_2px_0px_#000] disabled:opacity-40 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>PREVIOUS PANEL</span>
                </button>

                <div className="text-center font-black text-xs uppercase text-slate-800 hidden sm:block">
                  PANEL {currentPanelIndex + 1} OF {totalPanels}
                </div>

                <button
                  onClick={handleNextPanel}
                  className="flex items-center gap-2 bg-black hover:bg-slate-800 text-yellow-400 border-2 border-black font-black text-xs md:text-sm px-5 py-2.5 rounded-lg shadow-[3px_3px_0px_#000] active:translate-x-1 active:translate-y-1 transition-all"
                >
                  <span>{currentPanelIndex < totalPanels - 1 ? 'NEXT PANEL' : 'NEXT CHAPTER ➔'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : null}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-yellow-400 border-t-4 border-black py-4 px-4 text-center mt-auto shadow-[0_-4px_0_#000]">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-black uppercase text-black">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            <span>IEC 62443 CYBER GUARDIAN - GRAPHIC NOVEL EDITION</span>
          </div>
          <div>STANDALONE OFFLINE SIMULATION - NO AI API DEPENDENCY</div>
        </div>
      </footer>

      {/* Modals */}
      <DailyMissionBriefing
        isOpen={isBriefingOpen}
        onClose={() => setIsBriefingOpen(false)}
        onClaimBonusPoints={(points) => setTotalScore(prev => prev + points)}
      />
      <HandbookModal isOpen={isHandbookOpen} onClose={() => setIsHandbookOpen(false)} />
      <QuickGlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
        initialTerm={glossaryTerm}
      />
      <AchievementsModal
        isOpen={isAchievementsOpen}
        onClose={() => setIsAchievementsOpen(false)}
        unlockedIds={unlockedAchievements}
        completedChapters={completedChapters}
        totalScore={totalScore}
        correctKnowledgeCheckIds={correctKnowledgeCheckIds}
      />
      <VisualProgressMap
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        currentChapterId={currentChapterId}
        completedChapters={completedChapters}
        onSelectChapter={handleSelectChapter}
      />
      {activeKnowledgeCheck && (
        <KnowledgeCheckModal
          isOpen={isKnowledgeCheckOpen}
          question={activeKnowledgeCheck}
          onCompleted={handleKnowledgeCheckCompleted}
          onClose={() => setIsKnowledgeCheckOpen(false)}
        />
      )}
    </div>
  );
}
