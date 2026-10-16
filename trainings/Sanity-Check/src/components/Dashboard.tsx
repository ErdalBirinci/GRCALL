import React, { useState } from "react";
import { useGame, RegionName } from "../context/GameContext";
import { UPGRADES, EventOption, GameEventData } from "../data/gameData";
import {
  Shield,
  Users,
  DollarSign,
  Activity,
  Globe,
  CheckCircle2,
  ChevronRight,
  Lock,
  AlertTriangle,
  Server,
  Rocket,
  Leaf,
  Brain,
  Coffee,
  ScrollText,
} from "lucide-react";
import EventModal from "./EventModal";
import VendorTechStack from "./VendorTechStack";
import AuditBossFight from "./AuditBossFight";
import SpecialProjectsPanel from "./SpecialProjectsPanel";
import EsgPanel from "./EsgPanel";
import PtoModal from "./PtoModal";
import { generateRandomChallenge } from "../services/ChallengeService";
import USRegion from "./USRegion";
import EURegion from "./EURegion";
import APACRegion from "./APACRegion";
import RegionTrendChart from "./RegionTrendChart";
import ComplianceBarChart from "./ComplianceBarChart";
import GameLog from "./GameLog";
import { motion, AnimatePresence } from "motion/react";

export default function Dashboard() {
  const { state, dispatch } = useGame();
  const [activeEvent, setActiveEvent] = useState<GameEventData | null>(null);
  const [isPtoModalOpen, setIsPtoModalOpen] = useState(false);
  const [activeRegionTab, setActiveRegionTab] = useState<RegionName>("US");
  const [selectedCategory, setSelectedCategory] = useState<
    "ALL" | "Documentation/Policy" | "Technical Controls"
  >("ALL");
  const [activeTab, setActiveTab] = useState<
    "upgrades" | "tech_stack" | "saas_project" | "esg_fleet" | "game_log"
  >("upgrades");

  const getYearAndQuarter = (turn: number) => {
    const year = Math.ceil(turn / 4);
    const quarter = ((turn - 1) % 4) + 1;
    return `Year ${year}, Q${quarter}`;
  };

  const handleEndTurnClick = () => {
    if (
      state.saasProject.launchedEarly &&
      state.saasProject.turnsSinceLaunchEarly === 1
    ) {
      setActiveEvent({
        id: "evt_saas_breach",
        title: "Catastrophic SaaS Data Breach",
        description:
          "Because you launched the new SaaS product without completing the essential compliance and security checklist, hackers exploited an untested API endpoint. Millions of customer records have been leaked.",
        options: [
          {
            id: "opt_saas_breach_1",
            text: "Face the Music",
            consequences: {
              budget: -500000,
              reputation: -40,
              complianceEffects: { US: -30, EU: -30, APAC: -30 },
            },
          },
        ],
      });
      return;
    }

    if (state.turn === 10 && state.esgScore < 50) {
      setActiveEvent({
        id: "evt_greenwashing",
        title: "Greenwashing Scandal",
        description:
          "Investigative journalists exposed that Sanity Check has made no real effort to reduce its carbon footprint. EU Regulators have stepped in and issued a massive fine.",
        options: [
          {
            id: "opt_greenwashing",
            text: "Pay the fine and issue a public apology",
            consequences: {
              budget: -300000,
              reputation: -25,
            },
          },
        ],
      });
      return;
    }

    if (state.employeeDiscontent >= 60) {
      setActiveEvent({
        id: "evt_whistleblower",
        title: "Insider Threat: The Whistleblower",
        description:
          "Employee discontent has reached a critical level due to strict policies. A disgruntled senior engineer is threatening to leak the source code of Aether365 and report internal compliance failures unless their demands are met.",
        options: [
          {
            id: "opt_whistle_1",
            text: "Conduct Internal Investigation (Costs Manpower)",
            consequences: {
              manpower: -400,
              employeeDiscontent: -60,
            },
          },
          {
            id: "opt_whistle_2",
            text: "Offer Severance Package (Costs Budget)",
            consequences: {
              budget: -150000,
              employeeDiscontent: -60,
            },
          },
          {
            id: "opt_whistle_3",
            text: "Ignore (High risk of massive Reputation loss next turn)",
            consequences: {
              reputation: -30,
              complianceEffects: { US: -15, EU: -15, APAC: -15 },
              employeeDiscontent: -60,
            },
          },
        ],
      });
      return;
    }

    // Generate random regional compliance challenge for this turn
    const challenge = generateRandomChallenge(state);
    setActiveEvent(challenge);
  };

  const handleResolveEvent = (option: EventOption) => {
    dispatch({
      type: "TRIGGER_EVENT",
      payload: {
        description: activeEvent!.title,
        effect: option.consequences,
      },
    });

    // Close modal and end turn
    setActiveEvent(null);
    dispatch({ type: "END_TURN" });
  };

  const filteredUpgrades = UPGRADES.filter(
    (u) => selectedCategory === "ALL" || u.category === selectedCategory,
  );

  return (
    <div className="min-h-screen p-4 md:p-8 font-sans text-black">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Bar */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#f8fafc] border-[6px] border-[#0f172a] p-6 mb-8 shadow-[8px_8px_0_0_#0f172a]">
          <div>
            <h1 className="text-5xl font-bold text-black tracking-tight flex items-center gap-3 font-[Bangers] text-shadow-[2px_2px_0_#fff]">
              <Globe className="text-blue-500 w-10 h-10" />
              Sanity Check
            </h1>
            <p className="text-black bg-white inline-block px-2 border-2 border-black mt-2 uppercase tracking-widest font-bold">
              Turn {state.turn} of {state.maxTurns}{" "}
              <span className="mx-2 opacity-50">|</span>{" "}
              {getYearAndQuarter(state.turn)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex gap-6 items-center">
              <div className="text-center bg-[#d1fae5] border-[3px] border-black shadow-[4px_4px_0_0_#000] p-2 min-w-[80px]">
                <div className="text-black text-[10px] font-bold mb-1 uppercase tracking-wider">
                  Budget
                </div>
                <motion.div
                  key={state.resources.budget}
                  initial={{ scale: 1.2, color: "#10b981" }}
                  animate={{ scale: 1, color: "#000" }}
                  className="text-xl font-[Bangers] flex items-center justify-center gap-1"
                >
                  <DollarSign className="w-4 h-4 opacity-50" />
                  {state.resources.budget.toLocaleString()}
                </motion.div>
              </div>
              <div className="text-center bg-[#dbeafe] border-[3px] border-black shadow-[4px_4px_0_0_#000] p-2 min-w-[80px]">
                <div className="text-black text-[10px] font-bold mb-1 uppercase tracking-wider">
                  Manpower
                </div>
                <motion.div
                  key={state.resources.manpower}
                  initial={{ scale: 1.2, color: "#3b82f6" }}
                  animate={{ scale: 1, color: "#000" }}
                  className="text-xl font-[Bangers] flex items-center justify-center gap-1"
                >
                  <Users className="w-4 h-4 opacity-50" />
                  {state.resources.manpower.toLocaleString()}
                </motion.div>
              </div>
              <div className="text-center bg-[#f3e8ff] border-[3px] border-black shadow-[4px_4px_0_0_#000] p-2 min-w-[80px]">
                <div className="text-black text-[10px] font-bold mb-1 uppercase tracking-wider">
                  Reputation
                </div>
                <motion.div
                  key={state.resources.reputation}
                  initial={{ scale: 1.2, color: "#8b5cf6" }}
                  animate={{ scale: 1, color: "#000" }}
                  className="text-xl font-[Bangers] flex items-center justify-center gap-1"
                >
                  <Activity className="w-4 h-4 opacity-50" />
                  {state.resources.reputation}%
                </motion.div>
              </div>
              <div className="text-center bg-[#bbf7d0] border-[3px] border-black shadow-[4px_4px_0_0_#000] p-2 min-w-[80px]">
                <div className="text-black text-[10px] font-bold mb-1 uppercase tracking-wider">
                  ESG Score
                </div>
                <motion.div
                  key={state.esgScore}
                  initial={{ scale: 1.2, color: "#22c55e" }}
                  animate={{ scale: 1, color: "#000" }}
                  className="text-xl font-[Bangers] flex items-center justify-center gap-1"
                >
                  <Globe className="w-4 h-4 opacity-50" />
                  {state.esgScore}/100
                </motion.div>
              </div>
              <div className="text-center bg-[#fef08a] border-[3px] border-black shadow-[4px_4px_0_0_#000] p-2 min-w-[80px]">
                <div className="text-black text-[10px] font-bold mb-1 uppercase tracking-wider">
                  Sanity
                </div>
                <motion.div
                  key={state.sanity}
                  initial={{ scale: 1.2, color: "#eab308" }}
                  animate={{ scale: 1, color: "#000" }}
                  className={`text-xl font-[Bangers] flex items-center justify-center gap-1 ${state.sanity < 30 ? "text-rose-600" : "text-amber-500"}`}
                >
                  <Brain className="w-4 h-4 opacity-50" />
                  {state.sanity}/100
                </motion.div>
              </div>
            </div>

            <div className="flex gap-4 ml-4">
              <button
                onClick={() => setIsPtoModalOpen(true)}
                className="px-4 py-2 bg-yellow-400 hover:bg-yellow-300 border-[3px] border-black text-black font-[Bangers] text-xl shadow-[4px_4px_0_0_#000] active:translate-y-1 active:shadow-none transition flex items-center gap-2 uppercase tracking-wide"
              >
                <Coffee className="w-5 h-5" />
                Take PTO
              </button>
              <button
                onClick={() => dispatch({ type: "START_GAME" })}
                className="px-4 py-2 bg-white hover:bg-slate-200 border-[3px] border-black text-black font-[Bangers] text-xl shadow-[4px_4px_0_0_#000] active:translate-y-1 active:shadow-none transition uppercase tracking-wide"
              >
                Restart
              </button>
              <button
                onClick={handleEndTurnClick}
                disabled={state.gameOver}
                className="px-6 py-2 bg-[#3b82f6] hover:bg-blue-400 text-white font-[Bangers] text-2xl shadow-[4px_4px_0_0_#000] border-[3px] border-black active:translate-y-1 active:shadow-none transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 group tracking-wide"
              >
                End Turn
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </header>

        {state.gameOver ? (
          <div className="bg-[#ffffff] p-12 border-[6px] border-black text-center shadow-[12px_12px_0_0_#000] max-w-2xl mx-auto mt-20">
            {state.gameOverReason === "VICTORY" ? (
              <>
                <Shield className="w-20 h-20 text-emerald-500 mx-auto mb-6 stroke-[2.5]" />
                <h2 className="text-5xl font-[Bangers] text-black mb-4 uppercase tracking-wide">
                  Global Compliance Master
                </h2>
                <p className="text-black font-sans font-bold mb-8 text-xl">
                  You successfully navigated 4 years of rigorous international
                  audits and crises.
                </p>
              </>
            ) : (
              <>
                <AlertTriangle className="w-20 h-20 text-rose-600 mx-auto mb-6 stroke-[2.5]" />
                <h2 className="text-5xl font-[Bangers] text-black mb-4 uppercase tracking-wide">
                  Board of Directors Fired You
                </h2>
                <p className="text-rose-700 bg-rose-100 border-[3px] border-black p-4 mb-8 text-xl font-sans font-bold inline-block shadow-[4px_4px_0_0_#000]">
                  {state.gameOverReason === "FIRED_BUDGET"
                    ? "The company has gone bankrupt from massive regulatory fines and compliance costs."
                    : state.gameOverReason === "FIRED_AUDIT"
                      ? "You lost the ISO 27001 Certification due to major non-conformities. The board has terminated your contract."
                      : "The company's global reputation has collapsed due to negligence and scandals."}
                </p>
              </>
            )}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-[#f8fafc] p-4 border-[4px] border-black shadow-[4px_4px_0_0_#000]">
                <div className="text-black text-sm mb-1 font-[Bangers] uppercase tracking-wide">Final Budget</div>
                <div
                  className={`text-2xl font-[Bangers] tracking-widest ${state.resources.budget > 0 ? "text-emerald-700" : "text-rose-600"}`}
                >
                  ${Math.max(0, state.resources.budget).toLocaleString()}
                </div>
              </div>
              <div className="bg-[#f8fafc] p-4 border-[4px] border-black shadow-[4px_4px_0_0_#000]">
                <div className="text-black text-sm mb-1 font-[Bangers] uppercase tracking-wide">Final Rep</div>
                <div
                  className={`text-2xl font-[Bangers] tracking-widest ${state.resources.reputation >= 50 ? "text-purple-700" : "text-rose-600"}`}
                >
                  {state.resources.reputation}%
                </div>
              </div>
              <div className="bg-[#f8fafc] p-4 border-[4px] border-black shadow-[4px_4px_0_0_#000]">
                <div className="text-black text-sm mb-1 font-[Bangers] uppercase tracking-wide">
                  Avg Compliance
                </div>
                <div className="text-2xl font-[Bangers] text-blue-700 tracking-widest">
                  {Math.round(
                    (state.regions.US.complianceScore +
                      state.regions.EU.complianceScore +
                      state.regions.APAC.complianceScore) /
                      3,
                  )}
                  /100
                </div>
              </div>
            </div>

            {state.gameOverReason === "VICTORY" && (
              <div className="mb-8 p-4 bg-emerald-950/30 border border-emerald-900/50 rounded-lg">
                <div className="text-emerald-400 font-bold text-lg mb-1">
                  Final Score
                </div>
                <div className="text-3xl font-mono text-white">
                  {Math.round(
                    state.resources.budget / 1000 +
                      state.resources.reputation * 100 +
                      (state.regions.US.complianceScore +
                        state.regions.EU.complianceScore +
                        state.regions.APAC.complianceScore) *
                        50,
                  ).toLocaleString()}{" "}
                  pts
                </div>
              </div>
            )}

            <button
              onClick={() => dispatch({ type: "START_GAME" })}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded transition"
            >
              Play Again
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Section: Regions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex justify-between items-center bg-[#cffafe] border-[4px] border-black p-4 shadow-[6px_6px_0_0_#000]">
                <h2 className="text-3xl font-[Bangers] text-black flex items-center gap-2 tracking-wide uppercase">
                  <Globe className="w-8 h-8 text-blue-500 drop-shadow-[1px_1px_0_#000]" />
                  Global Regions
                </h2>
                <div className="flex bg-[#f1f5f9] border-2 border-black p-1">
                  <button
                    onClick={() => setActiveRegionTab("US")}
                    className={`px-6 py-2 text-xl font-[Bangers] transition-colors border-2 ${activeRegionTab === "US" ? "bg-[#fef08a] text-black border-black shadow-[4px_4px_0_0_#000] translate-y-[-2px]" : "text-black border-transparent hover:bg-slate-300"}`}
                  >
                    US
                  </button>
                  <button
                    onClick={() => setActiveRegionTab("EU")}
                    className={`px-6 py-2 text-xl font-[Bangers] transition-colors border-2 ${activeRegionTab === "EU" ? "bg-[#fef08a] text-black border-black shadow-[4px_4px_0_0_#000] translate-y-[-2px]" : "text-black border-transparent hover:bg-slate-300"}`}
                  >
                    EU
                  </button>
                  <button
                    onClick={() => setActiveRegionTab("APAC")}
                    className={`px-6 py-2 text-xl font-[Bangers] transition-colors border-2 ${activeRegionTab === "APAC" ? "bg-[#fef08a] text-black border-black shadow-[4px_4px_0_0_#000] translate-y-[-2px]" : "text-black border-transparent hover:bg-slate-300"}`}
                  >
                    APAC
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {activeRegionTab === "US" && <USRegion />}
                {activeRegionTab === "EU" && <EURegion />}
                {activeRegionTab === "APAC" && <APACRegion />}
              </div>

              <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <ComplianceBarChart />
                <RegionTrendChart />
              </div>
            </div>

            {/* Side Panel: Investment Center */}
            <div className="lg:col-span-5 flex flex-col h-[calc(100vh-12rem)] min-h-[600px]">
              <div className="flex flex-wrap gap-2 mb-4 bg-[#f1f5f9] border-[4px] border-black p-2 shadow-[6px_6px_0_0_#000]">
                <button
                  onClick={() => setActiveTab("upgrades")}
                  className={`flex-1 min-w-[90px] py-2 px-2 border-[2px] font-[Bangers] text-xl flex items-center justify-center gap-2 transition-all tracking-wide ${
                    activeTab === "upgrades"
                      ? "bg-[#3b82f6] border-black !text-white shadow-[2px_2px_0_0_#000]"
                      : "bg-[#ffffff] border-transparent text-black hover:bg-slate-200"
                  }`}
                >
                  <Shield className="w-5 h-5" />
                  <span>Upgrades</span>
                </button>
                <button
                  onClick={() => setActiveTab("tech_stack")}
                  className={`flex-1 min-w-[90px] py-2 px-2 border-[2px] font-[Bangers] text-xl flex items-center justify-center gap-2 transition-all tracking-wide ${
                    activeTab === "tech_stack"
                      ? "bg-[#6366f1] border-black !text-white shadow-[2px_2px_0_0_#000]"
                      : "bg-[#ffffff] border-transparent text-black hover:bg-slate-200"
                  }`}
                >
                  <Server className="w-5 h-5" />
                  <span>Tech</span>
                </button>
                <button
                  onClick={() => setActiveTab("saas_project")}
                  className={`flex-1 min-w-[90px] py-2 px-2 border-[2px] font-[Bangers] text-xl flex items-center justify-center gap-2 transition-all tracking-wide ${
                    activeTab === "saas_project"
                      ? "bg-[#a855f7] border-black !text-white shadow-[2px_2px_0_0_#000]"
                      : "bg-[#ffffff] border-transparent text-black hover:bg-slate-200"
                  }`}
                >
                  <Rocket className="w-5 h-5" />
                  <span>SaaS</span>
                </button>
                <button
                  onClick={() => setActiveTab("esg_fleet")}
                  className={`flex-1 min-w-[90px] py-2 px-2 border-[2px] font-[Bangers] text-xl flex items-center justify-center gap-2 transition-all tracking-wide ${
                    activeTab === "esg_fleet"
                      ? "bg-[#10b981] border-black !text-white shadow-[2px_2px_0_0_#000]"
                      : "bg-[#ffffff] border-transparent text-black hover:bg-slate-200"
                  }`}
                >
                  <Leaf className="w-5 h-5" />
                  <span>ESG</span>
                </button>
                <button
                  onClick={() => setActiveTab("game_log")}
                  className={`flex-1 min-w-[90px] py-2 px-2 border-[2px] font-[Bangers] text-xl flex items-center justify-center gap-2 transition-all tracking-wide ${
                    activeTab === "game_log"
                      ? "bg-[#f59e0b] border-black !text-white shadow-[2px_2px_0_0_#000]"
                      : "bg-[#ffffff] border-transparent text-black hover:bg-slate-200"
                  }`}
                >
                  <ScrollText className="w-5 h-5" />
                  <span>Log</span>
                </button>
              </div>

              {activeTab === "upgrades" ? (
                <div className="bg-[#f8fafc] border-[6px] border-black flex flex-col flex-1 overflow-hidden shadow-[8px_8px_0_0_#000] rounded-none">
                  <div className="p-6 border-b-[6px] border-black bg-[#cffafe] z-10 shrink-0">
                    <h2 className="text-3xl font-[Bangers] text-black flex items-center gap-2 mb-4 uppercase tracking-wide">
                      <Shield className="w-6 h-6 text-blue-600 drop-shadow-[1px_1px_0_#fff]" />
                      Investment Center
                    </h2>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedCategory("ALL")}
                        className={`text-sm px-4 py-1.5 border-[3px] border-black shadow-[2px_2px_0_0_#000] font-[Bangers] tracking-wide transition-colors ${selectedCategory === "ALL" ? "bg-[#fef08a] text-black" : "bg-[#f1f5f9] text-black hover:bg-slate-200"}`}
                      >
                        All
                      </button>
                      <button
                        onClick={() =>
                          setSelectedCategory("Documentation/Policy")
                        }
                        className={`text-sm px-4 py-1.5 border-[3px] border-black shadow-[2px_2px_0_0_#000] font-[Bangers] tracking-wide transition-colors ${selectedCategory === "Documentation/Policy" ? "bg-[#fef08a] text-black" : "bg-[#f1f5f9] text-black hover:bg-slate-200"}`}
                      >
                        Policy
                      </button>
                      <button
                        onClick={() =>
                          setSelectedCategory("Technical Controls")
                        }
                        className={`text-sm px-4 py-1.5 border-[3px] border-black shadow-[2px_2px_0_0_#000] font-[Bangers] tracking-wide transition-colors ${selectedCategory === "Technical Controls" ? "bg-[#fef08a] text-black" : "bg-[#f1f5f9] text-black hover:bg-slate-200"}`}
                      >
                        Technical
                      </button>
                    </div>
                  </div>
                  <div className="p-4 overflow-y-auto flex-1 space-y-4 custom-scrollbar bg-slate-50">
                    {filteredUpgrades.map((upgrade) => {
                      const canAfford =
                        state.resources.budget >= upgrade.cost &&
                        state.resources.manpower >= upgrade.manpowerCost;

                      return (
                        <div
                          key={upgrade.id}
                          className="bg-white p-4 border-[4px] border-black shadow-[4px_4px_0_0_#000] transition-all"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-[Bangers] text-2xl text-black uppercase tracking-wide">
                              {upgrade.name}
                            </h4>
                            <span className="text-[12px] font-[Bangers] px-2 py-0.5 bg-slate-200 border-2 border-black text-black uppercase tracking-wider">
                              {upgrade.category === "Technical Controls"
                                ? "TECH"
                                : "POLICY"}
                            </span>
                          </div>
                          <p className="text-sm font-sans font-bold text-black/80 mb-4">
                            {upgrade.description}
                          </p>
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="text-sm bg-[#f1f5f9] p-2 flex justify-between items-center border-[3px] border-black shadow-[2px_2px_0_0_#000]">
                              <span className="font-[Bangers] text-black uppercase tracking-wide">Cost</span>
                              <span
                                className={`font-[Bangers] text-lg tracking-widest ${state.resources.budget < upgrade.cost ? "text-rose-600" : "text-black"}`}
                              >
                                ${upgrade.cost.toLocaleString()}
                              </span>
                            </div>
                            <div className="text-sm bg-[#f1f5f9] p-2 flex justify-between items-center border-[3px] border-black shadow-[2px_2px_0_0_#000]">
                              <span className="font-[Bangers] text-black uppercase tracking-wide">Labor</span>
                              <span
                                className={`font-[Bangers] text-lg tracking-widest ${state.resources.manpower < upgrade.manpowerCost ? "text-rose-600" : "text-black"}`}
                              >
                                {upgrade.manpowerCost}h
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {(upgrade.regionTargets === "ALL"
                              ? ["US", "EU", "APAC"]
                              : upgrade.regionTargets
                            ).map((regionName) => {
                              const region = regionName as RegionName;
                              const isPurchased = state.regions[
                                region
                              ].upgrades.includes(upgrade.name);
                              return (
                                <button
                                  key={region}
                                  disabled={isPurchased || !canAfford}
                                  onClick={() =>
                                    dispatch({
                                      type: "APPLY_UPGRADE",
                                      payload: {
                                        region,
                                        upgrade: upgrade.name,
                                        cost: upgrade.cost,
                                        manpowerCost: upgrade.manpowerCost,
                                        complianceBoost:
                                          upgrade.complianceBoost,
                                      },
                                    })
                                  }
                                  className={`flex-1 font-[Bangers] tracking-wide text-lg py-2 px-3 border-[3px] border-black transition-all duration-200 shadow-[2px_2px_0_0_#000] active:translate-y-1 active:shadow-none disabled:shadow-none disabled:translate-y-1 ${
                                    isPurchased
                                      ? "bg-emerald-300 text-black cursor-default"
                                      : canAfford
                                        ? "bg-white text-black hover:bg-slate-200"
                                        : "bg-slate-200 text-slate-500 cursor-not-allowed"
                                  }`}
                                >
                                  {isPurchased
                                    ? "Deployed"
                                    : `Deploy ${region} (+${upgrade.complianceBoost})`}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : activeTab === "tech_stack" ? (
                <VendorTechStack />
              ) : activeTab === "saas_project" ? (
                <SpecialProjectsPanel />
              ) : activeTab === "esg_fleet" ? (
                <EsgPanel />
              ) : (
                <GameLog />
              )}
            </div>
          </div>
        )}
      </div>

      {activeEvent && !state.isAuditActive && !state.isMedicalLeave && (
        <EventModal event={activeEvent} onResolve={handleResolveEvent} />
      )}

      {state.isAuditActive && !state.isMedicalLeave && <AuditBossFight />}

      <AnimatePresence>
        {isPtoModalOpen && (
          <PtoModal onClose={() => setIsPtoModalOpen(false)} />
        )}

        {state.isMedicalLeave && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-[#ffffff] border-[6px] border-black w-full max-w-md shadow-[12px_12px_0_0_#000] overflow-hidden flex flex-col text-center"
            >
              <div className="p-8">
                <div className="bg-rose-100 border-[4px] border-black inline-block p-4 mb-6 shadow-[4px_4px_0_0_#000]">
                  <Brain className="w-16 h-16 text-rose-600 stroke-[2.5]" />
                </div>
                <h2 className="text-5xl font-[Bangers] text-black mb-4 uppercase tracking-wide">
                  Burnout
                </h2>
                <p className="text-black font-sans font-bold mb-8 leading-relaxed text-lg bg-slate-100 border-2 border-black p-4">
                  Your sanity has reached 0. You are forced to take a medical
                  leave to recover. Due to the sudden lack of leadership,
                  compliance will drop by <span className="text-rose-600">20 points</span> across all global regions,
                  and you will lose a full turn.
                </p>

                <button
                  onClick={() => dispatch({ type: "TAKE_MEDICAL_LEAVE" })}
                  className="w-full py-4 bg-rose-500 hover:bg-rose-400 text-black font-[Bangers] text-3xl uppercase tracking-widest border-[4px] border-black shadow-[6px_6px_0_0_#000] active:translate-y-1 active:shadow-none transition-all"
                >
                  Take Mandatory Leave
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
