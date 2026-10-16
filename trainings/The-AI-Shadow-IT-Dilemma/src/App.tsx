import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, TrendingUp, HeartHandshake, AlertTriangle, ArrowRight, Play, RefreshCcw, Lightbulb, Settings as SettingsIcon, Printer, CheckCircle2, BookOpen, X, Save, Trophy } from 'lucide-react';
import { GAME_CHAPTERS, ACHIEVEMENTS, GLOSSARY } from './data';
import { Metric, Option, GameState, SoundEffectType, Mood } from './types';
import { ComicButton } from './components/ComicButton';
import { SpeechBubble } from './components/SpeechBubble';
import { VisualSound } from './components/VisualSound';
import { FloatingNumber } from './components/FloatingNumber';
import { TimerBar } from './components/TimerBar';
import { ProgressMap } from './components/ProgressMap';

const INITIAL_STATE: GameState = {
  currentChapterIndex: 0,
  currentSceneIndex: 0,
  scores: { 'Risk Mitigation': 50, 'Business Enablement': 50, 'Trust': 50 },
  flags: [],
  achievements: [],
  isComplete: false,
  settings: { textSpeed: 'normal', timersEnabled: true },
  characterMoods: { sarah: 'neutral', dave: 'neutral', ceo: 'neutral', legal: 'neutral' },
  history: []
};

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [activeSound, setActiveSound] = useState<SoundEffectType | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showGlossaryModal, setShowGlossaryModal] = useState(false);
  const [lastScoreImpacts, setLastScoreImpacts] = useState<Record<Metric, number> | null>(null);
  const [shake, setShake] = useState(false);
  const [showSavedToast, setShowSavedToast] = useState(false);
  const [lastAchievement, setLastAchievement] = useState<string | null>(null);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('shadowItGameState');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.currentChapterIndex !== undefined) {
          setGameState(prev => ({
            ...prev,
            ...parsed,
            settings: { ...prev.settings, ...(parsed.settings || {}) },
            characterMoods: { ...prev.characterMoods, ...(parsed.characterMoods || {}) }
          }));
          setHasStarted(true);
        }
      } catch (e) {
        console.error("Failed to load saved state", e);
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    if (hasStarted) {
      localStorage.setItem('shadowItGameState', JSON.stringify(gameState));
      setShowSavedToast(true);
      const t = setTimeout(() => setShowSavedToast(false), 2000);
      return () => clearTimeout(t);
    }
  }, [gameState, hasStarted]);

  // Auto-scroll to bottom when new content appears
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedOption, gameState.currentSceneIndex, showHint]);

  const currentChapter = GAME_CHAPTERS[gameState.currentChapterIndex];
  const currentScene = currentChapter?.scenes[gameState.currentSceneIndex];

  // Filter options based on required flags
  const availableOptions = currentScene?.options.filter(opt => {
    if (!opt.requiredFlags || opt.requiredFlags.length === 0) return true;
    return opt.requiredFlags.every(flag => gameState.flags.includes(flag));
  }) || [];

  const handleOptionSelect = (option: Option) => {
    setSelectedOption(option);
    setShowHint(false);
    
    if (option.soundEffect) {
      setActiveSound(option.soundEffect);
    }

    // Trigger screen shake on bad decisions
    if (Object.values(option.metricImpacts).some(val => val <= -15)) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
    
    setLastScoreImpacts(option.metricImpacts);

    setGameState(prev => {
      const newScores = { ...prev.scores };
      let trustImpact = 0;
      
      (Object.keys(option.metricImpacts) as Metric[]).forEach(metric => {
        const impact = option.metricImpacts[metric];
        newScores[metric] = Math.max(0, Math.min(100, newScores[metric] + impact));
        if (metric === 'Trust') trustImpact = impact;
      });

      const newFlags = [...prev.flags];
      if (option.setFlags) {
        option.setFlags.forEach(flag => {
          if (!newFlags.includes(flag)) newFlags.push(flag);
        });
      }
      
      const newHistory = [...prev.history, {
        chapterId: currentChapter.id,
        sceneId: currentScene.id,
        optionId: option.id
      }];

      // Update character mood based on trust impact
      const newMoods = { ...prev.characterMoods };
      if (currentScene.characterId) {
        if (trustImpact > 0) newMoods[currentScene.characterId] = 'happy';
        else if (trustImpact < 0) newMoods[currentScene.characterId] = 'angry';
        else newMoods[currentScene.characterId] = 'neutral';
      }

      return {
        ...prev,
        scores: newScores,
        flags: newFlags,
        history: newHistory,
        characterMoods: newMoods
      };
    });
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!hasStarted || gameState.isComplete || showSettings || showGlossaryModal) return;
      if (selectedOption) return; // Wait for user to click next, or we could support Enter to go next
      
      const keyMap: Record<string, number> = { '1': 0, '2': 1, '3': 2 };
      if (e.key in keyMap) {
        const idx = keyMap[e.key];
        if (availableOptions[idx]) {
          handleOptionSelect(availableOptions[idx]);
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, gameState.isComplete, showSettings, showGlossaryModal, selectedOption, availableOptions]);

  const handleTimeExpire = () => {
    // Automatically select the worst option (highest negative impact) if time runs out
    const worstOption = availableOptions.reduce((prev, curr) => {
      const prevScore = Object.values(prev.metricImpacts).reduce((a, b) => a + b, 0);
      const currScore = Object.values(curr.metricImpacts).reduce((a, b) => a + b, 0);
      return currScore < prevScore ? curr : prev;
    }, availableOptions[0]);
    
    handleOptionSelect(worstOption);
  };

  const checkAchievements = (state: GameState) => {
    const earned = [...state.achievements];
    let newAchievement = null;
    
    const tryAward = (id: string) => {
      if (!earned.includes(id)) {
        earned.push(id);
        newAchievement = id;
      }
    };
    
    if (state.scores['Trust'] >= 80 && state.scores['Risk Mitigation'] >= 80) tryAward('diplomat');
    if (state.flags.includes('hardline_sarah')) tryAward('iron_fist');
    if (state.flags.includes('educated_sarah')) tryAward('gdpr_master');
    if (state.flags.includes('enterprise_budget_approved')) tryAward('innovator');
    
    if (earned.length > state.achievements.length) {
      setGameState(prev => ({ ...prev, achievements: earned }));
      if (newAchievement) {
        setLastAchievement(newAchievement);
        setTimeout(() => setLastAchievement(null), 4000);
      }
    }
  };

  const handleNext = () => {
    if (!selectedOption) return;
    
    setLastScoreImpacts(null);
    checkAchievements(gameState);

    if (selectedOption.nextSceneId) {
      const nextIndex = currentChapter.scenes.findIndex(s => s.id === selectedOption.nextSceneId);
      if (nextIndex !== -1) {
        setGameState(prev => ({ ...prev, currentSceneIndex: nextIndex }));
        setSelectedOption(null);
        return;
      }
    }

    if (gameState.currentChapterIndex < GAME_CHAPTERS.length - 1) {
      setGameState(prev => ({
        ...prev,
        currentChapterIndex: prev.currentChapterIndex + 1,
        currentSceneIndex: 0
      }));
      setSelectedOption(null);
    } else {
      setGameState(prev => ({ ...prev, isComplete: true }));
    }
  };

  const handleRestart = () => {
    setHasStarted(false);
    setGameState(INITIAL_STATE);
    setSelectedOption(null);
    setLastScoreImpacts(null);
    localStorage.removeItem('shadowItGameState');
  };

  const useHint = () => {
    if (gameState.scores['Trust'] >= 10) {
      setGameState(prev => ({
        ...prev,
        scores: { ...prev.scores, Trust: prev.scores['Trust'] - 5 }
      }));
      setShowHint(true);
    }
  };

  const renderScoreBar = (label: string, value: number, Icon: any, colorClass: string) => {
    const impact = lastScoreImpacts ? lastScoreImpacts[label as Metric] : 0;
    return (
      <div className="flex flex-col gap-1 flex-1 min-w-[70px] max-w-[100px] sm:max-w-[150px] relative">
        <div className="flex justify-between items-center text-[10px] sm:text-xs font-bold uppercase tracking-wider font-bangers">
          <span className="flex items-center gap-1"><Icon size={12} className="sm:w-3.5 sm:h-3.5" /> <span className="hidden sm:inline">{label}</span><span className="sm:hidden">{label.substring(0,3)}</span></span>
          <span>{value}</span>
        </div>
        <div className="h-4 w-full bg-slate-200 border-2 border-black rounded-full overflow-hidden relative">
          <motion.div 
            initial={false}
            animate={{ width: `${value}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.8 }}
            className={`h-full bg-stripes ${colorClass}`}
          />
        </div>
        {impact !== 0 && <FloatingNumber value={impact} label={label} key={`${gameState.currentSceneIndex}-${label}`} />}
      </div>
    );
  };

  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-cyan-300 p-4 sm:p-8 flex flex-col items-center justify-center bg-halftone" style={{ backgroundColor: '#67e8f9' }}>
        <div className="fixed inset-0 pointer-events-none z-[100] border-[12px] border-white outline outline-[8px] outline-black outline-offset-[-12px]"></div>
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-3xl w-full bg-white border-[6px] sm:border-8 border-black p-6 sm:p-12 rounded-2xl sm:rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-4 bg-yellow-400 border-b-4 border-black bg-stripes"></div>
          <AlertTriangle size={64} className="mx-auto mb-6 text-red-500 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]" />
          <motion.h1 
            animate={{ y: [0, -10, 0] }} 
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-5xl md:text-7xl font-bangers tracking-wide mb-6 text-black relative" 
            style={{ textShadow: '6px 6px 0px #FACC15' }}
          >
            The AI Shadow-IT Dilemma
          </motion.h1>
          <p className="text-xl md:text-2xl font-bold mb-12 max-w-2xl mx-auto border-4 border-black p-6 bg-slate-50 rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] font-comic">
            You are the GRC Officer. A rogue marketing department is uploading customer data to unapproved AI tools. Can you protect the enterprise without destroying innovation?
          </p>
          <ComicButton onClick={() => setHasStarted(true)} className="text-xl sm:text-3xl py-3 px-6 sm:py-4 sm:px-12 font-bangers tracking-wider w-full sm:w-auto flex justify-center">
            <span className="flex items-center gap-2">START INVESTIGATION <Play fill="currentColor" size={28} /></span>
          </ComicButton>
          
          <button 
            onClick={() => setShowSettings(true)}
            className="mt-8 flex items-center justify-center gap-2 mx-auto font-bangers tracking-widest text-xl hover:text-indigo-600 transition-colors"
          >
            <SettingsIcon /> SETTINGS
          </button>
        </motion.div>
        
        {/* Settings Modal */}
        <AnimatePresence>
          {showSettings && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white border-[6px] sm:border-8 border-black p-6 sm:p-8 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] max-w-sm w-full"
              >
                <h2 className="text-3xl sm:text-4xl font-bangers mb-6 border-b-4 border-black pb-2 text-center">Settings</h2>
                
                <div className="flex flex-col gap-6 mb-8">
                  <div>
                    <label className="font-bangers text-2xl block mb-2">Text Speed</label>
                    <select 
                      className="w-full border-4 border-black p-2 font-bold font-comic rounded-lg bg-yellow-100"
                      value={gameState.settings.textSpeed}
                      onChange={(e) => setGameState(prev => ({...prev, settings: {...prev.settings, textSpeed: e.target.value as 'fast'|'normal'|'instant'}}))}
                    >
                      <option value="normal">Normal</option>
                      <option value="fast">Fast</option>
                      <option value="instant">Instant</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="font-bangers text-2xl flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="w-6 h-6 border-4 border-black rounded appearance-none checked:bg-black checked:after:content-['✓'] checked:after:text-white flex items-center justify-center"
                        checked={gameState.settings.timersEnabled}
                        onChange={(e) => setGameState(prev => ({...prev, settings: {...prev.settings, timersEnabled: e.target.checked}}))}
                      />
                      Enable High-Tension Timers
                    </label>
                  </div>
                </div>
                
                <ComicButton onClick={() => setShowSettings(false)} className="w-full text-center block">
                  SAVE & CLOSE
                </ComicButton>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (gameState.isComplete) {
    const isSuccess = gameState.scores['Risk Mitigation'] > 60 && gameState.scores['Business Enablement'] > 60;
    
    return (
      <div className="min-h-screen bg-emerald-300 p-4 sm:p-8 flex flex-col items-center justify-center bg-halftone" style={{ backgroundColor: '#6ee7b7' }}>
        <div className="fixed inset-0 pointer-events-none z-[100] border-[12px] border-white outline outline-[8px] outline-black outline-offset-[-12px] no-print"></div>
        {/* Printable Certificate */}
        <div className="hidden print-certificate bg-white p-6 sm:p-12 text-center h-full border-[8px] sm:border-[12px] border-double border-black">
           <h1 className="text-4xl sm:text-6xl font-bangers mb-2 uppercase tracking-widest text-indigo-700">Certificate of Completion</h1>
           <h2 className="text-2xl sm:text-3xl font-bangers mb-8 sm:mb-12 text-slate-600">The AI Shadow-IT Dilemma</h2>
           
           <p className="text-lg sm:text-2xl font-comic font-bold mb-4">This certifies that the player has successfully completed the GRC Simulation.</p>
           <p className="text-base sm:text-xl font-comic mb-8 sm:mb-12 italic">Mastery demonstrated in Data Privacy, Vendor Risk, and AI Governance.</p>
           
           <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-12 mb-8 sm:mb-12">
             <div className="text-center border-4 border-black p-4 rounded-xl">
               <div className="font-bangers text-3xl text-green-600">{gameState.scores['Risk Mitigation']}</div>
               <div className="font-bold uppercase">Risk Score</div>
             </div>
             <div className="text-center border-4 border-black p-4 rounded-xl">
               <div className="font-bangers text-3xl text-blue-600">{gameState.scores['Business Enablement']}</div>
               <div className="font-bold uppercase">Enablement Score</div>
             </div>
             <div className="text-center border-4 border-black p-4 rounded-xl">
               <div className="font-bangers text-3xl text-pink-600">{gameState.scores['Trust']}</div>
               <div className="font-bold uppercase">Trust Score</div>
             </div>
           </div>

           {gameState.achievements.length > 0 && (
             <div className="mt-8 text-left max-w-2xl mx-auto">
               <h3 className="font-bangers text-2xl mb-4 border-b-2 border-black">Earned Accolades</h3>
               <ul className="list-disc pl-6 font-comic font-bold">
                 {gameState.achievements.map(a => <li key={a}>{ACHIEVEMENTS.find(ach => ach.id === a)?.title}</li>)}
               </ul>
             </div>
           )}
           
           <div className="mt-20 flex justify-between px-20 border-t-2 border-dashed border-black pt-8">
             <div className="font-bangers text-xl">Authorized by: GRC Department</div>
             <div className="font-bangers text-xl">Date: {new Date().toLocaleDateString()}</div>
           </div>
        </div>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-4xl w-full bg-white border-[6px] sm:border-8 border-black p-6 sm:p-12 rounded-2xl sm:rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] text-center no-print my-8"
        >
          <h1 className="text-4xl sm:text-6xl font-bangers tracking-wider mb-4 text-black" style={{ textShadow: '4px 4px 0px #FACC15' }}>
            {isSuccess ? 'ENTERPRISE SECURED!' : 'GOVERNANCE FAILED!'}
          </h1>
          <p className="text-lg sm:text-2xl mb-8 font-bold font-comic">
            {isSuccess 
              ? "You successfully navigated the AI governance minefield, enabling innovation while maintaining compliance." 
              : "Your approach created too much friction or left the company exposed to unacceptable risks."}
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-4 sm:gap-8 mb-8 bg-slate-50 border-4 border-black p-6 sm:p-8 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex flex-col items-center gap-2 flex-1">
              <Shield size={48} className={gameState.scores['Risk Mitigation'] > 60 ? 'text-green-500' : 'text-red-500'} />
              <span className="font-bangers text-2xl uppercase tracking-wider">Risk</span>
              <span className="text-5xl font-black">{gameState.scores['Risk Mitigation']}</span>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1 border-y-4 md:border-y-0 md:border-x-4 border-black py-4 md:py-0">
              <TrendingUp size={48} className={gameState.scores['Business Enablement'] > 60 ? 'text-green-500' : 'text-red-500'} />
              <span className="font-bangers text-2xl uppercase tracking-wider">Enablement</span>
              <span className="text-5xl font-black">{gameState.scores['Business Enablement']}</span>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1">
              <HeartHandshake size={48} className={gameState.scores['Trust'] > 60 ? 'text-green-500' : 'text-red-500'} />
              <span className="font-bangers text-2xl uppercase tracking-wider">Trust</span>
              <span className="text-5xl font-black">{gameState.scores['Trust']}</span>
            </div>
          </div>

          <div className="mb-8 text-left border-4 border-black p-6 rounded-2xl bg-blue-50 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="font-bangers text-3xl mb-4 border-b-4 border-black pb-2">Action Report (Key Decisions)</h3>
            <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-2">
              {gameState.history.map((record, i) => {
                const chapter = GAME_CHAPTERS.find(c => c.id === record.chapterId);
                const scene = chapter?.scenes.find(s => s.id === record.sceneId);
                const option = scene?.options.find(o => o.id === record.optionId);
                if (!option) return null;
                return (
                  <div key={i} className="flex gap-2 items-start bg-white border-2 border-black p-3 rounded-lg">
                    <CheckCircle2 className="text-blue-500 shrink-0 mt-1" size={20} />
                    <p className="font-comic font-bold text-sm">{option.feedback}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {gameState.achievements.length > 0 && (
            <div className="mb-8 text-left border-4 border-black p-6 rounded-2xl bg-yellow-100 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="font-bangers text-3xl mb-4">Achievements Unlocked!</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {gameState.achievements.map(achId => {
                  const ach = ACHIEVEMENTS.find(a => a.id === achId);
                  return ach ? (
                    <div key={ach.id} className="flex gap-3 items-start bg-white border-2 border-black p-3 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      <div className="text-3xl">{ach.icon}</div>
                      <div>
                        <div className="font-bold text-lg leading-tight font-bangers tracking-wide">{ach.title}</div>
                        <div className="text-sm font-comic font-medium">{ach.description}</div>
                      </div>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <ComicButton onClick={handleRestart} variant="secondary" className="text-2xl font-bangers tracking-wider">
              <span className="flex items-center gap-2"><RefreshCcw /> RESTART</span>
            </ComicButton>
            <ComicButton onClick={() => window.print()} className="text-2xl font-bangers tracking-wider bg-purple-400 hover:bg-purple-300">
              <span className="flex items-center gap-2"><Printer /> PRINT CERTIFICATE</span>
            </ComicButton>
          </div>
        </motion.div>
      </div>
    );
  }

  // Dynamic background color based on tension/chapter
  const bgColors = ['#fbcfe8', '#fed7aa', '#fde047', '#fca5a5', '#d9f99d']; // pink, orange, yellow, red, lime
  const activeBgColor = currentScene?.isHighTension ? '#fca5a5' : bgColors[gameState.currentChapterIndex % bgColors.length];

  return (
    <div 
      className={`min-h-screen flex flex-col font-sans bg-halftone relative ${shake ? 'animate-shake' : ''}`}
      style={{ backgroundColor: activeBgColor, transition: 'background-color 0.5s' }}
    >
      <div className="fixed inset-0 pointer-events-none z-[100] border-[12px] border-white outline outline-[8px] outline-black outline-offset-[-12px] no-print"></div>
      
      {activeSound && (
        <VisualSound type={activeSound} onComplete={() => setActiveSound(null)} />
      )}
      
      <AnimatePresence>
        {lastAchievement && (
          <motion.div 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 20, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-[200] bg-yellow-300 border-4 border-black p-4 rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center gap-4 min-w-[300px]"
          >
            <Trophy size={32} className="text-yellow-600" />
            <div>
              <div className="font-bangers text-xl">ACHIEVEMENT UNLOCKED!</div>
              <div className="font-comic font-bold">{ACHIEVEMENTS.find(a => a.id === lastAchievement)?.title}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSavedToast && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 right-4 bg-black text-white font-bangers px-4 py-2 rounded-xl z-[150] flex items-center gap-2"
          >
            <Save size={16} /> GAME SAVED
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Top Navigation / Dashboard */}
      <header className="no-print bg-white border-b-4 border-black p-3 sm:p-4 sticky top-0 z-50 shadow-md flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="font-bangers text-2xl tracking-widest px-4 py-2 bg-yellow-300 border-4 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-[-2deg]">
            GRC DASHBOARD
          </div>
          <button onClick={() => setShowGlossaryModal(true)} className="hover:text-blue-600 transition-colors" title="Glossary">
            <BookOpen size={28} />
          </button>
          <button onClick={() => setShowSettings(true)} className="hover:text-indigo-600 transition-colors" title="Settings">
            <SettingsIcon size={28} />
          </button>
        </div>
        
        <ProgressMap currentIndex={gameState.currentChapterIndex} />
        
        <div className="flex gap-2 sm:gap-6 w-full md:w-auto justify-center">
          {renderScoreBar('Risk', gameState.scores['Risk Mitigation'], Shield, 'bg-green-400')}
          {renderScoreBar('Enable', gameState.scores['Business Enablement'], TrendingUp, 'bg-blue-400')}
          {renderScoreBar('Trust', gameState.scores['Trust'], HeartHandshake, 'bg-pink-400')}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="no-print flex-1 w-full max-w-4xl mx-auto p-4 flex flex-col">
        
        {/* Chapter Header */}
        {currentChapter && (
          <motion.div 
            key={currentChapter.id}
            initial={{ opacity: 0, y: -50, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            className="mb-8 text-center bg-white border-4 border-black rounded-2xl p-4 sm:p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          >
            <h2 className="text-3xl sm:text-5xl font-bangers tracking-wider mb-2 text-indigo-600 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">{currentChapter.title}</h2>
            <p className="font-bold text-lg font-comic text-slate-800">{currentChapter.description}</p>
          </motion.div>
        )}

        {/* Scene Content - Comic Panel Style */}
        <AnimatePresence mode="wait">
          {currentScene && (
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1 flex flex-col bg-white/90 backdrop-blur-sm border-4 border-black p-4 sm:p-8 rounded-3xl shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] mb-8"
            >
            {currentScene.isHighTension && (
              <div className="absolute top-4 right-4 bg-red-500 text-white font-bangers px-3 py-1 border-2 border-black rotate-[15deg] shadow-[2px_2px_0_rgba(0,0,0,1)] animate-pulse">
                HIGH TENSION!
              </div>
            )}
            
            <SpeechBubble 
              characterId={currentScene.characterId}
              text={currentScene.dialogue}
              isHighTension={currentScene.isHighTension}
              mood={gameState.characterMoods?.[currentScene.characterId] || 'neutral'}
              textSpeed={gameState.settings?.textSpeed || 'normal'}
            />

            {/* Options or Feedback */}
            <div className="mt-auto pt-4 flex flex-col gap-4">
              {!selectedOption ? (
                <>
                  {currentScene.timeLimit && (
                    <TimerBar 
                      duration={currentScene.timeLimit} 
                      onExpire={handleTimeExpire} 
                      enabled={gameState.settings.timersEnabled} 
                    />
                  )}
                  {availableOptions.map((option) => (
                    <ComicButton 
                      key={option.id} 
                      onClick={() => handleOptionSelect(option)}
                      variant="secondary"
                      className="w-full !text-lg !font-bold font-comic shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
                    >
                      {option.text}
                    </ComicButton>
                  ))}
                  
                  {!showHint && (
                    <button 
                      onClick={useHint}
                      className="mt-4 flex items-center justify-center gap-2 font-bangers text-xl text-yellow-600 hover:text-yellow-700 transition-colors"
                    >
                      <Lightbulb /> GET A HINT (-5 Trust)
                    </button>
                  )}
                  {showHint && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 bg-yellow-100 border-4 border-dashed border-yellow-500 p-4 rounded-xl font-comic font-bold"
                    >
                      <span className="flex items-center gap-2 text-yellow-700 mb-2"><Lightbulb /> Consultant's Advice:</span>
                      Look for the option that balances risk mitigation without completely blocking the business unit. Beware of extreme reactions!
                    </motion.div>
                  )}
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-yellow-200 border-4 border-black p-4 sm:p-6 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-white border-4 border-black flex items-center justify-center shadow-[2px_2px_0_rgba(0,0,0,1)]">
                      <AlertTriangle className="text-yellow-500" size={28} />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bangers tracking-wider uppercase">Consequence</h3>
                  </div>
                  <p className="text-lg sm:text-xl font-bold mb-8 leading-relaxed font-comic">{selectedOption.feedback}</p>
                  
                  <div className="flex justify-end mt-4">
                    <ComicButton onClick={handleNext} className="font-bangers text-xl sm:text-2xl tracking-wider w-full sm:w-auto flex justify-center animate-bounce">
                      <span className="flex items-center gap-2">
                        {gameState.currentSceneIndex === currentChapter.scenes.length - 1 && !selectedOption.nextSceneId
                          ? (gameState.currentChapterIndex === GAME_CHAPTERS.length - 1 ? 'FINISH' : 'NEXT CHAPTER') 
                          : 'CONTINUE'} 
                        <ArrowRight size={24} className="sm:w-7 sm:h-7" />
                      </span>
                    </ComicButton>
                  </div>
                </motion.div>
              )}
            </div>
            
            <div ref={bottomRef} />
          </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Glossary Modal */}
      <AnimatePresence>
        {showGlossaryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white border-[6px] sm:border-8 border-black p-6 sm:p-8 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] max-w-2xl w-full max-h-[80vh] flex flex-col relative"
            >
              <button 
                onClick={() => setShowGlossaryModal(false)}
                className="absolute top-4 right-4 text-black hover:text-red-500 transition-colors"
              >
                <X size={32} />
              </button>
              
              <h2 className="text-3xl sm:text-4xl font-bangers mb-6 border-b-4 border-black pb-2 flex items-center gap-3">
                <BookOpen size={32} /> Governance Glossary
              </h2>
              
              <div className="flex-1 overflow-y-auto pr-4 space-y-6">
                {GLOSSARY.map((item, idx) => (
                  <div key={idx} className="border-4 border-black p-4 rounded-xl bg-blue-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <h3 className="text-2xl font-bangers text-indigo-700 tracking-wider mb-2">{item.term}</h3>
                    <p className="font-comic font-bold text-slate-800">{item.definition}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white border-[6px] sm:border-8 border-black p-6 sm:p-8 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] max-w-sm w-full"
            >
              <h2 className="text-3xl sm:text-4xl font-bangers mb-6 border-b-4 border-black pb-2 text-center">Settings</h2>
              
              <div className="flex flex-col gap-6 mb-8">
                <div>
                  <label className="font-bangers text-2xl block mb-2">Text Speed</label>
                  <select 
                    className="w-full border-4 border-black p-2 font-bold font-comic rounded-lg bg-yellow-100"
                    value={gameState.settings.textSpeed}
                    onChange={(e) => setGameState(prev => ({...prev, settings: {...prev.settings, textSpeed: e.target.value as 'fast'|'normal'|'instant'}}))}
                  >
                    <option value="normal">Normal</option>
                    <option value="fast">Fast</option>
                    <option value="instant">Instant</option>
                  </select>
                </div>
                
                <div>
                  <label className="font-bangers text-2xl flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="w-6 h-6 border-4 border-black rounded appearance-none checked:bg-black checked:after:content-['✓'] checked:after:text-white flex items-center justify-center"
                      checked={gameState.settings.timersEnabled}
                      onChange={(e) => setGameState(prev => ({...prev, settings: {...prev.settings, timersEnabled: e.target.checked}}))}
                    />
                    Enable High-Tension Timers
                  </label>
                </div>
              </div>
              
              <ComicButton onClick={() => setShowSettings(false)} className="w-full text-center block">
                SAVE & CLOSE
              </ComicButton>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {/* Define CSS animation for screen shake */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
          20%, 40%, 60%, 80% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}} />
    </div>
  );
}

