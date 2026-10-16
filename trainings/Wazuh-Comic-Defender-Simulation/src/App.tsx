import React, { useState } from 'react';
import { SIMULATION_DATA } from './data/chapters';
import { ComicPanel } from './components/ComicPanel';
import { Terminal } from './components/Terminal';
import { Quiz } from './components/Quiz';
import { Dashboard } from './components/Dashboard';
import { MultiStepDashboard } from './components/MultiStepDashboard';
import { HandbookModal } from './components/HandbookModal';
import { AchievementsModal } from './components/AchievementsModal';
import { ProgressSidebar } from './components/ProgressSidebar';
import { ThoughtBubble } from './components/ThoughtBubble';
import { ComicLoadingScreen } from './components/ComicLoadingScreen';
import { ArrowRight, ArrowLeft, ShieldAlert, BookOpen, Award, Map as MapIcon, Menu } from 'lucide-react';

export default function App() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isHandbookOpen, setIsHandbookOpen] = useState(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [hasErrorCurrentChapter, setHasErrorCurrentChapter] = useState(false);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [transitioningToChapter, setTransitioningToChapter] = useState<number | null>(null);
  const [difficulty, setDifficulty] = useState<'easy'|'normal'|'hard'>('normal');
  const [globalScore, setGlobalScore] = useState(0);
  const [taskScores, setTaskScores] = useState<Record<string, { attempts: number; completed: boolean }>>({});
  
  const currentChapter = SIMULATION_DATA[chapterIndex];
  const currentScene = currentChapter?.scenes[sceneIndex];

  const handleTaskSuccess = (basePoints = 100) => {
    if (!currentScene) return;
    const sceneId = currentScene.id;
    setTaskScores(prev => {
      if (prev[sceneId]?.completed) return prev;
      
      const errors = prev[sceneId]?.attempts || 0;
      let multiplier = 1;
      if (difficulty === 'hard') multiplier = 1.5;
      else if (difficulty === 'easy') multiplier = 0.5;

      const earned = Math.max(0, (basePoints * multiplier) - (errors * 25));
      setGlobalScore(s => s + Math.floor(earned));
      
      return { ...prev, [sceneId]: { attempts: errors, completed: true } };
    });
    handleNext();
  };

  const handleTaskError = () => {
    if (!currentScene) return;
    const sceneId = currentScene.id;
    setTaskScores(prev => {
      if (prev[sceneId]?.completed) return prev;
      return { ...prev, [sceneId]: { attempts: (prev[sceneId]?.attempts || 0) + 1, completed: false } };
    });
    setHasErrorCurrentChapter(true);
  };

  const handleNext = () => {
    if (sceneIndex < currentChapter.scenes.length - 1) {
      setSceneIndex(sceneIndex + 1);
    } else {
      if (!hasErrorCurrentChapter && !achievements.includes(currentChapter.id)) {
        setAchievements((prev) => [...prev, currentChapter.id]);
      }
      setHasErrorCurrentChapter(false);
      
      const nextIndex = chapterIndex + 1;
      if (nextIndex < SIMULATION_DATA.length) {
        setTransitioningToChapter(nextIndex);
      } else {
        setChapterIndex(nextIndex);
        setSceneIndex(0);
      }
    }
  };

  const handlePrev = () => {
    if (sceneIndex > 0) {
      setSceneIndex(sceneIndex - 1);
    } else if (chapterIndex > 0) {
      const prevIndex = chapterIndex - 1;
      setTransitioningToChapter(prevIndex);
    }
  };

  const handleTransitionComplete = () => {
    if (transitioningToChapter !== null) {
      setChapterIndex(transitioningToChapter);
      if (transitioningToChapter > chapterIndex) {
        setSceneIndex(0);
      } else {
        setSceneIndex(SIMULATION_DATA[transitioningToChapter].scenes.length - 1);
      }
      setTransitioningToChapter(null);
    }
  };

  if (transitioningToChapter !== null) {
    return (
      <ComicLoadingScreen 
        chapterTitle={SIMULATION_DATA[transitioningToChapter].title}
        onComplete={handleTransitionComplete}
      />
    );
  }

  if (!currentScene) {
    return (
      <div className="h-screen w-screen bg-[#FFF9E6] flex flex-col items-center justify-center p-8 font-sans border-[8px] md:border-[12px] border-black">
        <div className="bg-white border-8 border-black p-12 shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] text-center max-w-2xl relative">
          <div className="absolute -top-4 -right-4 bg-[#FF3E3E] text-white border-4 border-black px-4 py-2 rotate-3 font-black text-xl tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            VICTORY!
          </div>
          <ShieldAlert size={80} className="mx-auto mb-6 text-black" />
          <h1 className="text-5xl font-black uppercase mb-4 tracking-tighter bg-[#00D1FF] inline-block px-4 py-2 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -rotate-1">Simulation Complete!</h1>
          <p className="text-xl font-bold mb-8 mt-8">You have successfully completed the Wazuh Defender Simulation. The network is secure, and NullByte is vanquished!</p>
          <button 
            onClick={() => { setChapterIndex(0); setSceneIndex(0); }}
            className="px-8 py-4 bg-[#FFD600] border-4 border-black font-black uppercase text-2xl hover:bg-yellow-400 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-transform shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  const isInteractive = currentScene.viewType !== 'comic';

  return (
    <div className="h-screen w-screen bg-[#FFF9E6] flex flex-col font-sans overflow-hidden border-[8px] md:border-[12px] border-black">
      
      {/* Header */}
      <header className="h-auto md:h-16 bg-[#FF3E3E] border-b-8 border-black flex flex-col md:flex-row items-center justify-between p-4 md:px-6 md:py-0 gap-4 md:gap-0 z-10">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="bg-white border-4 border-black p-2 hover:bg-gray-200 transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none mr-2"
          >
            <Menu size={24} className="text-black" />
          </button>
          <div className="bg-white border-4 border-black px-4 py-1 -rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h1 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter">Wazuh: Cyber Guardian</h1>
          </div>
          <div className="text-white font-bold uppercase text-xs md:text-sm tracking-widest text-center">
            {currentChapter.title}
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="bg-[#00D1FF] border-4 border-black px-3 py-1 flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <span className="font-black text-black">SCENE</span>
            <div className="font-black text-black">
              {sceneIndex + 1} / {currentChapter.scenes.length}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        <ProgressSidebar currentChapterIndex={chapterIndex} isOpen={isSidebarOpen} score={globalScore} />
        
        <main className="flex-1 flex flex-col p-4 md:p-6 overflow-y-auto overflow-x-hidden">
          <div key={`${chapterIndex}-${sceneIndex}`} className="flex-1 w-full max-w-6xl mx-auto flex flex-col justify-center animate-page-turn">
            {currentScene.viewType === 'comic' && (
              <div className="w-full">
                {currentScene.panels?.map(panel => (
                  <ComicPanel 
                    key={panel.id} 
                    panel={panel} 
                    onChoiceSelect={(mod) => mod && setDifficulty(mod)}
                  />
                ))}
              </div>
            )}

            {currentScene.viewType === 'terminal' && currentScene.terminal && (
              <Terminal key={currentScene.id} task={currentScene.terminal} onSuccess={() => handleTaskSuccess(150)} onError={handleTaskError} difficulty={difficulty} />
            )}

            {currentScene.viewType === 'quiz' && currentScene.quiz && (
              <Quiz key={currentScene.id} quiz={currentScene.quiz} onSuccess={() => handleTaskSuccess(100)} onError={handleTaskError} />
            )}

            {currentScene.viewType === 'dashboard' && currentScene.dashboard && (
              <Dashboard key={currentScene.id} task={currentScene.dashboard} onSuccess={() => handleTaskSuccess(200)} onError={handleTaskError} difficulty={difficulty} />
            )}

            {currentScene.viewType === 'multi-step-dashboard' && currentScene.multiStepDashboard && (
              <MultiStepDashboard key={currentScene.id} task={currentScene.multiStepDashboard} onSuccess={() => handleTaskSuccess(300)} onError={handleTaskError} difficulty={difficulty} />
            )}
          </div>
        </main>
      </div>

      {/* Navigation Footer */}
      <footer className="h-auto md:h-16 bg-black flex flex-col md:flex-row items-center justify-between p-4 gap-4 z-10 border-t-8 border-black">
        <div className="flex gap-4 md:gap-8 order-2 md:order-1 flex-wrap justify-center">
          <div className="flex items-center gap-2 hidden md:flex">
            <div className="w-3 h-3 bg-red-500 border border-white"></div>
            <span className="text-white text-[10px] font-bold uppercase tracking-widest">{currentChapter.title}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#00FF41] border border-white"></div>
            <span className="text-white text-[10px] font-bold uppercase tracking-widest">Status: Interactive Simulation</span>
          </div>
          <button 
            onClick={() => setIsHandbookOpen(true)}
            className="hover-pop flex items-center gap-2 bg-[#00D1FF] border-2 border-white px-2 py-1 hover:bg-blue-400 transition-colors"
          >
            <BookOpen size={14} className="text-black" />
            <span className="text-black text-[10px] font-black uppercase tracking-widest">Handbook</span>
          </button>
          <button 
            onClick={() => setIsAchievementsOpen(true)}
            className="hover-pop flex items-center gap-2 bg-[#FFD600] border-2 border-white px-2 py-1 hover:bg-yellow-400 transition-colors"
          >
            <Award size={14} className="text-black" />
            <span className="text-black text-[10px] font-black uppercase tracking-widest">Achievements</span>
          </button>
        </div>

        <div className="flex gap-4 order-1 md:order-2">
          <button 
            onClick={handlePrev}
            disabled={chapterIndex === 0 && sceneIndex === 0}
            className="hover-pop flex items-center gap-2 px-4 py-2 bg-white text-black border-4 border-black font-black uppercase hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none text-xs md:text-sm"
          >
            <ArrowLeft size={16} /> Prev
          </button>
          
          <button 
            onClick={handleNext}
            className={`hover-pop flex items-center gap-2 px-4 py-2 bg-[#FFD600] text-black border-4 border-black font-black uppercase hover:bg-yellow-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none text-xs md:text-sm ${isInteractive ? 'opacity-50' : ''}`}
            title={isInteractive ? "Complete the task to proceed automatically" : "Next Scene"}
          >
            {isInteractive ? 'Skip' : 'Next'} <ArrowRight size={16} />
          </button>
        </div>
      </footer>

      {isHandbookOpen && <HandbookModal onClose={() => setIsHandbookOpen(false)} />}
      {isAchievementsOpen && <AchievementsModal onClose={() => setIsAchievementsOpen(false)} achievements={achievements} />}
      <ThoughtBubble />
    </div>
  );
}
