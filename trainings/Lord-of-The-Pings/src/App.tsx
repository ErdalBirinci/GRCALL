import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import * as motion from 'motion/react-client';
import Dashboard from './components/Dashboard';
import ScenarioOrchestrator from './components/ScenarioOrchestrator';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import WelcomeTour from './components/WelcomeTour';
import SettingsModal from './components/SettingsModal';
import LeaderboardModal from './components/LeaderboardModal';
import DifficultyModal, { DifficultyLevel } from './components/DifficultyModal';
import KnowledgeCenterModal from './components/KnowledgeCenterModal';
import HowToPlayModal from './components/HowToPlayModal';
import ThreatTicker from './components/ThreatTicker';
import QuickAnomaly from './components/QuickAnomaly';
import { audio } from './utils/audio';
import { getDailyChallenge, getTodayStr } from './utils/dailyChallenge';

const PARTICLE_DATA = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  width: `${(i % 3) * 2 + 3}px`,
  height: `${(i % 3) * 2 + 3}px`,
  left: `${(i * 7) % 100}%`,
  top: `${(i * 13) % 100}%`,
  y: -150 - (i % 5) * 20,
  x: (i % 2 === 0 ? 1 : -1) * ((i * 11) % 40),
  duration: 15 + (i % 5) * 2,
  delay: (i % 4) * 2,
}));

const ParticleBackground = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Floating particles */}
      {PARTICLE_DATA.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bg-amber-500/20 rounded-full"
          style={{
            width: p.width,
            height: p.height,
            left: p.left,
            top: p.top,
          }}
          animate={{
            y: [0, p.y],
            x: [0, p.x],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
};

// Custom hook for local storage
function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(error);
    }
  };

  return [storedValue, setValue] as const;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'dashboard' | 'scenario'>('dashboard');
  const [activeScenarioId, setActiveScenarioId] = useState<string>('midnight_leak');
  const [scenarioStartTime, setScenarioStartTime] = useState<number>(0);
  const [showTour, setShowTour] = useLocalStorage('zt_tour_shown_v2', true);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showKnowledgeCenter, setShowKnowledgeCenter] = useState(false);
  const [selectedModuleForDifficulty, setSelectedModuleForDifficulty] = useState<string | null>(null);
  const [currentDifficulty, setCurrentDifficulty] = useState<DifficultyLevel>('normal');
  
  // Persistent Game State
  const [riskScore, setRiskScore] = useLocalStorage('zt_risk_score', 40);
  const [totalXP, setTotalXP] = useLocalStorage('zt_total_xp', 1250);
  const [unlockedModules, setUnlockedModules] = useLocalStorage<string[]>('zt_unlocked', ['midnight_leak']);
  const [completedModules, setCompletedModules] = useLocalStorage<string[]>('zt_completed', []);
  const [earnedBadges, setEarnedBadges] = useLocalStorage<string[]>('zt_earned_badges', []);
  const [dailyCompletedOn, setDailyCompletedOn] = useLocalStorage<string | null>('zt_daily_completed', null);
  const [streakCount, setStreakCount] = useLocalStorage('zt_streak_count', 0);
  const [lastActiveDate, setLastActiveDate] = useLocalStorage('zt_last_active_date', '');
  const [showSettings, setShowSettings] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useLocalStorage('zt_audio', true);
  const [showAnomaly, setShowAnomaly] = useState(false);

  // Initialize audio state
  useEffect(() => {
    audio.enabled = isAudioEnabled;
  }, [isAudioEnabled]);

  // Random Anomaly Spawner
  useEffect(() => {
    if (currentScreen !== 'dashboard' || showTour || showHowToPlay || showSettings || showLeaderboard || showKnowledgeCenter || selectedModuleForDifficulty) {
      return;
    }
    
    // Spawn an anomaly every 45-90 seconds randomly
    const timer = setTimeout(() => {
      setShowAnomaly(true);
    }, Math.random() * 45000 + 45000);

    return () => clearTimeout(timer);
  }, [currentScreen, showTour, showHowToPlay, showSettings, showLeaderboard, showKnowledgeCenter, selectedModuleForDifficulty, showAnomaly]);

  // Initialize audio on first user interaction
  useEffect(() => {
    const initAudio = () => {
      audio.init();
      window.removeEventListener('click', initAudio);
    };
    window.addEventListener('click', initAudio);
    return () => window.removeEventListener('click', initAudio);
  }, []);

  const handleScenarioSelect = (id: string) => {
    audio.playClick();
    setSelectedModuleForDifficulty(id);
  };

  const handleModuleSelect = (moduleId: string) => {
    audio.playClick();
    let scenarioToStart = '';
    if (moduleId === 'm365') {
      scenarioToStart = 'midnight_leak';
    } else if (moduleId === 'iso27001') {
      scenarioToStart = 'iso_27001';
    } else if (moduleId === 'nis2') {
      scenarioToStart = 'nis2_gap';
    }
    
    if (scenarioToStart) {
      setSelectedModuleForDifficulty(scenarioToStart);
    }
  };

  const startScenario = (difficulty: DifficultyLevel) => {
    if (selectedModuleForDifficulty) {
      setCurrentDifficulty(difficulty);
      setActiveScenarioId(selectedModuleForDifficulty);
      setScenarioStartTime(Date.now());
      setCurrentScreen('scenario');
      setSelectedModuleForDifficulty(null);
    }
  };

  const handleScenarioComplete = (id: string, score: number) => {
    const today = getTodayStr();
    if (lastActiveDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (lastActiveDate === yesterday.toDateString()) {
        setStreakCount(prev => prev + 1);
      } else {
        setStreakCount(1);
      }
      setLastActiveDate(today);
    }

    if (score >= 80 && !completedModules.includes(id)) {
      setCompletedModules(prev => [...prev, id]);
      setTotalXP(prev => prev + score);
      audio.playUnlock(); // Big win sound
      
      let newBadges = [...earnedBadges];
      if (!newBadges.includes('first_blood')) {
         newBadges.push('first_blood');
      }
      if (score >= 100 && !newBadges.includes('perfect_score')) {
         newBadges.push('perfect_score');
      }
      // Check if finished under 5 minutes (300,000 ms)
      const timeElapsed = Date.now() - scenarioStartTime;
      if (timeElapsed < 300000 && !newBadges.includes('quick_responder')) {
         newBadges.push('quick_responder');
      }
      // We can grant flawless policy if it's midnight leak and score is 100
      if (id === 'midnight_leak' && score >= 100 && !newBadges.includes('flawless_policy')) {
         newBadges.push('flawless_policy');
      }
      setEarnedBadges(newBadges);

      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#f59e0b']
      });

      // Daily Challenge Bonus
      const dailyChallenge = getDailyChallenge();
      if (id === dailyChallenge.id && dailyCompletedOn !== getTodayStr()) {
         setDailyCompletedOn(getTodayStr());
         // Extra XP
         setTotalXP(prev => prev + 150);
      }

      // Unlock logic
      if (id === 'midnight_leak') {
        setUnlockedModules(prev => Array.from(new Set([...prev, 'iso_27001'])));
      } else if (id === 'iso_27001') {
        setUnlockedModules(prev => Array.from(new Set([...prev, 'nis2_gap'])));
      }
    } else {
      audio.playSuccess(); // Normal scenario finish sound
    }
    setCurrentScreen('dashboard');
  };

  return (
    <div className={`flex flex-col h-screen w-full bg-[#FAF9F8] text-slate-900 font-sans antialiased overflow-hidden selection:bg-teal-500/30 relative ${riskScore > 75 ? 'crt-flicker border-4 border-red-500/30' : ''}`}>
      {riskScore > 75 && (
        <div className="absolute inset-0 pointer-events-none bg-red-500/5 z-50 mix-blend-color-burn" />
      )}
      <div className="flex flex-1 overflow-hidden">
        <ParticleBackground />
        <Sidebar 
          activeModule={currentScreen === 'scenario' ? activeScenarioId : null} 
          onSelect={(mod) => {
            if (mod === 'dashboard') {
              audio.playClick();
              setCurrentScreen('dashboard');
            } else {
              handleScenarioSelect(mod);
            }
          }} 
          totalXP={totalXP}
        />
        
        <main className="flex-1 flex flex-col relative overflow-hidden">
          <Header 
            riskScore={riskScore} 
            isScenarioActive={currentScreen === 'scenario'} 
            totalXP={totalXP}
            onOpenSettings={() => {
              audio.playClick();
              setShowSettings(true);
            }}
            onOpenLeaderboard={() => {
              audio.playClick();
              setShowLeaderboard(true);
            }}
            onStartTour={() => {
              audio.playClick();
              setShowTour(true);
            }}
            onOpenKnowledgeCenter={() => {
              audio.playClick();
              setShowKnowledgeCenter(true);
            }}
            onOpenHowToPlay={() => {
              audio.playClick();
              setShowHowToPlay(true);
            }}
          />
          
          <div className="flex-1 overflow-y-auto">
            {currentScreen === 'dashboard' ? (
              <Dashboard 
                onSelectModule={handleModuleSelect} 
                unlockedModules={unlockedModules}
                completedModules={completedModules}
                totalXP={totalXP}
                earnedBadges={earnedBadges}
                dailyCompletedOn={dailyCompletedOn}
                streakCount={streakCount}
              />
            ) : (
              <ScenarioOrchestrator 
                 scenarioId={activeScenarioId}
                 difficulty={currentDifficulty}
                 onBack={() => {
                   audio.playClick();
                   setCurrentScreen('dashboard');
                 }} 
                 onUpdateRisk={setRiskScore} 
                 onComplete={(score) => handleScenarioComplete(activeScenarioId, score)}
              />
            )}
          </div>
  
          {selectedModuleForDifficulty && (
            <DifficultyModal
              moduleId={selectedModuleForDifficulty}
              onClose={() => setSelectedModuleForDifficulty(null)}
              onSelect={startScenario}
            />
          )}
  
          {showTour && <WelcomeTour onComplete={() => setShowTour(false)} />}
          {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
          {showKnowledgeCenter && (
            <KnowledgeCenterModal onClose={() => setShowKnowledgeCenter(false)} />
          )}
          {showLeaderboard && (
            <LeaderboardModal 
              onClose={() => setShowLeaderboard(false)}
              userXP={totalXP}
            />
          )}
          {showSettings && (
            <SettingsModal 
              onClose={() => setShowSettings(false)}
              isAudioEnabled={isAudioEnabled}
              onToggleAudio={() => setIsAudioEnabled(!isAudioEnabled)}
              onReset={() => {
                setRiskScore(40);
                setTotalXP(1250);
                setUnlockedModules(['midnight_leak']);
                setCompletedModules([]);
                setShowTour(true);
                setCurrentScreen('dashboard');
              }}
            />
          )}

          {showAnomaly && (
            <QuickAnomaly
              onMitigate={() => {
                setTotalXP(prev => prev + 50);
                setShowAnomaly(false);
              }}
              onIgnore={() => {
                setRiskScore(prev => Math.min(100, prev + 5));
                setShowAnomaly(false);
              }}
            />
          )}
        </main>
      </div>
      <ThreatTicker />
    </div>
  );
}

