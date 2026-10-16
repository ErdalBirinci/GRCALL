import React, { useState, useEffect } from "react";
import { GameState, Choice, HistoryEntry } from "./types";
import {
  INITIAL_STATE,
  applyConsequence,
  Difficulty,
  getInitialState,
} from "./engine";
import { events } from "./events";
import { sideQuests, getRandomSideQuestId } from "./sideQuests";
import {
  generateDailyOperationalEvent,
  generatedDailyEvents,
} from "./dailyOperations";
import { StatsBar } from "./components/StatsBar";
import { EventCard } from "./components/EventCard";
import { SchemaInspector } from "./components/SchemaInspector";
import { AchievementsModal } from "./components/AchievementsModal";
import { PolicyLibraryModal } from "./components/PolicyLibraryModal";
import { DecisionLogModal } from "./components/DecisionLogModal";
import { NewsTicker } from "./components/NewsTicker";
import { DailyStatusBrief } from "./components/DailyStatusBrief";
import { ToastList, Toast } from "./components/ToastList";
import { TutorialModal } from "./components/TutorialModal";
import { DifficultySelector } from "./components/DifficultySelector";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { GameOverOverlay } from "./components/GameOverOverlay";
import { FlowMapModal } from "./components/FlowMapModal";
import { SaveLoadModal } from "./components/SaveLoadModal";
import { EndingsGalleryModal } from "./components/EndingsGalleryModal";
import { RiskHeatmapModal } from "./components/RiskHeatmapModal";
import { AnimatePresence } from "motion/react";
import { validateEventTree } from "./validator";
import { checkAchievements } from "./achievements";
import { unlockEnding } from "./metaState";
import { audio } from "./audio";
import { Volume2, VolumeX, Database, Trophy } from "lucide-react";

const SAVE_KEY = "dora_lead_manager_save";
const ACHIEVEMENTS_KEY = "dora_achievements_save";
const POLICIES_KEY = "dora_policies_save";
const TUTORIAL_KEY = "dora_tutorial_completed";

// Helper function to safely load state from localStorage
const loadSavedState = (): {
  gameState: GameState;
  history: HistoryEntry[];
} | null => {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error("Failed to parse saved game data", e);
  }
  return null;
};

export default function App() {
  // Validate tree on mount
  useEffect(() => {
    validateEventTree();
  }, []);

  // Initialize state from localStorage or fallback to INITIAL_STATE
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = loadSavedState();
    return saved?.gameState ?? INITIAL_STATE;
  });

  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    const saved = loadSavedState();
    return saved?.history ?? [];
  });

  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>(
    () => {
      try {
        const saved = localStorage.getItem(ACHIEVEMENTS_KEY);
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    },
  );

  const [unlockedPolicies, setUnlockedPolicies] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(POLICIES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [showAchievements, setShowAchievements] = useState(false);
  const [showPolicyLibrary, setShowPolicyLibrary] = useState(false);
  const [showDecisionLog, setShowDecisionLog] = useState(false);
  const [showFlowMap, setShowFlowMap] = useState(false);
  const [showRiskHeatmap, setShowRiskHeatmap] = useState(false);
  const [showSaveLoad, setShowSaveLoad] = useState(false);
  const [showEndingsGallery, setShowEndingsGallery] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(audio.getMuted());
  const [showTutorial, setShowTutorial] = useState(() => {
    return localStorage.getItem(TUTORIAL_KEY) !== "true";
  });
  const [showStatusBriefAct, setShowStatusBriefAct] = useState<number | null>(
    null,
  );
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [hasStarted, setHasStarted] = useState(() => {
    const saved = loadSavedState();
    return saved !== null;
  });
  const [showWelcomeScreen, setShowWelcomeScreen] = useState(() => {
    const saved = loadSavedState();
    return saved === null;
  });
  const [showDifficultySelector, setShowDifficultySelector] = useState(false);

  // Check game over unlock
  useEffect(() => {
    if (gameState.isGameOver) {
      const event = events[gameState.currentEventId];
      if (event?.isEnding) {
        unlockEnding(event.id);
      }

      const isSuccess =
        gameState.currentEventId === "ending_success" ||
        gameState.currentEventId === "ending_partial_success";
      if (isSuccess) audio.playSuccess();
      else audio.playError();
    }
  }, [gameState.isGameOver, gameState.currentEventId]);

  const handleDifficultySelect = (
    difficulty: Difficulty,
    volatility: {
      budgetDecayMultiplier: number;
      complianceReqMultiplier: number;
    },
    isChallengeMode: boolean
  ) => {
    setGameState(getInitialState(difficulty, volatility, isChallengeMode));
    setHasStarted(true);
    audio.startBackgroundMusic();
    audio.playClick();
  };

  const handleCompleteTutorial = () => {
    setShowTutorial(false);
    localStorage.setItem(TUTORIAL_KEY, "true");
    audio.playClick();
  };

  // Save to localStorage whenever state or history changes
  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ gameState, history }));

      // Also check for new achievements
      const updatedAchievements = checkAchievements(
        gameState,
        unlockedAchievements,
      );
      if (updatedAchievements.length > unlockedAchievements.length) {
        setUnlockedAchievements(updatedAchievements);
        localStorage.setItem(
          ACHIEVEMENTS_KEY,
          JSON.stringify(updatedAchievements),
        );
      }
    } catch (e) {
      console.error("Failed to save game data", e);
    }
  }, [gameState, history, unlockedAchievements]);

  const currentEvent =
    events[gameState.currentEventId] ||
    sideQuests[gameState.currentEventId] ||
    generatedDailyEvents[gameState.currentEventId];

  if (!currentEvent) {
    return (
      <div className="h-screen bg-[#F5F7F6] flex flex-col items-center justify-center p-4">
        <div className="bg-white border border-gray-200 p-6 rounded shadow-sm text-gray-700 text-center">
          <h1 className="text-xl font-heading font-extrabold mb-2">
            Event Not Found
          </h1>
          <p className="text-sm">
            Event ID "{gameState.currentEventId}" is missing from the database.
          </p>
          <button
            className="mt-4 px-4 py-2 bg-teal-500 text-white font-bold rounded hover:bg-teal-600 transition-colors"
            onClick={() => {
              setGameState(INITIAL_STATE);
              setHistory([]);
              localStorage.removeItem(SAVE_KEY);
            }}
          >
            Restart Engine
          </button>
        </div>
      </div>
    );
  }

  const handleChoice = (choice: Choice) => {
    audio.playClick();
    setHistory([
      ...history,
      { eventId: currentEvent.id, choiceId: choice.id, timestamp: Date.now() },
    ]);

    let nextEventId = choice.nextEventId;
    let returnEventId = gameState.returnEventId;

    // Challenge Mode: chance to trigger a random side quest
    if (
      gameState.isChallengeMode &&
      !returnEventId && // Not already in a side quest
      nextEventId !== "RETURN_TO_MAIN" &&
      !events[nextEventId]?.isEnding &&
      Math.random() < 0.25 // 25% chance
    ) {
      const sideQuestId = getRandomSideQuestId();
      if (sideQuestId) {
        returnEventId = nextEventId; // Save where we were going
        nextEventId = sideQuestId; // Divert to side quest
      }
    } else if (
      !returnEventId && // Not already in a side quest or daily op
      nextEventId !== "RETURN_TO_MAIN" &&
      !events[nextEventId]?.isEnding &&
      Math.random() < 0.15 // 15% chance for a daily operational event
    ) {
      const dailyOpId = generateDailyOperationalEvent();
      returnEventId = nextEventId;
      nextEventId = dailyOpId;
    }

    // Returning from a side quest
    if (nextEventId === "RETURN_TO_MAIN" && returnEventId) {
      nextEventId = returnEventId;
      returnEventId = undefined; // Clear return point
    }

    const newState = applyConsequence(
      gameState,
      choice.consequence,
      nextEventId,
      events[nextEventId]?.isEnding,
    );

    newState.returnEventId = returnEventId;

    setGameState(newState);

    const oldMonth = gameState.month;
    const newMonth = newState.month;

    // Check if we crossed an act boundary
    if (oldMonth <= 6 && newMonth > 6) setShowStatusBriefAct(1);
    else if (oldMonth <= 12 && newMonth > 12) setShowStatusBriefAct(2);
    else if (oldMonth <= 18 && newMonth > 18) setShowStatusBriefAct(3);

    const newToasts: Toast[] = [];
    const ts = Date.now();
    let i = 0;

    if (choice.consequence.budgetChange) {
      newToasts.push({
        id: ts + ++i,
        message: `${choice.consequence.budgetChange > 0 ? "+" : "-"}${new Intl.NumberFormat("en-EU", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Math.abs(choice.consequence.budgetChange))} Budget`,
        colorClass:
          choice.consequence.budgetChange > 0
            ? "text-teal-700 bg-teal-50 border-teal-200"
            : "text-orange-700 bg-orange-50 border-orange-200",
      });
    }
    if (choice.consequence.complianceChange) {
      newToasts.push({
        id: ts + ++i,
        message: `${choice.consequence.complianceChange > 0 ? "+" : ""}${choice.consequence.complianceChange}% Compliance`,
        colorClass:
          choice.consequence.complianceChange > 0
            ? "text-teal-700 bg-teal-50 border-teal-200"
            : "text-orange-700 bg-orange-50 border-orange-200",
      });
    }
    if (choice.consequence.boardChange) {
      newToasts.push({
        id: ts + ++i,
        message: `${choice.consequence.boardChange > 0 ? "+" : ""}${choice.consequence.boardChange}% Board`,
        colorClass:
          choice.consequence.boardChange > 0
            ? "text-teal-700 bg-teal-50 border-teal-200"
            : "text-orange-700 bg-orange-50 border-orange-200",
      });
    }
    if (choice.consequence.moraleChange) {
      newToasts.push({
        id: ts + ++i,
        message: `${choice.consequence.moraleChange > 0 ? "+" : ""}${choice.consequence.moraleChange}% Morale`,
        colorClass:
          choice.consequence.moraleChange > 0
            ? "text-teal-700 bg-teal-50 border-teal-200"
            : "text-orange-700 bg-orange-50 border-orange-200",
      });
    }

    if (
      choice.consequence.unlocksPolicy &&
      !unlockedPolicies.includes(choice.consequence.unlocksPolicy)
    ) {
      const newPolicies = [
        ...unlockedPolicies,
        choice.consequence.unlocksPolicy,
      ];
      setUnlockedPolicies(newPolicies);
      localStorage.setItem(POLICIES_KEY, JSON.stringify(newPolicies));
      newToasts.push({
        id: ts + ++i,
        message: `Unlocked Policy Document`,
        colorClass: "text-indigo-700 bg-indigo-50 border-indigo-200",
      });
    }

    if (newToasts.length > 0) {
      setToasts((prev) => [...prev, ...newToasts]);
      setTimeout(() => {
        setToasts((prev) =>
          prev.filter((t) => !newToasts.map((nt) => nt.id).includes(t.id)),
        );
      }, 3000);
    }
  };

  const handleRestart = () => {
    audio.playClick();
    setGameState(INITIAL_STATE);
    setHistory([]);
    setHasStarted(false);
    setShowWelcomeScreen(true);
    setShowDifficultySelector(false);
    localStorage.removeItem(SAVE_KEY);
  };

  const handleLoadState = (
    loadedState: GameState,
    loadedHistory: HistoryEntry[],
  ) => {
    audio.playClick();
    setGameState(loadedState);
    setHistory(loadedHistory);
    setHasStarted(true);
  };

  const toggleAudio = () => {
    const muted = audio.toggleMute();
    setIsAudioMuted(muted);
  };

  return (
    <div className="flex flex-col h-screen bg-yellow-50 comic-dots-bg text-black font-sans overflow-hidden relative">
      <StatsBar state={gameState} />
      {hasStarted && !showTutorial && !gameState.isGameOver && (
        <NewsTicker state={gameState} />
      )}

      <main className="flex-1 flex overflow-hidden">
        {/* Left: Narrative Pane */}
        <section className="w-full lg:w-2/3 flex flex-col p-6 md:p-10 border-r-4 border-black overflow-y-auto relative bg-white/95">
          <AnimatePresence mode="wait">
            <EventCard
              key={currentEvent.id}
              event={currentEvent}
              state={gameState}
              onChoice={handleChoice}
              onRestart={handleRestart}
            />
          </AnimatePresence>
        </section>

        {/* Right: Schema Inspector Pane */}
        <section className="hidden lg:flex w-1/3 bg-yellow-100 p-6 flex-col overflow-y-auto border-l-4 border-black">
          <SchemaInspector
            event={currentEvent}
            state={gameState}
            history={history}
          />
        </section>
      </main>

      {/* Comic Footer Bar */}
      <footer className="h-11 shrink-0 bg-yellow-300 border-t-4 border-black flex items-center px-4 md:px-8 justify-between text-xs text-black font-heading font-extrabold uppercase overflow-x-auto relative z-10 shadow-[0_-4px_10px_rgba(0,0,0,0.15)]">
        <div className="flex items-center gap-3 sm:gap-5 min-w-max">
          <button
            onClick={toggleAudio}
            className="flex items-center justify-center p-1.5 bg-white border-2 border-black rounded-lg text-black hover:bg-yellow-200 shadow-[2px_2px_0px_0px_#000] transition-all"
            title={isAudioMuted ? "Unmute Audio" : "Mute Audio"}
          >
            {isAudioMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={() => {
              audio.playHover();
              setShowSaveLoad(true);
            }}
            className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border-2 border-black hover:bg-cyan-200 shadow-[2px_2px_0px_0px_#000] transition-all"
          >
            <Database className="w-3.5 h-3.5" /> MEMORY
          </button>

          <button
            onClick={() => {
              audio.playHover();
              setShowDecisionLog(true);
            }}
            className="bg-white px-2.5 py-1 rounded-lg border-2 border-black hover:bg-yellow-200 shadow-[2px_2px_0px_0px_#000] transition-all"
          >
            DECISIONS ({history.length})
          </button>

          <button
            onClick={() => {
              audio.playHover();
              setShowFlowMap(true);
            }}
            className="bg-white px-2.5 py-1 rounded-lg border-2 border-black hover:bg-emerald-200 shadow-[2px_2px_0px_0px_#000] transition-all"
          >
            MAP
          </button>

          <button
            onClick={() => {
              audio.playHover();
              setShowRiskHeatmap(true);
            }}
            className="bg-white px-2.5 py-1 rounded-lg border-2 border-black hover:bg-rose-200 shadow-[2px_2px_0px_0px_#000] transition-all text-red-600"
          >
            HEATMAP
          </button>

          <button
            onClick={() => {
              audio.playHover();
              setShowEndingsGallery(true);
            }}
            className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border-2 border-black hover:bg-amber-200 shadow-[2px_2px_0px_0px_#000] transition-all"
          >
            <Trophy className="w-3.5 h-3.5" /> ENDINGS
          </button>

          <button
            onClick={() => {
              audio.playHover();
              setShowAchievements(true);
            }}
            className="bg-white px-2.5 py-1 rounded-lg border-2 border-black hover:bg-purple-200 shadow-[2px_2px_0px_0px_#000] transition-all"
          >
            AWARDS
          </button>

          <button
            onClick={() => {
              audio.playHover();
              setShowPolicyLibrary(true);
            }}
            className="bg-white px-2.5 py-1 rounded-lg border-2 border-black hover:bg-blue-200 shadow-[2px_2px_0px_0px_#000] transition-all"
          >
            DOCUMENTS
          </button>
        </div>
      </footer>

      {showSaveLoad && (
        <SaveLoadModal
          currentState={gameState}
          currentHistory={history}
          onLoad={handleLoadState}
          onClose={() => setShowSaveLoad(false)}
        />
      )}

      {showEndingsGallery && (
        <EndingsGalleryModal onClose={() => setShowEndingsGallery(false)} />
      )}

      {showDecisionLog && (
        <DecisionLogModal
          history={history}
          onClose={() => setShowDecisionLog(false)}
        />
      )}

      {showFlowMap && (
        <FlowMapModal
          state={gameState}
          history={history}
          onClose={() => setShowFlowMap(false)}
        />
      )}

      {showRiskHeatmap && (
        <RiskHeatmapModal
          state={gameState}
          history={history}
          onClose={() => setShowRiskHeatmap(false)}
        />
      )}

      {showStatusBriefAct !== null && (
        <DailyStatusBrief
          state={gameState}
          actNumber={showStatusBriefAct}
          onClose={() => setShowStatusBriefAct(null)}
        />
      )}

      {hasStarted && showTutorial && <TutorialModal onComplete={handleCompleteTutorial} />}

      {!hasStarted && showWelcomeScreen && (
        <WelcomeScreen onStart={() => {
          setShowWelcomeScreen(false);
          setShowDifficultySelector(true);
        }} />
      )}

      {!hasStarted && showDifficultySelector && (
        <DifficultySelector 
          onSelect={(diff, vol, mode) => {
            setShowDifficultySelector(false);
            handleDifficultySelect(diff, vol, mode);
          }} 
          onBack={() => {
            setShowDifficultySelector(false);
            setShowWelcomeScreen(true);
          }}
        />
      )}

      {showAchievements && (
        <AchievementsModal
          unlockedIds={unlockedAchievements}
          onClose={() => setShowAchievements(false)}
        />
      )}

      {showPolicyLibrary && (
        <PolicyLibraryModal
          unlockedPolicies={unlockedPolicies}
          onClose={() => setShowPolicyLibrary(false)}
        />
      )}

      {gameState.isGameOver && (
        <GameOverOverlay state={gameState} onRestart={handleRestart} />
      )}

      <ToastList toasts={toasts} />
    </div>
  );
}
