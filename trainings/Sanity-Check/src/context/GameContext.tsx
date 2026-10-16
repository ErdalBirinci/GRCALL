import React, { createContext, useContext, useReducer, ReactNode } from "react";

import { UPGRADES, EVENTS } from "../data/gameData";

export type RegionName = "US" | "EU" | "APAC";

export type TechControlId =
  "entra_id" | "intune_mdm" | "purview_dlp" | "defender_xdr";

export interface TechControl {
  id: TechControlId;
  name: string;
  description: string;
  initialCost: number;
  maintenanceCost: number;
  active: boolean;
  purchased: boolean;
}

export interface SaasChecklistItem {
  id: string;
  name: string;
  cost: number;
  manpowerCost: number;
  completed: boolean;
}

export interface SaasProjectState {
  checklist: SaasChecklistItem[];
  launched: boolean;
  launchedEarly: boolean;
  turnsSinceLaunchEarly: number;
}

export interface RegionState {
  name: RegionName;
  complianceScore: number;
  upgrades: string[];
}

export interface GameResources {
  budget: number;
  manpower: number; // in hours
  reputation: number; // percentage 0-100
}

export interface GameState {
  turn: number; // 1 to 16
  maxTurns: number;
  resources: GameResources;
  regions: Record<RegionName, RegionState>;
  gameOver: boolean;
  gameOverReason?:
    "FIRED_BUDGET" | "FIRED_REPUTATION" | "FIRED_AUDIT" | "VICTORY";
  events: string[];
  techStack: Record<TechControlId, TechControl>;
  isAuditActive: boolean;
  saasProject: SaasProjectState;
  appScreen: "START" | "GAME";
  hasSavedGame: boolean;
  unlockedAchievements: string[];
  resolvedNegativeEvents: number;
  esgScore: number;
  esgUpgrades: string[];
  sanity: number;
  isMedicalLeave: boolean;
  employeeDiscontent: number;
  complianceHistory: Record<RegionName, number[]>;
}

export type GameAction =
  | { type: "START_GAME" }
  | { type: "CONTINUE_GAME" }
  | { type: "LOAD_SAVED_STATE"; payload: GameState }
  | { type: "UNLOCK_ACHIEVEMENT"; payload: string }
  | { type: "TAKE_PTO"; payload: { id: "euro_roadtrip" | "garden_therapy" } }
  | { type: "TAKE_MEDICAL_LEAVE" }
  | { type: "END_TURN" }
  | { type: "ALLOCATE_BUDGET"; payload: { amount: number; reason?: string } }
  | {
      type: "APPLY_UPGRADE";
      payload: {
        region: RegionName;
        upgrade: string;
        cost: number;
        manpowerCost: number;
        complianceBoost: number;
      };
    }
  | {
      type: "PURCHASE_ESG_UPGRADE";
      payload: {
        id: string;
        cost: number;
        manpowerCost: number;
        scoreBoost: number;
      };
    }
  | { type: "RESOLVE_AUDIT"; payload: { nonConformities: number } }
  | { type: "COMPLETE_SAAS_CHECKLIST_ITEM"; payload: { id: string } }
  | { type: "LAUNCH_SAAS" }
  | {
      type: "TRIGGER_EVENT";
      payload: {
        description: string;
        effect: Partial<GameResources> & {
          complianceEffects?: Partial<Record<RegionName, number>>;
          employeeDiscontent?: number;
        };
      };
    }
  | { type: "TOGGLE_TECH_CONTROL"; payload: { id: TechControlId } };

const initialTechStack: Record<TechControlId, TechControl> = {
  entra_id: {
    id: "entra_id",
    name: "Entra ID Conditional Access",
    description:
      "Require MFA and compliant devices for all corporate sign-ins. Blocks credential-based phishing.",
    initialCost: 100000,
    maintenanceCost: 50,
    active: false,
    purchased: false,
  },
  intune_mdm: {
    id: "intune_mdm",
    name: "Intune MDM for BYOD",
    description:
      "Enforce security baselines on personal devices. Prevents data leakage on mobile.",
    initialCost: 80000,
    maintenanceCost: 40,
    active: false,
    purchased: false,
  },
  purview_dlp: {
    id: "purview_dlp",
    name: "Purview Data Loss Prevention (DLP)",
    description:
      "Scan and block exfiltration of PII and IP across email, Teams, and endpoints.",
    initialCost: 150000,
    maintenanceCost: 100,
    active: false,
    purchased: false,
  },
  defender_xdr: {
    id: "defender_xdr",
    name: "Microsoft Defender XDR",
    description:
      "Unified threat detection across endpoints, identities, email, and cloud apps.",
    initialCost: 200000,
    maintenanceCost: 120,
    active: false,
    purchased: false,
  },
};

const initialState: GameState = {
  turn: 1,
  maxTurns: 16,
  resources: {
    budget: 1000000,
    manpower: 2000,
    reputation: 75,
  },
  regions: {
    US: { name: "US", complianceScore: 40, upgrades: [] },
    EU: { name: "EU", complianceScore: 30, upgrades: [] },
    APAC: { name: "APAC", complianceScore: 20, upgrades: [] },
  },
  gameOver: false,
  events: [],
  techStack: initialTechStack,
  isAuditActive: false,
  saasProject: {
    checklist: [
      {
        id: "api_pentest",
        name: "API Penetration Test",
        cost: 40000,
        manpowerCost: 100,
        completed: false,
      },
      {
        id: "dpa",
        name: "Data Processing Agreements",
        cost: 20000,
        manpowerCost: 80,
        completed: false,
      },
      {
        id: "soc2",
        name: "SOC 2 Type 1 Report",
        cost: 80000,
        manpowerCost: 200,
        completed: false,
      },
    ],
    launched: false,
    launchedEarly: false,
    turnsSinceLaunchEarly: 0,
  },
  appScreen: "START",
  hasSavedGame: false,
  unlockedAchievements: [],
  resolvedNegativeEvents: 0,
  esgScore: 20,
  esgUpgrades: [],
  sanity: 100,
  isMedicalLeave: false,
  employeeDiscontent: 0,
  complianceHistory: {
    US: [40],
    EU: [30],
    APAC: [20],
  },
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "START_GAME":
      return { ...initialState, appScreen: "GAME", hasSavedGame: false };

    case "CONTINUE_GAME":
      return { ...state, appScreen: "GAME" };

    case "LOAD_SAVED_STATE":
      return { ...action.payload, appScreen: "START", hasSavedGame: true };

    case "UNLOCK_ACHIEVEMENT":
      if (state.unlockedAchievements.includes(action.payload)) return state;
      return {
        ...state,
        unlockedAchievements: [...state.unlockedAchievements, action.payload],
      };

    case "END_TURN": {
      let auditFines = 0;
      let totalMaintenance = 0;
      let saasIncome = 0;
      let newTurnsSinceLaunchEarly = state.saasProject.turnsSinceLaunchEarly;
      const newEvents = [...state.events];

      // Maintenance costs
      Object.values(state.techStack).forEach((ctrl) => {
        if (ctrl.active) totalMaintenance += ctrl.maintenanceCost;
      });

      // Audit Engine
      (["US", "EU", "APAC"] as RegionName[]).forEach((region) => {
        if (state.regions[region].complianceScore < 40) {
          auditFines += 150000;
          newEvents.push(`Audit Failed in ${region}: Fined $150,000.`);
        }
      });

      if (state.saasProject.launched) {
        saasIncome = 150000; // Permanent budget increase
        if (state.saasProject.launchedEarly) {
          newTurnsSinceLaunchEarly += 1;
        }
      }

      const nextTurn = state.turn + 1;
      const newBudget = state.resources.budget - auditFines + saasIncome;
      const newManpower = Math.max(
        0,
        state.resources.manpower - totalMaintenance,
      );

      const sanityDrop = Math.floor(Math.random() * 6) + 5; // 5-10 drop
      const newSanity = Math.max(0, state.sanity - sanityDrop);
      const isMedicalLeave = newSanity <= 0;

      let gameOver = false;
      let gameOverReason: GameState["gameOverReason"] = undefined;

      if (newBudget <= 0) {
        gameOver = true;
        gameOverReason = "FIRED_BUDGET";
      } else if (state.resources.reputation < 20) {
        gameOver = true;
        gameOverReason = "FIRED_REPUTATION";
      } else if (nextTurn > state.maxTurns) {
        gameOver = true;
        gameOverReason = "VICTORY";
      }

      const isAuditActive = nextTurn === 8 || nextTurn === 16;

      let newAchievements = [...state.unlockedAchievements];
      if (
        newBudget > 0 &&
        newBudget <= 10000 &&
        !newAchievements.includes("close_call")
      ) {
        newAchievements.push("close_call");
      }

      return {
        ...state,
        turn: Math.min(nextTurn, state.maxTurns),
        resources: {
          ...state.resources,
          budget: newBudget,
          manpower: newManpower,
        },
        sanity: newSanity,
        isMedicalLeave,
        gameOver,
        gameOverReason,
        events: newEvents,
        isAuditActive,
        saasProject: {
          ...state.saasProject,
          turnsSinceLaunchEarly: newTurnsSinceLaunchEarly,
        },
        unlockedAchievements: newAchievements,
        complianceHistory: {
          US: [...state.complianceHistory.US, state.regions.US.complianceScore],
          EU: [...state.complianceHistory.EU, state.regions.EU.complianceScore],
          APAC: [
            ...state.complianceHistory.APAC,
            state.regions.APAC.complianceScore,
          ],
        },
      };
    }

    case "TAKE_PTO": {
      const { id } = action.payload;
      let budgetCost = 0;
      let sanityBoost = 0;

      if (id === "euro_roadtrip") {
        budgetCost = 50000;
        sanityBoost = 50;
      } else if (id === "garden_therapy") {
        budgetCost = 20000;
        sanityBoost = 25;
      }

      if (state.resources.budget < budgetCost) return state;

      return {
        ...state,
        resources: {
          ...state.resources,
          budget: state.resources.budget - budgetCost,
        },
        sanity: Math.min(100, state.sanity + sanityBoost),
      };
    }

    case "TAKE_MEDICAL_LEAVE": {
      const nextTurn = state.turn + 1;
      const newRegions = { ...state.regions };

      (["US", "EU", "APAC"] as RegionName[]).forEach((region) => {
        newRegions[region].complianceScore = Math.max(
          0,
          newRegions[region].complianceScore - 20,
        );
      });

      let gameOver = false;
      let gameOverReason: GameState["gameOverReason"] = undefined;

      if (nextTurn > state.maxTurns) {
        gameOver = true;
        gameOverReason = "VICTORY";
      }

      return {
        ...state,
        turn: Math.min(nextTurn, state.maxTurns),
        sanity: 100,
        isMedicalLeave: false,
        regions: newRegions,
        gameOver,
        gameOverReason,
        events: [
          ...state.events,
          "You were forced onto Medical Leave due to burnout. Compliance dropped globally.",
        ],
        complianceHistory: {
          US: [...state.complianceHistory.US, newRegions.US.complianceScore],
          EU: [...state.complianceHistory.EU, newRegions.EU.complianceScore],
          APAC: [
            ...state.complianceHistory.APAC,
            newRegions.APAC.complianceScore,
          ],
        },
      };
    }

    case "RESOLVE_AUDIT": {
      const { nonConformities } = action.payload;
      let newBudget = state.resources.budget;
      let newReputation = state.resources.reputation;
      let gameOver = state.gameOver;
      let gameOverReason = state.gameOverReason;

      const newEvents = [...state.events];
      let newAchievements = [...state.unlockedAchievements];

      if (nonConformities === 0) {
        newReputation = Math.min(100, newReputation + 15);
        newEvents.push(
          "Passed ISO 27001 Audit with 0 Non-Conformities! Reputation increased.",
        );
        if (!newAchievements.includes("smooth_talker")) {
          newAchievements.push("smooth_talker");
        }
      } else if (nonConformities === 1) {
        newBudget -= 250000;
        newEvents.push(
          "Passed ISO 27001 Audit with 1 Minor Non-Conformity. Fined $250,000 for remediation.",
        );
        if (newBudget <= 0) {
          gameOver = true;
          gameOverReason = "FIRED_BUDGET";
        }
      } else {
        gameOver = true;
        gameOverReason = "FIRED_AUDIT";
      }

      return {
        ...state,
        isAuditActive: false,
        resources: {
          ...state.resources,
          budget: newBudget,
          reputation: newReputation,
        },
        gameOver,
        gameOverReason,
        events: newEvents,
        unlockedAchievements: newAchievements,
      };
    }

    case "COMPLETE_SAAS_CHECKLIST_ITEM": {
      const itemIndex = state.saasProject.checklist.findIndex(
        (i) => i.id === action.payload.id,
      );
      if (itemIndex === -1) return state;
      const item = state.saasProject.checklist[itemIndex];

      if (
        state.resources.budget < item.cost ||
        state.resources.manpower < item.manpowerCost ||
        item.completed
      ) {
        return state;
      }

      const newChecklist = [...state.saasProject.checklist];
      newChecklist[itemIndex] = { ...item, completed: true };

      return {
        ...state,
        resources: {
          ...state.resources,
          budget: state.resources.budget - item.cost,
          manpower: state.resources.manpower - item.manpowerCost,
        },
        saasProject: {
          ...state.saasProject,
          checklist: newChecklist,
        },
      };
    }

    case "LAUNCH_SAAS": {
      if (state.saasProject.launched) return state;

      const allCompleted = state.saasProject.checklist.every(
        (i) => i.completed,
      );

      return {
        ...state,
        saasProject: {
          ...state.saasProject,
          launched: true,
          launchedEarly: !allCompleted,
          turnsSinceLaunchEarly: 0,
        },
      };
    }

    case "ALLOCATE_BUDGET":
      return {
        ...state,
        resources: {
          ...state.resources,
          budget: state.resources.budget + action.payload.amount,
        },
      };

    case "APPLY_UPGRADE": {
      const { region, upgrade, cost, manpowerCost, complianceBoost } =
        action.payload;

      if (
        state.resources.budget < cost ||
        state.resources.manpower < manpowerCost
      ) {
        // Not enough resources, return state unchanged
        return state;
      }

      const regionState = state.regions[region];

      let extraDiscontent = 0;
      if (
        upgrade === "upg_tech_dlp" ||
        upgrade === "upg_tech_edr" ||
        upgrade === "upg_tech_dsar_portal"
      ) {
        extraDiscontent += 15;
      }

      return {
        ...state,
        resources: {
          ...state.resources,
          budget: state.resources.budget - cost,
          manpower: state.resources.manpower - manpowerCost,
        },
        regions: {
          ...state.regions,
          [region]: {
            ...regionState,
            complianceScore: Math.min(
              100,
              regionState.complianceScore + complianceBoost,
            ),
            upgrades: [...regionState.upgrades, upgrade],
          },
        },
        employeeDiscontent: state.employeeDiscontent + extraDiscontent,
      };
    }

    case "PURCHASE_ESG_UPGRADE": {
      const { id, cost, manpowerCost, scoreBoost } = action.payload;

      if (
        state.resources.budget < cost ||
        state.resources.manpower < manpowerCost ||
        state.esgUpgrades.includes(id)
      ) {
        return state;
      }

      return {
        ...state,
        resources: {
          ...state.resources,
          budget: state.resources.budget - cost,
          manpower: state.resources.manpower - manpowerCost,
        },
        esgScore: Math.min(100, state.esgScore + scoreBoost),
        esgUpgrades: [...state.esgUpgrades, id],
      };
    }

    case "TRIGGER_EVENT": {
      const { description, effect } = action.payload;
      const newRegions = { ...state.regions };

      if (effect.complianceEffects) {
        for (const [reg, boost] of Object.entries(effect.complianceEffects)) {
          const region = reg as RegionName;
          if (newRegions[region]) {
            newRegions[region] = {
              ...newRegions[region],
              complianceScore: Math.max(
                0,
                Math.min(
                  100,
                  newRegions[region].complianceScore + (boost as number),
                ),
              ),
            };
          }
        }
      }

      return {
        ...state,
        resources: {
          budget: state.resources.budget + (effect.budget || 0),
          manpower: Math.max(
            0,
            state.resources.manpower + (effect.manpower || 0),
          ),
          reputation: Math.max(
            0,
            Math.min(
              100,
              state.resources.reputation + (effect.reputation || 0),
            ),
          ),
        },
        regions: newRegions,
        events: [...state.events, description],
        resolvedNegativeEvents: state.resolvedNegativeEvents + 1,
        employeeDiscontent: Math.max(
          0,
          state.employeeDiscontent + (effect.employeeDiscontent || 0),
        ),
      };
    }

    case "TOGGLE_TECH_CONTROL": {
      const control = state.techStack[action.payload.id];

      // If already purchased, just toggle active state
      if (control.purchased) {
        return {
          ...state,
          techStack: {
            ...state.techStack,
            [action.payload.id]: {
              ...control,
              active: !control.active,
            },
          },
        };
      }

      // If not purchased, buy it and activate
      if (state.resources.budget < control.initialCost) {
        return state;
      }

      let extraDiscontent = 0;
      if (
        action.payload.id === "purview_dlp" ||
        action.payload.id === "defender_xdr" ||
        action.payload.id === "intune_mdm"
      ) {
        extraDiscontent += 20;
      }

      return {
        ...state,
        resources: {
          ...state.resources,
          budget: state.resources.budget - control.initialCost,
        },
        techStack: {
          ...state.techStack,
          [action.payload.id]: {
            ...control,
            purchased: true,
            active: true,
          },
        },
        employeeDiscontent: state.employeeDiscontent + extraDiscontent,
      };
    }

    default:
      return state;
  }
}

export const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}>({
  state: initialState,
  dispatch: () => null,
});

export const GameProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  React.useEffect(() => {
    const saved = localStorage.getItem("atlas_grc_save");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as GameState;
        dispatch({ type: "LOAD_SAVED_STATE", payload: parsed });
      } catch (e) {
        console.error("Failed to load saved state", e);
      }
    }
  }, []);

  React.useEffect(() => {
    // Only save to local storage if the game has started or we are continuing
    if (state.appScreen === "GAME" || state.hasSavedGame) {
      localStorage.setItem("atlas_grc_save", JSON.stringify(state));
    }
  }, [state]);

  // Evaluate Achievements
  React.useEffect(() => {
    const checkAchievement = (id: string, condition: boolean) => {
      if (condition && !state.unlockedAchievements.includes(id)) {
        dispatch({ type: "UNLOCK_ACHIEVEMENT", payload: id });
      }
    };

    const allTech = (Object.values(state.techStack) as TechControl[]).every(
      (t) => t.purchased,
    );
    checkAchievement("zero_trust", allTech);

    const allCompliance = (Object.values(state.regions) as RegionState[]).every(
      (r) => r.complianceScore >= 100,
    );
    checkAchievement("global_expansion", allCompliance);

    checkAchievement("beloved_brand", state.resources.reputation >= 100);
    checkAchievement(
      "cloud_native",
      state.saasProject.launched && !state.saasProject.launchedEarly,
    );
    checkAchievement("reckless_launch", state.saasProject.launchedEarly);
    checkAchievement("crisis_manager", state.resolvedNegativeEvents >= 5);

    let allDocUpgrades = false;
    (Object.values(state.regions) as RegionState[]).forEach((r) => {
      const docUpgradesCount = r.upgrades.filter(
        (u) =>
          UPGRADES.find((def) => def.name === u)?.category ===
          "Documentation/Policy",
      ).length;
      const totalDocUpgrades = UPGRADES.filter(
        (def) =>
          def.category === "Documentation/Policy" &&
          (def.regionTargets === "ALL" || def.regionTargets.includes(r.name)),
      ).length;
      if (docUpgradesCount > 0 && docUpgradesCount === totalDocUpgrades) {
        allDocUpgrades = true;
      }
    });
    checkAchievement("bureaucrat", allDocUpgrades);

    checkAchievement("survivor", state.turn === 16);
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
