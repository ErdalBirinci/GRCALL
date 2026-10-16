import React, { useState, useEffect } from "react";
import { useGameContext } from "../GameContext";
import TutorialOverlay from "./TutorialOverlay";
import InterviewModal from "./InterviewModal";
import RandomEventTrigger from "./RandomEventTrigger";
import DocumentReviewView from "./DocumentReviewView";
import NCWriter from "./NCWriter";
import FinalReportCard from "./FinalReportCard";
import StressAnalytics from "./StressAnalytics";
import AuditInsightsModal from "./AuditInsightsModal";
import SettingsModal from "./SettingsModal";
import PolicyLibrary from "./PolicyLibrary";
import HowToPlayModal from "./HowToPlayModal";
import eventsData from "../data/events.json";
import interviewsData from "../data/interviews.json";
import {
  Shield,
  Clock,
  AlertTriangle,
  FileText,
  Users,
  Target,
  Activity,
  CheckCircle2,
  FileSearch,
  Bookmark,
  Award,
  ShieldCheck,
  HelpCircle,
  Settings,
  Save,
} from "lucide-react";
import { initAudio } from "../utils/audio";
import {
  useGameStateSave,
  loadSavedState,
  clearSavedState,
} from "../hooks/useGameStateSave";
import { useBadges, BADGE_DEFINITIONS } from "../hooks/useBadges";

const IconMap: Record<string, React.ElementType> = {
  Award, ShieldCheck, Target, Clock, Users, Shield
};

export default function GameLayout() {
  const {
    gameState,
    setPlayerInfo,
    advancePhase,
    addTimeMinutes,
    loadGame,
    updatePersonalNotes,
    endGame,
  } = useGameContext();
  const [showTutorial, setShowTutorial] = useState(true);
  const [showNCWriter, setShowNCWriter] = useState(false);
  const [showAuditInsights, setShowAuditInsights] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [activeEvent, setActiveEvent] = useState<any>(null);
  const [activeInterview, setActiveInterview] = useState<any>(null);
  const [activeSidebarTab, setActiveSidebarTab] = useState<"evidence" | "history" | "notepad" | "analytics" | "library">("evidence");
  const [evidencePhaseFilter, setEvidencePhaseFilter] = useState<string>("All");
  const [evidenceClauseFilter, setEvidenceClauseFilter] = useState<string>("All");
  const [showSaveToast, setShowSaveToast] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const { unlockedBadges } = useBadges();

  useGameStateSave(gameState, () => {
    setShowSaveToast(true);
    setTimeout(() => {
      setShowSaveToast(false);
    }, 2000);
  });

  const formatTime = (minutes: number) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;
  };

  const currentDay = Math.floor(gameState.elapsedTimeMinutes / 480) + 1;
  const stressLevel = Math.min(
    100,
    gameState.score.minorNCs * 15 + gameState.score.majorNCs * 30,
  );

  useEffect(() => {
    if (
      gameState.currentPhase !== "Setup" &&
      gameState.currentPhase !== "Audit Complete" &&
      !showTutorial &&
      !activeEvent &&
      !activeInterview
    ) {
      if (gameState.elapsedTimeMinutes >= gameState.maxTimeMinutes) {
        endGame();
        return;
      }

      const interval = setInterval(() => {
        if (Math.random() < 0.05) {
          const randomEvent =
            eventsData[Math.floor(Math.random() * eventsData.length)];
          setActiveEvent(randomEvent);
        }
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [
    gameState.currentPhase,
    showTutorial,
    activeEvent,
    activeInterview,
    gameState.elapsedTimeMinutes,
    gameState.maxTimeMinutes,
    endGame,
  ]);

  const triggerInterview = () => {
    const randomInterview =
      interviewsData[Math.floor(Math.random() * interviewsData.length)];
    setActiveInterview(randomInterview);
    addTimeMinutes(15);
  };

  if (gameState.currentPhase === "Setup") {
    const hasSave = !!localStorage.getItem("iso27001_sim_save");

    return (
      <div className="min-h-screen bg-yellow-400 flex flex-col items-center justify-center p-4 font-sans text-black" style={{ backgroundImage: 'radial-gradient(circle, #fcd34d 2px, transparent 2px)', backgroundSize: '24px 24px' }}>
        <div className="bg-white p-10 comic-border comic-shadow max-w-md w-full text-center relative overflow-hidden transform -rotate-1">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Shield className="w-64 h-64 text-red-500" />
          </div>
          <div className="flex justify-center mb-6 relative z-10">
            <div className="p-4 bg-red-500 comic-border shadow-[4px_4px_0_0_#000]">
              <Shield className="w-16 h-16 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-comic tracking-wider text-black mb-2 relative z-10 uppercase">
            Splendid
          </h1>
          <p className="text-red-500 text-2xl font-comic tracking-widest mb-8 relative z-10 uppercase">
            ISO-lation
          </p>

          <div className="space-y-4 relative z-10 font-comic text-xl">
            {hasSave && (
              <button
                onClick={() => {
                  const saved = loadSavedState();
                  if (saved) {
                    loadGame(saved);
                    setShowTutorial(false);
                    initAudio();
                  }
                }}
                className="w-full comic-button bg-cyan-400 text-black py-4 flex items-center justify-center gap-2 tracking-widest"
              >
                <Clock className="w-6 h-6" /> Continue Audit (Load Save)
              </button>
            )}
            <button
              onClick={() => {
                clearSavedState();
                advancePhase(); // moves to Stage 1
                initAudio();
                setShowTutorial(true);
              }}
              className="w-full comic-button bg-red-500 text-white py-4 tracking-widest"
            >
              Start Fresh Audit
            </button>
            <button
              onClick={() => setShowHowToPlay(true)}
              className="w-full comic-button bg-white text-black py-3 flex items-center justify-center gap-2 tracking-widest"
            >
              <HelpCircle className="w-6 h-6" /> How to Play
            </button>
          </div>

          {unlockedBadges.length > 0 && (
            <div className="mt-8 pt-6 border-t-[3px] border-black relative z-10 font-sans">
              <h3 className="text-sm font-bold text-black uppercase tracking-widest flex justify-center items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-red-500" /> Career Achievements
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {unlockedBadges.map(badgeId => {
                  const badgeDef = BADGE_DEFINITIONS.find(b => b.id === badgeId);
                  if (!badgeDef) return null;
                  const IconComponent = IconMap[badgeDef.icon] || Shield;
                  return (
                    <div 
                      key={badgeId} 
                      className="group relative flex items-center justify-center bg-cyan-400 comic-border w-12 h-12 text-black hover:bg-cyan-300 transition-colors comic-shadow-sm"
                    >
                      <IconComponent className="w-6 h-6" />
                      <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black px-3 py-1 comic-border comic-shadow-sm whitespace-nowrap z-50 pointer-events-none text-sm font-bold">
                        <span className="block">{badgeDef.name}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-yellow-400 flex flex-col font-sans text-black selection:bg-cyan-400" style={{ backgroundImage: 'radial-gradient(circle, #fcd34d 2px, transparent 2px)', backgroundSize: '24px 24px' }}>
      {showTutorial && (
        <TutorialOverlay onComplete={() => setShowTutorial(false)} />
      )}
      {showNCWriter && <NCWriter onClose={() => setShowNCWriter(false)} />}
      {showAuditInsights && <AuditInsightsModal onClose={() => setShowAuditInsights(false)} />}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} onReplayTutorial={() => setShowTutorial(true)} />}
      {activeEvent && (
        <RandomEventTrigger
          event={activeEvent}
          onComplete={() => setActiveEvent(null)}
        />
      )}
      {activeInterview && (
        <InterviewModal
          interview={activeInterview}
          onComplete={() => setActiveInterview(null)}
        />
      )}
      {gameState.currentPhase === "Audit Complete" && <FinalReportCard />}

      {/* COMMAND CENTER TOP NAV */}
      <header className="bg-white border-[3px] border-black px-6 py-4 flex items-center justify-between sticky top-0 z-10 comic-shadow m-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-500 comic-border animate-pulse shadow-[2px_2px_0_0_#000]">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-comic tracking-widest text-black uppercase">
                {gameState.companyName}
              </h1>
              <p className="text-sm text-red-500 font-bold uppercase tracking-widest">
                Active Audit
              </p>
            </div>
          </div>

          <div className="h-10 w-[3px] bg-black mx-4"></div>

          <div>
            <div className="flex items-center gap-2 text-black text-sm font-bold uppercase tracking-wider mb-1 font-comic">
              <Clock className="w-4 h-4" /> Time Remaining
            </div>
            <div className="flex items-end gap-2">
              <span
                className={`text-3xl font-comic tracking-widest leading-none ${gameState.maxTimeMinutes - gameState.elapsedTimeMinutes < 120 ? "text-red-500 animate-pulse" : "text-black"}`}
              >
                {formatTime(
                  Math.max(
                    0,
                    gameState.maxTimeMinutes - gameState.elapsedTimeMinutes,
                  ),
                )}
              </span>
              <span className="text-lg font-comic text-stone-600 mb-0.5">
                / {Math.floor(gameState.maxTimeMinutes / 60)}h
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-8">
          {/* AUDITEE PATIENCE METER */}
          <div className="w-48 hidden lg:block">
            <div className="flex justify-between items-end mb-2">
              <div className="flex items-center gap-2 text-sm font-comic uppercase tracking-widest text-black">
                <Users className="w-4 h-4" /> Patience
              </div>
              <span
                className={`text-sm font-bold ${gameState.auditeePatience < 30 ? "text-red-500 animate-pulse" : gameState.auditeePatience < 60 ? "text-yellow-500" : "text-cyan-500"}`}
              >
                {gameState.auditeePatience}%
              </span>
            </div>
            <div className="h-4 w-full bg-white comic-border">
              <div
                className={`h-full transition-all duration-500 border-r-[3px] border-black ${gameState.auditeePatience < 30 ? "bg-red-500" : gameState.auditeePatience < 60 ? "bg-yellow-400" : "bg-cyan-400"}`}
                style={{ width: `${gameState.auditeePatience}%` }}
              ></div>
            </div>
          </div>

          {/* STRESS LEVEL METER */}
          <div className="w-48">
            <div className="flex justify-between items-end mb-2">
              <div className="flex items-center gap-2 text-sm font-comic uppercase tracking-widest text-black">
                <Activity className="w-4 h-4" /> Org Stress
              </div>
              <span
                className={`text-sm font-bold ${stressLevel > 75 ? "text-red-500 animate-pulse" : stressLevel > 40 ? "text-yellow-500" : "text-cyan-500"}`}
              >
                {stressLevel}%
              </span>
            </div>
            <div className="h-4 w-full bg-white comic-border">
              <div
                className={`h-full transition-all duration-1000 border-r-[3px] border-black ${stressLevel > 75 ? "bg-red-500" : stressLevel > 40 ? "bg-yellow-400" : "bg-cyan-400"}`}
                style={{ width: `${stressLevel}%` }}
              ></div>
            </div>
          </div>

          <div className="h-10 w-[3px] bg-black"></div>

          <div className="text-right flex items-center gap-3">
            <div>
              <div className="text-sm font-comic text-black uppercase tracking-widest mb-1">
                Current Phase
              </div>
              <div className="text-sm font-bold text-black bg-cyan-400 px-3 py-1 comic-border comic-shadow-sm uppercase">
                {gameState.currentPhase}
              </div>
            </div>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 bg-yellow-400 text-black comic-border comic-shadow-sm hover:bg-yellow-300 transition-colors ml-2"
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* LEFT SIDEBAR: AUDITOR'S CLIPBOARD */}
        <aside className="w-[380px] bg-white border-[3px] border-black flex flex-col overflow-hidden comic-shadow m-4 z-10">
          <div className="p-6 border-b-[3px] border-black bg-yellow-400" style={{ backgroundImage: 'radial-gradient(circle, #fcd34d 2px, transparent 2px)', backgroundSize: '16px 16px' }}>
            <h3 className="text-sm font-comic text-black uppercase tracking-widest mb-4 flex items-center gap-2 bg-white px-3 py-1 comic-border w-max comic-shadow-sm">
              <FileSearch className="w-4 h-4 text-red-500" /> Operational Metrics
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-6 font-comic">
              <div className="bg-white comic-border p-3 text-center transition-all hover:bg-cyan-50 comic-shadow-sm">
                <span className="block text-4xl font-comic text-black tracking-widest">
                  {gameState.score.conformities}
                </span>
                <span className="text-sm uppercase font-bold text-black tracking-widest">
                  Conformities
                </span>
              </div>
              <div className="bg-white comic-border p-3 text-center transition-all hover:bg-cyan-50 comic-shadow-sm">
                <span className="block text-4xl font-comic text-black tracking-widest">
                  {gameState.score.points}
                </span>
                <span className="text-sm uppercase font-bold text-black tracking-widest">
                  Total Points
                </span>
              </div>
              <div className="bg-white comic-border p-3 text-center transition-all hover:bg-cyan-50 comic-shadow-sm">
                <span className="block text-4xl font-comic text-black tracking-widest">
                  {gameState.score.minorNCs}
                </span>
                <span className="text-sm uppercase font-bold text-black tracking-widest">
                  Minor NCs
                </span>
              </div>
              <div className="bg-white comic-border p-3 text-center transition-all hover:bg-red-50 comic-shadow-sm">
                <span className="block text-4xl font-comic text-black tracking-widest">
                  {gameState.score.majorNCs}
                </span>
                <span className="text-sm uppercase font-bold text-black tracking-widest">
                  Major NCs
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowNCWriter(true)}
              className="w-full comic-button bg-cyan-400 hover:bg-cyan-300 text-black text-lg font-comic tracking-widest py-3 mb-3 flex items-center justify-center gap-2 uppercase"
            >
              <FileText className="w-5 h-5" /> Open NC Writer
            </button>
            <button
              onClick={() => advancePhase()}
              disabled={gameState.currentPhase === "Audit Complete"}
              className="w-full comic-button bg-white hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed text-black text-lg font-comic tracking-widest py-3 flex items-center justify-center gap-2 mb-3 uppercase"
            >
              <CheckCircle2 className="w-5 h-5" /> Advance Phase
            </button>
            <button
              onClick={() => setShowAuditInsights(true)}
              className="w-full comic-button bg-red-500 hover:bg-red-400 text-white text-lg font-comic tracking-widest py-3 flex items-center justify-center gap-2 uppercase"
            >
              <Activity className="w-5 h-5" /> Audit Insights
            </button>
          </div>

          <div className="flex flex-wrap bg-white border-b-[3px] border-black p-2 gap-1 shrink-0 font-comic uppercase tracking-widest">
            <button
              onClick={() => setActiveSidebarTab("evidence")}
              className={`flex-1 py-2 px-2 text-sm font-bold transition-colors whitespace-nowrap ${
                activeSidebarTab === "evidence"
                  ? "bg-cyan-400 text-black comic-border shadow-[2px_2px_0_0_#000]"
                  : "text-black hover:bg-yellow-100 border-[3px] border-transparent"
              }`}
            >
              Evidence ({gameState.collectedEvidence.length})
            </button>
            <button
              onClick={() => setActiveSidebarTab("notepad")}
              className={`flex-1 py-2 px-2 text-sm font-bold transition-colors whitespace-nowrap ${
                activeSidebarTab === "notepad"
                  ? "bg-cyan-400 text-black comic-border shadow-[2px_2px_0_0_#000]"
                  : "text-black hover:bg-yellow-100 border-[3px] border-transparent"
              }`}
            >
              Notepad
            </button>
            <button
              onClick={() => setActiveSidebarTab("history")}
              className={`flex-1 py-2 px-2 text-sm font-bold transition-colors whitespace-nowrap ${
                activeSidebarTab === "history"
                  ? "bg-cyan-400 text-black comic-border shadow-[2px_2px_0_0_#000]"
                  : "text-black hover:bg-yellow-100 border-[3px] border-transparent"
              }`}
            >
              History
            </button>
            <button
              onClick={() => setActiveSidebarTab("analytics")}
              className={`flex-1 py-2 px-2 text-sm font-bold transition-colors whitespace-nowrap ${
                activeSidebarTab === "analytics"
                  ? "bg-cyan-400 text-black comic-border shadow-[2px_2px_0_0_#000]"
                  : "text-black hover:bg-yellow-100 border-[3px] border-transparent"
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveSidebarTab("library")}
              className={`flex-1 py-2 px-2 text-sm font-bold transition-colors whitespace-nowrap ${
                activeSidebarTab === "library"
                  ? "bg-cyan-400 text-black comic-border shadow-[2px_2px_0_0_#000]"
                  : "text-black hover:bg-yellow-100 border-[3px] border-transparent"
              }`}
            >
              Library
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {activeSidebarTab === "evidence" && (() => {
              const uniquePhases = Array.from(new Set(gameState.collectedEvidence.map(ev => ev.phaseCollected)));
              const uniqueClauses = Array.from(new Set(gameState.collectedEvidence.map(ev => ev.correctClause).filter(Boolean)));
              
              const filteredEvidence = gameState.collectedEvidence.filter(ev => {
                const matchPhase = evidencePhaseFilter === "All" || ev.phaseCollected === evidencePhaseFilter;
                const matchClause = evidenceClauseFilter === "All" || (ev.correctClause && ev.correctClause === evidenceClauseFilter);
                return matchPhase && matchClause;
              });

              return (
              <div className="flex flex-col h-full">
                {gameState.collectedEvidence.length > 0 && (
                  <div className="flex flex-col gap-2 mb-4">
                    <select 
                      className="text-xs p-2 border border-stone-200 rounded bg-white text-stone-700 outline-none focus:border-teal-500"
                      value={evidencePhaseFilter}
                      onChange={(e) => setEvidencePhaseFilter(e.target.value)}
                    >
                      <option value="All">All Phases</option>
                      {uniquePhases.map(phase => (
                        <option key={phase} value={phase}>{phase}</option>
                      ))}
                    </select>
                    
                    {uniqueClauses.length > 0 && (
                      <select 
                        className="text-xs p-2 border border-stone-200 rounded bg-white text-stone-700 outline-none focus:border-teal-500"
                        value={evidenceClauseFilter}
                        onChange={(e) => setEvidenceClauseFilter(e.target.value)}
                      >
                        <option value="All">All Clauses</option>
                        {uniqueClauses.map(clause => (
                          <option key={clause} value={clause}>Clause {clause}</option>
                        ))}
                      </select>
                    )}
                  </div>
                )}
                
                {filteredEvidence.length === 0 ? (
                  <p className="text-xs text-stone-500 italic">
                    {gameState.collectedEvidence.length === 0 
                      ? "Bag is empty. Inspect the target to gather evidence." 
                      : "No evidence matches the selected filters."}
                  </p>
                ) : (
                  <div className="space-y-3 overflow-y-auto pr-1 pb-4">
                    {filteredEvidence.map((ev) => (
                      <div
                        key={ev.id}
                        className="p-3 rounded-lg border border-stone-200 bg-[#FAF9F6] text-xs group hover:border-teal-300 transition-all cursor-default relative"
                      >
                        <div className="font-bold text-stone-800 mb-1 group-hover:text-teal-600 transition-colors pr-12">
                          {ev.title}
                        </div>
                        {ev.correctClause && (
                          <span className="absolute top-3 right-3 text-[9px] font-bold bg-stone-200 text-stone-600 px-1.5 py-0.5 rounded">
                            {ev.correctClause}
                          </span>
                        )}
                        <div className="text-stone-500 line-clamp-3">
                          {ev.description}
                        </div>
                        <div className="mt-2 text-[9px] font-bold text-stone-400 uppercase tracking-wider">
                          Phase: {ev.phaseCollected}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              );
            })()}

            {activeSidebarTab === "history" && (
              <div>
                {gameState.notes.length === 0 ? (
                  <p className="text-sm font-comic text-stone-500 italic">
                    No actions recorded yet.
                  </p>
                ) : (
                  <div className="space-y-3 font-comic text-sm">
                    {[...gameState.notes].reverse().map((note) => (
                      <div
                        key={note.id}
                        className="p-3 bg-white comic-border comic-shadow-sm text-black"
                      >
                        <div className="text-red-600 font-bold mb-1">
                          [{formatTime(note.timestampMinutes)}]
                        </div>
                        <div className="text-black font-sans text-xs leading-relaxed">
                          {note.content}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeSidebarTab === "notepad" && (
              <div className="h-full flex flex-col font-comic">
                <p className="text-sm text-stone-500 mb-3 italic">
                  Scratchpad for temporary clues and observations.
                </p>
                <textarea
                  className="flex-1 w-full bg-yellow-50 comic-border p-3 text-lg font-comic text-black focus:outline-none focus:ring-4 focus:ring-cyan-400 resize-none comic-shadow-inner"
                  placeholder="Type your notes here..."
                  value={gameState.personalNotes || ""}
                  onChange={(e) => updatePersonalNotes(e.target.value)}
                />
              </div>
            )}

            {activeSidebarTab === "analytics" && (
              <StressAnalytics />
            )}

            {activeSidebarTab === "library" && (
              <PolicyLibrary />
            )}
          </div>
        </aside>

        {/* MAIN STAGE WORKSPACE */}
        <section className="flex-1 p-8 overflow-y-auto relative">
          <div className="max-w-5xl mx-auto">
            {/* Phase Introduction Header */}
            <div className="mb-8 pl-6 py-2 border-l-[6px] border-black bg-white comic-border comic-shadow p-6">
              <h2 className="text-4xl font-comic text-black tracking-widest mb-2 uppercase">
                {gameState.currentPhase} Operations
              </h2>
              <p className="text-black font-comic text-lg max-w-2xl">
                Deploy your investigative tools. Review provided documentation,
                interview personnel, and maintain situational awareness for
                unexpected security incidents.
              </p>
            </div>

            {/* Dynamic Content based on Phase */}
            {gameState.currentPhase === "Stage 1 Document Review" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <DocumentReviewView />
              </div>
            )}

            {gameState.currentPhase === "Stage 2 Interviews" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 mb-8">
                <div className="bg-white comic-border p-8 relative overflow-hidden group comic-shadow">
                  <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                    <Users className="w-64 h-64 text-red-600" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-4xl font-comic text-black mb-4 uppercase tracking-widest">
                      Interrogation Suite Active
                    </h3>
                    <p className="text-black font-comic text-xl max-w-xl mb-8">
                      Select employees at random to verify the operational
                      reality of the ISMS. Look for discrepancies between
                      documented policies and actual behavior.
                    </p>
                    <button
                      onClick={triggerInterview}
                      className="px-8 py-4 comic-button bg-cyan-400 hover:bg-cyan-300 text-black font-comic text-2xl uppercase tracking-widest flex items-center gap-3"
                    >
                      <Users className="w-8 h-8" />
                      Summon Next Auditee
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Save Toast Notification */}
      <div
        className={`fixed bottom-4 right-4 bg-white comic-border comic-shadow-sm text-black px-4 py-2 flex items-center gap-2 transition-all duration-300 transform ${
          showSaveToast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
        } z-50`}
      >
        <Save className="w-5 h-5 text-red-500" />
        <span className="text-lg font-comic tracking-widest uppercase">Progress saved</span>
      </div>
    </div>
  );
}
