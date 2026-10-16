import React, { useState, useEffect } from 'react';
import { GamePhase, Metrics, User, HistoryRecord, Scenario, StageType, Impact, LeaderboardEntry, QuizEvent } from './types';
import { initialMetrics, scenarios } from './data';
import { MetricsPanel } from './components/MetricsPanel';
import { PhaseCard } from './components/PhaseCard';
import { ResultScreen } from './components/ResultScreen';
import { ProgressSidebar } from './components/ProgressSidebar';
import { GlossaryModal } from './components/GlossaryModal';
import { TutorialTour } from './components/TutorialTour';
import { HistoryModal } from './components/HistoryModal';
import { HighlightText } from './components/HighlightText';
import { StartScreen } from './components/StartScreen';
import { playSound } from './audio';
import { BookOpen, ShieldCheck, Activity, Users, Settings, Save, HelpCircle, Clock } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

// Random Quizzes pool
const QUIZZES: QuizEvent[] = [
  { id: 'q1', question: "What does 'GPAI' stand for in the EU AI Act?", options: [{ id: '1', text: "General Purpose AI", isCorrect: true }, { id: '2', text: "Global Processing AI", isCorrect: false }, { id: '3', text: "General Public AI", isCorrect: false }], explanation: "GPAI stands for General Purpose AI, models that can perform a wide range of distinct tasks.", rewardXP: 100 },
  { id: 'q2', question: "Which Annex lists the High-Risk AI systems?", options: [{ id: '1', text: "Annex II", isCorrect: false }, { id: '2', text: "Annex III", isCorrect: true }, { id: '3', text: "Annex IV", isCorrect: false }], explanation: "Annex III details the categories of high-risk AI systems like employment, credit scoring, and law enforcement.", rewardXP: 100 },
  { id: 'q3', question: "How long do you have to report a serious AI incident to the authorities?", options: [{ id: '1', text: "Within 24 hours", isCorrect: false }, { id: '2', text: "Within 15 days", isCorrect: true }, { id: '3', text: "Within 30 days", isCorrect: false }], explanation: "Serious incidents must be reported immediately, and no later than 15 days.", rewardXP: 100 }
];

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('intro');
  const [metrics, setMetrics] = useState<Metrics>(initialMetrics);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  
  const [stage, setStage] = useState<StageType>('document');
  const [feedbackState, setFeedbackState] = useState<{ feedback: string, impacts?: Impact, isCorrect?: boolean } | null>(null);
  
  const [user, setUser] = useState<User | null>(null);
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showGlossary, setShowGlossary] = useState(false);
  const [glossaryTerm, setGlossaryTerm] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [sessionScenarios, setSessionScenarios] = useState<Scenario[]>([]);
  const [showTutorial, setShowTutorial] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<QuizEvent | null>(null);

  // Check fail conditions
  useEffect(() => {
    if (phase === 'playing') {
      if (metrics.compliance <= 0 || metrics.budget <= 0 || metrics.reputation <= 0) {
        setPhase('ended');
        playSound.fail();
      }
    }
  }, [metrics, phase]);

  useEffect(() => {
    if (phase === 'ended') {
      const isWin = metrics.compliance >= 60 && metrics.budget > 0 && metrics.reputation > 20;
      if (isWin) {
        playSound.success();
      }
    }
  }, [phase, metrics.score, user]);

  // Timer logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (phase === 'playing' && user?.isTimedMode && timeLeft > 0 && stage !== 'feedback') {
      timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [phase, user?.isTimedMode, timeLeft, stage]);

  const getInitialMetricsConfig = (diff?: string): Metrics => {
    switch(diff) {
      case 'easy': return { compliance: 70, budget: 15000, reputation: 90, score: 0 };
      case 'hard': return { compliance: 40, budget: 6000, reputation: 60, score: 0 };
      case 'moderate':
      default: return { compliance: 50, budget: 10000, reputation: 80, score: 0 };
    }
  };

  const applyMultiplier = (val = 0, diff?: string) => {
    const penalty = diff === 'easy' ? 0.5 : diff === 'hard' ? 1.5 : 1.0;
    const reward = diff === 'easy' ? 1.5 : diff === 'hard' ? 0.8 : 1.0;
    return Math.round(val < 0 ? val * penalty : val * reward);
  };

  const handleStart = (userData?: User) => {
    if (userData) setUser(userData);
    const initial = getInitialMetricsConfig(userData?.difficulty);
    setMetrics({ ...initial, score: userData?.dailyBonusXP || 0 });

    setSessionScenarios(scenarios.slice(0, 5)); // Restrict to 5 scenarios
    setScenarioIndex(0);
    setStage('document');
    setFeedbackState(null);
    setHistory([]);
    setTimeLeft(30);
    setPhase('playing');
    setShowTutorial(true); // Show tutorial after they click Start
  };

  const handleChoice = (selectedTitle: string, impacts: Impact, feedback: string, stageName: 'document' | 'committee' | 'evidence', isCorrect?: boolean) => {
    playSound.select();
    
    let timeBonus = 0;
    if (user?.isTimedMode && timeLeft > 0) {
      timeBonus = timeLeft * 10;
    }
    
    const diff = user?.difficulty;
    const effComp = applyMultiplier(impacts.compliance, diff);
    const effBudg = applyMultiplier(impacts.budget, diff);
    const effRep = applyMultiplier(impacts.motivation || impacts.reputation || 0, diff);
    
    setMetrics(prev => ({
      ...prev,
      compliance: Math.max(0, Math.min(100, prev.compliance + effComp)),
      budget: Math.max(0, prev.budget + effBudg),
      reputation: Math.max(0, Math.min(100, prev.reputation + effRep)),
      score: (prev.score || 0) + timeBonus + (history.length === 0 ? 50 : 0)
    }));

    const newCompliance = Math.max(0, Math.min(100, metrics.compliance + effComp));
    const newBudget = Math.max(0, metrics.budget + effBudg);
    const newReputation = Math.max(0, Math.min(100, metrics.reputation + effRep));

    if (newCompliance <= 25 || newBudget <= 25 || newReputation <= 25) {
      if (newCompliance > 0 && newBudget > 0 && newReputation > 0) {
        setTimeout(() => playSound.danger(), 200);
      }
    }

    setHistory(prev => [...prev, {
      scenarioTitle: sessionScenarios[scenarioIndex].title,
      selectedChoice: selectedTitle,
      isCorrect,
      effect: { compliance: effComp, budget: effBudg, reputation: effRep, motivation: effRep },
      timeBonus,
      phaseId: sessionScenarios[scenarioIndex].id,
      stage: stageName
    }]);

    setFeedbackState({ feedback, impacts: { compliance: effComp, budget: effBudg, reputation: effRep }, isCorrect });
    setStage('feedback');
  };

  const handleNextStage = () => {
    const currentPhase = history[history.length - 1]?.stage;
    
    if (currentPhase === 'document') {
      setStage('committee');
      setTimeLeft(30);
    } else if (currentPhase === 'committee') {
      setStage('evidence');
      setTimeLeft(30);
    } else if (currentPhase === 'evidence') {
      // 20% chance of a random quiz between scenarios
      if (Math.random() < 0.3 && QUIZZES.length > 0) {
        const randomQuiz = QUIZZES[Math.floor(Math.random() * QUIZZES.length)];
        setCurrentQuiz(randomQuiz);
        setStage('quiz');
      } else {
        advanceScenario();
      }
    } else if (currentPhase === 'quiz') {
      advanceScenario();
    }
    setFeedbackState(null);
  };

  const advanceScenario = () => {
    if (scenarioIndex < sessionScenarios.length - 1) {
      setScenarioIndex(prev => prev + 1);
      setStage('document');
      setTimeLeft(30);
    } else {
      setPhase('ended');
    }
  };

  const handleQuizAnswer = (isCorrect: boolean, optText: string) => {
    playSound.select();
    
    if (isCorrect) {
      setMetrics(prev => ({ ...prev, score: prev.score + (currentQuiz?.rewardXP || 0) }));
    }

    setHistory(prev => [...prev, {
      scenarioTitle: "Random Knowledge Quiz",
      selectedChoice: optText,
      isCorrect,
      effect: { compliance: 0, budget: 0, reputation: 0 },
      timeBonus: 0,
      phaseId: 'quiz',
      stage: 'quiz'
    }]);

    setFeedbackState({ 
      feedback: isCorrect ? `Correct! ${currentQuiz?.explanation}` : `Incorrect. ${currentQuiz?.explanation}`, 
      isCorrect 
    });
    setStage('feedback');
  };

  const renderQuizStage = () => {
    if (!currentQuiz) return null;
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="w-full bg-white rounded-2xl shadow-[8px_8px_0px_0px_#000] border-4 border-black overflow-hidden relative font-comic-body text-black"
      >
         <div className="bg-[#FF2E93] text-white p-3 font-comic text-lg uppercase tracking-wider text-center border-b-4 border-black flex items-center justify-center gap-2">
            <HelpCircle className="w-5 h-5 stroke-[2.5]" /> POP QUIZ CHALLENGE!
         </div>
         <div className="px-6 py-10 flex flex-col items-center justify-center text-center relative z-10 halftone-bg">
            <h2 className="font-comic text-2xl bg-[#FFD000] px-4 py-1 border-2 border-black shadow-[3px_3px_0px_0px_#000] uppercase mb-4 transform -rotate-1">
              {currentQuiz.question}
            </h2>
            <p className="text-base font-bold text-slate-800 mb-6 max-w-lg leading-relaxed">
              <HighlightText text={currentQuiz.question} onOpenGlossary={(term) => { setGlossaryTerm(term || ''); setShowGlossary(true); }} />
            </p>
            
            <div className="flex flex-col gap-3 w-full max-w-md">
              {currentQuiz.options.map((opt, i) => (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={opt.id}
                  onClick={() => handleQuizAnswer(opt.isCorrect, opt.text)}
                  className="p-4 bg-[#FFFDF5] border-3 border-black hover:bg-[#00E5FF] rounded-xl text-left font-comic text-lg text-black transition-all shadow-[4px_4px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#000] group"
                >
                  <span className="bg-black text-white px-2 py-0.5 rounded font-comic text-sm mr-2">{(i + 1).toString().padStart(2, '0')}</span> {opt.text}
                </motion.button>
              ))}
            </div>
         </div>
      </motion.div>
    );
  };

  if (phase === 'intro') {
    return <StartScreen onStart={handleStart} />;
  }

  if (phase === 'playing') {
    return (
      <div className="flex h-screen w-full bg-[#FFFDF5] text-black font-comic-body overflow-hidden">
        {/* LEFT SIDEBAR */}
        <aside className="w-80 bg-[#FFFDF5] border-r-4 border-black flex flex-col shrink-0 z-20 shadow-[6px_0px_0px_0px_#000]">
          <div className="p-5 border-b-4 border-black bg-[#FFD000]">
            <div className="font-comic text-xs text-black tracking-widest uppercase mb-0.5 flex items-center gap-1 font-extrabold">
              ⚡ L-AI-WFUL GOOD
            </div>
            <h1 className="font-comic text-xl text-black uppercase tracking-wide">HERO ROADMAP</h1>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {/* METRICS */}
            <div className="p-5">
              <MetricsPanel metrics={metrics} />
            </div>

            {/* DAILY TASKS */}
            <div className="p-5 pt-0">
              <div className="bg-[#00E5FF] border-2 border-black px-3 py-1 mb-3 font-comic text-sm uppercase flex justify-between items-center shadow-[2px_2px_0px_0px_#000]">
                <span>HERO OBJECTIVES</span>
                <span className="bg-[#FF2E93] text-white px-2 py-0.5 border border-black text-xs font-bold">{metrics.score} XP</span>
              </div>
              <div className="flex flex-col gap-3">
                <div className={`border-3 border-black rounded-xl p-3 shadow-[3px_3px_0px_0px_#000] transition-colors ${history.length > 0 ? 'bg-[#FFD000]' : 'bg-white'}`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-comic text-sm uppercase text-black">First Decision</span>
                    {history.length > 0 ? (
                      <span className="font-comic text-xs text-black bg-white px-2 py-0.5 border border-black">DONE</span>
                    ) : (
                      <span className="font-comic text-xs text-white bg-[#FF2E93] px-2 py-0.5 border border-black">+50 XP</span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-slate-800">Make your first heroic compliance choice.</p>
                </div>
                
                <div className={`border-3 border-black rounded-xl p-3 shadow-[3px_3px_0px_0px_#000] transition-colors ${metrics.compliance >= 80 ? 'bg-[#FFD000]' : 'bg-white'}`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-comic text-sm uppercase text-black">High Standard</span>
                    {metrics.compliance >= 80 ? (
                      <span className="font-comic text-xs text-black bg-white px-2 py-0.5 border border-black">DONE</span>
                    ) : (
                      <span className="font-comic text-xs text-slate-600 bg-slate-200 px-2 py-0.5 border border-black">80% TARGET</span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-slate-800">Reach 80% Compliance score.</p>
                </div>
              </div>
            </div>

            {/* MAP & CONTROLS Tabs */}
            <div className="px-5 flex gap-2 mb-2">
              <button className="flex-1 bg-[#FFD000] text-black font-comic text-sm border-2 border-black shadow-[2px_2px_0px_0px_#000] py-1.5 uppercase">MAP</button>
              <button className="flex-1 bg-white text-black font-comic text-sm border-2 border-black hover:bg-slate-100 py-1.5 uppercase">CONTROLS</button>
            </div>

            {/* STEPPER */}
            <div className="p-5">
              <ProgressSidebar scenarios={sessionScenarios} currentIndex={scenarioIndex} stage={stage} />
            </div>
          </div>
        </aside>

        {/* MAIN AREA */}
        <div className="flex-1 flex flex-col h-full overflow-hidden relative bg-[#FFFDF5]">
          {/* TOP NAVBAR */}
          <nav className="h-[72px] border-b-4 border-black bg-[#FFD000] flex items-center justify-between px-6 shrink-0 z-10 w-full gap-4 relative shadow-[0px_4px_0px_0px_#000]">
            
            {/* Header Stats */}
            <div className="flex items-center gap-6 h-full py-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl border-3 border-black bg-[#00E5FF] text-black flex items-center justify-center font-comic text-xl shadow-[2px_2px_0px_0px_#000]">
                  <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <div className="font-comic text-xs text-black uppercase">HERO LEVEL</div>
                  <div className="font-comic text-xl text-black leading-none">{Math.floor(metrics.score / 500) + 1}</div>
                </div>
              </div>
              
              <div className="h-full w-[2px] bg-black hidden md:block"></div>

              <div className="hidden md:flex items-center gap-6">
                 <div>
                   <div className="flex justify-between items-center mb-1 w-32">
                     <span className="font-comic text-xs text-black uppercase">AUDIT READINESS</span>
                     <span className="font-comic text-xs text-black font-bold">{metrics.compliance}%</span>
                   </div>
                   <div className="w-32 bg-white border-2 border-black h-3 overflow-hidden">
                     <div className="bg-[#00E5FF] h-full" style={{ width: `${metrics.compliance}%` }}></div>
                   </div>
                 </div>
                 
                 <div>
                   <div className="flex justify-between items-center mb-1 w-32">
                     <span className="font-comic text-xs text-black uppercase">MATURITY SCORE</span>
                     <span className="font-comic text-xs text-black font-bold">{Math.round((metrics.compliance + metrics.reputation) / 2)}%</span>
                   </div>
                   <div className="w-32 bg-white border-2 border-black h-3 overflow-hidden">
                     <div className="bg-[#FF2E93] h-full" style={{ width: `${Math.round((metrics.compliance + metrics.reputation) / 2)}%` }}></div>
                   </div>
                 </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 h-10 w-full lg:w-auto overflow-x-auto no-scrollbar justify-end flex-nowrap">
               <button onClick={() => setShowHistory(true)} className="whitespace-nowrap px-4 py-1.5 bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:bg-[#00E5FF] text-black font-comic text-sm uppercase transition-all flex items-center gap-2">
                 <Clock className="w-4 h-4 text-black stroke-[2.5]" />
                 History
               </button>
               <button onClick={() => setShowGlossary(true)} className="p-2 bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:bg-[#FF2E93] hover:text-white transition-all">
                 <Settings className="w-4 h-4 stroke-[2.5]" />
               </button>
               
               <button className="whitespace-nowrap px-4 py-1.5 bg-[#FF2E93] text-white border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:bg-black font-comic text-sm uppercase transition-all flex items-center gap-2">
                 <Save className="w-4 h-4 text-white stroke-[2.5]" />
                 Save
               </button>
               
               <div className="h-6 w-[2px] bg-black hidden xl:block mx-1"></div>
               
               <div className="hidden xl:flex items-center gap-3">
                 <div className="px-3 py-1 bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000] text-black font-comic text-xs uppercase">
                   Chapter {scenarioIndex + 1}
                 </div>
                 <div className="px-3 py-1 bg-[#00E5FF] border-2 border-black shadow-[2px_2px_0px_0px_#000] text-black font-comic text-xs uppercase">
                   {stage === 'document' ? 'Dossier Step' : stage === 'committee' ? 'Committee Debate' : 'Auditor Check'}
                 </div>
               </div>
            </div>
            
          </nav>

          {/* SCROLLABLE VIEWPORT */}
          <main className="flex-1 overflow-y-auto relative items-start justify-center flex py-8 px-4 sm:px-8 custom-scrollbar">
            <div className="w-full max-w-4xl relative z-10 mx-auto">
              {sessionScenarios.length > 0 && stage !== 'quiz' && (
                <PhaseCard 
                  key={`${sessionScenarios[scenarioIndex].id}-${stage}`}
                  scenario={sessionScenarios[scenarioIndex]} 
                  onChoice={handleChoice} 
                  onNext={handleNextStage}
                  stage={stage as any}
                  feedbackState={feedbackState}
                  currentIndex={scenarioIndex} 
                  totalScenarios={sessionScenarios.length}
                  onOpenGlossary={(term) => { setGlossaryTerm(term || ''); setShowGlossary(true); }}
                />
              )}
              
              {stage === 'quiz' && renderQuizStage()}
            </div>
          </main>
        </div>

        <AnimatePresence>
          {showGlossary && <GlossaryModal onClose={() => setShowGlossary(false)} initialTerm={glossaryTerm} />}
          {showTutorial && <TutorialTour onComplete={() => setShowTutorial(false)} />}
          {showHistory && <HistoryModal history={history} onClose={() => setShowHistory(false)} />}
        </AnimatePresence>
      </div>
    );
  }

  // ENDED PHASE
  return (
    <div className="min-h-screen bg-[#FFFDF5] text-black font-comic-body flex flex-col items-center p-6">
      <div className="flex items-center gap-3 w-full max-w-[1000px] mb-8 bg-[#FFD000] p-4 border-4 border-black shadow-[6px_6px_0px_0px_#000] rounded-2xl">
        <div className="w-12 h-12 bg-[#FF2E93] text-white border-3 border-black rounded-xl flex items-center justify-center font-comic text-2xl shadow-[2px_2px_0px_0px_#000]">AI</div>
        <div>
          <h1 className="font-comic text-3xl text-black uppercase tracking-wide">L-AI-wful <span className="text-[#FF2E93]">Good</span></h1>
          <p className="font-comic text-sm text-black uppercase">EU AI Act Comic Book Simulation</p>
        </div>
      </div>
      
      <main className="w-full max-w-[1000px] flex-1 relative flex flex-col">
        <AnimatePresence mode="wait">
          {phase === 'ended' && (
            <motion.div key="ended" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 w-full flex justify-center">
              <ResultScreen metrics={metrics} history={history} user={user} onRestart={() => handleStart(user || undefined)} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

