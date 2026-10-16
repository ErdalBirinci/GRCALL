import { useEffect, useRef } from "react";
import { GameState } from "../types";

const SAVE_KEY = "iso27001_sim_save";

export function useGameStateSave(gameState: GameState, onSave?: () => void) {
  const stateRef = useRef(gameState);

  useEffect(() => {
    stateRef.current = gameState;
    // Save state on changes
    if (
      gameState.currentPhase !== "Setup" &&
      gameState.currentPhase !== "Audit Complete"
    ) {
      localStorage.setItem(SAVE_KEY, JSON.stringify(gameState));
      onSave?.();
    }
  }, [gameState, onSave]);

  useEffect(() => {
    // Also save every 10 seconds just in case
    const interval = setInterval(() => {
      const currentState = stateRef.current;
      if (
        currentState.currentPhase !== "Setup" &&
        currentState.currentPhase !== "Audit Complete"
      ) {
        localStorage.setItem(SAVE_KEY, JSON.stringify(currentState));
        onSave?.();
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [onSave]);
}

export function loadSavedState(): GameState | null {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      return JSON.parse(saved) as GameState;
    }
  } catch (e) {
    console.error("Failed to parse save", e);
  }
  return null;
}

export function clearSavedState() {
  localStorage.removeItem(SAVE_KEY);
}
