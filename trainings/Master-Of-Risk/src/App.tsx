import React, { useState, useEffect } from "react";
import html2pdf from "html2pdf.js";
import { ProgressionDisplay } from "./components/ProgressionDisplay";
import {
  ShieldCheck,
  RefreshCw,
  Briefcase,
  FileText,
  Users,
  CheckSquare,
  MessageCircle,
  AlertTriangle,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Search,
  Activity,
  Zap,
  Award,
  Star,
  CheckCircle,
  ShieldAlert,
  BarChart2,
  X,
  Info,
  Settings,
  Upload,
  Download,
  Save,
  Target,
  HelpCircle,
  Share2,
  Trophy,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  BarChart,
  Bar,
  LabelList,
} from "recharts";
import * as ISO_DATA from "./data";
import * as NIS2_DATA from "./data-nis2";
import * as EU_AI_ACT_DATA from "./data-euaiact";
import * as GDPR_DATA from "./data-gdpr";
import * as OCEG_DATA from "./data-oceg";
import { audio } from "./audio";
import confetti from "canvas-confetti";
import { HowToPlayModal } from "./components/HowToPlayModal";
import { DynamicBackground, DashboardModal, AchievementsModal, LeaderboardModal, getPlayerTitle } from "./components/Enhancements";
import {
  GameState,
  Metrics,
  Phase,
  DocumentDraft,
  CommitteeMeeting,
  EvidenceCollection,
  BaseOption,
  OptionImpact,
  RiskEvent,
  Achievement,
  DailyTask,
  LeaderboardEntry,
} from "./types";


const getFrameworkData = (framework?: 'ISO27001' | 'NIS2' | 'EU_AI_ACT' | 'GDPR' | 'OCEG_GRCP') => {
  switch (framework) {
    case 'NIS2': return NIS2_DATA;
    case 'EU_AI_ACT': return EU_AI_ACT_DATA;
    case 'GDPR': return GDPR_DATA;
    case 'OCEG_GRCP': return OCEG_DATA;
    case 'ISO27001':
    default: return ISO_DATA;
  }
};

const STEPS = ["document", "committee", "evidence"] as const;

const replacePlaceholders = (
  text: string | undefined | null,
  company: string,
  player: string,
) => {
  if (!text) return "";
  return text
    .replace(/\[COMPANY_NAME\]/g, company)
    .replace(/\[COMPANY\]/g, company)
    .replace(/\[PLAYER_NAME\]/g, player)
    .replace(/\[PLAYER\]/g, player);
};

type Reaction = {
  id: string;
  roleId: string;
  roleName: string;
  change: number;
  comment: string;
  color: string;
};

function StakeholderReactionToast({ reactions }: { reactions: Reaction[] }) {
  if (!reactions || reactions.length === 0) return null;

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col gap-5 pointer-events-none">
      <AnimatePresence>
        {reactions.map((r) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className="comic-speech-bubble p-4 flex flex-col gap-2 w-72"
            style={{
              borderColor:
                r.color === "blue"
                  ? "#38bdf8"
                  : r.color === "emerald"
                    ? "#34d399"
                    : "#fbbf24",
            }}
          >
            <div className="flex items-center space-x-2 border-b-2 border-black/10 pb-2">
              <Users
                className="w-4 h-4 shrink-0"
                style={{
                  color:
                    r.color === "blue"
                      ? "#38bdf8"
                      : r.color === "emerald"
                        ? "#34d399"
                        : "#fbbf24",
                }}
              />
              <span className=" text-black text-base uppercase tracking-wider">{r.roleName}</span>
              <span
                className={`text-[12px] font-comic tracking-wider ml-auto  ${r.change > 0 ? "text-emerald-500" : "text-vp-red"}`}
              >
                {r.change > 0 ? "+" : ""}
                {r.change} Score
              </span>
            </div>
            <p className="text-black text-base  font-sans italic">"{r.comment}"</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function ProTipToast({
  tip,
  onClose,
}: {
  tip: { title: string; message: string } | null;
  onClose: () => void;
}) {
  return (
    <div className="fixed bottom-10 left-6 z-50 pointer-events-none">
      <AnimatePresence>
        {tip && (
          <motion.div
            key="protip"
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.9 }}
            className="comic-speech-bubble flex gap-4 w-80 pointer-events-auto"
          >
            <div className="bg-vp-yellow border-2 border-black p-2.5 rounded-full shrink-0 h-max flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Zap className="w-5 h-5 text-black" />
            </div>
            <div className="flex-1 font-comic tracking-wider">
              <div className="flex justify-between items-start">
                <span className="text-base text-vp-red  uppercase tracking-widest mb-1 block">
                  PRO TIP
                </span>
                <button
                  onClick={onClose}
                  className="text-black  hover:text-black p-1 -mt-1 -mr-1 cursor-pointer hover:scale-110 transition-transform"
                >
                  <X className="w-4 h-4 text-black " />
                </button>
              </div>
              <h4 className="comic-title  text-black text-base mb-1 uppercase tracking-wide">{tip.title}</h4>
              <p className="text-base text-black leading-snug font-sans ">
                {tip.message}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    isSetupComplete: true,
    companyName: "Company",
    playerName: "Oyuncu",
    difficulty: "Professional",
    framework: 'OCEG_GRCP',
    currentPhaseIndex: 0,
    currentPhaseStep: "document",
    metrics: {
      performance: ISO_DATA.INITIAL_PERFORMANCE,
      cultureAgility: ISO_DATA.INITIAL_CULTURE_AGILITY,
      integrity: ISO_DATA.INITIAL_INTEGRITY,
      riskResilience: 50,
    },
    history: [],
    isGameOver: false,
    activeRiskEvent: null,
    triggeredEvents: [],
    unlockedAchievements: [],
    justUnlockedAchievements: [],
    isAuditPart: false,
    auditQuestionsAnswered: 0,
    currentAuditQuestion: null,
    points: 0,
    level: 1,
    auditReadiness: 0,
    companyMaturity: 0,
    dailyTasks: ISO_DATA.INITIAL_TASKS,
  });

  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const FD = getFrameworkData(gameState.framework);
  const [showRolesModal, setShowRolesModal] = useState(false);
  const [showTrendModal, setShowTrendModal] = useState(false);
  const [activeReactions, setActiveReactions] = useState<Reaction[]>([]);
  const [proTip, setProTip] = useState<{
    title: string;
    message: string;
  } | null>(null);
  const [logFilter, setLogFilter] = useState<"all" | "alerts">("all");
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showAchievementsModal, setShowAchievementsModal] = useState(false);
  const [showLeaderboardModal, setShowLeaderboardModal] = useState(false);
  const [showDashboardModal, setShowDashboardModal] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(audio.isEnabled());
  const [sidebarTab, setSidebarTab] = useState<"timeline" | "controls">(
    "timeline",
  );
  const [compliancePulse, setCompliancePulse] = useState(false);
  const [dismissedQuickStart, setDismissedQuickStart] = useState(false);
  const showQuickStart = gameState.isSetupComplete && !!gameState.hasSeenTour && !dismissedQuickStart && gameState.currentPhaseIndex === 0 && gameState.currentPhaseStep === "document" && !gameState.isAuditPart && !gameState.isGameOver;

  const handleExportSave = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(gameState));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `grc-sim-save-${Date.now()}.json`);
    dlAnchorElem.click();
  };

  const handleImportSave = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedState = JSON.parse(event.target?.result as string);
        if (importedState && typeof importedState === 'object' && 'metrics' in importedState) {
          setGameState(importedState);
          setShowSettingsModal(false);
          audio.playSuccess();
        } else {
          alert('Geçersiz kayıt dosyası / Invalid save file');
        }
      } catch (err) {
        alert('Kayıt dosyası okunamadı / Could not read save file');
      }
    };
    reader.readAsText(file);
  };

  useEffect(() => {
    const decCount = gameState.history.length;
    // Show a tip every 4 decisions to offer strategic advice
    if (decCount > 0 && decCount % 4 === 0 && !gameState.isGameOver) {
      const { performance, cultureAgility, integrity } = gameState.metrics;

      const normPerformance = (performance / ISO_DATA.INITIAL_PERFORMANCE) * 100;

      const minMetric = Math.min(normPerformance, cultureAgility, integrity);
      let title = "Tavsiye";
      let message = "";

      if (minMetric === normPerformance) {
        title = "Performance Target Alert";
        message =
          "Your performance is depleting rapidly. Consider leveraging internal teams instead of external resources for certain processes, or explore free open-source alternatives.";
      } else if (minMetric === cultureAgility) {
        title = "Team Alignment and Culture & Agility";
        message =
          "Developer team cultureAgility is declining. Instead of rigidly enforcing security policies, consider options that prioritize cultural adaptation, such as competitions or short-term training programs.";
      } else {
        title = "Compliance Risk";
        message =
          "The integrity score is at critical levels. To avoid major findings during the audit, allocate additional focus to documentation and evidence collection activities.";
      }

      setProTip({ title, message });
      const timer = setTimeout(() => setProTip(null), 10000); // hide after 10s
      return () => clearTimeout(timer);
    }
  }, [gameState.history.length, gameState.metrics, gameState.isGameOver]);

  const evaluateReactions = (oldMetrics: Metrics, newMetrics: Metrics) => {
    const roles: Array<"juri" | "britta" | "santiago"> = [
      "juri",
      "britta",
      "santiago",
    ];
    const roleProps = {
      juri: {
        name: "Jury (CTO)",
        color: "blue",
        pos: "This is the pragmatic approach I've been looking for!",
        neg: "We will be unable to proceed with development under these circumstances!",
      },
      britta: {
        name: "Britta (HR)",
        color: "emerald",
        pos: "Fully compliant with regulations, excellent.",
        neg: "This poses a significant integrity risk!",
      },
      santiago: {
        name: "Santiago (PM)",
        color: "amber",
        pos: "The team will appreciate this greatly, well done!",
        neg: "Team morale is severely impacted, and our velocity will decrease.",
      },
    };

    let findings: Reaction[] = [];
    roles.forEach((role) => {
      const oldScore = getSatisfactionScore(role, oldMetrics);
      const newScore = getSatisfactionScore(role, newMetrics);
      const delta = newScore - oldScore;
      if (Math.abs(delta) >= 10) {
        findings.push({
          id: Math.random().toString(),
          roleId: role,
          roleName: roleProps[role].name,
          change: delta,
          comment: delta > 0 ? roleProps[role].pos : roleProps[role].neg,
          color: roleProps[role].color,
        });
      }
    });

    if (findings.length > 0) {
      setActiveReactions((prev) => [...prev, ...findings]);
      setTimeout(() => {
        setActiveReactions((prev) =>
          prev.filter((r) => !findings.find((f) => f.id === r.id)),
        );
      }, 5000);
    }
  };

  const t = (text: string | null | undefined) =>
    replacePlaceholders(text, gameState.companyName, gameState.playerName);

  useEffect(() => {
    const timer = setInterval(
      () => setTime(new Date().toLocaleTimeString()),
      1000,
    );
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (
      gameState.justUnlockedAchievements &&
      gameState.justUnlockedAchievements.length > 0
    ) {
      const timer = setTimeout(() => {
        setGameState((prev) => ({ ...prev, justUnlockedAchievements: [] }));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [gameState.justUnlockedAchievements]);

  const currentPhase: Phase | undefined = FD.PHASES[gameState.currentPhaseIndex];

  const getScaledImpacts = (baseImpacts: OptionImpact, difficulty: string) => {
    const scale = {
      performance: 1,
      cultureAgility: 1,
      integrity: 1,
      riskResilience: 1,
    };
    if (difficulty === "Beginner") {
      scale.performance = baseImpacts.performance < 0 ? 0.5 : 1.2;
      scale.cultureAgility = baseImpacts.cultureAgility < 0 ? 0.5 : 1.2;
      scale.integrity = baseImpacts.integrity < 0 ? 0.3 : 1.5;
      scale.riskResilience = (baseImpacts.riskResilience || 0) < 0 ? 0.5 : 1.2;
    } else if (difficulty === "Expert") {
      scale.performance = baseImpacts.performance < 0 ? 1.5 : 0.8;
      scale.cultureAgility = baseImpacts.cultureAgility < 0 ? 1.5 : 0.8;
      scale.integrity = baseImpacts.integrity < 0 ? 1.5 : 0.7;
      scale.riskResilience = (baseImpacts.riskResilience || 0) < 0 ? 1.5 : 0.8;
    }
    return {
      performance: baseImpacts.performance * scale.performance,
      cultureAgility: baseImpacts.cultureAgility * scale.cultureAgility,
      integrity: baseImpacts.integrity * scale.integrity,
      riskResilience: (baseImpacts.riskResilience || 0) * scale.riskResilience,
    };
  };

  const processDailyTasks = (option: BaseOption) => {
    let earnedPoints = 0;
    const newTasks = gameState.dailyTasks.map((task) => {
      if (task.completed) return task;

      let justCompleted = false;
      if (task.id === "t1") {
        justCompleted = true; // Any decision completes "First Step"
      } else if (task.id === "t2" && option.impacts.cultureAgility > 0) {
        justCompleted = true; // Increases cultureAgility
      } else if (
        task.id === "t3" &&
        gameState.activeRiskEvent !== null &&
        option.impacts.integrity >= 0
      ) {
        justCompleted = true; // Risk resolved without losing integrity
      }

      if (justCompleted) {
        earnedPoints += task.rewardPoints;
        return { ...task, completed: true };
      }
      return task;
    });

    return {
      newTasks,
      newPoints: gameState.points + earnedPoints,
      earnedPoints,
      newLevel: Math.floor((gameState.points + earnedPoints) / 100) + 1,
      newAuditReadiness: Math.min(100, gameState.auditReadiness + earnedPoints / 2),
      newCompanyMaturity: Math.min(100, gameState.companyMaturity + earnedPoints / 3),
    };
  };

  const handleDecision = (option: BaseOption) => {
    audio.playClick();
    const scaledImpacts = getScaledImpacts(
      option.impacts,
      gameState.difficulty,
    );
    const newMetrics = {
      performance: gameState.metrics.performance + scaledImpacts.performance,
      cultureAgility: Math.min(
        100,
        Math.max(0, gameState.metrics.cultureAgility + scaledImpacts.cultureAgility),
      ),
      integrity: Math.min(
        100,
        Math.max(0, gameState.metrics.integrity + scaledImpacts.integrity)
      ),
      riskResilience: Math.min(
        100,
        Math.max(0, gameState.metrics.riskResilience + (scaledImpacts.riskResilience || 0))
      )
    };

    const stepLabels = {
      document: "Document Review",
      committee: "ISMS Committee",
      evidence: "Evidence Collection",
    };

    const severity =
      scaledImpacts.integrity <= -20
        ? "Major"
        : scaledImpacts.integrity < 0
          ? "Minor"
          : "None";

    const newHistoryEntry = {
      phaseName: `${currentPhase!.name} - ${stepLabels[gameState.currentPhaseStep]}`,
      decision: option.title,
      feedback: option.feedback,
      complianceImpact: scaledImpacts.integrity,
      severity: severity as "Major" | "Minor" | "None",
      currentMetrics: newMetrics,
    };

    const newHistory = [...gameState.history, newHistoryEntry];

    let nextRiskEvent: RiskEvent | null = null;
    let newTriggeredEvents = [...(gameState.triggeredEvents || [])];

    // 40% chance between steps to trigger a local random event if available.
    let riskProbability = 0.4;
    if (gameState.difficulty === "Beginner") riskProbability = 0.15;
    else if (gameState.difficulty === "Expert") riskProbability = 0.75;

    const availableEvents = FD.RANDOM_EVENTS.filter(
      (e) => !newTriggeredEvents.includes(e.id),
    );

    // Butterfly Effect / Branching Narrative Trigger:
    // If the user made the low-performance "Approve" decision in Phase 1 (index 0) without revising, it hits them in Phase 4 (index 3).
    const madeGenericApproveDecision = newHistory.some(
      (h) => h.phaseName.includes("Phase 1") && h.decision === "Approve"
    );

    if (
      gameState.currentPhaseIndex === 3 &&
      gameState.currentPhaseStep === "document"
    ) {
      if (madeGenericApproveDecision && !newTriggeredEvents.includes("re_butterfly_cyber_attack")) {
        const specificEvent = FD.RANDOM_EVENTS.find((e) => e.id === "re_butterfly_cyber_attack");
        if (specificEvent) {
          nextRiskEvent = specificEvent;
          newTriggeredEvents.push(specificEvent.id);
        }
      } else {
        // Fallback to the original specific event
        const specificEvent = FD.RANDOM_EVENTS.find((e) => e.id === "re_saas_exfiltration");
        if (specificEvent && !newTriggeredEvents.includes(specificEvent.id)) {
          nextRiskEvent = specificEvent;
          newTriggeredEvents.push(specificEvent.id);
        }
      }
    } else if (newMetrics.integrity < 50 && Math.random() < 0.40 && !newTriggeredEvents.includes("re_low_compliance_ransomware")) {
      const specificEvent = FD.RANDOM_EVENTS.find((e) => e.id === "re_low_compliance_ransomware");
      if (specificEvent) {
        nextRiskEvent = specificEvent;
        newTriggeredEvents.push(specificEvent.id);
      }
    } else if (availableEvents.length > 0 && Math.random() < riskProbability) {
      const eventIndex = Math.floor(Math.random() * availableEvents.length);
      nextRiskEvent = availableEvents[eventIndex];
      newTriggeredEvents.push(nextRiskEvent.id);
    }

    const newUnlocked = [...(gameState.unlockedAchievements || [])];
    const newJustUnlocked = [...(gameState.justUnlockedAchievements || [])];

    const unlock = (id: string) => {
      if (!newUnlocked.includes(id)) {
        newUnlocked.push(id);
        const a = FD.ACHIEVEMENTS.find((x) => x.id === id);
        if (a) newJustUnlocked.push(a);
      }
    };

    if (newMetrics.cultureAgility >= 90 && newMetrics.integrity >= 80)
      unlock("culture_builder");
    if (
      option.title.includes("Phased Transition") ||
      option.title.includes("PAM Solution") ||
      option.title.includes("Persuade and Automate")
    )
      unlock("zero_trust");
    if (option.title.includes("DevSecOps Training")) unlock("devsecops");

    evaluateReactions(gameState.metrics, newMetrics);

    const currentStepIndex = STEPS.indexOf(gameState.currentPhaseStep);
    const nextPhaseIndex = gameState.currentPhaseIndex + 1;
    const isEnteringAudit =
      nextPhaseIndex >= FD.PHASES.length && currentStepIndex === STEPS.length - 1;

    const { newTasks, newPoints, earnedPoints, newLevel, newAuditReadiness, newCompanyMaturity } = processDailyTasks(option);

    if (earnedPoints > 0) {
      setProTip({
        title: "Task Completed!",
        message: `${earnedPoints} Points Earned! New Level: ${newLevel}`,
      });
    }

    let nextState = {
      ...gameState,
      metrics: newMetrics,
      history: newHistory,
      activeRiskEvent: nextRiskEvent,
      triggeredEvents: newTriggeredEvents,
      unlockedAchievements: newUnlocked,
      justUnlockedAchievements: newJustUnlocked,
      points: newPoints,
      level: newLevel,
      auditReadiness: newAuditReadiness,
      companyMaturity: newCompanyMaturity,
      dailyTasks: newTasks,
    };

    if (currentStepIndex < STEPS.length - 1) {
      setGameState({
        ...nextState,
        currentPhaseStep: STEPS[currentStepIndex + 1],
      });
    } else {
      if (isEnteringAudit) {
        setGameState({
          ...nextState,
          isAuditPart: true,
          currentAuditQuestion:
            FD.AUDIT_QUESTIONS[Math.floor(Math.random() * FD.AUDIT_QUESTIONS.length)],
          currentPhaseStep: "document", // reset arbitrarily
        });
      } else {
        setGameState({
          ...nextState,
          currentPhaseIndex: nextPhaseIndex,
          currentPhaseStep: "document",
        });
      }
    }
  };

  const handleRiskDecision = (option: BaseOption) => {
    audio.playClick();
    if (!gameState.activeRiskEvent) return;

    const scaledImpacts = getScaledImpacts(
      option.impacts,
      gameState.difficulty,
    );

    const newMetrics = {
      performance: gameState.metrics.performance + scaledImpacts.performance,
      cultureAgility: Math.min(
        100,
        Math.max(0, gameState.metrics.cultureAgility + scaledImpacts.cultureAgility),
      ),
      integrity: Math.min(
        100,
        Math.max(0, gameState.metrics.integrity + scaledImpacts.integrity)
      ),
      riskResilience: Math.min(
        100,
        Math.max(0, gameState.metrics.riskResilience + (scaledImpacts.riskResilience || 0))
      )
    };

    const severity =
      scaledImpacts.integrity <= -15
        ? "Major"
        : scaledImpacts.integrity < 0
          ? "Minor"
          : "None";

    const newHistoryEntry = {
      phaseName: `Critical Incident Response - ${gameState.activeRiskEvent.title}`,
      decision: option.title,
      feedback: option.feedback,
      complianceImpact: scaledImpacts.integrity,
      severity: severity as "Major" | "Minor" | "None",
      currentMetrics: newMetrics,
    };

    const newHistory = [...gameState.history, newHistoryEntry];

    const newUnlocked = [...(gameState.unlockedAchievements || [])];
    const newJustUnlocked = [...(gameState.justUnlockedAchievements || [])];

    const unlock = (id: string) => {
      if (!newUnlocked.includes(id)) {
        newUnlocked.push(id);
        const a = FD.ACHIEVEMENTS.find((x) => x.id === id);
        if (a) newJustUnlocked.push(a);
      }
    };

    if (option.impacts.integrity > 0) unlock("crisis_survivor");

    evaluateReactions(gameState.metrics, newMetrics);

    const { newTasks, newPoints } = processDailyTasks(option);
    if (newPoints > gameState.points) {
      setProTip({
        title: "Task Completed!",
        message: `${newPoints - gameState.points} Points Earned!`,
      });
    }

    if (option.impacts.integrity >= 0) {
      setCompliancePulse(true);
      setTimeout(() => setCompliancePulse(false), 2000);
    }

    setGameState({
      ...gameState,
      activeRiskEvent: null,
      metrics: newMetrics,
      history: newHistory,
      unlockedAchievements: newUnlocked,
      justUnlockedAchievements: newJustUnlocked,
      points: newPoints,
      dailyTasks: newTasks,
    });
  };

  const saveGame = () => {
    localStorage.setItem("grc_game_state", JSON.stringify(gameState));
    setProTip({
      title: "Save Successful",
      message: "Game state successfully saved.",
    });
  };

  const loadGame = () => {
    const savedState = localStorage.getItem("grc_game_state");
    if (savedState) {
      setGameState(JSON.parse(savedState));
      setProTip({
        title: "Load Successful",
        message: "Game state successfully loaded.",
      });
    } else {
      setProTip({
        title: "Save Not Found",
        message: "No previously saved game was found.",
      });
    }
  };

  const restartGame = () => {
    audio.playClick();
    setGameState({
      isSetupComplete: true,
      companyName: "Company",
      playerName: "Oyuncu",
      difficulty: "Professional",
      framework: 'OCEG_GRCP',
      currentPhaseIndex: 0,
      currentPhaseStep: "document",
      metrics: {
        performance: ISO_DATA.INITIAL_PERFORMANCE,
        cultureAgility: ISO_DATA.INITIAL_CULTURE_AGILITY,
        integrity: ISO_DATA.INITIAL_INTEGRITY,
        riskResilience: 50,
      },
      history: [],
      isGameOver: false,
      activeRiskEvent: null,
      triggeredEvents: [],
      unlockedAchievements: [],
      justUnlockedAchievements: [],
      isAuditPart: false,
      auditQuestionsAnswered: 0,
      currentAuditQuestion: null,
      hasSeenTour: gameState.hasSeenTour,
      points: 0,
      dailyTasks: ISO_DATA.INITIAL_TASKS,
    });
  };

  const handleAuditDecision = (option: BaseOption) => {
    option.impacts.integrity > 0 ? audio.playSuccess() : audio.playFail();
    const scaledImpacts = getScaledImpacts(
      option.impacts,
      gameState.difficulty,
    );
    const newMetrics = {
      performance: gameState.metrics.performance + scaledImpacts.performance,
      cultureAgility: Math.min(
        100,
        Math.max(0, gameState.metrics.cultureAgility + scaledImpacts.cultureAgility),
      ),
      integrity: Math.min(
        100,
        Math.max(0, gameState.metrics.integrity + scaledImpacts.integrity)
      ),
      riskResilience: Math.min(
        100,
        Math.max(0, gameState.metrics.riskResilience + (scaledImpacts.riskResilience || 0))
      )
    };

    const severity =
      scaledImpacts.integrity <= -15
        ? "Major"
        : option.impacts.integrity < 0
          ? "Minor"
          : "None";

    const newHistoryEntry = {
      phaseName: `Audit: ${gameState.currentAuditQuestion?.annexRef || "Soru"}`,
      decision: option.title,
      feedback: option.feedback,
      complianceImpact: scaledImpacts.integrity,
      severity: severity as "Major" | "Minor" | "None",
      currentMetrics: newMetrics,
    };

    const newHistory = [...gameState.history, newHistoryEntry];

    const nextAnsweredCount = gameState.auditQuestionsAnswered + 1;
    const TOTAL_AUDIT_QUESTIONS = 3;

    const { newTasks, newPoints } = processDailyTasks(option);
    if (newPoints > gameState.points) {
      setProTip({
        title: "Task Completed!",
        message: `${newPoints - gameState.points} Points Earned!`,
      });
    }

    if (nextAnsweredCount >= TOTAL_AUDIT_QUESTIONS) {
      // Finishes the game
      const newUnlocked = [...(gameState.unlockedAchievements || [])];
      const newJustUnlocked = [...(gameState.justUnlockedAchievements || [])];
      const unlock = (id: string) => {
        if (!newUnlocked.includes(id)) {
          newUnlocked.push(id);
          const a = FD.ACHIEVEMENTS.find((x) => x.id === id);
          if (a) newJustUnlocked.push(a);
        }
      };
      const hasNC = newHistory.some(
        (h) => h.severity === "Major" || h.severity === "Minor",
      );
      if (!hasNC && newMetrics.integrity >= 80) unlock("zero_nc");

      evaluateReactions(gameState.metrics, newMetrics);

      setGameState({
        ...gameState,
        metrics: newMetrics,
        history: newHistory,
        isGameOver: true,
        currentAuditQuestion: null,
        unlockedAchievements: newUnlocked,
        justUnlockedAchievements: newJustUnlocked,
        points: newPoints,
        dailyTasks: newTasks,
      });
    } else {
      // Pick next question
      const answeredAnnaxes = newHistory
        .filter((h) => h.phaseName.startsWith("Denetim:"))
        .map((h) => h.phaseName.replace("Audit: ", ""));
      const availableTQs = FD.AUDIT_QUESTIONS.filter(
        (aq) => !answeredAnnaxes.includes(aq.annexRef),
      );
      const nextQ =
        availableTQs.length > 0
          ? availableTQs[Math.floor(Math.random() * availableTQs.length)]
          : null;

      evaluateReactions(gameState.metrics, newMetrics);

      setGameState({
        ...gameState,
        metrics: newMetrics,
        history: newHistory,
        auditQuestionsAnswered: nextAnsweredCount,
        currentAuditQuestion: nextQ,
        points: newPoints,
        dailyTasks: newTasks,
      });
    }
  };

  const letters = ["A", "B", "C", "D"];

  const getStepProgress = () => {
    if (gameState.isGameOver) return 100;
    const totalSteps = FD.PHASES.length * STEPS.length;
    const currentStepsCompleted =
      gameState.currentPhaseIndex * STEPS.length +
      STEPS.indexOf(gameState.currentPhaseStep);
    return (currentStepsCompleted / totalSteps) * 100;
  };

  if (!gameState.isSetupComplete) {
    return (
      <div className="flex items-center justify-center min-h-screen relative w-full bg-transparent overflow-hidden px-4">
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }} 
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} 
            className="absolute -top-[10%] -left-[10%] w-[45%] h-[45%] rounded-full bg-vp-teal/20 blur-[120px]"
          />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }} 
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }} 
            className="absolute top-[20%] -right-[10%] w-[40%] h-[50%] rounded-full bg-vp-violet/20 blur-[120px]"
          />
          <motion.div 
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }} 
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }} 
            className="absolute -bottom-[10%] left-[20%] w-[50%] h-[40%] rounded-full bg-vp-orange/20 blur-[100px]"
          />
        </div>

        <ProTipToast tip={proTip} onClose={() => setProTip(null)} />
        <SetupScreen
          onComplete={(company, player, difficulty, framework) => {
            let initialPerformance = ISO_DATA.INITIAL_PERFORMANCE;
            let initialCultureAgility = ISO_DATA.INITIAL_CULTURE_AGILITY;

            if (difficulty === "Beginner") {
              initialPerformance = 300000;
              initialCultureAgility = 95;
            } else if (difficulty === "Expert") {
              initialPerformance = 100000;
              initialCultureAgility = 60;
            }

            setGameState((prev) => ({
              ...prev,
              isSetupComplete: true,
              companyName: company,
              playerName: player,
              difficulty,
              framework,
              metrics: {

                ...prev.metrics,
                performance: initialPerformance,
                cultureAgility: initialCultureAgility,
              },
            }));
          }}
          onLoad={loadGame}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen w-full bg-transparent text-black font-sans overflow-x-hidden overflow-y-auto selection:bg-cyan-500/30 relative">
      <DynamicBackground metrics={gameState.metrics} />

      {!gameState.hasSeenTour && (
        <OnboardingTour
          onClose={() =>
            setGameState((prev) => ({ ...prev, hasSeenTour: true }))
          }
        />
      )}
      <ProTipToast tip={proTip} onClose={() => setProTip(null)} />
      <DashboardModal
        isOpen={showDashboardModal}
        onClose={() => setShowDashboardModal(false)}
        history={gameState.history}
        currentMetrics={gameState.metrics}
      />
      {showRolesModal && (
        <RoleInsightsModal
          onClose={() => setShowRolesModal(false)}
          gameState={gameState}
        />
      )}
      <AchievementsModal isOpen={showAchievementsModal} onClose={() => setShowAchievementsModal(false)} unlockedIds={gameState.unlockedAchievements} />
      <LeaderboardModal isOpen={showLeaderboardModal} onClose={() => setShowLeaderboardModal(false)} />
      {showSettingsModal && (
        <div className="fixed inset-0 bg-white backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white border border-black/80 rounded-xl comic-border comic-shadow w-full max-w-md p-6 relative comic-shadow flex flex-col items-center text-black"
          >
            <button
              onClick={() => setShowSettingsModal(false)}
              className="absolute top-4 right-4 p-2 text-black hover:text-black rounded-xl comic-border hover:bg-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <Settings className="w-10 h-10 text-blue-600 mb-4" />
            <h2 className="comic-title text-xl font-bold text-black mb-6 font-comic tracking-wider">Settings & Data</h2>
            
            <div className="w-full flex justify-between items-center bg-white border border-black p-4 rounded-xl comic-border mb-4">
              <div>
                <div className="text-sm font-semibold text-black">Sound Effects</div>
                <div className="text-xs text-black">Toggle game UI and feedback sounds</div>
              </div>
              <button
                onClick={() => {
                  const newState = audio.toggle();
                  setSoundEnabled(newState);
                  if (newState) audio.playClick();
                }}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${soundEnabled ? 'bg-cyan-500' : 'bg-white'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${soundEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

            <div className="w-full grid grid-cols-2 gap-3 mb-4">
              <button
                onClick={() => {
                  audio.playClick();
                  handleExportSave();
                }}
                className="comic-button flex items-center justify-center px-4 py-2 text-sm gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Save</span>
              </button>
              <label className="comic-button flex items-center justify-center px-4 py-2 text-sm gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                <span>Import Save</span>
                <input
                  type="file"
                  accept=".json"
                  className="hidden"
                  onChange={handleImportSave}
                />
              </label>
              <button
                onClick={() => {
                  audio.playClick();
                  const csvHeader = "Type,Phase,Step,Action,Cost,Culture & Agility,Compliance,Score\n";
                  const csvContent = gameState.history.map(entry => 
                    `"${entry.type}","${entry.phase}","${entry.step}","${entry.action.replace(/"/g, '""')}","${entry.impact.performance}","${entry.impact.cultureAgility}","${entry.impact.integrity}","${entry.impact.score}"`
                  ).join("\n");
                  const blob = new Blob([csvHeader + csvContent], { type: 'text/csv;charset=utf-8;' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `GRC_Logs_${gameState.companyName.replace(/\s+/g, '_')}_${Date.now()}.csv`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className="comic-button flex items-center justify-center px-4 py-2 text-sm gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Export Logs</span>
              </button>
              <button
                onClick={() => {
                  audio.playFail();
                  if(window.confirm("Are you sure you want to completely erase all progress and start completely fresh? This cannot be undone.")) {
                    localStorage.removeItem("grc_game_state");
                    localStorage.removeItem("grc_leaderboard");
                    window.location.reload();
                  }
                }}
                className="comic-button flex items-center justify-center px-4 py-2 text-sm gap-1.5"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                <span>Clear Data</span>
              </button>
            </div>
            
            <div className="w-full bg-emerald-200 border-2 border-black rounded-xl comic-border p-3 flex items-center justify-center space-x-2 text-xs font-comic tracking-wider text-emerald-600">
               <ShieldCheck className="w-4 h-4" />
               <span>App is PWA Offline Ready</span>
            </div>

          </motion.div>
        </div>
      )}
      <StakeholderReactionToast reactions={activeReactions} />
      {gameState.justUnlockedAchievements && (
        <AchievementToast achievements={gameState.justUnlockedAchievements} />
      )}
      {/* Header: Phase & Title */}
      <header className="bg-white border-b border-black backdrop-blur-md px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center shrink-0 z-10 comic-shadow">
        <div className="flex flex-col mb-4 md:mb-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="comic-title text-xs font-bold text-blue-600 tracking-wider uppercase font-comic tracking-wider">
              MASTER OF RISK: {gameState.framework === 'ISO27001' ? 'ISO 27001:2022' : gameState.framework.replace('_', ' ')}
            </h1>
            <div className="flex items-center gap-1.5 bg-emerald-200 border-2 border-black px-2.5 py-0.5 rounded-full comic-shadow">
              <Award className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 font-comic tracking-wider">GRCP Defense</span>
            </div>
          </div>
          <div className="text-xl font-bold text-black mt-1 flex flex-wrap items-center gap-2">
            {gameState.companyName} Security Roadmap
            <span className="text-xs bg-white text-blue-600 border border-black px-2.5 py-1 rounded-lg font-comic tracking-wider uppercase tracking-widest hidden sm:inline-block comic-shadow">
              {getPlayerTitle(gameState.points)}
            </span>
          </div>
        </div>
        <ProgressionDisplay level={gameState.level} readiness={gameState.auditReadiness} maturity={gameState.companyMaturity} />
        <div className="flex flex-wrap items-center gap-2.5 z-15">
          <button
            onClick={() => setShowLeaderboardModal(true)}
            className="comic-button flex items-center justify-center px-3 py-2 text-sm"
            title="Leaderboard"
          >
            <Star className="w-4 h-4 text-amber-400" />
          </button>
          <button
            onClick={() => setShowAchievementsModal(true)}
            className="comic-button flex items-center justify-center px-3 py-2 text-sm"
            title="Achievements"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
          </button>
          <button
            onClick={() => setShowDashboardModal(true)}
            className="comic-button flex items-center justify-center px-3 py-2 text-xs"
          >
            <BarChart2 className="w-4 h-4 text-blue-600 mr-1.5" />
            <span className="hidden sm:inline">Live Dashboard</span>
          </button>
          <button
            onClick={() => setShowRolesModal(true)}
            className="comic-button flex items-center justify-center px-3 py-2 text-xs"
          >
            <Users className="w-4 h-4 text-sky-400 mr-1.5" />
            <span className="hidden sm:inline">Stakeholders</span>
          </button>
          <button
            onClick={() => {
              setGameState(prev => ({
                ...prev,
                currentPhaseIndex: 3,
                currentPhaseStep: 'document',
                isSetupComplete: true
              }))
            }}
            className="comic-button flex items-center justify-center px-3 py-2 text-xs"
            title="Skip to Step 4"
          >
            <span className="hidden sm:inline">Skip to Step 4</span>
          </button>
          {!gameState.isGameOver && (
            <>
              <button
                onClick={() => setShowSettingsModal(true)}
                className="comic-button flex items-center justify-center px-3 py-2 text-sm"
                title="Settings"
              >
                <Settings className="w-4 h-4 text-black" />
              </button>
              <button
                onClick={saveGame}
                className="comic-button flex items-center justify-center px-3 py-2 text-xs"
              >
                <Save className="w-4 h-4 text-black mr-1.5" />
                <span className="hidden sm:inline">Save</span>
              </button>
            </>
          )}
          {!gameState.isGameOver && currentPhase && (
            <>
              <div className="bg-white border border-black px-3 py-1.5 rounded-xl comic-border hidden xl:block">
                <span className="text-[10px] text-black block font-comic tracking-wider uppercase tracking-wider">
                  ACTIVE PHASE
                </span>
                <span className="text-xs font-semibold text-black">
                  {gameState.currentPhaseIndex + 1}.{" "}
                  {currentPhase.name.split(":")[0]}
                </span>
              </div>
              <div className="bg-blue-200 border-2 border-black px-3 py-1.5 rounded-xl comic-border hidden lg:block">
                <span className="text-[10px] text-blue-600 block font-comic tracking-wider uppercase tracking-wider">STATUS</span>
                <span className="text-xs font-semibold text-black capitalize font-comic tracking-wider">
                  {gameState.currentPhaseStep} Step
                </span>
              </div>
            </>
          )}
          {gameState.isGameOver && (
            <div className="bg-rose-200 border-2 border-black px-3 py-1.5 rounded-xl comic-border">
              <span className="text-[10px] text-rose-400 block font-comic tracking-wider uppercase tracking-wider">SIMULATION</span>
              <span className="text-xs font-semibold text-black font-comic tracking-wider">Completed</span>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar: Metrics & Progression */}
        <aside className="w-72 bg-white border-r-4 border-black flex flex-col overflow-y-auto hidden md:flex shrink-0 z-10">
          {/* Metrics Section */}
          <div className="p-5 border-b border-black">
            <h2 className="comic-title text-xs font-bold text-black tracking-wider uppercase font-comic tracking-wider mb-4">
              Operational Metrics
            </h2>

            <div className="space-y-4">
              {/* Performance Target */}
              <div className="flex flex-col bg-yellow-300 p-3.5 rounded-xl comic-border border border-black comic-shadow">
                <div className="flex justify-between text-xs mb-1.5 items-center">
                  <span className="flex items-center gap-1.5 group relative text-black font-medium">
                    Value Creation / Perf.
                    <HelpCircle className="w-3.5 h-3.5 text-black hover:text-blue-600 cursor-help transition-colors" />
                    <div className="absolute left-0 top-full mt-2 hidden group-hover:block w-52 bg-white border border-black text-black text-xs p-3 rounded-xl comic-border z-50 comic-shadow pointer-events-none leading-relaxed">
                      Measures achievement of business objectives and overall performance.
                    </div>
                  </span>
                  <span className={`font-comic tracking-wider text-xs font-bold ${gameState.metrics.performance < 40 ? "text-rose-400" : "text-emerald-600"}`}>
                    {Math.round(gameState.metrics.performance)}%
                  </span>
                </div>
                <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-black shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, Math.max(0, gameState.metrics.performance))}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full ${gameState.metrics.performance < 40 ? "bg-gradient-to-r from-rose-500 to-red-400" : "bg-gradient-to-r from-emerald-500 to-teal-400"}`}
                  />
                </div>
              </div>

              {/* Risk Resilience */}
              <div className="flex flex-col bg-rose-300 p-3.5 rounded-xl comic-border border border-black comic-shadow">
                <div className="flex justify-between text-xs mb-1.5 items-center">
                  <span className="flex items-center gap-1.5 group relative text-black font-medium">
                    Risk Resilience
                    <HelpCircle className="w-3.5 h-3.5 text-black hover:text-blue-600 cursor-help transition-colors" />
                    <div className="absolute left-0 top-full mt-2 hidden group-hover:block w-52 bg-white border border-black text-black text-xs p-3 rounded-xl comic-border z-50 comic-shadow pointer-events-none leading-relaxed">
                      Your organization's readiness to mitigate and recover from unexpected threats or incidents.
                    </div>
                  </span>
                  <span className={`font-comic tracking-wider text-xs font-bold ${gameState.metrics.riskResilience < 40 ? "text-rose-400" : gameState.metrics.riskResilience > 75 ? "text-emerald-600" : "text-amber-400"}`}>
                    {Math.round(gameState.metrics.riskResilience)}%
                  </span>
                </div>
                <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-black shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, Math.max(0, gameState.metrics.riskResilience))}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full ${gameState.metrics.riskResilience < 40 ? "bg-gradient-to-r from-rose-500 to-red-400" : gameState.metrics.riskResilience > 75 ? "bg-gradient-to-r from-emerald-500 to-teal-400" : "bg-gradient-to-r from-amber-500 to-yellow-400"}`}
                  />
                </div>
              </div>

              {/* Culture & Agility */}
              <div className="flex flex-col bg-cyan-300 p-3.5 rounded-xl comic-border border border-black comic-shadow">
                <div className="flex justify-between text-xs mb-1.5 items-center">
                  <span className="flex items-center gap-1.5 group relative text-black font-medium">
                    Culture & Agility
                    <HelpCircle className="w-3.5 h-3.5 text-black hover:text-blue-600 cursor-help transition-colors" />
                    <div className="absolute left-0 top-full mt-2 hidden group-hover:block w-52 bg-white border border-black text-black text-xs p-3 rounded-xl comic-border z-50 comic-shadow pointer-events-none leading-relaxed">
                      Your team's confidence, ethical alignment, and agility in adopting necessary changes.
                    </div>
                  </span>
                  <span className={`font-comic tracking-wider text-xs font-bold ${gameState.metrics.cultureAgility < 40 ? "text-rose-400" : gameState.metrics.cultureAgility > 75 ? "text-emerald-600" : "text-amber-400"}`}>
                    {Math.round(gameState.metrics.cultureAgility)}%
                  </span>
                </div>
                <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-black shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, Math.max(0, gameState.metrics.cultureAgility))}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full ${gameState.metrics.cultureAgility < 40 ? "bg-gradient-to-r from-rose-500 to-red-400" : gameState.metrics.cultureAgility > 75 ? "bg-gradient-to-r from-emerald-500 to-teal-400" : "bg-gradient-to-r from-amber-500 to-yellow-400"}`}
                  />
                </div>
              </div>

              {/* Integrity & Compliance */}
              <motion.div 
                animate={false ? {
                  scale: [1, 1.05, 1],
                  boxShadow: ["0px 0px 0px rgba(6, 182, 212, 0)", "0px 0px 15px rgba(6, 182, 212, 0.5)", "0px 0px 0px rgba(6, 182, 212, 0)"]
                } : {}}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="flex flex-col bg-emerald-300 p-3.5 rounded-xl comic-border border border-black comic-shadow"
              >
                <div className="flex justify-between text-xs mb-1.5 items-center">
                  <span className="flex items-center gap-1.5 group relative text-black font-medium">
                    {gameState.framework === 'OCEG_GRCP' ? 'Principled Performance' : 'Integrity & Compliance'}
                    <HelpCircle className="w-3.5 h-3.5 text-black hover:text-blue-600 cursor-help transition-colors" />
                    <div className="absolute left-0 top-full mt-2 hidden group-hover:block w-52 bg-white border border-black text-black text-xs p-3 rounded-xl comic-border z-50 comic-shadow pointer-events-none leading-relaxed">
                      Adherence to regulatory frameworks, ethical norms, and Principled Performance standards.
                    </div>
                  </span>
                  <span className={`font-comic tracking-wider text-xs font-bold ${gameState.metrics.integrity < getStepProgress() ? "text-amber-400" : "text-blue-600"}`}>
                    {Math.round(gameState.metrics.integrity)}%
                  </span>
                </div>
                <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-black shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, Math.max(0, gameState.metrics.integrity))}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full ${gameState.metrics.integrity < getStepProgress() ? "bg-gradient-to-r from-amber-500 to-yellow-400" : "bg-gradient-to-r from-cyan-500 to-blue-500"}`}
                  />
                </div>
              </motion.div>
            </div>
          </div>

          <div className="p-5 border-b border-black">
            <h2 className="comic-title text-xs font-bold text-black tracking-wider uppercase font-comic tracking-wider mb-4 flex justify-between items-center">
              <span>Daily Tasks</span>
              <span className="text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-xl comic-border font-comic tracking-wider text-xs">
                {gameState.points} Points
              </span>
            </h2>
            <div className="space-y-3">
              {gameState.dailyTasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-3 rounded-xl comic-border border text-left transition-all duration-200 ${task.completed ? "bg-emerald-500/10 border-emerald-500/30 text-black" : "bg-white border-black hover:border-black text-black"}`}
                >
                  <div className="flex justify-between items-start mb-1.5 gap-2">
                    <span
                      className={`text-xs font-semibold ${task.completed ? "text-black line-through" : "text-black"}`}
                    >
                      {task.title}
                    </span>
                    <span
                      className={`text-[9px] font-comic tracking-wider px-1.5 py-0.5 rounded-md self-start shrink-0 ${task.completed ? "text-emerald-600 bg-emerald-500/10" : "text-amber-400 bg-amber-500/10 border border-amber-500/20"}`}
                    >
                      +{task.rewardPoints}
                    </span>
                  </div>
                  <div
                    className="text-xs text-black leading-relaxed"
                  >
                    {task.description}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Phase Checklist / Controls Panel */}
          <div className="p-4 flex-1 flex flex-col min-h-0 overflow-hidden">
            <div className="flex space-x-1 mb-4 shrink-0 bg-white border border-black p-1 rounded-xl comic-border">
              <button
                onClick={() => setSidebarTab("timeline")}
                className={`flex-1 py-1.5 text-xs font-comic tracking-wider font-bold uppercase tracking-wider rounded-lg transition-all duration-200 cursor-pointer ${
                  sidebarTab === "timeline"
                    ? "bg-yellow-300 text-black comic-shadow border-2 border-black shadow-cyan-500/20"
                    : "text-black hover:text-black"
                }`}
              >
                Map
              </button>
              <button
                onClick={() => setSidebarTab("controls")}
                className={`flex-1 py-1.5 text-xs font-comic tracking-wider font-bold uppercase tracking-wider rounded-lg transition-all duration-200 cursor-pointer ${
                  sidebarTab === "controls"
                    ? "bg-yellow-300 text-black comic-shadow border-2 border-black shadow-cyan-500/20"
                    : "text-black hover:text-black"
                }`}
              >
                Controls
              </button>
            </div>
            <div className="overflow-y-auto flex-1 custom-scrollbar pr-1">
              {sidebarTab === "timeline" ? (
                <AuditProgressMap gameState={gameState} />
              ) : (
                <AnnexControlsPanel gameState={gameState} />
              )}
            </div>
          </div>
        </aside>

        {/* Main Simulation Canvas */}
        <main className="flex-1 p-4 md:p-8 flex flex-col bg-transparent overflow-y-auto w-full relative z-10">
          <div className="max-w-4xl mx-auto w-full flex flex-col min-h-full">
            <AnimatePresence mode="wait">
              {gameState.activeRiskEvent ? (
                <motion.div
                  key="risk-event"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col flex-1"
                >
                  <RiskEventView
                    event={gameState.activeRiskEvent}
                    onDecision={handleRiskDecision}
                    letters={letters}
                    companyName={gameState.companyName}
                    playerName={gameState.playerName}
                  />
                </motion.div>
              ) : !gameState.isAuditPart &&
                !gameState.isGameOver &&
                currentPhase ? (
                <motion.div
                  key={`${currentPhase.id}-${gameState.currentPhaseStep}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col flex-1"
                >
                  <div className="inline-flex items-center gap-2 bg-vp-teal/10 border border-vp-teal/20 text-vp-teal/80 text-base  px-2.5 py-1 rounded-xl comic-border mb-4 w-max uppercase tracking-wider font-comic tracking-wider">
                    {gameState.currentPhaseStep === "document" && (
                      <FileText className="w-3.5 h-3.5" />
                    )}
                    {gameState.currentPhaseStep === "committee" && (
                      <Users className="w-3.5 h-3.5" />
                    )}
                    {gameState.currentPhaseStep === "evidence" && (
                      <CheckSquare className="w-3.5 h-3.5" />
                    )}
                    SENARYO {gameState.currentPhaseIndex + 1}: {gameState.currentPhaseStep === "document" ? "Documentation" : gameState.currentPhaseStep === "committee" ? "Committee Decision" : "Evidence Collection"}
                  </div>

                  {showQuickStart && (
                     <div className="bg-white text-black p-3 rounded-xl comic-border comic-shadow mb-4 relative z-50 w-max border border-vp-teal/30 animate-pulse">
                       <div className="absolute -top-1.5 left-4 w-3 h-3 bg-white transform rotate-45 border-t border-l border-vp-teal/30"></div>
                       <div className="flex justify-between items-start mb-1">
                         <strong className="text-vp-teal tracking-wider uppercase font-comic tracking-wider text-base mr-4">Phase Progress</strong>
                         <button onClick={() => setDismissedQuickStart(true)} className="text-black  hover:text-vp-teal"><X size={12} /></button>
                       </div>
                       Follow the instructions and choose the best approach for this step.
                     </div>
                  )}

                  <h2 className="comic-title text-2xl md:text-3xl font-extrabold text-black mb-4 leading-tight tracking-tight">
                    {t(currentPhase.title)}
                  </h2>
                  <p className="text-black  text-base md:text-lg mb-4 leading-relaxed font-medium">
                    {t(currentPhase.description)}
                  </p>

                  <div className="bg-white comic-border p-3.5 rounded-xl comic-border flex items-start space-x-3 mb-8 shadow-inner">
                    <p className="text-base text-black  font-comic tracking-wider italic">
                      <span className=" text-vp-teal inline-block mr-2 uppercase not-italic tracking-wider">
                        
                                                                              CONTEXT:
                                                                            </span>
                      {currentPhase.clauseContext}
                    </p>
                  </div>

                  {/* Step Specific View */}
                  {gameState.currentPhaseStep === "document" && (
                    <DocumentView
                      draft={currentPhase.documentDraft}
                      phaseIndex={gameState.currentPhaseIndex}
                      onDecision={handleDecision}
                      letters={letters}
                      clauseContext={currentPhase.clauseContext}
                      companyName={gameState.companyName}
                      playerName={gameState.playerName}
                      showQuickStart={showQuickStart}
                      dismissQuickStart={() => setDismissedQuickStart(true)}
                    />
                  )}
                  {gameState.currentPhaseStep === "committee" && (
                    <CommitteeView
                      meeting={currentPhase.committeeMeeting}
                      onDecision={handleDecision}
                      letters={letters}
                      companyName={gameState.companyName}
                      playerName={gameState.playerName}
                    />
                  )}
                  {gameState.currentPhaseStep === "evidence" && (
                    <EvidenceView
                      evidence={currentPhase.evidenceCollection}
                      onDecision={handleDecision}
                      letters={letters}
                      companyName={gameState.companyName}
                      playerName={gameState.playerName}
                    />
                  )}
                </motion.div>
              ) : gameState.isAuditPart &&
                !gameState.isGameOver &&
                gameState.currentAuditQuestion ? (
                <motion.div
                  key="auditpart"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col flex-1"
                >
                  <div className="inline-flex items-center gap-2 bg-vp-orange/10 text-vp-orange text-base  px-2 py-1 rounded-xl comic-border border border-vp-orange/20 mb-4 w-max uppercase tracking-wider font-comic tracking-wider">
                    <AlertTriangle className="w-3 h-3 text-vp-orange" />
                    
                                                                      On-Site Audit Q{gameState.auditQuestionsAnswered + 1}
                  </div>

                  <h2 className="comic-title text-2xl md:text-3xl font-extrabold text-black mb-4 leading-tight tracking-tight">
                    
                                                                      Independent Auditor Inquiry
                                                                    </h2>
                  <p className="text-black  text-base md:text-lg mb-6 leading-relaxed">
                    {t(gameState.currentAuditQuestion.question)}
                  </p>

                  <div className="bg-white comic-border p-3.5 rounded-xl comic-border flex items-start space-x-3 mb-8">
                    <p className="text-base text-vp-teal/80 font-comic tracking-wider italic">
                      <span className=" text-black  inline-block mr-2 uppercase not-italic tracking-wider">
                        {gameState.currentAuditQuestion.annexRef}
                      </span>
                    </p>
                  </div>

                  {/* Auditor Chat */}
                  <div className="bg-white comic-border rounded-xl comic-border p-5 mb-8 comic-shadow">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-black shrink-0 bg-white  text-base comic-border comic-shadow">
                        A
                      </div>
                      <div className="bg-white comic-border rounded-xl comic-border p-4 comic-shadow w-full">
                        <div className="flex items-center justify-between mb-2 border-b-2 border-black pb-1.5">
                          <div className="font-extrabold text-base text-vp-teal font-comic tracking-wider uppercase tracking-wider">
                            
                                                                                              Auditor
                                                                                            </div>
                          <div className="text-base text-black  font-comic tracking-wider ml-4 uppercase tracking-widest font-semibold">
                            
                                                                                              NOW
                                                                                            </div>
                        </div>
                        <p className="text-base text-black  leading-relaxed min-h-6">
                          {t(gameState.currentAuditQuestion.auditorDialogue)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {gameState.currentAuditQuestion.options.map(
                      (option, index) => (
                        <DecisionButton
                          key={option.id}
                          option={option}
                          index={index}
                          letter={letters[index]}
                          companyName={gameState.companyName}
                          playerName={gameState.playerName}
                          onClick={() => handleAuditDecision(option)}
                        />
                      ),
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="gameover"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center justify-center flex-1 py-12"
                >
                  <GameOverScreen
                    metrics={gameState.metrics}
                    history={gameState.history}
                    unlockedAchievements={gameState.unlockedAchievements}
                    onRestart={restartGame}
                    companyName={gameState.companyName}
                    playerName={gameState.playerName}
                    difficulty={gameState.difficulty}
                    points={gameState.points}
                    framework={gameState.framework}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Feedback Area */}
            <div className="mt-8 pt-8 border-t-2 border-black">
              <div className="flex items-center justify-between mb-4">
                <h3 className="comic-title text-base  text-black  uppercase tracking-wider font-comic tracking-wider">
                  Audit Logs
                </h3>
                <div className="flex bg-vp-bg comic-border p-0.5 rounded-xl comic-border overflow-hidden shadow-inner">
                  <button
                    onClick={() => setLogFilter("all")}
                    className={`px-3 py-1.5 text-base  uppercase tracking-wider transition-all duration-300 rounded-xl comic-border cursor-pointer ${
                      logFilter === "all"
                        ? "bg-vp-teal text-black comic-shadow shadow-vp-teal/20"
                        : "text-black  hover:text-black hover:bg-vp-yellow"
                    }`}
                  >
                    Full History
                  </button>
                  <button
                    onClick={() => setLogFilter("alerts")}
                    className={`px-3 py-1.5 text-base  uppercase tracking-wider transition-all duration-300 rounded-xl comic-border cursor-pointer ${
                      logFilter === "alerts"
                        ? "bg-vp-red text-black comic-shadow shadow-vp-red/20"
                        : "text-black  hover:text-black hover:bg-vp-yellow"
                    }`}
                  >
                    Alerts Only
                  </button>
                </div>
              </div>
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence>
                  {gameState.history.length === 0 ? (
                    <div className="text-black  text-base italic font-comic tracking-wider py-4">
                      // No audit logs recorded yet. Awaiting decisions.
                    </div>
                  ) : (
                    [...gameState.history]
                      .reverse()
                      .filter((record) => {
                        if (logFilter === "all") return true;
                        return (
                          record.severity === "Major" ||
                          record.severity === "Minor" ||
                          record.feedback.toLowerCase().includes("non-conformit") ||
                          (record.complianceImpact ?? 0) < 0
                        );
                      })
                      .map((record, idx) => {
                        const isAlert =
                          record.severity === "Major" ||
                          record.severity === "Minor" ||
                          record.feedback.toLowerCase().includes("non-conformit") ||
                          (record.complianceImpact ?? 0) < 0;
                        return (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={`${gameState.history.length - idx}-${record.decision}`}
                            className={`border border-l-[3px] p-3 md:p-4 rounded-xl comic-border transition-all ${
                              isAlert
                                ? "bg-rose-950/20 border-vp-red/30 border-l-vp-red"
                                : "bg-emerald-950/15 border-emerald-500/20 border-l-emerald-500"
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-baseline mb-1.5 space-y-1 sm:space-y-0 sm:space-x-2">
                              <span
                                className={`${isAlert ? "text-vp-red" : "text-emerald-600"}  text-base uppercase tracking-wider font-comic tracking-wider`}
                              >
                                {isAlert ? "Audit Alert" : "Observation"}
                              </span>
                              <span className="text-base text-black  font-comic tracking-wider">
                                — {record.phaseName} [{record.decision}]
                              </span>
                            </div>
                            <p className="text-base text-black  text-black  leading-normal font-sans ">
                              "{record.feedback}"
                            </p>
                          </motion.div>
                        );
                      })
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Footer Bar: Technical References */}
      <footer className="bg-vp-bg border-t-2 border-black px-6 py-3 flex flex-col md:flex-row justify-between items-center text-base tracking-wider text-black  font-comic tracking-wider shrink-0">
        <div className="flex flex-wrap gap-2 md:space-x-6 mb-2 md:mb-0 justify-center text-black ">
          <span className="whitespace-nowrap">REFERENCE: {gameState.framework.replace('_', ' ')}</span>
          {currentPhase ? (
            <span className="whitespace-nowrap truncate max-w-[200px] md:max-w-md hidden sm:inline-block">
              CLAUSE: {currentPhase.clauseContext.substring(0, 70)}...
            </span>
          ) : (
            <span className="whitespace-nowrap">STATUS: IDLE</span>
          )}
          <span className="whitespace-nowrap text-black ">STEPS: PROD / VALIDATION</span>
        </div>
        <div className="uppercase whitespace-nowrap text-black  mt-1 md:mt-0">
          System Time: {time} | Engine: GRCP-2.0
        </div>
      </footer>
    </div>
  );
}

// Subcomponents

function DocumentView({
  draft,
  phaseIndex,
  onDecision,
  letters,
  clauseContext,
  companyName,
  playerName,
  showQuickStart,
  dismissQuickStart,
}: {
  draft: DocumentDraft;
  phaseIndex: number;
  onDecision: (o: BaseOption) => void;
  letters: string[];
  clauseContext: string;
  companyName: string;
  playerName: string;
  showQuickStart?: boolean;
  dismissQuickStart?: () => void;
}) {
  const [hoveredOptionId, setHoveredOptionId] = React.useState<string | null>(
    null,
  );
  const [activeTab, setActiveTab] = React.useState<"document" | "mitigation">("document");
  const [assessmentStatus, setAssessmentStatus] = React.useState<"idle" | "assessing" | "complete">("idle");

  const activeAnnexRef = hoveredOptionId
    ? draft.options.find((o) => o.id === hoveredOptionId)?.annexRef ||
      clauseContext
    : clauseContext;

  const handleAssessment = () => {
    setAssessmentStatus("assessing");
    setTimeout(() => setAssessmentStatus("complete"), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex border-b-2 border-black space-x-6">
        <button
          onClick={() => setActiveTab("document")}
          className={`pb-2 text-base  uppercase tracking-widest transition-colors ${
            activeTab === "document"
              ? "border-b-2 border-vp-teal text-vp-teal"
              : "text-black  hover:text-black"
          }`}
        >
          Draft Document
        </button>
        <button
          onClick={() => setActiveTab("mitigation")}
          className={`pb-2 text-base  uppercase tracking-widest transition-colors flex items-center gap-1.5 ${
            activeTab === "mitigation"
              ? "border-b-2 border-vp-orange text-vp-orange"
              : "text-black  hover:text-black"
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          Risk Mitigation
        </button>
      </div>

      {activeTab === "document" ? (
        <>
          <div className="relative">
        <div className="bg-white border border-black text-black p-0 rounded-xl comic-border comic-shadow comic-shadow font-sans relative z-10 transition-all duration-300 ease-out overflow-hidden">
          {/* DMS Header */}
          <div className="bg-yellow-300 border-b-4 border-black px-6 py-3.5 font-comic tracking-wider flex justify-between items-center text-xs">
            <div className="flex items-center space-x-4">
              <span className="text-black flex items-center gap-1.5 uppercase tracking-wide font-bold">
                <FileText className="w-4 h-4 text-black" /> CORPORATE DMS
              </span>
              <span className="text-black">|</span>
              <span className="font-comic tracking-wider text-blue-600">
                DOCUMENT-NO: ISMS-POL-00{phaseIndex + 1}
              </span>
            </div>
            <div className="flex items-center space-x-4 font-comic tracking-wider">
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-md text-xs font-bold">
                AWAITING APPROVAL
              </span>
              <span className="text-black">v1.0-Draft</span>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <h3 className="comic-title text-xl font-bold mb-6 text-center border-b border-black pb-4 text-black uppercase tracking-tight font-sans">
              {replacePlaceholders(draft.title, companyName, playerName)}
            </h3>
            <p className="text-sm leading-relaxed mb-8 whitespace-pre-wrap text-black font-medium">
              {replacePlaceholders(draft.content, companyName, playerName)}
            </p>

            {draft.codeSnippet && (
              <div className="mb-8 font-sans">
                <h4 className="comic-title text-xs font-bold text-rose-400 mb-3 uppercase tracking-wider flex items-center gap-2 font-comic tracking-wider">
                  <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />
                  Code Vulnerability Scan
                </h4>
                <div className="bg-white rounded-xl comic-border p-4 overflow-x-auto text-xs font-comic tracking-wider text-black relative border border-rose-500/30 shadow-inner">
                  <pre>
                    {draft.codeSnippet.code.split("\n").map((line, idx) => {
                      const isHighlighted =
                        draft.codeSnippet?.highlightLines?.includes(idx + 1);
                      return (
                        <div
                          key={idx}
                          className={`${isHighlighted ? "bg-rose-500/10 text-rose-300 px-2 -mx-2 border-l-2 border-rose-500 rounded" : "px-2"} py-0.5`}
                        >
                          <span className="text-gray-800 mr-4 select-none">
                            {idx + 1}
                          </span>
                          <span
                            className={isHighlighted ? "text-rose-300" : "text-black"}
                          >
                            {line}
                          </span>
                        </div>
                      );
                    })}
                  </pre>
                </div>
              </div>
            )}

            <div className="bg-rose-500/10 border-l-4 border-rose-500 p-4 font-sans flex items-start space-x-3 rounded-r-xl">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <p className="text-xs text-black italic font-medium">
                {replacePlaceholders(draft.flawHint, companyName, playerName)}
              </p>
            </div>
          </div>
        </div>

        {/* Auditor's Note Balloon */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeAnnexRef}
            initial={{ opacity: 0, y: 10, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 2 }}
            exit={{ opacity: 0, y: -10, rotate: 2 }}
            className="hidden xl:block absolute -right-5 -bottom-6 bg-white border border-cyan-500/40 p-4 rounded-xl comic-border comic-shadow max-w-[240px] z-20 text-black transform"
          >
            <div className="flex items-center space-x-2 text-xs font-bold mb-2 uppercase tracking-wider text-blue-600 font-comic tracking-wider">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Auditor's Note</span>
            </div>
            <p className="text-xs font-semibold leading-relaxed text-black">
              {hoveredOptionId
                ? "Your decision impacts the following control:"
                : "Your focus control for this step:"}{" "}
              <br />
              <span className="font-comic tracking-wider text-blue-600 bg-cyan-500/10 border border-cyan-500/20 px-1.5 py-0.5 rounded block mt-1.5 text-[10.5px] max-w-max">
                {activeAnnexRef}
              </span>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 gap-4 pt-4 relative">
        {showQuickStart && (
           <div className="absolute -top-14 right-0 z-50 bg-white text-black p-3 rounded-xl comic-border border border-cyan-500/40 comic-shadow w-64 text-xs font-medium animate-pulse">
             <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-white transform rotate-45 border-r border-b border-cyan-500/40"></div>
             <div className="flex justify-between items-start mb-1">
               <strong className="text-blue-600 tracking-wider uppercase font-comic tracking-wider text-xs">Decision Buttons</strong>
               <button onClick={dismissQuickStart} className="text-black hover:text-blue-600"><X size={12} /></button>
             </div>
             Observe the subtle dots to judge the impact of your option!
           </div>
        )}
        {draft.options.map((option, index) => (
          <div
            key={option.id}
            onMouseEnter={() => setHoveredOptionId(option.id)}
            onMouseLeave={() => setHoveredOptionId(null)}
          >
            <DecisionButton
              option={option}
              index={index}
              letter={letters[index]}
              companyName={companyName}
              playerName={playerName}
              onClick={() => onDecision(option)}
            />
          </div>
        ))}
      </div>
        </>
      ) : (
        <div className="bg-white text-black p-6 md:p-8 rounded-xl comic-border comic-shadow comic-shadow border border-black">
          <h3 className="comic-title text-lg font-bold mb-4 text-black uppercase tracking-tight flex items-center gap-3">
            <Zap className="w-6 h-6 text-amber-400" />
            Rapid Impact Assessment
          </h3>
          <p className="text-xs text-black mb-6 leading-relaxed">
            Evaluate the vulnerabilities identified in the current phase document. Run a rapid assessment to prioritize risks before making a decision.
          </p>
          
          <div className="bg-rose-200 border-4 border-black rounded-xl comic-border p-6 mb-6 comic-shadow">
            <h4 className="comic-title text-xs font-bold text-black mb-4 flex items-center gap-2 font-comic tracking-wider uppercase">
              <Activity className="w-4 h-4 text-blue-600" />
              Target Context
            </h4>
            <div className="text-xs font-comic tracking-wider text-black bg-white p-3 rounded-xl comic-border border border-black mb-4 whitespace-pre-wrap">
              {draft.flawHint ? replacePlaceholders(draft.flawHint, companyName, playerName) : "No specific vulnerabilities logged for the current draft."}
            </div>
            
            {assessmentStatus === "idle" && (
              <button
                onClick={handleAssessment}
                className="comic-button flex items-center justify-center px-4 py-2 text-sm gap-1.5"
              >
                <Search className="w-4 h-4" />
                Run Assessment
              </button>
            )}
            
            {assessmentStatus === "assessing" && (
              <div className="flex flex-col items-center justify-center py-6 space-y-4">
                <div className="w-8 h-8 rounded-full border-t-2 border-amber-400 animate-spin"></div>
                <p className="text-xs font-comic tracking-wider text-amber-400 animate-pulse">ANALYZING IMPACT VECTORS...</p>
              </div>
            )}
            
            {assessmentStatus === "complete" && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-center bg-rose-500/10 p-3 rounded-xl comic-border border border-rose-500/20">
                  <span className="text-xs font-comic tracking-wider text-rose-400 font-bold">CONFIDENTIALITY RISK</span>
                  <span className="text-xs font-bold text-rose-400 font-comic tracking-wider">HIGH</span>
                </div>
                <div className="flex justify-between items-center bg-amber-500/10 p-3 rounded-xl comic-border border border-amber-500/20">
                  <span className="text-xs font-comic tracking-wider text-amber-400 font-bold">INTEGRITY RISK</span>
                  <span className="text-xs font-bold text-amber-400 font-comic tracking-wider">MEDIUM</span>
                </div>
                <div className="flex justify-between items-center bg-cyan-500/10 p-3 rounded-xl comic-border border border-cyan-500/20">
                  <span className="text-xs font-comic tracking-wider text-blue-600 font-bold">AVAILABILITY RISK</span>
                  <span className="text-xs font-bold text-blue-600 font-comic tracking-wider">LOW</span>
                </div>
                <p className="text-xs text-black italic mt-4 text-center">
                  Assessment results are informational and do not directly change game score. Return to Draft Document to make your decision.
                </p>
                <button
                  onClick={() => setActiveTab("document")}
                  className="comic-button flex items-center justify-center px-6 py-3 text-lg"
                >
                  Return to Document
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function CommitteeView({
  meeting,
  onDecision,
  letters,
  companyName,
  playerName,
}: {
  meeting: CommitteeMeeting;
  onDecision: (o: BaseOption) => void;
  letters: string[];
  companyName: string;
  playerName: string;
}) {
  const [boardStarted, setBoardStarted] = React.useState(false);

  if (!boardStarted) {
    return (
      <div className="bg-white border border-black p-8 rounded-xl comic-border comic-shadow relative overflow-hidden comic-shadow">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white border border-black rounded-xl comic-border comic-shadow mb-6 text-blue-600 comic-shadow">
            <Users className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="comic-title text-2xl font-bold text-black mb-3 tracking-tight">
            Management Review Board
          </h2>
          <p className="text-black text-sm mb-8 max-w-lg mx-auto leading-relaxed font-medium">
            The document draft has been processed into the system. However, it requires discussion with committee members prior to publication. Please select a manager to address any objections and initiate the discussion.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {meeting.dialogues.map((dialogue) => (
              <button
                key={dialogue.id}
                onClick={() => setBoardStarted(true)}
                className="flex flex-col items-center group transition-all duration-300 hover:scale-[1.03] bg-white border border-black p-5 rounded-xl comic-border comic-shadow hover:border-cyan-500/40 hover:shadow-cyan-500/10 min-w-[150px] cursor-pointer"
              >
                <div
                  className={`w-16 h-16 ${dialogue.avatarColor || "bg-cyan-500/20"} rounded-full flex items-center justify-center border-2 border-black mb-3 relative`}
                >
                  <span className="text-black text-2xl font-bold">
                    {dialogue.name.charAt(0)}
                  </span>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-rose-500 border border-black rounded-full flex items-center justify-center shadow">
                    <AlertTriangle className="w-3.5 h-3.5 text-slate-950" />
                  </div>
                </div>
                <span className="text-sm font-bold text-black mb-1 group-hover:text-blue-600 transition-colors">
                  {dialogue.name}
                </span>
                <span className="text-[10px] text-black uppercase tracking-widest font-comic tracking-wider text-center font-bold">
                  {dialogue.role}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-black comic-shadow relative p-6 md:p-8 rounded-xl comic-border comic-shadow text-black">
        <div className="absolute top-4 right-4 bg-emerald-200 border-2 border-black text-blue-600 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-2 uppercase tracking-wider font-comic tracking-wider">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          MRB ACTIVE
        </div>
        <h3 className="comic-title text-sm font-bold text-black uppercase tracking-wider mb-8 flex items-center space-x-3 pb-4 border-b border-black font-comic tracking-wider">
          <MessageCircle className="w-5 h-5 text-blue-600" />
          <span>
            Agenda:{" "}
            {replacePlaceholders(meeting.topic, companyName, playerName)}
          </span>
        </h3>

        <div className="space-y-8">
          {meeting.dialogues.map((dialogue) => (
            <div key={dialogue.id} className="flex space-x-4 md:space-x-6">
              <div
                className={`w-12 h-12 md:w-14 md:h-14 ${dialogue.avatarColor || "bg-cyan-500/20"} rounded-full flex items-center justify-center shrink-0 border-2 border-black comic-shadow`}
              >
                <span className="text-black text-lg font-bold">
                  {dialogue.name.charAt(0)}
                </span>
              </div>
              <div className="flex-1 bg-white p-5 md:p-6 rounded-r-2xl rounded-bl-2xl border border-black shadow-inner relative">
                <div className="absolute w-3 h-3 bg-white border-b border-l border-black transform rotate-45 -left-[7px] top-[18px]"></div>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-3 border-b border-black pb-2">
                  <div className="flex items-baseline space-x-2.5">
                    <span className="text-sm md:text-base font-bold text-black">
                      {dialogue.name}
                    </span>
                    <span className="text-xs text-black font-comic tracking-wider uppercase tracking-wider">
                      {dialogue.role}
                    </span>
                  </div>
                </div>
                <p className="text-xs md:text-sm text-black leading-relaxed font-medium">
                  {replacePlaceholders(dialogue.text, companyName, playerName)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 pt-2">
        <div className="text-xs font-bold text-blue-600 mb-1.5 uppercase tracking-wider px-1 font-comic tracking-wider">
          Awaiting Committee Decision
        </div>
        {meeting.options.map((option, index) => (
          <DecisionButton
            key={option.id}
            option={option}
            index={index}
            letter={letters[index]}
            companyName={companyName}
            playerName={playerName}
            onClick={() => onDecision(option)}
          />
        ))}
      </div>
    </div>
  );
}

function EvidenceView({
  evidence,
  onDecision,
  letters,
  companyName,
  playerName,
}: {
  evidence: EvidenceCollection;
  onDecision: (o: BaseOption) => void;
  letters: string[];
  companyName: string;
  playerName: string;
}) {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-black p-6 rounded-xl comic-border comic-shadow text-center comic-shadow relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-500" />
        <h3 className="comic-title text-base md:text-lg font-bold text-black mb-2 leading-relaxed tracking-tight">
          {replacePlaceholders(evidence.question, companyName, playerName)}
        </h3>
        <p className="text-xs text-blue-600 font-bold uppercase tracking-wider font-comic tracking-wider">
          Select valid evidence for auditor submission.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {evidence.options.map((option, index) => (
          <DecisionButton
            key={option.id}
            option={option}
            index={index}
            letter={letters[index]}
            companyName={companyName}
            playerName={playerName}
            onClick={() => onDecision(option)}
          />
        ))}
      </div>
    </div>
  );
}

function DecisionButton({
  option,
  index,
  letter,
  companyName,
  playerName,
  onClick,
}: {
  key?: string | number;
  option: BaseOption;
  index: number;
  letter: string;
  companyName: string;
  playerName: string;
  onClick: () => void;
}) {
  const getColors = (idx: number) => {
    const colors = [
      {
        border: "hover:border-sky-500/50 hover:shadow-sky-500/10",
        bgBadge: "bg-sky-500/10 border border-sky-500/30",
        textBadge: "text-sky-400",
      },
      {
        border: "hover:border-violet-500/50 hover:shadow-violet-500/10",
        bgBadge: "bg-violet-500/10 border border-violet-500/30",
        textBadge: "text-violet-400",
      },
      {
        border: "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
        bgBadge: "bg-emerald-500/10 border border-emerald-500/30",
        textBadge: "text-emerald-600",
      },
    ];
    return colors[idx % colors.length];
  };

  const styles = getColors(index);

  return (
    <motion.button
      whileHover={{ scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={`flex items-start p-4 bg-white hover:bg-white/90 border border-black ${styles.border} text-left transition-all duration-200 group rounded-xl comic-border comic-shadow cursor-pointer`}
    >
      <div
        className={`${styles.bgBadge} ${styles.textBadge} p-2 rounded-xl comic-border mr-4 mt-0.5 font-comic tracking-wider text-sm font-bold shrink-0 flex items-center justify-center w-8 h-8 group-hover:scale-110 transition-transform`}
      >
        {letter}
      </div>
      <div>
        <h4 className="comic-title text-black group-hover:text-cyan-300 transition-colors duration-200 text-sm font-bold">
          {replacePlaceholders(option.title, companyName, playerName)}
        </h4>
        <p className="text-xs text-black leading-relaxed font-medium mt-1">
          {replacePlaceholders(
            option.description || option.title,
            companyName,
            playerName,
          )}
        </p>
        {(option.impacts?.performance !== 0 || option.impacts?.cultureAgility !== 0 || option.impacts?.integrity !== 0) && (
          <div className="flex gap-2 mt-3 flex-wrap">
            {option.impacts?.performance !== 0 && (
              <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-wider font-comic tracking-wider px-2 py-0.5 rounded-full bg-white border border-black text-black font-bold">
                 <div className={`w-1.5 h-1.5 rounded-full ${option.impacts.performance > 0 ? "bg-emerald-500" : "bg-rose-500"}`} />
                 Performance Target
              </div>
            )}
            {option.impacts?.cultureAgility !== 0 && (
              <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-wider font-comic tracking-wider px-2 py-0.5 rounded-full bg-white border border-black text-black font-bold">
                 <div className={`w-1.5 h-1.5 rounded-full ${option.impacts.cultureAgility > 0 ? "bg-emerald-500" : "bg-rose-500"}`} />
                 Culture & Agility
              </div>
            )}
            {option.impacts?.integrity !== 0 && (
              <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-wider font-comic tracking-wider px-2 py-0.5 rounded-full bg-white border border-black text-black font-bold">
                 <div className={`w-1.5 h-1.5 rounded-full ${option.impacts.integrity > 0 ? "bg-emerald-500" : "bg-rose-500"}`} />
                 Compliance / P. Perf.
              </div>
            )}
          </div>
        )}
      </div>
    </motion.button>
  );
}

function RiskEventView({
  event,
  onDecision,
  letters,
  companyName,
  playerName,
}: {
  event: RiskEvent;
  onDecision: (o: BaseOption) => void;
  letters: string[];
  companyName: string;
  playerName: string;
}) {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-rose-500/40 p-6 md:p-8 rounded-xl comic-border comic-shadow comic-shadow relative overflow-hidden text-black">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute top-4 right-4 bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2 uppercase tracking-wider font-comic tracking-wider shadow">
          <Zap className="w-3.5 h-3.5 text-rose-400" />
          EMERGENCY INCIDENT
        </div>

        <h3 className="comic-title text-xl md:text-2xl font-bold text-black mb-4 mt-2 pr-24 leading-tight tracking-tight">
          {replacePlaceholders(event.title, companyName, playerName)}
        </h3>

        <p className="text-black text-sm md:text-base leading-relaxed mb-6 font-medium">
          {replacePlaceholders(event.description, companyName, playerName)}
        </p>

        <div className="grid grid-cols-1 gap-4 pt-4 border-t border-black">
          <div className="text-xs font-bold text-rose-400 uppercase tracking-widest px-1 mb-2 font-comic tracking-wider">
            Expedite Decision
          </div>
          {event.options.map((option, index) => (
            <motion.button
              whileHover={{ scale: 1.01, y: -2 }}
              whileTap={{ scale: 0.99 }}
              key={option.id}
              onClick={() => onDecision(option)}
              className="flex items-start p-4 bg-white hover:bg-white/80 border border-black hover:border-rose-500/40 text-left transition-all duration-200 group rounded-xl comic-border comic-shadow cursor-pointer"
            >
              <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 p-2 mr-4 mt-0.5 font-comic tracking-wider text-sm font-bold shrink-0 flex items-center justify-center w-8 h-8 rounded-xl comic-border group-hover:scale-110 transition-transform">
                {letters[index]}
              </div>
              <div className="flex-1">
                <h4 className="comic-title font-bold text-black mb-1 group-hover:text-rose-300 transition-colors duration-200 text-sm font-comic tracking-wider uppercase tracking-wider">
                  {option.title}
                </h4>
                <p className="text-xs text-black leading-relaxed">
                  {option.description}
                </p>
                {(option.impacts?.performance !== 0 || option.impacts?.cultureAgility !== 0 || option.impacts?.integrity !== 0) && (
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {option.impacts?.performance !== 0 && (
                      <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-wider font-comic tracking-wider px-2 py-0.5 rounded-full bg-white border border-black text-black">
                         <div className={`w-1.5 h-1.5 rounded-full ${option.impacts.performance > 0 ? "bg-emerald-500" : "bg-rose-500"}`} />
                         Performance Target
                      </div>
                    )}
                    {option.impacts?.cultureAgility !== 0 && (
                      <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-wider font-comic tracking-wider px-2 py-0.5 rounded-full bg-white border border-black text-black">
                         <div className={`w-1.5 h-1.5 rounded-full ${option.impacts.cultureAgility > 0 ? "bg-emerald-500" : "bg-rose-500"}`} />
                         Culture & Agility
                      </div>
                    )}
                    {option.impacts?.integrity !== 0 && (
                      <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-wider font-comic tracking-wider px-2 py-0.5 rounded-full bg-white border border-black text-black">
                         <div className={`w-1.5 h-1.5 rounded-full ${option.impacts.integrity > 0 ? "bg-emerald-500" : "bg-rose-500"}`} />
                         Compliance
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

function AnnexControlsPanel({ gameState }: { gameState: GameState }) {
  const FD = getFrameworkData(gameState.framework);
  const [openPhaseId, setOpenPhaseId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!gameState.isGameOver && !gameState.isAuditPart) {
      setOpenPhaseId(FD.PHASES[gameState.currentPhaseIndex]?.id || null);
    }
  }, [gameState.currentPhaseIndex, gameState.isGameOver, gameState.isAuditPart, FD.PHASES]);

  return (
    <div className="flex flex-col space-y-2 pt-2 pb-6 px-1">
      {FD.PHASES.slice(0, gameState.currentPhaseIndex + 1).map((phase, idx) => {
        const isCurrent = idx === gameState.currentPhaseIndex && !gameState.isGameOver && !gameState.isAuditPart;
        const isPast = idx < gameState.currentPhaseIndex || gameState.isGameOver || gameState.isAuditPart;
        const isOpen = openPhaseId === phase.id;

        return (
          <div
            key={phase.id}
            className={`rounded-xl comic-border border transition-all duration-300 overflow-hidden ${
              isCurrent
                ? "bg-vp-teal/5 border-vp-teal/30 comic-shadow"
                : isPast
                  ? "bg-emerald-500/5 border-emerald-500/20"
                  : "bg-vp-bg border-vp-dark/10 opacity-70 hover:opacity-100"
            }`}
          >
            <button
              onClick={() => setOpenPhaseId(isOpen ? null : phase.id)}
              className="comic-button flex items-center justify-center px-6 py-3 text-lg"
            >
              <div className="flex items-center gap-3 pr-2">
                {isPast ? (
                  <CheckCircle className="w-4 h-4 shrink-0 text-emerald-500" />
                ) : isCurrent ? (
                  <div className="w-2 h-2 shrink-0 ml-1 rounded-full bg-vp-teal shadow-[0_0_8px_rgba(20,184,166,0.8)]" />
                ) : (
                  <div className="w-2 h-2 shrink-0 ml-1 rounded-full bg-vp-dark/20" />
                )}
                <div>
                  <h4
                    className={`text-base  font-comic tracking-wider tracking-tight ${
                      isCurrent ? "text-vp-teal" : isPast ? "text-emerald-700/80" : "text-black "
                    }`}
                  >
                    {phase.name.split(":")[1]?.trim() || phase.name}
                  </h4>
                </div>
              </div>
              {isOpen ? (
                <ChevronUp className="w-4 h-4 shrink-0 text-black " />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0 text-black " />
              )}
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-3 pb-3 pt-1 border-t-2 border-black"
                >
                  <p className="text-base  text-black mt-2 leading-snug">
                    {phase.title}
                  </p>
                  <p className="text-base text-black  mt-2 leading-relaxed">
                    {phase.clauseContext}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function AuditProgressMap({ gameState }: { gameState: GameState }) {
  const FD = getFrameworkData(gameState.framework);
  const currentPhaseRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentPhaseRef.current) {
      currentPhaseRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [gameState.currentPhaseIndex, gameState.isAuditPart]);

  return (
    <div className="flex flex-col space-y-0 relative py-4">
      {/* Background trunk line */}
      <div className="absolute left-[30px] top-8 bottom-8 w-[2px] bg-white z-0" />

      {FD.PHASES.slice(0, gameState.currentPhaseIndex + 1).map((phase, idx) => {
        const isCurrentPhase =
          idx === gameState.currentPhaseIndex &&
          !gameState.isGameOver &&
          !gameState.isAuditPart;
        const isPastPhase =
          idx < gameState.currentPhaseIndex ||
          gameState.isGameOver ||
          gameState.isAuditPart;

        return (
          <div
            key={phase.id}
            className="relative z-10 flex flex-col mb-4"
            ref={isCurrentPhase ? currentPhaseRef : null}
          >
            <div className="flex items-center group">
              <div
                className={`w-10 h-10 rounded-full border-[3px] flex items-center justify-center shrink-0 ml-2.5 transition-all duration-300 ${
                  isPastPhase
                    ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-450"
                    : isCurrentPhase
                      ? "bg-vp-teal border-vp-teal text-black shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                      : "bg-vp-bg border-vp-dark/20 text-black "
                }`}
              >
                {isPastPhase ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                ) : (
                  <span className="text-base font-comic tracking-wider ">{idx + 1}</span>
                )}
              </div>
              <div
                className={`ml-4 text-base  uppercase tracking-wider leading-snug w-full transition-colors ${isCurrentPhase ? "text-black font-extrabold" : isPastPhase ? "text-black  line-through decoration-emerald-500/20" : "text-black  font-medium"}`}
              >
                <div>{phase.name.split(":")[0]}</div>
                {(isCurrentPhase || isPastPhase) && (
                  <div className="mt-2 flex h-3 w-32 comic-border bg-white">
                    {STEPS.map((step, stepIdx) => {
                       const isActive = isCurrentPhase && stepIdx === STEPS.indexOf(gameState.currentPhaseStep as any);
                       const isDone = isPastPhase || (isCurrentPhase && stepIdx < STEPS.indexOf(gameState.currentPhaseStep as any));
                       
                       return (
                         <div key={step} className={`flex-1 h-full border-r-2 border-black last:border-r-0 ${isDone ? "bg-vp-teal" : isActive ? "bg-vp-yellow animate-pulse" : "bg-transparent"}`} />
                       );
                    })}
                  </div>
                )}
              </div>
            </div>

            <AnimatePresence>
              {isCurrentPhase && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="ml-7 pl-7 border-l-2 border-vp-dark/20 mt-3 mb-1 space-y-4 overflow-hidden relative"
                >
                  {[
                    {
                      id: "document",
                      icon: <FileText className="w-4 h-4" />,
                      label: "Document",
                    },
                    {
                      id: "committee",
                      icon: <Users className="w-4 h-4" />,
                      label: "Committee",
                    },
                    {
                      id: "evidence",
                      icon: <CheckSquare className="w-4 h-4" />,
                      label: "Evidence",
                    },
                  ].map((step) => {
                    const isActiveIndex = STEPS.indexOf(
                      gameState.currentPhaseStep,
                    );
                    const thisIndex = STEPS.indexOf(step.id as any);
                    const isStepActive = isActiveIndex === thisIndex;
                    const isStepDone = thisIndex < isActiveIndex;

                    return (
                      <div key={step.id} className="flex items-center relative">
                        {/* Branching line */}
                        <div
                          className= {`absolute -left-7 w-7 border-t-2 ${isStepDone || isStepActive ? "border-vp-dark/15" : "border-vp-dark/10"} top-1/2 -mt-[1px] -z-10`}
                        />

                        <div
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
                            isStepDone
                              ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-600"
                              : isStepActive
                                ? "bg-indigo-505/20 border-vp-teal text-vp-teal/80 shadow-[0_0_10px_rgba(99,102,241,0.3)]"
                                : "bg-vp-bg border-vp-dark/20 text-black "
                          }`}
                        >
                          {isStepDone ? (
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                          ) : (
                            step.icon
                          )}
                        </div>
                        <span
                          className={`ml-3 text-base  uppercase tracking-wider ${
                            isStepDone
                              ? "text-black  line-through"
                              : isStepActive
                                ? "text-vp-teal/80 font-extrabold"
                                : "text-black "
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      {/* Audit Node */}
      <div className="relative z-10 flex flex-col mt-6">
        <div className="flex items-center">
          <div
            className={`w-12 h-12 rounded-full border-[3px] flex items-center justify-center shrink-0 ml-1.5 transition-colors duration-300 ${
              gameState.isGameOver && gameState.isAuditPart
                ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-600"
                : gameState.isAuditPart && !gameState.isGameOver
                  ? "bg-vp-orange/20 border-vp-orange text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                  : "bg-vp-bg border-vp-dark/20 text-black "
            }`}
          >
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div
            className={`ml-4 text-[13px] font-black uppercase tracking-widest ${
              gameState.isGameOver && gameState.isAuditPart
                ? "text-emerald-600"
                : gameState.isAuditPart
                  ? "text-vp-orange"
                  : "text-black "
            }`}
          >
            
                                  On-Site Audit
                                </div>
        </div>

        <AnimatePresence>
          {gameState.isAuditPart && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="ml-[34px] pl-[34px] border-l-2 border-vp-dark/20 mt-4 space-y-4 overflow-hidden relative"
            >
              {[0, 1, 2].map((qIdx) => {
                const isDone = qIdx < gameState.auditQuestionsAnswered;
                const isActive =
                  qIdx === gameState.auditQuestionsAnswered &&
                  !gameState.isGameOver;
                return (
                  <div
                    key={`audit-q-${qIdx}`}
                    className="flex items-center relative"
                  >
                    <div
                      className= {`absolute -left-[34px] w-[34px] border-t-2 ${isDone || isActive ? "border-vp-orange/40" : "border-vp-dark/10"} top-1/2 -mt-[1px] -z-10`}
                    />

                    <div
                      className={`w-7 h-7 rounded-xl comic-border border-2 flex items-center justify-center shrink-0 rotate-45 transition-all duration-200 ${
                        isDone
                          ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-600"
                          : isActive
                            ? "bg-amber-550/20 border-vp-orange text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                            : "bg-vp-bg border-vp-dark/20 text-black "
                      }`}
                    >
                      <span className="-rotate-45 text-base ">
                        {isDone ? "✓" : `Q${qIdx + 1}`}
                      </span>
                    </div>
                    <span
                      className={`ml-4 text-base  uppercase tracking-wider ${
                        isDone
                          ? "text-black  line-through"
                          : isActive
                            ? "text-amber-300 font-extrabold"
                            : "text-black "
                      }`}
                    >
                      {isDone
                        ? "Completed"
                        : isActive
                          ? "Under Review"
                          : "Bekleniyor"}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const getSatisfactionScore = (
  role: "juri" | "britta" | "santiago",
  metrics: Metrics,
) => {
  let score = 50; // Starting baseline

  const { performance, cultureAgility, integrity } = metrics;

  if (role === "juri") {
    score += (performance / ISO_DATA.INITIAL_PERFORMANCE) * 20;
    score += cultureAgility > 60 ? 10 : -10;
    score -= integrity > 80 ? 10 : 0;
  } else if (role === "britta") {
    score += integrity - 50;
  } else if (role === "santiago") {
    score += (cultureAgility - 50) * 1.5;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
};

function MetricsTrendModal({
  onClose,
  history,
  framework,
}: {
  onClose: () => void;
  history: GameState["history"];
  framework: GameState["framework"];
}) {
  const data = [
    {
      name: "Initiation",
      integrity: ISO_DATA.INITIAL_INTEGRITY,
      cultureAgility: ISO_DATA.INITIAL_CULTURE_AGILITY,
    },
    ...history
      .filter((h) => h.currentMetrics)
      .map((h, i) => ({
        name: `${i + 1}. Decision`,
        fullName: h.phaseName,
        decision: h.decision,
        integrity: h.currentMetrics?.integrity,
        cultureAgility: h.currentMetrics?.cultureAgility,
      })),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white backdrop-blur-md">
      <div className="bg-white border border-black rounded-xl comic-border comic-shadow comic-shadow w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-5 border-b border-black bg-white">
          <div className="flex items-center space-x-2">
            <BarChart2 className="w-5 h-5 text-blue-600" />
            <h2 className="comic-title text-sm font-bold text-black tracking-wider uppercase font-comic tracking-wider">
              Performance Trend
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-black hover:text-black transition-colors duration-200 rounded-lg hover:bg-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 text-black">
          <p className="text-xs text-black mb-6 leading-relaxed">
            Displays the historical impact of your decisions on Compliance and Employee Morale.
          </p>

          <div className="h-96 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255, 255, 255, 0.08)"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  stroke="#64748b"
                  tick={{ fontSize: 10, fill: "#94a3b8" }}
                  tickMargin={10}
                />
                <YAxis
                  stroke="#64748b"
                  tick={{ fontSize: 10, fill: "#94a3b8" }}
                  domain={[0, 100]}
                />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    borderColor: "rgba(255, 255, 255, 0.1)",
                    borderRadius: "12px",
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.5)",
                  }}
                  itemStyle={{ fontSize: 12 }}
                  labelStyle={{
                    color: "#f8fafc",
                    fontSize: 13,
                    fontWeight: "bold",
                    marginBottom: "8px",
                  }}
                  formatter={(value: number, name: string) => [
                    `${value}%`,
                    name === "integrity" ? (framework === 'OCEG_GRCP' ? 'P. Performance' : 'Compliance') : (name === 'cultureAgility' ? 'Culture & Agility' : name),
                  ]}
                  labelFormatter={(label, payload) => {
                    if (payload && payload.length > 0) {
                      const data = payload[0].payload;
                      return data.fullName ? `${data.fullName}` : label;
                    }
                    return label;
                  }}
                />
                <Legend
                  wrapperStyle={{ paddingTop: "20px", fontSize: "12px" }}
                />
                <Line
                  type="monotone"
                  dataKey="integrity"
                  name={framework === 'OCEG_GRCP' ? 'P. Performance' : 'Compliance'}
                  stroke="#06b6d4"
                  strokeWidth={3}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="cultureAgility"
                  name="Culture & Agility"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoleInsightsModal({
  onClose,
  gameState,
}: {
  onClose: () => void;
  gameState: GameState;
}) {
  const roles = [
    {
      id: "juri",
      name: "Jury (CTO)",
      focus: "Technology & Infrastructure",
      annexes: [
        "Annex A.8 (Technological Controls)",
        "Annex A.5 (Technical Policies)",
      ],
      description:
        "Prioritizes process efficiency and automation. Resists stringent security protocols that could impair the developer experience.",
      score: getSatisfactionScore("juri", gameState.metrics),
      color: "blue",
    },
    {
      id: "britta",
      name: "Britta (HR & Legal)",
      focus: "Human Resources & Compliance",
      annexes: [
        "Annex A.6 (Human Resources Security)",
        "Annex A.7 (Physical Security)",
        "Annex A.5 (Policies)",
      ],
      description:
        "Requires all operations to be legally compliant and meticulously documented. Training, Non-Disclosure Agreement processes, and awareness initiatives are paramount priorities.",
      score: getSatisfactionScore("britta", gameState.metrics),
      color: "emerald",
    },
    {
      id: "santiago",
      name: "Santiago (Project & Product)",
      focus: "Speed & Delivery",
      annexes: ["Operational Efficiency", "Customer Expectations"],
      description:
        "Ensures security measures do not impede product delivery. Aims to maintain high team morale and provide features to clients punctually.",
      score: getSatisfactionScore("santiago", gameState.metrics),
      color: "amber",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="bg-white comic-border rounded-xl comic-border comic-shadow shadow-vp-dark/80 w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-4 border-b-2 border-black bg-white">
          <div className="flex items-center space-x-2">
            <Info className="w-5 h-5 text-vp-teal" />
            <h2 className="comic-title text-lg  text-black tracking-wider font-comic tracking-wider">
              
                                        Stakeholder Analysis (Stakeholder Insights)
                                      </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-black  hover:text-black transition-colors duration-300 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <p className="text-base text-black  mb-6 leading-relaxed font-sans ">
            
                                  Key stakeholders' expectations regarding framework implementation within your organization and their current perspectives on your decisions (Satisfaction Score).
                                </p>

          <div className="space-y-6">
            {roles.map((role) => (
              <div
                key={role.id}
                className="bg-white comic-border rounded-xl comic-border p-5 relative overflow-hidden flex flex-col md:flex-row gap-6 items-start shadow-inner"
              >
                {/* Left Side: Info */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`bg-${role.color}-500/20 p-2 rounded-full border border-${role.color}-500/30`}
                    >
                      <Users className= {`w-5 h-5 text-${role.color}-400`} />
                    </div>
                    <div>
                      <h3 className="comic-title  text-black text-lg">
                        {role.name}
                      </h3>
                      <p
                        className= {`text-base text-${role.color}-400 font-comic tracking-wider tracking-widest uppercase`}
                      >
                        {role.focus}
                      </p>
                    </div>
                  </div>

                  <p className="text-base text-black  leading-relaxed">
                    {role.description}
                  </p>

                  <div className="pt-2">
                    <span className="text-base text-black  uppercase tracking-widest  block mb-1 font-comic tracking-wider">
                      
                                                      Relevant Framework References
                                                    </span>
                    <div className="flex flex-wrap gap-2">
                      {role.annexes.map((annex, i) => (
                        <span
                          key={i}
                          className="bg-white comic-border text-black  text-base px-2.5 py-1 rounded-md font-comic tracking-wider"
                        >
                          {annex}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side: Satisfaction Meter */}
                <div className="w-full md:w-48 shrink-0 bg-white comic-border rounded-xl comic-border p-4 flex flex-col items-center justify-center">
                  <span className="text-base text-black  uppercase tracking-wider mb-2  text-center font-comic tracking-wider">
                    Memnuniyet
                  </span>
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    {/* Circle Background */}
                    <svg
                      className="w-full h-full transform -rotate-90"
                      viewBox="0 0 36 36"
                    >
                      <path
                        className="text-black "
                        strokeWidth="3"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className= {`text-${role.color}-500`}
                        strokeDasharray= {`${role.score}, 100`}
                        strokeWidth="3"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute text-xl font-comic tracking-wider  text-black">
                      {role.score}
                    </div>
                  </div>
                  <span className="text-base text-black  mt-2 text-center leading-tight font-comic tracking-wider">
                    
                                                Impact of Your Decisions on This Role
                                              </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function OnboardingTour({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Welcome",
      description:
        "Welcome to Master of Risk! This brief tour will help you understand the fundamental dynamics of the simulation.",
      icon: <Info className="w-8 h-8 text-vp-teal" />,
    },
    {
      title: "Operational Metrics",
      description:
        "The left panel displays your organization's Performance Target, Culture & Agility, and Compliance metrics. Your decisions will necessitate balancing these three key performance indicators. Achieving 100% integrity/performance must be accomplished without depleting your performance or compromising employee morale.",
      icon: <BarChart2 className="w-8 h-8 text-vp-teal" />,
    },
    {
      title: "Annexes Control Panel",
      description:
        "From the 'Controls' tab in the left panel, you can monitor the completion status of items within the relevant Framework Annex. The progress map will elucidate how your decisions impact specific control objectives.",
      icon: <ShieldCheck className="w-8 h-8 text-vp-teal" />,
    },
    {
      title: "Decision-Making & Audit",
      description:
        "In each phase, you will draft documentation, undergo committee evaluations, and submit evidence to the Auditor. Occasionally, you will encounter risk incidents. We wish you success!",
      icon: <CheckSquare className="w-8 h-8 text-vp-teal" />,
    },
  ];

  const currentStep = steps[step];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        className="bg-white comic-border comic-shadow rounded-xl comic-border w-full max-w-lg p-8 flex flex-col relative overflow-hidden "
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-vp-teal/5 rounded-full blur-3xl -mr-10 -mt-10"></div>

        <div className="flex flex-col items-center text-center relative z-10">
          <div className="bg-vp-bg comic-border p-4 rounded-xl comic-border mb-6 comic-shadow shadow-vp-teal/5">
            {currentStep.icon}
          </div>
          <h2 className="comic-title text-xl md:text-2xl font-extrabold text-black tracking-tight mb-4">
            {currentStep.title}
          </h2>
          <p className="text-black  text-base leading-relaxed mb-8 max-w-sm">
            {currentStep.description}
          </p>

          <div className="flex space-x-2 mb-8">
            {steps.map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === step
                    ? "bg-vp-teal w-4"
                    : "bg-white hover:bg-vp-yellow"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between w-full">
            <button
              onClick={onClose}
              className="comic-button flex items-center justify-center px-6 py-3 text-lg"
            >
              
                                        Skip Tour
                                      </button>
            <button
              onClick={() => {
                if (step < steps.length - 1) {
                  setStep(step + 1);
                } else {
                  onClose();
                }
              }}
              className="px-6 py-2.5 bg-vp-teal hover:from-indigo-505 hover:to-vp-teal text-black  rounded-xl comic-border text-base transition-all duration-300 comic-shadow shadow-vp-teal/10 hover:shadow-vp-teal/15 cursor-pointer font-comic tracking-wider"
            >
              {step < steps.length - 1 ? "Next" : "Start"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function SetupScreen({
  onComplete,
  onLoad,
}: {
  onComplete: (
    company: string,
    player: string,
    difficulty: "Beginner" | "Professional" | "Expert",
    framework: 'ISO27001' | 'NIS2' | 'EU_AI_ACT' | 'GDPR' | 'OCEG_GRCP'
  ) => void;
  onLoad: () => void;
}) {
  const [company, setCompany] = useState("");
  const [player, setPlayer] = useState("");
  const [framework, setFramework] = useState<'ISO27001' | 'NIS2' | 'EU_AI_ACT' | 'GDPR' | 'OCEG_GRCP'>('OCEG_GRCP');
  const [difficulty, setDifficulty] = useState<
    "Beginner" | "Professional" | "Expert"
  >("Professional");
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    audio.playSuccess();
    if (company.trim() && player.trim()) {
      onComplete(company.trim(), player.trim(), difficulty, framework);
    }
  };

  return (
    <>
    <div className="bg-white comic-border p-6 md:p-8 flex flex-col items-center text-center max-w-2xl w-full mx-auto relative overflow-hidden rounded-xl comic-border comic-shadow  overflow-y-auto max-h-[95vh] custom-scrollbar">
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-550/5 rounded-full blur-3xl -mr-20 -mt-20"></div>

      <div className="flex flex-col items-center">
        <div className="bg-white p-4 rounded-full mb-4 mt-4 relative z-10 comic-border comic-shadow">
          <ShieldCheck className="w-12 h-12 text-vp-teal" />
        </div>
        <div className="flex items-center gap-1.5 bg-gradient-to-r from-vp-teal/10 to-emerald-500/10 border border-vp-teal/20 px-4 py-1.5 rounded-full comic-shadow mb-4 relative z-10">
          <Award className="w-4 h-4 text-emerald-500" />
          <span className="text-base font-extrabold uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600">Be a GRCP</span>
        </div>
      </div>

      <h2 className="comic-title text-3xl font-extrabold text-black mb-2 relative z-10 tracking-tight">
        Welcome to Master of Risk
      </h2>
      <p className="text-black  mb-8 relative z-10 text-base max-w-md mx-auto leading-relaxed">
        
                      Prior to commencing the game, please define your role, the entity you will safeguard, and the desired difficulty level.
                    </p>

      <form
        onSubmit={handleSubmit}
        className="w-full relative z-10 flex flex-col gap-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
          <div className="flex flex-col text-left">
            <label
              htmlFor="playerName"
              className="text-base  text-black  mb-2 uppercase tracking-wider font-comic tracking-wider"
            >
              
                                        Your Name / Title
                                      </label>
            <input
              id="playerName"
              type="text"
              className="px-4 py-3 bg-white comic-border rounded-xl comic-border focus:border-indigo-505 focus:outline-none text-black focus:ring-2 focus:ring-vp-teal/10 text-base transition-all placeholder:text-black "
              placeholder="e.g., John Doe"
              value={player}
              onChange={(e) => setPlayer(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="flex flex-col text-left">
            <label
              htmlFor="companyName"
              className="text-base  text-black  mb-2 uppercase tracking-wider font-comic tracking-wider"
            >
              
                                        Company Name
                                      </label>
            <input
              id="companyName"
              type="text"
              className="px-4 py-3 bg-white comic-border rounded-xl comic-border focus:border-indigo-505 focus:outline-none text-black focus:ring-2 focus:ring-vp-teal/10 text-base transition-all placeholder:text-black "
              placeholder="e.g., MyCompany Inc."
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="flex flex-col text-left mt-2">
          <label className="text-base  text-black  mb-3 uppercase tracking-wider font-comic tracking-wider">
                                  Compliance Framework
                                </label>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-6">
            {[
              { id: "OCEG_GRCP", label: "OCEG GRCP", desc: "Principled Performance" },
              { id: "ISO27001", label: "ISO 27001", desc: "Information Security" },
              { id: "NIS2", label: "NIS2", desc: "EU Cybersecurity" },
              { id: "EU_AI_ACT", label: "EU AI Act", desc: "AI System Compliance" },
              { id: "GDPR", label: "GDPR", desc: "Data Privacy" },
            ].map((fw) => (
              <button
                key={fw.id}
                type="button"
                className={`p-4 rounded-xl comic-border text-left border flex flex-col gap-1 transition-all ${
                  framework === fw.id
                    ? "border-vp-teal bg-white comic-shadow scale-[1.02]"
                    : "border-vp-dark/10 bg-white hover:bg-vp-yellow hover:border-vp-dark/30 hover:scale-[1.01]"
                }`}
                onClick={() => setFramework(fw.id as any)}
              >
                <div className="font-semibold text-black text-base">{fw.label}</div>
                <div className="text-base text-black ">{fw.desc}</div>
              </button>
            ))}
          </div>

          <label className="text-base  text-black  mb-3 uppercase tracking-wider font-comic tracking-wider">
            
                                  Difficulty Level (Role)
                                </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                id: "Beginner",
                title: "Junior Consultant",
                desc: "High starting performance, flexible cultureAgility, fewer risk areas.",
                bgClass:
                  "bg-white border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.05)]",
                barClass: "bg-emerald-500",
                textClass: "text-emerald-600",
              },
              {
                id: "Professional",
                title: "GRCP Professional",
                desc: "Standard resources and realistic operational risks.",
                bgClass:
                  "bg-white border-vp-teal/30 shadow-[0_0_15px_rgba(99,102,241,0.05)]",
                barClass: "bg-vp-teal",
                textClass: "text-vp-teal",
              },
              {
                id: "Expert",
                title: "Senior Auditor",
                desc: "Tight performance, low tolerance, stringent audit standards.",
                bgClass:
                  "bg-white border-vp-red/30 shadow-[0_0_15px_rgba(244,63,94,0.05)]",
                barClass: "bg-vp-red",
                textClass: "text-vp-red",
              },
            ].map((level) => (
              <button
                key={level.id}
                type="button"
                onClick={() => setDifficulty(level.id as any)}
                className={`relative flex flex-col p-4 rounded-xl comic-border border text-left transition-all duration-300 ease-out hover:scale-[1.01] cursor-pointer ${
                  difficulty === level.id
                    ? level.bgClass
                    : "bg-vp-bg comic-border comic-shadow hover:border-vp-dark/15/80 hover:bg-vp-yellow"
                }`}
              >
                {difficulty === level.id && (
                  <div
                    className={`absolute top-0 left-0 w-full h-1 ${level.barClass} rounded-t-xl`}
                  ></div>
                )}
                <span
                  className= {` text-base ${difficulty === level.id ? level.textClass : "text-black "} mb-1`}
                >
                  {level.title}
                </span>
                <span className="text-base text-black  leading-normal">
                  {level.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full">
          <button
            type="submit"
            className="comic-button flex items-center justify-center px-6 py-3 text-lg"
          >
            Start Game
          </button>
          <button
            type="button"
            onClick={() => {
              audio.playClick();
              setShowHowToPlay(true);
            }}
            className="comic-button flex items-center justify-center px-6 py-3 text-lg"
          >
            <HelpCircle className="w-4 h-4" />
            How to Play
          </button>
        </div>
      </form>
    </div>
    <HowToPlayModal isOpen={showHowToPlay} onClose={() => setShowHowToPlay(false)} />
    </>
  );
}



function AchievementToast({ achievements }: { achievements: Achievement[] }) {
  if (!achievements || achievements.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {achievements.map((ach) => (
          <motion.div
            key={ach.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className="bg-white border-2 border-vp-yellow shadow-[0_10px_30px_rgba(251,191,36,0.3)] rounded-xl comic-border p-4 flex items-center gap-4 w-80 relative overflow-hidden "
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-vp-yellow/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
            <div className="bg-gradient-to-br from-vp-yellow to-amber-400 p-3 rounded-xl comic-border shrink-0 comic-shadow">
              <Award className="w-8 h-8 text-black" />
            </div>
            <div className="relative z-10 text-black">
              <div className="text-base font-black uppercase tracking-widest mb-0.5">
                
                                        Achievement!
                                      </div>
              <h4 className="comic-title font-black text-lg">{ach.title}</h4>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function GameOverScreen({
  metrics,
  history,
  unlockedAchievements,
  onRestart,
  companyName,
  playerName,
  difficulty,
  points,
  framework,
}: {
  metrics: Metrics;
  history: GameState["history"];
  unlockedAchievements: string[];
  onRestart: () => void;
  companyName: string;
  playerName: string;
  difficulty: "Beginner" | "Professional" | "Expert";
  points: number;
  framework?: 'ISO27001' | 'NIS2' | 'EU_AI_ACT' | 'GDPR' | 'OCEG_GRCP';
}) {
  const FD = getFrameworkData(framework);
  const [activeTab, setActiveTab] = useState<
    "summary" | "deep_dive" | "leaderboard" | "report_card"
  >("summary");
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  useEffect(() => {
    try {
        const saved = localStorage.getItem('grc_leaderboard');
        let scores: LeaderboardEntry[] = saved ? JSON.parse(saved) : [];
        const newScore: LeaderboardEntry = {
            playerName, companyName, points, difficulty, date: new Date().toISOString()
        };
        scores.push(newScore);
        scores = scores.sort((a, b) => b.points - a.points).slice(0, 100);
        localStorage.setItem('grc_leaderboard', JSON.stringify(scores));
    } catch(e) {}
  }, []);

  
  const getWeakestPhase = () => {
    const phaseScores = {
      Learn: 0,
      Align: 0,
      Perform: 0,
      Review: 0
    };

    history.forEach(h => {
       const name = h.phaseName.toLowerCase();
       let identifiedPhase = "";
       if (name.includes("learn") || name.includes("phase 1")) identifiedPhase = "Learn";
       else if (name.includes("align") || name.includes("phase 2")) identifiedPhase = "Align";
       else if (name.includes("perform") || name.includes("phase 3")) identifiedPhase = "Perform";
       else if (name.includes("review") || name.includes("phase 4")) identifiedPhase = "Review";

       if (identifiedPhase) {
          phaseScores[identifiedPhase] += (h.complianceImpact || 0);
       }
    });

    let weakest = "";
    let minScore = Infinity;
    Object.entries(phaseScores).forEach(([phase, score]) => {
       if (score < minScore) {
          minScore = score;
          weakest = phase;
       }
    });

    return { phase: weakest || "Genel Uygulamalar", score: minScore };
  };

  const weakestPhaseInfo = getWeakestPhase();

  // Metrics definitions based on user prompt criteria
  const isPrincipledPerformance = metrics.integrity >= 70 && metrics.performance >= 60 && metrics.cultureAgility >= 60 && metrics.riskResilience >= 60;
  const isSiloSyndrome = metrics.integrity >= 70 && metrics.performance < 50;
  const isUncontrolledGrowth = metrics.performance >= 70 && (metrics.integrity < 50 || metrics.riskResilience < 50);

  // Consider it a success if principled performance is somewhat balanced
  const isSuccess = isPrincipledPerformance || (metrics.integrity >= 60 && metrics.performance > 50 && metrics.cultureAgility > 50 && metrics.riskResilience > 50);

  useEffect(() => {
    if (isSuccess) {
      audio.playSuccess();
      const end = Date.now() + 3 * 1000;
      const colors = ['#34d399', '#3b82f6', '#f59e0b'];
      (function frame() {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: colors
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: colors
        });
        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      }());
    } else {
      audio.playFail();
    }
  }, [isSuccess]);

  let endTitle = "";
  let endDescription = "";

  if (isPrincipledPerformance) {
     endTitle = "🏆 'İlkeli Performans' Başarısı (GRCP Adayı)";
     endDescription = `Tebrikler ${companyName}! Tüm metrikleri harika bir dengede tuttunuz. Hem iş hedeflerine (Performans) ulaştınız hem de risk ve uyumluluk (Integrity) standartlarından ödün vermediniz. Oyunun şampiyonusunuz!`;
  } else if (isSiloSyndrome) {
     endTitle = "⚠️ 'Silo Yaklaşımı' Sendromu";
     endDescription = "Uyumluluk ve risk konularına o kadar odaklandınız ki, iş performansını ve bütçeyi unuttunuz! Şirketiniz yasalara tam uyumlu olsa da, rekabet edemeyip iflasın eşiğine geldi.";
  } else if (isUncontrolledGrowth) {
     endTitle = "🚨 'Kontrolsüz Büyüme' Sendromu";
     endDescription = "Performans ve büyüme uğruna şirket değerlerini, risk toleransını ve uyumluluğu feda ettiniz. Belki kısa vadede çok kazandınız, ama ilk kriz veya denetimde şirket büyük bir çöküş yaşayabilir.";
  } else if (isSuccess) {
     endTitle = "✅ Denetim Başarılı (Sınırda GRCP Adayı)";
     endDescription = `Tebrikler ${companyName}! Süreçleri asgari düzeyde de olsa başarıyla dengelediniz.`;
  } else {
     endTitle = "❌ Başarısızlık: Kritik Uygunsuzluklar";
     endDescription = "Maalesef şirketiniz gerekli dengeyi kuramadı. Metriklerinizin çoğu hedeflenen seviyenin altında kaldı.";
  }

  // Add the weakest phase suggestion if available
  if (framework === 'OCEG_GRCP' && weakestPhaseInfo.phase && weakestPhaseInfo.score < 0) {
      endDescription += `\n\n💡 Öneri: Görüntülediğimiz verilere göre stratejinizdeki en zayıf halka '${weakestPhaseInfo.phase}' fazı olarak öne çıkıyor. Bu fazdaki kararlarınızı gözden geçirerek işleyişi iyileştirebilirsiniz.`;
  }


  const majorFindings = history.filter((h) => h.severity === "Major");
  const minorFindings = history.filter((h) => h.severity === "Minor");

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("grc_leaderboard");
      const currentList: LeaderboardEntry[] = stored ? JSON.parse(stored) : [];

      const newEntry: LeaderboardEntry = {
        playerName,
        companyName,
        difficulty,
        points:
          points + (isSuccess ? 1000 : 0) + Math.round(metrics.integrity * 10),
        date: new Date().toISOString(),
      };

      currentList.push(newEntry);
      currentList.sort((a, b) => b.points - a.points);

      const topList = currentList.slice(0, 100); // Keep top 100
      localStorage.setItem("grc_leaderboard", JSON.stringify(topList));
      setLeaderboard(topList);
    } catch (e) {
      console.error("Failed to save to leaderboard", e);
    }
  }, [
    points,
    isSuccess,
    metrics.integrity,
    playerName,
    companyName,
    difficulty,
  ]);

  const handleShare = () => {
    let text = `${framework?.replace('_', ' ')} Master of Risk Results - ${companyName}\n\n`;
    text += `Result: ${isSuccess ? "CERTIFIED 🏆" : "AUDIT FAILED ❌"}\n`;
    text += `Difficulty: ${difficulty}\n`;
    text += `Total Score: ${points + (isSuccess ? 1000 : 0) + Math.round(metrics.integrity * 10)} Points\n`;
    text += `Compliance: ${Math.round(metrics.integrity)}%\n\n`;
    text += `Final Performance Target: ${Math.round(metrics.performance).toLocaleString()}%\n`;
    text += `Team Culture & Agility: ${Math.round(metrics.cultureAgility)}%\n\n`;
    text += `Achievements (${unlockedAchievements.length}):\n`;

    const achNames = FD.ACHIEVEMENTS.filter((a) =>
      unlockedAchievements.includes(a.id),
    ).map((a) => a.title);
    if (achNames.length > 0) {
      text += achNames.map((name) => `- ${name}`).join("\n") + "\n\n";
    } else {
      text += "None\n\n";
    }

    text += "Can you beat my score? Play Master of Risk!\n";

    // Web Share API support if preferred, but clipboard is universally supported inside our iframe sandbox
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopyStatus("Copied!");
        setTimeout(() => setCopyStatus(null), 2000);
      })
      .catch((err) => {
        setCopyStatus("Failed to copy");
        setTimeout(() => setCopyStatus(null), 2000);
      });
  };
  const earnedAchievements = FD.ACHIEVEMENTS.filter((a) =>
    unlockedAchievements?.includes(a.id),
  );

  const handleDownload = () => {
    const lines = [
      `Master of Risk - Summary Report`,
      `Company: ${companyName}`,
      `Result: ${isSuccess ? "SUCCESSFUL" : "FAILED"} (Compliance: %${metrics.integrity})`,
      `=============================================================`,
      ``,
      `[ FINAL METRICS ]`,
      `- Performance Target: ${metrics.performance.toLocaleString()}%`,
      `- Culture & Agility: %${metrics.cultureAgility}`,
      `- Compliance: %${metrics.integrity}`,
      ``,
      `[ AUDIT FINDINGS ]`,
      `Major Non-conformities (${majorFindings.length}):`,
      ...majorFindings.map(
        (f) =>
          `  * ${f.phaseName}\n    Karar: ${f.decision}\n    Etki: ${f.feedback}`,
      ),
      ``,
      `Minor Non-conformities (${minorFindings.length}):`,
      ...minorFindings.map(
        (f) =>
          `  * ${f.phaseName}\n    Karar: ${f.decision}\n    Etki: ${f.feedback}`,
      ),
      ``,
      `[ FD.ACHIEVEMENTS ]`,
      ...earnedAchievements.map((a) => `  * ${a.title}: ${a.description}`),
      ``,
      `=============================================================`,
    ];

    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `GRC_Report_${companyName.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Prepare Radar Data
  const prepareRadarData = () => {
    const categories: Record<string, number> = {
      "Corporate Policies": 50,
      "People & Awareness": 50,
      "Physical Security": 50,
      "Technology & Data": 50,
      "Incident Management": 50,
    };

    history.forEach((item) => {
      const name = item.phaseName.toLowerCase();
      let cat = "Corporate Policies";
      if (
        name.includes("Phase 6") ||
        name.includes("insan") ||
        name.includes("personel") ||
        name.includes("phishing") ||
        name.includes("Awareness") ||
        name.includes("ygg")
      ) {
        cat = "People & Awareness";
      } else if (
        name.includes("Phase 5") ||
        name.includes("fiziksel") ||
        name.includes("a.7")
      ) {
        cat = "Physical Security";
      } else if (
        name.includes("Phase 4") ||
        name.includes("Phase 7") ||
        name.includes("teknoloji") ||
        name.includes("veri") ||
        name.includes("a.8") ||
        name.includes("kriptografi") ||
        name.includes("Software") ||
        name.includes("dlp") ||
        name.includes("Encryption") ||
        name.includes("a.5.15")
      ) {
        cat = "Technology & Data";
      } else if (
        name.includes("Phase 9") ||
        name.includes("olay") ||
        name.includes("a.5.24") ||
        name.includes("a.5.30") ||
        name.includes("Business Continuity") ||
        name.includes("Intervention") ||
        name.includes("ransomware")
      ) {
        cat = "Incident Management";
      }

      const impact = item.complianceImpact || 0;
      categories[cat] += Math.max(-50, impact);
    });

    return Object.keys(categories).map((key) => ({
      subject: key,
      score: Math.max(0, Math.min(100, categories[key])),
    }));
  };

  const radarData = prepareRadarData();

  const prepareMissedControlsData = () => {
    const gapItems = history
      .filter(
        (item) =>
          (item.complianceImpact || 0) <= 0 ||
          item.severity === "Major" ||
          item.severity === "Minor",
      )
      .map((item) => {
        const match = item.phaseName.match(/(?:Madde|Clause) ([\d\.]+)/);
        const annex = match ? `A.${match[1]}` : item.phaseName;
        return {
          name: annex,
          fullName: item.phaseName,
          impact: item.complianceImpact || 0,
          decision: item.decision,
          feedback: item.feedback,
          severity: item.severity,
        };
      });

    gapItems.sort((a, b) => a.impact - b.impact);

    return gapItems.slice(0, 3).map((item) => ({
      name: item.name,
      impact:
        Math.abs(item.impact) === 0 &&
        (item.severity === "Major" || item.severity === "Minor")
          ? 10
          : Math.abs(item.impact),
      originalImpact: item.impact,
      fullName: item.fullName,
      decision: item.decision,
      feedback: item.feedback,
      severity: item.severity,
    }));
  };

  const missedControlsData = prepareMissedControlsData();

  const prepareLineChartData = () => {
    let data = [{
      name: "Start",
      performance: 200000,
      cultureAgility: 80,
      integrity: 0
    }];
    
    history.forEach((h, i) => {
      if (h.currentMetrics) {
        data.push({
           name: "P " + (i + 1),
           performance: h.currentMetrics.performance,
           cultureAgility: h.currentMetrics.cultureAgility,
           integrity: h.currentMetrics.integrity,
        });
      }
    });
    return data;
  };
  const lineChartData = prepareLineChartData();

  const handleDownloadPDF = () => {
    const element = document.getElementById('report-card-pdf-content');
    if (!element) return;
    
    // Convert current scroll or hidden states if needed
    element.style.display = 'block';
    
    const opt = {
      margin:       0.3,
      filename:     `GRC_Report_${companyName}.pdf`,
      image:        { type: 'jpeg' as const, quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' as const }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="bg-white border border-black p-8 flex flex-col items-center text-center max-w-4xl w-full mx-auto relative overflow-hidden rounded-xl comic-border comic-shadow comic-shadow text-black">
      <div
        className={`absolute top-0 left-0 w-full h-1.5 ${isSuccess ? "bg-gradient-to-r from-emerald-500 to-teal-400" : "bg-gradient-to-r from-rose-500 to-red-400"}`}
      ></div>

      <div className="mb-6 mt-4">
        <ShieldCheck
          className={`w-16 h-16 ${isSuccess ? "text-emerald-600" : "text-rose-400 animate-pulse"}`}
        />
      </div>

      <h2 className="comic-title text-2xl md:text-3xl font-bold mb-4 leading-tight text-black tracking-tight">
        {endTitle}
      </h2>

      <p className="text-black text-sm md:text-base mb-8 leading-relaxed max-w-2xl font-medium whitespace-pre-wrap whitespace-pre-line">
        {endDescription}
      </p>

      {/* TABS */}
      <div className="flex bg-white border border-black p-1.5 rounded-xl comic-border mb-8 items-center w-full max-w-2xl overflow-x-auto gap-1">
        <button
          onClick={() => setActiveTab("summary")}
          className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider font-comic tracking-wider transition-all cursor-pointer flex items-center gap-2 ${activeTab === "summary" ? "bg-yellow-300 text-black comic-shadow border-2 border-black" : "text-black hover:text-black hover:bg-white"}`}
        >
          <FileText className="w-4 h-4" />
          Summary Report
        </button>
        <button
          onClick={() => setActiveTab("deep_dive")}
          className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider font-comic tracking-wider transition-all cursor-pointer flex items-center gap-2 ${activeTab === "deep_dive" ? "bg-yellow-300 text-black comic-shadow border-2 border-black" : "text-black hover:text-black hover:bg-white"}`}
        >
          <BarChart2 className="w-4 h-4" />
          Audit Deep Dive
        </button>
        <button
          onClick={() => setActiveTab("leaderboard")}
          className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider font-comic tracking-wider transition-all cursor-pointer flex items-center gap-2 ${activeTab === "leaderboard" ? "bg-yellow-300 text-black comic-shadow border-2 border-black" : "text-black hover:text-black hover:bg-white"}`}
        >
          <Award className="w-4 h-4" />
          Leaderboard
        </button>
        <button
          onClick={() => setActiveTab("report_card")}
          className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider font-comic tracking-wider transition-all cursor-pointer flex items-center gap-2 border ${activeTab === "report_card" ? "border-amber-400 bg-yellow-300 text-black comic-shadow border-2 border-black" : "border-2 border-black bg-white text-black"}`}
        >
          <FileText className="w-4 h-4" />
          Report (PDF)
        </button>

        <div className="flex-1 min-w-[12px]"></div>
        <button
          onClick={handleShare}
          className="p-2 bg-white border border-black hover:bg-white text-black rounded-lg text-xs font-comic tracking-wider font-bold flex items-center gap-1 cursor-pointer"
          title="Copy Results to Dashboard"
        >
          <Share2 className="w-3.5 h-3.5 text-blue-600" />
          {copyStatus || "Share"}
        </button>
        {activeTab === "report_card" ? (
          <button
            onClick={handleDownloadPDF}
            className="p-2 bg-white border border-black hover:bg-white text-black rounded-lg text-xs font-comic tracking-wider font-bold flex items-center gap-1 cursor-pointer"
            title="Download PDF Report"
          >
            <Download className="w-3.5 h-3.5 text-blue-600" />
            Download PDF
          </button>
        ) : (
          <button
            onClick={handleDownload}
            className="p-2 bg-white border border-black hover:bg-white text-black rounded-lg text-xs font-comic tracking-wider font-bold flex items-center gap-1 cursor-pointer"
            title="Download Results as Text Document"
          >
            <Download className="w-3.5 h-3.5 text-blue-600" />
            Download
          </button>
        )}
      </div>

      {activeTab === "summary" && (
        <React.Fragment>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-10 max-w-2xl">
            <div className="p-4 bg-white border border-black rounded-xl comic-border flex flex-col items-center comic-shadow">
              <div className="text-xs text-black mb-1.5 uppercase tracking-wider font-semibold font-comic tracking-wider">
                Final Performance Target
              </div>
              <div
                className={`font-comic tracking-wider text-xl font-bold ${metrics.performance < 0 ? "text-rose-400" : "text-black"}`}
              >
                {metrics.performance.toLocaleString()}%
              </div>
            </div>
            <div className="p-4 bg-white border border-black rounded-xl comic-border flex flex-col items-center comic-shadow">
              <div className="text-xs text-black mb-1.5 uppercase tracking-wider font-semibold font-comic tracking-wider">
                Final Culture & Agility
              </div>
              <div
                className={`font-comic tracking-wider text-xl font-bold ${metrics.cultureAgility < 50 ? "text-amber-400" : "text-black"}`}
              >
                %{metrics.cultureAgility}
              </div>
            </div>
            <div className="p-4 bg-white border border-black rounded-xl comic-border flex flex-col items-center comic-shadow">
              <div className="text-xs text-black mb-1.5 uppercase tracking-wider font-semibold font-comic tracking-wider">
                {framework === 'OCEG_GRCP' ? 'Principled Performance' : 'Final Compliance'}
              </div>
              <div
                className={`font-comic tracking-wider text-xl font-bold ${isSuccess ? "text-emerald-600" : "text-rose-400"}`}
              >
                %{metrics.integrity}
              </div>
            </div>
          </div>

          <div className="w-full text-left bg-white border border-black rounded-xl comic-border comic-shadow p-6 mb-10 overflow-hidden comic-shadow">
            <div className="flex items-center space-x-3 border-b border-black pb-4 mb-4">
              <FileText className="w-5 h-5 text-blue-600" />
              <h3 className="comic-title text-sm font-bold text-black tracking-wider uppercase font-comic tracking-wider">
                Summary Audit Report
              </h3>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="comic-title text-xs font-bold text-rose-400 flex items-center gap-2 mb-3 tracking-wider uppercase font-comic tracking-wider">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  Major Non-conformities: {majorFindings.length}
                </h4>
                {majorFindings.length === 0 ? (
                  <p className="text-xs text-black italic font-comic tracking-wider pl-6">
                    Successful: No major findings identified.
                  </p>
                ) : (
                  <ul className="space-y-2.5 pl-6">
                    {majorFindings.map((finding, idx) => (
                      <li
                        key={idx}
                        className="text-xs border-l-2 border-rose-500/50 pl-3.5 space-y-1"
                      >
                        <div className="text-black font-comic tracking-wider font-bold">
                          {finding.phaseName}
                        </div>
                        <div className="text-black">
                          Karar: {finding.decision}
                        </div>
                        <div className="text-black italic">
                          Etki: {finding.complianceImpact} Score - "{finding.feedback}"
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <h4 className="comic-title text-xs font-bold text-amber-400 flex items-center gap-2 mb-3 tracking-wider uppercase font-comic tracking-wider">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  Minor Non-conformities: {minorFindings.length}
                </h4>
                {minorFindings.length === 0 ? (
                  <p className="text-xs text-black italic font-comic tracking-wider pl-6">
                    Successful: No minor findings identified.
                  </p>
                ) : (
                  <ul className="space-y-2.5 pl-6">
                    {minorFindings.map((finding, idx) => (
                      <li
                        key={idx}
                        className="text-xs border-l-2 border-amber-500/50 pl-3.5 space-y-1"
                      >
                        <div className="text-black font-comic tracking-wider font-bold">
                          {finding.phaseName}
                        </div>
                        <div className="text-black">
                          Karar: {finding.decision}
                        </div>
                        <div className="text-black italic">
                          Etki: {finding.complianceImpact} Score - "{finding.feedback}"
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {earnedAchievements.length > 0 && (
            <div className="w-full text-left bg-white border border-black rounded-xl comic-border comic-shadow p-6 mb-10 comic-shadow">
              <div className="flex items-center space-x-3 border-b border-black pb-3 mb-5">
                <Star className="w-5 h-5 text-amber-400" />
                <h3 className="comic-title text-sm font-bold text-black tracking-wider uppercase font-comic tracking-wider">
                  Achievements Earned
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {earnedAchievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="bg-white border border-black border-l-4 border-l-amber-500 rounded-xl comic-border p-4 flex gap-4 items-start comic-shadow"
                  >
                    <div className="bg-amber-500/10 border border-amber-500/30 p-2.5 rounded-xl comic-border shrink-0">
                      <Award className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="comic-title text-black text-sm font-bold font-comic tracking-wider mb-1">
                        {ach.title}
                      </h4>
                      <p className="text-xs text-black leading-normal">{ach.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </React.Fragment>
      )}

      {activeTab === "deep_dive" && (
        <div className="w-full bg-white border border-black rounded-xl comic-border comic-shadow p-6 mb-10 flex flex-col items-center comic-shadow">
          <div className="flex items-center space-x-3 border-b border-black pb-4 mb-8 w-full text-left">
            <BarChart2 className="w-5 h-5 text-blue-600" />
            <h3 className="comic-title text-sm font-bold text-black tracking-wider uppercase font-comic tracking-wider">
              {framework === 'OCEG_GRCP' ? 'Category-Based Performance' : 'Category-Based Compliance Performance'}
            </h3>
          </div>

          <div className="w-full max-w-full overflow-x-auto pb-4">
            <div className="h-80 w-full min-w-[500px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius="75%"
                  data={radarData}
                >
                  <PolarGrid stroke="rgba(255, 255, 255, 0.1)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "#94a3b8", fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: "#38bdf8", fontSize: 10 }}
                  />
                  <Radar
                    name={framework === 'OCEG_GRCP' ? 'P. Performance' : 'Compliance Score'}
                    dataKey="score"
                    stroke="#38bdf8"
                    fill="#38bdf8"
                    fillOpacity={0.25}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      borderColor: "rgba(255, 255, 255, 0.1)",
                      borderRadius: "12px",
                    }}
                    itemStyle={{ color: "#38bdf8" }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <p className="text-xs text-black mt-4 tabular-nums text-center max-w-xl leading-relaxed">
            The chart illustrates the positive and negative integrity impacts resulting from your decisions, based on an initial score of 50.
          </p>

          {missedControlsData.length > 0 && (
            <div className="w-full mt-12 bg-white border border-black rounded-xl comic-border p-6 text-left comic-shadow">
              <div className="flex items-center space-x-3 border-b border-black pb-4 mb-6">
                <Target className="w-5 h-5 text-blue-600" />
                <h3 className="comic-title text-sm font-bold text-black tracking-wider uppercase font-comic tracking-wider">
                  Analysis of Improvement Areas (Top 3 Critical Items)
                </h3>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={missedControlsData}
                    layout="vertical"
                    margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255, 255, 255, 0.05)"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                    />
                    <YAxis
                      dataKey="name"
                      type="category"
                      tick={{
                        fill: "#cbd5e1",
                        fontSize: 11,
                        fontWeight: "bold",
                      }}
                      width={60}
                    />
                    <RechartsTooltip
                      contentStyle={{
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        borderColor: "rgba(255, 255, 255, 0.1)",
                        borderRadius: "12px",
                      }}
                      itemStyle={{ color: "#f43f5e" }}
                      cursor={{ fill: "rgba(255, 255, 255, 0.05)" }}
                      formatter={(value: any, name: any, props: any) => {
                        const payload = props.payload;
                        return [payload.feedback, "Risk Progression Impact"];
                      }}
                    />
                    <Bar
                      dataKey="impact"
                      name="Risk Gap (Points)"
                      fill="#f43f5e"
                      radius={[0, 4, 4, 0]}
                    >
                      <LabelList
                        dataKey="originalImpact"
                        position="right"
                        fill="#f43f5e"
                        fontSize={11}
                        fontWeight={"bold"}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                {missedControlsData.map((ctrl, i) => (
                  <div
                    key={i}
                    className="flex flex-col text-left bg-white border border-black p-4 rounded-xl comic-border"
                  >
                    <span className="text-black font-comic tracking-wider text-xs font-bold">
                      {ctrl.name} - {ctrl.fullName.split(":")[1]?.trim() || ctrl.fullName}
                    </span>
                    <span className="text-black text-xs italic mt-1">
                      Decision: {ctrl.decision}
                    </span>
                    <span className="text-rose-400 text-xs mt-1 font-medium">
                      {ctrl.feedback}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "report_card" && (
        <div id="report-card-pdf-content" className="w-full bg-white border border-black rounded-xl comic-border comic-shadow p-8 mb-10 flex flex-col items-center text-black">
          <div className="flex items-center space-x-3 border-b border-black pb-4 w-full text-left mb-6">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="comic-title text-lg font-bold text-black tracking-wider uppercase font-comic tracking-wider">
              Master of Risk Final Report
            </h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mb-8">
             <div className="p-4 bg-white border border-black rounded-xl comic-border relative">
                <div className="text-xs text-black uppercase tracking-wider mb-1 font-comic tracking-wider">Company</div>
                <div className="font-comic tracking-wider text-sm text-black font-bold truncate">{companyName}</div>
             </div>
             <div className="p-4 bg-white border border-black rounded-xl comic-border relative">
                <div className="text-xs text-black uppercase tracking-wider mb-1 font-comic tracking-wider">Final Performance Target</div>
                <div className={`font-comic tracking-wider text-sm font-bold ${metrics.performance < 0 ? "text-rose-400" : "text-emerald-600"}`}>{metrics.performance.toLocaleString()}%</div>
             </div>
             <div className="p-4 bg-white border border-black rounded-xl comic-border relative">
                <div className="text-xs text-black uppercase tracking-wider mb-1 font-comic tracking-wider">Culture & Agility</div>
                <div className={`font-comic tracking-wider text-sm font-bold ${metrics.cultureAgility < 50 ? "text-amber-400" : "text-emerald-600"}`}>%{metrics.cultureAgility}</div>
             </div>
             <div className="p-4 bg-white border border-black rounded-xl comic-border relative">
                <div className="text-xs text-black uppercase tracking-wider mb-1 font-comic tracking-wider">{framework === 'OCEG_GRCP' ? 'P. Performance' : 'Compliance'}</div>
                <div className={`font-comic tracking-wider text-sm font-bold ${isSuccess ? "text-emerald-600" : "text-rose-400"}`}>%{metrics.integrity}</div>
             </div>
          </div>

          <div className="w-full mb-8">
            <h4 className="comic-title text-xs font-bold text-black uppercase font-comic tracking-wider border-b border-black pb-2 mb-4 text-left">
               Metric Progression Over Time
            </h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={lineChartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <Line type="monotone" dataKey="performance" name="Performance Target" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="cultureAgility" name="Culture & Agility" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="integrity" name={framework === 'OCEG_GRCP' ? 'P. Performance' : 'Compliance'} stroke="#06b6d4" strokeWidth={2} dot={{ r: 3 }} />
                    <RechartsTooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155" }} />
                    <Legend />
                 </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-black mt-2 text-left italic">
              * X-axis tracks your progression across the phases. Performance Target (green), Culture & Agility (amber), and {framework === 'OCEG_GRCP' ? 'Principled Performance' : 'Integrity'} (cyan).
            </p>
          </div>

          <div className="w-full text-left">
            <h4 className="comic-title text-xs font-bold text-black uppercase font-comic tracking-wider border-b border-black pb-2 mb-4">
               Decision Log (Correct vs. Errors)
            </h4>
            <div className="space-y-3">
               {history.map((h, i) => {
                  const isCorrect = (h.complianceImpact || 0) > 0;
                  const isNeutral = (h.complianceImpact || 0) === 0;
                  return (
                    <div key={i} className={`p-4 rounded-xl comic-border border-l-4 bg-white border ${isCorrect ? "border-black border-l-emerald-500" : isNeutral ? "border-black border-l-slate-600" : "border-black border-l-rose-500"}`}>
                       <div className="text-xs font-comic tracking-wider tracking-wider mb-1 flex justify-between items-center text-black">
                          <span className="font-bold">{h.phaseName}</span>
                          <span className={`font-bold ${isCorrect ? "text-emerald-600" : isNeutral ? "text-black" : "text-rose-400"}`}>
                             {isCorrect ? "+ Positive" : isNeutral ? "Neutral" : "- Negative"}
                          </span>
                       </div>
                       <div className="text-xs font-medium text-black mb-1">
                          Decision: <span className="italic">{h.decision}</span>
                       </div>
                       <div className="text-xs text-black">
                          {h.feedback}
                       </div>
                    </div>
                  );
               })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "leaderboard" && (
        <div className="w-full bg-white border border-black rounded-xl comic-border comic-shadow p-6 mb-10 flex flex-col items-center comic-shadow">
          <div className="flex items-center space-x-3 border-b border-black pb-4 mb-4 w-full text-left">
            <Award className="w-5 h-5 text-blue-600" />
            <h3 className="comic-title text-sm font-bold text-black tracking-wider uppercase font-comic tracking-wider">
              Global Ranking
            </h3>
          </div>

          <div className="w-full flex flex-col gap-2">
            <div className="grid grid-cols-5 text-xs uppercase tracking-wider text-black mb-2 px-4 font-comic tracking-wider font-bold">
              <div>Rank</div>
              <div className="col-span-2">Player / Organization</div>
              <div>Difficulty</div>
              <div className="text-right font-comic tracking-wider">Score</div>
            </div>
            {leaderboard.length === 0 ? (
              <div className="text-gray-800 text-xs text-center py-6 font-comic tracking-wider">
                No scores recorded yet.
              </div>
            ) : (
              leaderboard.map((entry, idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-5 items-center p-3.5 mb-1.5 rounded-xl comic-border border transition-all ${
                    idx === 0
                      ? "bg-amber-500/10 border-amber-500/30 text-black"
                      : idx === 1
                        ? "bg-white border-black text-black"
                        : idx === 2
                          ? "bg-amber-800/10 border-amber-800/30 text-black"
                          : "bg-white border-black/80 text-black"
                  }`}
                >
                  <div
                    className={`font-comic tracking-wider text-xs font-bold ${
                      idx === 0
                        ? "text-amber-400"
                        : idx === 1
                          ? "text-black"
                          : idx === 2
                            ? "text-amber-500"
                            : "text-black"
                    }`}
                  >
                    #{idx + 1}
                  </div>
                  <div className="col-span-2 flex flex-col text-left">
                    <span className="text-black text-xs font-bold">
                      {entry.playerName}
                    </span>
                    <span className="text-black text-[11px] font-comic tracking-wider">
                      {entry.companyName}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-md font-comic tracking-wider ${
                        entry.difficulty === "Beginner"
                          ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                          : entry.difficulty === "Professional"
                            ? "bg-cyan-500/10 text-blue-600 border border-cyan-500/20"
                            : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                      }`}
                    >
                      {entry.difficulty}
                    </span>
                  </div>
                  <div className="text-right font-comic tracking-wider font-bold text-black text-xs">
                    {entry.points.toLocaleString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <button
        onClick={onRestart}
        className="flex items-center space-x-2 px-8 py-3.5 bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-slate-950 text-xs font-bold transition-all comic-shadow rounded-xl comic-border cursor-pointer mt-4 group font-comic tracking-wider uppercase tracking-wider"
      >
        <RefreshCw className="w-4 h-4 text-slate-950 group-hover:rotate-180 transition-transform duration-500" />
        <span>ReStart Game</span>
      </button>
    </div>
  );
}
