import React, { useState, useEffect } from 'react';
import { CHAPTERS } from './data/chaptersData';
import { INITIAL_BADGES } from './data/badgesData';
import { ScenarioChoice } from './types';
import { ComicHeader } from './components/ComicHeader';
import { ComicPanel } from './components/ComicPanel';
import { ExamView } from './components/ExamView';
import { CertificateModal } from './components/CertificateModal';
import { GlossaryModal } from './components/GlossaryModal';
import { BadgesModal } from './components/BadgesModal';
import { CharacterBioModal } from './components/CharacterBioModal';
import { DailyMissionModal } from './components/DailyMissionModal';
import { ScenarioArchiveModal } from './components/ScenarioArchiveModal';
import { PopQuizModal } from './components/PopQuizModal';
import { PrivacyHistoryTimelineModal } from './components/PrivacyHistoryTimelineModal';
import { AuditChecklistSidebar } from './components/AuditChecklistSidebar';
import { PrivacyCommunityWallModal } from './components/PrivacyCommunityWallModal';
import { PolicySandboxModal } from './components/PolicySandboxModal';
import { SkillTreeModal } from './components/SkillTreeModal';
import { QuickQuote } from './components/QuickQuote';
import { PrivacyTipTicker } from './components/PrivacyTipTicker';
import { DAILY_MISSIONS } from './data/dailyMissionsData';
import { soundManager } from './utils/audioUtils';
import { Award, Sparkles, BookOpen, ShieldCheck, CheckSquare } from 'lucide-react';

export default function App() {
  // Persistence state
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem('iso29151_user_name') || 'Champion Alex';
  });

  const [currentChapterIndex, setCurrentChapterIndex] = useState<number>(() => {
    const saved = localStorage.getItem('iso29151_chapter_idx');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [currentStepIndex, setCurrentStepIndex] = useState<number>(() => {
    const saved = localStorage.getItem('iso29151_step_idx');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [score, setScore] = useState<number>(() => {
    const saved = localStorage.getItem('iso29151_score');
    return saved ? parseInt(saved, 10) : 100;
  });

  const [unlockedBadgeIds, setUnlockedBadgeIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('iso29151_badges');
    return saved ? JSON.parse(saved) : ['badge_pii_detective']; // default initial badge
  });

  const [timeSpentSeconds, setTimeSpentSeconds] = useState<number>(() => {
    const saved = localStorage.getItem('iso29151_time');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    return localStorage.getItem('iso29151_sound') !== 'false';
  });

  const [streakCount, setStreakCount] = useState<number>(() => {
    try {
      const savedData = localStorage.getItem('iso29151_streak_data');
      const today = new Date().toISOString().split('T')[0];

      if (!savedData) {
        localStorage.setItem('iso29151_streak_data', JSON.stringify({ count: 1, lastDate: today }));
        return 1;
      }

      const { count, lastDate } = JSON.parse(savedData);
      if (lastDate === today) {
        return count;
      }

      const last = new Date(lastDate);
      const now = new Date(today);
      const diffTime = Math.abs(now.getTime() - last.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        const newCount = count + 1;
        localStorage.setItem('iso29151_streak_data', JSON.stringify({ count: newCount, lastDate: today }));
        return newCount;
      } else {
        localStorage.setItem('iso29151_streak_data', JSON.stringify({ count: 1, lastDate: today }));
        return 1;
      }
    } catch (e) {
      return 1;
    }
  });

  const [halftoneEnabled, setHalftoneEnabled] = useState<boolean>(true);

  // Modals state
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState(false);
  const [isCharacterBiosOpen, setIsCharacterBiosOpen] = useState(false);
  const [isDailyMissionsOpen, setIsDailyMissionsOpen] = useState(false);
  const [isScenarioArchiveOpen, setIsScenarioArchiveOpen] = useState(false);
  const [isPopQuizOpen, setIsPopQuizOpen] = useState(false);
  const [isPrivacyTimelineOpen, setIsPrivacyTimelineOpen] = useState(false);
  const [isAuditChecklistOpen, setIsAuditChecklistOpen] = useState(false);
  const [isCommunityWallOpen, setIsCommunityWallOpen] = useState(false);
  const [isPolicySandboxOpen, setIsPolicySandboxOpen] = useState(false);
  const [isSkillTreeOpen, setIsSkillTreeOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);

  // Daily Missions state
  const [completedMissionIds, setCompletedMissionIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('iso29151_completed_missions');
    return saved ? JSON.parse(saved) : [];
  });

  const [reflectionNotes, setReflectionNotes] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('iso29151_reflection_notes');
    return saved ? JSON.parse(saved) : {};
  });

  // Exam state
  const [examAnswers, setExamAnswers] = useState<Record<number, string>>(() => {
    const saved = localStorage.getItem('iso29151_exam_answers');
    return saved ? JSON.parse(saved) : {};
  });

  const [examSubmitted, setExamSubmitted] = useState<boolean>(() => {
    return localStorage.getItem('iso29151_exam_submitted') === 'true';
  });

  const [examScore, setExamScore] = useState<number>(() => {
    const saved = localStorage.getItem('iso29151_exam_score');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [examPassed, setExamPassed] = useState<boolean>(() => {
    return localStorage.getItem('iso29151_exam_passed') === 'true';
  });

  const [completedAt, setCompletedAt] = useState<string>(() => {
    return localStorage.getItem('iso29151_completed_at') || new Date().toLocaleDateString();
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('iso29151_user_name', userName);
    localStorage.setItem('iso29151_chapter_idx', currentChapterIndex.toString());
    localStorage.setItem('iso29151_step_idx', currentStepIndex.toString());
    localStorage.setItem('iso29151_score', score.toString());
    localStorage.setItem('iso29151_badges', JSON.stringify(unlockedBadgeIds));
    localStorage.setItem('iso29151_time', timeSpentSeconds.toString());
    localStorage.setItem('iso29151_sound', soundEnabled.toString());
    localStorage.setItem('iso29151_exam_answers', JSON.stringify(examAnswers));
    localStorage.setItem('iso29151_exam_submitted', examSubmitted.toString());
    localStorage.setItem('iso29151_exam_score', examScore.toString());
    localStorage.setItem('iso29151_exam_passed', examPassed.toString());
    localStorage.setItem('iso29151_completed_at', completedAt);
    localStorage.setItem('iso29151_completed_missions', JSON.stringify(completedMissionIds));
    localStorage.setItem('iso29151_reflection_notes', JSON.stringify(reflectionNotes));
  }, [
    userName,
    currentChapterIndex,
    currentStepIndex,
    score,
    unlockedBadgeIds,
    timeSpentSeconds,
    soundEnabled,
    examAnswers,
    examSubmitted,
    examScore,
    examPassed,
    completedAt,
    completedMissionIds,
    reflectionNotes,
  ]);

  // Sound manager sync
  useEffect(() => {
    soundManager.setEnabled(soundEnabled);
  }, [soundEnabled]);

  // Timer interval
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpentSeconds((prev) => {
        const nextTime = prev + 1;
        // Trigger Pop Quiz automatically every 240 seconds (4 minutes) during long comic sessions
        if (nextTime > 0 && nextTime % 240 === 0 && currentChapterIndex < 7) {
          setIsPopQuizOpen(true);
        }
        return nextTime;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentChapterIndex]);

  // Unlock badges checking function
  const unlockBadge = (badgeId: string) => {
    if (!unlockedBadgeIds.includes(badgeId)) {
      setUnlockedBadgeIds((prev) => [...prev, badgeId]);
      soundManager.playFanfare();
    }
  };

  // Choice selected handler
  const handleChoiceSelected = (choice: ScenarioChoice) => {
    setScore((prev) => Math.max(0, prev + choice.scoreImpact));

    // Unlock chapter specific badges
    if (currentChapterIndex === 0 && choice.isCorrect) unlockBadge('badge_pii_detective');
    if (currentChapterIndex === 1 && choice.isCorrect) unlockBadge('badge_consent_guardian');
    if (currentChapterIndex === 2 && choice.isCorrect) unlockBadge('badge_purge_master');
    if (currentChapterIndex === 3 && choice.isCorrect) unlockBadge('badge_fortress_defender');
    if (currentChapterIndex === 4 && choice.isCorrect) unlockBadge('badge_breach_slayer');
    if (currentChapterIndex === 5 && choice.isCorrect) unlockBadge('badge_pia_architect');
    if (currentChapterIndex === 6 && choice.isCorrect) unlockBadge('badge_iso_audit_hero');
  };

  // Minigame completed handler
  const handleMinigameCompleted = (gameScore: number) => {
    setScore((prev) => prev + gameScore);
  };

  // Daily Mission handlers
  const handleToggleMission = (missionId: string, completed: boolean, pointsReward: number) => {
    if (completed) {
      if (!completedMissionIds.includes(missionId)) {
        setCompletedMissionIds((prev) => [...prev, missionId]);
        setScore((prev) => prev + pointsReward);
      }
    } else {
      if (completedMissionIds.includes(missionId)) {
        setCompletedMissionIds((prev) => prev.filter((id) => id !== missionId));
        setScore((prev) => Math.max(0, prev - pointsReward));
      }
    }
  };

  const handleSaveReflection = (missionId: string, note: string) => {
    setReflectionNotes((prev) => ({ ...prev, [missionId]: note }));
  };

  // Step navigation
  const currentChapter = CHAPTERS[currentChapterIndex];

  const handleNextStep = () => {
    if (currentChapterIndex < CHAPTERS.length) {
      if (currentStepIndex < currentChapter.steps.length - 1) {
        setCurrentStepIndex((prev) => prev + 1);
      } else {
        // Complete Chapter
        soundManager.playFanfare();
        if (currentChapterIndex < CHAPTERS.length - 1) {
          setCurrentChapterIndex((prev) => prev + 1);
          setCurrentStepIndex(0);
        } else {
          // Switch to exam
          setCurrentChapterIndex(7);
        }
      }
    }
  };

  const handlePreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    } else if (currentChapterIndex > 0) {
      setCurrentChapterIndex((prev) => prev - 1);
      const prevCh = CHAPTERS[currentChapterIndex - 1];
      setCurrentStepIndex(prevCh.steps.length - 1);
    }
  };

  // Exam handlers
  const handleSaveExamAnswer = (qId: number, optionId: string) => {
    setExamAnswers((prev) => ({ ...prev, [qId]: optionId }));
  };

  const handleSubmitExam = (calcScore: number, passed: boolean) => {
    setExamScore(calcScore);
    setExamPassed(passed);
    setExamSubmitted(true);
    setCompletedAt(new Date().toLocaleDateString());

    if (passed) {
      unlockBadge('badge_certified_champion'); // Unlocks Lead PII Champion Badge
    }
  };

  const handleRetakeExam = () => {
    setExamAnswers({});
    setExamSubmitted(false);
    setExamScore(0);
    setExamPassed(false);
  };

  const isExamMode = currentChapterIndex >= CHAPTERS.length;

  return (
    <div className={`min-h-screen bg-yellow-100/60 text-black font-sans pb-16 transition-colors duration-300 ${
      halftoneEnabled ? 'bg-[radial-gradient(#000000_1.2px,transparent_1.2px)] [background-size:20px_20px]' : ''
    }`}>
      {/* Sticky Comic Header */}
      <ComicHeader
        userName={userName}
        onUpdateUserName={setUserName}
        currentChapter={currentChapterIndex + 1}
        totalChapters={CHAPTERS.length}
        currentStepIndex={currentStepIndex}
        totalSteps={currentChapter?.steps.length || 1}
        stepTitles={currentChapter?.steps.map((s) => s.title) || []}
        onSelectStep={(stepIdx) => setCurrentStepIndex(stepIdx)}
        isExamMode={isExamMode}
        examAnsweredCount={Object.keys(examAnswers).length}
        totalExamQuestions={25}
        score={score}
        unlockedBadgesCount={unlockedBadgeIds.length}
        totalBadgesCount={INITIAL_BADGES.length}
        completedMissionsCount={completedMissionIds.length}
        totalMissionsCount={DAILY_MISSIONS.length}
        streakCount={streakCount}
        timeSpentSeconds={timeSpentSeconds}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        halftoneEnabled={halftoneEnabled}
        onToggleHalftone={() => setHalftoneEnabled((prev) => !prev)}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenBadges={() => setIsBadgesOpen(true)}
        onOpenCharacterBios={() => setIsCharacterBiosOpen(true)}
        onOpenDailyMissions={() => setIsDailyMissionsOpen(true)}
        onOpenScenarioArchive={() => setIsScenarioArchiveOpen(true)}
        onOpenPopQuiz={() => setIsPopQuizOpen(true)}
        onOpenPrivacyTimeline={() => setIsPrivacyTimelineOpen(true)}
        onOpenAuditChecklist={() => setIsAuditChecklistOpen(true)}
        onOpenCommunityWall={() => setIsCommunityWallOpen(true)}
        onOpenPolicySandbox={() => setIsPolicySandboxOpen(true)}
        onOpenSkillTree={() => setIsSkillTreeOpen(true)}
        onSelectChapter={(chNum) => {
          setCurrentChapterIndex(chNum - 1);
          setCurrentStepIndex(0);
        }}
        onStartExam={() => setCurrentChapterIndex(7)}
      />

      {/* Main Comic Stage Area */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {/* Quick Privacy Catchphrase Widget */}
        <QuickQuote />

        {!isExamMode ? (
          <ComicPanel
            chapter={currentChapter}
            currentStepIndex={currentStepIndex}
            onNextStep={handleNextStep}
            onPreviousStep={handlePreviousStep}
            onChoiceSelected={handleChoiceSelected}
            onMinigameCompleted={handleMinigameCompleted}
            onRewardXp={(xp) => setScore((prev) => prev + xp)}
          />
        ) : (
          <ExamView
            userName={userName}
            examAnswers={examAnswers}
            examSubmitted={examSubmitted}
            examScore={examScore}
            examPassed={examPassed}
            onSaveAnswer={handleSaveExamAnswer}
            onSubmitExam={handleSubmitExam}
            onRetakeExam={handleRetakeExam}
            onViewCertificate={() => setIsCertificateOpen(true)}
          />
        )}
      </main>

      {/* Modals */}
      {isGlossaryOpen && <GlossaryModal onClose={() => setIsGlossaryOpen(false)} />}
      {isBadgesOpen && (
        <BadgesModal unlockedBadgeIds={unlockedBadgeIds} onClose={() => setIsBadgesOpen(false)} />
      )}
      {isCharacterBiosOpen && (
        <CharacterBioModal
          currentChapter={currentChapterIndex + 1}
          onClose={() => setIsCharacterBiosOpen(false)}
        />
      )}
      {isDailyMissionsOpen && (
        <DailyMissionModal
          completedMissionIds={completedMissionIds}
          reflectionNotes={reflectionNotes}
          onToggleMission={handleToggleMission}
          onSaveReflection={handleSaveReflection}
          onClose={() => setIsDailyMissionsOpen(false)}
        />
      )}
      {isScenarioArchiveOpen && (
        <ScenarioArchiveModal
          onClose={() => setIsScenarioArchiveOpen(false)}
          onJumpToStep={(chapterNum, stepId) => {
            setCurrentChapterIndex(chapterNum - 1);
            const ch = CHAPTERS.find((c) => c.id === chapterNum);
            if (ch) {
              const stepIdx = ch.steps.findIndex((s) => s.id === stepId);
              if (stepIdx !== -1) {
                setCurrentStepIndex(stepIdx);
              }
            }
          }}
        />
      )}
      {isPopQuizOpen && (
        <PopQuizModal
          onClose={() => setIsPopQuizOpen(false)}
          onAddXp={(xp) => setScore((prev) => prev + xp)}
        />
      )}
      {isPrivacyTimelineOpen && (
        <PrivacyHistoryTimelineModal onClose={() => setIsPrivacyTimelineOpen(false)} />
      )}
      {isCommunityWallOpen && (
        <PrivacyCommunityWallModal
          userName={userName}
          onClose={() => setIsCommunityWallOpen(false)}
        />
      )}
      {isPolicySandboxOpen && (
        <PolicySandboxModal onClose={() => setIsPolicySandboxOpen(false)} />
      )}
      {isSkillTreeOpen && (
        <SkillTreeModal
          currentChapterIndex={currentChapterIndex}
          unlockedBadgeIds={unlockedBadgeIds}
          onClose={() => setIsSkillTreeOpen(false)}
          onSelectChapter={(chNum) => {
            setCurrentChapterIndex(chNum - 1);
            setCurrentStepIndex(0);
            setIsSkillTreeOpen(false);
          }}
        />
      )}
      <AuditChecklistSidebar
        isOpen={isAuditChecklistOpen}
        onClose={() => setIsAuditChecklistOpen(false)}
      />
      {isCertificateOpen && (
        <CertificateModal
          userName={userName}
          score={examScore}
          completedAt={completedAt}
          onClose={() => setIsCertificateOpen(false)}
        />
      )}

      {/* Floating Side Tab for Persistent Audit Checklist Access */}
      {!isAuditChecklistOpen && (
        <button
          onClick={() => {
            soundManager.playPop();
            setIsAuditChecklistOpen(true);
          }}
          className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs px-2.5 py-4 rounded-l-2xl border-l-4 border-t-4 border-b-4 border-black shadow-[-4px_4px_0px_0px_#000] flex flex-col items-center gap-2 cursor-pointer transition-transform hover:-translate-x-1"
          title="Open ISO 29151 Audit Checklist Sidebar"
        >
          <CheckSquare className="w-5 h-5 text-black" />
          <span className="[writing-mode:vertical-lr] tracking-wider text-[10px] uppercase font-black">
            ISO AUDIT CHECKLIST
          </span>
        </button>
      )}

      {/* Floating 5-Minute ISO Privacy Tip Ticker */}
      <PrivacyTipTicker
        timeSpentSeconds={timeSpentSeconds}
        onRewardXp={(amount) => setScore((prev) => prev + amount)}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
      />
    </div>
  );
}
