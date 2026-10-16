import { useState, useEffect } from 'react';
import { courseChapters, simulationTickets } from './data/courseData';
import { ComicPanel } from './components/ComicPanel';
import { QuizPanel } from './components/QuizPanel';
import { SimulationArena } from './components/SimulationArena';
import { BadgeSystem } from './components/BadgeSystem';
import { CodexModal } from './components/CodexModal';
import { Shield, Volume2, VolumeX, Book, Zap, Lock, Key } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSound } from './hooks/useSound';

type GameState = 'INTRO' | 'STORY' | 'SIMULATION' | 'OUTRO';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('INTRO');
  const [chapterIdx, setChapterIdx] = useState(0);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [dialogueIdx, setDialogueIdx] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  
  const [xp, setXp] = useState(0);
  const [highScoreXp, setHighScoreXp] = useState(0);
  const [completedActions, setCompletedActions] = useState(0);
  const [shiftMinutes, setShiftMinutes] = useState(0);
  const [finalScore, setFinalScore] = useState(0);
  const [xpPopups, setXpPopups] = useState<{ id: number, amount: number }[]>([]);
  const [ticketResults, setTicketResults] = useState<{ id: string, correct: boolean }[]>([]);
  const [isCodexOpen, setIsCodexOpen] = useState(false);
  
  const { playBlip, playVictory, isMuted, toggleMute } = useSound();

  useEffect(() => {
    const saved = localStorage.getItem('rbac-high-score');
    if (saved) {
      setHighScoreXp(parseInt(saved, 10));
    }
  }, []);

  const saveHighScore = (currentXp: number) => {
    if (currentXp > highScoreXp) {
      setHighScoreXp(currentXp);
      localStorage.setItem('rbac-high-score', currentXp.toString());
    }
  };

  // Total actions roughly: 37 story actions + 25 tickets = 62. We'll use 62 for progress.
  const progressPercent = Math.min(100, Math.round((completedActions / 62) * 100));

  const addXp = (amount: number) => {
    if (amount === 0) return;
    setXp(x => x + amount);
    if (amount > 0) {
      const id = Date.now() + Math.random();
      setXpPopups(prev => [...prev, { id, amount }]);
      setTimeout(() => {
        setXpPopups(prev => prev.filter(p => p.id !== id));
      }, 1500);
    }
  };

  const startStory = () => {
    playBlip();
    setGameState('STORY');
  };

  const handleNextDialogue = (earnedXp: number = 10) => {
    addXp(earnedXp);
    setCompletedActions(c => c + 1);
    const currentChapter = courseChapters[chapterIdx];
    const currentScene = currentChapter.scenes[sceneIdx];

    if (dialogueIdx < currentScene.dialogues.length - 1) {
      setDialogueIdx(d => d + 1);
    } else if (currentScene.quiz && !showQuiz) {
      setShowQuiz(true);
    } else {
      // Move to next scene or chapter
      setShowQuiz(false);
      setDialogueIdx(0);
      
      if (sceneIdx < currentChapter.scenes.length - 1) {
        setSceneIdx(s => s + 1);
      } else if (chapterIdx < courseChapters.length - 1) {
        setChapterIdx(c => c + 1);
        setSceneIdx(0);
      } else {
        // Story finished, go to simulation
        setGameState('SIMULATION');
      }
    }
  };

  const handleQuizComplete = (earnedXp: number) => {
    addXp(earnedXp);
    setCompletedActions(c => c + 1);
    // Call handleNextDialogue but pass 0 XP so we don't double count
    handleNextDialogue(0);
  };

  const handleTicketComplete = (earnedXp: number, ticketIdx: number, isCorrect: boolean, id: string) => {
    addXp(earnedXp);
    setCompletedActions(c => c + 1);
    setShiftMinutes(Math.round((ticketIdx + 1) * 3)); // 25 tickets * 3 mins = 75 mins total
    setTicketResults(prev => [...prev, { id, correct: isCorrect }]);
  };

  const handleUseHint = (cost: number) => {
    addXp(-cost); // Deduct XP
  };

  const handleSimulationFinish = (score: number) => {
    setFinalScore(score);
    saveHighScore(xp);
    setGameState('OUTRO');
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center relative overflow-hidden">
      <CodexModal isOpen={isCodexOpen} onClose={() => setIsCodexOpen(false)} />
      
      {/* XP Popups */}
      <AnimatePresence>
        {xpPopups.map(popup => (
          <motion.div
            key={popup.id}
            initial={{ opacity: 0, y: 0, scale: 0.5 }}
            animate={{ opacity: 1, y: -100, scale: 1.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="fixed top-1/3 left-1/2 -translate-x-1/2 text-6xl font-bangers text-[#4ECDC4] drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] z-50 pointer-events-none tracking-wider"
          >
            +{popup.amount} XP!
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Header */}
      <header className="w-full max-w-6xl flex justify-between items-center mb-8 bg-[#FFD93D] border-[4px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] p-4">
        <div className="flex items-center gap-4">
          <div className="bg-white text-black px-4 py-2 rotate-[-2deg] font-bangers text-3xl md:text-4xl tracking-wider shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] border-[4px] border-black flex items-center gap-3 hover:scale-105 transition-transform cursor-default">
            <Shield className="text-[#FF6B6B]" size={32} /> 
            <span>RBAC UNLEASHED!</span>
          </div>
          <div className="hidden md:flex flex-col ml-2">
            <span className="text-[10px] font-bold uppercase tracking-widest">
              Phase: {gameState}
            </span>
            <span className="text-xs font-medium">NIST SP 800-162 / 800-53 R5 COMPLIANT</span>
          </div>
        </div>
        
        {gameState !== 'INTRO' && <BadgeSystem xp={xp} />}

        <div className="flex gap-4 items-center">
          {gameState !== 'INTRO' && (
            <button 
              onClick={() => { playBlip(); setIsCodexOpen(true); }}
              className="p-2 border-2 border-black hover:bg-[#4ECDC4] bg-white transition-colors shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center gap-2 font-bold text-sm"
              title="Open Codex"
            >
              <Book size={16} /> <span className="hidden sm:inline">Codex</span>
            </button>
          )}

          <button 
            onClick={toggleMute} 
            className="p-2 border-2 border-black hover:bg-white bg-gray-100 transition-colors shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            title={isMuted ? "Unmute Sound" : "Mute Sound"}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold uppercase">XP GAINED</span>
            <span className="text-xl font-black font-mono">{xp.toLocaleString()}</span>
          </div>
          {highScoreXp > 0 && (
             <div className="hidden lg:flex flex-col items-end ml-4 text-gray-500">
               <span className="text-[10px] font-bold uppercase">HIGH SCORE</span>
               <span className="text-sm font-black font-mono">{highScoreXp.toLocaleString()}</span>
             </div>
          )}
          <div className="w-48 h-8 bg-white border-2 border-black relative overflow-hidden hidden xl:block ml-4">
            <div className="absolute top-0 left-0 h-full bg-[#FF6B6B] border-r-2 border-black" style={{ width: `${progressPercent}%`, transition: 'width 0.5s ease-out' }}></div>
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold z-10">
              PROGRESS: {progressPercent}% {gameState === 'SIMULATION' ? `(${shiftMinutes}/75 MIN)` : ''}
            </span>
          </div>
        </div>
      </header>

      <main className="w-full max-w-6xl flex-1 flex flex-col justify-center relative">
        <AnimatePresence mode="wait">
          
          {gameState === 'INTRO' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.9 }}
              className="bg-white border-[8px] border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] max-w-4xl mx-auto w-full relative overflow-hidden"
            >
              {/* Comic Book Header Banner */}
              <div className="bg-[#FF6B6B] border-b-[6px] border-black p-2 md:p-3 flex justify-between items-center text-white font-bangers">
                <div className="flex items-center gap-2 md:gap-4">
                  <div className="bg-white text-black px-2 border-2 border-black rotate-[-3deg] text-lg md:text-2xl">ISSUE #1</div>
                  <span className="text-xl md:text-3xl tracking-widest drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">OFFICIAL CYBERSECURITY TRAINING</span>
                </div>
                <div className="flex gap-1 hidden sm:flex">
                   <div className="w-12 h-16 border-2 border-black bg-white flex flex-col justify-between p-1 text-black text-[8px] font-black text-center">
                     <span>APPROVED</span>
                     <Shield className="mx-auto" size={16} />
                     <span>BY NIST</span>
                   </div>
                </div>
              </div>

              {/* Main Cover Area */}
              <div className="p-6 md:p-12 flex flex-col items-center bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIyIiBmaWxsPSJyZ2JhKDAsMCwwLDAuMSkiLz4KPC9zdmc+')]">
                
                {/* Title */}
                <div className="relative text-center mb-8 w-full mt-4">
                  <motion.div 
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                    className="absolute -top-8 -left-2 md:-left-8 bg-[#FFD93D] border-[4px] border-black text-black px-4 py-2 font-bangers text-2xl md:text-4xl rotate-[-10deg] shadow-[4px_4px_0px_rgba(0,0,0,1)] z-10"
                  >
                    FEATURING ABAC!
                  </motion.div>
                  
                  <h1 className="text-6xl md:text-8xl font-bangers tracking-wider text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]" style={{ WebkitTextStroke: '2px black' }}>
                    OPERATION:
                  </h1>
                  <h2 className="text-6xl md:text-9xl font-bangers tracking-wider text-[#4ECDC4] drop-shadow-[6px_6px_0px_rgba(0,0,0,1)] -mt-2 md:-mt-6" style={{ WebkitTextStroke: '3px black' }}>
                    ZERO TRUST
                  </h2>
                </div>

                {/* Hero Graphic */}
                <div className="relative w-48 h-48 md:w-64 md:h-64 mb-10 flex justify-center items-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-[8px] border-dashed border-gray-400 rounded-full"
                  />
                  <div className="absolute inset-4 bg-[#FFD93D] border-[6px] border-black rounded-full shadow-[8px_8px_0px_rgba(0,0,0,1)]"></div>
                  <Shield className="w-24 h-24 md:w-32 md:h-32 text-black z-10" fill="#FF6B6B" strokeWidth={1.5} />
                  
                  {/* Action lines/icons */}
                  <Zap className="absolute top-2 right-2 md:top-4 md:right-4 text-black w-10 h-10 md:w-12 md:h-12 z-20" fill="#4ECDC4" />
                  <Lock className="absolute bottom-6 left-2 md:bottom-8 md:left-4 text-black w-8 h-8 md:w-10 md:h-10 z-20" fill="white" />
                  <Key className="absolute bottom-2 right-6 md:bottom-4 md:right-8 text-black w-10 h-10 md:w-14 md:h-14 z-20" fill="white" />
                </div>

                {/* Description */}
                <div className="bg-white border-[4px] border-black p-4 md:p-6 mb-10 max-w-2xl text-center shadow-[8px_8px_0px_rgba(0,0,0,1)] relative">
                  <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#FF6B6B] rounded-full border-2 border-black hidden md:block" />
                  <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-[#4ECDC4] rounded-full border-2 border-black hidden md:block" />
                  
                  <p className="font-comic text-lg md:text-2xl font-bold leading-relaxed text-gray-800">
                    Learn the secrets of <span className="text-[#FF6B6B] uppercase font-black">Role-Based Access Control</span> (NIST SP 800-162 / 800-53). 
                    Stop hackers, enforce Separation of Duties, and secure CyberCorp!
                  </p>
                </div>

                {/* Start Button */}
                <motion.button 
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startStory} 
                  className="bg-[#FF6B6B] text-white border-[6px] border-black text-4xl md:text-5xl font-bangers px-12 py-4 tracking-widest shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:bg-[#4ECDC4] hover:text-black transition-colors"
                >
                  START TRAINING
                </motion.button>
              </div>
            </motion.div>
          )}

          {gameState === 'STORY' && (
            <motion.div 
              key={`story-${chapterIdx}-${sceneIdx}-${showQuiz ? 'quiz' : dialogueIdx}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="w-full"
            >
              {!showQuiz ? (
                <ComicPanel 
                  dialogue={courseChapters[chapterIdx].scenes[sceneIdx].dialogues[dialogueIdx]} 
                  onNext={() => handleNextDialogue(10)} 
                />
              ) : (
                <QuizPanel 
                  quiz={courseChapters[chapterIdx].scenes[sceneIdx].quiz!} 
                  onComplete={handleQuizComplete} 
                />
              )}
            </motion.div>
          )}

          {gameState === 'SIMULATION' && (
            <motion.div
              key="simulation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full"
            >
              <SimulationArena onFinish={handleSimulationFinish} onTicketComplete={handleTicketComplete} onUseHint={handleUseHint} />
            </motion.div>
          )}

          {gameState === 'OUTRO' && (
            <motion.div 
              key="outro"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center bg-white comic-panel max-w-4xl mx-auto border-[#4ECDC4] border-[8px] w-full"
            >
              <h2 className="text-6xl text-[#4ECDC4] mb-6 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">MISSION ACCOMPLISHED!</h2>
              
              <div className="grid grid-cols-3 gap-4 mb-6 bg-gray-100 p-4 border-4 border-black">
                <div className="flex flex-col items-center">
                  <span className="text-sm font-bold uppercase text-gray-600">Total XP</span>
                  <span className="text-4xl font-black font-mono text-[#FFD93D] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">{xp.toLocaleString()}</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-sm font-bold uppercase text-gray-600">Tickets Cleared</span>
                  <span className="text-4xl font-black font-mono text-[#4ECDC4] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">25 / 25</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-sm font-bold uppercase text-gray-600">Accuracy</span>
                  <span className="text-4xl font-black font-mono text-[#FF6B6B] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">{Math.round((finalScore / 25) * 100)}%</span>
                </div>
              </div>
              
              <div className="mb-8 text-left bg-white border-4 border-black p-4 max-h-[400px] overflow-y-auto custom-scrollbar flex flex-col gap-4">
                <h3 className="font-bangers text-2xl border-b-2 border-black pb-2">After Action Report (AAR)</h3>
                
                {ticketResults.filter(t => !t.correct).length > 0 && (
                  <div className="bg-red-50 p-4 border-2 border-red-500 mb-4">
                    <h4 className="font-bold text-red-600 mb-2">Areas for Improvement (Failed Tickets):</h4>
                    <div className="flex flex-col gap-3">
                      {ticketResults.map((t, idx) => {
                        if (t.correct) return null;
                        const ticketData = simulationTickets.find(ticket => ticket.id === t.id);
                        return (
                          <div key={idx} className="bg-white p-3 border border-red-200 shadow-sm text-sm">
                            <span className="font-bold block mb-1">Ticket #{idx + 1} ({t.id}): {ticketData?.context}</span>
                            <span className="text-gray-700 italic">" {ticketData?.explanation} "</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ticketResults.map((t, idx) => (
                    <div key={idx} className={`p-2 border-l-4 ${t.correct ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'} flex justify-between items-center`}>
                      <span className="font-mono text-sm font-bold">Ticket #{idx + 1} ({t.id})</span>
                      <span className={`text-xs font-black uppercase ${t.correct ? 'text-green-600' : 'text-red-600'}`}>
                        {t.correct ? 'SUCCESS' : 'FAILED'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="font-comic text-2xl font-bold mb-8">

                You are now a certified NIST RBAC Defender. You mastered Core RBAC, Hierarchies, Static and Dynamic Separation of Duties, and even got a glimpse of ABAC!
              </p>
              <button onClick={() => window.location.reload()} className="comic-button text-3xl">
                PLAY AGAIN
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}
