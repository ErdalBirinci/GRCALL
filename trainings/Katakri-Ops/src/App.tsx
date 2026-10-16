import React, { useState, useEffect, useRef } from 'react';
import { scenarios } from './data';
import { ScenarioView } from './components/ScenarioView';
import { FieldManual } from './components/FieldManual';
import { BriefingModal } from './components/BriefingModal';
import { Certificate } from './components/Certificate';
import { Achievements } from './components/Achievements';
import { ScenarioHistory } from './components/ScenarioHistory';
import { ComicTransition } from './components/ComicTransition';
import { AuditInsightModal } from './components/AuditInsightModal';
import { ReviewScrapbook } from './components/ReviewScrapbook';
import { FinalAuditLog } from './components/FinalAuditLog';
import { PanicHelpModal } from './components/PanicHelpModal';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { Settings, Leaf, X, Headphones, LogOut, BookOpen, ClipboardCheck, LifeBuoy, Eye } from 'lucide-react';
import { AmbientSoundscape } from './lib/audio';
import { AudioVisualizer } from './components/AudioVisualizer';
import { ComicTooltip } from './components/ComicTooltip';
import { MissionAccomplishedStamp } from './components/MissionAccomplishedStamp';
import { RadioDial } from './components/RadioDial';
import { DidYouKnowBanner } from './components/DidYouKnowBanner';
import { ComicNarrator } from './components/ComicNarrator';

export default function App() {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [diplomaticCount, setDiplomaticCount] = useState(0);
  const [aggressiveCount, setAggressiveCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [started, setStarted] = useState(false);
  const [showBriefing, setShowBriefing] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [zenMode, setZenMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showInsight, setShowInsight] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [showFinalReport, setShowFinalReport] = useState(false);
  const [showPanicHelp, setShowPanicHelp] = useState(false);
  const [soundscapeEnabled, setSoundscapeEnabled] = useState(false);
  const [soundscapeVolume, setSoundscapeVolume] = useState(0.5);
  const [narratorEnabled, setNarratorEnabled] = useState(false);
  const [nightVision, setNightVision] = useState(false);
  const [audioEngine] = useState(() => new AmbientSoundscape());

  
  useEffect(() => {
    const save = localStorage.getItem('katakri_save');
    if (save) {
      setHasSave(true);
    }
  }, []);

  useEffect(() => {
    if (nightVision) {
      document.body.classList.add('night-vision-mode');
    } else {
      document.body.classList.remove('night-vision-mode');
    }
  }, [nightVision]);

  
  // Timer State (45 minutes = 2700 seconds)
  const [timeLeft, setTimeLeft] = useState(45 * 60);
  const [timeExpired, setTimeExpired] = useState(false);
  const [tooManyStrikes, setTooManyStrikes] = useState(false);
  const [hasSave, setHasSave] = useState(false);

  // Certificate State
  const [userName, setUserName] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [failedScenarios, setFailedScenarios] = useState<Set<string>>(new Set());

  const maxScore = scenarios.length * 10;

  useEffect(() => {
    if (started && !isComplete && !timeExpired && !tooManyStrikes) {
      localStorage.setItem('katakri_save', JSON.stringify({
        currentScenarioIndex,
        score,
        timeLeft,
        failedScenarios: Array.from(failedScenarios),
        diplomaticCount,
        aggressiveCount
      }));
    } else if (isComplete || timeExpired || tooManyStrikes) {
      localStorage.removeItem('katakri_save');
      setHasSave(false);
    }
  }, [started, isComplete, timeExpired, tooManyStrikes, currentScenarioIndex, score, timeLeft, failedScenarios, diplomaticCount, aggressiveCount]);


  useEffect(() => {
    let timer: number;
    if (started && !isComplete && !timeExpired && timeLeft > 0 && !showPanicHelp) {
      timer = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setTimeExpired(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [started, isComplete, timeExpired, timeLeft, showPanicHelp]);

  useEffect(() => {
    if (soundscapeEnabled) {
      audioEngine.start();
    } else {
      audioEngine.stop();
    }
    return () => {
      audioEngine.stop();
    }
  }, [soundscapeEnabled, audioEngine]);

  useEffect(() => {
    audioEngine.setVolume(soundscapeVolume);
  }, [soundscapeVolume, audioEngine]);

  useEffect(() => {
    if (scenarios[currentScenarioIndex]) {
      const id = scenarios[currentScenarioIndex].id.toLowerCase();
      if (id.startsWith('t-')) {
        audioEngine.setSector('T');
      } else if (id.startsWith('f-')) {
        audioEngine.setSector('F');
      } else if (id.startsWith('i-')) {
        audioEngine.setSector('I');
      } else {
        audioEngine.setSector('none');
      }
    }
  }, [currentScenarioIndex, audioEngine]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleComplete = (isCorrect: boolean) => {
    if (isCorrect) {
      setShowInsight(true);
    } else {
      setFailedScenarios(prev => {
        const newSet = new Set(prev).add(scenarios[currentScenarioIndex].id);
        if (newSet.size >= 3) {
          setTimeout(() => setTooManyStrikes(true), 1500);
        }
        return newSet;
      });
    }
  };

  const handleInsightContinue = () => {
    setShowInsight(false);
    if (currentScenarioIndex < scenarios.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setScore(prev => prev + 10);
        setCurrentScenarioIndex(prev => prev + 1);
        setShowBriefing(true);
        setTimeout(() => {
          setIsTransitioning(false);
        }, 800);
      }, 1200);
    } else {
      setScore(prev => prev + 10);
      setIsComplete(true);
    }
  };

  
  const handleLoadGame = () => {
    const save = localStorage.getItem('katakri_save');
    if (save) {
      try {
        const data = JSON.parse(save);
        setCurrentScenarioIndex(data.currentScenarioIndex);
        setScore(data.score);
        setTimeLeft(data.timeLeft);
        setFailedScenarios(new Set(data.failedScenarios));
        setDiplomaticCount(data.diplomaticCount || 0);
        setAggressiveCount(data.aggressiveCount || 0);
        setStarted(true);
        setShowBriefing(true);
      } catch (e) {
        console.error("Failed to load save", e);
      }
    }
  };

  const handleExitSimulation = () => {
    setStarted(false);
    setCurrentScenarioIndex(0);
    setScore(0);
    setDiplomaticCount(0);
    setAggressiveCount(0);
    setIsComplete(false);
    setTimeLeft(45 * 60);
    setTimeExpired(false);
    setTooManyStrikes(false);
    setFailedScenarios(new Set());
    setRetryCount(0);
    setShowBriefing(true);
    setShowSettings(false);
    setShowInsight(false);
  };

  let unlockedIds: string[] = [];
  if (isComplete) {
    if (failedScenarios.size === 0) unlockedIds.push('flawless');
    if (timeLeft > 30 * 60) unlockedIds.push('speed-demon');
    
    const failedArray = [...failedScenarios];
    if (!failedArray.some(id => id.startsWith('t-'))) unlockedIds.push('management-guru');
    if (!failedArray.some(id => id.startsWith('f-'))) unlockedIds.push('physical-fortress');
    if (!failedArray.some(id => id.startsWith('i-'))) unlockedIds.push('cyber-ninja');
  }

  if (!started) {
    return (
      <div className="min-h-screen bg-[#fdf6e3] p-8 flex flex-col items-center justify-center relative overflow-hidden text-[#1a1a1a] font-sans">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '10px 10px'}}></div>
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border-[8px] border-[#1a1a1a] p-8 max-w-2xl text-center shadow-[16px_16px_0px_#1a1a1a] z-10 relative"
        >
          <div className="bg-[#1a1a1a] text-white px-6 py-2 skew-x-[-12deg] font-black uppercase text-2xl inline-block mb-6 shadow-[4px_4px_0px_#00a8ff]">
            Katakri Ops
          </div>
          <h1 className="text-6xl font-black uppercase text-[#ff4757] drop-shadow-[4px_4px_0px_#1a1a1a] mb-4">
            Katakri 2020
          </h1>
          <h2 className="text-3xl font-bold uppercase text-[#1a1a1a] mb-8 tracking-widest drop-shadow-[2px_2px_0px_#00a8ff]">
            Audit Simulator
          </h2>
          <p className="text-xl font-bold text-[#1a1a1a]/80 mb-8 leading-relaxed">
            Welcome to the ultimate Katakri 2020 training simulation. 
            You will face real-world audit scenarios to master Security Management (T), 
            Physical Security (F), and Information Assurance (I). 
            <br/><br/>
            You have exactly <span className="text-[#ff4757] font-black underline">45 MINUTES</span> to complete the audit.
          </p>
          <button 
            onClick={() => setStarted(true)}
            className="px-12 py-4 bg-[#ffde03] hover:bg-[#ffde03]/80 border-4 border-[#1a1a1a] font-black text-3xl shadow-[8px_8px_0px_#1a1a1a] active:translate-y-2 active:shadow-[0px_0px_0px_#1a1a1a] transition-all uppercase cursor-pointer"
          >
            Start Audit
          </button>
        </motion.div>
      </div>
    );
  }

  
  if (tooManyStrikes) {
    return (
      <div className="min-h-screen bg-[#fdf6e3] p-8 flex flex-col items-center justify-center relative overflow-hidden text-[#1a1a1a] font-sans">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '10px 10px'}}></div>
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border-[8px] border-[#1a1a1a] p-8 max-w-2xl text-center shadow-[16px_16px_0px_#1a1a1a] z-10 relative"
        >
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#1a1a1a] px-6 py-2 border-4 border-white shadow-[4px_4px_0px_#ff4757]">
            <span className="text-white font-black uppercase text-xl tracking-widest text-[#ff4757]">3 Strikes</span>
          </div>
          <h1 className="text-6xl font-black uppercase text-[#1a1a1a] drop-shadow-[4px_4px_0px_#ff4757] mb-4 mt-4">
            Audit Failed
          </h1>
          <p className="text-2xl font-bold text-[#1a1a1a]/80 mb-8 leading-relaxed">
            You have accumulated too many critical errors. Your clearance has been revoked and the audit is terminated.
          </p>
          <button 
            onClick={() => {
              setCurrentScenarioIndex(0);
              setScore(0);
              setDiplomaticCount(0);
              setAggressiveCount(0);
              setIsComplete(false);
              setStarted(false);
              setTimeExpired(false);
              setTooManyStrikes(false);
              setTimeLeft(45 * 60);
              setFailedScenarios(new Set());
              setShowBriefing(true);
            }}
            className="px-12 py-4 bg-[#1a1a1a] hover:bg-gray-800 text-white border-4 border-[#1a1a1a] font-black text-3xl shadow-[8px_8px_0px_#ff4757] active:translate-y-2 active:shadow-[0px_0px_0px_#ff4757] transition-all uppercase cursor-pointer"
          >
            Restart Simulation
          </button>
        </motion.div>
      </div>
    );
  }


  if (timeExpired) {
    return (
      <div className="min-h-screen bg-[#fdf6e3] p-8 flex flex-col items-center justify-center relative overflow-hidden text-[#1a1a1a] font-sans">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '10px 10px'}}></div>
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border-[8px] border-[#1a1a1a] p-8 max-w-2xl text-center shadow-[16px_16px_0px_#1a1a1a] z-10 relative"
        >
          <div className="bg-[#1a1a1a] text-white px-6 py-2 skew-x-[-12deg] font-black uppercase text-2xl inline-block mb-6 shadow-[4px_4px_0px_#ff4757]">
            Critical Failure
          </div>
          <h1 className="text-6xl font-black uppercase text-[#ff4757] drop-shadow-[4px_4px_0px_#1a1a1a] mb-4">
            Time's Up!
          </h1>
          <p className="text-2xl font-bold text-[#1a1a1a]/80 mb-8 leading-relaxed">
            The audit window has closed. You failed to secure the classified information in the allotted 45 minutes. The facility has been compromised.
          </p>
          <button 
            onClick={() => {
              setCurrentScenarioIndex(0);
              setScore(0);
    setDiplomaticCount(0);
    setAggressiveCount(0);
              setIsComplete(false);
              setStarted(false);
              setTimeExpired(false);
    setTooManyStrikes(false);
              setTimeLeft(45 * 60);
              setShowBriefing(true);
            }}
            className="px-12 py-4 bg-[#1a1a1a] hover:bg-gray-800 text-white border-4 border-[#1a1a1a] font-black text-3xl shadow-[8px_8px_0px_#ff4757] active:translate-y-2 active:shadow-[0px_0px_0px_#ff4757] transition-all uppercase cursor-pointer"
          >
            Restart Simulation
          </button>
        </motion.div>
      </div>
    );
  }

  if (showCertificate) {
    return <Certificate name={userName} score={score} maxScore={maxScore} onBack={() => setShowCertificate(false)} />;
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-[#fdf6e3] p-4 md:p-8 flex flex-col items-center justify-center relative overflow-y-auto text-[#1a1a1a] font-sans">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] fixed" style={{backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '10px 10px'}}></div>
        <MissionAccomplishedStamp audioEngine={audioEngine} />
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border-[8px] border-[#1a1a1a] p-8 max-w-4xl w-full text-center shadow-[16px_16px_0px_#1a1a1a] z-10 relative my-8"
        >
          <div className="bg-[#1a1a1a] text-white px-6 py-2 skew-x-[-12deg] font-black uppercase text-2xl inline-block mb-6 shadow-[4px_4px_0px_#7bed9f]">
            Simulation Complete
          </div>
          <h1 className="text-6xl font-black uppercase text-[#7bed9f] drop-shadow-[4px_4px_0px_#1a1a1a] mb-4">
            Audit Passed!
          </h1>
          <p className="text-2xl font-bold text-[#1a1a1a]/80 mb-6 leading-relaxed">
            Congratulations! You have completed the comprehensive Katakri 2020 simulation. 
            You scored {score} / {maxScore} points with {formatTime(timeLeft)} remaining.
          </p>

          <Achievements unlockedIds={unlockedIds} />

          <ScenarioHistory scenarios={scenarios} failedScenarios={failedScenarios} />

          <div className="mb-8 border-4 border-[#1a1a1a] bg-[#f1f2f6] p-4 shadow-[inset_4px_4px_0px_rgba(0,0,0,0.05)] text-left">
            <label className="block text-sm font-black uppercase mb-2">Enter your name for the official certificate:</label>
            <input 
              type="text" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="E.g., Agent Smith"
              className="w-full border-4 border-[#1a1a1a] p-3 font-bold text-xl outline-none focus:border-[#00a8ff]"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setShowCertificate(true)}
              className="px-8 py-4 bg-[#ffde03] hover:bg-[#ffde03]/80 text-[#1a1a1a] border-4 border-[#1a1a1a] font-black text-xl shadow-[8px_8px_0px_#1a1a1a] active:translate-y-2 active:shadow-[0px_0px_0px_#1a1a1a] transition-all uppercase cursor-pointer"
            >
              Get Certificate
            </button>
            <button 
              onClick={() => setShowReview(true)}
              className="px-8 py-4 bg-white hover:bg-gray-100 text-[#1a1a1a] border-4 border-[#1a1a1a] font-black text-xl shadow-[8px_8px_0px_#1a1a1a] active:translate-y-2 active:shadow-[0px_0px_0px_#1a1a1a] transition-all uppercase cursor-pointer flex items-center justify-center gap-2"
            >
              <BookOpen className="w-6 h-6" strokeWidth={3} /> Review Insights
            </button>
            <button 
              onClick={() => setShowFinalReport(true)}
              className="px-8 py-4 bg-white hover:bg-gray-100 text-[#1a1a1a] border-4 border-[#1a1a1a] font-black text-xl shadow-[8px_8px_0px_#1a1a1a] active:translate-y-2 active:shadow-[0px_0px_0px_#1a1a1a] transition-all uppercase cursor-pointer flex items-center justify-center gap-2"
            >
              <ClipboardCheck className="w-6 h-6" strokeWidth={3} /> Final Report
            </button>
            <button 
              onClick={() => {
                setCurrentScenarioIndex(0);
                setScore(0);
    setDiplomaticCount(0);
    setAggressiveCount(0);
                setIsComplete(false);
                setStarted(false);
                setTimeLeft(45 * 60);
                setShowBriefing(true);
                setFailedScenarios(new Set());
              }}
              className="px-8 py-4 bg-[#00a8ff] hover:bg-[#00a8ff]/80 text-white border-4 border-[#1a1a1a] font-black text-xl shadow-[8px_8px_0px_#1a1a1a] active:translate-y-2 active:shadow-[0px_0px_0px_#1a1a1a] transition-all uppercase cursor-pointer"
            >
              Play Again
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {showReview && (
            <ReviewScrapbook scenarios={scenarios} onClose={() => setShowReview(false)} />
          )}
          {showFinalReport && (
            <FinalAuditLog 
              scenarios={scenarios} 
              failedScenarios={failedScenarios} 
              totalTimeSpent={(45 * 60) - timeLeft}
              onClose={() => setShowFinalReport(false)}
              diplomaticCount={diplomaticCount}
              aggressiveCount={aggressiveCount}
            />
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf6e3] flex flex-col relative overflow-hidden text-[#1a1a1a] font-sans">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '10px 10px'}}></div>
      
      <header className="h-16 border-b-[6px] border-[#1a1a1a] bg-[#ffde03] flex items-center justify-between px-4 md:px-6 z-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#1a1a1a] text-white px-3 md:px-4 py-1 skew-x-[-12deg] font-black uppercase text-sm md:text-xl">
            Katakri Ops
          </div>
          <div className="hidden md:block text-sm font-bold uppercase tracking-tighter italic">
            Simulation Phase {(currentScenarioIndex + 1).toString().padStart(2, '0')}: {scenarios[currentScenarioIndex].chapter}
          </div>
        </div>
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden lg:flex flex-col items-end gap-1">
            <span className="text-[10px] font-bold uppercase tracking-tight">Mission Progress</span>
            <div className="flex gap-[2px] bg-white p-[2px] border-2 border-[#1a1a1a] shadow-[2px_2px_0px_#1a1a1a]">
              {scenarios.map((_, idx) => (
                <div key={idx} className="relative group flex items-center justify-center">
                  <div 
                    className={clsx(
                      "w-4 h-5 border-2 border-[#1a1a1a] relative overflow-hidden flex items-center justify-center transition-colors",
                      idx === currentScenarioIndex ? "bg-[#ffde03]" : "bg-white"
                    )}
                  >
                    {idx < currentScenarioIndex && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        className="absolute inset-0 text-[#1a1a1a] flex items-center justify-center"
                      >
                        <svg viewBox="0 0 100 100" className="w-[180%] h-[180%] fill-current" style={{ transform: `rotate(${idx * 77}deg)` }}>
                          <path d="M45.5,26.7c-7.2-2.1-15.1-0.2-20.6,5.3c-5.5,5.5-7.4,13.4-5.3,20.6c1,3.4,2.9,6.5,5.6,8.9c3.7,3.3,8.7,5.1,13.8,5 c6.2-0.2,12.1-3,16-7.8c3.9-4.8,5.4-11,4.2-17.1c-1.1-5.7-4.6-10.6-9.5-13.6C48.4,27.1,46.9,26.8,45.5,26.7z M48.4,12.3c-2.1-4-8.1-4.7-11.2-1.3c-1.9,2.1-1.7,5.4,0.3,7.2c2.1,1.8,5.1,1.5,6.9-0.5 c0.8-0.9,1.1-2.1,1-3.3c-0.2-2.1,1.8-3.7,3.8-3C51,12,49.7,14,48.4,12.3z M66.4,20.1c-1.3-0.5-2.8-0.3-3.8,0.7c-1,0.9-1.3,2.4-0.8,3.7 c0.7,1.8,3.1,2.1,4.4,0.5C67.6,23.3,67.8,21.1,66.4,20.1z M79.4,38.6c-0.9,0.3-1.6,1-2,1.8c-0.4,0.9-0.3,1.9,0.2,2.7 c1.2,1.8,4.1,1.3,4.5-0.9C82.5,40.1,81.1,38,79.4,38.6z M76.4,61.9c-0.6-1.1-2-1.5-3.1-0.9c-1,0.5-1.5,1.7-1,2.8c0.6,1.4,2.5,1.7,3.6,0.5 C77.1,63.2,77.3,61.5,76.4,61.9z M57.2,80.7c-1.2,0.4-1.9,1.7-1.5,2.9c0.4,1.1,1.7,1.7,2.8,1.3c1.5-0.5,2.1-2.4,1-3.7 C58.9,80.3,58,80.4,57.2,80.7z M35.3,80.9c-0.5,1-0.2,2.3,0.7,3.1c1,0.8,2.5,0.7,3.3-0.3c1-1.3,0.3-3.3-1.4-3.5 C36.6,80,35.6,80.2,35.3,80.9z M19.4,63.1c1.2-0.8,1.6-2.5,0.8-3.7c-0.8-1.1-2.4-1.5-3.6-0.8c-1.5,0.9-1.9,3.1-0.6,4.4 C17.3,64.2,18.5,63.8,19.4,63.1z M17,39.7c1-0.6,1.4-1.9,1-3c-0.4-1.1-1.7-1.7-2.8-1.2c-1.3,0.6-1.7,2.4-0.8,3.6 C15,40.1,16.2,40.2,17,39.7z M28.7,21.6c0.5-1,0.2-2.3-0.7-3.1c-1-0.8-2.5-0.6-3.3,0.4c-1,1.2-0.3,3.1,1.3,3.3 C27.3,22.4,28.3,22.3,28.7,21.6z"/>
                        </svg>
                      </motion.div>
                    )}
                  </div>
                  <ComicTooltip text={idx < currentScenarioIndex ? `Scenario ${idx + 1} (Completed)` : idx === currentScenarioIndex ? `Scenario ${idx + 1} (Current)` : `Scenario ${idx + 1} (Pending)`} />
                </div>
              ))}
            </div>
          </div>
          {!zenMode && (
            <>
              <div className={clsx(
                "text-white p-2 border-2 border-[#1a1a1a] font-mono font-bold text-sm md:text-base",
                timeLeft < 300 ? "bg-[#ff4757] animate-pulse" : "bg-[#1a1a1a]"
              )}>
                {formatTime(timeLeft)}
              </div>
              <div className="bg-[#ff4757] text-white p-2 border-2 border-[#1a1a1a] font-mono font-bold text-sm md:text-base">
                SCORE: {score}
              </div>
            </>
          )}
          <div className="relative group">
            <button 
              onClick={() => setShowPanicHelp(true)}
              className="bg-[#ff4757] p-2 border-2 border-[#1a1a1a] hover:bg-[#ff4757]/80 transition-colors shadow-[2px_2px_0px_#1a1a1a] active:translate-y-0.5 active:shadow-[0px_0px_0px_#1a1a1a] cursor-pointer block"
              aria-label="Panic Button"
            >
              <LifeBuoy className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={2.5} />
            </button>
            <ComicTooltip text="Panic Button!" position="bottom" />
          </div>
          <div className="relative group">
            <button 
              onClick={() => setShowSettings(true)}
              className="bg-white p-2 border-2 border-[#1a1a1a] hover:bg-gray-100 transition-colors shadow-[2px_2px_0px_#1a1a1a] active:translate-y-0.5 active:shadow-[0px_0px_0px_#1a1a1a] cursor-pointer block"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5 md:w-6 md:h-6 text-[#1a1a1a]" strokeWidth={2.5} />
            </button>
            <ComicTooltip text="Simulation Settings" position="bottom-right" />
          </div>
        </div>
      </header>
      
      <main className="flex-1 p-4 md:p-6 overflow-y-auto relative z-10">
        <AnimatePresence>
          {isTransitioning && <ComicTransition />}
        </AnimatePresence>
        <AnimatePresence mode="wait">
          {showBriefing ? (
            <BriefingModal 
              key={`briefing-${currentScenarioIndex}`}
              chapter={scenarios[currentScenarioIndex].chapter}
              title={scenarios[currentScenarioIndex].briefing.title}
              text={scenarios[currentScenarioIndex].briefing.text}
              onStart={() => setShowBriefing(false)}
            />
          ) : (
            <motion.div
              key={`scenario-${currentScenarioIndex}-${retryCount}`}
              initial={{ x: '100vw', opacity: 0, rotateY: 90 }}
              animate={{ x: 0, opacity: 1, rotateY: 0 }}
              exit={{ x: '-100vw', opacity: 0, rotateY: -90 }}
              transition={{ type: "spring", stiffness: 200, damping: 25, duration: 0.5 }}
              className="w-full h-full"
            >
              <ScenarioView 
                scenario={scenarios[currentScenarioIndex]} 
                onComplete={(isCorrect, option) => {
                  if (option?.approach === 'diplomatic') setDiplomaticCount(prev => prev + 1);
                  if (option?.approach === 'aggressive') setAggressiveCount(prev => prev + 1);
                  if (!isCorrect) {
                    setRetryCount(prev => prev + 1);
                  } else {
                    setRetryCount(0);
                    handleComplete(true);
                  }
                }} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AudioVisualizer audioEngine={audioEngine} enabled={soundscapeEnabled} />
      <FieldManual currentChapter={scenarios[currentScenarioIndex]?.chapter} />
      
      {!showBriefing && !showInsight && !showSettings && !showPanicHelp && (
        <DidYouKnowBanner />
      )}

      {narratorEnabled && !showBriefing && !showInsight && !showSettings && !showPanicHelp && (
        <ComicNarrator narration={scenarios[currentScenarioIndex]?.briefing.narration} />
      )}

      <AnimatePresence>
        {showInsight && (
          <AuditInsightModal 
            insight={scenarios[currentScenarioIndex].insight} 
            onContinue={handleInsightContinue} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPanicHelp && (
          <PanicHelpModal onClose={() => setShowPanicHelp(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSettings && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a1a1a]/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white border-[6px] border-[#1a1a1a] p-6 max-w-sm w-full shadow-[12px_12px_0px_#1a1a1a] relative"
            >
              <button 
                onClick={() => setShowSettings(false)}
                className="absolute -top-4 -right-4 bg-[#ff4757] text-white p-2 border-4 border-[#1a1a1a] hover:bg-[#ff4757]/80 transition-colors shadow-[4px_4px_0px_#1a1a1a] cursor-pointer"
              >
                <X className="w-6 h-6" strokeWidth={3} />
              </button>
              
              <h2 className="text-2xl font-black uppercase mb-6 flex items-center gap-2 border-b-4 border-[#1a1a1a] pb-4">
                <Settings className="w-6 h-6" strokeWidth={3} /> Settings
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg uppercase flex items-center gap-2">
                      <Leaf className="w-5 h-5 text-[#7bed9f]" strokeWidth={3} /> Zen Mode
                    </h3>
                    <p className="text-sm text-gray-600 font-medium">Hides timer and score to reduce pressure.</p>
                  </div>
                  <button 
                    onClick={() => setZenMode(!zenMode)}
                    className={clsx(
                      "w-16 h-8 border-4 border-[#1a1a1a] rounded-full relative transition-colors cursor-pointer shrink-0",
                      zenMode ? "bg-[#7bed9f]" : "bg-gray-300"
                    )}
                  >
                    <div className={clsx(
                      "w-6 h-6 bg-white border-4 border-[#1a1a1a] rounded-full absolute -top-1 transition-all shadow-[2px_2px_0px_#1a1a1a]",
                      zenMode ? "left-8" : "left-0"
                    )} />
                  </button>
                </div>

                <div className="flex flex-col pt-4 border-t-4 border-[#1a1a1a] border-dashed gap-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-lg uppercase flex items-center gap-2">
                        <Headphones className="w-5 h-5 text-[#00a8ff]" strokeWidth={3} /> Soundscape
                      </h3>
                      <p className="text-sm text-gray-600 font-medium">Office audit ambient audio.</p>
                    </div>
                    <button 
                      onClick={() => setSoundscapeEnabled(!soundscapeEnabled)}
                      className={clsx(
                        "w-16 h-8 border-4 border-[#1a1a1a] rounded-full relative transition-colors cursor-pointer shrink-0",
                        soundscapeEnabled ? "bg-[#7bed9f]" : "bg-gray-300"
                      )}
                    >
                      <div className={clsx(
                        "w-6 h-6 bg-white border-4 border-[#1a1a1a] rounded-full absolute -top-1 transition-all shadow-[2px_2px_0px_#1a1a1a]",
                        soundscapeEnabled ? "left-8" : "left-0"
                      )} />
                    </button>
                  </div>
                  
                  {soundscapeEnabled && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="flex items-center justify-between bg-[#fdf6e3] p-4 border-4 border-[#1a1a1a]"
                    >
                      <div className="flex flex-col">
                        <span className="font-black uppercase text-sm">Volume Level</span>
                        <span className="font-bold text-[#00a8ff]">{(soundscapeVolume * 100).toFixed(0)}%</span>
                      </div>
                      <RadioDial 
                        value={soundscapeVolume} 
                        onChange={setSoundscapeVolume} 
                      />
                    </motion.div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t-4 border-[#1a1a1a] border-dashed">
                  <div>
                    <h3 className="font-bold text-lg uppercase flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-[#ffde03]" strokeWidth={3} /> Voiceover
                    </h3>
                    <p className="text-sm text-gray-600 font-medium">Noir-style narrator.</p>
                  </div>
                  <button 
                    onClick={() => setNarratorEnabled(!narratorEnabled)}
                    className={clsx(
                      "w-16 h-8 border-4 border-[#1a1a1a] rounded-full relative transition-colors cursor-pointer shrink-0",
                      narratorEnabled ? "bg-[#7bed9f]" : "bg-gray-300"
                    )}
                  >
                    <div className={clsx(
                      "w-6 h-6 bg-white border-4 border-[#1a1a1a] rounded-full absolute -top-1 transition-all shadow-[2px_2px_0px_#1a1a1a]",
                      narratorEnabled ? "left-8" : "left-0"
                    )} />
                  </button>
                </div>

                
                <div className="flex items-center justify-between pt-4 border-t-4 border-[#1a1a1a] border-dashed">
                  <div>
                    <h3 className="font-bold text-lg uppercase flex items-center gap-2">
                      <Eye className="w-5 h-5 text-[#ff4757]" strokeWidth={3} /> Night Vision
                    </h3>
                    <p className="text-sm text-gray-600 font-medium">Tactical high-contrast HUD.</p>
                  </div>
                  <button 
                    onClick={() => setNightVision(!nightVision)}
                    className={clsx(
                      "w-16 h-8 border-4 border-[#1a1a1a] rounded-full relative transition-colors cursor-pointer shrink-0",
                      nightVision ? "bg-[#7bed9f]" : "bg-gray-300"
                    )}
                  >
                    <div className={clsx(
                      "w-6 h-6 bg-white border-4 border-[#1a1a1a] rounded-full absolute -top-1 transition-all shadow-[2px_2px_0px_#1a1a1a]",
                      nightVision ? "left-8" : "left-0"
                    )} />
                  </button>
                </div>

                <div className="pt-4 border-t-4 border-[#1a1a1a] border-dashed">
                  <button
                    onClick={handleExitSimulation}
                    className="w-full flex items-center justify-center gap-2 bg-[#ff4757] text-white p-3 border-4 border-[#1a1a1a] hover:bg-[#ff4757]/90 font-bold uppercase shadow-[4px_4px_0px_#1a1a1a] active:translate-y-1 active:shadow-[0px_0px_0px_#1a1a1a] transition-all cursor-pointer"
                  >
                    <LogOut className="w-5 h-5" strokeWidth={3} /> Exit Simulation
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
