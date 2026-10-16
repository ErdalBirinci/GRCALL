import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useRef,
} from "react";
import { GameState, AuditPhase, Evidence, Note, Score } from "./types";

interface GameContextType {
  gameState: GameState;
  setPlayerInfo: (name: string, company: string) => void;
  advancePhase: () => void;
  addEvidence: (evidence: Omit<Evidence, "id" | "phaseCollected">) => void;
  addNote: (content: string) => void;
  addRecordedFinding: (
    finding: Omit<import("./types").RecordedFinding, "id">,
  ) => void;
  recordFinding: (
    type: "conformity" | "minorNC" | "majorNC",
    pointsChange?: number,
  ) => void;
  addTimeMinutes: (minutes: number) => void;
  updateScorePoints: (points: number) => void;
  loadGame: (state: import("./types").GameState) => void;
  updatePatience: (amount: number) => void;
  updatePersonalNotes: (notes: string) => void;
  endGame: () => void;
}

const initialGameState: GameState = {
  currentPhase: "Setup",
  elapsedTimeMinutes: 0,
  maxTimeMinutes: 1800, // 30 hours
  auditeePatience: 100,
  score: {
    conformities: 0,
    minorNCs: 0,
    majorNCs: 0,
    points: 0,
  },
  collectedEvidence: [],
  notes: [],
  recordedFindings: [],
  playerName: "Lead Auditor",
  companyName: "Target Entity",
  personalNotes: "",
  stressHistory: [{ time: 0, stress: 0 }],
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  // Time tracking effect (1 real second = 1 virtual minute)
  useEffect(() => {
    if (
      gameState.currentPhase === "Setup" ||
      gameState.currentPhase === "Audit Complete"
    )
      return;

    const timer = setInterval(() => {
      setGameState((prev) => ({
        ...prev,
        elapsedTimeMinutes: prev.elapsedTimeMinutes + 1,
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState.currentPhase]);

  const setPlayerInfo = (name: string, company: string) => {
    setGameState((prev) => ({
      ...prev,
      playerName: name,
      companyName: company,
      currentPhase: "Stage 1 Document Review",
    }));
  };

  const advancePhase = () => {
    setGameState((prev) => {
      const phases: AuditPhase[] = [
        "Setup",
        "Stage 1 Document Review",
        "Stage 2 Interviews",
        "Audit Complete",
      ];
      const currentIndex = phases.indexOf(prev.currentPhase);
      if (currentIndex < phases.length - 1) {
        return { ...prev, currentPhase: phases[currentIndex + 1] };
      }
      return prev;
    });
  };

  const addEvidence = (evidence: Omit<Evidence, "id" | "phaseCollected">) => {
    setGameState((prev) => ({
      ...prev,
      collectedEvidence: [
        ...prev.collectedEvidence,
        {
          ...evidence,
          id: Math.random().toString(36).substr(2, 9),
          phaseCollected: prev.currentPhase,
        },
      ],
    }));
  };

  const addNote = (content: string) => {
    setGameState((prev) => ({
      ...prev,
      notes: [
        ...prev.notes,
        {
          id: Math.random().toString(36).substr(2, 9),
          timestampMinutes: prev.elapsedTimeMinutes,
          content,
        },
      ],
    }));
  };

  const updatePersonalNotes = (notes: string) => {
    setGameState((prev) => ({
      ...prev,
      personalNotes: notes,
    }));
  };

  const addRecordedFinding = (
    finding: Omit<import("./types").RecordedFinding, "id">,
  ) => {
    setGameState((prev) => ({
      ...prev,
      recordedFindings: [
        ...prev.recordedFindings,
        {
          ...finding,
          id: Math.random().toString(36).substr(2, 9),
        },
      ],
    }));
  };

  const recordFinding = (
    type: "conformity" | "minorNC" | "majorNC",
    pointsChange = 0,
  ) => {
    setGameState((prev) => {
      const newScore = { ...prev.score };
      if (type === "conformity") newScore.conformities += 1;
      if (type === "minorNC") newScore.minorNCs += 1;
      if (type === "majorNC") newScore.majorNCs += 1;
      newScore.points += pointsChange;
      return { ...prev, score: newScore };
    });
  };

  const updateScorePoints = (points: number) => {
    setGameState((prev) => ({
      ...prev,
      score: { ...prev.score, points: prev.score.points + points },
    }));
  };

  const addTimeMinutes = (minutes: number) => {
    setGameState((prev) => ({
      ...prev,
      elapsedTimeMinutes: prev.elapsedTimeMinutes + minutes,
    }));
  };

  const loadGame = (state: import("./types").GameState) => {
    setGameState(state);
  };

  const updatePatience = (amount: number) => {
    setGameState((prev) => {
      const newPatience = Math.max(0, Math.min(100, prev.auditeePatience + amount));
      const stress = 100 - newPatience;
      return {
        ...prev,
        auditeePatience: newPatience,
        stressHistory: [
          ...prev.stressHistory,
          { time: prev.elapsedTimeMinutes, stress },
        ],
      };
    });
  };

  const endGame = () => {
    setGameState((prev) => ({ ...prev, currentPhase: "Audit Complete" }));
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        setPlayerInfo,
        advancePhase,
        addEvidence,
        addNote,
        addRecordedFinding,
        recordFinding,
        addTimeMinutes,
        updateScorePoints,
        loadGame,
        updatePatience,
        updatePersonalNotes,
        endGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGameContext() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error("useGameContext must be used within a GameProvider");
  }
  return context;
}
