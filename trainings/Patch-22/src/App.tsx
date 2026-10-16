import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TriageInbox from './components/TriageInbox';
import AlertDetails from './components/AlertDetails';
import EventLog from './components/EventLog';
import GameOver from './components/GameOver';
import AchievementsPanel, { ACHIEVEMENT_DATA } from './components/AchievementsPanel';
import GlobalCrisisModal from './components/GlobalCrisisModal';
import StartScreen from './components/StartScreen';
import UpgradeStore from './components/UpgradeStore';
import NewsTicker from './components/NewsTicker';
import LeaderboardModal from './components/LeaderboardModal';
import { INITIAL_ALERTS, SCENARIO_POOL, GLOBAL_EVENTS, DEFAULT_UPGRADES } from './data';
import { playSound } from './audio';
import { Alert, Action, LogEntry, Metrics, GlobalEvent, Upgrade, GameStats, RunHistory, Difficulty } from './types';

export default function App() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'breach' | 'halted' | 'victory'>('start');
  const [showStore, setShowStore] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  
  const [{ initialAlerts, initialRemaining }] = useState(() => {
    const shuffled = [...SCENARIO_POOL].sort(() => 0.5 - Math.random());
    return {
      initialAlerts: shuffled.slice(0, 10).map((s, i) => ({ ...s, id: `ALT-${1000 + i}`, timestamp: new Date().toISOString() })),
      initialRemaining: shuffled.slice(10).map((s, i) => ({ ...s, id: `ALT-${2000 + i}`, timestamp: new Date().toISOString() }))
    };
  });

  const [remainingScenarios, setRemainingScenarios] = useState<Alert[]>(initialRemaining);
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [upgrades, setUpgrades] = useState<Upgrade[]>(DEFAULT_UPGRADES);
  const [stats, setStats] = useState<GameStats>({
    incidentsResolved: 0,
    budgetSpent: 0,
    crisesAverted: 0,
  });

  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'init-1',
      timestamp: new Date(),
      message: 'System initialized. Patch-22 online.',
      type: 'info'
    }
  ]);
  
  const [streak, setStreak] = useState(0);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [history, setHistory] = useState<RunHistory[]>(() => {
    const saved = localStorage.getItem('tenantZeroHistory');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [metrics, setMetrics] = useState<Metrics>({
    posture: 65,
    productivity: 90,
    budget: 15000
  });

  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [consecutiveHighPosture, setConsecutiveHighPosture] = useState(0);
  const [zeroCostCount, setZeroCostCount] = useState(0);
  const [turnCount, setTurnCount] = useState(0);
  const [activeCrisis, setActiveCrisis] = useState<GlobalEvent | null>(null);
  const [zeroDayTimers, setZeroDayTimers] = useState<Record<string, number>>({});
  const [shakeTrigger, setShakeTrigger] = useState(0);

  // Initialize timers for initial alerts
  useEffect(() => {
    const initialTimers: Record<string, number> = {};
    alerts.forEach(a => {
      if (a.isZeroDay && a.timeLimit) {
        initialTimers[a.id] = a.timeLimit;
      }
    });
    setZeroDayTimers(initialTimers);
  }, []); // Only run once on mount

  // Timer interval
  useEffect(() => {
    if (gameState !== 'playing' || showStore || showLeaderboard || activeCrisis) return;

    const interval = setInterval(() => {
      setZeroDayTimers(prev => {
        let changed = false;
        const next = { ...prev };
        
        for (const [id, time] of Object.entries(next) as [string, number][]) {
          if (time > 0) {
            next[id] = time - 1;
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState, showStore, showLeaderboard, activeCrisis]);

  // Timer zero handler
  useEffect(() => {
    Object.entries(zeroDayTimers).forEach(([id, time]) => {
      if (time === 0 && alerts.find(a => a.id === id)) {
        // Find the worst action for this alert
        const alert = alerts.find(a => a.id === id)!;
        const worstAction = alert.actions.reduce((prev, current) => 
          (prev.effect.postureChange < current.effect.postureChange) ? prev : current
        );
        
        // Take the worst action automatically
        handleTakeAction(alert, worstAction, true);
        
        // Remove timer
        setZeroDayTimers(prev => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }
    });
  }, [zeroDayTimers, alerts]);

  useEffect(() => {
    if (gameState === 'playing') {
      if (metrics.posture <= 0) {
        setGameState('breach');
      } else if (metrics.productivity <= 0) {
        setGameState('halted');
      }
    }
  }, [metrics, gameState]);

  useEffect(() => {
    if (gameState !== 'playing') {
      const score = 
        metrics.posture * 100 + 
        metrics.productivity * 50 + 
        Math.floor(metrics.budget / 10) +
        stats.incidentsResolved * 500 +
        stats.crisesAverted * 1000 +
        (stats.maxStreak || 0) * 200;

      const newRun: RunHistory = {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        result: gameState,
        difficulty,
        stats,
        score
      };

      setHistory(prev => {
        const next = [newRun, ...prev].slice(0, 50);
        localStorage.setItem('tenantZeroHistory', JSON.stringify(next));
        return next;
      });
    }
  }, [gameState]);

  const selectedAlert = alerts.find(a => a.id === selectedAlertId) || null;

  const handleStartGame = (selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty);
    setGameState('playing');
    
    let startingMetrics: Metrics;
    if (selectedDifficulty === 'easy') {
      startingMetrics = { posture: 80, productivity: 100, budget: 25000 };
    } else if (selectedDifficulty === 'hard') {
      startingMetrics = { posture: 50, productivity: 75, budget: 8000 };
    } else {
      startingMetrics = { posture: 65, productivity: 90, budget: 15000 };
    }
    setMetrics(startingMetrics);

    const shuffled = [...SCENARIO_POOL].sort(() => 0.5 - Math.random());
    const newAlerts = shuffled.slice(0, 10).map((s, i) => ({ ...s, id: `ALT-${1000 + i}`, timestamp: new Date().toISOString() }));
    setAlerts(newAlerts);
    setRemainingScenarios(shuffled.slice(10).map((s, i) => ({ ...s, id: `ALT-${2000 + i}`, timestamp: new Date().toISOString() })));

    const initialTimers: Record<string, number> = {};
    newAlerts.forEach(a => {
      if (a.isZeroDay && a.timeLimit) {
        initialTimers[a.id] = a.timeLimit;
      }
    });
    setZeroDayTimers(initialTimers);

    setStats({
      incidentsResolved: 0,
      budgetSpent: 0,
      crisesAverted: 0,
    });
    setLogs([{
      id: crypto.randomUUID(),
      timestamp: new Date(),
      message: 'System initialized. Patch-22 online.',
      type: 'info'
    }]);
  };

  const handleRestart = () => {
    let startingMetrics: Metrics;
    if (difficulty === 'easy') {
      startingMetrics = { posture: 80, productivity: 100, budget: 25000 };
    } else if (difficulty === 'hard') {
      startingMetrics = { posture: 50, productivity: 75, budget: 5000 };
    } else {
      startingMetrics = { posture: 65, productivity: 90, budget: 15000 };
    }
    setMetrics(startingMetrics);
    
    setGameState('playing');
    
    const shuffled = [...SCENARIO_POOL].sort(() => 0.5 - Math.random());
    setAlerts(shuffled.slice(0, 10).map((s, i) => ({ ...s, id: `ALT-${1000 + i}`, timestamp: new Date().toISOString() })));
    setRemainingScenarios(shuffled.slice(10).map((s, i) => ({ ...s, id: `ALT-${2000 + i}`, timestamp: new Date().toISOString() })));
    
    setSelectedAlertId(null);
    setUnlockedAchievements([]);
    setConsecutiveHighPosture(0);
    setZeroCostCount(0);
    setTurnCount(0);
    setStreak(0);
    setActiveCrisis(null);
    setUpgrades(DEFAULT_UPGRADES);
    setStats({
      incidentsResolved: 0,
      budgetSpent: 0,
      crisesAverted: 0,
    });
    setLogs([{
      id: crypto.randomUUID(),
      timestamp: new Date(),
      message: 'Simulation restarted.',
      type: 'info'
    }]);
  };

  const handleTakeAction = (alert: Alert, action: Action, isTimeout: boolean = false) => {
    // Calculate modifiers from Upgrades
    let postureMod = 1;
    let prodMod = 1;
    let costMod = 1;

    upgrades.forEach(u => {
      if (!u.purchased) return;
      if (u.effectType === 'postureBoost') postureMod = u.effectValue;
      if (u.effectType === 'productivityArmor' && action.effect.productivityChange < 0) prodMod = u.effectValue;
      if (u.effectType === 'discount' && action.effect.budgetChange < 0) costMod = u.effectValue;
    });

    const finalPostureChange = Math.ceil(action.effect.postureChange > 0 ? action.effect.postureChange * postureMod : action.effect.postureChange);
    const finalProdChange = Math.ceil(action.effect.productivityChange * prodMod);
    const finalBudgetChange = Math.ceil(action.effect.budgetChange * costMod);

    let currentStreak = streak;
    let comboBonus = 0;
    
    if (finalPostureChange >= 0) {
      currentStreak += 1;
      if (currentStreak >= 3) {
        comboBonus = currentStreak * 100;
      }
    } else {
      currentStreak = 0;
    }
    
    setStreak(currentStreak);

    const newPosture = Math.max(0, Math.min(100, metrics.posture + finalPostureChange));
    const newProductivity = Math.max(0, Math.min(100, metrics.productivity + finalProdChange));
    const newBudget = metrics.budget + finalBudgetChange + comboBonus;

    // Update metrics
    setMetrics({
      posture: newPosture,
      productivity: newProductivity,
      budget: newBudget,
    });

    // Update Stats
    setStats(prev => ({
      ...prev,
      incidentsResolved: prev.incidentsResolved + 1,
      budgetSpent: prev.budgetSpent + Math.abs(finalBudgetChange),
      maxStreak: Math.max(prev.maxStreak || 0, currentStreak),
      zeroDaysMitigated: alert.isZeroDay && !isTimeout ? (prev.zeroDaysMitigated || 0) + 1 : prev.zeroDaysMitigated
    }));

    // Update achievement trackers
    const newConsecutive = newPosture > 90 ? consecutiveHighPosture + 1 : 0;
    setConsecutiveHighPosture(newConsecutive);
    
    const newZeroCostCount = finalBudgetChange === 0 ? zeroCostCount + 1 : zeroCostCount;
    setZeroCostCount(newZeroCostCount);

    const newlyUnlocked: string[] = [];

    if (newConsecutive >= 10 && !unlockedAchievements.includes('zeroTrust')) {
      newlyUnlocked.push('zeroTrust');
    }
    
    if (newProductivity === 100 && newPosture < 40 && !unlockedAchievements.includes('shadowIt')) {
      newlyUnlocked.push('shadowIt');
    }

    if (newZeroCostCount >= 15 && !unlockedAchievements.includes('budgetOp')) {
      newlyUnlocked.push('budgetOp');
    }

    if (newlyUnlocked.length > 0) {
      setUnlockedAchievements(prev => [...prev, ...newlyUnlocked]);
    }

    // Add event log
    const logsToAdd: LogEntry[] = [];
    
    if (isTimeout) {
      playSound('critical');
      setShakeTrigger(prev => prev + 1);
      logsToAdd.push({
        id: crypto.randomUUID(),
        timestamp: new Date(),
        message: `⚠️ ZERO-DAY TIMEOUT: ${alert.title} automatically triggered worst-case scenario!`,
        type: 'error'
      });
    }

    if (comboBonus > 0 && !isTimeout) {
      playSound('success');
      logsToAdd.push({
        id: crypto.randomUUID(),
        timestamp: new Date(),
        message: `🔥 STREAK BONUS: +$${comboBonus} budget awarded for maintaining posture!`,
        type: 'success'
      });
    } else if (!isTimeout) {
      if (action.effect.postureChange > 0) playSound('success');
      else {
        playSound('error');
        setShakeTrigger(prev => prev + 1);
      }
    }

    logsToAdd.push({
      id: crypto.randomUUID(),
      timestamp: new Date(),
      message: `[${alert.id}] ${action.logMessage}${action.explanation ? ' - ' + action.explanation : ''}`,
      type: action.effect.postureChange > 0 ? 'success' : 'warning'
    });

    const achievementLogs: LogEntry[] = newlyUnlocked.map(id => ({
      id: crypto.randomUUID(),
      timestamp: new Date(),
      message: `🏆 Achievement Unlocked: ${ACHIEVEMENT_DATA[id].title}`,
      type: 'info'
    }));

    setLogs(prev => [...achievementLogs, ...logsToAdd, ...prev]);

    // Remove resolved alert
    const remainingAlerts = alerts.filter(a => a.id !== alert.id);
    const nextScenario = remainingScenarios.length > 0 ? remainingScenarios[0] : null;

    if (nextScenario) {
      setAlerts([nextScenario, ...remainingAlerts]);
      setRemainingScenarios(prev => prev.slice(1));
    } else {
      setAlerts(remainingAlerts);
      if (remainingAlerts.length === 0) {
        setGameState('victory');
      }
    }
    
    setSelectedAlertId(null);
    
    const nextTurnCount = turnCount + 1;
    setTurnCount(nextTurnCount);

    // Crisis trigger logic: Every 5 turns, or 20% chance
    if (nextTurnCount % 5 === 0 || Math.random() < 0.2) {
      const randomCrisis = GLOBAL_EVENTS[Math.floor(Math.random() * GLOBAL_EVENTS.length)];
      setActiveCrisis(randomCrisis);
    }
  };

  const handlePurchaseUpgrade = (upgradeId: string) => {
    const upgrade = upgrades.find(u => u.id === upgradeId);
    if (!upgrade || upgrade.purchased || metrics.budget < upgrade.cost) return;

    setMetrics(prev => ({ ...prev, budget: prev.budget - upgrade.cost }));
    setStats(prev => ({ ...prev, budgetSpent: prev.budgetSpent + upgrade.cost }));
    
    setUpgrades(prev => prev.map(u => u.id === upgradeId ? { ...u, purchased: true } : u));
    
    setLogs(prev => [
      {
        id: crypto.randomUUID(),
        timestamp: new Date(),
        message: `🛒 PURCHASED: ${upgrade.name} for $${upgrade.cost.toLocaleString()}`,
        type: 'success'
      },
      ...prev
    ]);
  };

  const handleAcknowledgeCrisis = () => {
    if (!activeCrisis) return;

    const newPosture = Math.max(0, Math.min(100, metrics.posture + activeCrisis.impact.postureChange));
    const newProductivity = Math.max(0, Math.min(100, metrics.productivity + activeCrisis.impact.productivityChange));
    const newBudget = metrics.budget + activeCrisis.impact.budgetChange;

    setMetrics({
      posture: newPosture,
      productivity: newProductivity,
      budget: newBudget,
    });
    
    setStats(prev => ({
      ...prev,
      crisesAverted: prev.crisesAverted + 1,
    }));

    setLogs(prev => [
      {
        id: crypto.randomUUID(),
        timestamp: new Date(),
        message: `🚨 CRISIS: ${activeCrisis.title} - Adapted to impact.`,
        type: 'error'
      },
      ...prev
    ]);

    setActiveCrisis(null);
  };

  const handleSelectAlert = (id: string) => {
    playSound('click');
    setSelectedAlertId(id);
  };

  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    if (shakeTrigger > 0) {
      setIsShaking(true);
      const timer = setTimeout(() => setIsShaking(false), 500);
      return () => clearTimeout(timer);
    }
  }, [shakeTrigger]);

  const isCritical = metrics.posture <= 25 || (Object.values(zeroDayTimers) as number[]).some(t => t <= 10 && t > 0);

  return (
    <div className={`flex flex-col h-screen w-full bg-[#FFFBEB] bg-comic-dots text-slate-900 font-comic-body overflow-hidden border-4 ${isCritical ? 'border-red-600 animate-pulse' : 'border-black'} relative ${isShaking ? 'animate-shake' : ''}`}>
      <div className="absolute inset-0 scanlines z-50 pointer-events-none opacity-50 mix-blend-overlay"></div>
      {isCritical && <div className="absolute inset-0 z-40 pointer-events-none alarm-vignette"></div>}
      
      {gameState === 'start' && (
        <StartScreen onStart={handleStartGame} />
      )}

      {showStore && gameState === 'playing' && (
        <UpgradeStore 
          upgrades={upgrades}
          currentBudget={metrics.budget}
          onPurchase={handlePurchaseUpgrade}
          onClose={() => setShowStore(false)}
        />
      )}

      {gameState !== 'playing' && gameState !== 'start' && (
        <GameOver 
          reason={gameState} 
          metrics={metrics} 
          stats={stats}
          onRestart={handleRestart} 
        />
      )}
      
      {activeCrisis && gameState === 'playing' && (
        <GlobalCrisisModal 
          event={activeCrisis} 
          onAcknowledge={handleAcknowledgeCrisis} 
        />
      )}

      {showLeaderboard && (
        <LeaderboardModal 
          history={history} 
          onClose={() => setShowLeaderboard(false)} 
        />
      )}

      <Navbar 
        metrics={metrics} 
        streak={streak}
        onOpenStore={() => setShowStore(true)} 
        onOpenLeaderboard={() => setShowLeaderboard(true)}
      />
      
      <main className="flex-1 flex overflow-hidden relative">
        <TriageInbox 
          alerts={alerts} 
          selectedAlertId={selectedAlertId} 
          onSelectAlert={handleSelectAlert} 
          zeroDayTimers={zeroDayTimers}
        />
        
        <AlertDetails 
          alert={selectedAlert} 
          currentBudget={metrics.budget}
          onTakeAction={handleTakeAction} 
        />
        
        <EventLog logs={logs} />
      </main>

      <NewsTicker />
      <AchievementsPanel unlocked={unlockedAchievements} />
    </div>
  );
}

