import { useState, useEffect } from 'react';
import { CHAPTERS } from './data/chaptersData';
import { INITIAL_ACHIEVEMENTS } from './data/achievements';
import { AppHeader } from './components/AppHeader';
import { ScenarioPanel } from './components/ScenarioPanel';
import { StandardHandbook } from './components/StandardHandbook';
import { ExamSimulator } from './components/ExamSimulator';
import { CertificateView } from './components/CertificateView';
import { AchievementsModal } from './components/AchievementsModal';
import { ChapterQuizModal } from './components/ChapterQuizModal';
import { DragDropKnowledgeCheck } from './components/DragDropKnowledgeCheck';
import { StudyStreakModal } from './components/StudyStreakModal';
import { PdfCheatSheetModal } from './components/PdfCheatSheetModal';
import { IsoKnowledgeTreeModal } from './components/IsoKnowledgeTreeModal';
import { DailyMissionModal } from './components/DailyMissionModal';
import { DailyMissionBanner } from './components/DailyMissionBanner';
import { SocialMediaCardModal } from './components/SocialMediaCardModal';
import { IsoFactGenerator } from './components/IsoFactGenerator';
import { checkAndUpdateStreak, StreakData } from './utils/streakManager';
import { getOrInitDailyMission, completeDailyMission, DailyMissionState } from './utils/dailyMissionManager';
import { soundFx } from './utils/audioSynth';
import { Achievement } from './types';

export default function App() {
  // Local storage persistence initialization
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem('iso_user_name') || 'Cyber Guardian';
  });

  const [currentChapterId, setCurrentChapterId] = useState<number>(() => {
    const saved = localStorage.getItem('iso_current_chapter');
    return saved ? parseInt(saved, 10) : 1;
  });

  const [panelIndex, setPanelIndex] = useState<number>(0);

  const [completedChapterIds, setCompletedChapterIds] = useState<number[]>(() => {
    const saved = localStorage.getItem('iso_completed_chapters');
    return saved ? JSON.parse(saved) : [];
  });

  const [xp, setXp] = useState<number>(() => {
    const saved = localStorage.getItem('iso_xp');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const [timeSpentSeconds, setTimeSpentSeconds] = useState<number>(() => {
    const saved = localStorage.getItem('iso_time_spent');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem('iso_achievements');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_ACHIEVEMENTS;
      }
    }
    return INITIAL_ACHIEVEMENTS;
  });

  const [examPassed, setExamPassed] = useState<boolean>(() => {
    return localStorage.getItem('iso_exam_passed') === 'true';
  });

  const [examScore, setExamScore] = useState<number>(() => {
    const saved = localStorage.getItem('iso_exam_score');
    return saved ? parseInt(saved, 10) : 0;
  });

  // Study Streak State & Automatic Check-In
  const [streakData, setStreakData] = useState<StreakData>(() => {
    const res = checkAndUpdateStreak();
    return res.streakData;
  });
  const [dailyBonusXpToClaim, setDailyBonusXpToClaim] = useState<number>(0);
  const [showStreakModal, setShowStreakModal] = useState<boolean>(false);

  // Check for daily streak bonus on app mount
  useEffect(() => {
    const res = checkAndUpdateStreak();
    setStreakData(res.streakData);
    if (res.isNewDayVisit && res.xpAwardedToday > 0) {
      setDailyBonusXpToClaim(res.xpAwardedToday);
    }
  }, []);

  // Daily Mission State
  const [dailyMissionData, setDailyMissionData] = useState(() => getOrInitDailyMission());
  const [showDailyMissionModal, setShowDailyMissionModal] = useState<boolean>(false);

  // Modals state
  const [showHandbook, setShowHandbook] = useState<boolean>(false);
  const [handbookInitialCode, setHandbookInitialCode] = useState<string | undefined>(undefined);
  const [showExam, setShowExam] = useState<boolean>(false);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const [showSocialCard, setShowSocialCard] = useState<boolean>(false);
  const [showAchievements, setShowAchievements] = useState<boolean>(false);
  const [showChapterQuiz, setShowChapterQuiz] = useState<boolean>(false);
  const [showKnowledgeCheck, setShowKnowledgeCheck] = useState<boolean>(false);
  const [showCheatSheet, setShowCheatSheet] = useState<boolean>(false);
  const [showKnowledgeTree, setShowKnowledgeTree] = useState<boolean>(false);
  const [userNotes, setUserNotes] = useState<string>(() => {
    return localStorage.getItem('iso_user_notes') || '';
  });
  const [showNotes, setShowNotes] = useState<boolean>(false);

  // Active Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpentSeconds((prev) => {
        const next = prev + 1;
        localStorage.setItem('iso_time_spent', next.toString());
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('iso_user_name', userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem('iso_current_chapter', currentChapterId.toString());
  }, [currentChapterId]);

  useEffect(() => {
    localStorage.setItem('iso_completed_chapters', JSON.stringify(completedChapterIds));
  }, [completedChapterIds]);

  useEffect(() => {
    localStorage.setItem('iso_xp', xp.toString());
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('iso_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem('iso_user_notes', userNotes);
  }, [userNotes]);

  // Unlock achievements helper
  const unlockAchievement = (id: string) => {
    setAchievements((prev) =>
      prev.map((ach) => {
        if (ach.id === id && !ach.unlocked) {
          soundFx.playFanfare();
          return { ...ach, unlocked: true, unlockedAt: new Date().toISOString() };
        }
        return ach;
      })
    );
  };

  const handleClaimDailyMissionXp = (amount: number = 150) => {
    if (dailyMissionData.mission.completed) return;
    const updated = completeDailyMission();
    setDailyMissionData(updated);
    setXp((prev) => prev + amount);
  };

  // Check time milestone achievement
  useEffect(() => {
    if (timeSpentSeconds >= 2700) { // 45 minutes = 2700s
      unlockAchievement('marathon_cloud_hero');
    }
  }, [timeSpentSeconds]);

  // Panel navigation state with history stack for branching paths
  const [panelHistory, setPanelHistory] = useState<number[]>([0]);

  // Reset panel index and history when chapter changes
  useEffect(() => {
    setPanelIndex(0);
    setPanelHistory([0]);
  }, [currentChapterId]);

  const currentChapter =
    CHAPTERS.find((ch) => ch.id === currentChapterId) || CHAPTERS[0];
  const currentPanel = currentChapter.panels[panelIndex] || currentChapter.panels[0];

  const handleNextPanel = (targetPanelId?: string) => {
    if (targetPanelId) {
      const targetIdx = currentChapter.panels.findIndex((p) => p.id === targetPanelId);
      if (targetIdx !== -1) {
        setPanelIndex(targetIdx);
        setPanelHistory((prev) => [...prev, targetIdx]);
        return;
      }
    }

    if (panelIndex < currentChapter.panels.length - 1) {
      const nextIdx = panelIndex + 1;
      setPanelIndex(nextIdx);
      setPanelHistory((prev) => [...prev, nextIdx]);
    }
  };

  const handlePrevPanel = () => {
    if (panelHistory.length > 1) {
      const newHistory = [...panelHistory];
      newHistory.pop(); // remove current position
      const prevIdx = newHistory[newHistory.length - 1];
      setPanelHistory(newHistory);
      setPanelIndex(prevIdx);
    } else if (panelIndex > 0) {
      setPanelIndex((prev) => prev - 1);
    }
  };

  const handleAwardXp = (amount: number) => {
    setXp((prev) => prev + amount);
  };

  const handleCompleteChapter = () => {
    // If chapter has a 3-question reinforcement quiz, show quiz first
    if (currentChapter.quiz && currentChapter.quiz.length > 0) {
      soundFx.playPop();
      setShowChapterQuiz(true);
    } else {
      finalizeChapterCompletion(100);
    }
  };

  const finalizeChapterCompletion = (earnedXp: number) => {
    setXp((prev) => prev + earnedXp);

    if (!completedChapterIds.includes(currentChapterId)) {
      setCompletedChapterIds((prev) => [...prev, currentChapterId]);
    }

    // Map achievements to chapter completions
    if (currentChapterId === 1) unlockAchievement('shared_responsibility_master');
    if (currentChapterId === 2) unlockAchievement('hypervisor_guardian');
    if (currentChapterId === 3) unlockAchievement('pii_shield_defender');
    if (currentChapterId === 4) unlockAchievement('crisis_commander');
    if (currentChapterId === 5) unlockAchievement('lead_auditor_pro');

    setShowChapterQuiz(false);

    // Advance to next chapter
    if (currentChapterId < CHAPTERS.length) {
      setCurrentChapterId((prev) => prev + 1);
      setPanelIndex(0);
    } else {
      setShowExam(true);
    }
  };

  const handleCompleteExam = (scorePercent: number, passed: boolean) => {
    setExamScore(scorePercent);
    setExamPassed(passed);
    localStorage.setItem('iso_exam_score', scorePercent.toString());
    localStorage.setItem('iso_exam_passed', passed ? 'true' : 'false');

    if (passed) {
      unlockAchievement('iso_27017_27018_master');
      if (scorePercent === 100) {
        unlockAchievement('perfect_score');
      }
    }
  };

  // 45 min progress calculation
  const targetTimeSeconds = 2700; // 45 mins
  const progressPercent = Math.min(100, Math.round((timeSpentSeconds / targetTimeSeconds) * 100));

  return (
    <div className="min-h-screen bg-amber-50 text-slate-900 flex flex-col font-sans selection:bg-yellow-300">
      {/* Top Header */}
      <AppHeader
        userName={userName}
        setUserName={setUserName}
        xp={xp}
        currentChapterId={currentChapterId}
        completedChapterIds={completedChapterIds}
        onSelectChapter={(id) => {
          setCurrentChapterId(id);
          setPanelIndex(0);
        }}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        onOpenHandbook={() => setShowHandbook(true)}
        onOpenExam={() => setShowExam(true)}
        onOpenAchievements={() => setShowAchievements(true)}
        onOpenCertificate={() => setShowCertificate(true)}
        onOpenKnowledgeCheck={() => setShowKnowledgeCheck(true)}
        onOpenStreak={() => setShowStreakModal(true)}
        onOpenCheatSheet={() => setShowCheatSheet(true)}
        onOpenKnowledgeTree={() => setShowKnowledgeTree(true)}
        onOpenDailyMission={() => setShowDailyMissionModal(true)}
        onOpenSocialCard={() => setShowSocialCard(true)}
        isDailyMissionCompleted={dailyMissionData.mission.completed}
        streakDays={streakData.currentStreak}
        timeSpentSeconds={timeSpentSeconds}
        examPassed={examPassed}
      />

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 flex flex-col gap-6">
        {/* Banner: Simulation Goal & Active Learning Tracker */}
        <div className="bg-yellow-300 border-4 border-black rounded-2xl p-4 md:p-6 shadow-bold flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl animate-pulse">⚡</span>
            <div>
              <h2 className="font-bangers text-2xl md:text-3xl text-black leading-none uppercase">
                {currentChapter.title}
              </h2>
              <p className="font-body font-bold text-xs md:text-sm text-slate-800">
                {currentChapter.subtitle}
              </p>
            </div>
          </div>

          {/* 45-Min Engagement Tracker Meter */}
          <div className="bg-white border-3 border-black p-3 rounded-xl shadow-bold-sm w-full md:w-auto min-w-[240px]">
            <div className="flex items-center justify-between gap-2 text-xs font-bold font-body mb-1">
              <span>⏱️ Training Engagement Target</span>
              <span className="text-rose-600">{progressPercent}% (45m Target)</span>
            </div>
            <div className="w-full bg-slate-200 border-2 border-black rounded-full h-3.5 overflow-hidden">
              <div
                className="bg-emerald-400 h-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Scenario Panel Viewer */}
        {currentChapterId <= 5 ? (
          <ScenarioPanel
            panel={currentPanel}
            panelIndex={panelIndex}
            totalPanels={currentChapter.panels.length}
            onNextPanel={handleNextPanel}
            onPrevPanel={handlePrevPanel}
            onCompleteChapter={handleCompleteChapter}
            onAwardXp={handleAwardXp}
            onOpenKnowledgeCheck={() => setShowKnowledgeCheck(true)}
          />
        ) : (
          /* Chapter 6 Exam Launch Card */
          <div className="bg-white border-4 border-black rounded-2xl p-6 md:p-12 text-center shadow-bold-xl my-4 bg-halftone">
            <span className="text-6xl block mb-3 font-bangers">🎓</span>
            <h2 className="font-bangers text-3xl md:text-5xl text-black mb-3">
              THE GRAND MASTER CERTIFICATION DEFENSE
            </h2>
            <p className="font-body font-bold text-sm md:text-base text-slate-700 max-w-2xl mx-auto mb-6">
              You have studied ISO 27017 shared responsibilities, hypervisor hardening, and ISO 27018 PII shields. Now prove your expertise on the 25-question scenario exam to earn your official Master Certification!
            </p>

            <button
              onClick={() => {
                soundFx.playFanfare();
                setShowExam(true);
              }}
              className="font-bangers text-3xl bg-rose-500 hover:bg-rose-600 text-white border-4 border-black px-8 py-3.5 rounded-2xl shadow-bold transition-transform active:scale-95 animate-bounce cursor-pointer"
            >
              LAUNCH MASTER EXAM SIMULATOR 🚀
            </button>
          </div>
        )}

        {/* Chapter Selection Drawer / Grid */}
        <div className="mt-4 border-t-4 border-black pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bangers text-2xl text-black uppercase">
              📚 Lead Story Chapters & Modules
            </h3>

            <button
              onClick={() => setShowNotes(!showNotes)}
              className="font-bebas text-sm bg-amber-300 hover:bg-amber-400 border-2 border-black px-3 py-1.5 rounded-lg font-bold shadow-bold-sm flex items-center gap-1"
            >
              ✏️ {showNotes ? 'Hide Study Notebook' : 'Open Study Notebook'}
            </button>
          </div>

          {/* User Notebook Drawer */}
          {showNotes && (
            <div className="bg-yellow-100 border-3 border-black p-4 rounded-xl shadow-bold-sm mb-6">
              <span className="font-bangers text-lg text-black block mb-2">
                📝 Personal ISO Study Notepad (Auto-Saved Locally)
              </span>
              <textarea
                value={userNotes}
                onChange={(e) => setUserNotes(e.target.value)}
                placeholder="Write your key takeaways, clause notes, or audit reminders here..."
                rows={4}
                className="w-full font-body text-xs font-bold p-3 rounded-lg border-2 border-black bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          )}

          {/* Daily Mission Banner */}
          <DailyMissionBanner
            missionData={dailyMissionData}
            onOpenModal={() => setShowDailyMissionModal(true)}
            onOpenHandbook={(code) => {
              setHandbookInitialCode(code);
              setShowHandbook(true);
            }}
          />

          {/* ISO Knowledge Tree Access Banner */}
          <div
            onClick={() => {
              soundFx.playPop();
              setShowKnowledgeTree(true);
            }}
            className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 border-3 border-black p-4 rounded-xl shadow-bold-sm mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 cursor-pointer hover:brightness-105 transition-all"
          >
            <div className="flex items-center gap-3">
              <span className="text-4xl">🌳</span>
              <div>
                <h4 className="font-bangers text-xl md:text-2xl text-black leading-tight uppercase">
                  ISO 27017 & 27018 KNOWLEDGE TREE VISUALIZER
                </h4>
                <p className="font-body text-xs font-bold text-slate-900">
                  Track unlocked clauses, explore standard dependencies, and inspect CSP vs CSC responsibility matrices.
                </p>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                soundFx.playPop();
                setShowKnowledgeTree(true);
              }}
              className="font-bangers text-base sm:text-lg bg-black text-white hover:bg-slate-800 border-2 border-black px-4 py-1.5 rounded-xl shadow-bold-sm cursor-pointer whitespace-nowrap"
            >
              OPEN KNOWLEDGE TREE 🌳
            </button>
          </div>

          {/* Chapters Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CHAPTERS.map((ch) => {
              const isActive = ch.id === currentChapterId;
              const isCleared = completedChapterIds.includes(ch.id);

              return (
                <div
                  key={ch.id}
                  onClick={() => {
                    soundFx.playPop();
                    if (ch.id === 6) {
                      setShowExam(true);
                    } else {
                      setCurrentChapterId(ch.id);
                      setPanelIndex(0);
                    }
                  }}
                  className={`border-3 border-black rounded-xl p-4 transition-all shadow-bold-sm cursor-pointer hover:-translate-y-1 flex flex-col justify-between ${
                    isActive
                      ? 'bg-yellow-300 border-black ring-3 ring-rose-500 scale-[1.02]'
                      : isCleared
                      ? 'bg-emerald-100 hover:bg-emerald-200'
                      : 'bg-white hover:bg-amber-100'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-bebas text-xs bg-black text-yellow-300 border border-black px-2 py-0.5 rounded font-bold">
                        {ch.coverBadge}
                      </span>
                      <span className="font-body font-bold text-xs text-slate-600">
                        ⏱️ ~{ch.estimatedMinutes}m
                      </span>
                    </div>

                    <h4 className="font-bangers text-xl text-black leading-tight mb-1">
                      {ch.title}
                    </h4>
                    <p className="font-body text-xs text-slate-700 line-clamp-2 mb-3">
                      {ch.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/20 pt-2 font-bebas text-xs font-bold">
                    <span>
                      {isCleared ? '✅ COMPLETED' : isActive ? '▶ IN PROGRESS' : '🔒 LOCKED / READY'}
                    </span>
                    <span className="flex items-center gap-1.5">
                      {ch.quiz && <span className="bg-yellow-400 text-black px-1.5 py-0.5 rounded border border-black">📝 3-Q Quiz</span>}
                      <span>Panels: {ch.panels.length}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ISO Fact Generator */}
        <IsoFactGenerator />
      </main>

      {/* Footer */}
      <footer className="bg-amber-400 border-t-4 border-black py-4 px-6 text-center font-body font-bold text-xs text-slate-900 mt-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            ⚡ ISO/IEC 27017 & 27018 Graphic Novel Training Simulation — 100% Offline & Self-Contained.
          </span>
          <span className="font-mono text-[11px] text-slate-800">
            Zero External API / Paid AI Dependencies
          </span>
        </div>
      </footer>

      {/* Modals */}
      {showKnowledgeCheck && (
        <DragDropKnowledgeCheck
          onComplete={(earnedXp) => {
            setXp((prev) => prev + earnedXp);
          }}
          onClose={() => setShowKnowledgeCheck(false)}
        />
      )}

      {showChapterQuiz && currentChapter.quiz && (
        <ChapterQuizModal
          chapter={currentChapter}
          onCompleteQuiz={(earnedXp) => {
            finalizeChapterCompletion(100 + earnedXp);
          }}
          onCancel={() => setShowChapterQuiz(false)}
        />
      )}

      {showHandbook && (
        <StandardHandbook
          onClose={() => {
            setShowHandbook(false);
            setHandbookInitialCode(undefined);
          }}
          initialControlCode={handbookInitialCode}
          dailyMissionControlCode={dailyMissionData.control.code}
          isDailyMissionCompleted={dailyMissionData.mission.completed}
          onClaimDailyMissionXp={handleClaimDailyMissionXp}
        />
      )}

      {showExam && (
        <ExamSimulator
          onCompleteExam={handleCompleteExam}
          onOpenCertificate={() => {
            setShowExam(false);
            setShowCertificate(true);
          }}
          onOpenSocialCard={() => setShowSocialCard(true)}
          onClose={() => setShowExam(false)}
        />
      )}

      {showCertificate && (
        <CertificateView
          userName={userName}
          onUpdateUserName={setUserName}
          examScore={examScore || 92}
          onClose={() => setShowCertificate(false)}
          onOpenSocialCard={() => setShowSocialCard(true)}
        />
      )}

      {showAchievements && (
        <AchievementsModal
          achievements={achievements}
          onClose={() => setShowAchievements(false)}
        />
      )}

      {/* Study Streak Modal */}
      <StudyStreakModal
        isOpen={showStreakModal}
        onClose={() => setShowStreakModal(false)}
        streakData={streakData}
        setStreakData={setStreakData}
        dailyBonusXpToClaim={dailyBonusXpToClaim}
        onAwardXp={(amount) => {
          setXp((prev) => prev + amount);
          setDailyBonusXpToClaim(0);
        }}
      />

      {/* Printable PDF Cheat Sheet Modal */}
      <PdfCheatSheetModal
        isOpen={showCheatSheet}
        onClose={() => setShowCheatSheet(false)}
      />

      {/* ISO Knowledge Tree Modal */}
      <IsoKnowledgeTreeModal
        isOpen={showKnowledgeTree}
        onClose={() => setShowKnowledgeTree(false)}
        completedChapterIds={completedChapterIds}
        currentChapterId={currentChapterId}
        onOpenHandbookControl={(code) => {
          setHandbookInitialCode(code);
          setShowHandbook(true);
        }}
      />

      {/* Daily Mission Modal */}
      <DailyMissionModal
        isOpen={showDailyMissionModal}
        onClose={() => setShowDailyMissionModal(false)}
        missionData={dailyMissionData}
        onClaimXp={handleClaimDailyMissionXp}
        onOpenHandbookControl={(code) => {
          setHandbookInitialCode(code);
          setShowHandbook(true);
        }}
      />

      {/* Social Media Certified Professional Card Modal */}
      <SocialMediaCardModal
        isOpen={showSocialCard}
        onClose={() => setShowSocialCard(false)}
        userName={userName}
        onUpdateUserName={setUserName}
        examScore={examScore || 95}
      />
    </div>
  );
}
