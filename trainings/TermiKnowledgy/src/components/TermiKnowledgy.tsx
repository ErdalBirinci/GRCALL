import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Trophy, Play, RotateCcw, ShieldCheck, Medal, Lightbulb, ChevronRight, ChevronLeft, Target, User, Ghost, Rocket, Zap, Crown, Flame, Share2, Twitter, Linkedin, Copy, WifiOff } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';
import { grcData, GrcTerm } from '../data';
import { shuffleArray, cn } from '../utils';

type GameState = 'idle' | 'playing' | 'gameover' | 'victory';

export interface HighScore {
  name: string;
  score: number;
  date: string;
  avatar?: string;
}

export interface LevelStat {
  name: string;
  time: number;
}

export const AVATAR_OPTIONS = [
  { id: 'User', icon: User },
  { id: 'Ghost', icon: Ghost },
  { id: 'Rocket', icon: Rocket },
  { id: 'Zap', icon: Zap },
  { id: 'Crown', icon: Crown },
  { id: 'Flame', icon: Flame },
];

const triggerVibration = (pattern: number | number[]) => {
  try {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(pattern);
    }
  } catch (e) {
    // Ignore errors for devices/browsers that don't support it
  }
};

const getDailyDateStr = () => {
  const today = new Date();
  return `${today.getUTCFullYear()}-${today.getUTCMonth() + 1}-${today.getUTCDate()}`;
};

const getDailyTerms = (): GrcTerm[] => {
  const dateStr = getDailyDateStr();
  let seed = 0;
  for (let i = 0; i < dateStr.length; i++) {
    seed = (seed * 31 + dateStr.charCodeAt(i)) % 1000000;
  }
  
  const random = () => {
    let t = seed += 0x6d2b79f5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };

  const poolToShuffle = [...grcData];
  for (let i = poolToShuffle.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [poolToShuffle[i], poolToShuffle[j]] = [poolToShuffle[j], poolToShuffle[i]];
  }
  
  return poolToShuffle.slice(0, 8);
};

export default function TermiKnowledgy() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [gameMode, setGameMode] = useState<'standard' | 'daily'>('standard');
  const [timeLeft, setTimeLeft] = useState(90);
  const [score, setScore] = useState(0);
  
  const [termPool, setTermPool] = useState<GrcTerm[]>([]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [totalMatched, setTotalMatched] = useState(0);
  
  const [roundMatchedIds, setRoundMatchedIds] = useState<Set<string>>(new Set());
  
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [selectedDefId, setSelectedDefId] = useState<string | null>(null);
  
  const [flashStatus, setFlashStatus] = useState<'success' | 'error' | null>(null);
  
  const [shuffledTerms, setShuffledTerms] = useState<GrcTerm[]>([]);
  const [shuffledDefs, setShuffledDefs] = useState<GrcTerm[]>([]);

  const [streak, setStreak] = useState(0);
  const [multiplierActive, setMultiplierActive] = useState(false);
  const [multiplierTimeLeft, setMultiplierTimeLeft] = useState(0);
  const [hintId, setHintId] = useState<string | null>(null);

  const [highScores, setHighScores] = useState<HighScore[]>([]);
  const [playerName, setPlayerName] = useState('');
  const [scoreSubmitted, setScoreSubmitted] = useState(false);

  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);

  const [difficulty, setDifficulty] = useState<'easy'|'medium'|'hard'>('medium');

  const [levelStats, setLevelStats] = useState<LevelStat[]>([]);
  const [levelStartTimeTS, setLevelStartTimeTS] = useState<number>(0);
  const [selectedAvatar, setSelectedAvatar] = useState<string>('User');

  const [dailyHighScores, setDailyHighScores] = useState<HighScore[]>([]);
  
  const resultCardRef = useRef<HTMLDivElement>(null);
  const [isSharing, setIsSharing] = useState(false);

  const [mistakesInRound, setMistakesInRound] = useState(0);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [activeAchievementToast, setActiveAchievementToast] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [floatingScores, setFloatingScores] = useState<{id: number, val: number}[]>([]);

  const ACHIEVEMENT_DEFINITIONS: Record<string, { name: string; desc: string; icon: any; color: string }> = {
    speedster: { name: 'Speedster', desc: 'Clear a level in 10s or less', icon: Zap, color: 'text-amber-500' },
    flawless: { name: 'Flawless', desc: 'Clear a level with no mistakes', icon: ShieldCheck, color: 'text-brand-teal-dark' },
    completionist: { name: 'Completionist', desc: 'Complete all 100 levels', icon: Crown, color: 'text-brand-peach-text' },
  };

  useEffect(() => {
    const saved = localStorage.getItem('grc-leaderboard');
    if (saved) {
      setHighScores(JSON.parse(saved));
    }
    
    const dailyKey = `grc-daily-${getDailyDateStr()}`;
    const dailySaved = localStorage.getItem(dailyKey);
    if (dailySaved) {
      setDailyHighScores(JSON.parse(dailySaved));
    }

    const achSaved = localStorage.getItem('grc-achievements');
    if (achSaved) {
      setAchievements(JSON.parse(achSaved));
    }
    
    const tutorialSeen = localStorage.getItem('grc-tutorial-seen');
    if (!tutorialSeen) {
      setShowTutorial(true);
    }

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const closeTutorial = () => {
    setShowTutorial(false);
    localStorage.setItem('grc-tutorial-seen', 'true');
  };

  const currentLeaderboard = gameMode === 'daily' ? dailyHighScores : highScores;
  
  const isHighScore = score > 0 && (currentLeaderboard.length < 10 || score > (currentLeaderboard[currentLeaderboard.length - 1]?.score || 0));

  const handleShare = async (platform: 'twitter' | 'linkedin' | 'copy') => {
    if (!resultCardRef.current) return;
    
    try {
      setIsSharing(true);
      // Wait a tick for UI to update if needed
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const dataUrl = await toPng(resultCardRef.current, { 
        cacheBust: true, 
        backgroundColor: '#ffffff',
        style: { borderRadius: '16px', overflow: 'hidden' }
      });
      
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], 'grc-score.png', { type: blob.type });
      
      const text = `I reached level ${roundIndex + 1} with a score of ${score} in ${gameMode === 'daily' ? 'the Daily Challenge of ' : ''}TermiKnowledgy! 🏆 #GRC #CyberSecurity`;

      if (platform === 'copy') {
        const item = new ClipboardItem({ "image/png": blob });
        await navigator.clipboard.write([item]);
        alert("Screenshot copied to clipboard! You can paste it anywhere.");
        return;
      }
      
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: 'TermiKnowledgy',
            text,
            files: [file]
          });
          return;
        } catch(e) {
          console.log('Share API cancelled or failed:', e);
          if ((e as Error).name === 'AbortError') return;
        }
      }
      
      // Fallback
      let intentUrl = '';
      if (platform === 'twitter') {
        intentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
      } else if (platform === 'linkedin') {
        intentUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;
      }
      
      try {
        const item = new ClipboardItem({ "image/png": blob });
        await navigator.clipboard.write([item]);
        alert("Image copied to clipboard! Please attach it to your post.");
      } catch(e) {
        const link = document.createElement('a');
        link.download = 'grc-result.png';
        link.href = dataUrl;
        link.click();
        alert("Image downloaded! Please attach it to your post.");
      }
      if (intentUrl) window.open(intentUrl, '_blank');
      
    } catch (err) {
      console.error('Error sharing:', err);
      alert('Failed to generate sharing image.');
    } finally {
      setIsSharing(false);
    }
  };

  const handleScoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;
    
    const newScore = {
      name: playerName.trim().substring(0, 15),
      score,
      date: new Date().toLocaleDateString(),
      avatar: selectedAvatar
    };
    
    const newScores = [...currentLeaderboard, newScore]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
      
    if (gameMode === 'daily') {
      setDailyHighScores(newScores);
      localStorage.setItem(`grc-daily-${getDailyDateStr()}`, JSON.stringify(newScores));
    } else {
      setHighScores(newScores);
      localStorage.setItem('grc-leaderboard', JSON.stringify(newScores));
    }
    setScoreSubmitted(true);
  };

  const startGame = useCallback((mode: 'standard' | 'daily' = 'standard') => {
    setGameMode(mode);
    setRoundIndex(0);
    
    let initialActive: GrcTerm[];
    
    if (mode === 'daily') {
      const dailyTerms = getDailyTerms();
      setTermPool(dailyTerms);
      initialActive = dailyTerms;
    } else {
      const pool: GrcTerm[] = [];
      for (let i = 0; i < 5; i++) {
        pool.push(...shuffleArray(grcData));
      }
      setTermPool(pool);
      initialActive = pool.slice(0, 8);
    }
    setShuffledTerms(shuffleArray(initialActive));
    setShuffledDefs(shuffleArray(initialActive));
    
    setGameState('playing');
    
    const baseTime = difficulty === 'easy' ? 120 : difficulty === 'medium' ? 90 : 60;
    setTimeLeft(baseTime);
    
    setScore(0);
    setRoundMatchedIds(new Set());
    setTotalMatched(0);
    
    setSelectedTermId(null);
    setSelectedDefId(null);
    setFlashStatus(null);
    setStreak(0);
    setMultiplierActive(false);
    setMultiplierTimeLeft(0);
    setScoreSubmitted(false);
    setPlayerName('');
    setHintId(null);
    setLevelStats([]);
    setLevelStartTimeTS(Date.now());
    setMistakesInRound(0);
  }, [difficulty]);

  // Timer logic
  useEffect(() => {
    let timer: number;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft((t) => {
          const newTime = t - 1;
          if (newTime > 0 && newTime <= 10) {
            triggerVibration([50, 50, 50]); // Warning heartbeat
          } else if (newTime === 0) {
            triggerVibration([200, 100, 200, 100, 500]); // Game over buzz
          }
          return newTime;
        });
      }, 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('gameover');
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  useEffect(() => {
    let timer: number;
    if (gameState === 'playing' && multiplierActive && multiplierTimeLeft > 0) {
      timer = window.setInterval(() => {
        setMultiplierTimeLeft((m) => m - 1);
      }, 1000);
    } else if (multiplierTimeLeft === 0 && multiplierActive) {
      setMultiplierActive(false);
    }
    return () => clearInterval(timer);
  }, [gameState, multiplierActive, multiplierTimeLeft]);

  // Round Transition & Victory check
  useEffect(() => {
    if (gameState === 'playing' && roundMatchedIds.size > 0 && roundMatchedIds.size === shuffledTerms.length) {
      
      const timeTakenSec = Math.round((Date.now() - levelStartTimeTS) / 1000);
      setLevelStats(prev => [...prev, { name: `Lvl ${roundIndex + 1}`, time: timeTakenSec }]);
      setLevelStartTimeTS(Date.now());
      
      const nextRoundIndex = roundIndex + 1;
      const nextActive = termPool.slice(nextRoundIndex * 8, (nextRoundIndex + 1) * 8);

      setAchievements(prev => {
        const newlyEarned = [];
        if (timeTakenSec <= 10 && !prev.includes('speedster')) newlyEarned.push('speedster');
        if (mistakesInRound === 0 && !prev.includes('flawless')) newlyEarned.push('flawless');
        if (nextActive.length === 0 && !prev.includes('completionist')) newlyEarned.push('completionist');
        
        if (newlyEarned.length > 0) {
          const nextAchs = [...prev, ...newlyEarned];
          localStorage.setItem('grc-achievements', JSON.stringify(nextAchs));
          setActiveAchievementToast(newlyEarned[0]);
          setTimeout(() => setActiveAchievementToast(null), 3500);
          return nextAchs;
        }
        return prev;
      });
      
      if (nextActive.length === 0) {
        setGameState('victory');
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.6 },
          colors: ['#3BCBB7', '#f59e0b', '#10b981', '#3b82f6']
        });
      } else {
        setRoundIndex(nextRoundIndex);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#3BCBB7', '#10b981']
        });
        setTimeout(() => {
           setShuffledTerms(shuffleArray(nextActive));
           setShuffledDefs(shuffleArray(nextActive));
           setRoundMatchedIds(new Set());
           setTimeLeft(t => t + 30); // Bonus time for clearing the screen
           setLevelStartTimeTS(Date.now());
           setMistakesInRound(0);
        }, 600);
      }
    }
  }, [roundMatchedIds.size, gameState, roundIndex, termPool, shuffledTerms.length, levelStartTimeTS, mistakesInRound]);

  // Match Evaluation
  useEffect(() => {
    if (selectedTermId && selectedDefId && !flashStatus) {
      if (selectedTermId === selectedDefId) {
        setFlashStatus('success');
        triggerVibration([30, 50, 30]); // Success vibration
        
        const points = multiplierActive ? 20 : 10;
        setScore((s) => s + points);
        const floatId = Date.now();
        setFloatingScores(prev => [...prev, { id: floatId, val: points }]);
        setTimeout(() => setFloatingScores(prev => prev.filter(p => p.id !== floatId)), 1200);
        
        const newStreak = streak + 1;
        if (newStreak >= 3 && !multiplierActive) {
            setMultiplierActive(true);
            setMultiplierTimeLeft(30);
            setStreak(0);
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.9 },
              colors: ['#10b981', '#fbbf24', '#f59e0b']
            });
        } else {
            setStreak(newStreak);
        }
        
        setTimeout(() => {
          setRoundMatchedIds((prev) => {
            const newSet = new Set(prev);
            newSet.add(selectedTermId);
            return newSet;
          });
          setTotalMatched((prev) => prev + 1);
          setSelectedTermId(null);
          setSelectedDefId(null);
          setFlashStatus(null);
        }, 500);
        
      } else {
        setFlashStatus('error');
        triggerVibration([80, 50, 80]); // Error vibration
        setScore((s) => s - 5);
        const floatId = Date.now();
        setFloatingScores(prev => [...prev, { id: floatId, val: -5 }]);
        setTimeout(() => setFloatingScores(prev => prev.filter(p => p.id !== floatId)), 1200);
        
        setStreak(0);
        setMistakesInRound(prev => prev + 1);
        
        setTimeout(() => {
          setSelectedTermId(null);
          setSelectedDefId(null);
          setFlashStatus(null);
          
          setShuffledTerms((prev) => shuffleArray(prev));
          setShuffledDefs((prev) => shuffleArray(prev));
        }, 600);
      }
    }
  }, [selectedTermId, selectedDefId, flashStatus, multiplierActive, streak]);

  const handleTermClick = (id: string) => {
    if (gameState !== 'playing' || flashStatus || roundMatchedIds.has(id)) return;
    
    triggerVibration(15);
    
    // Toggle off if already selected
    if (selectedTermId === id) {
      setSelectedTermId(null);
      return;
    }
    setSelectedTermId(id);
  };

  const handleDefClick = (id: string) => {
    if (gameState !== 'playing' || flashStatus || roundMatchedIds.has(id)) return;
    
    triggerVibration(15);
    
    if (selectedDefId === id) {
      setSelectedDefId(null);
      return;
    }
    setSelectedDefId(id);
  };

  const handleHintClick = () => {
    if (gameState !== 'playing' || hintId || score < 15) return;
    
    const unmatched = shuffledTerms.filter(t => !roundMatchedIds.has(t.id));
    if (unmatched.length === 0) return;
    
    const randomTerm = unmatched[Math.floor(Math.random() * unmatched.length)];
    
    setScore(s => s - 15);
    setHintId(randomTerm.id);
    
    setTimeout(() => {
      setHintId(null);
    }, 4000);
  };

  const tutorialStepsData = [
    {
      title: "Welcome to TermiKnowledgy",
      content: "Welcome to the ultimate GRC (Governance, Risk, and Compliance) terminology challenge! Your goal is to pair the terms on the left with their correct definitions on the right. Tap a term, then tap its matching definition to clear them from the board.",
      icon: <Target className="w-10 h-10 text-brand-teal-dark ml-1" />
    },
    {
      title: "Score Points & Multipliers",
      content: "Each correct match earns you +10 points, but watch out: an incorrect match penalizes you -5 points. If you make 3 correct matches in a row without any mistakes, you will activate a 2x Score Multiplier, doubling your points for a limited time!",
      icon: <Trophy className="w-10 h-10 text-brand-teal-dark ml-1" />
    },
    {
      title: "Need Help? Use Hints",
      content: "If you get stuck on a difficult term, don't panic! You can use the Hint button located in the bottom menu. Activating a hint costs 15 points, but it will briefly highlight the matching pair for you to memorize.",
      icon: <Lightbulb className="w-10 h-10 text-amber-500 ml-1" />
    },
    {
      title: "Difficulty & Timers",
      content: "Before starting, select your difficulty: Easy (120s), Medium (90s), or Hard (60s). You must clear all 100 levels before the timer reaches zero! Clearing a level quickly rewards you with bonus time.",
      icon: <Clock className="w-10 h-10 text-brand-peach-text ml-1" />
    },
    {
      title: "Daily Challenges & Leaderboard",
      content: "Choose 'Standard' to play through 100 levels, or 'Daily Challenge' for a unique 8-term set that resets every day. Earn achievements, climb the global leaderboard, and prove your GRC mastery!",
      icon: <Medal className="w-10 h-10 text-emerald-500 ml-1" />
    }
  ];

  const handleNextTutorial = () => {
    if (tutorialStep < tutorialStepsData.length - 1) {
      setTutorialStep(s => s + 1);
    } else {
      closeTutorial();
    }
  };

  const handlePrevTutorial = () => {
    if (tutorialStep > 0) {
      setTutorialStep(s => s - 1);
    }
  };

  return (
    <div className="w-full h-full flex flex-col font-sans select-none relative overflow-hidden bg-halftone">
      {/* Header */}
      <header id="game-header" className="h-16 bg-white comic-panel border-l-0 border-r-0 border-t-0 px-4 sm:px-8 flex items-center justify-between shrink-0 relative z-10 w-full">
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-brand-teal flex items-center justify-center shrink-0 border-2 border-black">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-display font-black text-black tracking-tight leading-none uppercase" style={{ textShadow: '2px 2px 0px #3bcbb7' }}>TermiKnowledgy</h1>
              {isOffline && (
                <div className="flex items-center gap-1 bg-yellow-400 text-black border-2 border-black px-2 py-0.5 text-[10px] font-black uppercase tracking-wider">
                  <WifiOff className="w-3 h-3" /> Offline
                </div>
              )}
            </div>
            <p className="text-[10px] sm:text-xs font-mono font-black text-black mt-1 uppercase tracking-wider hidden sm:block">
              GRC Fundamentals {gameState === 'playing' && ` • Level ${roundIndex + 1} / ${gameMode === 'daily' ? 1 : 100}`}
            </p>
          </div>
        </div>
        
        <div id="game-stats" className="flex items-center gap-4 sm:gap-6">
          {multiplierActive && (
            <div className="flex flex-col items-end animate-pulse">
              <span className="text-[10px] font-black text-emerald-600 uppercase tracking-tighter">x2 MULTIPLIER</span>
              <div className="text-xl sm:text-2xl font-mono font-black text-emerald-600 tabular-nums leading-none" style={{ textShadow: '1px 1px 0px #000' }}>
                 {multiplierTimeLeft}s
              </div>
            </div>
          )}
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-black text-black uppercase tracking-tighter hidden sm:block">Time Left</span>
            <div id="timer" className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-black sm:hidden" />
              <div className={cn("text-xl sm:text-2xl font-mono font-black tabular-nums leading-none", timeLeft <= 15 ? "text-red-600" : "text-black")} style={{ textShadow: '2px 2px 0px white' }}>
                {Math.floor(timeLeft / 60).toString().padStart(2, '0')}:{ (timeLeft % 60).toString().padStart(2, '0') }
              </div>
            </div>
          </div>
          <div className="h-8 w-1 bg-black hidden sm:block"></div>
          <div className="flex flex-col items-end relative comic-panel bg-yellow-300 px-3 sm:px-4 py-1.5">
            <span className="text-[10px] font-black text-black uppercase tracking-tighter hidden sm:block">Score</span>
            <div id="score" className="flex items-center gap-1.5 relative">
              <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
              <div className="text-2xl sm:text-3xl font-mono font-black text-black tabular-nums leading-none">
                {score.toString().padStart(4, '0')}
              </div>
              <AnimatePresence>
                {floatingScores.map(fs => (
                  <motion.div
                    key={fs.id}
                    initial={{ opacity: 0, y: 0, x: -10, scale: 0.5 }}
                    animate={{ opacity: 1, y: -30, x: -10, scale: 1.2 }}
                    exit={{ opacity: 0, y: -40, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={cn(
                      "absolute top-0 right-0 font-black text-xl font-mono drop-shadow-md",
                      fs.val > 0 ? "text-emerald-500" : "text-rose-500"
                    )}
                    style={{ textShadow: '1px 1px 0px #000' }}
                  >
                    {fs.val > 0 ? `+${fs.val}` : fs.val}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* Main Game Area */}
      <main id="game-area" className="flex-grow p-4 sm:p-8 flex flex-col md:flex-row gap-4 sm:gap-8 overflow-y-auto relative w-full items-start max-w-6xl mx-auto">
        {/* Overlays */}
        <AnimatePresence>
          {showTutorial && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            >
              <div className="comic-panel bg-white p-8 max-w-lg w-full relative">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-16 h-16 bg-yellow-300 comic-button-sm flex items-center justify-center">
                    {tutorialStepsData[tutorialStep].icon}
                  </div>
                  <button 
                    onClick={closeTutorial}
                    className="comic-button-sm px-3 py-1 bg-white text-black font-black uppercase text-sm"
                  >
                    Skip
                  </button>
                </div>
                
                <h2 className="text-3xl font-display font-black text-black mb-3 tracking-tight uppercase" style={{ textShadow: '2px 2px 0px #fde047' }}>
                  {tutorialStepsData[tutorialStep].title}
                </h2>
                
                <p className="text-black font-bold text-lg leading-relaxed mb-8 h-24">
                  {tutorialStepsData[tutorialStep].content}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <div className="flex gap-2">
                    {tutorialStepsData.map((_, i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "h-3 border-2 border-black transition-all duration-300",
                          i === tutorialStep ? "w-8 bg-black" : "w-3 bg-white"
                        )}
                      />
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={handlePrevTutorial}
                      disabled={tutorialStep === 0}
                      className="w-12 h-12 flex items-center justify-center comic-button bg-white text-black disabled:opacity-30 disabled:cursor-not-allowed"
                      aria-label="Previous step"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={handleNextTutorial}
                      className="h-12 px-6 flex items-center justify-center gap-2 comic-button bg-brand-teal text-black font-black uppercase text-lg"
                    >
                      {tutorialStep === tutorialStepsData.length - 1 ? 'Start Playing' : 'Next'}
                      {tutorialStep < tutorialStepsData.length - 1 && <ChevronRight className="w-5 h-5 -mr-1" />}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {gameState === 'idle' && !showTutorial && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex items-center justify-center bg-white/90 backdrop-blur-sm p-4"
            >
              <div className="comic-panel bg-white p-8 max-w-md w-full text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-yellow-400 border-4 border-black shadow-[4px_4px_0px_0px_#000] flex items-center justify-center mb-6">
                  <Play className="w-8 h-8 text-black ml-1" />
                </div>
                <h2 className="text-4xl font-display font-black text-black mb-4 tracking-tight uppercase" style={{ textShadow: '2px 2px 0px #3bcbb7' }}>Ready?</h2>
                
                <div className="flex w-full mb-6 bg-white border-4 border-black p-1 shadow-[4px_4px_0px_0px_#000]">
                  <button
                    onClick={() => setGameMode('standard')}
                    className={cn("flex-1 py-2 text-sm font-black uppercase transition-all", gameMode === 'standard' ? "bg-black text-white" : "text-black hover:bg-yellow-200")}
                  >
                    Standard
                  </button>
                  <button
                    onClick={() => setGameMode('daily')}
                    className={cn("flex-1 py-2 text-sm font-black uppercase transition-all", gameMode === 'daily' ? "bg-black text-white" : "text-black hover:bg-yellow-200")}
                  >
                    Daily Challenge
                  </button>
                </div>

                <p className="text-black font-bold mb-6 leading-relaxed">
                  {gameMode === 'standard' ? 'Match the GRC terms with their definitions across 100 levels.' : 'A unique daily set of 8 terms based on today\'s date. Global leaderboard resets daily!'}
                </p>
                
                {currentLeaderboard.length > 0 && (
                  <div className="w-full comic-panel bg-yellow-100 p-4 mb-6">
                    <h3 className="text-xs font-mono font-black text-black flex items-center justify-center gap-2 mb-3 uppercase tracking-wider" style={{ textShadow: '1px 1px 0px white' }}>
                      <Medal className="w-4 h-4 text-black" />
                      {gameMode === 'standard' ? 'Leaderboard' : 'Daily Leaderboard'}
                    </h3>
                    <div className="space-y-2">
                       {currentLeaderboard.slice(0, 5).map((hs, i) => {
                         const AvatarIcon = AVATAR_OPTIONS.find(a => a.id === hs.avatar)?.icon || User;
                         return (
                           <div key={i} className="flex justify-between items-center text-sm px-2 bg-white border-2 border-black p-1 shadow-[2px_2px_0px_0px_#000]">
                             <span className="font-black text-black flex items-center gap-2">
                               <span className="text-black font-mono text-xs w-4 text-right">{i + 1}.</span> 
                               <div className="w-6 h-6 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center shrink-0">
                                 <AvatarIcon className="w-3.5 h-3.5 text-black" />
                               </div>
                               <span className="truncate max-w-[120px]">{hs.name}</span>
                             </span>
                             <span className="font-mono font-black text-black">{hs.score}</span>
                           </div>
                         );
                       })}
                    </div>
                  </div>
                )}

                {achievements.length > 0 && (
                  <div className="w-full comic-panel bg-yellow-100 p-4 mb-6">
                    <h3 className="text-xs font-mono font-black text-black flex items-center justify-center gap-2 mb-3 uppercase tracking-wider" style={{ textShadow: '1px 1px 0px white' }}>
                      <Medal className="w-4 h-4 text-emerald-500" />
                      Achievements
                    </h3>
                    <div className="flex gap-2 justify-center flex-wrap">
                      {achievements.map(achId => {
                        const def = ACHIEVEMENT_DEFINITIONS[achId];
                        const Icon = def?.icon || Trophy;
                        return (
                          <div 
                            key={achId} 
                            className="group flex flex-col items-center justify-center gap-1 p-2 bg-white border-2 border-black relative cursor-pointer hover:bg-yellow-200 transition-colors shadow-[2px_2px_0px_0px_#000]"
                          >
                            <Icon className={cn("w-6 h-6", def?.color || "text-black")} />
                            <div className="absolute bottom-full mb-2 w-32 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white border-2 border-black text-black text-[10px] p-2 pointer-events-none z-50 text-center shadow-[4px_4px_0px_0px_#000]">
                              <span className="font-black block mb-0.5 text-xs">{def?.name}</span>
                              <span className="font-bold">{def?.desc}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="w-full mb-6">
                  <h3 className="text-sm font-black text-black mb-3 uppercase">Select Difficulty</h3>
                  <div className="flex gap-2 justify-center">
                    {(['easy', 'medium', 'hard'] as const).map(level => (
                      <button
                        key={level}
                        onClick={() => setDifficulty(level)}
                        className={cn(
                          "flex-1 py-2 px-3 text-sm font-black uppercase transition-all comic-button-sm",
                          difficulty === level 
                            ? "bg-brand-teal text-black"
                            : "bg-white text-black hover:bg-yellow-200"
                        )}
                      >
                        {level}
                        <div className="text-[10px] font-mono mt-0.5">
                          {level === 'easy' ? '120s' : level === 'medium' ? '90s' : '60s'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="w-full space-y-3">
                  <button 
                    onClick={() => {
                      setTutorialStep(0);
                      setShowTutorial(true);
                    }}
                    className="w-full comic-button bg-yellow-300 text-black font-black uppercase text-sm py-3 px-8 flex items-center justify-center gap-2"
                  >
                    <Lightbulb className="w-4 h-4 text-black" />
                    How to Play (Read First)
                  </button>
                  <button 
                    onClick={() => startGame(gameMode)}
                    className="w-full comic-button bg-brand-teal text-black font-black uppercase text-2xl py-3 px-8"
                  >
                    START {gameMode === 'daily' ? 'DAILY' : 'GAME'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {(gameState === 'gameover' || gameState === 'victory') && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex items-center justify-center bg-white/90 backdrop-blur-sm p-4"
            >
              <div className="comic-panel bg-white p-8 max-w-md w-full text-center flex flex-col items-center">
                <div ref={resultCardRef} className="w-full bg-white pb-4">
                  <div className={cn(
                    "w-16 h-16 border-4 border-black shadow-[4px_4px_0px_0px_#000] flex items-center justify-center mb-6 mx-auto",
                    gameState === 'victory' ? "bg-emerald-400" : "bg-red-500"
                  )}>
                    {gameState === 'victory' ? <Trophy className="w-8 h-8 text-black" /> : <Clock className="w-8 h-8 text-white" />}
                  </div>
                  <h2 className="text-4xl font-display font-black text-black mb-2 tracking-tight uppercase" style={{ textShadow: '2px 2px 0px ' + (gameState === 'victory' ? '#34d399' : '#f87171') }}>
                    {gameState === 'victory' ? "PERFECT!" : "GAME OVER!"}
                  </h2>
                  <p className="text-black font-bold mb-6 text-lg">
                    {gameState === 'victory' ? "You successfully matched all terms." : `Your score: ${score}`}
                  </p>
                  
                  <div className="bg-yellow-300 comic-panel p-6 w-full mb-6">
                     <div className="text-xs font-mono font-black text-black uppercase tracking-widest mb-1">YOUR SCORE</div>
                     <div className={cn(
                       "font-mono font-black text-5xl tabular-nums tracking-tighter",
                       score > 0 ? "text-black" : "text-red-600"
                     )} style={{ textShadow: '2px 2px 0px white' }}>
                       {score.toString().padStart(4, '0')}
                     </div>
                  </div>

                  {levelStats.length > 0 && (
                    <div className="w-full bg-white border-4 border-black p-4 mb-6 shadow-[4px_4px_0px_0px_#000]">
                      <h3 className="text-xs font-mono font-black text-black flex items-center justify-center gap-2 mb-3 uppercase tracking-wider">
                        Level Progress (Seconds)
                      </h3>
                      <div className="w-full h-32">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={levelStats}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                            <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} width={25} />
                            <Tooltip 
                              contentStyle={{ borderRadius: '8px', fontSize: '12px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                              formatter={(value: number) => [`${value}s`, 'Time']}
                            />
                            <Line type="monotone" dataKey="time" stroke="#00A389" strokeWidth={2} dot={{ r: 3, fill: '#00A389', strokeWidth: 0 }} activeDot={{ r: 5, strokeWidth: 0 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 w-full mb-6 relative z-10 justify-center">
                  <button
                    onClick={() => handleShare('twitter')}
                    disabled={isSharing}
                    className="flex-1 flex gap-2 items-center justify-center py-2 px-3 comic-button bg-[#1DA1F2] text-white text-sm font-black transition-colors disabled:opacity-50"
                  >
                    <Twitter className="w-4 h-4" /> Twitter
                  </button>
                  <button
                    onClick={() => handleShare('linkedin')}
                    disabled={isSharing}
                    className="flex-1 flex gap-2 items-center justify-center py-2 px-3 comic-button bg-[#0A66C2] text-white text-sm font-black transition-colors disabled:opacity-50"
                  >
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </button>
                  <button
                    onClick={() => handleShare('copy')}
                    disabled={isSharing}
                    className="px-3 py-2 comic-button bg-white text-black transition-colors disabled:opacity-50"
                    title="Copy Image URL"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                {isHighScore && !scoreSubmitted ? (
                   <form onSubmit={handleScoreSubmit} className="w-full mb-8 comic-panel bg-yellow-100 p-4">
                      <h3 className="text-sm font-black text-black mb-3 flex items-center justify-center gap-2 uppercase">
                        <Trophy className="w-4 h-4 text-emerald-500" /> New High Score!
                      </h3>
                      
                      <div className="flex justify-center gap-2 mb-4">
                        {AVATAR_OPTIONS.map(({ id, icon: Icon }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setSelectedAvatar(id)}
                            className={cn(
                              "p-2 border-2 border-black transition-all comic-button-sm",
                              selectedAvatar === id 
                                ? "bg-black text-yellow-300" 
                                : "bg-white text-black hover:bg-yellow-200"
                            )}
                          >
                            <Icon className="w-5 h-5" />
                          </button>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={playerName}
                          onChange={(e) => setPlayerName(e.target.value)}
                          placeholder="ENTER YOUR NAME..."
                          maxLength={15}
                          className="flex-1 px-4 py-2 border-4 border-black font-black uppercase text-sm focus:outline-none focus:bg-yellow-100 outline-none"
                        />
                        <button 
                          type="submit"
                          disabled={!playerName.trim()}
                          className="comic-button bg-brand-teal disabled:opacity-50 text-black font-black uppercase px-4 py-2 transition-colors text-sm shrink-0"
                        >
                          SAVE
                        </button>
                      </div>
                   </form>
                ) : (currentLeaderboard.length > 0 && (
                  <div className="w-full comic-panel bg-yellow-100 p-4 mb-6">
                    <h3 className="text-xs font-mono font-black text-black flex items-center justify-center gap-2 mb-3 uppercase tracking-wider" style={{ textShadow: '1px 1px 0px white' }}>
                      <Medal className="w-4 h-4 text-emerald-500" />
                      {gameMode === 'standard' ? 'Leaderboard' : 'Daily Leaderboard'}
                    </h3>
                    <div className="space-y-2">
                      {currentLeaderboard.slice(0, 5).map((hs, i) => {
                        const AvatarIcon = AVATAR_OPTIONS.find(a => a.id === hs.avatar)?.icon || User;
                        return (
                           <div key={i} className="flex justify-between items-center text-sm px-2 bg-white border-2 border-black p-1 shadow-[2px_2px_0px_0px_#000]">
                             <span className="font-black text-black flex items-center gap-2">
                               <span className="text-black font-mono text-xs w-4 text-right">{i + 1}.</span> 
                               <div className="w-6 h-6 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center shrink-0">
                                 <AvatarIcon className="w-3.5 h-3.5 text-black" />
                               </div>
                               <span className="truncate max-w-[120px]">{hs.name}</span>
                             </span>
                             <span className="font-mono font-black text-black">{hs.score}</span>
                           </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {achievements.length > 0 && (
                  <div className="w-full comic-panel bg-yellow-100 p-4 mb-6">
                    <h3 className="text-xs font-mono font-black text-black flex items-center justify-center gap-2 mb-3 uppercase tracking-wider" style={{ textShadow: '1px 1px 0px white' }}>
                      <Medal className="w-4 h-4 text-emerald-500" />
                      Achievements
                    </h3>
                    <div className="flex gap-2 justify-center flex-wrap">
                      {achievements.map(achId => {
                        const def = ACHIEVEMENT_DEFINITIONS[achId];
                        const Icon = def?.icon || Trophy;
                        return (
                          <div 
                            key={achId} 
                            className="group flex flex-col items-center justify-center gap-1 p-2 bg-white border-2 border-black relative cursor-pointer hover:bg-yellow-200 transition-colors shadow-[2px_2px_0px_0px_#000]"
                          >
                            <Icon className={cn("w-6 h-6", def?.color || "text-black")} />
                            <div className="absolute bottom-full mb-2 w-32 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white border-2 border-black text-black text-[10px] p-2 pointer-events-none z-50 text-center shadow-[4px_4px_0px_0px_#000]">
                              <span className="font-black block mb-0.5 text-xs">{def?.name}</span>
                              <span className="font-bold">{def?.desc}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button 
                  onClick={() => startGame(gameMode)}
                  className="w-full comic-button bg-brand-teal text-black font-black uppercase text-2xl py-3 px-8"
                >
                  PLAY AGAIN
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Terms Column */}
        <div id="terms-container" className="w-full md:w-1/3 flex flex-col gap-3 justify-center h-full">
          {shuffledTerms.map((item) => (
            <AnimatePresence key={`term-${item.id}`}>
              {!roundMatchedIds.has(item.id) && (
                <motion.button
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTermClick(item.id)}
                  className={cn(
                    "p-3 sm:p-4 comic-button transition-all text-left flex items-center justify-between",
                    selectedTermId === item.id && flashStatus === null && "bg-black text-yellow-300 scale-[1.02]",
                    selectedTermId === item.id && flashStatus === 'success' && "bg-emerald-400 border-black",
                    selectedTermId === item.id && flashStatus === 'error' && "bg-red-500 border-black",
                    hintId === item.id && selectedTermId !== item.id && "bg-yellow-400 border-black scale-[1.02] z-10",
                    selectedTermId !== item.id && hintId !== item.id && "bg-white hover:bg-yellow-200"
                  )}
                >
                  <span className={cn(
                    "text-sm sm:text-base font-black uppercase tracking-wide",
                    selectedTermId === item.id && flashStatus === null ? "text-yellow-300" : "text-black"
                  )}>
                    {item.term}
                  </span>
                  {selectedTermId === item.id && flashStatus === 'success' && (
                    <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                  )}
                </motion.button>
              )}
            </AnimatePresence>
          ))}
        </div>

        {/* Definitions Column */}
        <div id="definitions-container" className="w-full md:w-2/3 flex flex-col gap-3 justify-center h-full pb-8 md:pb-0 relative">
          {shuffledDefs.map((item) => (
            <AnimatePresence key={`def-${item.id}`}>
              {!roundMatchedIds.has(item.id) && (
                <motion.button
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleDefClick(item.id)}
                  className={cn(
                    "speech-bubble transition-all text-left flex items-center min-h-[4rem]",
                    selectedDefId === item.id && flashStatus === null && "bg-yellow-300 scale-[1.02]", 
                    selectedDefId === item.id && flashStatus === 'success' && "bg-emerald-400",
                    selectedDefId === item.id && flashStatus === 'error' && "bg-red-500 animate-pulse",
                    hintId === item.id && selectedDefId !== item.id && "bg-yellow-400 scale-[1.02] z-10",
                    selectedDefId !== item.id && hintId !== item.id && "bg-white hover:bg-yellow-200"
                  )}
                >
                  <p className={cn(
                    "leading-tight text-sm font-bold",
                    selectedDefId === item.id && flashStatus === null && "text-black",
                    selectedDefId === item.id && flashStatus === 'success' && "text-black",
                    selectedDefId === item.id && flashStatus === 'error' && "text-black",
                    selectedDefId !== item.id && "text-black"
                  )}>
                    {item.definition}
                  </p>
                </motion.button>
              )}
            </AnimatePresence>
          ))}
          
          {/* Feedback Message Area */}
          <div id="feedback-message" className="absolute bottom-[-1rem] left-0 right-0 flex justify-center pointer-events-none z-30">
            <AnimatePresence>
              {flashStatus === 'success' && roundMatchedIds.size !== shuffledTerms.length - 1 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-emerald-400 text-black border-2 border-black shadow-[4px_4px_0px_0px_#000] px-4 py-2 font-black uppercase text-sm">
                  Correct Match! {multiplierActive ? '+20 Pts (x2)' : '+10 Pts'}
                </motion.div>
              )}
              {flashStatus === 'success' && roundMatchedIds.size === shuffledTerms.length - 1 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-yellow-400 text-black border-2 border-black shadow-[4px_4px_0px_0px_#000] px-4 py-2 font-black uppercase text-sm">
                  Level Completed! +30 Seconds
                </motion.div>
              )}
              {flashStatus === 'error' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-red-500 text-black border-2 border-black shadow-[4px_4px_0px_0px_#000] px-4 py-2 font-black uppercase text-sm">
                  Incorrect Match! -5 Pts
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="h-16 comic-panel bg-white border-l-0 border-r-0 border-b-0 px-4 sm:px-8 flex items-center justify-between shrink-0 z-10 w-full relative shadow-[0_-1px_2px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-4 text-black shrink-0">
          <p className="text-sm font-black uppercase">Progress: <span className="text-black">{totalMatched} / {gameMode === 'daily' ? 8 : 800}</span> <span className="hidden sm:inline">Terms</span></p>
        </div>
        
        {/* Level Progress Bar */}
        <div className={cn("flex-1 max-w-md xl:max-w-xl mx-8 items-center hidden lg:flex bg-white border-4 border-black h-4 overflow-hidden relative", multiplierActive && "ring-4 ring-yellow-400 ring-offset-2")}>
           <div 
             className={cn("absolute top-0 left-0 h-full border-r-4 border-black transition-all duration-500", multiplierActive ? "bg-emerald-400" : "bg-yellow-400")}
             style={{ width: `${(roundIndex / (gameMode === 'daily' ? 1 : 100)) * 100}%` }}
           />
        </div>

        <div className="flex gap-2 sm:gap-3 shrink-0">
          {gameState === 'playing' ? (
              <>
                <button
                  onClick={handleHintClick}
                  disabled={!!hintId || score < 15}
                  className="px-3 sm:px-4 py-2 comic-button-sm bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm font-black text-black uppercase transition-all flex items-center gap-1.5"
                  title="Hint (-15 Pts)"
                >
                  <Lightbulb className="w-4 h-4" />
                  <span className="hidden sm:inline">Hint</span>
                </button>
                <button 
                  onClick={() => setGameState('gameover')}
                  className="px-4 sm:px-6 py-2 comic-button-sm bg-white text-xs sm:text-sm font-black text-black uppercase transition-all"
                >
                  Restart
                </button>
              </>
            ) : (
              <button 
                onClick={startGame}
                className="px-4 sm:px-6 py-2 comic-button-sm bg-brand-teal text-xs sm:text-sm font-black uppercase text-black transition-all"
              >
                New Game
              </button>
            )}
        </div>
      </footer>

      {/* Achievement Toast */}
      <AnimatePresence>
        {activeAchievementToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 comic-panel bg-yellow-300 px-4 py-3 flex items-center gap-3 max-w-sm w-full mx-4"
          >
            {(() => {
              const def = ACHIEVEMENT_DEFINITIONS[activeAchievementToast];
              const Icon = def?.icon || Trophy;
              return (
                <>
                  <div className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center shrink-0">
                    <Icon className={cn("w-5 h-5", def?.color)} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-black uppercase tracking-widest mb-0.5">Achievement Unlocked!</div>
                    <div className="text-sm font-black text-black uppercase">{def?.name}</div>
                    <div className="text-xs text-black font-bold">{def?.desc}</div>
                  </div>
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
