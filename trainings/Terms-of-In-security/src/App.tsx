/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, ChevronRight, RefreshCw, Layers, ShieldCheck, CheckSquare, Settings, Save, Map, SlidersHorizontal, ArrowRight, Play, AlertTriangle, FileText, BarChart3, Users, FastForward, Check, X, Timer, Info, BookOpen, Zap, Frown, Smile, Angry, HelpCircle } from 'lucide-react';
import { policies, initializeGame, validateAllAnswers } from './gameLogic';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const currentPolicy = policies[currentLevelIndex];
  
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(currentPolicy.timeLimit);
  const [gameState, setGameState] = useState<'playing' | 'level_won' | 'game_over' | 'game_won'>('playing');
  
  const [isShakeEnabled, setIsShakeEnabled] = useState(false);
  const [streak, setStreak] = useState(0);
  const [mistakesMade, setMistakesMade] = useState(0);

  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  
  const { textParts, initialPool } = useMemo(() => initializeGame(currentPolicy), [currentPolicy]);

  useEffect(() => {
    setAvailableWords(initialPool);
    setUserAnswers({});
    setSelectedWord(null);
    setTimeLeft(currentPolicy.timeLimit);
    setGameState('playing');
    setMistakesMade(0);
  }, [currentPolicy, initialPool]);

  useEffect(() => {
    if (!gameStarted || gameState !== 'playing') return;
    
    // Decrease timer
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('game_over');
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameStarted, gameState]);

  const handleWordSelect = (word: string) => {
    if (gameState !== 'playing') return;
    setSelectedWord(prev => prev === word ? null : word);
  };

  const handleBlankClick = (blankId: string) => {
    if (gameState !== 'playing') return;

    if (selectedWord) {
      const currentSlotWord = userAnswers[blankId];
      setUserAnswers(prev => ({ ...prev, [blankId]: selectedWord }));
      
      setAvailableWords(prev => {
        const nextPool = prev.filter(w => w !== selectedWord);
        if (currentSlotWord) nextPool.push(currentSlotWord);
        return nextPool;
      });
      setSelectedWord(null);
    } else {
      const currentSlotWord = userAnswers[blankId];
      if (currentSlotWord) {
        setUserAnswers(prev => {
          const next = { ...prev };
          delete next[blankId];
          return next;
        });
        setAvailableWords(prev => [...prev, currentSlotWord]);
      }
    }
  };

  const handleVerify = () => {
    if (gameState !== 'playing') return;
    
    const result = validateAllAnswers(userAnswers, currentPolicy);
    
    if (result.isAllCorrect) {
      const timeBonus = timeLeft * 10;
      let multiplier = 1;

      if (mistakesMade === 0) {
        multiplier = 1 + (streak * 0.2); // 1.0x, 1.2x, 1.4x etc.
        setStreak(prev => prev + 1);
      } else {
        setStreak(0);
      }

      const levelScore = Math.floor((1000 + timeBonus) * multiplier);
      setScore(prev => prev + levelScore);
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      
      if (currentLevelIndex < policies.length - 1) {
        setGameState('level_won');
      } else {
        setGameState('game_won');
        // Extra confetti for winning the game
        setTimeout(() => {
          confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.5 },
            colors: ['#3DBdae', '#1FA693', '#F0F5F3', '#ffffff']
          });
        }, 300);
      }
    } else {
      setMistakesMade(prev => prev + 1);
      setStreak(0);
      setTimeLeft(prev => Math.max(0, prev - 10)); // 10s penalty
      setIsShakeEnabled(true);
      
      setTimeout(() => {
        setIsShakeEnabled(false);
        const wrongKeys = Object.keys(result.results).filter(k => !result.results[k]);
        
        setUserAnswers(prev => {
          const next = { ...prev };
          const wordsToReturn: string[] = [];
          wrongKeys.forEach(k => {
            if (next[k]) {
              wordsToReturn.push(next[k]);
              delete next[k];
            }
          });
          setAvailableWords(avail => [...avail, ...wordsToReturn]);
          return next;
        });
      }, 800);
    }
  };
  
  const handleNextLevel = () => {
    setCurrentLevelIndex(prev => prev + 1);
  };
  
  const handleRestartGame = () => {
    setScore(0);
    setCurrentLevelIndex(0);
    setGameStarted(true);
    setGameState('playing');
    setTimeLeft(policies[0].timeLimit);
    setUserAnswers({});
    setSelectedWord(null);
    setAvailableWords(initializeGame(policies[0]).initialPool);
    setMistakesMade(0);
    setStreak(0);
  };

  const handleConsultLegal = () => {
    if (score < 500 || gameState !== 'playing') return;

    const targetBlank = currentPolicy.blanks.find(b => userAnswers[`[${b.id}]`] !== b.correctAnswer);
    if (!targetBlank) return;

    setScore(prev => prev - 500);
    const bKey = `[${targetBlank.id}]`;
    const correctWord = targetBlank.correctAnswer;
    
    const wordBeingReplaced = userAnswers[bKey];
    
    const slotHoldingCorrectWord = Object.keys(userAnswers).find(k => userAnswers[k] === correctWord);

    setUserAnswers(prev => {
      const next = { ...prev };
      if (slotHoldingCorrectWord) {
         delete next[slotHoldingCorrectWord];
      }
      next[bKey] = correctWord;
      return next;
    });

    setAvailableWords(prev => {
      let nextPool = [...prev];
      nextPool = nextPool.filter(w => w !== correctWord);
      if (wordBeingReplaced && wordBeingReplaced !== correctWord) {
        nextPool.push(wordBeingReplaced);
      }
      return nextPool;
    });
  };

  const getAuditorMood = () => {
    if (mistakesMade > 1 || timeLeft < 20) return { icon: <Angry className="w-5 h-5" />, color: 'text-red-500', bg: 'bg-red-50', text: 'Angry' };
    if (mistakesMade > 0 || timeLeft < 40) return { icon: <Frown className="w-5 h-5" />, color: 'text-orange-500', bg: 'bg-orange-50', text: 'Impatient' };
    return { icon: <Smile className="w-5 h-5" />, color: 'text-green-500', bg: 'bg-green-50', text: 'Patient' };
  };

  const isCompletelyFilled = currentPolicy.blanks.every(b => !!userAnswers[`[${b.id}]`]);
  const progressPercent = (Object.keys(userAnswers).length / currentPolicy.blanks.length) * 100;

  if (!gameStarted) {
    if (showHowToPlay) {
      return (
        <div className="min-h-screen bg-halftone-dots flex items-center justify-center p-6 font-comic">
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, type: "spring" }}
            className="bg-white border-4 border-black p-8 sm:p-10 rounded-2xl max-w-2xl w-full shadow-comic-xl text-left relative overflow-hidden"
          >
            {/* Top Comic Tag */}
            <div className="absolute top-0 left-0 bg-yellow-400 text-black border-b-4 border-r-4 border-black px-4 py-1.5 font-bangers text-sm tracking-wider uppercase">
              ★ OFFICIAL HANDBOOK ★
            </div>

            <div className="flex items-center gap-4 mb-6 mt-4">
              <div className="w-14 h-14 rounded-xl bg-cyan-400 border-3 border-black text-black flex items-center justify-center shadow-comic-sm -rotate-3">
                <BookOpen className="w-8 h-8 stroke-[2.5]" />
              </div>
              <div>
                <h2 className="text-4xl font-bangers tracking-wide text-black uppercase leading-none">HOW TO PLAY</h2>
                <span className="text-xs font-bold text-pink-600 tracking-widest uppercase">TERMS OF IN-SECURITY: FIELD MANUAL</span>
              </div>
            </div>
            
            <div className="space-y-4 text-gray-900 mb-8 max-h-[420px] overflow-y-auto pr-3 scrollbar-thin scrollbar-thumb-black scrollbar-track-yellow-100 font-bold">
              <div className="bg-amber-50 border-3 border-black p-4 rounded-xl shadow-comic-sm">
                <h3 className="font-bangers text-xl text-black mb-1 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-pink-500 text-white border-2 border-black flex items-center justify-center text-sm font-bangers">1</span> 
                  THE MISSION: AUDIT COMPLIANCE
                </h3>
                <p className="leading-snug text-sm">You play as a brave GRC (Governance, Risk, and Compliance) hero! Your goal is to draft legally binding ISO 27001 security policy documents before the strict auditor blows their whistle.</p>
              </div>
              
              <div className="bg-sky-50 border-3 border-black p-4 rounded-xl shadow-comic-sm">
                <h3 className="font-bangers text-xl text-black mb-1 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-cyan-400 text-black border-2 border-black flex items-center justify-center text-sm font-bangers">2</span> 
                  BEAT THE COUNTDOWN CLOCK!
                </h3>
                <p className="leading-snug text-sm">Every policy has a timer ticking away. If the timer hits zero, BAM! The audit fails and your organization faces total compliance bankruptcy!</p>
              </div>

              <div className="bg-emerald-50 border-3 border-black p-4 rounded-xl shadow-comic-sm">
                <h3 className="font-bangers text-xl text-black mb-1 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-yellow-400 text-black border-2 border-black flex items-center justify-center text-sm font-bangers">3</span> 
                  SLIDE IN THE MISSING TERMS!
                </h3>
                <p className="leading-snug text-sm">Pick technical terms from <b>The Auditor's Toolkit</b> panel on the right. Click a term, then click a dashed blank line inside the document script to plug it in!</p>
              </div>

              <div className="bg-purple-50 border-3 border-black p-4 rounded-xl shadow-comic-sm">
                <h3 className="font-bangers text-xl text-black mb-1 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-purple-400 text-black border-2 border-black flex items-center justify-center text-sm font-bangers">4</span> 
                  CORRECT & REARRANGE!
                </h3>
                <p className="leading-snug text-sm">Placed the wrong word? No worries! Click on any filled blank to return that keyword back to your toolkit.</p>
              </div>

              <div className="bg-rose-50 border-3 border-black p-4 rounded-xl shadow-comic-sm">
                <h3 className="font-bangers text-xl text-black mb-1 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-red-500 text-white border-2 border-black flex items-center justify-center text-sm font-bangers">5</span> 
                  BOOM! HIT DECIDE!
                </h3>
                <p className="leading-snug text-sm">When all blanks are filled, slam the <b>DECIDE!</b> button. Correct policies earn massive score bonuses. Mistakes cost a 10-second penalty and tick off the Auditor!</p>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowHowToPlay(false)}
              className="w-full py-4 bg-yellow-400 hover:bg-yellow-300 text-black border-4 border-black rounded-xl font-bangers text-2xl tracking-wider shadow-comic hover:shadow-comic-lg transition-all"
            >
              ★ BACK TO MAIN MENU ★
            </motion.button>
          </motion.div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-halftone-dots flex items-center justify-center p-6 font-comic">
        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="bg-white border-4 border-black p-10 sm:p-12 rounded-3xl max-w-lg w-full text-center shadow-comic-xl relative overflow-hidden"
        >
          {/* Issue Badge Corner */}
          <div className="absolute -top-1 -right-1 bg-red-600 text-white border-b-4 border-l-4 border-black px-5 py-2 font-bangers text-lg tracking-widest shadow-comic-sm rotate-3">
            ISSUE #1 • ONLY 25¢
          </div>

          <div className="inline-flex items-center justify-center w-28 h-28 rounded-2xl bg-yellow-300 border-4 border-black text-black mb-6 shadow-comic -rotate-6 mt-4">
            <ShieldCheck className="w-16 h-16 stroke-[2.5]" />
          </div>
          
          <div className="inline-block bg-cyan-300 text-black border-2 border-black px-4 py-1 rounded-full font-bangers text-sm tracking-widest uppercase mb-3 shadow-comic-sm">
            ★ GRC COMIC SIMULATION ★
          </div>

          <h1 className="text-5xl font-bangers text-black mb-3 tracking-wider uppercase drop-shadow-[2px_2px_0px_#facc15]">
            TERMS OF IN-SECURITY
          </h1>
          
          <div className="comic-bubble p-4 mb-8 bg-amber-50 rounded-xl text-sm font-bold leading-relaxed text-gray-900 border-3 border-black shadow-comic-sm">
            "Construct compliant ISO 27001 policies before the Auditor's deadline expires! Can you survive the compliance trial?"
          </div>

          <div className="flex flex-col gap-4">
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setGameStarted(true)}
              className="w-full py-4 bg-emerald-400 hover:bg-emerald-300 text-black border-4 border-black rounded-2xl font-bangers text-2xl tracking-widest shadow-comic hover:shadow-comic-lg transition-all flex items-center justify-center gap-2 uppercase"
            >
              <Play className="w-7 h-7 fill-black" /> START SIMULATION!
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowHowToPlay(true)}
              className="w-full py-4 bg-yellow-300 hover:bg-yellow-200 text-black border-4 border-black rounded-2xl font-bangers text-xl tracking-widest shadow-comic transition-all flex items-center justify-center gap-2 uppercase"
            >
              <BookOpen className="w-6 h-6 stroke-[2.5]" /> HOW TO PLAY (READ FIRST)
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  const mood = getAuditorMood();

  return (
    <div className="min-h-screen bg-halftone-dots flex flex-col font-comic text-black">
      
      {/* TOP HEADER */}
      <header className="bg-yellow-300 border-b-4 border-black flex items-center justify-between px-6 py-3 fixed top-0 w-full z-30 shadow-comic h-20">
        <div className="flex-shrink-0 flex items-center gap-3">
           <div className="w-12 h-12 bg-pink-500 border-3 border-black rounded-xl flex items-center justify-center text-white shadow-comic-sm -rotate-3">
             <ShieldCheck className="w-8 h-8 stroke-[2.5]" />
           </div>
           <div>
             <div className="flex items-center gap-2">
               <span className="bg-red-600 text-white font-bangers text-[11px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">ISSUE #{currentLevelIndex + 1}</span>
               <h2 className="text-black font-bangers text-xs tracking-widest uppercase">
                 ISO 27001:2022
               </h2>
             </div>
             <h1 className="text-2xl font-bangers text-black tracking-wide uppercase drop-shadow-[1px_1px_0px_#fff]">
               Terms of In-security
             </h1>
           </div>
        </div>

        <div className="flex items-center gap-6">
          {/* Level & Progress Info */}
          <div className="flex items-center bg-white rounded-2xl border-3 border-black h-13 shadow-comic">
             {/* Auditor Speech Bubble Widget */}
             <div className="flex items-center gap-2.5 px-4 py-1 border-r-3 border-black bg-amber-100 rounded-l-xl">
                <div className={`p-1.5 rounded-lg border-2 border-black ${mood.bg} ${mood.color} shadow-comic-sm`}>
                   {mood.icon}
                </div>
                <div className="flex flex-col leading-none">
                   <span className="text-[10px] text-black font-bangers uppercase tracking-widest">Auditor Mood</span>
                   <span className={`font-bangers text-base uppercase mt-0.5 ${mood.color}`}>{mood.text}!</span>
                </div>
             </div>
             <div className="flex items-center gap-2.5 px-4 py-1 border-r-3 border-black bg-cyan-100">
                <div className="text-black bg-cyan-400 p-1.5 rounded-lg border-2 border-black shadow-comic-sm">
                   <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div className="flex flex-col leading-none">
                   <span className="text-[10px] text-black font-bangers uppercase tracking-widest">Level</span>
                   <span className="font-bangers text-gray-900 text-base mt-0.5">{currentLevelIndex + 1} / {policies.length}</span>
                </div>
             </div>
             <div className="flex gap-6 px-5 py-1">
                 <div className="flex flex-col w-28">
                     <div className="flex justify-between items-end mb-0.5">
                         <span className="text-[10px] font-bangers text-black uppercase">Score</span>
                         <div className="flex items-center gap-1">
                           {streak > 1 && <span className="text-[10px] font-bangers text-black bg-orange-400 px-1 rounded border border-black"><Zap className="w-3 h-3 inline" /> {1 + (streak * 0.2)}x</span>}
                           <span className="text-sm font-bangers text-emerald-600">{score}</span>
                         </div>
                     </div>
                     <div className="w-full bg-gray-200 h-2 rounded-full border-2 border-black overflow-hidden">
                         <div className="bg-emerald-400 h-full" style={{ width: '40%' }}></div>
                     </div>
                 </div>
                 <div className="flex flex-col w-28">
                     <div className="flex justify-between items-end mb-0.5">
                         <span className="text-[10px] font-bangers text-black uppercase">Time Left</span>
                         <span className={`text-sm font-bangers ${timeLeft < 20 ? 'text-red-600 animate-pulse' : 'text-blue-600'}`}>
                           {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                         </span>
                     </div>
                     <div className="w-full bg-gray-200 h-2 rounded-full border-2 border-black overflow-hidden">
                         <div className={`h-full ${timeLeft < 20 ? 'bg-red-500' : 'bg-blue-400'}`} style={{ width: `${(timeLeft / currentPolicy.timeLimit) * 100}%` }}></div>
                     </div>
                 </div>
             </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
           <button 
             onClick={handleRestartGame}
             className="flex items-center justify-center gap-1.5 px-4 py-2 bg-pink-400 hover:bg-pink-300 border-3 border-black shadow-comic-sm rounded-xl text-black font-bangers text-sm transition-all hover:scale-105 active:translate-x-1 active:translate-y-1 active:shadow-none"
           >
              <RefreshCw className="w-4 h-4 stroke-[2.5]" /> RESTART
           </button>
           <div className="flex flex-col justify-center px-4 h-11 bg-emerald-300 border-3 border-black rounded-xl shadow-comic-sm">
             <span className="text-[9px] font-bangers text-black uppercase tracking-widest leading-none mb-0.5">CHAPTER</span>
             <span className="text-sm font-bangers text-black leading-none">Phase {currentLevelIndex + 1} of {policies.length}</span>
           </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <div className="flex flex-grow pt-20">
         
         {/* LEFT SIDEBAR (COMIC HERO METRICS) */}
         <aside className="w-80 bg-white border-r-4 border-black flex flex-col h-[calc(100vh-5rem)] sticky top-20 overflow-y-auto hidden xl:flex p-6 shadow-comic">
            <div className="mb-6">
               <div className="bg-yellow-300 border-3 border-black p-2 text-center rounded-xl shadow-comic-sm mb-4">
                 <h3 className="text-lg font-bangers tracking-wider text-black uppercase">HERO STATS & MISSION</h3>
               </div>
               
               {/* Metric 1 */}
               <div className="bg-amber-50 border-3 border-black rounded-xl p-3 mb-3 shadow-comic-sm">
                 <div className="flex justify-between items-center mb-1">
                   <span className="text-xs font-bold text-black flex items-center gap-1 font-bangers uppercase">Compliance Budget</span>
                   <span className="text-xs font-bangers text-emerald-600">$200,000 / $100k</span>
                 </div>
                 <div className="w-full bg-gray-200 h-3 rounded-full border-2 border-black overflow-hidden">
                    <div className="bg-emerald-400 h-full w-full"></div>
                 </div>
               </div>

               {/* Metric 2 */}
               <div className="bg-sky-50 border-3 border-black rounded-xl p-3 mb-3 shadow-comic-sm">
                 <div className="flex justify-between items-center mb-1">
                   <span className="text-xs font-bold text-black flex items-center gap-1 font-bangers uppercase">Employee Morale</span>
                   <span className="text-xs font-bangers text-blue-600">80%</span>
                 </div>
                 <div className="w-full bg-gray-200 h-3 rounded-full border-2 border-black overflow-hidden">
                    <div className="bg-blue-400 h-full w-4/5"></div>
                 </div>
               </div>

               {/* Metric 3 */}
               <div className="bg-pink-50 border-3 border-black rounded-xl p-3 mb-4 shadow-comic-sm">
                 <div className="flex justify-between items-center mb-1">
                   <span className="text-xs font-bold text-black flex items-center gap-1 font-bangers uppercase">Audit Readiness</span>
                   <span className="text-xs font-bangers text-pink-600">{Math.round((currentLevelIndex / policies.length) * 100)}%</span>
                 </div>
                 <div className="w-full bg-gray-200 h-3 rounded-full border-2 border-black overflow-hidden">
                    <div className="bg-pink-400 h-full" style={{ width: `${(currentLevelIndex / policies.length) * 100}%` }}></div>
                 </div>
               </div>
            </div>

            <div className="pb-6 border-b-3 border-black">
               <div className="flex justify-between items-center mb-3">
                  <h3 className="text-base font-bangers tracking-wider text-black uppercase">DAILY QUESTS</h3>
                  <span className="text-xs font-bangers text-black bg-yellow-300 border-2 border-black px-2 py-0.5 rounded-lg shadow-comic-sm">{score} PTS</span>
               </div>
               
               <div className="bg-emerald-100 border-3 border-black rounded-xl p-3 mb-2.5 shadow-comic-sm flex flex-col gap-0.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-black">First Decision</span>
                    <span className="text-[10px] font-bangers text-black bg-yellow-400 border border-black px-1.5 py-0.5 rounded">+50</span>
                  </div>
                  <span className="text-[11px] font-comic font-bold text-gray-700">Make your first move in the simulation.</span>
               </div>
               <div className="bg-gray-100 border-3 border-black rounded-xl p-3 mb-2.5 shadow-comic-sm flex flex-col gap-0.5 opacity-60">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-black">High Morale Streak</span>
                    <span className="text-[10px] font-bangers text-black bg-yellow-400 border border-black px-1.5 py-0.5 rounded">+100</span>
                  </div>
                  <span className="text-[11px] font-comic font-bold text-gray-600">Complete 3 policies with zero mistakes.</span>
               </div>
            </div>

            <div className="pt-4 pb-4">
                <div className="flex items-center gap-3 py-2">
                   <div className="w-9 h-9 rounded-xl bg-pink-500 border-2 border-black text-white flex items-center justify-center font-bangers text-lg shadow-comic-sm">{currentLevelIndex + 1}</div>
                   <span className="text-base font-bangers text-black uppercase tracking-wider">CHAPTER {currentLevelIndex + 1}</span>
                </div>
                <div className="pl-4 ml-4 border-l-4 border-black flex flex-col gap-3 py-2">
                   <div className="flex items-center gap-2 text-black font-bangers text-sm">
                      <div className="bg-yellow-300 border-2 border-black p-1 rounded-lg shadow-comic-sm -ml-[23px] relative z-10"><FileText className="w-4 h-4" /></div>
                      <span className="tracking-wide uppercase">POLICY SCRIPT</span>
                   </div>
                   <div className="flex items-center gap-2 text-gray-500 font-bangers text-sm">
                      <div className="bg-gray-200 border-2 border-black p-1 rounded-lg -ml-[23px] relative z-10"><Users className="w-4 h-4" /></div>
                      <span className="tracking-wide uppercase">AUDIT SIGN-OFF</span>
                   </div>
                </div>
            </div>
         </aside>

         {/* MAIN VIEW AREA */}
         <main className="flex-grow p-6 lg:p-10 relative">
            <div className="max-w-[1400px] mx-auto w-full flex flex-col lg:flex-row gap-8 lg:gap-12 pt-4 pb-32">
               
               {/* Left: Document Box */}
               <AnimatePresence mode="wait">
                 <motion.div 
                   key={currentLevelIndex}
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: 20 }}
                   transition={{ duration: 0.3 }}
                   className="flex-grow flex flex-col max-w-[900px]"
                 >
               
               {/* Chapter Badge */}
               <div className="self-start bg-cyan-300 border-3 border-black text-black px-4 py-1.5 rounded-xl flex items-center gap-2 mb-4 shadow-comic-sm font-bangers text-sm tracking-wider uppercase">
                 <FileText className="w-4 h-4 stroke-[2.5]" />
                 <span>CHAPTER {currentLevelIndex + 1}: POLICY SCRIPT DRAFT</span>
               </div>

               <div className="flex items-center gap-4 mb-3">
                  <h2 className="text-4xl font-bangers text-black tracking-wide uppercase drop-shadow-[2px_2px_0px_#facc15]">{currentPolicy.title}</h2>
                  <div className="relative group flex items-center justify-center">
                    <div className="w-8 h-8 rounded-xl bg-yellow-300 border-2 border-black flex items-center justify-center cursor-help shadow-comic-sm hover:scale-110 transition-transform">
                      <Info className="w-5 h-5 text-black stroke-[2.5]" />
                    </div>
                    
                    {/* Comic Speech Tooltip */}
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 hidden group-hover:block w-80 bg-white border-4 border-black text-black text-xs rounded-2xl shadow-comic-xl z-50">
                      <div className="p-4">
                        <p className="font-bangers text-lg text-pink-600 mb-1 uppercase tracking-wider">★ POLICY SIGNIFICANCE ★</p>
                        <p className="text-gray-900 leading-relaxed font-bold">
                          {currentPolicy.summary}
                        </p>
                      </div>
                      <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-black"></div>
                    </div>
                  </div>
               </div>
               <p className="text-gray-900 font-bold text-base mb-4 leading-snug bg-amber-100 border-3 border-black p-3.5 rounded-xl shadow-comic-sm">
                 <b>ISO 27001 Requirement:</b> We must establish the '{currentPolicy.title}' procedure in accordance with Annex A.5 Organizational controls.
               </p>

               {/* COMIC CLASSIFIED DOCUMENT FOLDER */}
               <div className="bg-amber-50 border-4 border-black rounded-2xl overflow-hidden shadow-comic-xl relative pb-8">
                  {/* Document Top Secret Bar */}
                  <div className="bg-yellow-300 px-6 py-3 flex items-center justify-between border-b-4 border-black">
                     <div className="flex items-center gap-3 text-black font-bangers text-base tracking-wider">
                        <FileText className="w-5 h-5 stroke-[2.5]" />
                        <span>CLASSIFIED FILE: {currentPolicy.code}</span>
                     </div>
                     <div className="flex gap-3 items-center">
                        {gameState === 'level_won' || gameState === 'game_won' ? 
                           <span className="bg-emerald-400 text-black border-2 border-black px-3 py-1 rounded-lg text-xs font-bangers uppercase tracking-widest shadow-comic-sm">APPROVED!</span> :
                           <span className="bg-red-500 text-white border-2 border-black px-3 py-1 rounded-lg text-xs font-bangers uppercase tracking-widest shadow-comic-sm">AWAITING REVIEW</span>
                        }
                        <span className="text-black font-bangers text-xs">v1.0-DRAFT</span>
                     </div>
                  </div>

                  {/* Document Content */}
                  <div className="p-8 sm:p-10 space-y-6 relative">
                     {(gameState === 'level_won' || gameState === 'game_won') && (
                       <div className="stamp-approved font-bangers">APPROVED!</div>
                     )}
                     {isShakeEnabled && (
                       <div className="stamp-failed font-bangers">AUDIT REJECTED!</div>
                     )}

                     <h3 className="text-3xl font-bangers text-black uppercase tracking-wider text-center mb-6 drop-shadow-[1px_1px_0px_#facc15]">
                        {currentPolicy.title} PROCEDURE
                     </h3>

                     <div className="space-y-1">
                        <h4 className="text-sm font-bangers text-black uppercase tracking-widest text-pink-600">1. PURPOSE & SCOPE</h4>
                        <p className="text-gray-900 font-bold leading-relaxed text-sm">This procedure is strictly designed to satisfy ISO 27001 compliance for {currentPolicy.title.toLowerCase()}.</p>
                     </div>

                     <div className="space-y-3">
                        <h4 className="text-sm font-bangers text-black uppercase tracking-widest text-pink-600">2. MANDATORY IMPLEMENTATION SCRIPT</h4>
                        
                        <div className="leading-loose text-black text-lg mt-3 bg-white p-6 rounded-xl border-3 border-black shadow-comic-sm">
                           {textParts.map((part, index) => {
                             const isBlankPattern = /^\[B\d+\]$/.test(part);
                             if (isBlankPattern) {
                               const answeredWord = userAnswers[part];
                               
                               let blankClasses = "inline-flex items-center justify-center min-w-[190px] max-w-full h-auto min-h-[40px] py-1 px-4 mx-2 text-center transition-all border-3 font-bangers text-base align-middle leading-tight break-words whitespace-normal rounded-xl shadow-comic-sm ";
                               
                               if (gameState === 'level_won' || gameState === 'game_won') {
                                 blankClasses += "bg-emerald-300 border-black text-black font-extrabold";
                               } else if (isShakeEnabled && answeredWord) {
                                 blankClasses += "bg-red-400 border-black text-white font-extrabold animate-shake";
                               } else if (answeredWord) {
                                 blankClasses += "bg-yellow-300 border-black text-black hover:bg-yellow-200 cursor-pointer hover:scale-105 active:translate-x-1 active:translate-y-1 active:shadow-none";
                               } else if (selectedWord) {
                                 blankClasses += "bg-cyan-100 border-black border-dashed text-black hover:bg-cyan-200 cursor-pointer animate-pulse";
                               } else {
                                 blankClasses += "bg-gray-100 border-black border-dashed hover:border-black text-gray-400 cursor-pointer hover:bg-yellow-100";
                               }

                               return (
                                 <span 
                                   key={index} 
                                   className={blankClasses}
                                   onClick={() => handleBlankClick(part)}
                                 >
                                   {answeredWord ? answeredWord : <span className="opacity-0">______</span>}
                                 </span>
                               );
                             }
                             return <span key={index} className="font-comic font-bold">{part}</span>;
                           })}
                        </div>
                     </div>

                     <div className="mt-6 bg-red-100 border-3 border-black p-4 flex gap-3 rounded-xl shadow-comic-sm">
                        <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 stroke-[2.5]" />
                        <span className="text-xs font-bold text-black uppercase font-bangers tracking-wide leading-relaxed">
                          WARNING: INCOMPLETE OR INCORRECT TERMS WILL RESULT IN AN IMMEDIATE AUDIT PENALTY (-10 SECONDS)!
                        </span>
                     </div>
                  </div>
               </div>
                 </motion.div>
               </AnimatePresence>

               {/* RIGHT ACTION PANEL (Auditor's Note / Word Bank) */}
               <div className="w-full lg:w-[420px] flex-shrink-0">
                 <div className="sticky top-28 z-20">
                   <AnimatePresence mode="wait">
                     {gameState === 'playing' ? (
                       <motion.div 
                         key="playing"
                         initial={{ opacity: 0, y: 20 }}
                         animate={{ opacity: 1, y: 0 }}
                         exit={{ opacity: 0, y: -20 }}
                         transition={{ duration: 0.3 }}
                         className="bg-yellow-100 rounded-2xl border-4 border-black shadow-comic-xl relative p-6 pt-8 bg-halftone-dots"
                       >
                         <div className="absolute -top-4 left-6 flex items-center gap-2 bg-pink-500 border-3 border-black text-white px-3 py-1 rounded-xl shadow-comic-sm font-bangers text-xs tracking-wider uppercase">
                            <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
                            <span>AUDITOR'S WORD BANK</span>
                         </div>
                         <div className="absolute -top-4 right-6 flex items-center gap-1.5 bg-cyan-300 border-3 border-black px-3 py-1 rounded-xl shadow-comic-sm">
                            <Timer className={`w-4 h-4 stroke-[2.5] ${timeLeft < 20 ? 'text-red-600 animate-bounce' : 'text-black'}`} />
                            <span className={`font-bangers text-sm tracking-wider ${timeLeft < 20 ? 'text-red-600 font-extrabold animate-pulse' : 'text-black'}`}>
                              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                            </span>
                         </div>
                         
                         <p className="font-comic font-bold text-black text-sm mb-5 leading-snug pt-1">Select terms below to complete the policy blanks. Watch out for misleading auditor traps!</p>
                         
                         <div className="flex flex-wrap gap-2.5 mb-6">
                           <AnimatePresence>
                             {availableWords.map((word, idx) => (
                               <motion.button
                                 layout
                                 initial={{ opacity: 0, scale: 0.8 }}
                                 animate={{ opacity: 1, scale: 1 }}
                                 exit={{ opacity: 0, scale: 0.5 }}
                                 transition={{ duration: 0.2 }}
                                 key={`${word}-${idx}`}
                                 className={`px-3.5 py-2 text-sm font-bangers tracking-wider rounded-xl transition-all border-3 text-left shadow-comic-sm ${
                                   selectedWord === word
                                     ? "bg-pink-500 border-black text-white scale-105 shadow-comic-md"
                                     : "bg-white border-black text-black hover:bg-yellow-300 hover:scale-105 active:translate-x-1 active:translate-y-1 active:shadow-none"
                                 } disabled:opacity-50`}
                                 onClick={() => handleWordSelect(word)}
                               >
                                 {word}
                               </motion.button>
                             ))}
                           </AnimatePresence>
                           {availableWords.length === 0 && (
                             <div className="font-bangers text-sm text-gray-700 py-3 w-full text-center border-3 border-dashed border-black rounded-xl bg-white/70">ALL TERMS PLACED! SUBMIT YOUR REVIEW BELOW.</div>
                           )}
                         </div>
      
                         <div className="flex flex-col gap-3 pt-4 border-t-3 border-black">
                           <button
                             onClick={() => handleVerify()}
                             disabled={!isCompletelyFilled}
                             className="w-full bg-emerald-400 hover:bg-emerald-300 disabled:bg-gray-300 disabled:text-gray-500 disabled:border-gray-500 disabled:shadow-none text-black font-bangers py-3.5 px-4 rounded-xl border-3 border-black transition-all flex justify-center items-center gap-2 text-base uppercase tracking-wider shadow-comic-md hover:scale-[1.02] active:translate-x-1 active:translate-y-1 active:shadow-none"
                           >
                             <Check className="w-5 h-5 stroke-[2.5]" /> SUBMIT FOR AUDIT REVIEW
                           </button>
                           
                           <button
                             onClick={handleConsultLegal}
                             disabled={score < 500}
                             title="Costs 500 Score. Automatically fills one blank correctly."
                             className="w-full bg-amber-200 border-3 border-black hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bangers py-2.5 px-4 rounded-xl transition-all flex justify-center items-center gap-2 text-xs uppercase tracking-wider shadow-comic-sm"
                           >
                             <HelpCircle className="w-4 h-4 text-orange-600 stroke-[2.5]" /> CONSULT LEGAL (-500 PTS)
                           </button>
                         </div>
                       </motion.div>
                     ) : (
                       <motion.div 
                         key="approved"
                         initial={{ opacity: 0, scale: 0.9 }}
                         animate={{ opacity: 1, scale: 1 }}
                         transition={{ type: 'spring', bounce: 0.5, duration: 0.5 }}
                         className="bg-emerald-300 rounded-2xl border-4 border-black shadow-comic-xl relative p-8 text-center flex flex-col items-center bg-halftone-dots"
                       >
                         <div className="w-20 h-20 bg-yellow-300 border-3 border-black rounded-2xl flex items-center justify-center mb-4 shadow-comic-md text-black">
                           <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                         </div>
                         <h3 className="text-3xl font-bangers text-black mb-2 tracking-wide uppercase drop-shadow-[1px_1px_0px_#fff]">
                           {gameState === 'game_won' ? '★ AUDIT COMPLETE! ALL POLICIES CERTIFIED! ★' : '★ PROCEDURE APPROVED! ★'}
                         </h3>
                         <p className="text-black font-bangers text-lg mb-6 tracking-wide">THE CHIEF AUDITOR HAS SIGNED OFF ON THIS SCRIPT!</p>
                         
                         {gameState === 'level_won' && (
                           <button 
                             onClick={handleNextLevel}
                             className="w-full bg-pink-500 hover:bg-pink-400 text-white font-bangers py-4 px-6 rounded-xl border-3 border-black shadow-comic-md transition-all flex items-center justify-center gap-2 text-lg uppercase tracking-wider hover:scale-105 active:translate-x-1 active:translate-y-1 active:shadow-none"
                           >
                             NEXT CHAPTER <ArrowRight className="w-6 h-6 stroke-[2.5]" />
                           </button>
                         )}
                         {gameState === 'game_won' && (
                           <button 
                             onClick={handleRestartGame}
                             className="w-full bg-black hover:bg-gray-800 text-yellow-300 font-bangers py-4 px-6 rounded-xl border-3 border-black shadow-comic-md transition-all flex items-center justify-center gap-2 text-lg uppercase tracking-wider hover:scale-105 active:translate-x-1 active:translate-y-1 active:shadow-none"
                           >
                             REPLAY COMIC STORY <RefreshCw className="w-6 h-6 stroke-[2.5]" />
                           </button>
                         )}
                       </motion.div>
                     )}
                   </AnimatePresence>
                 </div>
               </div>
            </div>

            {/* END OVERLAY (Game Over) */}
            <AnimatePresence>
              {gameState === 'game_over' && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
                >
                  <motion.div 
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ type: 'spring', bounce: 0.5 }}
                    className="bg-white p-10 rounded-3xl w-full max-w-sm text-center shadow-[0_20px_50px_rgb(0,0,0,0.1)] border border-[#E2E8F0]"
                  >
                    <div className="w-20 h-20 bg-[#FEF2F2] rounded-full flex items-center justify-center mx-auto mb-6 text-[#ef4444]">
                       <AlertTriangle className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#1F2937] tracking-tight mb-2">Audit Failed</h2>
                    <p className="text-gray-500 mb-8">You ran out of time. The organization failed the compliance audit.</p>
                    <button 
                      onClick={handleRestartGame}
                      className="w-full py-3.5 bg-[#1F2937] hover:bg-black text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all"
                    >
                      Retake Simulation
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
         </main>
      </div>
    </div>
  );
}