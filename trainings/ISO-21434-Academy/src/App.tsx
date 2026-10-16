import { useState, useEffect } from 'react';
import { chapters } from './data/curriculumData';
import { Navbar } from './components/Navbar';
import { ChapterSelection } from './components/ChapterSelection';
import { StoryReader } from './components/StoryReader';
import { CaseStudySimulator } from './components/CaseStudySimulator';
import { ChapterQuiz } from './components/ChapterQuiz';
import { ExamModal } from './components/ExamModal';
import { CertificateView } from './components/CertificateView';
import { GlossaryModal } from './components/GlossaryModal';
import { AchievementsModal } from './components/AchievementsModal';
import { TaraCalculatorTool } from './components/TaraCalculatorTool';
import { VsocSimulatorTool } from './components/VsocSimulatorTool';
import { ComplianceAuditChecklist } from './components/ComplianceAuditChecklist';
import { ArchitectureVisualizer } from './components/ArchitectureVisualizer';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { FlashcardsModule } from './components/FlashcardsModule';
import { NotesModule } from './components/NotesModule';

export default function App() {
  const [currentView, setCurrentView] = useState<'chapters' | 'story' | 'case_study' | 'quiz' | 'certificate' | 'tara_calc' | 'vsoc_sim' | 'audit_checklist' | 'arch_viz' | 'analytics' | 'flashcards' | 'notes'>('chapters');
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
  
  // Persistence state
  const [completedChapters, setCompletedChapters] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('iso21434_completed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [quizScores, setQuizScores] = useState<Record<number, number>>(() => {
    try {
      const saved = localStorage.getItem('iso21434_quizScores');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [caseStudyCompleted, setCaseStudyCompleted] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem('iso21434_caseStudy');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [xp, setXp] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('iso21434_xp');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [badges, setBadges] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('iso21434_badges');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [examPassed, setExamPassed] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('iso21434_examPassed');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  const [examScore, setExamScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('iso21434_examScore');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [studyNotes, setStudyNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('iso21434_notes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [streak, setStreak] = useState<{ count: number, lastDate: string }>(() => {
    try {
      const saved = localStorage.getItem('iso21434_streak');
      return saved ? JSON.parse(saved) : { count: 0, lastDate: '' };
    } catch {
      return { count: 0, lastDate: '' };
    }
  });

  // Modals state
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [isExamOpen, setIsExamOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('iso21434_completed', JSON.stringify(completedChapters));
    localStorage.setItem('iso21434_quizScores', JSON.stringify(quizScores));
    localStorage.setItem('iso21434_caseStudy', JSON.stringify(caseStudyCompleted));
    localStorage.setItem('iso21434_xp', xp.toString());
    localStorage.setItem('iso21434_badges', JSON.stringify(badges));
    localStorage.setItem('iso21434_examPassed', JSON.stringify(examPassed));
    localStorage.setItem('iso21434_examScore', examScore.toString());
    localStorage.setItem('iso21434_notes', JSON.stringify(studyNotes));
    localStorage.setItem('iso21434_streak', JSON.stringify(streak));
  }, [completedChapters, quizScores, caseStudyCompleted, xp, badges, examPassed, examScore, studyNotes, streak]);

  // Streak logic
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (streak.lastDate !== today) {
      const lastDate = new Date(streak.lastDate);
      const currentDate = new Date(today);
      const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
      
      if (diffDays === 1) {
        setStreak({ count: streak.count + 1, lastDate: today });
      } else if (diffDays > 1) {
        setStreak({ count: 1, lastDate: today });
      } else if (streak.lastDate === '') {
        setStreak({ count: 1, lastDate: today });
      }
    }
  }, [streak.lastDate, streak.count]);

  const handleCompleteChapterScene = (chapterId: number, xpEarned: number) => {
    if (xpEarned > 0) {
      setXp(prev => prev + xpEarned);
    }
  };

  const handleFinishQuiz = (chapterId: number, scorePct: number) => {
    setQuizScores(prev => ({ ...prev, [chapterId]: scorePct }));
    if (scorePct >= 70 && !completedChapters.includes(chapterId)) {
      const nextCompleted = [...completedChapters, chapterId];
      setCompletedChapters(nextCompleted);
      setXp(prev => prev + 250);

      // Check badge unlock
      const badgeMap: Record<number, string> = {
        1: 'csms_expert',
        2: 'tara_master',
        3: 'architect',
        4: 'coder',
        5: 'tester',
        6: 'lifelong'
      };
      const newBadge = badgeMap[chapterId];
      if (newBadge && !badges.includes(newBadge)) {
        setBadges(prev => [...prev, newBadge]);
      }
    }
  };

  const handleCompleteCaseStudy = (chapterId: number) => {
    setCaseStudyCompleted(prev => ({ ...prev, [chapterId]: true }));
    setXp(prev => prev + 150);
  };

  const handlePassExam = (score: number) => {
    setExamPassed(true);
    setExamScore(score);
    setXp(prev => prev + 500);
    if (!badges.includes('master')) {
      setBadges(prev => [...prev, 'master']);
    }
  };

  const handleResetProgress = () => {
    localStorage.clear();
    setCompletedChapters([]);
    setQuizScores({});
    setCaseStudyCompleted({});
    setXp(0);
    setBadges([]);
    setExamPassed(false);
    setExamScore(0);
    setCurrentView('chapters');
  };

  const currentChapter = chapters.find(c => c.id === selectedChapterId) || chapters[0];

  return (
    <div className="min-h-screen bg-amber-50/30 text-slate-900 font-sans selection:bg-yellow-300 selection:text-slate-900 pb-16">
      {/* Top Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
        xp={xp}
        badgesCount={badges.length}
        completedChaptersCount={completedChapters.length}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenAchievements={() => setIsAchievementsOpen(true)}
        onOpenExam={() => setIsExamOpen(true)}
        onResetProgress={handleResetProgress}
        examPassed={examPassed}
      />

      {/* Main View Router */}
      <main className="mt-4">
        {currentView === 'chapters' && (
          <ChapterSelection
            chapters={chapters}
            completedChapters={completedChapters}
            quizScores={quizScores}
            caseStudyCompleted={caseStudyCompleted}
            onSelectChapter={(id) => {
              setSelectedChapterId(id);
              setCurrentView('story');
            }}
            onOpenExam={() => setIsExamOpen(true)}
            examPassed={examPassed}
            xp={xp}
            onNavigateTool={(tool) => setCurrentView(tool)}
          />
        )}

        {currentView === 'tara_calc' && (
          <TaraCalculatorTool
            onBack={() => setCurrentView('chapters')}
            onAddXp={(amt) => setXp(prev => prev + amt)}
          />
        )}

        {currentView === 'vsoc_sim' && (
          <VsocSimulatorTool
            onBack={() => setCurrentView('chapters')}
            onAddXp={(amt) => setXp(prev => prev + amt)}
          />
        )}

        {currentView === 'audit_checklist' && (
          <ComplianceAuditChecklist
            onBack={() => setCurrentView('chapters')}
            onAddXp={(amt) => setXp(prev => prev + amt)}
          />
        )}

        {currentView === 'arch_viz' && (
          <ArchitectureVisualizer
            onBack={() => setCurrentView('chapters')}
            onAddXp={(amt) => setXp(prev => prev + amt)}
          />
        )}

        {currentView === 'analytics' && (
          <AnalyticsDashboard
            onBack={() => setCurrentView('chapters')}
            xp={xp}
            quizScores={quizScores}
            completedChapters={completedChapters}
            streak={streak}
          />
        )}

        {currentView === 'flashcards' && (
          <FlashcardsModule
            onBack={() => setCurrentView('chapters')}
            onAddXp={(amt) => setXp(prev => prev + amt)}
          />
        )}

        {currentView === 'notes' && (
          <NotesModule
            onBack={() => setCurrentView('chapters')}
            notes={studyNotes}
            onUpdateNote={(id, text) => setStudyNotes(prev => ({ ...prev, [id]: text }))}
          />
        )}

        {currentView === 'timer' && (
          <StudyTimerModule
            onBack={() => setCurrentView('chapters')}
            onAddXp={(amt) => setXp(prev => prev + amt)}
          />
        )}

        {currentView === 'resources' && (
          <ResourceLibraryModule
            onBack={() => setCurrentView('chapters')}
          />
        )}

        {currentView === 'practice_exam' && (
          <PracticeExamModule
            onBack={() => setCurrentView('chapters')}
            onAddXp={(amt) => setXp(prev => prev + amt)}
          />
        )}

        {currentView === 'story' && (
          <StoryReader
            chapter={currentChapter}
            onBack={() => setCurrentView('chapters')}
            onCompleteChapter={handleCompleteChapterScene}
            onStartCaseStudy={() => setCurrentView('case_study')}
            onStartQuiz={() => setCurrentView('quiz')}
          />
        )}

        {currentView === 'case_study' && (
          <CaseStudySimulator
            chapter={currentChapter}
            onBack={() => setCurrentView('story')}
            onCompleteCaseStudy={handleCompleteCaseStudy}
          />
        )}

        {currentView === 'quiz' && (
          <ChapterQuiz
            chapter={currentChapter}
            onBack={() => setCurrentView('story')}
            onFinishQuiz={handleFinishQuiz}
          />
        )}

        {currentView === 'certificate' && (
          <CertificateView
            onBack={() => setCurrentView('chapters')}
            examScore={examScore}
          />
        )}
      </main>

      {/* Modals */}
      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
      />

      <AchievementsModal
        isOpen={isAchievementsOpen}
        onClose={() => setIsAchievementsOpen(false)}
        badges={badges}
        xp={xp}
        completedChaptersCount={completedChapters.length}
      />

      <ExamModal
        isOpen={isExamOpen}
        onClose={() => {
          setIsExamOpen(false);
          if (examPassed) {
            setCurrentView('certificate');
          }
        }}
        onPassExam={handlePassExam}
      />
    </div>
  );
}
