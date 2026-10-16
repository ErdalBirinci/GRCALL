import React, { useState, useEffect } from 'react';
import { GameState, Scene } from './types';
import { gameData, deepDives, achievements } from './data';
import { ComicPanel } from './components/ComicPanel';
import { DeepDiveModal } from './components/DeepDiveModal';
import { AchievementsModal } from './components/AchievementsModal';
import { SummaryModal } from './components/SummaryModal';
import { GlossaryModal } from './components/GlossaryModal';
import { IncidentReportModal } from './components/IncidentReportModal';
import { ChapterProgressBar } from './components/ChapterProgressBar';
import { KnowledgeCheckScreen } from './components/KnowledgeCheckScreen';
import { DecisionMapModal } from './components/DecisionMapModal';
import { ComplianceChecklistModal } from './components/ComplianceChecklistModal';
import { NewsTicker } from './components/NewsTicker';
import { DidYouKnowPopup } from './components/DidYouKnowPopup';
import { BookOpen, Shield, Clock, Award, Medal, ClipboardList, BookMarked, FileText, GitMerge, Lightbulb, ShieldCheck, FastForward } from 'lucide-react';

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const savedState = localStorage.getItem('doraGameState');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        if (!parsed.events) parsed.events = [];
        if (!parsed.completedMilestones) parsed.completedMilestones = [];
        return parsed;
      } catch (e) {
        console.error("Failed to parse saved game state");
      }
    }
    return {
      status: 'intro',
      currentChapterIndex: 0,
      currentSceneId: gameData[0]?.scenes[0]?.id || '',
      score: 0,
      readDeepDives: [],
      unlockedAchievements: [],
      completedScenes: [],
      events: [],
      completedMilestones: []
    };
  });

  const [activeDeepDive, setActiveDeepDive] = useState<string | null>(null);
  const [feedbackState, setFeedbackState] = useState<{ show: boolean, text: string, isPositive: boolean, nextAction: () => void } | null>(null);
  const [timeSeconds, setTimeSeconds] = useState(() => {
    const savedTime = localStorage.getItem('doraTimeSeconds');
    return savedTime ? parseInt(savedTime, 10) : 0;
  });
  const [isQuickReadMode, setIsQuickReadMode] = useState(() => {
    const saved = localStorage.getItem('doraQuickRead');
    return saved ? JSON.parse(saved) : false;
  });
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [isIncidentReportOpen, setIsIncidentReportOpen] = useState(false);
  const [isDecisionMapOpen, setIsDecisionMapOpen] = useState(false);
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const [kcKey, setKcKey] = useState(0);
  const [showHintButton, setShowHintButton] = useState(false);
  const [activeHint, setActiveHint] = useState<string | null>(null);
  const [isFactPopupOpen, setIsFactPopupOpen] = useState(false);

  // Persist state to localStorage
  useEffect(() => {
    localStorage.setItem('doraGameState', JSON.stringify(gameState));
  }, [gameState]);

  useEffect(() => {
    localStorage.setItem('doraTimeSeconds', timeSeconds.toString());
  }, [timeSeconds]);

  useEffect(() => {
    localStorage.setItem('doraQuickRead', JSON.stringify(isQuickReadMode));
  }, [isQuickReadMode]);

  // Hint Timer Logic
  useEffect(() => {
    setShowHintButton(false);
    setActiveHint(null);
    if (gameState.status !== 'playing' || feedbackState) return;

    const currentChapter = gameData[gameState.currentChapterIndex];
    const currentScene = currentChapter?.scenes.find(s => s.id === gameState.currentSceneId);
    
    if (currentScene?.hint) {
      const timer = setTimeout(() => {
        setShowHintButton(true);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [gameState.currentSceneId, gameState.currentChapterIndex, gameState.status, feedbackState]);

  // Timer to simulate tracking the 45-min requirement
  useEffect(() => {
    let interval: number;
    if (gameState.status === 'playing') {
      interval = window.setInterval(() => {
        setTimeSeconds(s => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState.status]);

  // Idle Timer for Did You Know Popup
  useEffect(() => {
    let idleTimeout: number;

    const resetIdleTimer = () => {
      clearTimeout(idleTimeout);
      if (!isFactPopupOpen && gameState.status === 'playing' && !feedbackState) {
        idleTimeout = window.setTimeout(() => {
          setIsFactPopupOpen(true);
        }, 15000);
      }
    };

    resetIdleTimer();

    window.addEventListener('mousemove', resetIdleTimer);
    window.addEventListener('keydown', resetIdleTimer);
    window.addEventListener('click', resetIdleTimer);
    window.addEventListener('scroll', resetIdleTimer);

    return () => {
      clearTimeout(idleTimeout);
      window.removeEventListener('mousemove', resetIdleTimer);
      window.removeEventListener('keydown', resetIdleTimer);
      window.removeEventListener('click', resetIdleTimer);
      window.removeEventListener('scroll', resetIdleTimer);
    };
  }, [isFactPopupOpen, gameState.status, feedbackState]);

  // Achievement unlock logic
  useEffect(() => {
    const newUnlocks = new Set(gameState.unlockedAchievements);
    let changed = false;
    
    if (gameState.status !== 'intro' && !newUnlocks.has('first_step')) {
      newUnlocks.add('first_step');
      changed = true;
    }
    
    if (gameState.readDeepDives.length === Object.keys(deepDives).length && !newUnlocks.has('scholar')) {
      newUnlocks.add('scholar');
      changed = true;
    }
    
    if (gameState.status === 'victory') {
      if (!newUnlocks.has('survivor')) {
        newUnlocks.add('survivor');
        changed = true;
      }
      if (gameState.score >= 220 && !newUnlocks.has('perfect')) { // 220 is max
        newUnlocks.add('perfect');
        changed = true;
      }
      if (timeSeconds < 900 && !newUnlocks.has('speed')) { // 15 mins
        newUnlocks.add('speed');
        changed = true;
      }
    }
    
    if (changed) {
      setGameState(prev => ({ ...prev, unlockedAchievements: Array.from(newUnlocks) }));
    }
  }, [gameState.status, gameState.readDeepDives.length, gameState.score, gameState.unlockedAchievements, timeSeconds]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setGameState(prev => ({ ...prev, status: 'playing' }));
  };


  const handleChoice = (choice: any) => {
    const isPositive = choice.scoreChange >= 0;
    
    setFeedbackState({
      show: true,
      text: choice.consequenceText,
      isPositive,
      nextAction: () => applyChoiceResult(choice)
    });
  };

  const applyChoiceResult = (choice: any) => {
    setFeedbackState(null);
    setGameState(prev => {
      const chapter = gameData[prev.currentChapterIndex];
      const newEvent = {
        sceneId: prev.currentSceneId,
        chapterTitle: chapter.title,
        choiceText: choice.text,
        consequenceText: choice.consequenceText,
        scoreChange: choice.scoreChange,
        timeLogged: timeSeconds
      };

      let newState = { 
        ...prev, 
        score: prev.score + choice.scoreChange,
        completedScenes: prev.completedScenes.includes(prev.currentSceneId) 
          ? prev.completedScenes 
          : [...prev.completedScenes, prev.currentSceneId],
        events: [...prev.events, newEvent]
      };
      
      if (choice.nextSceneId === 'NEXT_CHAPTER') {
        if (chapter.knowledgeCheck) {
          newState.status = 'knowledge_check';
        } else {
          const nextChapterIndex = prev.currentChapterIndex + 1;
          if (nextChapterIndex < gameData.length) {
            newState.currentChapterIndex = nextChapterIndex;
            newState.currentSceneId = gameData[nextChapterIndex].scenes[0].id;
          } else {
            newState.status = 'victory';
          }
        }
      } else if (choice.nextSceneId === 'GAME_OVER') {
        newState.status = 'game_over';
      } else if (choice.nextSceneId === 'VICTORY') {
        newState.status = 'victory';
      } else {
        newState.currentSceneId = choice.nextSceneId;
      }
      return newState;
    });
  };

  const openDeepDive = (id: string) => {
    setActiveDeepDive(id);
    if (!gameState.readDeepDives.includes(id)) {
      setGameState(prev => ({
        ...prev,
        readDeepDives: [...prev.readDeepDives, id]
      }));
    }
  };

  const handleRestart = () => {
    localStorage.removeItem('doraGameState');
    localStorage.removeItem('doraTimeSeconds');
    window.location.reload();
  };

  const handleKnowledgeCheckComplete = (passed: boolean) => {
    if (passed) {
      setGameState(prev => {
        const nextChapterIndex = prev.currentChapterIndex + 1;
        if (nextChapterIndex < gameData.length) {
          return {
            ...prev,
            status: 'playing',
            currentChapterIndex: nextChapterIndex,
            currentSceneId: gameData[nextChapterIndex].scenes[0].id,
          };
        } else {
          return { ...prev, status: 'victory' };
        }
      });
    } else {
       setGameState(prev => ({ ...prev, score: prev.score - 5 }));
       setKcKey(k => k + 1);
    }
  };

  if (gameState.status === 'intro') {
    return (
      <>
      <div className="min-h-screen bg-yellow-400 p-8 flex flex-col items-center justify-center relative">
        <div className="max-w-3xl w-full bg-white border-8 border-black p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-center">
          <Shield className="w-24 h-24 mx-auto mb-6 text-black" strokeWidth={1.5} />
          <h1 className="text-5xl font-black uppercase mb-4 tracking-tighter italic">Mission: DORA Resilience</h1>
          <p className="text-xl font-bold mb-8 leading-tight">
            Welcome, Lead ICT Risk Officer. The EU Digital Operational Resilience Act is now fully enforced. 
            Your bank's survival, and your career, depend on navigating these new regulations perfectly.
          </p>
          <div className="bg-white border-4 border-black p-4 mb-8 text-left inline-block w-full shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-red-500 text-white px-4 py-1 border-l-4 border-b-4 border-black font-black uppercase text-xs">Classified</div>
            <h3 className="font-black text-lg uppercase flex items-center gap-2 mb-2 mt-4">
              <Clock className="w-6 h-6" /> Mandatory Training Requirement
            </h3>
            <p className="font-bold text-sm">You must complete this simulation to receive your DORA compliance certificate. Read the <strong className="bg-black text-white px-1">DEEP DIVES</strong> carefully—they contain the actual regulatory knowledge you need to pass.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleStart}
              className="bg-red-500 hover:bg-red-400 text-white font-black uppercase tracking-widest border-4 border-black px-12 py-4 text-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
            >
              BEGIN SIMULATION
            </button>
            <button 
              onClick={() => setIsAchievementsOpen(true)}
              className="bg-white hover:bg-yellow-200 text-black font-black uppercase tracking-widest border-4 border-black px-8 py-4 text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              <Medal className="w-6 h-6" />
              BADGES
            </button>
          </div>
        </div>
      </div>
      
      {isAchievementsOpen && (
        <AchievementsModal
          unlockedIds={gameState.unlockedAchievements}
          onClose={() => setIsAchievementsOpen(false)}
        />
      )}
      </>
    );
  }

  if (gameState.status === 'victory' || gameState.status === 'game_over') {
    const isVictory = gameState.status === 'victory';
    return (
      <>
      <div className="min-h-screen bg-yellow-400 p-8 flex flex-col items-center justify-center">
        <div className={`max-w-3xl w-full bg-white border-8 border-black p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-center ${isVictory ? 'bg-white' : 'bg-white'}`}>
          {isVictory ? <Award className="w-32 h-32 mx-auto mb-6 text-black" /> : <Shield className="w-32 h-32 mx-auto mb-6 text-black" />}
          <h1 className="text-5xl font-black uppercase mb-4 tracking-tighter italic">
            {isVictory ? 'COMPLIANCE ACHIEVED!' : 'REGULATORY FAILURE!'}
          </h1>
          <p className="text-2xl font-black mb-4 uppercase">Final Resilience Score: {gameState.score}</p>
          <p className="text-xl font-bold mb-8 uppercase">Time Logged: {formatTime(timeSeconds)}</p>
          
          <div className="bg-white border-4 border-black p-6 mb-8 text-left shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
             <div className={`absolute top-0 right-0 text-white px-4 py-1 border-l-4 border-b-4 border-black font-black uppercase text-xs ${isVictory ? 'bg-black' : 'bg-red-500'}`}>Report</div>
            <h3 className="font-black uppercase text-2xl mb-2 mt-4 tracking-tighter italic">Performance Review</h3>
            <p className="mb-2 font-bold text-sm">Deep Dives Read: {gameState.readDeepDives.length} / {Object.keys(deepDives).length}</p>
            {isVictory ? (
              <p className="font-bold text-sm">Outstanding work, Agent. The European Supervisory Authorities are satisfied with EuropaBank's ICT Risk Management Framework. You survived DORA!</p>
            ) : (
              <p className="font-bold text-sm">The bank has been fined 2% of its worldwide turnover. The management body is facing severe penalties. You need to review the DORA regulations and try again.</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleRestart}
              className="bg-black hover:bg-gray-800 text-white font-black uppercase tracking-widest border-4 border-black px-12 py-4 text-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
            >
              RESTART SIMULATION
            </button>
            <button 
              onClick={() => setIsAchievementsOpen(true)}
              className="bg-white hover:bg-yellow-200 text-black font-black uppercase tracking-widest border-4 border-black px-8 py-4 text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              <Medal className="w-6 h-6" />
              BADGES
            </button>
          </div>
        </div>
      </div>
      {isAchievementsOpen && (
        <AchievementsModal
          unlockedIds={gameState.unlockedAchievements}
          onClose={() => setIsAchievementsOpen(false)}
        />
      )}
      </>
    );
  }

  if (gameState.status === 'knowledge_check') {
    const currentChapter = gameData[gameState.currentChapterIndex];
    if (currentChapter.knowledgeCheck) {
      return (
        <div className="min-h-screen bg-yellow-400">
          <KnowledgeCheckScreen
            key={kcKey}
            knowledgeCheck={currentChapter.knowledgeCheck}
            onComplete={handleKnowledgeCheckComplete}
          />
        </div>
      );
    }
  }

  const currentChapter = gameData[gameState.currentChapterIndex];
  const currentScene = currentChapter.scenes.find(s => s.id === gameState.currentSceneId);

  if (!currentScene) return <div>Error: Scene not found.</div>;

  const isCrisisMode = gameState.score < -20;

  return (
    <div className={`min-h-screen bg-yellow-400 flex flex-col font-sans text-black overflow-x-hidden relative pb-12 ${isCrisisMode ? 'animate-shake' : ''}`}>
      {/* Crisis Mode Overlay */}
      {isCrisisMode && (
        <div className="fixed inset-0 z-50 pointer-events-none border-[12px] md:border-[24px] border-red-600 opacity-90 transition-opacity"></div>
      )}

      {/* Top HUD */}
      <div className="bg-white border-b-4 border-black p-4 flex justify-between items-center z-10 sticky top-0">
        <div>
          <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tighter italic">{currentChapter.title}</h1>
          <p className="font-bold text-xs md:text-sm tracking-widest uppercase">{currentChapter.description}</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsChecklistOpen(true)}
            className="hidden md:flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 border-4 border-black px-4 py-2 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
          >
            <ShieldCheck className="w-4 h-4" />
            Checklist
          </button>
          <button
            onClick={() => setIsQuickReadMode(!isQuickReadMode)}
            className={`hidden md:flex items-center gap-2 ${isQuickReadMode ? 'bg-green-400 hover:bg-green-300' : 'bg-yellow-400 hover:bg-yellow-300'} border-4 border-black px-4 py-2 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all`}
          >
            <FastForward className="w-4 h-4" />
            Quick Read
          </button>
          <button
            onClick={() => setIsDecisionMapOpen(true)}
            className="hidden md:flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 border-4 border-black px-4 py-2 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
          >
            <GitMerge className="w-4 h-4" />
            Map
          </button>
          <button
            onClick={() => setIsIncidentReportOpen(true)}
            className="hidden md:flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 border-4 border-black px-4 py-2 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
          >
            <FileText className="w-4 h-4" />
            Report
          </button>
          <button
            onClick={() => setIsGlossaryOpen(true)}
            className="hidden md:flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 border-4 border-black px-4 py-2 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
          >
            <BookMarked className="w-4 h-4" />
            Glossary
          </button>
          <button
            onClick={() => setIsSummaryOpen(true)}
            className="hidden md:flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 border-4 border-black px-4 py-2 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
          >
            <ClipboardList className="w-4 h-4" />
            Quick Summary
          </button>
          <button
            onClick={() => setIsAchievementsOpen(true)}
            className="hidden md:flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 border-4 border-black px-4 py-2 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
          >
            <Medal className="w-4 h-4" />
            Badges ({gameState.unlockedAchievements.length}/{achievements.length})
          </button>
          <div className="flex flex-col items-end">
            <div className={`text-xs font-black uppercase mb-1 italic ${gameState.score < 0 ? 'text-red-600 animate-pulse' : ''}`}>
              Resilience Score: {gameState.score > 0 ? '+' : ''}{gameState.score}
            </div>
            <div className={`w-32 md:w-64 h-6 border-4 border-black bg-gray-200 relative ${gameState.score < 0 ? 'animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.8)] border-red-600' : ''}`}>
              <div className="h-full bg-red-500 border-r-4 border-black transition-all duration-500" style={{ width: `${Math.min(100, Math.max(0, (gameState.score + 50)))}%` }}></div>
            </div>
            <div className="text-[10px] font-bold mt-1 uppercase flex gap-2 items-center justify-end w-full">
              <span>Time: {formatTime(timeSeconds)}</span>
              <button onClick={() => setIsQuickReadMode(!isQuickReadMode)} className="md:hidden underline text-blue-600">{isQuickReadMode ? 'Normal' : 'Quick'}</button>
              <button onClick={() => setIsChecklistOpen(true)} className="md:hidden underline text-blue-600">Checklist</button>
              <button onClick={() => setIsDecisionMapOpen(true)} className="md:hidden underline text-blue-600">Map</button>
              <button onClick={() => setIsIncidentReportOpen(true)} className="md:hidden underline text-blue-600">Report</button>
              <button onClick={() => setIsGlossaryOpen(true)} className="md:hidden underline text-blue-600">Glossary</button>
              <button onClick={() => setIsSummaryOpen(true)} className="md:hidden underline text-blue-600">Summary</button>
              <button onClick={() => setIsAchievementsOpen(true)} className="md:hidden underline text-blue-600">Badges</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 w-full max-w-7xl mx-auto pb-12">
        <div className="col-span-1 md:col-span-12 mb-2">
          <ChapterProgressBar 
            currentChapterIndex={gameState.currentChapterIndex} 
            totalChapters={gameData.length} 
          />
        </div>

        
        {/* Comic Panel (The Scene) */}
        {!feedbackState && (
          <div className={`col-span-1 md:col-span-12 ${isQuickReadMode ? '' : 'animate-in fade-in slide-in-from-bottom-4 duration-500'}`}>
            <ComicPanel scene={currentScene} />
          </div>
        )}

        {/* Feedback Panel */}
        {feedbackState && (
          <div className={`col-span-1 md:col-span-12 relative w-full max-w-4xl mx-auto border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-10 mb-8 bg-white ${isQuickReadMode ? '' : 'animate-in zoom-in duration-300'} overflow-hidden`}>
             <div className={`absolute top-0 right-0 text-white font-black uppercase text-xs px-4 py-1 border-l-4 border-b-4 border-black ${feedbackState.isPositive ? 'bg-black' : 'bg-red-500'}`}>
                {feedbackState.isPositive ? 'SECURED' : 'BREACH'}
             </div>
             <p className="text-3xl font-black tracking-tighter italic uppercase text-center mt-8 mb-12">{feedbackState.text}</p>
             <div className="text-center">
                <button 
                  onClick={feedbackState.nextAction}
                  className="bg-black hover:bg-gray-800 text-white font-black uppercase tracking-widest border-4 border-black px-10 py-3 text-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-[4px_4px_0px_0px_rgba(200,200,200,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
                >
                  CONTINUE
                </button>
             </div>
          </div>
        )}

        {/* Action Area (Choices & Deep Dives) */}
        {!feedbackState && (
          <div className="col-span-1 md:col-span-12 w-full mt-4 space-y-6">
            
            {/* Deep Dive Button (if applicable) */}
            {currentScene.deepDiveId && (
              <div className="flex justify-start md:justify-center mb-8">
                <button 
                  onClick={() => openDeepDive(currentScene.deepDiveId!)}
                  className="group relative bg-white hover:bg-yellow-200 border-4 border-black px-6 py-4 flex items-center gap-3 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
                >
                  <BookOpen className="w-8 h-8 group-hover:scale-110 transition-transform" strokeWidth={3} />
                  <div className="text-left">
                    <span className="block font-black uppercase tracking-tighter italic text-xl">Review Dossier</span>
                    <span className="block text-sm font-bold uppercase">Crucial Regulatory Intel</span>
                  </div>
                  {gameState.readDeepDives.includes(currentScene.deepDiveId) && (
                    <div className="absolute -top-4 -right-4 bg-black text-white border-4 border-black w-10 h-10 flex items-center justify-center font-black text-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
                      ✓
                    </div>
                  )}
                </button>
              </div>
            )}

            {/* Hint Area */}
            {showHintButton && currentScene.hint && (
              <div className="flex flex-col items-center justify-center mb-6 animate-in fade-in zoom-in duration-300">
                {!activeHint ? (
                  <button 
                    onClick={() => setActiveHint(currentScene.hint!)}
                    className="flex items-center gap-2 bg-black text-white px-4 py-2 font-black uppercase tracking-widest text-sm border-2 border-black hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] active:shadow-none active:translate-x-1 active:translate-y-1"
                  >
                    <Lightbulb className="w-4 h-4 text-yellow-400" />
                    Regulatory Hint
                  </button>
                ) : (
                  <div className="bg-yellow-100 border-4 border-black p-4 max-w-2xl text-center relative shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                     <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white px-2 py-0.5 text-xs font-black uppercase tracking-widest">
                       Hint
                     </div>
                     <p className="font-bold text-sm italic mt-2">{activeHint}</p>
                  </div>
                )}
              </div>
            )}

            {/* Choices */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {currentScene.choices.map((choice, index) => (
                <button
                  key={choice.id}
                  onClick={() => handleChoice(choice)}
                  className="bg-white hover:bg-yellow-100 border-4 border-black p-6 text-left shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-2 active:translate-y-2 transition-all group flex flex-col justify-between min-h-[140px]"
                >
                  <span className="text-lg font-black uppercase tracking-tighter italic leading-snug">{choice.text}</span>
                  <span className="mt-4 inline-block font-black uppercase text-xs border-2 border-black px-2 py-1 w-max bg-black text-white">
                    Protocol 0{index + 1}
                  </span>
                </button>
              ))}
            </div>

          </div>
        )}

      </main>

      {/* Deep Dive Modal */}
      {activeDeepDive && (
        <DeepDiveModal 
          deepDive={deepDives[activeDeepDive]} 
          onClose={() => setActiveDeepDive(null)} 
        />
      )}

      {/* Achievements Modal */}
      {isAchievementsOpen && (
        <AchievementsModal
          unlockedIds={gameState.unlockedAchievements}
          onClose={() => setIsAchievementsOpen(false)}
        />
      )}

      {/* Summary Modal */}
      {isSummaryOpen && (
        <SummaryModal
          completedSceneIds={gameState.completedScenes}
          gameData={gameData}
          onClose={() => setIsSummaryOpen(false)}
        />
      )}

      {/* Glossary Modal */}
      {isGlossaryOpen && (
        <GlossaryModal
          onClose={() => setIsGlossaryOpen(false)}
        />
      )}

      {/* Incident Report Modal */}
      {isIncidentReportOpen && (
        <IncidentReportModal
          events={gameState.events}
          onClose={() => setIsIncidentReportOpen(false)}
        />
      )}

      {/* Decision Map Modal */}
      {isDecisionMapOpen && (
        <DecisionMapModal
          gameData={gameData}
          completedScenes={gameState.completedScenes}
          events={gameState.events}
          onClose={() => setIsDecisionMapOpen(false)}
        />
      )}

      {/* Compliance Checklist Modal */}
      {isChecklistOpen && (
        <ComplianceChecklistModal
          completedMilestones={gameState.completedMilestones}
          onToggleMilestone={(id) => {
            setGameState(prev => {
              const newMilestones = prev.completedMilestones.includes(id)
                ? prev.completedMilestones.filter(m => m !== id)
                : [...prev.completedMilestones, id];
              return { ...prev, completedMilestones: newMilestones };
            });
          }}
          onClose={() => setIsChecklistOpen(false)}
        />
      )}

      <DidYouKnowPopup 
        isOpen={isFactPopupOpen}
        onClose={() => setIsFactPopupOpen(false)}
      />

      <NewsTicker />
    </div>
  );
}
