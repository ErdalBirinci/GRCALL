import { useState, useEffect, useMemo } from "react";
import { ShieldCheck, ArrowRight, ArrowLeft, CheckCircle2, ChevronRight, AlertTriangle, Lightbulb, Library, Clock, Map, Settings, Save, HelpCircle, BarChart2, Users, FileText, X, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { nis2Modules, SimulationStep, QuizOption, DecisionNode } from "./data/nis2Data";
import { Dashboard } from "./components/Dashboard";
import { ResourceLibrary } from "./components/ResourceLibrary";

const HowToPlayModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <motion.div 
             initial={{ opacity: 0, scale: 0.9, rotate: -2 }} 
             animate={{ opacity: 1, scale: 1, rotate: 0 }} 
             exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
             className="bg-[#FFFDF5] rounded-3xl p-6 md:p-10 max-w-2xl w-full text-left comic-border-lg comic-shadow-lg relative max-h-[88vh] flex flex-col"
          >
             <button onClick={onClose} className="absolute -top-4 -right-4 w-12 h-12 bg-red-500 hover:bg-red-600 text-white comic-border rounded-full flex items-center justify-center font-comic text-2xl shadow-[3px_3px_0px_0px_#000] transition-transform hover:scale-110">
                ✕
             </button>
             
             <div className="inline-block bg-cyan-400 text-black font-comic text-sm px-4 py-1 comic-border rounded-lg uppercase tracking-wider self-start mb-2 shadow-[2px_2px_0px_0px_#000]">
               HERO'S HANDBOOK - ISSUE #1
             </div>

             <h2 className="text-4xl md:text-5xl font-comic text-black mb-6 tracking-wide uppercase border-b-4 border-black pb-3 text-shadow">
               HOW TO PLAY THE SIMULATOR
             </h2>
             
             <div className="flex-1 overflow-y-auto custom-scrollbar pr-3 text-black space-y-5 font-sans">
               <div className="bg-yellow-100 p-4 rounded-2xl comic-border comic-shadow-sm">
                 <h3 className="text-2xl font-comic text-black mb-1 flex items-center gap-2">
                   <span className="bg-black text-yellow-300 w-8 h-8 rounded-full inline-flex items-center justify-center text-lg">1</span>
                   YOUR HEROIC ROLE
                 </h3>
                 <p className="leading-relaxed font-bold text-base text-zinc-900">In this interactive comic simulation, you step into the boots of a Compliance Officer or CISO tasked with guiding your enterprise through the EU's NIS2 Cyber Directive!</p>
               </div>
               
               <div className="bg-cyan-100 p-4 rounded-2xl comic-border comic-shadow-sm">
                 <h3 className="text-2xl font-comic text-black mb-1 flex items-center gap-2">
                   <span className="bg-black text-cyan-300 w-8 h-8 rounded-full inline-flex items-center justify-center text-lg">2</span>
                   15 ACTION CHAPTERS
                 </h3>
                 <p className="leading-relaxed font-bold text-base text-zinc-900">Navigate 15 action-packed chapters covering Risk Management, Supply Chain Security, and Incident Response pipelines.</p>
                 <ul className="list-disc pl-6 mt-2 space-y-1 font-bold text-sm">
                   <li>Advance panel by panel using the <strong className="text-cyan-700 uppercase">NEXT STEP</strong> comic button.</li>
                   <li>Track unlocked badges and progress in your Hero Dossier on the left menu.</li>
                 </ul>
               </div>
               
               <div className="bg-pink-100 p-4 rounded-2xl comic-border comic-shadow-sm">
                 <h3 className="text-2xl font-comic text-black mb-1 flex items-center gap-2">
                   <span className="bg-black text-pink-300 w-8 h-8 rounded-full inline-flex items-center justify-center text-lg">3</span>
                   DECISIONS & QUIZZES
                 </h3>
                 <p className="leading-relaxed font-bold text-base text-zinc-900">Each step presents critical choices. Choose wisely to gain Compliance Points (+25 PTS) and avoid penalty warnings!</p>
               </div>
               
               <div className="bg-amber-100 p-4 rounded-2xl comic-border comic-shadow-sm">
                 <h3 className="text-2xl font-comic text-black mb-1 flex items-center gap-2">
                   <span className="bg-black text-amber-300 w-8 h-8 rounded-full inline-flex items-center justify-center text-lg">4</span>
                   HERO BADGES & RESOURCE VAULT
                 </h3>
                 <p className="leading-relaxed font-bold text-base text-zinc-900">Earn badges for each domain mastered! Access classified NIS2 templates and official EU guides inside the Secret Resource Library at any time.</p>
               </div>
             </div>
             
             <div className="pt-5 border-t-4 border-black mt-4 shrink-0">
               <button 
                 onClick={onClose} 
                 className="w-full py-4 bg-yellow-400 hover:bg-yellow-300 text-black font-comic text-2xl uppercase tracking-wider rounded-2xl comic-button shadow-[4px_4px_0px_0px_#000]"
               >
                 I GOT IT! LET'S START THE MISSION!
               </button>
             </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const { width, height } = useWindowSize();
  const getSaved = <T,>(key: string, defaultVal: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : defaultVal;
    } catch {
      return defaultVal;
    }
  };

  const [activeModuleIdx, setActiveModuleIdx] = useState<number>(() => getSaved('nis2_activeModuleIdx', 0));
  const [activeStepIdx, setActiveStepIdx] = useState<number>(() => getSaved('nis2_activeStepIdx', 0));
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => getSaved('nis2_completedSteps', {}));
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>(() => getSaved('nis2_quizAnswers', {}));
  const [showHints, setShowHints] = useState<Record<string, boolean>>(() => getSaved('nis2_showHints', {}));
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [gameStarted, setGameStarted] = useState<boolean>(() => getSaved('nis2_gameStarted', false));
  const [showTour, setShowTour] = useState<boolean>(() => getSaved('nis2_showTour', true));
  const [showPhaseProgress, setShowPhaseProgress] = useState(true);
  const [isFinished, setIsFinished] = useState<boolean>(() => getSaved('nis2_isFinished', false));
  const [isResourceLibraryOpen, setIsResourceLibraryOpen] = useState(false);
  const [isPerformanceModalOpen, setIsPerformanceModalOpen] = useState(false);
  const [performanceTab, setPerformanceTab] = useState<'radar' | 'timeline'>('radar');
  const [userName, setUserName] = useState<string>(() => getSaved('nis2_userName', "Player"));
  const [userRole, setUserRole] = useState<string>(() => getSaved('nis2_userRole', "Organization"));
  const [moduleTimes, setModuleTimes] = useState<Record<number, number>>(() => getSaved('nis2_moduleTimes', {}));
  
  const [unlockedBadges, setUnlockedBadges] = useState<number[]>(() => getSaved('nis2_unlockedBadges', []));
  const [earnedBadgeIdx, setEarnedBadgeIdx] = useState<number | null>(null);
  const [moduleTimestamps, setModuleTimestamps] = useState<Record<number, number>>(() => getSaved('nis2_moduleTimestamps', {}));
  const [tourPageIdx, setTourPageIdx] = useState<number>(() => getSaved('nis2_tourPageIdx', 0));

  const domainPerformance = useMemo(() => {
    return nis2Modules.slice(0, 14).map((module) => {
      let moduleScore = 0;
      let moduleMax = 0;
      
      module.steps.forEach(step => {
        if (step.type === 'quiz' && step.options) {
          moduleMax += 1;
          const correctOption = step.options.find(o => o.isCorrect);
          if (quizAnswers[step.id] === correctOption?.text) {
            moduleScore += 1;
          }
        }
      });
      
      return {
        domain: module.title.split('.')[1]?.trim() || module.title,
        score: moduleMax > 0 ? Math.round((moduleScore / moduleMax) * 100) : (completedSteps[module.steps[0].id] ? 100 : 0)
      };
    });
  }, [quizAnswers, completedSteps]);

  const [compliancePoints, setCompliancePoints] = useState<number>(() => getSaved('nis2_compliancePoints', 0));

  useEffect(() => {
    try {
      localStorage.setItem('nis2_activeModuleIdx', JSON.stringify(activeModuleIdx));
      localStorage.setItem('nis2_activeStepIdx', JSON.stringify(activeStepIdx));
      localStorage.setItem('nis2_completedSteps', JSON.stringify(completedSteps));
      localStorage.setItem('nis2_quizAnswers', JSON.stringify(quizAnswers));
      localStorage.setItem('nis2_showHints', JSON.stringify(showHints));
      localStorage.setItem('nis2_showTour', JSON.stringify(showTour));
      localStorage.setItem('nis2_gameStarted', JSON.stringify(gameStarted));
      localStorage.setItem('nis2_isFinished', JSON.stringify(isFinished));
      localStorage.setItem('nis2_userName', JSON.stringify(userName));
      localStorage.setItem('nis2_userRole', JSON.stringify(userRole));
      localStorage.setItem('nis2_moduleTimes', JSON.stringify(moduleTimes));
      localStorage.setItem('nis2_unlockedBadges', JSON.stringify(unlockedBadges));
      localStorage.setItem('nis2_moduleTimestamps', JSON.stringify(moduleTimestamps));
      localStorage.setItem('nis2_compliancePoints', JSON.stringify(compliancePoints));
      localStorage.setItem('nis2_tourPageIdx', JSON.stringify(tourPageIdx));
    } catch (e) {
      console.warn("Failed to save state to localStorage", e);
    }
  }, [
    activeModuleIdx, activeStepIdx, completedSteps, quizAnswers, showHints, showTour, 
    isFinished, userName, userRole, moduleTimes, unlockedBadges, moduleTimestamps, compliancePoints, tourPageIdx, gameStarted
  ]);

  const [leaderboard, setLeaderboard] = useState([
    { name: "Alex (CISO)", points: 850 },
    { name: "Sarah (Compliance)", points: 720 },
    { name: "Marcus (IT Admin)", points: 640 },
    { name: "Elena (Risk Mgr)", points: 590 },
  ]);

  const tourPages = [
    {
      title: "Welcome to NIS2 Meet You",
      description: "Step into the shoes of a security leader. Your goal is to guide your organization to full NIS2 compliance through a series of strategic decisions and assessments.",
      icon: <ShieldCheck className="w-10 h-10" />
    },
    {
      title: "The Roadmap",
      description: "On the left sidebar, you'll find the 15 phases of the NIS2 compliance journey. Navigate through each module to understand the requirements and implement necessary controls.",
      icon: <Map className="w-10 h-10" />
    },
    {
      title: "Scenarios & Quizzes",
      description: "Each phase contains informative steps, actionable checklists, and interactive quizzes. Your choices will impact your compliance readiness and understanding of the directive.",
      icon: <Library className="w-10 h-10" />
    },
    {
      title: "Operational Metrics",
      description: "Keep an eye on the metrics dashboard. While this is an educational simulation, remember that real-world compliance requires balancing budget, employee motivation, and security posture.",
      icon: <BarChart2 className="w-10 h-10" />
    },
    {
      title: "Resource Library",
      description: "Need help? Access the Resource Library from the top menu at any time to find official documentation, templates, and further reading on the NIS2 Directive.",
      icon: <Lightbulb className="w-10 h-10" />
    }
  ];

  useEffect(() => {
    if (showTour || isFinished) return;

    const interval = setInterval(() => {
      setModuleTimes(prev => ({
        ...prev,
        [activeModuleIdx]: (prev[activeModuleIdx] || 0) + 1
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [showTour, isFinished, activeModuleIdx]);

  const activeModule = nis2Modules[activeModuleIdx];
  const activeStep = activeModule.steps[activeStepIdx];

  const handleNext = () => {
    if (activeStep.type === "info" || activeStep.type === "checklist") {
      if (!completedSteps[activeStep.id]) {
        setCompliancePoints(prev => prev + 10);
      }
      setCompletedSteps((prev) => ({ ...prev, [activeStep.id]: true }));
    }

    const checkAndUnlockBadge = (moduleIdx: number) => {
       if (!unlockedBadges.includes(moduleIdx)) {
          setCompliancePoints(prev => prev + 50);
          setUnlockedBadges(prev => [...prev, moduleIdx]);
          setModuleTimestamps(prev => ({ ...prev, [moduleIdx]: Date.now() }));
          setEarnedBadgeIdx(moduleIdx);
          // Auto-hide the badge after 4 seconds
          setTimeout(() => {
             setEarnedBadgeIdx(current => current === moduleIdx ? null : current);
          }, 4000);
       }
    };

    if (activeStepIdx < activeModule.steps.length - 1) {
      setActiveStepIdx(activeStepIdx + 1);
    } else if (activeModuleIdx < nis2Modules.length - 1) {
      checkAndUnlockBadge(activeModuleIdx);
      setActiveModuleIdx(activeModuleIdx + 1);
      setActiveStepIdx(0);
    } else {
      checkAndUnlockBadge(activeModuleIdx);
      setTimeout(() => setIsFinished(true), 2000); // Small delay to show badge
    }
  };

  const handlePrev = () => {
    if (activeStepIdx > 0) {
      setActiveStepIdx(activeStepIdx - 1);
    } else if (activeModuleIdx > 0) {
      setActiveModuleIdx(activeModuleIdx - 1);
      setActiveStepIdx(nis2Modules[activeModuleIdx - 1].steps.length - 1);
    }
  };

  const handleQuizAnswer = (optionText: string, isCorrect: boolean) => {
    if (!quizAnswers[activeStep.id] && isCorrect) {
      setCompliancePoints(prev => prev + 25);
    }
    setQuizAnswers((prev) => ({ ...prev, [activeStep.id]: optionText }));
    if (isCorrect) {
       setCompletedSteps((prev) => ({ ...prev, [activeStep.id]: true }));
    }
  };

  if (!gameStarted) {
    return (
      <div className="flex flex-col min-h-screen bg-[#FEF9C3] text-black font-sans items-center justify-center p-4 md:p-8 relative overflow-hidden">
        {/* Comic Burst Action Stickers in background */}
        <div className="absolute top-6 left-8 bg-cyan-400 text-black font-comic text-xl px-6 py-2 comic-border rounded-xl shadow-[4px_4px_0px_0px_#000] -rotate-6 z-0 hidden sm:block">
          SPECIAL ISSUE #1!
        </div>
        <div className="absolute bottom-10 right-8 bg-pink-400 text-black font-comic text-xl px-6 py-2 comic-border rounded-xl shadow-[4px_4px_0px_0px_#000] rotate-6 z-0 hidden sm:block">
          100% NIS2 DIRECTIVE!
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative z-10 flex flex-col items-center bg-[#FFFDF5] p-8 md:p-14 rounded-3xl comic-border-lg comic-shadow-lg max-w-2xl text-center w-full mx-auto"
        >
          {/* Comic Header Ribbon */}
          <div className="bg-yellow-400 text-black comic-border px-6 py-1.5 rounded-full font-comic text-lg uppercase tracking-wider mb-6 shadow-[3px_3px_0px_0px_#000] flex items-center gap-2">
            <Award className="w-5 h-5 text-black" />
            OFFICIAL GRAPHIC NOVEL EDITION
          </div>

          <div className="w-24 h-24 bg-cyan-300 comic-border rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-[4px_4px_0px_0px_#000] rotate-3 hover:rotate-0 transition-transform">
            <ShieldCheck className="w-14 h-14 text-black" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-comic text-black mb-4 tracking-wide uppercase leading-none drop-shadow-[4px_4px_0px_#FFE600]">
            NIS2 MEET YOU!
          </h1>
          
          {/* Speech Bubble Narrative */}
          <div className="bg-white p-5 rounded-2xl comic-border shadow-[3px_3px_0px_0px_#000] mb-8 max-w-lg relative speech-bubble">
            <p className="text-black text-lg md:text-xl font-bold leading-relaxed font-sans">
              "Attention Security Leader! Can your organization survive the strict new EU Cyber Directive? Step into the story and test your compliance skills now!"
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-5 w-full justify-center">
            <button 
              onClick={() => setGameStarted(true)} 
              className="py-4 px-10 bg-yellow-400 hover:bg-yellow-300 text-black font-comic text-2xl uppercase tracking-wider rounded-2xl comic-button shadow-[5px_5px_0px_0px_#000] flex items-center justify-center gap-3 transition-transform hover:scale-105"
            >
              START MISSION POW! <ArrowRight className="w-6 h-6 stroke-[3]" />
            </button>
            <button 
              onClick={() => setShowHowToPlay(true)} 
              className="py-4 px-10 bg-white hover:bg-yellow-100 text-black font-comic text-2xl uppercase tracking-wider rounded-2xl comic-button shadow-[5px_5px_0px_0px_#000]"
            >
              HOW TO PLAY
            </button>
          </div>
        </motion.div>

        <HowToPlayModal isOpen={showHowToPlay} onClose={() => setShowHowToPlay(false)} />
      </div>
    );
  }

  if (isFinished) {
    return (
      <Dashboard 
        userName={userName}
        userRole={userRole}
        quizAnswers={quizAnswers} 
        completedSteps={completedSteps}
        moduleTimes={moduleTimes}
        onRestart={() => {
          setIsFinished(false);
          setShowTour(true);
          setTourPageIdx(0);
          setActiveModuleIdx(0);
          setActiveStepIdx(0);
          setCompletedSteps({});
          setQuizAnswers({});
          setShowHints({});
          setModuleTimes({});
          setUnlockedBadges([]);
          setEarnedBadgeIdx(null);
          setModuleTimestamps({});
          setCompliancePoints(0);
        }} 
      />
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#F2F7F6] text-[#333333] font-sans selection:bg-[#50CFC5]/20 selection:text-[#50CFC5]">
      {earnedBadgeIdx !== null && (
        <Confetti 
          width={width} 
          height={height} 
          recycle={false} 
          numberOfPieces={400} 
          gravity={0.15}
          style={{ position: 'fixed', zIndex: 9999, pointerEvents: 'none' }}
        />
      )}
      {/* Header */}
      <header className="h-[76px] bg-yellow-400 border-b-4 border-black flex items-center justify-between px-6 shrink-0 z-20 shadow-[0px_4px_0px_0px_#000]">
         <div className="flex flex-col">
            <span className="text-black font-comic text-sm uppercase tracking-widest truncate max-w-[300px]">NIS2 MEET YOU!</span>
            <h1 className="text-xl md:text-2xl font-comic text-black truncate max-w-[300px] leading-none">{userRole} MISSION ROADMAP</h1>
         </div>
         <div className="flex items-center gap-4 overflow-x-auto">
            {/* Level Card */}
            <div className="hidden lg:flex items-center gap-4 bg-white comic-border rounded-xl p-2 px-4 shadow-[3px_3px_0px_0px_#000] h-12">
               <div className="flex items-center gap-3 pr-4 border-r-2 border-black">
                  <div className="w-8 h-8 rounded-lg bg-cyan-300 comic-border flex items-center justify-center text-black font-comic text-lg">
                     <ShieldCheck className="w-5 h-5 text-black" />
                  </div>
                  <div className="flex flex-col justify-center">
                     <span className="text-[10px] text-black font-bold uppercase tracking-widest leading-none mb-0.5">Hero Level</span>
                     <span className="text-sm font-comic text-black leading-none">1</span>
                  </div>
               </div>
               <div className="flex flex-col gap-1 pl-2 justify-center">
                   <div className="flex items-center gap-3">
                       <span className="text-[10px] font-bold text-black w-24 uppercase">Audit Readiness</span>
                       <div className="w-20 h-2 bg-yellow-100 comic-border rounded-full overflow-hidden">
                          <div className="h-full bg-cyan-400 w-0"></div>
                       </div>
                       <span className="text-[10px] font-comic text-black">0%</span>
                   </div>
               </div>
            </div>

            {/* Action Buttons */}
            <button onClick={() => setIsPerformanceModalOpen(true)} className="hidden xl:flex items-center gap-2 px-4 py-2 bg-pink-300 comic-border rounded-xl text-sm font-comic text-black hover:bg-pink-200 shadow-[3px_3px_0px_0px_#000] transition-transform hover:-translate-y-0.5">
               <BarChart2 className="w-4 h-4 text-black" /> HERO STATS
            </button>
            <button onClick={() => setIsResourceLibraryOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-cyan-300 comic-border rounded-xl text-sm font-comic text-black hover:bg-cyan-200 shadow-[3px_3px_0px_0px_#000] transition-transform hover:-translate-y-0.5">
               <Library className="w-4 h-4 text-black" /> SECRET VAULT
            </button>
            <button onClick={() => setShowHowToPlay(true)} className="p-2 bg-white comic-border rounded-xl text-black hover:bg-yellow-100 shadow-[3px_3px_0px_0px_#000]">
               <HelpCircle className="w-5 h-5" />
            </button>
         </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-[330px] bg-[#FFFDF5] border-r-4 border-black hidden md:flex flex-col overflow-y-auto shrink-0 z-10 custom-scrollbar pb-10">
           
           <div className="p-5 pb-2">
              <h3 className="text-xs font-comic text-black uppercase tracking-wider mb-3 flex justify-between items-center">
                <span>HERO BADGES UNLOCKED</span>
                <span className="text-xs font-comic text-black bg-yellow-300 comic-border px-2 py-0.5 rounded-lg shadow-[2px_2px_0px_0px_#000]">{unlockedBadges.length} / {nis2Modules.length}</span>
              </h3>
              {unlockedBadges.length === 0 ? (
                 <div className="text-sm text-zinc-600 font-bold italic bg-yellow-100 p-3 comic-border rounded-xl">Complete chapters to earn hero badges!</div>
              ) : (
                 <div className="grid grid-cols-4 gap-2">
                    {unlockedBadges.map(idx => {
                       const moduleInfo = nis2Modules[idx];
                       if (!moduleInfo?.badge) return null;
                       return (
                          <div key={idx} className={`w-12 h-12 rounded-xl flex items-center justify-center bg-yellow-300 comic-border shadow-[3px_3px_0px_0px_#000] cursor-help hover:scale-110 transition-transform`} title={moduleInfo.badge.name}>
                             <Award className="w-6 h-6 text-black" />
                          </div>
                       )
                    })}
                 </div>
              )}
           </div>

           <div className="p-5 pb-3">
              <h3 className="text-xs font-comic text-black uppercase tracking-wider mb-3">MISSION METRICS</h3>
              <div className="space-y-3 font-sans">
                 <div className="bg-white comic-border rounded-xl p-3 shadow-[3px_3px_0px_0px_#000]">
                    <div className="flex justify-between items-center mb-1">
                       <span className="text-xs font-bold text-black flex items-center gap-1">Budget Gauge</span>
                       <span className="text-sm font-comic text-black">$200,000</span>
                    </div>
                    <div className="w-full h-2.5 bg-yellow-100 comic-border rounded-full overflow-hidden">
                       <div className="h-full bg-emerald-400 w-full"></div>
                    </div>
                 </div>
                 <div className="bg-white comic-border rounded-xl p-3 shadow-[3px_3px_0px_0px_#000]">
                    <div className="flex justify-between items-center mb-1">
                       <span className="text-xs font-bold text-black">Team Motivation</span>
                       <span className="text-sm font-comic text-black">80%</span>
                    </div>
                    <div className="w-full h-2.5 bg-yellow-100 comic-border rounded-full overflow-hidden">
                       <div className="h-full bg-cyan-400 w-[80%]"></div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="p-5 py-2">
              <div className="flex justify-between items-center mb-3">
                 <h3 className="text-xs font-comic text-black uppercase tracking-wider">HALL OF HEROES</h3>
                 <span className="text-xs font-comic text-black bg-pink-300 comic-border px-2 py-0.5 rounded-lg shadow-[2px_2px_0px_0px_#000]">{compliancePoints} PTS</span>
              </div>
              <div className="space-y-2">
                 {[...leaderboard, { name: userName + " (You)", points: compliancePoints }]
                   .sort((a, b) => b.points - a.points)
                   .map((entry, idx) => (
                   <div key={idx} className={`comic-border rounded-xl p-2.5 shadow-[2px_2px_0px_0px_#000] flex justify-between items-center ${entry.name.includes('(You)') ? 'bg-yellow-300' : 'bg-white'}`}>
                      <div className="flex items-center gap-2">
                         <span className={`text-xs font-comic w-5 h-5 flex items-center justify-center rounded-md comic-border ${idx === 0 ? 'bg-amber-400' : idx === 1 ? 'bg-gray-200' : 'bg-orange-300'}`}>
                           {idx + 1}
                         </span>
                         <span className="text-xs font-bold truncate max-w-[140px] text-black">{entry.name}</span>
                      </div>
                      <span className="text-xs font-comic text-black">{entry.points} PTS</span>
                   </div>
                 ))}
              </div>
           </div>

           <div className="px-5 flex flex-col gap-2 my-4">
              <button 
                 disabled={!activeStep.hint || showHints[activeStep.id] || compliancePoints < 15}
                 onClick={() => {
                    if (compliancePoints >= 15 && activeStep.hint && !showHints[activeStep.id]) {
                       setCompliancePoints(prev => prev - 15);
                       setShowHints(prev => ({ ...prev, [activeStep.id]: true }));
                    }
                 }}
                 className={`w-full py-3 text-sm font-comic rounded-xl tracking-wider uppercase transition-all flex items-center justify-center gap-2 comic-button ${
                    showHints[activeStep.id] 
                      ? 'bg-cyan-200 text-black' 
                      : (!activeStep.hint || compliancePoints < 15) 
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed opacity-60' 
                          : 'bg-yellow-400 hover:bg-yellow-300 text-black shadow-[3px_3px_0px_0px_#000]'
                 }`}
              >
                 <Lightbulb className="w-5 h-5 stroke-[2.5]" />
                 {showHints[activeStep.id] ? "HINT UNLOCKED!" : "REQUEST HINT (-15 PTS)"}
              </button>
           </div>

           <div className="px-5 relative pb-8 mt-2">
              <div className="space-y-4">
                 <h3 className="text-xs font-comic text-black uppercase tracking-wider mb-2">CHAPTER INDEX</h3>
                 {nis2Modules.map((mod, idx) => {
                    const isActive = idx === activeModuleIdx;
                    const isCompleted = idx < activeModuleIdx;
                    return (
                       <div key={mod.id} className="relative z-10 w-full">
                          <button 
                            className={`flex items-center gap-3 cursor-pointer group w-full text-left p-2.5 rounded-xl comic-border transition-all shadow-[2px_2px_0px_0px_#000] ${isActive ? 'bg-yellow-300 shadow-[4px_4px_0px_0px_#000] scale-102' : isCompleted ? 'bg-cyan-100 hover:bg-cyan-200' : 'bg-white hover:bg-yellow-100'}`} 
                            onClick={() => {setActiveModuleIdx(idx); setActiveStepIdx(0);}}
                          >
                             <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-comic text-base comic-border shrink-0 ${isActive ? 'bg-black text-yellow-300' : isCompleted ? 'bg-cyan-400 text-black' : 'bg-white text-black'}`}>
                                {idx + 1}
                             </div>
                             <span className="text-xs font-bold uppercase tracking-wide truncate text-black font-sans">
                                {mod.title.split('.')[1]?.trim() || mod.title}
                             </span>
                          </button>
                          
                          <AnimatePresence>
                            {isActive && (
                               <motion.div 
                                 initial={{opacity: 0, height: 0}} 
                                 animate={{opacity: 1, height: 'auto'}} 
                                 exit={{opacity: 0, height: 0}}
                                 className="ml-4 mt-2 space-y-2 border-l-4 border-black pl-4 overflow-hidden"
                               >
                                  {mod.steps.map((step, sIdx) => {
                                     const isStepActive = sIdx === activeStepIdx;
                                     const isStepCompleted = completedSteps[step.id] || quizAnswers[step.id];
                                     return (
                                        <button 
                                          key={step.id} 
                                          className={`relative flex items-center gap-2 cursor-pointer w-full text-left p-2 rounded-lg font-bold text-xs ${isStepActive ? 'bg-black text-yellow-300 font-comic' : 'text-black hover:bg-yellow-200'}`} 
                                          onClick={() => setActiveStepIdx(sIdx)}
                                        >
                                           <FileText className="w-3.5 h-3.5 shrink-0" />
                                           <span className="truncate uppercase">
                                              {step.title}
                                           </span>
                                        </button>
                                     )
                                  })}
                               </motion.div>
                            )}
                          </AnimatePresence>
                       </div>
                    )
                 })}
              </div>
           </div>
        </aside>

        {/* Main Content Areas */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative custom-scrollbar">
           <div className="max-w-4xl mx-auto space-y-6 pb-32">
              
              <div className="flex flex-col gap-3">
                 <div className="inline-flex items-center gap-2 bg-cyan-300 text-black px-4 py-2 rounded-xl font-comic text-lg uppercase comic-border shadow-[3px_3px_0px_0px_#000] self-start">
                    <FileText className="w-5 h-5 text-black" />
                    CHAPTER {activeModuleIdx + 1}: {activeModule.title.split('.')[1]?.trim().toUpperCase() || activeModule.title.toUpperCase()}
                 </div>
              </div>

              <div className="mt-2">
                 <h2 className="text-3xl md:text-5xl font-comic text-black tracking-wide mb-3 leading-tight uppercase drop-shadow-[2px_2px_0px_#FFE600]">
                   {activeModule.title.split('.')[1] ? activeModule.title.split('.')[1].trim() : activeModule.title}
                 </h2>
                 <p className="text-black text-lg md:text-xl font-bold leading-relaxed bg-white p-5 rounded-2xl comic-border shadow-[4px_4px_0px_0px_#000]">
                    {activeModule.content}
                 </p>
              </div>

              <div className="bg-yellow-200 comic-border rounded-xl p-4 px-5 flex items-center gap-3 shadow-[3px_3px_0px_0px_#000]">
                 <span className="font-comic text-lg text-black uppercase shrink-0">CONTEXT PANEL:</span>
                 <span className="text-base font-bold text-black italic break-words">{activeStep.title}</span>
              </div>

              {/* Document Wrapper Comic Panel */}
              <div className="bg-[#FFFDF5] rounded-3xl comic-border-lg comic-shadow-lg overflow-hidden mt-6">
                 <div className="px-6 md:px-8 py-4 bg-yellow-300 border-b-4 border-black flex flex-col md:flex-row justify-between md:items-center gap-2">
                    <div className="flex items-center gap-3 text-sm font-comic text-black uppercase tracking-wider">
                       <FileText className="w-5 h-5 text-black" />
                       CLASSIFIED COMIC FILE | PANEL-ID: {activeStep.id.split('-').slice(0,2).join('-').toUpperCase()}
                    </div>
                    <div className="flex items-center gap-3">
                       <span className="text-xs font-comic text-black bg-pink-300 px-3 py-1 comic-border rounded-lg uppercase shadow-[2px_2px_0px_0px_#000]">Awaiting Hero Input</span>
                    </div>
                 </div>
                 
                 <div className="p-6 md:p-10 pb-10">
                    <h3 className="text-2xl md:text-3xl font-comic text-black mb-6 uppercase text-center border-b-4 border-black pb-4">
                       STEP MISSION: {activeStep.title}
                    </h3>
                    
                    <div className="space-y-6 text-black max-w-3xl mx-auto font-sans">
                       <p className="text-lg md:text-xl leading-relaxed mb-8 font-bold text-zinc-900 bg-white p-5 rounded-2xl comic-border shadow-[3px_3px_0px_0px_#000]">
                         {activeStep.description}
                       </p>

                       {/* Step Specific Forms */}
                       {activeStep.type === "info" && activeStep.items && (
                          <div className="space-y-3">
                            {activeStep.items.map((item, idx) => (
                               <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-cyan-100 comic-border shadow-[3px_3px_0px_0px_#000]">
                                  <span className="font-comic text-xl text-black bg-yellow-300 w-8 h-8 rounded-lg comic-border inline-flex items-center justify-center shrink-0">{idx + 1}</span>
                                  <span className="text-black font-bold text-base leading-relaxed pt-0.5">{item}</span>
                               </div>
                            ))}
                          </div>
                       )}

                       {activeStep.type === "checklist" && activeStep.items && (
                          <div className="space-y-3">
                             {activeStep.items.map((item, idx) => (
                                <motion.label whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} key={idx} className="flex items-start gap-4 p-4 rounded-xl comic-border bg-white cursor-pointer hover:bg-yellow-100 shadow-[3px_3px_0px_0px_#000] transition-all group">
                                   <div className="mt-0.5 relative shrink-0">
                                     <input type="checkbox" className="w-6 h-6 rounded comic-border text-yellow-400 focus:ring-yellow-400 cursor-pointer" />
                                   </div>
                                   <span className="text-black font-bold text-base leading-relaxed">{item}</span>
                                </motion.label>
                             ))}
                          </div>
                       )}

                       {activeStep.type === "quiz" && activeStep.options && (
                          <div className="space-y-4">
                             {activeStep.options.map((option, idx) => {
                                const isSelected = quizAnswers[activeStep.id] === option.text;
                                const showResult = quizAnswers[activeStep.id] !== undefined;
                                
                                let bgClass = "bg-white hover:bg-yellow-100";
                                let textClass = "text-black font-bold";
                                
                                if (showResult && isSelected) {
                                   bgClass = option.isCorrect ? "bg-emerald-200" : "bg-red-200";
                                } else if (showResult && option.isCorrect) {
                                   bgClass = "bg-emerald-100";
                                } else if (showResult && !isSelected) {
                                   bgClass = "bg-gray-100 opacity-60";
                                }

                                return (
                                   <div key={idx} className="flex flex-col gap-2">
                                      <motion.button
                                         whileHover={!showResult ? { scale: 1.01 } : {}}
                                         whileTap={!showResult ? { scale: 0.99 } : {}}
                                         disabled={showResult}
                                         onClick={() => handleQuizAnswer(option.text, option.isCorrect)}
                                         className={`w-full text-left p-5 rounded-2xl comic-border shadow-[4px_4px_0px_0px_#000] transition-all duration-200 ${bgClass}`}
                                      >
                                         <div className="flex items-center justify-between gap-4">
                                            <span className={`text-base md:text-lg leading-relaxed ${textClass}`}>
                                               <span className="font-comic text-xl mr-2">[{String.fromCharCode(65 + idx)}]</span> {option.text}
                                            </span>
                                            {showResult && isSelected && (
                                               <span className="shrink-0 font-comic text-xl px-3 py-1 rounded-lg comic-border bg-white">
                                                  {option.isCorrect ? "KAPOW! CORRECT!" : "OOF! TRY AGAIN!"}
                                               </span>
                                            )}
                                         </div>
                                      </motion.button>
                                      {showResult && (isSelected || option.isCorrect) && (
                                         <motion.div 
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            className={`p-5 rounded-2xl comic-border shadow-[3px_3px_0px_0px_#000] text-base leading-relaxed ${option.isCorrect ? "bg-cyan-100 text-black" : "bg-red-100 text-black"}`}
                                         >
                                            <span className="font-comic text-lg block mb-1 uppercase">
                                              {option.isCorrect ? "CHIEF AUDITOR REVIEWS:" : "AUDITOR CORRECTION:"}
                                            </span>
                                            {option.explanation}
                                         </motion.div>
                                      )}
                                   </div>
                                )
                             })}
                          </div>
                       )}

                       {activeStep.type === "decision" && activeStep.decisionNodes && (
                          <div className="bg-yellow-100 p-8 rounded-2xl comic-border shadow-[4px_4px_0px_0px_#000] flex flex-col items-center text-center gap-6">
                             <h4 className="text-2xl md:text-3xl font-comic text-black max-w-xl leading-tight">{activeStep.decisionNodes[0].question}</h4>
                             <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
                                <button onClick={handleNext} className="w-full sm:w-48 py-4 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-black font-comic text-xl uppercase comic-button shadow-[4px_4px_0px_0px_#000]">
                                   PROCEED POW!
                                </button>
                                <button onClick={handleNext} className="w-full sm:w-48 py-4 rounded-2xl bg-white hover:bg-gray-100 text-black font-comic text-xl uppercase comic-button shadow-[4px_4px_0px_0px_#000]">
                                   DECLINE
                                </button>
                             </div>
                          </div>
                       )}
                    </div>

                    {/* Hint Box Comic Callout */}
                    {activeStep.hint && showHints[activeStep.id] && (
                       <div className="mt-8 bg-pink-100 comic-border p-6 rounded-2xl shadow-[4px_4px_0px_0px_#000] flex items-start gap-4 mx-auto max-w-3xl speech-bubble">
                          <AlertTriangle className="w-8 h-8 text-black mt-1 shrink-0" />
                          <div className="flex flex-col gap-1">
                             <span className="text-black font-comic text-xl uppercase">CHIEF AUDITOR'S HINT:</span>
                             <span className="text-black font-bold text-base leading-relaxed">{activeStep.hint}</span>
                          </div>
                       </div>
                    )}
                 </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-6 max-w-4xl mx-auto border-t-4 border-black">
                 <button 
                   onClick={handlePrev} 
                   disabled={activeModuleIdx === 0 && activeStepIdx === 0}
                   className="flex items-center justify-center gap-2 w-full md:w-auto px-6 py-4 rounded-2xl bg-white text-black font-comic text-xl uppercase comic-button disabled:opacity-0 shadow-[4px_4px_0px_0px_#000]"
                 >
                    <ArrowLeft className="w-5 h-5 stroke-[3]" />
                    PREVIOUS PANEL
                 </button>
                 
                 <button 
                   onClick={handleNext}
                   className={`flex items-center justify-center gap-3 w-full md:w-auto px-10 py-4 rounded-2xl font-comic text-2xl uppercase tracking-wider comic-button shadow-[5px_5px_0px_0px_#000] ${
                      activeStep.type === "quiz" && quizAnswers[activeStep.id] === undefined 
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed opacity-60 shadow-none" 
                      : "bg-yellow-400 hover:bg-yellow-300 text-black"
                   }`}
                   disabled={activeStep.type === "quiz" && quizAnswers[activeStep.id] === undefined}
                 >
                    {activeStepIdx === activeModule.steps.length - 1 ? (
                       activeModuleIdx === nis2Modules.length - 1 ? "COMPLETE CHAPTER POW!" : "NEXT CHAPTER POW!"
                    ) : (
                       "NEXT PANEL POW!"
                    )}
                    <ArrowRight className="w-6 h-6 stroke-[3]" />
                 </button>
              </div>
           </div>
        </main>
      </div>

      <ResourceLibrary isOpen={isResourceLibraryOpen} onClose={() => setIsResourceLibraryOpen(false)} />

      {/* Tour Modal */}
      <AnimatePresence>
        {showTour && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <motion.div 
               key={tourPageIdx}
               initial={{ opacity: 0, scale: 0.9, x: 20 }} 
               animate={{ opacity: 1, scale: 1, x: 0 }} 
               exit={{ opacity: 0, scale: 0.9, x: -20 }}
               transition={{ duration: 0.3 }}
               className="bg-[#FFFDF5] rounded-3xl p-8 md:p-12 max-w-lg w-full text-center relative comic-border-lg comic-shadow-lg"
            >
               <button onClick={() => setShowTour(false)} className="absolute top-6 right-6 p-2 bg-yellow-300 comic-border rounded-xl text-black hover:bg-yellow-400">
                  <X className="w-5 h-5" />
               </button>
               
               <div className="flex justify-center gap-2 mb-8">
                 {tourPages.map((_, i) => (
                   <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === tourPageIdx ? 'w-8 bg-[#50CFC5]' : 'w-2 bg-[#EFEFEF]'}`} />
                 ))}
               </div>

               <div className="w-20 h-20 bg-[#EAF8F7] border border-[#B3EAE3] text-[#50CFC5] rounded-[1.5rem] flex items-center justify-center mx-auto mb-8 shadow-sm">
                  {tourPages[tourPageIdx].icon}
               </div>
               <h2 className="text-2xl md:text-3xl font-extrabold font-display text-[#333333] mb-4 tracking-tight">{tourPages[tourPageIdx].title}</h2>
               <p className="text-[#666666] mb-10 leading-relaxed text-[15px] min-h-[80px]">
                  {tourPages[tourPageIdx].description}
               </p>
               <div className="flex gap-4">
                 {tourPageIdx > 0 && (
                   <button 
                     onClick={() => setTourPageIdx(prev => prev - 1)} 
                     className="px-6 py-4 bg-white border border-[#EFEFEF] hover:bg-[#FAF8F5] text-[#777777] font-bold text-sm uppercase tracking-widest rounded-xl transition-all shadow-sm"
                   >
                     Back
                   </button>
                 )}
                 <button 
                   onClick={() => {
                     if (tourPageIdx < tourPages.length - 1) {
                       setTourPageIdx(prev => prev + 1);
                     } else {
                       setShowTour(false);
                     }
                   }} 
                   className="flex-1 py-4 bg-[#50CFC5] hover:bg-[#43B8AE] text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-transform hover:-translate-y-0.5 shadow-md shadow-[#50CFC5]/20"
                 >
                   {tourPageIdx < tourPages.length - 1 ? 'Next' : 'Start NIS2 Meet You'}
                 </button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* How to Play Modal */}
      <HowToPlayModal isOpen={showHowToPlay} onClose={() => setShowHowToPlay(false)} />

      {/* Badge Notification */}
      <AnimatePresence>
        {earnedBadgeIdx !== null && nis2Modules[earnedBadgeIdx]?.badge && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center pointer-events-none"
          >
            <div className={`bg-black/90 backdrop-blur-md p-6 rounded-[2rem] border border-white/20 shadow-2xl flex flex-col items-center min-w-[300px]`}>
               <motion.div 
                 initial={{ rotate: -180, scale: 0 }}
                 animate={{ rotate: 0, scale: 1 }}
                 transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                 className={`w-20 h-20 rounded-full flex items-center justify-center bg-black shadow-[0_0_30px_rgba(255,255,255,0.1)] border border-white/20 mb-4 ${nis2Modules[earnedBadgeIdx].badge.color} ${nis2Modules[earnedBadgeIdx].badge.iconStyle}`}
               >
                 <Award className="w-10 h-10" />
               </motion.div>
               <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] mb-1">Badge Unlocked</div>
               <h3 className="text-xl font-bold text-white mb-2 text-center">{nis2Modules[earnedBadgeIdx].badge.name}</h3>
               <p className="text-sm text-zinc-400 text-center max-w-[250px]">{nis2Modules[earnedBadgeIdx].title.split('.')[1]?.trim() || nis2Modules[earnedBadgeIdx].title}</p>
            </div>
            {/* Sparkles / Confetti effect container could go here */}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Performance Overview Modal */}
      <AnimatePresence>
        {isPerformanceModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }} 
               animate={{ opacity: 1, scale: 1, y: 0 }} 
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="bg-[#FFFDF5] rounded-3xl p-6 md:p-10 max-w-4xl w-full relative comic-border-lg comic-shadow-lg"
            >
               <button onClick={() => setIsPerformanceModalOpen(false)} className="absolute top-6 right-6 p-2 text-[#999999] hover:text-[#333333] hover:bg-[#FAF5F0] rounded-full transition-colors z-20">
                 <X className="w-6 h-6" />
               </button>
               
               <div className="flex flex-col md:flex-row gap-8">
                 <div className="flex-1">
                   <h2 className="text-3xl font-extrabold font-display text-[#333333] mb-2 tracking-tight flex items-center gap-3">
                     <BarChart2 className="w-8 h-8 text-[#50CFC5]" />
                     Performance Overview
                   </h2>
                   <p className="text-[#666666] mb-8 leading-relaxed text-[15px]">
                     This radar chart shows your current proficiency across the 14 key domains of NIS2, based on the choices you've made in the simulation and your quiz scores.
                   </p>
                   
                   <div className="grid grid-cols-2 gap-4">
                     <div className="bg-[#FAF5F0] rounded-xl p-4 border border-[#EFEFEF]">
                       <div className="text-[10px] font-bold text-[#999999] uppercase tracking-[0.15em] mb-1">Overall Compliance</div>
                       <div className="text-2xl font-bold text-[#50CFC5]">
                         {Math.round(domainPerformance.reduce((acc, curr) => acc + curr.score, 0) / domainPerformance.length)}%
                       </div>
                     </div>
                     <div className="bg-[#FAF5F0] rounded-xl p-4 border border-[#EFEFEF]">
                       <div className="text-[10px] font-bold text-[#999999] uppercase tracking-[0.15em] mb-1">Total Points</div>
                       <div className="text-2xl font-bold text-[#3384FB]">
                         {compliancePoints}
                       </div>
                     </div>
                   </div>
                 </div>
                 
                 <div className="flex-1 flex flex-col h-[400px]">
                    <div className="flex gap-6 mb-4 border-b border-[#EFEFEF]">
                      <button onClick={() => setPerformanceTab('radar')} className={`pb-3 text-xs font-bold tracking-[0.15em] uppercase transition-colors ${performanceTab === 'radar' ? 'text-[#50CFC5] border-b-2 border-[#50CFC5]' : 'text-[#999999] hover:text-[#333333]'}`}>Radar Chart</button>
                      <button onClick={() => setPerformanceTab('timeline')} className={`pb-3 text-xs font-bold tracking-[0.15em] uppercase transition-colors ${performanceTab === 'timeline' ? 'text-[#50CFC5] border-b-2 border-[#50CFC5]' : 'text-[#999999] hover:text-[#333333]'}`}>Timeline</button>
                    </div>
                    <div className="flex-1 relative overflow-y-auto custom-scrollbar">
                      {performanceTab === 'radar' ? (
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={domainPerformance}>
                            <PolarGrid stroke="#EFEFEF" />
                            <PolarAngleAxis dataKey="domain" tick={{ fill: '#777777', fontSize: 10, fontWeight: 600 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#BBBBBB' }} axisLine={false} />
                            <Radar name="Proficiency" dataKey="score" stroke="#C19CF9" strokeWidth={2} fill="#C19CF9" fillOpacity={0.4} />
                            <RechartsTooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #EFEFEF', color: '#333333', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', fontSize: '12px', fontWeight: 'bold' }} />
                          </RadarChart>
                        </ResponsiveContainer>
                      ) : (
                        <div className="flex flex-col gap-6 pl-4 border-l-2 border-[#EFEFEF] py-2 ml-2">
                           {Object.entries(moduleTimestamps).sort(([,a], [,b]) => (a as number) - (b as number)).map(([idxStr, ts]) => {
                              const idx = parseInt(idxStr);
                              const module = nis2Modules[idx];
                              return (
                                <div key={idx} className="relative">
                                  <div className="absolute -left-[23px] top-1 w-4 h-4 rounded-full bg-[#50CFC5] border-4 border-white shadow-sm"></div>
                                  <div className="text-[10px] font-bold text-[#999999] tracking-[0.1em] mb-1">{new Date(ts as number).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</div>
                                  <div className="font-bold text-[#333333]">{module.badge?.name || "Module Completed"}</div>
                                  <div className="text-xs text-[#777777] mt-0.5">{module.title}</div>
                                </div>
                              )
                           })}
                           {Object.keys(moduleTimestamps).length === 0 && (
                              <div className="text-sm text-[#999999] italic ml-2">No modules completed yet. Play through the simulation to earn badges and record milestones.</div>
                           )}
                        </div>
                      )}
                    </div>
                 </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
