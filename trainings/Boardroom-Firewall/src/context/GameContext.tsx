import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { Metrics, Scenario, Choice, GameOverReason } from '../types';
import { COMPANY_CONTRACTS, CompanyContract } from '../types/company';
import { scenarios } from '../data/scenarios';
import { loadStats, saveStats, checkAndUnlockBadges, PlayerStats, getInitialStats } from '../utils/storage';
import { RANDOM_EVENTS, RandomEvent } from '../data/events';
import { Mission, getRandomMissions } from '../data/missions';
import { CismDomain } from '../types';

interface GameState {
  metrics: Metrics;
  runScenarios: Scenario[];
  currentScenarioIndex: number;
  isGameOver: boolean;
  gameOverReason: GameOverReason;
  history: { scenario: Scenario; choice: Choice }[];
  feedback: { choice: Choice; scenario: Scenario; xpGained: number } | null;
  activeEvent: RandomEvent | null;
  stats: PlayerStats;
  showProfile: boolean;
  showRunLog: boolean;
  showKnowledgeBase: boolean;
  showFlashcards: boolean;
  showHowToPlay: boolean;
  newUnlockedBadges: string[];
  eliminatedChoices: string[];
  lifelinesRemaining: number;
  earnedXP: number;
  currentCompany: CompanyContract | null;
  gameMode: 'standard' | 'endless';
  missions: Mission[];
  currentStreak: number;
}

type Action =
  | { type: 'MAKE_CHOICE'; payload: { choice: Choice; timeSpentSeconds?: number } }
  | { type: 'NEXT_SCENARIO' }
  | { type: 'DISMISS_EVENT' }
  | { type: 'RESTART' }
  | { type: 'TOGGLE_PROFILE' }
  | { type: 'TOGGLE_RUN_LOG' }
  | { type: 'TOGGLE_KNOWLEDGE_BASE' }
  | { type: 'TOGGLE_FLASHCARDS' }
  | { type: 'TOGGLE_HOW_TO_PLAY' }
  | { type: 'LOAD_STATS'; payload: PlayerStats }
  | { type: 'USE_LIFELINE' }
  | { type: 'CLEAR_BADGE_NOTIFICATION' }
  | { type: 'UNLOCK_SKILL'; payload: string }
  | { type: 'SELECT_COMPANY'; payload: { company: CompanyContract; mode: 'standard' | 'endless' } }
  | { type: 'EXECUTE_QUICK_ACTION'; payload: { cost: number; postureChange: number; buyInChange: number; riskChange: number } };

const initialMetrics: Metrics = {
  securityPosture: 40,
  riskLevel: 40,
  budget: 250000,
  executiveBuyIn: 50,
};

// Helper to get random scenarios
function getRandomScenarios(count: number): Scenario[] {
  const shuffled = [...scenarios].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

const getInitialState = (): GameState => ({
  metrics: initialMetrics,
  runScenarios: getRandomScenarios(10), // 10 scenarios per run
  currentScenarioIndex: 0,
  isGameOver: false,
  gameOverReason: GameOverReason.None,
  history: [],
  feedback: null,
  activeEvent: null,
  stats: getInitialStats(),
  showProfile: false,
  showRunLog: false,
  showKnowledgeBase: false,
  showFlashcards: false,
  showHowToPlay: false,
  newUnlockedBadges: [],
  eliminatedChoices: [],
  lifelinesRemaining: 1, // 1 lifeline per run
  earnedXP: 0,
  currentCompany: null,
  gameMode: 'standard',
  missions: [],
  currentStreak: 0,
});

function applySkillBonuses(state: GameState, stats: PlayerStats): GameState {
  const metrics = { ...state.metrics };
  let lifelines = 1;

  if (stats.unlockedSkills.includes('gov_basics')) metrics.executiveBuyIn += 5;
  if (stats.unlockedSkills.includes('gov_mastery')) metrics.executiveBuyIn += 15;
  
  if (stats.unlockedSkills.includes('prog_basics')) metrics.budget += 10000;
  if (stats.unlockedSkills.includes('prog_mastery')) metrics.budget += 30000;
  
  if (stats.unlockedSkills.includes('risk_basics')) metrics.riskLevel = Math.max(0, metrics.riskLevel - 5);
  if (stats.unlockedSkills.includes('risk_mastery')) metrics.riskLevel = Math.max(0, metrics.riskLevel - 15);
  
  if (stats.unlockedSkills.includes('inc_basics')) metrics.securityPosture += 5;
  if (stats.unlockedSkills.includes('inc_mastery')) lifelines += 1;

  return {
    ...state,
    metrics,
    lifelinesRemaining: lifelines
  };
}

function checkGameOver(metrics: Metrics, index: number, total: number, mode: 'standard' | 'endless'): GameOverReason {
  if (metrics.riskLevel >= 100) return GameOverReason.RiskCritical;
  if (metrics.executiveBuyIn <= 0) return GameOverReason.Fired;
  if (metrics.budget <= 0) return GameOverReason.Bankrupt;
  if (mode === 'standard' && index >= total) return GameOverReason.Win;
  return GameOverReason.None;
}

function evaluateMissions(missions: Mission[], metrics: Metrics, context: { isCorrect?: boolean, domain?: CismDomain, dayAdvanced?: boolean, streakMultiplier?: number }): { updatedMissions: Mission[], xpGained: number } {
  let xpGained = 0;
  const updatedMissions = missions.map(m => {
    if (m.completed) return m;

    let newCurrent = m.current;

    if (m.type === 'solve_domain' && context.isCorrect && m.domain === context.domain) {
      newCurrent += 1;
    }

    if (m.type === 'survive_days' && context.dayAdvanced) {
      newCurrent += 1;
    }

    if (m.type === 'reach_metric' && m.metric) {
      if (metrics[m.metric] >= m.target) {
        newCurrent = m.target;
      }
    }

    if (m.type === 'keep_metric_below' && m.metric && context.dayAdvanced) {
      if (metrics[m.metric] < m.target) {
        newCurrent = m.target; // achieved
      }
    }

    const isCompleted = (m.type === 'reach_metric' || m.type === 'keep_metric_below') ? newCurrent === m.target : newCurrent >= m.target;

    if (isCompleted) {
      xpGained += m.rewardXP * (context.streakMultiplier || 1);
    }

    return { ...m, current: newCurrent, completed: isCompleted };
  });

  return { updatedMissions, xpGained: Math.round(xpGained) };
}

function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'MAKE_CHOICE': {
      const { choice, timeSpentSeconds = 999 } = action.payload;
      const currentScenario = state.runScenarios[state.currentScenarioIndex];

      const newMetrics = {
        securityPosture: Math.max(0, Math.min(100, state.metrics.securityPosture + choice.impact.securityPosture)),
        riskLevel: Math.max(0, Math.min(100, state.metrics.riskLevel + choice.impact.riskLevel)),
        budget: Math.max(0, state.metrics.budget + choice.impact.budget),
        executiveBuyIn: Math.max(0, Math.min(100, state.metrics.executiveBuyIn + choice.impact.executiveBuyIn)),
      };

      const isCorrect = choice.rationale.startsWith('Correct') || choice.rationale.startsWith('Also a good approach');
      const newStreak = isCorrect ? state.currentStreak + 1 : 0;
      const streakMultiplier = newStreak > 1 ? 1 + (newStreak - 1) * 0.2 : 1;
      
      let speedBonus = 0;
      if (isCorrect) {
        if (timeSpentSeconds <= 10) speedBonus = 20;
        else if (timeSpentSeconds <= 20) speedBonus = 10;
        else if (timeSpentSeconds <= 30) speedBonus = 5;
      }
      
      const newStats = { ...state.stats };
      newStats.totalDaysSurvived += 1;
      
      const xpGained = isCorrect ? Math.round((50 + speedBonus) * streakMultiplier) : 0;
      newStats.totalXP += xpGained;

      const domainStat = newStats.domainStats[currentScenario.domain] || { correct: 0, total: 0 };
      newStats.domainStats = {
        ...newStats.domainStats,
        [currentScenario.domain]: {
          correct: domainStat.correct + (isCorrect ? 1 : 0),
          total: domainStat.total + 1
        }
      };

      const newlyUnlocked = checkAndUnlockBadges(newStats);
      const dailyStreakMultiplier = 1 + ((state.stats.dailyStreak || 1) - 1) * 0.1;
      
      const { updatedMissions, xpGained: missionXp } = evaluateMissions(state.missions, newMetrics, {
        isCorrect,
        domain: currentScenario.domain,
        dayAdvanced: false,
        streakMultiplier: dailyStreakMultiplier
      });
      newStats.totalXP += missionXp;

      saveStats(newStats);

      return {
        ...state,
        metrics: newMetrics,
        currentStreak: newStreak,
        history: [...state.history, { scenario: currentScenario, choice }],
        feedback: { choice, scenario: currentScenario, xpGained },
        stats: newStats,
        earnedXP: state.earnedXP + xpGained + missionXp,
        missions: updatedMissions,
        newUnlockedBadges: newlyUnlocked.length > 0 ? newlyUnlocked : state.newUnlockedBadges
      };
    }
    case 'NEXT_SCENARIO': {
      let nextIndex = state.currentScenarioIndex + 1;
      
      let nextRunScenarios = [...state.runScenarios];
      if (state.gameMode === 'endless' && nextIndex >= state.runScenarios.length) {
        nextRunScenarios = [...state.runScenarios, ...getRandomScenarios(5)];
      }

      const reason = checkGameOver(state.metrics, nextIndex, nextRunScenarios.length, state.gameMode);
      const isGameOver = reason !== GameOverReason.None;
      
      let newStats = state.stats;
      let newlyUnlocked: string[] = [];
      let finalXPBonus = 0;

      const dailyStreakMultiplier = 1 + ((state.stats.dailyStreak || 1) - 1) * 0.1;
      let { updatedMissions, xpGained: missionXp } = evaluateMissions(state.missions, state.metrics, {
        dayAdvanced: true,
        streakMultiplier: dailyStreakMultiplier
      });
      let currentEarnedXP = state.earnedXP + missionXp;

      if (isGameOver) {
        const finalScore = Math.round(
          (state.metrics.securityPosture + (100 - state.metrics.riskLevel) + state.metrics.executiveBuyIn) / 3
        );
        if (finalScore > newStats.highestScore) {
          newStats = { ...newStats, highestScore: finalScore };
        }
        
        // Bonus XP based on score and survival
        finalXPBonus = finalScore > 0 ? finalScore * 2 : 0;
        if (reason === GameOverReason.Win) finalXPBonus += 250;
        
        if (state.currentCompany) {
          finalXPBonus = Math.round(finalXPBonus * state.currentCompany.xpMultiplier);
        }
        
        newStats.totalXP += finalXPBonus + missionXp;

        const getDomainAccuracy = (domain: CismDomain) => {
          const ds = newStats.domainStats[domain];
          return ds && ds.total > 0 ? Math.round((ds.correct / ds.total) * 100) : 0;
        };

        newStats.historicalPerformance = [
          ...newStats.historicalPerformance,
          {
            runIndex: newStats.historicalPerformance.length + 1,
            gov: getDomainAccuracy(CismDomain.Governance),
            risk: getDomainAccuracy(CismDomain.RiskManagement),
            prog: getDomainAccuracy(CismDomain.ProgramManagement),
            inc: getDomainAccuracy(CismDomain.IncidentManagement),
          }
        ];

        newlyUnlocked = checkAndUnlockBadges(newStats);
        saveStats(newStats);
      } else {
        if (missionXp > 0) {
          newStats = { ...state.stats, totalXP: state.stats.totalXP + missionXp };
          saveStats(newStats);
        }
      }

      return {
        ...state,
        runScenarios: nextRunScenarios,
        currentScenarioIndex: nextIndex,
        isGameOver,
        gameOverReason: reason,
        feedback: null,
        activeEvent: Math.random() < 0.2 && !isGameOver ? RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)] : null,
        stats: newStats,
        earnedXP: currentEarnedXP + finalXPBonus,
        missions: updatedMissions,
        eliminatedChoices: [], // reset eliminated choices for the next scenario
        newUnlockedBadges: newlyUnlocked.length > 0 ? newlyUnlocked : state.newUnlockedBadges
      };
    }
    case 'DISMISS_EVENT': {
      if (!state.activeEvent) return state;
      const eventImpact = state.activeEvent.impact;
      const newMetrics = {
        securityPosture: Math.max(0, Math.min(100, state.metrics.securityPosture + eventImpact.securityPosture)),
        riskLevel: Math.max(0, Math.min(100, state.metrics.riskLevel + eventImpact.riskLevel)),
        budget: Math.max(0, state.metrics.budget + eventImpact.budget),
        executiveBuyIn: Math.max(0, Math.min(100, state.metrics.executiveBuyIn + eventImpact.executiveBuyIn)),
      };
      
      const reason = checkGameOver(newMetrics, state.currentScenarioIndex, state.runScenarios.length, state.gameMode);
      
      const dailyStreakMultiplier = 1 + ((state.stats.dailyStreak || 1) - 1) * 0.1;
      let { updatedMissions, xpGained: missionXp } = evaluateMissions(state.missions, newMetrics, {
        dayAdvanced: false,
        streakMultiplier: dailyStreakMultiplier
      });
      
      let newStats = state.stats;
      if (missionXp > 0) {
         newStats = { ...state.stats, totalXP: state.stats.totalXP + missionXp };
         saveStats(newStats);
      }

      return {
        ...state,
        activeEvent: null,
        metrics: newMetrics,
        isGameOver: reason !== GameOverReason.None,
        gameOverReason: reason,
        missions: updatedMissions,
        stats: newStats,
        earnedXP: state.earnedXP + missionXp
      };
    }
    case 'USE_LIFELINE': {
      if (state.lifelinesRemaining <= 0) return state;
      const currentScenario = state.runScenarios[state.currentScenarioIndex];
      // Find choices that are NOT correct and NOT already eliminated
      const wrongChoices = currentScenario.choices.filter(c => 
        !c.rationale.startsWith('Correct') && 
        !c.rationale.startsWith('Also a good approach') && 
        !state.eliminatedChoices.includes(c.id)
      );
      
      if (wrongChoices.length === 0) return state;
      
      // Randomly pick one to eliminate
      const toEliminate = wrongChoices[Math.floor(Math.random() * wrongChoices.length)];
      
      return {
        ...state,
        lifelinesRemaining: state.lifelinesRemaining - 1,
        eliminatedChoices: [...state.eliminatedChoices, toEliminate.id]
      };
    }
    case 'SELECT_COMPANY': {
      const { company, mode } = action.payload;
      const newState = {
        ...state,
        currentCompany: company,
        gameMode: mode,
        metrics: { ...company.startingMetrics },
        missions: getRandomMissions(3)
      };
      return applySkillBonuses(newState, state.stats);
    }
    case 'RESTART': {
      const newState = { 
        ...getInitialState(),
        stats: state.stats,
        showProfile: state.showProfile,
        showRunLog: state.showRunLog
      };
      return newState; // Will apply bonuses after company selection
    }
    case 'TOGGLE_PROFILE':
      return { ...state, showProfile: !state.showProfile, showRunLog: false, showKnowledgeBase: false, showFlashcards: false, showHowToPlay: false };
    case 'TOGGLE_RUN_LOG':
      return { ...state, showRunLog: !state.showRunLog, showKnowledgeBase: false, showFlashcards: false, showHowToPlay: false };
    case 'TOGGLE_KNOWLEDGE_BASE':
      return { ...state, showKnowledgeBase: !state.showKnowledgeBase, showRunLog: false, showFlashcards: false, showHowToPlay: false };
    case 'TOGGLE_FLASHCARDS':
      return { ...state, showFlashcards: !state.showFlashcards, showKnowledgeBase: false, showRunLog: false, showHowToPlay: false };
    case 'TOGGLE_HOW_TO_PLAY':
      return { ...state, showHowToPlay: !state.showHowToPlay, showKnowledgeBase: false, showRunLog: false, showFlashcards: false };
    case 'LOAD_STATS': {
      const newState = { ...state, stats: action.payload };
      saveStats(action.payload); // save the parsed stats which now includes updated login streak
      if (state.currentScenarioIndex === 0 && state.history.length === 0) {
        return applySkillBonuses(newState, action.payload);
      }
      return newState;
    }
    case 'UNLOCK_SKILL': {
      if (state.stats.unlockedSkills.includes(action.payload)) return state;
      const newStats = {
        ...state.stats,
        unlockedSkills: [...state.stats.unlockedSkills, action.payload]
      };
      saveStats(newStats);
      return { ...state, stats: newStats };
    }
    case 'CLEAR_BADGE_NOTIFICATION':
      return { ...state, newUnlockedBadges: [] };
    case 'EXECUTE_QUICK_ACTION': {
      if (state.metrics.budget < action.payload.cost) return state; // Safety check
      return {
        ...state,
        metrics: {
          ...state.metrics,
          budget: Math.max(0, state.metrics.budget - action.payload.cost),
          securityPosture: Math.min(100, Math.max(0, state.metrics.securityPosture + action.payload.postureChange)),
          executiveBuyIn: Math.min(100, Math.max(0, state.metrics.executiveBuyIn + action.payload.buyInChange)),
          riskLevel: Math.min(100, Math.max(0, state.metrics.riskLevel + action.payload.riskChange)),
        }
      };
    }
    default:
      return state;
  }
}

const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, getInitialState());

  useEffect(() => {
    dispatch({ type: 'LOAD_STATS', payload: loadStats() });
  }, []);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}

