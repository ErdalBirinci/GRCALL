/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ShieldAlert, RefreshCw, ChevronRight, Play, AlertTriangle, ShieldCheck, Briefcase, DollarSign, Activity, CheckCircle2, Award, Star, HelpCircle, X, Info, Rocket, Building2, Landmark, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { gameDataExample } from './data';
import type { GameData, RiskLogEntry, Choice, Domain, Scenario, Upgrade, RandomEvent } from './types';
import { ComicPageTurn } from './components/ComicPageTurn';

// We cast it to our defined type for safety
const gameData = gameDataExample as unknown as GameData;

const getSeededRandom = (seed: string) => {
  let h = 0xdeadbeef;
  for(let i = 0; i < seed.length; i++)
      h = Math.imul(h ^ seed.charCodeAt(i), 2654435761);
  return () => {
      h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
      return ((h >>> 0) / 4294967296);
  };
};

export default function App() {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'feedback' | 'end' | 'upgrade' | 'event'>('intro');
  const [gameMode, setGameMode] = useState<'normal' | 'daily' | 'shuffle'>('normal');
  const [dailyScenarios, setDailyScenarios] = useState<Scenario[]>([]);
  const [shuffleScenarios, setShuffleScenarios] = useState<Scenario[]>([]);
  const [dailyScoreboard, setDailyScoreboard] = useState<{date: string, score: number}[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('zerotrust_daily_scores') || '[]');
    } catch {
      return [];
    }
  });

  const [currentYear, setCurrentYear] = useState(1);
  const [purchasedUpgrades, setPurchasedUpgrades] = useState<string[]>([]);
  const [activeEvent, setActiveEvent] = useState<RandomEvent | null>(null);
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  const newsItems = [
    "GLOBAL NEWS: Tech stocks plummet after massive zero-day exploit in popular NPM package.",
    "INDUSTRY: Regulators announce stricter penalties for GDPR violations starting next quarter.",
    "MARKET: Demand for cyber insurance triples as ransomware gangs target supply chains.",
    "TECH: New AI model released; experts warn of increased automated phishing attacks.",
    "GLOBAL NEWS: Major cloud provider experiences 6-hour outage in US-East region.",
    "INDUSTRY: Industry updates Zero Trust framework to emphasize third-party risk management."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNewsIndex(prev => (prev + 1) % newsItems.length);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  const [budget, setBudget] = useState(gameData.gameMetadata.initialStats.budget);
  const [riskLevel, setRiskLevel] = useState(gameData.gameMetadata.initialStats.riskLevel);
  const [complianceScore, setComplianceScore] = useState(gameData.gameMetadata.initialStats.complianceScore);
  const [stakeholderTrust, setStakeholderTrust] = useState(100);
  const [currentDomainIndex, setCurrentDomainIndex] = useState(0);
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);
  const [riskLog, setRiskLog] = useState<RiskLogEntry[]>([]);
  const [rightTab, setRightTab] = useState<'log' | 'trends'>('log');
  const [canRevert, setCanRevert] = useState(true);
  const [previousStats, setPreviousStats] = useState<{ budget: number; riskLevel: number; complianceScore: number; stakeholderTrust?: number } | null>(null);
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const [difficulty, setDifficulty] = useState<'easy' | 'normal' | 'hard'>('normal');
  const [expertMode, setExpertMode] = useState(false);

  const [activeDomainScenarios, setActiveDomainScenarios] = useState<Scenario[]>([]);

  const currentDomain = gameMode === 'normal' 
    ? { ...gameData.domains[currentDomainIndex], scenarios: activeDomainScenarios } 
    : gameMode === 'shuffle'
      ? { id: 'shuffle', name: 'Random Shuffle', description: 'Unpredictable risk management challenges.', scenarios: shuffleScenarios }
      : { id: 'daily', name: 'Daily Challenge', description: 'Complete today\'s unique challenge.', scenarios: dailyScenarios };
      
  const currentScenario = gameMode === 'normal' 
    ? activeDomainScenarios[currentScenarioIndex] 
    : gameMode === 'shuffle'
      ? shuffleScenarios[currentScenarioIndex]
      : dailyScenarios[currentScenarioIndex];

  const startGame = () => {
    let initBudget = gameData.gameMetadata.initialStats.budget;
    let initRisk = gameData.gameMetadata.initialStats.riskLevel;
    let initComp = gameData.gameMetadata.initialStats.complianceScore;

    if (difficulty === 'easy') {
      initBudget *= 1.5;
      initRisk = Math.max(0, initRisk - 20);
      initComp = Math.min(100, initComp + 10);
    } else if (difficulty === 'hard') {
      initBudget *= 0.5;
      initRisk = Math.min(100, initRisk + 20);
      initComp = Math.max(0, initComp - 20);
    }

    setBudget(initBudget);
    setRiskLevel(initRisk);
    setComplianceScore(initComp);
    setStakeholderTrust(100);
    setCurrentDomainIndex(0);
    setCurrentScenarioIndex(0);
    setActiveDomainScenarios(gameData.domains[0].scenarios);
    setSelectedChoice(null);
    setRiskLog([]);
    setCanRevert(true);
    setPreviousStats(null);
    setCurrentYear(1);
    setPurchasedUpgrades([]);
    setActiveEvent(null);
    setGameMode('normal');
    setGameState('playing');
  };

  const startDailyGame = () => {
    const today = new Date().toLocaleDateString();
    const allScenarios = gameData.domains.flatMap(d => d.scenarios);
    const random = getSeededRandom(today);
    
    // Pick 3 scenarios for daily
    const daily: Scenario[] = [];
    const available = [...allScenarios];
    for (let i = 0; i < 3; i++) {
        if (available.length === 0) break;
        const idx = Math.floor(random() * available.length);
        daily.push(available.splice(idx, 1)[0]);
    }
    
    setDailyScenarios(daily);
    setGameMode('daily');
    setDifficulty('hard');
    
    let initBudget = gameData.gameMetadata.initialStats.budget * 0.5;
    let initRisk = Math.min(100, gameData.gameMetadata.initialStats.riskLevel + 20);
    let initComp = Math.max(0, gameData.gameMetadata.initialStats.complianceScore - 20);

    setBudget(initBudget);
    setRiskLevel(initRisk);
    setComplianceScore(initComp);
    setStakeholderTrust(100);
    setCurrentDomainIndex(0);
    setCurrentScenarioIndex(0);
    setSelectedChoice(null);
    setRiskLog([]);
    setCanRevert(false);
    setPreviousStats(null);
    setCurrentYear(1);
    setPurchasedUpgrades([]);
    setActiveEvent(null);
    setGameState('playing');
  };

  const startShuffleGame = () => {
    const allScenarios = gameData.domains.flatMap(d => d.scenarios);
    const shuffled = [...allScenarios].sort(() => Math.random() - 0.5);
    const count = Math.floor(Math.random() * 4) + 5; // 5 to 8
    setShuffleScenarios(shuffled.slice(0, count));
    setGameMode('shuffle');

    let initBudget = gameData.gameMetadata.initialStats.budget;
    let initRisk = gameData.gameMetadata.initialStats.riskLevel;
    let initComp = gameData.gameMetadata.initialStats.complianceScore;

    if (difficulty === 'easy') {
      initBudget *= 1.5;
      initRisk = Math.max(0, initRisk - 20);
      initComp = Math.min(100, initComp + 10);
    } else if (difficulty === 'hard') {
      initBudget *= 0.5;
      initRisk = Math.min(100, initRisk + 20);
      initComp = Math.max(0, initComp - 20);
    }

    setBudget(initBudget);
    setRiskLevel(initRisk);
    setComplianceScore(initComp);
    setStakeholderTrust(100);
    setCurrentDomainIndex(0);
    setCurrentScenarioIndex(0);
    setSelectedChoice(null);
    setRiskLog([]);
    setCanRevert(false);
    setPreviousStats(null);
    setCurrentYear(1);
    setPurchasedUpgrades([]);
    setActiveEvent(null);
    setGameState('playing');
  };

  const handleChoice = (choice: Choice) => {
    let budgetImpact = choice.consequences.budget;
    let riskImpact = choice.consequences.riskLevel;
    let compImpact = choice.consequences.complianceScore;

    // Dynamic difficulty: scale negative consequences if player is doing very well
    let dynamicMultiplier = 1;
    if (currentDomainIndex > 0 || currentScenarioIndex > 0) {
      const initBudget = gameData.gameMetadata.initialStats.budget;
      const budgetHealth = Math.min(1, Math.max(0, budget / initBudget));
      const riskHealth = Math.max(0, 1 - (riskLevel / 100));
      const complianceHealth = Math.max(0, complianceScore / 100);
      
      const overallHealth = (budgetHealth + riskHealth + complianceHealth) / 3;
      
      if (overallHealth > 0.75) {
        // Increase intensity of negative impacts by up to 50%
        dynamicMultiplier = 1 + ((overallHealth - 0.75) * 2);
      }
    }

    if (difficulty === 'easy') {
      if (budgetImpact < 0) budgetImpact *= 0.5;
      if (budgetImpact > 0) budgetImpact *= 1.5;
      if (riskImpact > 0) riskImpact *= 0.5;
      if (riskImpact < 0) riskImpact *= 1.5;
      if (compImpact > 0) compImpact *= 1.5;
      if (compImpact < 0) compImpact *= 0.5;
    } else if (difficulty === 'hard') {
      if (budgetImpact < 0) budgetImpact *= 1.5;
      if (budgetImpact > 0) budgetImpact *= 0.5;
      if (riskImpact > 0) riskImpact *= 1.5;
      if (riskImpact < 0) riskImpact *= 0.5;
      if (compImpact > 0) compImpact *= 0.5;
      if (compImpact < 0) compImpact *= 1.5;
    }

    // Apply dynamic multiplier to negative impacts
    if (budgetImpact < 0) budgetImpact *= dynamicMultiplier;
    if (riskImpact > 0) riskImpact *= dynamicMultiplier;
    if (compImpact < 0) compImpact *= dynamicMultiplier;

    // Apply Upgrades Multipliers
    let budgetMult = 1;
    let riskMult = 1;
    let compMult = 1;

    purchasedUpgrades.forEach(upgId => {
      const upg = gameData.upgrades?.find(u => u.id === upgId);
      if (upg) {
        if (upg.effect.budgetMultiplier) budgetMult *= upg.effect.budgetMultiplier;
        if (upg.effect.riskMultiplier) riskMult *= upg.effect.riskMultiplier;
        if (upg.effect.complianceMultiplier) compMult *= upg.effect.complianceMultiplier;
      }
    });

    if (budgetImpact < 0) budgetImpact *= budgetMult; // reductions in cost
    if (budgetImpact > 0) budgetImpact *= budgetMult; 
    if (riskImpact > 0) riskImpact *= riskMult; // reductions in risk increase
    if (compImpact > 0) compImpact *= compMult; // increase in compliance gain

    // Apply Year scaling (Endless Mode difficulty scaling)
    if (currentYear > 1) {
      const yearScale = 1 + ((currentYear - 1) * 0.15); // +15% harder per year
      if (budgetImpact < 0) budgetImpact *= yearScale;
      if (riskImpact > 0) riskImpact *= yearScale;
    }

    budgetImpact = Math.round(budgetImpact);
    riskImpact = Math.round(riskImpact);
    compImpact = Math.round(compImpact);

    const actualConsequences = {
      budget: budgetImpact,
      riskLevel: riskImpact,
      complianceScore: compImpact
    };

    const choiceWithScaledConsequences = { ...choice, consequences: actualConsequences };
    setSelectedChoice(choiceWithScaledConsequences);
    setPreviousStats({ budget, riskLevel, complianceScore, stakeholderTrust });
    
    // Apply consequences
    setBudget(prev => prev + budgetImpact);
    setRiskLevel(prev => Math.max(0, Math.min(100, prev + riskImpact)));
    setComplianceScore(prev => Math.max(0, Math.min(100, prev + compImpact)));
    
    const trustImpact = -(riskImpact > 0 ? riskImpact : 0) + (compImpact > 0 ? compImpact * 0.5 : compImpact);
    setStakeholderTrust(prev => Math.max(0, Math.min(100, prev + Math.round(trustImpact))));

    // Add to risk log
    setRiskLog(prev => [
      {
        id: Math.random().toString(36).substr(2, 9),
        scenarioTitle: currentScenario.title,
        domainName: currentDomain.name,
        consequences: actualConsequences,
        choiceId: choice.id,
        expertTip: currentScenario.expertTip
      },
      ...prev
    ]);

    setGameState('feedback');
  };

  const revertChoice = () => {
    if (!canRevert || !previousStats) return;
    
    setBudget(previousStats.budget);
    setRiskLevel(previousStats.riskLevel);
    setComplianceScore(previousStats.complianceScore);
    if (previousStats.stakeholderTrust !== undefined) setStakeholderTrust(previousStats.stakeholderTrust);
    
    setRiskLog(prev => prev.slice(1));
    setCanRevert(false);
    setSelectedChoice(null);
    setGameState('playing');
  };

  const nextScenario = () => {
    let addedQuestCount = 0;
    
    // Check for conditional scenario branches based on past choices
    if (gameMode === 'normal' && currentScenario.conditionalBranches && gameData.alternateScenarios) {
      for (const branch of currentScenario.conditionalBranches) {
        if (riskLog.some(log => log.choiceId === branch.requiredChoiceId)) {
          const altScenario = gameData.alternateScenarios.find(s => s.id === branch.nextScenarioId);
          if (altScenario && !activeDomainScenarios.find(s => s.id === altScenario.id)) {
            const newScenarios = [...activeDomainScenarios];
            newScenarios.splice(currentScenarioIndex + 1, 0, altScenario);
            setActiveDomainScenarios(newScenarios);
            addedQuestCount += 1;
            break; // Only take the first matched branch
          }
        }
      }
    }

    // Traditional side quests based on immediate choice
    if (gameMode === 'normal' && selectedChoice?.unlocksSideQuestId && gameData.sideQuests) {
      const sq = gameData.sideQuests.find(q => q.id === selectedChoice.unlocksSideQuestId);
      if (sq && !activeDomainScenarios.find(s => s.id === sq.id)) {
        setActiveDomainScenarios(prev => {
          const newScenarios = [...prev];
          newScenarios.splice(currentScenarioIndex + 1, 0, sq);
          return newScenarios;
        });
        addedQuestCount += 1;
      }
    }

    setSelectedChoice(null);

    // Fail Fast conditions
    if (budget <= 0 || riskLevel >= 100 || stakeholderTrust <= 0) {
      setGameState('end');
      return;
    }

    // 15% chance for a Random Event
    if (gameData.randomEvents && Math.random() < 0.15) {
      const randomEvent = gameData.randomEvents[Math.floor(Math.random() * gameData.randomEvents.length)];
      setActiveEvent(randomEvent);
      setGameState('event');
      return;
    }

    advanceScenarioState(addedQuestCount);
  };

  const advanceScenarioState = (addedQuestCount = 0) => {
    setActiveEvent(null);
    const totalScenarios = currentDomain.scenarios.length + addedQuestCount;
    if (currentScenarioIndex < totalScenarios - 1) {
      setCurrentScenarioIndex(prev => prev + 1);
      setGameState('playing');
    } else if (gameMode === 'normal' && currentDomainIndex < gameData.domains.length - 1) {
      setCurrentDomainIndex(prev => prev + 1);
      setCurrentScenarioIndex(0);
      setActiveDomainScenarios(gameData.domains[currentDomainIndex + 1].scenarios);
      setGameState('playing');
    } else if (gameMode === 'normal') {
      // End of Year - Go to Upgrade Shop
      setGameState('upgrade');
    } else if (gameMode === 'shuffle') {
      // Shuffle Mode Complete
      setGameState('end');
    } else {
      // Daily Challenge Complete
      const score = Math.round((budget / 1000) + (100 - riskLevel) * 50 + complianceScore * 50);
      const today = new Date().toLocaleDateString();
      const newScoreboard = [...dailyScoreboard.filter(s => s.date !== today), { date: today, score }];
      setDailyScoreboard(newScoreboard);
      localStorage.setItem('zerotrust_daily_scores', JSON.stringify(newScoreboard));
      setGameState('end');
    }
  };

  useEffect(() => {
    if (gameState === 'playing' && currentScenario?.tags?.includes('Incident Response')) {
      setTimeLeft(30);
    } else {
      setTimeLeft(null);
    }
  }, [currentScenario, gameState]);

  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0 || gameState !== 'playing') return;
    
    const timerId = setTimeout(() => {
      setTimeLeft(prev => prev! - 1);
    }, 1000);

    return () => clearTimeout(timerId);
  }, [timeLeft, gameState]);

  useEffect(() => {
    if (timeLeft === 0 && gameState === 'playing' && currentScenario) {
      const worstChoice = [...currentScenario.choices].sort((a, b) => b.consequences.riskLevel - a.consequences.riskLevel)[0];
      handleChoice(worstChoice);
    }
  }, [timeLeft, gameState, currentScenario]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  const getRiskColor = (level: number) => {
    if (level < 30) return 'bg-emerald-500';
    if (level < 70) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const getComplianceColor = (score: number) => {
    if (score < 40) return 'bg-rose-500';
    if (score < 70) return 'bg-amber-500';
    return 'bg-blue-600';
  };

  const getTrustColor = (level: number) => {
    if (level < 30) return 'bg-rose-500';
    if (level < 70) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const renderIntro = () => (
    <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto relative comic-dots">
      <div className="max-w-4xl bg-white p-6 md:p-10 rounded-2xl comic-border comic-shadow-lg text-center my-auto relative z-10 my-6">
        <div className="inline-block bg-[#00ECE5] border-2 border-black font-comic text-sm md:text-base px-4 py-1 -rotate-2 shadow-[3px_3px_0px_0px_#000] uppercase font-bold mb-4">
          ★ GRAPHIC NOVEL EDITION &bull; ISSUE #1 ★
        </div>

        <div className="w-20 h-20 bg-[#FF3131] border-3 border-black shadow-[5px_5px_0px_0px_#000] rounded-2xl flex items-center justify-center text-white mx-auto mb-6 rotate-3">
          <ShieldAlert className="w-12 h-12" />
        </div>

        <h1 className="font-comic text-4xl md:text-6xl text-black uppercase tracking-wider mb-2 leading-tight">
          {gameData.gameMetadata.title}
        </h1>

        <div className="speech-bubble p-4 md:p-6 bg-[#FFFBE6] text-black font-body font-bold text-base md:text-lg mb-8 max-w-2xl mx-auto border-3 border-black shadow-[4px_4px_0px_0px_#000]">
          {gameData.gameMetadata.description}
          <div className="mt-3 text-sm font-black text-[#FF3131] uppercase tracking-wide">
            💥 CAN YOU BALANCE THE BUDGET, LOWER RISK, AND STAY COMPLIANT BEFORE DISASTER STRIKES?
          </div>
        </div>

        <div className="mb-8 w-full max-w-4xl mx-auto text-left">
          <div className="inline-block bg-black text-[#FFDE59] font-comic text-lg px-3 py-1 rounded border border-black uppercase mb-4 shadow-[2px_2px_0px_0px_#000]">
            SELECT YOUR HERO DIFFICULTY PROFILE:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setDifficulty('easy')}
              className={`p-5 rounded-xl border-3 border-black text-left transition-all relative overflow-hidden ${
                difficulty === 'easy' 
                  ? 'bg-[#E6F7FF] shadow-[6px_6px_0px_0px_#000] -rotate-1' 
                  : 'bg-white shadow-[3px_3px_0px_0px_#000] opacity-80 hover:opacity-100 hover:shadow-[5px_5px_0px_0px_#000]'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg border-2 border-black bg-[#00ECE5] flex items-center justify-center text-black font-bold">
                  <Rocket className="w-6 h-6" />
                </div>
                <div>
                  <span className="bg-black text-white text-[10px] font-comic px-2 py-0.5 rounded uppercase">EASY HERO</span>
                  <h3 className="font-comic text-xl text-black">Tech Startup</h3>
                </div>
              </div>
              <p className="text-xs font-bold leading-relaxed text-black/80">
                Fast-growing startup. Forgiving budget, high risk tolerance, and low initial compliance rules.
              </p>
            </button>

            <button
              onClick={() => setDifficulty('normal')}
              className={`p-5 rounded-xl border-3 border-black text-left transition-all relative overflow-hidden ${
                difficulty === 'normal' 
                  ? 'bg-[#FFFBE6] shadow-[6px_6px_0px_0px_#000] rotate-1' 
                  : 'bg-white shadow-[3px_3px_0px_0px_#000] opacity-80 hover:opacity-100 hover:shadow-[5px_5px_0px_0px_#000]'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg border-2 border-black bg-[#FFDE59] flex items-center justify-center text-black font-bold">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="bg-black text-[#FFDE59] text-[10px] font-comic px-2 py-0.5 rounded uppercase">BALANCED</span>
                  <h3 className="font-comic text-xl text-black">Established Enterprise</h3>
                </div>
              </div>
              <p className="text-xs font-bold leading-relaxed text-black/80">
                Mid-sized enterprise. Balanced budget, moderate risks, and average industry regulations.
              </p>
            </button>

            <button
              onClick={() => setDifficulty('hard')}
              className={`p-5 rounded-xl border-3 border-black text-left transition-all relative overflow-hidden ${
                difficulty === 'hard' 
                  ? 'bg-[#FFE6E6] shadow-[6px_6px_0px_0px_#000] -rotate-1' 
                  : 'bg-white shadow-[3px_3px_0px_0px_#000] opacity-80 hover:opacity-100 hover:shadow-[5px_5px_0px_0px_#000]'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg border-2 border-black bg-[#FF3131] flex items-center justify-center text-white font-bold">
                  <Landmark className="w-6 h-6" />
                </div>
                <div>
                  <span className="bg-black text-[#FF3131] text-[10px] font-comic px-2 py-0.5 rounded uppercase">HARDCORE</span>
                  <h3 className="font-comic text-xl text-black">Global Bank</h3>
                </div>
              </div>
              <p className="text-xs font-bold leading-relaxed text-black/80">
                Strict regulations, tight budgets, zero risk tolerance, and ruthless audits.
              </p>
            </button>
          </div>
        </div>

        <div className="mb-8 flex items-center justify-center gap-3">
          <button
            onClick={() => setExpertMode(!expertMode)}
            className={`relative inline-flex h-7 w-12 items-center rounded-full border-2 border-black transition-colors ${expertMode ? 'bg-[#FF3131]' : 'bg-slate-200'}`}
          >
            <span className={`inline-block h-5 w-5 transform rounded-full bg-white border border-black transition-transform ${expertMode ? 'translate-x-6' : 'translate-x-0.5'}`} />
          </button>
          <div className="flex flex-col text-left">
            <span className="font-comic text-lg text-black leading-none">EXPERT MODE (NO HINTS)</span>
            <span className="text-xs font-bold text-slate-600">Hides expert tips until the end of the simulation.</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
          <button 
            onClick={startGame}
            className="comic-btn bg-[#FFDE59] text-black font-comic text-2xl px-8 py-4 rounded-xl flex items-center justify-center gap-2 -rotate-1 w-full md:w-auto"
          >
            <Play className="w-6 h-6 fill-current" />
            START CAMPAIGN!
          </button>
          <button 
            onClick={startShuffleGame}
            className="comic-btn bg-[#FF66C4] text-black font-comic text-2xl px-8 py-4 rounded-xl flex items-center justify-center gap-2 rotate-1 w-full md:w-auto"
          >
            <RefreshCw className="w-6 h-6" />
            SHUFFLE MODE!
          </button>
          <button 
            onClick={startDailyGame}
            className="comic-btn bg-[#00ECE5] text-black font-comic text-2xl px-8 py-4 rounded-xl flex items-center justify-center gap-2 -rotate-1 w-full md:w-auto"
          >
            <Star className="w-6 h-6 fill-current" />
            DAILY GAUNTLET!
          </button>
        </div>

        <button
          onClick={() => setShowHowToPlay(true)}
          className="comic-btn bg-white hover:bg-[#FFFBE6] text-black font-comic text-lg px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 border-3 border-black shadow-[4px_4px_0px_0px_#000] mt-2"
        >
          <HelpCircle className="w-5 h-5" />
          HERO HANDBOOK (HOW TO PLAY)
        </button>

        {dailyScoreboard.length > 0 && (
          <div className="mt-8 pt-6 border-t-3 border-black">
            <h3 className="font-comic text-xl text-black uppercase tracking-wider mb-3">★ HERO HALL OF FAME ★</h3>
            <div className="max-w-xs mx-auto space-y-2">
              {dailyScoreboard.slice(-3).reverse().map(score => (
                <div key={score.date} className="flex justify-between items-center bg-[#FFFBE6] px-4 py-2 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                  <span className="font-bold text-sm text-black">{score.date}</span>
                  <span className="font-comic text-lg text-[#FF3131]">{score.score} PTS</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderEnd = () => {
    const isWin = complianceScore >= 75 && riskLevel <= 40 && budget > 0;
    
    let initBudget = gameData.gameMetadata.initialStats.budget;
    if (difficulty === 'easy') initBudget *= 1.5;
    if (difficulty === 'hard') initBudget *= 0.5;

    const finalScore = Math.round((Math.max(0, budget) / 1000) + (100 - riskLevel) * 50 + complianceScore * 50);

    const getRankInfo = (score: number) => {
      if (score < 5000) return { title: 'Junior Analyst', desc: 'You have room to grow. Keep practicing those risk frameworks!', color: 'text-black', bg: 'bg-[#FFFBE6]', border: 'border-black' };
      if (score < 7500) return { title: 'Senior Analyst', desc: 'Solid performance. You understand the core principles well.', color: 'text-black', bg: 'bg-[#E6F7FF]', border: 'border-black' };
      if (score < 9500) return { title: 'Lead Analyst', desc: 'Excellent work. You are ready to lead risk management initiatives.', color: 'text-black', bg: 'bg-[#FF66C4]', border: 'border-black' };
      return { title: 'Chief Information Security Officer (CISO)', desc: 'Masterful execution. You have proven yourself at the highest level.', color: 'text-black', bg: 'bg-[#FFDE59]', border: 'border-black' };
    };

    const rank = getRankInfo(finalScore);

    const achievements = [];
    if (riskLevel <= 20) {
      achievements.push({ id: 'risk-averse', title: 'Risk Averse', desc: 'Finished with 20% or less risk exposure.', icon: <ShieldCheck className="w-6 h-6 text-emerald-600" /> });
    }
    if (budget >= initBudget) {
      achievements.push({ id: 'budget-conscious', title: 'Budget Master', desc: 'Finished with more budget than you started with.', icon: <DollarSign className="w-6 h-6 text-blue-600" /> });
    }
    if (complianceScore >= 95) {
      achievements.push({ id: 'compliance-champion', title: 'Compliance Hero', desc: 'Finished with a near-perfect compliance score.', icon: <Award className="w-6 h-6 text-purple-600" /> });
    }
    if (difficulty === 'hard' && isWin) {
      achievements.push({ id: 'crisis-manager', title: 'Crisis Legend', desc: 'Beat the simulation on Hard mode.', icon: <Star className="w-6 h-6 text-amber-500" /> });
    }

    return (
      <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto comic-dots">
        <div className="max-w-3xl w-full bg-white p-8 md:p-10 rounded-2xl comic-border comic-shadow-lg text-center my-auto">
          <div className="inline-block bg-[#FF3131] text-white font-comic text-lg px-4 py-1 rounded border-2 border-black -rotate-2 shadow-[3px_3px_0px_0px_#000] uppercase mb-4 font-bold">
            ⚡ EPISODE FINALE ⚡
          </div>
          <h2 className="font-comic text-4xl md:text-5xl text-black tracking-wide mb-8">SIMULATION COMPLETE!</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-4 bg-[#E6F7FF] rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
              <div className="font-comic text-sm text-black uppercase mb-1">Final Budget</div>
              <div className={`font-mono font-black text-2xl ${budget > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {formatCurrency(budget)}
              </div>
            </div>
            <div className="p-4 bg-[#FFE6E6] rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
              <div className="font-comic text-sm text-black uppercase mb-1">Final Risk</div>
              <div className={`font-comic text-3xl ${riskLevel <= 40 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {riskLevel}%
              </div>
            </div>
            <div className="p-4 bg-[#FFFBE6] rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
              <div className="font-comic text-sm text-black uppercase mb-1">Compliance</div>
              <div className={`font-comic text-3xl ${complianceScore >= 75 ? 'text-blue-700' : 'text-rose-700'}`}>
                {complianceScore}/100
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-xl mb-8 border-3 border-black shadow-[6px_6px_0px_0px_#000] ${rank.bg}`}>
            <h3 className="font-comic text-sm uppercase tracking-widest text-black mb-1">EARNED HERO RANK</h3>
            <div className="flex flex-col items-center justify-center gap-2 mb-3">
              <p className="font-comic text-4xl text-black leading-tight">{rank.title}</p>
              <div className="bg-white border-2 border-black px-4 py-1 rounded-full shadow-[2px_2px_0px_0px_#000]">
                 <p className="font-comic text-lg text-black">{finalScore} SCORE POINTS</p>
              </div>
            </div>
            <p className="font-body font-bold text-sm text-black max-w-lg mx-auto">{rank.desc}</p>
          </div>
          
          {gameMode === 'daily' || gameMode === 'shuffle' ? (
            <div className="mb-8 text-center bg-[#FFFBE6] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000]">
              <p className="font-comic text-lg text-black">{gameMode === 'shuffle' ? 'GREAT JOB COMPLETING SHUFFLE MODE!' : 'COME BACK TOMORROW FOR A NEW GAUNTLET!'}</p>
            </div>
          ) : (
            <div className={`p-6 rounded-xl mb-8 border-3 border-black shadow-[5px_5px_0px_0px_#000] ${isWin ? 'bg-[#00E676] text-black' : 'bg-[#FF3131] text-white'}`}>
              <h3 className="font-comic text-3xl mb-2">
                {isWin ? '★ CERTIFICATION GRANTED! ★' : '❌ CERTIFICATION FAILED!'}
              </h3>
              <p className="font-body font-bold text-sm">
                {isWin 
                  ? 'BOOM! Excellent work! You balanced business objectives with effective risk management and compliance.' 
                  : 'OOF! You struggled to balance risk, compliance, and budget. Review your tactics and try again!'}
              </p>
            </div>
          )}

          {achievements.length > 0 && (
            <div className="mb-8">
              <h3 className="font-comic text-xl text-black uppercase tracking-wider mb-4">★ ACHIEVEMENTS UNLOCKED ★</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {achievements.map(ach => (
                  <div key={ach.id} className="flex items-center gap-4 p-4 bg-[#FFFBE6] rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_#000] text-left">
                    <div className="w-12 h-12 shrink-0 bg-white border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0px_0px_#000]">
                      {ach.icon}
                    </div>
                    <div>
                      <div className="font-comic text-lg text-black">{ach.title}</div>
                      <div className="text-xs font-bold text-slate-700 leading-tight mt-0.5">{ach.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {expertMode && (
            <div className="mb-8 text-left">
              <h3 className="font-comic text-xl text-black uppercase tracking-wider mb-4 text-center">HERO TIPS REVIEW</h3>
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {riskLog.filter(log => log.expertTip).map((log, idx) => (
                  <div key={idx} className="p-4 bg-[#FFFBE6] rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000]">
                    <div className="font-comic text-sm text-[#FF3131] mb-1">{log.scenarioTitle}</div>
                    <p className="font-body font-bold text-sm text-black leading-relaxed">
                      {log.expertTip}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <button 
            onClick={startGame}
            className="comic-btn bg-[#FFDE59] text-black font-comic text-2xl px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 border-3 border-black shadow-[5px_5px_0px_0px_#000]"
          >
            <RefreshCw className="w-6 h-6" />
            RESTART SIMULATION!
          </button>
        </div>
      </div>
    );
  };

  const renderHeader = () => (
    <header className="bg-[#FFDE59] border-b-4 border-black shrink-0 z-20 relative shadow-[0_4px_0_0_#000]">
      <div className="h-16 md:h-20 px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-[#FF3131] border-2 border-black rounded-xl flex items-center justify-center text-white shadow-[3px_3px_0px_0px_#000] shrink-0 rotate-2">
            <ShieldAlert className="w-6 h-6 md:w-7 md:h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-black text-[#FFDE59] font-comic text-[11px] px-2 py-0.5 rounded uppercase tracking-wider -rotate-1">
                VOL. 2026 &bull; YEAR {currentYear}
              </span>
            </div>
            <h1 className="font-comic text-xl md:text-3xl text-black leading-tight tracking-wide uppercase">
              Cyber Breach Simulator
            </h1>
          </div>
        </div>
        
        {/* Header Stats */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <div className="border-2 border-black bg-white px-3 py-1.5 rounded-lg shadow-[3px_3px_0px_0px_#000] -rotate-1">
            <span className="text-[10px] uppercase font-comic text-slate-500 block leading-none">Budget</span>
            <span className={`text-base font-mono font-black ${budget < 0 ? 'text-rose-600' : 'text-emerald-700'}`}>
              {formatCurrency(budget)}
            </span>
          </div>

          <div className="border-2 border-black bg-white px-3 py-1.5 rounded-lg shadow-[3px_3px_0px_0px_#000] rotate-1 w-28">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] uppercase font-comic text-slate-500">Risk</span>
              <span className="text-[10px] font-comic text-black">{riskLevel}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200 border border-black rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${riskLevel}%` }}
                transition={{ type: 'spring', stiffness: 50 }}
                className={`h-full ${getRiskColor(riskLevel)} ${riskLevel >= 80 ? 'animate-pulse' : ''}`}
              />
            </div>
          </div>

          <div className="border-2 border-black bg-white px-3 py-1.5 rounded-lg shadow-[3px_3px_0px_0px_#000] -rotate-1 w-28">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] uppercase font-comic text-slate-500">Compliance</span>
              <span className="text-[10px] font-comic text-black">{complianceScore}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200 border border-black rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${complianceScore}%` }}
                transition={{ type: 'spring', stiffness: 50 }}
                className={`h-full ${getComplianceColor(complianceScore)}`}
              />
            </div>
          </div>

          <div className="border-2 border-black bg-white px-3 py-1.5 rounded-lg shadow-[3px_3px_0px_0px_#000] rotate-1 w-28">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] uppercase font-comic text-slate-500">Trust</span>
              <span className="text-[10px] font-comic text-black">{stakeholderTrust}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200 border border-black rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${stakeholderTrust}%` }}
                transition={{ type: 'spring', stiffness: 50 }}
                className={`h-full ${getTrustColor(stakeholderTrust)}`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Stats Bar */}
      <div className="md:hidden flex items-center justify-between px-3 py-2 bg-[#FFFBE6] border-t-2 border-black">
        <div className="border-2 border-black bg-white px-2 py-0.5 rounded shadow-[2px_2px_0px_0px_#000]">
          <span className="text-[8px] uppercase font-comic text-slate-500 block">Budget</span>
          <span className={`text-xs font-mono font-bold ${budget < 0 ? 'text-rose-600' : 'text-emerald-700'}`}>
            {formatCurrency(budget)}
          </span>
        </div>
        <div className="w-20 border-2 border-black bg-white px-2 py-0.5 rounded shadow-[2px_2px_0px_0px_#000]">
          <div className="flex justify-between">
            <span className="text-[8px] uppercase font-comic">Risk</span>
            <span className="text-[8px] font-comic">{riskLevel}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 border border-black rounded-full overflow-hidden">
            <div className={`h-full ${getRiskColor(riskLevel)}`} style={{ width: `${riskLevel}%` }} />
          </div>
        </div>
        <div className="w-20 border-2 border-black bg-white px-2 py-0.5 rounded shadow-[2px_2px_0px_0px_#000]">
          <div className="flex justify-between">
            <span className="text-[8px] uppercase font-comic">Comp.</span>
            <span className="text-[8px] font-comic">{complianceScore}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 border border-black rounded-full overflow-hidden">
            <div className={`h-full ${getComplianceColor(complianceScore)}`} style={{ width: `${complianceScore}%` }} />
          </div>
        </div>
        <div className="w-20 border-2 border-black bg-white px-2 py-0.5 rounded shadow-[2px_2px_0px_0px_#000]">
          <div className="flex justify-between">
            <span className="text-[8px] uppercase font-comic">Trust</span>
            <span className="text-[8px] font-comic">{stakeholderTrust}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 border border-black rounded-full overflow-hidden">
            <div className={`h-full ${getTrustColor(stakeholderTrust)}`} style={{ width: `${stakeholderTrust}%` }} />
          </div>
        </div>
      </div>
    </header>
  );

  const renderSidebar = () => (
    <nav className="w-64 bg-[#FFFDF0] border-r-3 border-black p-5 flex flex-col gap-4 shrink-0 hidden lg:flex overflow-y-auto">
      <div className="space-y-4">
        <h2 className="font-comic text-xl text-black uppercase tracking-wider">
          {gameMode === 'daily' ? '★ DAILY GAUNTLET ★' : gameMode === 'shuffle' ? '★ SHUFFLE MODE ★' : '★ MISSION CHAPTERS ★'}
        </h2>
        {gameMode === 'daily' || gameMode === 'shuffle' ? (
          <div className="p-4 rounded-xl bg-[#FFDE59] border-3 border-black shadow-[4px_4px_0px_0px_#000] -rotate-1">
            <div className="bg-black text-[#FFDE59] font-comic text-[10px] px-2 py-0.5 rounded uppercase inline-block mb-1">
              SPECIAL EVENT
            </div>
            <div className="font-comic text-xl text-black leading-tight">
              {gameMode === 'shuffle' ? 'Random Shuffle' : 'Daily Challenge'}
            </div>
            <div className="mt-3 flex items-center justify-between font-comic text-xs text-black">
              <span>Progress:</span>
              <span className="text-[#FF3131] font-bold">{currentScenarioIndex + 1} / {gameMode === 'shuffle' ? shuffleScenarios.length : dailyScenarios.length}</span>
            </div>
          </div>
        ) : (
          gameData.domains.map((domain, idx) => {
            const isActive = idx === currentDomainIndex;
            const isPast = idx < currentDomainIndex;
            return (
              <div 
                key={domain.id} 
                className={`p-4 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-[#FFDE59] border-3 border-black shadow-[4px_4px_0px_0px_#000] -rotate-1' 
                    : isPast 
                      ? 'bg-[#00E676] border-2 border-black shadow-[2px_2px_0px_0px_#000]' 
                      : 'bg-white border-2 border-black opacity-60'
                }`}
              >
                <div className="font-comic text-[11px] uppercase mb-0.5 text-black">
                  Chapter {idx + 1}
                </div>
                <div className="font-comic text-lg text-black leading-tight">
                  {domain.name}
                </div>
                {isActive && (
                  <div className="mt-2 flex items-center justify-between font-comic text-xs text-black">
                    <span>Progress:</span>
                    <span className="text-[#FF3131] font-bold">{currentScenarioIndex + 1} / {domain.scenarios.length}</span>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
      <div className="mt-auto p-4 bg-[#00ECE5] border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_#000]">
        <span className="comic-caption-title mb-1">CHAPTER OBJECTIVE</span>
        <p className="font-body font-bold text-xs text-black leading-relaxed">
          {currentDomain?.description}
        </p>
      </div>
    </nav>
  );

  const renderRightSidebar = () => {
    const historyData = [{
      name: 'Start',
      budget: difficulty === 'easy' ? gameData.gameMetadata.initialStats.budget * 1.5 : difficulty === 'hard' ? gameData.gameMetadata.initialStats.budget * 0.5 : gameData.gameMetadata.initialStats.budget,
      risk: difficulty === 'easy' ? Math.max(0, gameData.gameMetadata.initialStats.riskLevel - 20) : difficulty === 'hard' ? Math.min(100, gameData.gameMetadata.initialStats.riskLevel + 20) : gameData.gameMetadata.initialStats.riskLevel,
      compliance: difficulty === 'easy' ? Math.min(100, gameData.gameMetadata.initialStats.complianceScore + 10) : difficulty === 'hard' ? Math.max(0, gameData.gameMetadata.initialStats.complianceScore - 20) : gameData.gameMetadata.initialStats.complianceScore,
    }];
    let currentBudget = historyData[0].budget;
    let currentRisk = historyData[0].risk;
    let currentCompliance = historyData[0].compliance;

    [...riskLog].reverse().forEach((log, idx) => {
      currentBudget += log.consequences.budget;
      currentRisk = Math.max(0, Math.min(100, currentRisk + log.consequences.riskLevel));
      currentCompliance = Math.max(0, Math.min(100, currentCompliance + log.consequences.complianceScore));
      
      historyData.push({
        name: `T${idx + 1}`,
        budget: currentBudget,
        risk: currentRisk,
        compliance: currentCompliance,
      });
    });

    return (
      <aside className="w-64 bg-[#FFFDF0] border-l-3 border-black flex flex-col shrink-0 hidden lg:flex overflow-hidden">
        <div className="flex p-2 bg-[#FFDE59] border-b-3 border-black shrink-0 gap-2">
          <button 
            onClick={() => setRightTab('log')}
            className={`flex-1 py-1.5 font-comic text-xs uppercase tracking-wider rounded-lg border-2 border-black transition-all ${
              rightTab === 'log' ? 'bg-white text-black shadow-[2px_2px_0px_0px_#000]' : 'bg-transparent text-black opacity-70 hover:opacity-100'
            }`}
          >
            Risk Log
          </button>
          <button 
            onClick={() => setRightTab('trends')}
            className={`flex-1 py-1.5 font-comic text-xs uppercase tracking-wider rounded-lg border-2 border-black transition-all ${
              rightTab === 'trends' ? 'bg-white text-black shadow-[2px_2px_0px_0px_#000]' : 'bg-transparent text-black opacity-70 hover:opacity-100'
            }`}
          >
            Trends
          </button>
        </div>
        
        <div className="p-4 overflow-y-auto flex-1">
          {rightTab === 'log' ? (
            riskLog.length === 0 ? (
              <p className="font-body text-xs font-bold text-slate-500 italic">No events logged yet.</p>
            ) : (
              <div className="space-y-3">
                {riskLog.map((log) => {
                  const isGood = log.consequences.complianceScore > 0 || log.consequences.riskLevel < 0;
                  return (
                    <div key={log.id} className="p-3 bg-white border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000]">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-comic text-xs text-black line-clamp-1">{log.scenarioTitle}</span>
                        <span className={`w-3 h-3 rounded-full border border-black shrink-0 ${isGood ? 'bg-[#00E676]' : 'bg-[#FF3131]'}`} />
                      </div>
                      <p className="text-[10px] font-bold text-slate-600 mb-1">{log.domainName}</p>
                      <div className="flex flex-wrap gap-2 text-xs font-bold">
                        {log.consequences.budget !== 0 && (
                          <span className={log.consequences.budget > 0 ? 'text-emerald-700' : 'text-rose-700'}>
                            {log.consequences.budget > 0 ? '+' : ''}{formatCurrency(log.consequences.budget)}
                          </span>
                        )}
                        {log.consequences.riskLevel !== 0 && (
                          <span className={log.consequences.riskLevel < 0 ? 'text-emerald-700' : 'text-rose-700'}>
                            {log.consequences.riskLevel > 0 ? '+' : ''}{log.consequences.riskLevel}% Risk
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            <div className="space-y-6">
              <div className="bg-white p-3 border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000]">
                <h3 className="font-comic text-xs uppercase text-black mb-2">Metrics Trend</h3>
                <div className="h-32 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={historyData}>
                      <XAxis dataKey="name" hide />
                      <Tooltip 
                        contentStyle={{ fontSize: '10px', borderRadius: '8px', border: '2px solid black', padding: '6px', fontWeight: 'bold' }}
                      />
                      <Line type="monotone" dataKey="compliance" stroke="#000000" strokeWidth={3} dot={false} name="Compliance" />
                      <Line type="monotone" dataKey="risk" stroke="#FF3131" strokeWidth={3} dot={false} name="Risk" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              
              <div className="bg-white p-3 border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000]">
                <h3 className="font-comic text-xs uppercase text-black mb-2">Budget Curve</h3>
                <div className="h-32 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={historyData}>
                      <XAxis dataKey="name" hide />
                      <Tooltip 
                        formatter={(val: number) => formatCurrency(val)}
                        contentStyle={{ fontSize: '10px', borderRadius: '8px', border: '2px solid black', padding: '6px', fontWeight: 'bold' }}
                      />
                      <Line type="stepAfter" dataKey="budget" stroke="#00E676" strokeWidth={3} dot={false} name="Budget" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-3 border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000]">
                <h3 className="font-comic text-xs uppercase text-black mb-2">Risk Heatmap Grid</h3>
                <div className="relative pl-3">
                  <div className="grid grid-cols-5 gap-1">
                    {[5, 4, 3, 2, 1].map(y => (
                      [1, 2, 3, 4, 5].map(x => {
                        const score = x * y;
                        let colorClass = 'bg-[#FF3131]';
                        if (score <= 4) colorClass = 'bg-[#00E676]';
                        else if (score <= 9) colorClass = 'bg-[#FFDE59]';
                        else if (score <= 15) colorClass = 'bg-[#FF66C4]';

                        const mappedX = Math.min(5, Math.max(1, Math.round(Math.sqrt(currentRisk / 100) * 5)));
                        const mappedY = Math.min(5, Math.max(1, Math.round((currentRisk / 100) * 5)));
                        
                        const isActive = x === mappedX && y === mappedY;
                        
                        return (
                          <div 
                            key={`${x}-${y}`} 
                            className={`aspect-square border border-black rounded-sm flex items-center justify-center ${colorClass} ${isActive ? 'ring-2 ring-black scale-110 shadow-md z-10' : 'opacity-40'}`}
                          >
                            {isActive && <div className="w-2 h-2 bg-black rounded-full animate-ping" />}
                          </div>
                        );
                      })
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    );
  };

  const renderHowToPlayModal = () => (
    <AnimatePresence>
      {showHowToPlay && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-4xl bg-white rounded-2xl comic-border comic-shadow-lg overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-5 md:p-6 bg-[#FFDE59] border-b-4 border-black flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#FF3131] border-2 border-black rounded-lg flex items-center justify-center text-white shrink-0 rotate-2 shadow-[2px_2px_0px_0px_#000]">
                  <Info className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-comic text-3xl text-black uppercase leading-tight">HERO HANDBOOK</h3>
                  <p className="text-xs font-bold text-black/80">COMMISSIONS & RULES OF ENGAGEMENT</p>
                </div>
              </div>
              <button 
                onClick={() => setShowHowToPlay(false)}
                className="w-10 h-10 bg-white border-2 border-black hover:bg-[#FF3131] hover:text-white rounded-full flex items-center justify-center text-black transition-colors shrink-0 shadow-[2px_2px_0px_0px_#000] font-bold"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 md:p-8 overflow-y-auto bg-[#FFFDF0] comic-dots-subtle space-y-6">
              {/* Panel 1 */}
              <div className="bg-white p-5 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
                <div className="inline-block bg-[#FF3131] text-white font-comic text-sm px-3 py-0.5 rounded border border-black uppercase mb-2">
                  PANEL 1: THE MISSION
                </div>
                <h4 className="font-comic text-2xl text-black mb-2">WELCOME TO CYBER BREACH SIMULATOR!</h4>
                <p className="font-body font-bold text-black leading-relaxed">
                  You are the Chief Risk Officer (CRO) of a major organization. Face realistic cyber threats, ransomware, cloud misconfigurations, and regulatory audits across 4 Zero Trust domains.
                </p>
              </div>

              {/* Panel 2 */}
              <div className="bg-white p-5 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
                <div className="inline-block bg-[#00ECE5] text-black font-comic text-sm px-3 py-0.5 rounded border border-black uppercase mb-2">
                  PANEL 2: CORE METRICS
                </div>
                <h4 className="font-comic text-2xl text-black mb-3">BALANCING THE THREE PILLARS</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-[#E6F7FF] p-4 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign className="w-5 h-5 text-emerald-700" />
                      <span className="font-comic text-lg text-black">BUDGET</span>
                    </div>
                    <p className="text-xs font-bold text-black/80 leading-relaxed">
                      Security controls cost cash! Don't go broke while protecting the enterprise.
                    </p>
                  </div>
                  <div className="bg-[#FFE6E6] p-4 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                    <div className="flex items-center gap-2 mb-1">
                      <Activity className="w-5 h-5 text-rose-700" />
                      <span className="font-comic text-lg text-black">RISK EXPOSURE</span>
                    </div>
                    <p className="text-xs font-bold text-black/80 leading-relaxed">
                      Keep this metric LOW! High risk triggers ransomware and catastrophic breaches.
                    </p>
                  </div>
                  <div className="bg-[#FFFBE6] p-4 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 className="w-5 h-5 text-blue-700" />
                      <span className="font-comic text-lg text-black">COMPLIANCE</span>
                    </div>
                    <p className="text-xs font-bold text-black/80 leading-relaxed">
                      Keep this HIGH! Adhere to SOC2, GDPR, and NIST guidelines to pass audits.
                    </p>
                  </div>
                </div>
              </div>

              {/* Panel 3 */}
              <div className="bg-white p-5 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
                <div className="inline-block bg-[#FFDE59] text-black font-comic text-sm px-3 py-0.5 rounded border border-black uppercase mb-2">
                  PANEL 3: DECISION & FEEDBACK
                </div>
                <h4 className="font-comic text-2xl text-black mb-2">ACTION & CONSEQUENCE</h4>
                <p className="font-body font-bold text-black leading-relaxed">
                  Evaluate scenario choices [A, B, C, D]. Receive immediate expert security tips and impact reports. Need a redo? Use the "Revert Move" button!
                </p>
              </div>
            </div>

            <div className="p-5 border-t-3 border-black bg-[#FFDE59] shrink-0">
              <button 
                onClick={() => setShowHowToPlay(false)}
                className="comic-btn w-full bg-white text-black font-comic text-2xl py-3 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000]"
              >
                UNDERSTOOD! LET'S DEFEND!
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const handleEventAccept = () => {
    if (!activeEvent) return;
    
    setBudget(prev => prev + activeEvent.consequences.budget);
    setRiskLevel(prev => Math.max(0, Math.min(100, prev + activeEvent.consequences.riskLevel)));
    setComplianceScore(prev => Math.max(0, Math.min(100, prev + activeEvent.consequences.complianceScore)));

    setRiskLog(prev => [
      {
        id: Math.random().toString(36).substr(2, 9),
        scenarioTitle: `Event: ${activeEvent.title}`,
        domainName: 'Random Event',
        consequences: activeEvent.consequences,
        choiceId: 'event-accept'
      },
      ...prev
    ]);

    advanceScenarioState();
  };

  const buyUpgrade = (upgrade: Upgrade) => {
    if (budget >= upgrade.cost && !purchasedUpgrades.includes(upgrade.id)) {
      setBudget(prev => prev - upgrade.cost);
      setPurchasedUpgrades(prev => [...prev, upgrade.id]);
    }
  };

  const continueToNextYear = () => {
    setCurrentYear(prev => prev + 1);
    setCurrentDomainIndex(0);
    setCurrentScenarioIndex(0);
    setActiveDomainScenarios(gameData.domains[0].scenarios);
    setGameState('playing');
  };

  const renderEventScreen = () => {
    if (!activeEvent) return null;
    const isGood = activeEvent.type === 'positive';
    
    return (
      <div className="flex-1 flex items-center justify-center p-6 max-w-4xl mx-auto w-full comic-dots">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-8 md:p-10 rounded-2xl comic-border comic-shadow-lg text-center w-full relative overflow-hidden"
        >
          <div className={`w-20 h-20 mx-auto rounded-2xl border-3 border-black flex items-center justify-center text-white shadow-[4px_4px_0px_0px_#000] mb-6 rotate-2 ${isGood ? 'bg-[#00E676]' : 'bg-[#FF3131]'}`}>
            <AlertTriangle className="w-10 h-10" />
          </div>
          <span className="comic-caption-title mb-2">★ UNEXPECTED PLOT TWIST ★</span>
          <h3 className="font-comic text-4xl text-black mb-4 uppercase">{activeEvent.title}</h3>
          <p className="font-body font-bold text-base text-black mb-8 leading-relaxed max-w-xl mx-auto">
            {activeEvent.description}
          </p>
          
          <div className="flex justify-center gap-4 mb-8">
            {activeEvent.consequences.budget !== 0 && (
              <div className="px-4 py-2 bg-[#E6F7FF] rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                <span className="font-comic text-xs text-black block">Budget Impact</span>
                <span className={`font-mono font-black ${activeEvent.consequences.budget > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {activeEvent.consequences.budget > 0 ? '+' : ''}{formatCurrency(activeEvent.consequences.budget)}
                </span>
              </div>
            )}
            {activeEvent.consequences.riskLevel !== 0 && (
              <div className="px-4 py-2 bg-[#FFE6E6] rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                <span className="font-comic text-xs text-black block">Risk Shift</span>
                <span className={`font-comic text-lg ${activeEvent.consequences.riskLevel < 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {activeEvent.consequences.riskLevel > 0 ? '+' : ''}{activeEvent.consequences.riskLevel}%
                </span>
              </div>
            )}
          </div>

          <button 
            onClick={handleEventAccept}
            className="comic-btn bg-[#FFDE59] text-black font-comic text-2xl px-10 py-4 rounded-xl border-3 border-black shadow-[5px_5px_0px_0px_#000]"
          >
            ACKNOWLEDGE & ADVANCE!
          </button>
        </motion.div>
      </div>
    );
  };

  const renderUpgradeScreen = () => {
    return (
      <div className="flex-1 flex flex-col p-6 md:p-8 max-w-5xl mx-auto w-full h-full overflow-hidden comic-dots">
        <div className="flex items-center justify-between mb-6 shrink-0 bg-white p-4 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
          <div>
            <span className="bg-black text-[#FFDE59] font-comic px-2 py-0.5 rounded text-xs uppercase tracking-wider">ANNUAL ARSENAL RECHARGE</span>
            <h2 className="font-comic text-3xl text-black uppercase tracking-wide">YEAR {currentYear} COMPLETED!</h2>
          </div>
          <button 
            onClick={continueToNextYear}
            className="comic-btn bg-[#FFDE59] text-black font-comic text-xl px-6 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] flex items-center gap-2"
          >
            START YEAR {currentYear + 1}
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-8">
          {gameData.upgrades?.map(upgrade => {
            const isPurchased = purchasedUpgrades.includes(upgrade.id);
            const canAfford = budget >= upgrade.cost;
            
            return (
              <div 
                key={upgrade.id}
                className={`p-5 rounded-xl border-3 border-black flex flex-col transition-all shadow-[5px_5px_0px_0px_#000] ${
                  isPurchased 
                    ? 'bg-[#00E676] opacity-80' 
                    : canAfford 
                      ? 'bg-white hover:bg-[#FFFBE6]' 
                      : 'bg-slate-100 opacity-60'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="w-12 h-12 rounded-lg border-2 border-black bg-[#FFDE59] flex items-center justify-center text-black font-bold shadow-[2px_2px_0px_0px_#000]">
                    {upgrade.icon === 'ShieldCheck' ? <ShieldCheck className="w-7 h-7" /> : upgrade.icon === 'Briefcase' ? <Briefcase className="w-7 h-7" /> : <ShieldAlert className="w-7 h-7" />}
                  </div>
                  {isPurchased && (
                    <span className="bg-black text-white font-comic text-xs px-2 py-0.5 rounded uppercase">EQUIPPED</span>
                  )}
                </div>
                
                <h3 className="font-comic text-2xl text-black mb-1 leading-tight">{upgrade.name}</h3>
                <p className="font-body font-bold text-xs text-black/80 mb-4 flex-1 leading-relaxed">{upgrade.description}</p>
                
                <button
                  onClick={() => buyUpgrade(upgrade)}
                  disabled={isPurchased || !canAfford}
                  className={`w-full py-3 rounded-xl font-comic text-xl border-2 border-black transition-all ${
                    isPurchased
                      ? 'bg-black text-white cursor-not-allowed'
                      : canAfford
                        ? 'bg-[#FFDE59] text-black shadow-[3px_3px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {isPurchased ? 'ACQUIRED' : formatCurrency(upgrade.cost)}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  if (gameState === 'intro') {
    return (
      <div className="h-screen w-full flex flex-col bg-[#FFFDF0] font-sans overflow-hidden">
        {renderHeader()}
        <ComicPageTurn pageKey="intro" soundText="COVER ISSUE!">
          {renderIntro()}
        </ComicPageTurn>
        {renderHowToPlayModal()}
      </div>
    );
  }

  if (gameState === 'end') {
    return (
      <div className="h-screen w-full flex flex-col bg-[#FFFDF0] font-sans overflow-hidden">
        {renderHeader()}
        <ComicPageTurn pageKey="end" soundText="THE END!">
          {renderEnd()}
        </ComicPageTurn>
      </div>
    );
  }

  if (gameState === 'event') {
    return (
      <div className="h-screen w-full flex flex-col bg-[#FFFDF0] font-sans overflow-hidden">
        {renderHeader()}
        <ComicPageTurn pageKey="event" soundText="PLOT TWIST!">
          {renderEventScreen()}
        </ComicPageTurn>
      </div>
    );
  }

  if (gameState === 'upgrade') {
    return (
      <div className="h-screen w-full flex flex-col bg-[#FFFDF0] font-sans overflow-hidden">
        {renderHeader()}
        <ComicPageTurn pageKey={`upgrade-${currentYear}`} soundText="ARSENAL!">
          {renderUpgradeScreen()}
        </ComicPageTurn>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col bg-[#FFFDF0] text-black font-sans overflow-hidden">
      {renderHeader()}
      
      <main className="flex-1 flex overflow-hidden relative">
        {renderSidebar()}
        
        <section className="flex-1 comic-dots-subtle p-4 md:p-8 flex flex-col overflow-y-auto relative">
          <ComicPageTurn 
            pageKey={`playing-${currentDomainIndex}-${currentScenarioIndex}-${currentScenario?.id}`} 
            soundText={currentScenarioIndex === 0 ? "NEW CHAPTER!" : "FLIP!"}
          >
            <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
              <div className="mb-6 md:mb-8">
                <div className="inline-block bg-[#FFDE59] border-2 border-black font-comic text-sm text-black px-3 py-1 rounded shadow-[2px_2px_0px_0px_#000] -rotate-1 uppercase mb-3">
                  {gameMode === 'daily' || gameMode === 'shuffle' ? (
                    <>★ {gameMode === 'shuffle' ? 'Shuffle' : 'Daily'} &bull; Scenario {currentScenarioIndex + 1} ★</>
                  ) : (
                    <>★ Domain {currentDomainIndex + 1} &bull; Scenario {currentDomainIndex + 1}.{currentScenarioIndex + 1} ★</>
                  )}
                </div>

                {currentScenario?.tags && currentScenario.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {currentScenario.tags.map((tag, idx) => (
                      <span key={idx} className="px-2.5 py-0.5 rounded border-2 border-black font-comic text-xs bg-[#FF66C4] text-black shadow-[2px_2px_0px_0px_#000]">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <h2 className="font-comic text-3xl md:text-5xl text-black tracking-wide leading-tight mb-4 uppercase">
                  {currentScenario?.title}
                </h2>
                
                {timeLeft !== null && (
                  <div className="mb-6 bg-[#FF3131] text-white border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000] flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="font-comic text-lg uppercase tracking-wider flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-white" />
                        ★ TIME CRITICAL CRISIS ★
                      </span>
                      <span className="font-mono text-xl font-black bg-black text-[#FFDE59] px-2 py-0.5 rounded border border-white">{timeLeft}s</span>
                    </div>
                    <div className="w-full h-3 bg-black border border-white rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: '100%' }}
                        animate={{ width: `${(timeLeft / 30) * 100}%` }}
                        transition={{ ease: "linear", duration: 1 }}
                        className="h-full bg-[#FFDE59]"
                      />
                    </div>
                  </div>
                )}

                <div className="speech-bubble p-6 md:p-8 bg-white border-3 border-black shadow-[6px_6px_0px_0px_#000] rounded-2xl relative">
                  <span className="comic-caption-title mb-3">SITUATION BRIEFING</span>
                  <p className="font-body font-bold text-black text-base md:text-lg leading-relaxed mt-2">
                    {currentScenario?.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 content-start mb-10 md:mb-0">
                {currentScenario?.choices.map((choice, idx) => (
                  <motion.button 
                    key={choice.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.3 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChoice(choice)}
                    className="comic-btn bg-white border-3 border-black shadow-[5px_5px_0px_0px_#000] p-5 rounded-xl hover:bg-[#FFFBE6] text-left hover:-rotate-1 flex gap-4 items-center group transition-all"
                  >
                    <div className="w-10 h-10 bg-[#FFDE59] border-2 border-black font-comic text-2xl text-black flex items-center justify-center rounded-lg shadow-[2px_2px_0px_0px_#000] shrink-0 group-hover:bg-[#FF3131] group-hover:text-white transition-colors">
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <p className="font-body font-bold text-black text-sm md:text-base leading-snug">
                      {choice.text}
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>
          </ComicPageTurn>
        </section>
        
        {renderRightSidebar()}

        {/* Feedback Modal Overlay */}
        <AnimatePresence>
          {gameState === 'feedback' && selectedChoice && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm comic-perspective"
            >
              <motion.div 
                initial={{ opacity: 0, rotateY: 70, scale: 0.9, transformOrigin: "left center" }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: -70, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                className="w-full max-w-2xl bg-white rounded-2xl comic-border comic-shadow-lg overflow-hidden relative shadow-2xl"
              >
                {/* Modal Header */}
                <div className={`p-5 border-b-4 border-black flex items-center gap-4 ${selectedChoice.consequences.complianceScore > 0 ? 'bg-[#00E676] text-black' : 'bg-[#FF3131] text-white'}`}>
                  {selectedChoice.consequences.complianceScore > 0 ? (
                    <ShieldCheck className="w-10 h-10 text-black shrink-0" />
                  ) : (
                    <AlertTriangle className="w-10 h-10 text-white shrink-0" />
                  )}
                  <div>
                    <h3 className="font-comic text-3xl uppercase tracking-wide leading-none">
                      {selectedChoice.consequences.complianceScore > 0 ? '★ POW! EXCELLENT MOVE! ★' : '💥 BREACH DETECTED!'}
                    </h3>
                    <p className="font-comic text-xs uppercase tracking-widest mt-1 opacity-90">OUTCOME & CONSEQUENCE REPORT</p>
                  </div>
                </div>
                
                {/* Modal Body */}
                <div className="p-6 md:p-8 bg-[#FFFDF0]">
                  <div className="mb-6 p-4 bg-[#FFFBE6] rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000]">
                    <span className="comic-caption-title mb-1">YOUR ACTION</span>
                    <p className="font-body font-bold text-black text-sm mt-1">{selectedChoice.text}</p>
                  </div>
                  
                  <p className="font-body font-bold text-black leading-relaxed mb-6 text-base">
                    {selectedChoice.feedback}
                  </p>
                  
                  {!expertMode && currentScenario?.expertTip && (
                    <div className="mb-6 p-4 bg-[#00ECE5] rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] flex gap-3 items-start">
                      <div className="bg-black text-[#FFDE59] p-2 rounded-lg shrink-0 border border-black">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-comic text-sm text-black uppercase tracking-wider block">HERO SECURITY TIP</span>
                        <p className="font-body font-bold text-sm text-black leading-relaxed mt-0.5">
                          {currentScenario.expertTip}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {/* Impact Cards */}
                  <div className="grid grid-cols-4 gap-2 md:gap-3 mb-6">
                    <div className="p-3 bg-white rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] text-center">
                      <span className="font-comic text-[10px] text-black uppercase block">Budget</span>
                      <span className={`font-mono font-black text-xs md:text-sm ${selectedChoice.consequences.budget < 0 ? 'text-rose-700' : selectedChoice.consequences.budget > 0 ? 'text-emerald-700' : 'text-black'}`}>
                        {selectedChoice.consequences.budget > 0 ? '+' : ''}{formatCurrency(selectedChoice.consequences.budget)}
                      </span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] text-center">
                      <span className="font-comic text-[10px] text-black uppercase block">Risk</span>
                      <span className={`font-comic text-sm md:text-base ${selectedChoice.consequences.riskLevel < 0 ? 'text-emerald-700' : selectedChoice.consequences.riskLevel > 0 ? 'text-rose-700' : 'text-black'}`}>
                        {selectedChoice.consequences.riskLevel > 0 ? '+' : ''}{selectedChoice.consequences.riskLevel}%
                      </span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] text-center">
                      <span className="font-comic text-[10px] text-black uppercase block">Compliance</span>
                      <span className={`font-comic text-sm md:text-base ${selectedChoice.consequences.complianceScore > 0 ? 'text-emerald-700' : selectedChoice.consequences.complianceScore < 0 ? 'text-rose-700' : 'text-black'}`}>
                        {selectedChoice.consequences.complianceScore > 0 ? '+' : ''}{selectedChoice.consequences.complianceScore}
                      </span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] text-center">
                      <span className="font-comic text-[10px] text-black uppercase block">Trust</span>
                      <span className="font-comic text-sm md:text-base text-black">
                        {-(selectedChoice.consequences.riskLevel > 0 ? selectedChoice.consequences.riskLevel : 0) + (selectedChoice.consequences.complianceScore > 0 ? selectedChoice.consequences.complianceScore * 0.5 : selectedChoice.consequences.complianceScore) > 0 ? '+' : ''}{Math.round(-(selectedChoice.consequences.riskLevel > 0 ? selectedChoice.consequences.riskLevel : 0) + (selectedChoice.consequences.complianceScore > 0 ? selectedChoice.consequences.complianceScore * 0.5 : selectedChoice.consequences.complianceScore))}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row justify-end gap-3">
                    {canRevert && (
                      <button 
                        onClick={revertChoice}
                        className="comic-btn bg-[#FF66C4] text-black font-comic text-lg px-6 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] flex items-center justify-center gap-2"
                      >
                        <RefreshCw className="w-5 h-5" />
                        REVERT MOVE
                      </button>
                    )}
                    <button 
                      onClick={nextScenario}
                      className="comic-btn bg-[#FFDE59] text-black font-comic text-xl px-8 py-3 rounded-xl border-3 border-black shadow-[5px_5px_0px_0px_#000] flex items-center justify-center gap-2"
                    >
                      ACKNOWLEDGE & ADVANCE
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="h-12 bg-black border-t-4 border-black flex items-center justify-between px-4 md:px-8 text-[#FFDE59] font-comic text-xs uppercase tracking-wider shrink-0 z-10 relative">
        <div className="flex gap-4 md:gap-6">
          <span className="hover:text-white cursor-pointer transition-colors" onClick={startGame}>RESTART CAMPAIGN</span>
        </div>
        
        <div className="hidden lg:flex flex-1 mx-8 overflow-hidden relative h-full items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentNewsIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute w-full text-center text-[#00ECE5] font-comic text-sm tracking-wide whitespace-nowrap overflow-hidden text-ellipsis"
            >
              ★ CYBER BUGLE TICKER: {newsItems[currentNewsIndex]}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden md:inline">HERO: CRO_OPERATIVE</span>
          <span className="text-[#FFDE59]">v2.0 COMIC EDITION</span>
        </div>
      </footer>
    </div>
  );
}
