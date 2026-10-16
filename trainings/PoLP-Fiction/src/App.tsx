/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import {
  Shield,
  FileCheck,
  AlertCircle,
  CheckCircle2,
  Lock,
  Clock,
  Heart,
  HelpCircle,
  RefreshCw,
  ChevronRight,
  Play,
  BookOpen,
  User,
  X,
  Zap,
  Award,
  Flame,
  Sparkles
} from "lucide-react";
import { levels, accessLevels, validateRBACMatrix } from "./rbac";
import { playSound } from "./audio";

const tourSteps = [
  {
    title: "WELCOME TO POLP FICTION!",
    description:
      "A rogue operative is trying to grant super-admin access to everyone! Your comic hero mission: enforce the Principle of Least Privilege (PoLP) and stop privilege escalation before time runs out!",
    icon: <Shield className="w-12 h-12 text-black" />,
  },
  {
    title: "THE AUTHORIZATION MATRIX",
    description:
      "Assign each operative the bare minimum access level required for their role: 'Read' (view only), 'Write' (full access), or 'None' (zero access). Watch out for dangerous Segregation of Duties conflicts!",
    icon: <FileCheck className="w-12 h-12 text-black" />,
  },
  {
    title: "5 LIVES & 3 HEROIC HINTS",
    description:
      "Every failed audit costs 1 Life! You have 5 attempts and 3 secret hints. If lives hit 0, headquarters locks down!",
    icon: <Heart className="w-12 h-12 text-[#FF3366] fill-[#FF3366]" />,
  },
  {
    title: "TIME & SCORE RATING",
    description:
      "Speed and precision boost your final Audit Rating (XP). Gear up, auditor! The security of the realm rests on your matrix!",
    icon: <Clock className="w-12 h-12 text-black" />,
  },
];

export default function App() {
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const currentLevel = levels[currentLevelIndex];

  const [selections, setSelections] = useState(() => {
    const init: Record<string, Record<string, string>> = {};
    currentLevel.roles.forEach((r) => {
      init[r.id] = {};
      currentLevel.systems.forEach((s) => {
        init[r.id][s.id] = accessLevels.NONE;
      });
    });
    return init;
  });

  const [validationResult, setValidationResult] = useState<{
    isCorrect: boolean;
    errors: any[];
    corrects: any[];
    correctCount: number;
    totalCount: number;
  } | null>(null);

  // Gamification state
  const [attempts, setAttempts] = useState(5);
  const [hints, setHints] = useState(3);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [burstEffect, setBurstEffect] = useState<string | null>(null);
  const maxAttempts = 5;

  // Modals state
  const [showTour, setShowTour] = useState(true);
  const [tourStep, setTourStep] = useState(0);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [selectedRoleLore, setSelectedRoleLore] = useState<any | null>(null);

  // Crosshair highlight states
  const [hoveredRole, setHoveredRole] = useState<string | null>(null);
  const [hoveredSystem, setHoveredSystem] = useState<string | null>(null);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (!validationResult?.isCorrect && !isGameOver && !showTour) {
      interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [validationResult?.isCorrect, isGameOver, showTour]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const calculateScore = () => {
    const baseScore = 10000;
    const timePenalty = timeElapsed * 10;
    const attemptPenalty = (5 - attempts) * 500;
    const hintPenalty = (3 - hints) * 1000;
    return Math.max(0, baseScore - timePenalty - attemptPenalty - hintPenalty);
  };

  const triggerBurst = (text: string) => {
    setBurstEffect(text);
    setTimeout(() => setBurstEffect(null), 1200);
  };

  const handleSelect = (roleId: string, systemId: string, value: string) => {
    if (validationResult?.isCorrect || isGameOver) return;
    playSound.hover();

    setSelections((prev) => ({
      ...prev,
      [roleId]: {
        ...prev[roleId],
        [systemId]: value,
      },
    }));
    setValidationResult(null);
  };

  const handleValidate = () => {
    const res = validateRBACMatrix(selections, currentLevelIndex);
    if (!res.isCorrect) {
      playSound.error();
      triggerBurst("POW! VIOLATION!");
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      const newAttempts = attempts - 1;
      setAttempts(newAttempts);
      if (newAttempts <= 0) {
        setIsGameOver(true);
        triggerBurst("BOOM! AUDIT FAILED!");
        playSound.gameover();
      }
    } else {
      playSound.success();
      triggerBurst("BAM! PASSED!");
    }
    setValidationResult(res);
  };

  const handleUseHint = () => {
    if (hints <= 0 || validationResult?.isCorrect || isGameOver) return;

    const currentStatus = validateRBACMatrix(selections, currentLevelIndex);
    if (currentStatus.isCorrect) return;

    const firstError = currentStatus.errors[0];
    if (firstError) {
      playSound.select();
      triggerBurst("ZAP! HINT!");
      setSelections((prev) => ({
        ...prev,
        [firstError.role]: {
          ...prev[firstError.role],
          [firstError.system]: firstError.expected,
        },
      }));
      setHints((prev) => prev - 1);
      setValidationResult(null);
    }
  };

  const initLevel = (levelIdx: number) => {
    const level = levels[levelIdx];
    const init: Record<string, Record<string, string>> = {};
    level.roles.forEach((r) => {
      init[r.id] = {};
      level.systems.forEach((s) => {
        init[r.id][s.id] = accessLevels.NONE;
      });
    });
    setSelections(init);
    setValidationResult(null);
    setAttempts(maxAttempts);
    setHints(3);
    setTimeElapsed(0);
    setIsGameOver(false);
  };

  const handleRestart = () => {
    playSound.select();
    initLevel(currentLevelIndex);
  };

  const handleNextLevel = () => {
    playSound.select();
    if (currentLevelIndex < levels.length - 1) {
      setCurrentLevelIndex((prev) => prev + 1);
      initLevel(currentLevelIndex + 1);
    }
  };

  const isWon = validationResult?.isCorrect;
  const uiScore = isWon
    ? calculateScore()
    : validationResult
      ? Math.floor(
          (validationResult.correctCount / validationResult.totalCount) * 1000,
        )
      : 0;

  return (
    <div className="min-h-screen bg-[#FEF9E7] bg-halftone text-black font-sans flex flex-col overflow-hidden select-none w-full relative">
      
      {/* Floating Comic Action Burst Effect */}
      {burstEffect && (
        <div className="fixed inset-0 pointer-events-none z-[200] flex items-center justify-center">
          <div className="animate-pow bg-[#FFE600] border-4 border-black p-6 rounded-3xl shadow-[10px_10px_0px_#000] rotate-[-6deg] text-center">
            <span className="font-comic text-4xl sm:text-6xl uppercase tracking-wider text-black block -stroke-1 drop-shadow-md">
              {burstEffect}
            </span>
          </div>
        </div>
      )}

      {/* Tour Overlay Comic Modal */}
      {showTour && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="comic-box-lg bg-[#FFE600] w-full max-w-lg flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 rotate-[-1deg]">
            
            {/* Header Comic Banner */}
            <div className="bg-black text-white p-3 flex justify-between items-center border-b-4 border-black">
              <span className="font-comic text-lg text-[#FFE600] tracking-wider flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#FFE600] fill-[#FFE600]" /> POLP FICTION ISSUE #01
              </span>
              <span className="bg-[#FF2E63] text-white font-mono text-[10px] font-bold px-2 py-0.5 border border-white uppercase">
                PANEL {tourStep + 1}/{tourSteps.length}
              </span>
            </div>

            <div className="p-6 sm:p-8 flex flex-col items-center text-center bg-white m-3 border-3 border-black shadow-[4px_4px_0px_#000]">
              <div className="w-20 h-20 bg-[#00E5FF] border-3 border-black rounded-full flex items-center justify-center mb-4 shadow-[4px_4px_0px_#000] rotate-3">
                {tourSteps[tourStep].icon}
              </div>

              <h2 className="font-comic text-3xl font-black text-black mb-3 tracking-wide uppercase">
                {tourSteps[tourStep].title}
              </h2>
              <p className="text-black font-bold text-base leading-snug">
                {tourSteps[tourStep].description}
              </p>
            </div>

            <div className="p-4 bg-[#FFE600] border-t-4 border-black flex items-center justify-between">
              <button
                onClick={() => setShowTour(false)}
                className="comic-btn bg-white text-black px-4 py-2 text-sm font-black uppercase"
              >
                SKIP INTRO
              </button>
              <button
                onClick={() => {
                  playSound.select();
                  if (tourStep < tourSteps.length - 1) {
                    setTourStep((prev) => prev + 1);
                  } else {
                    setShowTour(false);
                  }
                }}
                className="comic-btn bg-[#FF2E63] text-white px-6 py-2.5 text-base font-black uppercase flex items-center gap-2"
              >
                {tourStep < tourSteps.length - 1 ? (
                  <>
                    NEXT PANEL <ChevronRight className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    ENTER MATRIX <Play className="w-5 h-5 fill-current" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* How To Play Comic Guide Modal */}
      {showHowToPlay && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="comic-box-lg bg-white w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            
            <div className="flex items-center justify-between p-5 bg-[#FFE600] border-b-4 border-black">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black text-[#FFE600] border-2 border-black rounded-lg flex items-center justify-center font-comic text-xl">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-comic text-2xl font-black text-black tracking-wide">HOW TO PLAY: POLP FICTION</h2>
                  <p className="font-mono text-xs font-bold text-black uppercase">THE OFFICIAL AUDITOR MANUAL</p>
                </div>
              </div>
              <button 
                onClick={() => setShowHowToPlay(false)}
                className="comic-btn bg-white p-2 text-black hover:bg-[#FF2E63] hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 sm:p-8 overflow-y-auto text-black leading-relaxed space-y-6 custom-scrollbar bg-[#FEF9E7]">
              
              <section className="comic-box p-5 bg-white">
                <h3 className="font-comic text-2xl font-black text-black mb-2 flex items-center gap-2">
                  <Shield className="w-6 h-6 text-[#FF2E63]" />
                  1. THE AUDIT MISSION
                </h3>
                <p className="text-sm font-bold text-black">
                  Your mission is to configure the RBAC (Role-Based Access Control) matrix by enforcing the <strong>Principle of Least Privilege (PoLP)</strong>. Grant each role the minimum access required—no more, no less!
                </p>
              </section>

              <div className="grid sm:grid-cols-2 gap-6">
                <section className="comic-box p-5 bg-[#00E5FF]">
                  <h3 className="font-comic text-xl font-black text-black mb-3 flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-black" />
                    2. ACCESS LEVELS
                  </h3>
                  <ul className="space-y-2 text-xs font-bold">
                    <li className="bg-white p-2 border-2 border-black flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-slate-300 border border-black"></span>
                      <div><strong>NONE:</strong> Completely blocked from system.</div>
                    </li>
                    <li className="bg-white p-2 border-2 border-black flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-blue-400 border border-black"></span>
                      <div><strong>READ:</strong> Can view data only.</div>
                    </li>
                    <li className="bg-white p-2 border-2 border-black flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#00E676] border border-black"></span>
                      <div><strong>WRITE:</strong> Can modify & edit system data.</div>
                    </li>
                  </ul>
                </section>

                <section className="comic-box p-5 bg-[#FFE600]">
                  <h3 className="font-comic text-xl font-black text-black mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-black" />
                    3. HOW TO CLICK & CYCLE
                  </h3>
                  <p className="text-xs font-bold mb-3">
                    Clicking a cell cycles through permission levels:
                  </p>
                  <div className="flex items-center gap-1 font-mono text-xs font-bold bg-white p-2 border-2 border-black justify-center">
                    <span className="text-slate-600">NONE</span>
                    <ChevronRight className="w-4 h-4 text-black" />
                    <span className="text-blue-600">READ</span>
                    <ChevronRight className="w-4 h-4 text-black" />
                    <span className="text-emerald-700">WRITE</span>
                  </div>
                </section>
              </div>

              <section className="comic-box-red p-5">
                <h3 className="font-comic text-xl font-black text-white mb-2 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-white fill-white" />
                  4. PENALTIES & LIVES
                </h3>
                <ul className="list-disc list-inside text-xs font-bold space-y-1 text-white">
                  <li>You start with <strong>5 Lives (Attempts)</strong>.</li>
                  <li>Each failed matrix validation costs <strong>1 Life</strong>.</li>
                  <li>Incorrect cells highlight in red. Hover over them to reveal security violation hints!</li>
                </ul>
              </section>

            </div>
            
            <div className="p-4 border-t-4 border-black bg-[#FFE600] flex justify-end">
              <button
                onClick={() => {
                  playSound.select();
                  setShowHowToPlay(false);
                }}
                className="comic-btn bg-[#FF2E63] text-white px-8 py-3 text-base font-black uppercase"
              >
                GOT IT, LETS AUDIT!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Employee Secret Lore Comic Dossier Modal */}
      {selectedRoleLore && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200" onClick={() => setSelectedRoleLore(null)}>
          <div className="comic-box-lg bg-[#FFE600] w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200 rotate-[1deg]" onClick={(e) => e.stopPropagation()}>
            <div className="bg-black p-5 relative border-b-4 border-black text-white flex justify-between items-center">
              <span className="font-comic text-xl text-[#00E5FF] tracking-wider flex items-center gap-2">
                <User className="w-5 h-5 text-[#00E5FF]" /> SECRET DOSSIER
              </span>
              <button onClick={() => setSelectedRoleLore(null)} className="comic-btn bg-[#FF2E63] text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 bg-white m-3 border-3 border-black shadow-[4px_4px_0px_#000]">
              <div className="w-16 h-16 bg-[#00E5FF] border-3 border-black rounded-2xl flex items-center justify-center mb-3 shadow-[3px_3px_0px_#000]">
                <User className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-comic text-2xl font-black text-black">{selectedRoleLore.name}</h3>
              <p className="font-mono text-xs font-bold text-[#FF2E63] uppercase tracking-wider mb-4">DEPARTMENT: {selectedRoleLore.dept}</p>

              <div className="space-y-3">
                <div className="bg-[#FEF9E7] p-3 border-2 border-black">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-600 block">CLEARANCE LEVEL</span>
                  <p className="font-bold text-sm text-black">{selectedRoleLore.clearance}</p>
                </div>
                <div className="bg-[#FEF9E7] p-3 border-2 border-black">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-600 block">DOSSIER & LORE</span>
                  <p className="font-bold text-xs text-black leading-relaxed mt-1">{selectedRoleLore.lore}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header Section: Graphic Novel Masthead */}
      <header className="border-b-4 border-black bg-[#FFE600] flex flex-col md:flex-row items-center justify-between px-6 py-3 flex-shrink-0 z-10 shadow-[0_4px_0px_#000] gap-4">
        
        <div className="flex items-center gap-4">
          <div className="bg-black text-[#FFE600] font-comic text-sm font-black px-3 py-1 border-2 border-black shadow-[2px_2px_0px_#000] rotate-[-2deg]">
            VOL. 1 #01
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#FF2E63] text-white text-[10px] font-mono font-bold px-1.5 py-0.5 border border-black uppercase tracking-wider">
                ISO 27001 AUDIT
              </span>
              <span className="text-[10px] font-mono font-bold text-black uppercase hidden sm:inline">
                APPROVED BY THE COMICS CODE AUTHORITY
              </span>
            </div>
            <h1 className="font-comic text-3xl sm:text-4xl font-black tracking-wider text-black drop-shadow-[2px_2px_0px_#FFF]">
              POLP FICTION
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 items-center justify-center">
          <button
            onClick={() => setShowHowToPlay(true)}
            className="comic-btn bg-[#00E5FF] hover:bg-[#00cce6] text-black px-4 py-2 text-xs font-black uppercase flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            HOW TO PLAY
          </button>

          <div className="flex border-3 border-black bg-white p-2 gap-3 items-center shadow-[3px_3px_0px_#000]">
            <div className="flex flex-col pr-3 border-r-2 border-black">
              <span className="font-mono text-[9px] font-bold uppercase text-slate-500">TIME</span>
              <span className="font-mono text-sm font-black text-black">{formatTime(timeElapsed)}</span>
            </div>

            <div className="flex flex-col pr-3 border-r-2 border-black">
              <span className="font-mono text-[9px] font-bold uppercase text-slate-500">LIVES</span>
              <div className="flex items-center gap-1 mt-0.5">
                {[...Array(maxAttempts)].map((_, i) => (
                  <Heart
                    key={i}
                    className={`w-4 h-4 ${i < attempts ? "fill-[#FF2E63] text-black" : "fill-slate-200 text-black opacity-40"}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col">
              <span className="font-mono text-[9px] font-bold uppercase text-slate-500">SCORE</span>
              <span className="font-comic text-base font-black text-[#FF2E63]">{uiScore} XP</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Gameplay Area */}
      <main className="flex-1 flex flex-col md:flex-row gap-0 overflow-hidden relative">
        
        {/* Instructions Sidebar */}
        <aside className="w-full md:w-80 border-b-4 md:border-b-0 md:border-r-4 border-black bg-white p-5 flex flex-col gap-5 overflow-y-auto shrink-0 shadow-[4px_0_0px_#000] z-10 custom-scrollbar">
          
          <div className="comic-box p-4 bg-[#00E5FF]">
            <h2 className="font-comic text-xl font-black text-black uppercase mb-1 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-black" /> {currentLevel.title}
            </h2>
            <p className="text-xs font-bold text-black leading-relaxed">
              {currentLevel.description}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-xs font-bold text-black uppercase tracking-widest flex items-center gap-1">
              OPERATIVE DOSSIERS <span className="text-[10px] text-slate-500">(Click to view)</span>
            </h2>
            {currentLevel.roles.map((r) => (
              <div
                key={r.id}
                onClick={() => {
                  playSound.select();
                  setSelectedRoleLore(r);
                }}
                className="comic-btn bg-white hover:bg-[#FFE600] p-3 flex items-center justify-between cursor-pointer group"
              >
                <span className="font-bold text-xs text-black">{r.name}</span>
                <ChevronRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
              </div>
            ))}
          </div>

          <div className="mt-auto space-y-3">
            <div className="comic-box p-3 bg-[#FEF9E7]">
              <p className="font-mono text-[10px] font-bold text-black uppercase mb-2">ACCESS LEGEND</p>
              <div className="flex flex-col gap-1.5 text-xs font-bold text-black">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-slate-300 border border-black"></span> NONE
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-blue-400 border border-black"></span> READ (View)
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#00E676] border border-black"></span> WRITE (Edit)
                </span>
              </div>
            </div>

            <button
              onClick={handleUseHint}
              disabled={hints <= 0 || isWon || isGameOver}
              className={`w-full comic-btn py-3 text-sm font-black uppercase flex items-center justify-center gap-2 ${
                hints > 0 && !isWon && !isGameOver
                  ? "bg-[#FFE600] text-black hover:bg-[#ffd700]"
                  : "bg-slate-200 text-slate-500 opacity-60 cursor-not-allowed"
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              HEROIC HINT ({hints} LEFT)
            </button>
          </div>
        </aside>

        {/* The Matrix Grid */}
        <section className="flex-1 p-4 sm:p-6 lg:p-10 overflow-auto flex flex-col items-start xl:items-center w-full">
          <div className="flex flex-col w-full max-w-7xl min-w-[950px]">
            
            {/* Grid Comic Panel Container */}
            <div
              className={`comic-box-lg bg-white overflow-visible flex flex-col transition-all ${
                isShaking ? "animate-shake border-red-600" : ""
              }`}
            >
              {/* Header Row */}
              <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr] bg-[#FFE600] border-b-4 border-black text-black shrink-0 font-comic">
                <div className="border-r-4 border-black flex items-center justify-start p-5">
                  <span className="text-sm font-black uppercase tracking-wider text-black">
                    ROLES \ SYSTEMS
                  </span>
                </div>
                {currentLevel.systems.map((s, i) => (
                  <div
                    key={s.id}
                    className={`p-4 flex flex-col items-center justify-center text-center transition-colors ${
                      i < currentLevel.systems.length - 1 ? "border-r-4 border-black" : ""
                    } ${hoveredSystem === s.id && !isWon ? "bg-[#00E5FF]" : ""}`}
                    onMouseEnter={() => setHoveredSystem(s.id)}
                    onMouseLeave={() => setHoveredSystem(null)}
                  >
                    <span className="text-sm font-black uppercase tracking-wide text-black break-words">
                      {s.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Data Rows */}
              {currentLevel.roles.map((role, rIndex) => (
                <div
                  key={role.id}
                  className={`grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr] flex-1 min-h-[5.5rem] transition-colors ${
                    rIndex < currentLevel.roles.length - 1 ? "border-b-4 border-black" : ""
                  } ${rIndex % 2 === 0 ? "bg-white" : "bg-[#FEF9E7]"} ${
                    hoveredRole === role.id && !isWon ? "bg-[#FFE600]/40" : ""
                  }`}
                  onMouseEnter={() => setHoveredRole(role.id)}
                  onMouseLeave={() => setHoveredRole(null)}
                >
                  <div
                    className={`border-r-4 border-black p-5 flex items-center font-comic text-lg font-black text-black transition-colors cursor-pointer hover:text-[#FF2E63] ${
                      hoveredRole === role.id && !isWon ? "text-[#FF2E63]" : ""
                    }`}
                    onClick={() => {
                      playSound.select();
                      setSelectedRoleLore(role);
                    }}
                  >
                    {role.name.split(" (")[0]}
                  </div>

                  {currentLevel.systems.map((sys, sIndex) => {
                    const val = selections[role.id]?.[sys.id] || accessLevels.NONE;

                    const errorDetail = validationResult?.errors.find(
                      (e) => e.role === role.id && e.system === sys.id,
                    );
                    const isErrorCell = !!errorDetail;
                    const isCorrectCell =
                      validationResult !== null && !isErrorCell;
                    const isHovered =
                      (hoveredRole === role.id || hoveredSystem === sys.id) &&
                      !isWon;

                    // Compute dynamic classes for cell
                    let cellClasses = `p-3 lg:p-5 flex items-center justify-center transition-colors relative group ${
                      sIndex < currentLevel.systems.length - 1 ? "border-r-4 border-black" : ""
                    }`;
                    if (isErrorCell) cellClasses += " bg-red-100";
                    else if (isCorrectCell) cellClasses += " bg-emerald-100";
                    else if (isHovered) cellClasses += " bg-yellow-100";

                    return (
                      <div
                        key={sys.id}
                        className={cellClasses}
                        onMouseEnter={() => setHoveredSystem(sys.id)}
                        onMouseLeave={() => setHoveredSystem(null)}
                      >
                        {isWon && (
                          <Lock className="w-4 h-4 text-black absolute left-2 pointer-events-none" />
                        )}
                        <select
                          className="comic-select w-full rounded-none text-xs font-bold p-2.5 outline-none transition-all cursor-pointer bg-white"
                          value={val}
                          disabled={isWon || isGameOver}
                          onChange={(e) =>
                            handleSelect(role.id, sys.id, e.target.value)
                          }
                        >
                          <option value={accessLevels.NONE}>
                            {accessLevels.NONE}
                          </option>
                          <option value={accessLevels.READ}>
                            {accessLevels.READ}
                          </option>
                          <option value={accessLevels.WRITE}>
                            {accessLevels.WRITE}
                          </option>
                        </select>

                        {/* Error Tooltip */}
                        {isErrorCell && errorDetail?.hint && (
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 comic-box-red text-white text-xs p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 pointer-events-none text-center font-bold">
                            {errorDetail.hint}
                          </div>
                        )}
                        {/* Correct indicator icon */}
                        {isCorrectCell && !isWon && (
                          <CheckCircle2 className="absolute right-2 w-4 h-4 text-emerald-600 pointer-events-none" />
                        )}
                        {/* Incorrect indicator icon */}
                        {isErrorCell && (
                          <AlertCircle className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-red-600 pointer-events-none" />
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* System Logs / Comic Caption Terminal */}
            <div className="mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 shrink-0 z-0">
              <div className="comic-box bg-slate-900 text-white p-4 flex-1 w-full max-w-lg relative overflow-hidden">
                <p className="font-mono text-[10px] font-bold text-[#FFE600] uppercase tracking-widest mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00E676] animate-ping"></span>
                  NARRATOR CAPTION & LOGS
                </p>
                <div className="flex items-start gap-2 font-mono text-xs font-bold">
                  <span className="text-[#FFE600] shrink-0">&gt;</span>
                  <p
                    className={`${
                      isGameOver
                        ? "text-red-400"
                        : validationResult
                          ? isWon
                            ? "text-[#00E676]"
                            : "text-amber-300"
                          : "text-white"
                    }`}
                  >
                    {isGameOver
                      ? "CRITICAL: HEADQUARTERS LOCKED DOWN! AUDIT FAILED."
                      : validationResult
                        ? isWon
                          ? "SUCCESS: MATRIX AUDITED & SECURED!"
                          : `WARNING: ${validationResult.errors.length} VIOLATIONS DETECTED. HOVER OVER RED CELLS!`
                        : "AWAITING AUDIT VALIDATION..."}
                  </p>
                </div>
              </div>

              {isGameOver ? (
                <button
                  onClick={handleRestart}
                  className="comic-btn bg-[#FFE600] text-black px-8 py-3.5 text-base font-black uppercase flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-5 h-5" />
                  RESTART MISSION
                </button>
              ) : (
                <button
                  onClick={handleValidate}
                  disabled={isWon}
                  className={`comic-btn px-10 py-3.5 text-base font-black uppercase tracking-wider ${
                    isWon
                      ? "bg-[#00E676] text-black cursor-default shadow-none"
                      : "bg-[#FF2E63] text-white hover:bg-[#e02654]"
                  }`}
                >
                  {isWon ? "SYSTEM SECURED!" : "VALIDATE MATRIX"}
                </button>
              )}
            </div>

            {/* Results Area */}
            {(validationResult || isGameOver) && (
              <div id="result-area" className="mt-6 shrink-0 animate-fade-in w-full pb-8">
                {isGameOver ? (
                  <div className="comic-box-red p-8 text-center relative overflow-hidden">
                    <AlertCircle className="w-16 h-16 text-white mx-auto mb-3" />
                    <h3 className="font-comic text-4xl font-black text-white mb-2 tracking-wide">
                      AUDIT FAILED! 🚨
                    </h3>
                    <p className="font-bold text-sm text-white mb-4">
                      Multiple privilege escalation attempts triggered lockdown!
                    </p>
                  </div>
                ) : isWon ? (
                  <div className="comic-box bg-[#00E676] p-8 text-center relative overflow-hidden">
                    <CheckCircle2 className="w-16 h-16 text-black mx-auto mb-3" />
                    <h3 className="font-comic text-4xl font-black text-black mb-2 tracking-wide">
                      VICTORY! AUDIT PASSED! 🎉
                    </h3>
                    <p className="font-bold text-sm text-black mb-6">
                      The Principle of Least Privilege is fully enforced across all systems!
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 text-left max-w-2xl mx-auto mb-8 font-mono">
                      <div className="comic-box p-4 bg-white flex-1">
                        <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">TIME / LIVES</p>
                        <p className="text-lg font-black text-black">
                          {formatTime(timeElapsed)} | {attempts}/{maxAttempts} LIVES
                        </p>
                      </div>
                      <div className="comic-box p-4 bg-white flex-1">
                        <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">HINTS USED</p>
                        <p className="text-lg font-black text-black">
                          {3 - hints} / 3 USED
                        </p>
                      </div>
                      <div className="comic-box p-4 bg-[#FFE600] flex-1">
                        <p className="text-[10px] font-bold text-black uppercase mb-1">FINAL RATING</p>
                        <p className="font-comic text-2xl font-black text-black">{uiScore} XP</p>
                      </div>
                    </div>

                    {currentLevelIndex < levels.length - 1 ? (
                      <button
                        onClick={handleNextLevel}
                        className="comic-btn bg-black text-[#FFE600] px-10 py-4 text-lg font-black uppercase mx-auto flex items-center justify-center gap-2"
                      >
                        NEXT SCENARIO <ChevronRight className="w-6 h-6" />
                      </button>
                    ) : (
                      <div className="font-comic text-2xl font-black text-black bg-[#FFE600] py-3 border-3 border-black uppercase tracking-wider">
                        ALL SCENARIOS COMPLETED! HERO STATUS ACHIEVED!
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="comic-box p-6 bg-white border-3 border-red-600">
                    <h3 className="font-comic text-xl font-black text-red-600 uppercase mb-3">
                      DETECTED POLP VIOLATIONS ({validationResult.errors.length}):
                    </h3>
                    <ul className="space-y-2 font-bold text-xs">
                      {validationResult.errors.map((err, idx) => {
                        const roleName = currentLevel.roles
                          .find((r) => r.id === err.role)
                          ?.name.split(" (")[0];
                        const sysName = currentLevel.systems.find(
                          (s) => s.id === err.system,
                        )?.name;
                        return (
                          <li
                            key={idx}
                            className="text-black flex items-start gap-2 bg-red-50 p-3 border-2 border-red-400"
                          >
                            <span className="bg-red-600 text-white px-2 py-0.5 text-[10px] font-black uppercase shrink-0">
                              VIOLATION
                            </span>
                            <span>
                              <strong>{roleName}</strong> has <strong>{err.actual}</strong> access to <strong>{sysName}</strong> (Expected: <strong>{err.expected}</strong>).
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer Status Bar */}
      <footer className="border-t-4 border-black bg-[#FFE600] flex items-center justify-between px-6 py-2 shrink-0 font-mono text-xs font-bold uppercase text-black z-10">
        <div>
          SERIES: <span className="bg-black text-white px-1.5 py-0.5 ml-1">RBAC_POLP_01</span>
        </div>
        <div className="flex gap-4 items-center">
          <span className="flex items-center gap-1.5">
            <span className={`w-3 h-3 border border-black rounded-full ${isWon ? "bg-[#00E676]" : "bg-[#FF2E63]"}`}></span>
            {isWon ? "SECURITY STATUS: NORMAL" : "SECURITY STATUS: AUDIT IN PROGRESS"}
          </span>
        </div>
      </footer>
    </div>
  );
}
