import { GameState, Condition, Consequence } from "./types";

export type Difficulty = "Easy" | "Normal" | "Hard";

export const getInitialState = (
  difficulty: Difficulty,
  volatility = { budgetDecayMultiplier: 1, complianceReqMultiplier: 1 },
  isChallengeMode = false
): GameState => {
  const startTime = Date.now();
  switch (difficulty) {
    case "Easy":
      return {
        month: 1,
        budget: 800000,
        complianceScore: 20,
        boardApproval: 80,
        staffMorale: 80,
        flags: {},
        currentEventId: "start",
        isGameOver: false,
        startTime,
        volatility,
        isChallengeMode
      };
    case "Hard":
      return {
        month: 1,
        budget: 300000,
        complianceScore: 0,
        boardApproval: 40,
        staffMorale: 50,
        flags: {},
        currentEventId: "start",
        isGameOver: false,
        startTime,
        volatility,
        isChallengeMode
      };
    case "Normal":
    default:
      return {
        month: 1,
        budget: 500000,
        complianceScore: 10,
        boardApproval: 60,
        staffMorale: 70,
        flags: {},
        currentEventId: "start",
        isGameOver: false,
        startTime,
        volatility,
        isChallengeMode
      };
  }
};

export const INITIAL_STATE: GameState = {
  ...getInitialState("Normal"),
  startTime: undefined,
};

export const MAX_MONTHS = 24; // DORA enforcement date reached

export function evaluateCondition(
  state: GameState,
  condition: Condition,
): boolean {
  switch (condition.type) {
    case "minBudget":
      return state.budget >= condition.value;
    case "maxBudget":
      return state.budget <= condition.value;
    case "minCompliance":
      return (
        state.complianceScore >=
        condition.value * (state.volatility?.complianceReqMultiplier ?? 1)
      );
    case "maxCompliance":
      return (
        state.complianceScore <=
        condition.value * (state.volatility?.complianceReqMultiplier ?? 1)
      );
    case "minBoard":
      return state.boardApproval >= condition.value;
    case "minMorale":
      return state.staffMorale >= condition.value;
    case "hasFlag":
      return state.flags[condition.flag] === condition.value;
    case "notFlag":
      return (
        state.flags[condition.flag] === undefined ||
        state.flags[condition.flag] === false
      );
    default:
      return true;
  }
}

export function evaluateConditions(
  state: GameState,
  conditions?: Condition[],
): boolean {
  if (!conditions || conditions.length === 0) return true;
  return conditions.every((c) => evaluateCondition(state, c));
}

export function applyConsequence(
  state: GameState,
  consequence: Consequence,
  nextEventId: string,
  isEnding?: boolean,
): GameState {
  const monthsPassed = consequence.monthsPassed ?? 1;
  const newMonth = state.month + monthsPassed;

  let budgetChange = consequence.budgetChange || 0;
  if (budgetChange < 0) {
    budgetChange *= state.volatility?.budgetDecayMultiplier ?? 1;
  }

  const newState: GameState = {
    ...state,
    month: newMonth,
    budget: Math.max(0, state.budget + budgetChange),
    complianceScore: Math.max(
      0,
      Math.min(
        100,
        state.complianceScore + (consequence.complianceChange || 0),
      ),
    ),
    boardApproval: Math.max(
      0,
      Math.min(100, state.boardApproval + (consequence.boardChange || 0)),
    ),
    staffMorale: Math.max(
      0,
      Math.min(100, state.staffMorale + (consequence.moraleChange || 0)),
    ),
    flags: consequence.setFlags
      ? { ...state.flags, ...consequence.setFlags }
      : state.flags,
    currentEventId: nextEventId,
    isGameOver: isEnding || newMonth > MAX_MONTHS,
  };

  // Check generic game over conditions (e.g., fired by board or bankrupted)
  if (newState.boardApproval <= 0) {
    newState.isGameOver = true;
    newState.currentEventId = "ending_fired";
  } else if (newState.month > MAX_MONTHS && !isEnding) {
    newState.isGameOver = true;
    // Determine the final DORA audit ending based on compliance score
    if (newState.complianceScore >= 90) {
      newState.currentEventId = "ending_success";
    } else if (newState.complianceScore >= 60) {
      newState.currentEventId = "ending_partial_success";
    } else {
      newState.currentEventId = "ending_failure";
    }
  }

  if (newState.isGameOver && !newState.endTime) {
    newState.endTime = Date.now();
  }

  return newState;
}
