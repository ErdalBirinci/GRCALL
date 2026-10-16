import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Shield, AlertTriangle, CheckCircle2, RotateCcw, Play, Award, History, X, Save, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { gameData } from './data';
import { ComicPanel } from './components/ComicPanel';
import { SpeechBubble } from './components/SpeechBubble';
import { ChoiceButton } from './components/ChoiceButton';
import { Score, Choice, GameState, Scene } from './types';

// Initial state
const initialState: GameState = {
  status: 'intro',
  chapterIndex: 0,
  sceneId: gameData.chapters[0].startSceneId,
  score: { security: 100, compliance: 100 },
  lastChoice: null,
  history: []
};

export default function App() {
  const [state, setState] = useState<GameState>(initialState);
  const [scoreDiff, setScoreDiff] = useState<Score | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  
  // Timer for urgent scenes
  const [timeLeft, setTimeLeft] = useState<number>(15);

  const currentChapter = gameData.chapters[state.chapterIndex];
  const currentScene = currentChapter?.scenes[state.sceneId];

  // Load state from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('ceo-game-save');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setState(parsed);
      } catch (e) {
        console.error("Failed to load save", e);
      }
    }
  }, []);

  // Save state whenever it changes
  useEffect(() => {
    if (state.status !== 'intro') {
      localStorage.setItem('ceo-game-save', JSON.stringify(state));
    }
  }, [state]);

  const updateState = (updates: Partial<GameState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (state.status === 'playing' && currentScene && !showHistory) {
        const key = parseInt(e.key);
        if (key > 0 && key <= currentScene.choices.length) {
          handleChoice(currentScene.choices[key - 1]);
        }
      }
      if (state.status === 'feedback' && e.key === 'Enter') {
        proceedFromFeedback();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.status, currentScene, showHistory]);

  // Timer logic for urgent scenes
  useEffect(() => {
    let timer: number;
    if (state.status === 'playing' && currentScene?.isUrgent) {
      setTimeLeft(15);
      timer = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            // Time out penalty - pick worst choice or generic failure
            handleChoice({
              id: 'timeout',
              text: 'Time out!',
              nextSceneId: currentScene.choices[0].nextSceneId, // just progress
              scoreChange: { security: -10, compliance: -10 },
              feedback: 'You froze under pressure! Hackers exploit hesitation.'
            });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [state.status, currentScene?.id]);

  const handleChoice = (choice: Choice) => {
    const nextSec = Math.max(0, Math.min(100, state.score.security + choice.scoreChange.security));
    const nextComp = Math.max(0, Math.min(100, state.score.compliance + choice.scoreChange.compliance));
    
    setScoreDiff(choice.scoreChange);
    setTimeout(() => setScoreDiff(null), 1500);

    const newHistory = [...state.history, { character: currentScene.character, text: currentScene.dialogue }];

    updateState({
      status: 'feedback',
      score: { security: nextSec, compliance: nextComp },
      lastChoice: choice,
      history: newHistory
    });
  };

  const proceedFromFeedback = () => {
    if (!state.lastChoice) return;
    const nextScene = currentChapter.scenes[state.lastChoice.nextSceneId];
    
    if (nextScene) {
      if (nextScene.isEndNode) {
        if (nextScene.endType === 'failure') {
          updateState({ status: 'game_over', sceneId: nextScene.id });
        } else {
          updateState({ status: 'chapter_summary', sceneId: nextScene.id });
        }
      } else {
        updateState({ status: 'playing', sceneId: nextScene.id, lastChoice: null });
      }
    }
  };

  const nextChapter = () => {
    if (state.chapterIndex < gameData.chapters.length - 1) {
      const nextIndex = state.chapterIndex + 1;
      updateState({
        chapterIndex: nextIndex,
        sceneId: gameData.chapters[nextIndex].startSceneId,
        status: 'splash',
        lastChoice: null,
        history: []
      });
    } else {
      updateState({ status: 'victory' });
    }
  };

  const restartChapter = () => {
    updateState({
      sceneId: currentChapter.startSceneId,
      status: 'playing',
      lastChoice: null,
      history: [],
      score: { security: 100, compliance: 100 } // Give them a reset score for the chapter retry
    });
  };

  const restartGame = () => {
    localStorage.removeItem('ceo-game-save');
    setState(initialState);
  };

  const ScoreBar = ({ label, value, icon, colorClass, barColor }: { label: string, value: number, icon: React.ReactNode, colorClass: string, barColor: string }) => (
    <div className="flex-1 bg-white border-4 border-black rounded-xl p-3 comic-shadow flex flex-col gap-2">
      <div className="flex items-center justify-between font-sans font-bold">
        <div className="flex items-center gap-2">
          {icon}
          <span className="uppercase tracking-wide">{label}</span>
        </div>
        <span className={`text-xl font-black ${colorClass}`}>{value}%</span>
      </div>
      <div className="w-full bg-gray-200 border-2 border-black h-4 rounded-full overflow-hidden">
        <motion.div 
          className={`h-full border-r-2 border-black ${barColor}`} 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ type: "spring", bounce: 0, duration: 1 }}
        />
      </div>
    </div>
  );

  const ScoreBoard = () => (
    <div className="flex flex-col md:flex-row gap-4 mb-8 mt-4 relative z-10">
      <ScoreBar 
        label="Security" 
        value={state.score.security} 
        icon={<Shield className="text-blue-600" />} 
        colorClass={state.score.security < 50 ? 'text-red-600' : 'text-green-600'}
        barColor={state.score.security < 50 ? 'bg-red-400' : 'bg-green-400'}
      />
      {scoreDiff && scoreDiff.security !== 0 && (
        <div className={`absolute top-0 left-1/4 -translate-x-1/2 text-3xl font-display animate-float-up z-50 drop-shadow-md ${scoreDiff.security > 0 ? 'text-green-500' : 'text-red-500'}`}>
          {scoreDiff.security > 0 ? '+' : ''}{scoreDiff.security}
        </div>
      )}
      
      <ScoreBar 
        label="Compliance" 
        value={state.score.compliance} 
        icon={<CheckCircle2 className="text-purple-600" />} 
        colorClass={state.score.compliance < 50 ? 'text-red-600' : 'text-green-600'}
        barColor={state.score.compliance < 50 ? 'bg-red-400' : 'bg-green-400'}
      />
      {scoreDiff && scoreDiff.compliance !== 0 && (
        <div className={`absolute top-0 right-1/4 translate-x-1/2 text-3xl font-display animate-float-up z-50 drop-shadow-md ${scoreDiff.compliance > 0 ? 'text-green-500' : 'text-red-500'}`}>
          {scoreDiff.compliance > 0 ? '+' : ''}{scoreDiff.compliance}
        </div>
      )}

      <div className="flex justify-center md:justify-end gap-2 shrink-0 self-center">
        <motion.button whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.9 }} onClick={() => setShowHistory(true)} className="bg-white border-4 border-black p-3 rounded-xl comic-shadow hover:bg-gray-100 transition-colors" title="View History">
          <History size={24} />
        </motion.button>
        <motion.button whileHover={{ scale: 1.1, rotate: -5 }} whileTap={{ scale: 0.9 }} onClick={restartGame} className="bg-white border-4 border-black p-3 rounded-xl comic-shadow hover:bg-red-100 text-red-600 transition-colors" title="Reset Game">
          <Trash2 size={24} />
        </motion.button>
      </div>
    </div>
  );

  const ProgressBar = () => (
    <div className="w-full bg-white border-4 border-black h-8 rounded-full mb-6 relative overflow-hidden comic-shadow-sm">
      <div 
        className="h-full bg-yellow-400 border-r-4 border-black transition-all duration-500 ease-out"
        style={{ width: `${((state.chapterIndex + 1) / gameData.chapters.length) * 100}%` }}
      />
      <div className="absolute inset-0 flex items-center justify-center font-display tracking-widest text-lg drop-shadow-sm text-white" style={{ textShadow: '1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000' }}>
        CHAPTER {state.chapterIndex + 1} OF {gameData.chapters.length}
      </div>
    </div>
  );

  // Background color logic
  let bgClass = 'bg-slate-200 bg-halftone';
  if (state.status === 'game_over') bgClass = 'bg-halftone-danger';
  if (state.status === 'victory' || state.status === 'chapter_summary') bgClass = 'bg-halftone-success';
  if (state.status === 'intro' || state.status === 'splash') bgClass = 'bg-blue-300 bg-halftone';
  if (state.status === 'feedback' && state.lastChoice && (state.lastChoice.scoreChange.security < 0 || state.lastChoice.scoreChange.compliance < 0)) bgClass = 'bg-halftone-warning';

  return (
    <div className={`min-h-screen font-sans selection:bg-yellow-300 p-4 md:p-8 transition-colors duration-500 ${bgClass}`}>
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
        
        {state.status === 'intro' && (
          <motion.div 
            key="intro"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="comic-border-lg comic-shadow-lg bg-white rounded-2xl p-10 text-center max-w-2xl mx-auto mt-12 relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-300 rounded-full border-8 border-black transform rotate-12 opacity-50 z-0"></div>
            
            <h1 className="relative z-10 text-5xl md:text-7xl font-display tracking-wider text-white mb-4 leading-none" style={{ textShadow: '4px 4px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000' }}>
              THE CEO'S<br/>URGENT REQUEST
            </h1>
            <p className="relative z-10 text-xl font-display tracking-wider bg-black text-yellow-300 inline-block px-6 py-2 transform -rotate-2 mb-8 shadow-[4px_4px_0_0_#FCD34D]">
              Interactive Security Simulation
            </p>
            
            <div className="relative z-10 text-xl font-sans font-bold text-gray-800 mb-8 leading-relaxed text-left border-l-4 border-black pl-4">
              <p className="mb-4">You are a crucial member of Finance Operations.</p>
              <p>Cybercriminals are using AI deepfake audio and BEC (Business Email Compromise) to steal funds.</p>
              <p className="text-red-600">Can you spot the fakes and protect the company?</p>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => updateState({ status: 'splash' })}
              className="relative z-10 bg-green-400 border-4 border-black px-10 py-5 text-2xl font-display tracking-widest rounded-xl comic-shadow hover:bg-green-300 transition-colors flex items-center gap-3 mx-auto"
            >
              <Play fill="currentColor" size={28} />
              START MISSION
            </motion.button>
          </motion.div>
        )}

        {state.status === 'splash' && (
          <motion.div 
            key="splash"
            initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 1.2, opacity: 0, rotate: 5 }}
            className="comic-border-lg comic-shadow-lg bg-yellow-300 rounded-2xl p-16 text-center max-w-3xl mx-auto mt-20 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-starburst bg-yellow-400 z-0 scale-150 animate-pulse-fast opacity-50"></div>
            
            <h2 className="relative z-10 text-3xl font-display tracking-widest bg-black text-white px-6 py-2 transform rotate-2 mb-6 comic-shadow-sm">
              CHAPTER {state.chapterIndex + 1}
            </h2>
            <h1 className="relative z-10 text-5xl md:text-6xl font-display tracking-wider text-black mb-8 uppercase leading-tight bg-yellow-300 border-4 border-black px-6 py-4 rounded-xl comic-shadow">
              {currentChapter.title}
            </h1>
            <p className="relative z-10 text-2xl font-sans font-bold text-gray-800 bg-white border-4 border-black p-6 comic-shadow transform -rotate-1 max-w-xl">
              {currentChapter.description}
            </p>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => updateState({ status: 'playing' })}
              className="relative z-10 mt-12 bg-white border-4 border-black px-10 py-5 text-2xl font-display tracking-widest rounded-xl comic-shadow hover:bg-gray-100 transition-colors flex items-center gap-3 mx-auto"
            >
              ENTER SCENE <ArrowRight strokeWidth={4} />
            </motion.button>
          </motion.div>
        )}

        {['playing', 'feedback', 'chapter_summary', 'game_over'].includes(state.status) && (
          <motion.div key="gameplay-ui" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10">
            <ProgressBar />
            <ScoreBoard />
          </motion.div>
        )}

        {state.status === 'playing' && currentScene && (
          <motion.div 
            key={`scene-${currentScene.id}`}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className="relative z-10"
          >
            
            {currentScene.isUrgent && (
              <div className="bg-red-500 text-white font-display text-3xl text-center py-3 border-4 border-black mb-8 comic-shadow flex items-center justify-center gap-4 animate-pulse-fast rounded-xl tracking-wider">
                <AlertTriangle size={32} />
                TIME PRESSURE: {timeLeft} SECONDS!
                <AlertTriangle size={32} />
              </div>
            )}

            <ComicPanel 
              character={currentScene.character} 
              isSystem={currentScene.character === 'System' || currentScene.character === 'Narrator'}
              isUrgent={currentScene.isUrgent}
            >
              {currentScene.sfx && (
                <motion.div 
                  initial={{ scale: 0 }} animate={{ scale: 1, rotate: [0, -10, 10, 0] }} 
                  className="absolute -top-16 -right-8 w-32 h-32 bg-yellow-400 starburst border-4 border-black flex items-center justify-center z-50 text-3xl font-display text-red-600 drop-shadow-[2px_2px_0_#000]"
                >
                  <div className="transform -rotate-12 px-2 text-center leading-none">{currentScene.sfx}</div>
                </motion.div>
              )}
              
              <SpeechBubble 
                text={currentScene.dialogue} 
                isThought={currentScene.character.includes('You')}
              />

              <div className="mt-10 space-y-2">
                <h3 className="font-display text-2xl tracking-wider text-gray-500 mb-6 bg-gray-100 border-4 border-black rounded-lg px-4 py-2 inline-block">WHAT DO YOU DO?</h3>
                {currentScene.choices.map((choice, idx) => (
                  <ChoiceButton
                    key={choice.id}
                    index={idx}
                    text={choice.text}
                    onClick={() => handleChoice(choice)}
                  />
                ))}
              </div>
            </ComicPanel>
          </motion.div>
        )}

        {state.status === 'feedback' && state.lastChoice && (
          <motion.div 
            key="feedback"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="comic-border-lg comic-shadow-lg bg-white rounded-2xl p-10 max-w-2xl mx-auto mt-10 relative z-20"
          >
            <h3 className="font-display text-4xl tracking-wider mb-6 flex items-center gap-3">
              {state.lastChoice.scoreChange.security < 0 || state.lastChoice.scoreChange.compliance < 0 ? (
                <><AlertTriangle className="text-red-500" size={40} /> <span className="text-red-600 bg-red-100 px-4 py-1 border-4 border-black rounded-lg transform -rotate-2">POOR CHOICE!</span></>
              ) : (
                <><CheckCircle2 className="text-green-500" size={40} /> <span className="text-green-600 bg-green-100 px-4 py-1 border-4 border-black rounded-lg transform rotate-2">GOOD MOVE!</span></>
              )}
            </h3>
            
            <div className="bg-gray-100 border-4 border-black rounded-xl p-6 mb-8 font-sans text-xl font-bold italic">
              "{state.lastChoice.text}"
            </div>

            <p className="font-sans text-2xl leading-relaxed mb-10">
              {state.lastChoice.feedback}
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={proceedFromFeedback}
              autoFocus
              className="w-full bg-blue-400 border-4 border-black px-8 py-5 text-3xl font-display tracking-widest rounded-xl comic-shadow hover:bg-blue-300 transition-colors flex justify-center items-center gap-3"
            >
              CONTINUE <ArrowRight strokeWidth={4} />
            </motion.button>
            <p className="text-center font-sans font-bold text-gray-500 mt-4 text-sm uppercase">Press Enter to continue</p>
          </motion.div>
        )}

        {state.status === 'game_over' && currentScene && (
          <motion.div 
            key="gameover"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="comic-border-lg comic-shadow-lg bg-red-100 rounded-2xl p-12 text-center max-w-2xl mx-auto mt-10 relative overflow-hidden"
          >
             <div className="absolute inset-0 diagonal-stripes-danger opacity-20 pointer-events-none"></div>

            <AlertTriangle className="w-28 h-28 text-red-600 mx-auto mb-6 drop-shadow-[4px_4px_0_#000] relative z-10" />
            <h2 className="text-6xl font-display tracking-wider text-white uppercase mb-8 relative z-10" style={{ textShadow: '4px 4px 0 #b91c1c, -2px -2px 0 #b91c1c, 2px -2px 0 #b91c1c, -2px 2px 0 #b91c1c, 2px 2px 0 #b91c1c' }}>
              CRITICAL FAILURE
            </h2>
            
            <div className="text-left relative z-10">
              <SpeechBubble text={currentScene.dialogue} />
            </div>

            <div className="mt-10 bg-white border-4 border-black p-8 rounded-xl comic-shadow text-left relative z-10">
               <h3 className="font-display text-3xl mb-4 border-b-4 border-black pb-2">INCIDENT REPORT</h3>
               <p className="font-sans font-bold text-gray-800 text-xl leading-relaxed">Your actions resulted in a severe security breach or compliance violation. Review your choices and try again.</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={restartChapter}
              className="mt-10 bg-black text-white border-4 border-black px-10 py-5 text-2xl font-display tracking-widest rounded-xl comic-shadow hover:text-red-400 transition-colors flex items-center gap-3 mx-auto relative z-10"
            >
              <RotateCcw strokeWidth={3} />
              RETRY CHAPTER
            </motion.button>
          </motion.div>
        )}

        {state.status === 'chapter_summary' && currentScene && (
          <motion.div 
            key="summary"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="comic-border-lg comic-shadow-lg bg-green-100 rounded-2xl p-12 text-center max-w-2xl mx-auto mt-10"
          >
            <CheckCircle2 className="w-28 h-28 text-green-600 mx-auto mb-6 drop-shadow-[4px_4px_0_#000]" />
            <h2 className="text-6xl font-display tracking-wider text-white uppercase mb-8" style={{ textShadow: '4px 4px 0 #15803d, -2px -2px 0 #15803d, 2px -2px 0 #15803d, -2px 2px 0 #15803d, 2px 2px 0 #15803d' }}>
              CHAPTER COMPLETE
            </h2>
            
            <div className="text-left">
              <SpeechBubble text={currentScene.dialogue} />
            </div>
            
            <div className="mt-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextChapter}
                className="bg-green-400 border-4 border-black px-12 py-5 text-3xl font-display tracking-widest rounded-xl comic-shadow hover:bg-green-300 transition-colors flex items-center gap-3 mx-auto"
              >
                NEXT CHAPTER
                <Play fill="currentColor" size={28} />
              </motion.button>
            </div>
          </motion.div>
        )}

        {state.status === 'victory' && (
          <motion.div 
            key="victory"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="comic-border-lg comic-shadow-lg bg-yellow-200 rounded-2xl p-12 text-center max-w-3xl mx-auto mt-10 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-starburst bg-yellow-300 z-0 scale-150 animate-pulse-fast opacity-50"></div>

            <Award className="w-32 h-32 text-yellow-600 mx-auto mb-6 drop-shadow-[4px_4px_0_#000] relative z-10" />
            <h2 className="text-6xl font-display tracking-wider text-white uppercase mb-8 relative z-10" style={{ textShadow: '4px 4px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000' }}>
              SIMULATION MASTERED!
            </h2>
            
            <p className="text-2xl font-sans font-bold mb-8 leading-relaxed bg-white border-4 border-black p-6 rounded-xl comic-shadow relative z-10">
              You successfully navigated the deepfake threat landscape, enforced dual-controls, and escalated incidents properly.
            </p>

            <div className="bg-white border-4 border-black p-10 rounded-xl mb-12 comic-shadow inline-block text-left w-full max-w-lg relative z-10">
              <h3 className="font-display text-4xl mb-8 text-center border-b-4 border-black pb-4">FINAL DEBRIEF</h3>
              <div className="flex justify-between items-center mb-6">
                <span className="font-sans font-bold text-2xl">Security Focus:</span>
                <span className={`font-display text-4xl ${state.score.security >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>{state.score.security}%</span>
              </div>
              <div className="flex justify-between items-center mb-8">
                <span className="font-sans font-bold text-2xl">Policy Compliance:</span>
                <span className={`font-display text-4xl ${state.score.compliance >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>{state.score.compliance}%</span>
              </div>
              
              <div className="text-lg font-sans font-bold text-black text-center bg-gray-100 border-4 border-black p-4 rounded-xl">
                {state.score.security === 100 && state.score.compliance === 100 
                  ? "Flawless run! You are a CISO's dream." 
                  : "Good job, but there's room for improvement in your protocols."}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              onClick={restartGame}
              className="relative z-10 bg-white border-4 border-black px-10 py-5 text-3xl font-display tracking-widest rounded-xl comic-shadow hover:bg-gray-100 transition-colors flex items-center gap-3 mx-auto"
            >
              <RotateCcw strokeWidth={3} />
              PLAY AGAIN
            </motion.button>
          </motion.div>
        )}
        </AnimatePresence>
      </div>

      {/* History Modal */}
      {showHistory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white border-4 border-black rounded-2xl p-8 w-full max-w-3xl max-h-[85vh] flex flex-col comic-shadow-lg"
          >
            <div className="flex justify-between items-center mb-6 border-b-4 border-black pb-4">
              <h2 className="font-display text-4xl tracking-widest">CHAPTER LOG</h2>
              <button onClick={() => setShowHistory(false)} className="hover:bg-red-100 text-black hover:text-red-600 p-2 rounded-lg border-2 border-transparent hover:border-black transition-colors">
                <X size={32} strokeWidth={3} />
              </button>
            </div>
            <div className="overflow-y-auto flex-1 space-y-6 pr-4">
              {state.history.length === 0 ? (
                <p className="text-center font-sans font-bold text-gray-500 mt-10 text-2xl">No history yet.</p>
              ) : (
                state.history.map((h, i) => (
                  <div key={i} className="bg-gray-50 border-4 border-black rounded-xl p-6 relative">
                    <span className="absolute -top-4 -left-2 font-display text-xl px-4 py-1 bg-black text-white rounded-lg border-2 border-black tracking-wider transform -rotate-2">{h.character}</span>
                    <p className="font-sans font-bold text-xl pt-2">{h.text}</p>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
