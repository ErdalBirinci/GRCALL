import React, { useState, useEffect } from 'react';
import { Joyride, STATUS, Step } from 'react-joyride';
import { Shield, AlertTriangle, DollarSign, Activity, Terminal, HelpCircle, CheckCircle, Info, Award, Medal, Crown, History, X, Clock, BookOpen } from 'lucide-react';
import { gameData, GameNode, GameOption } from '../data/gameData';
import { AuditRoadmap } from './AuditRoadmap';
import { GlossarySidebar } from './GlossarySidebar';
import { HowToPlayModal } from './HowToPlayModal';
import { EvidenceDrawer } from './EvidenceDrawer';
import { AchievementToast } from './AchievementToast';
import { motion, AnimatePresence } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

type AchievementId = 'first_audit' | 'flawless_compliance' | 'risk_taker' | 'budget_saver' | 'auditor_general';

interface Achievement {
  id: AchievementId;
  title: string;
  description: string;
  icon: React.FC<any>;
  color: string;
}

const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_audit', title: 'Rookie Auditor', description: 'Complete your first audit scenario.', icon: Medal, color: 'text-amber-400 border-amber-400/30 bg-amber-400/10' },
  { id: 'flawless_compliance', title: 'Compliance Champion', description: 'Finish with ≥ 90% compliance.', icon: Award, color: 'text-blue-400 border-blue-400/30 bg-blue-400/10' },
  { id: 'risk_taker', title: 'Risk Mitigator', description: 'Finish with ≤ 20% risk.', icon: Shield, color: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10' },
  { id: 'budget_saver', title: 'Budget Master', description: 'Finish with ≥ $100k budget.', icon: DollarSign, color: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10' },
  { id: 'auditor_general', title: 'Auditor General', description: 'Finish with < 40% risk, > 80% compliance, and > $0 budget.', icon: Crown, color: 'text-purple-400 border-purple-400/30 bg-purple-400/10' }
];

export interface DecisionRecord {
  id: string;
  step: number;
  type: 'decision' | 'event';
  title: string;
  action: string;
  riskImpact: number;
  complianceImpact: number;
  budgetImpact: number;
  timeImpact: number;
}

interface RandomEventOption {
  text: string;
  risk_impact: number;
  compliance_impact: number;
  budget_impact: number;
  time_impact: number;
}

interface RandomEvent {
  title: string;
  description: string;
  options: RandomEventOption[];
}

const RANDOM_EVENTS: RandomEvent[] = [
  {
    title: "Zero-Day Vulnerability",
    description: "A critical zero-day vulnerability in your core firewalls was just announced. Immediate patching is required. How do you proceed?",
    options: [
      { text: "Emergency Patch (Downtime risk)", risk_impact: -10, compliance_impact: 5, budget_impact: -5000, time_impact: 2 },
      { text: "Temporary Workaround", risk_impact: 5, compliance_impact: 0, budget_impact: -1000, time_impact: 1 },
      { text: "Schedule for Regular Window", risk_impact: 20, compliance_impact: -10, budget_impact: 0, time_impact: 0 }
    ]
  },
  {
    title: "Key Staff Departure",
    description: "The lead security architect abruptly resigned. Institutional knowledge is lost and project timelines are extended. What is your response?",
    options: [
      { text: "Hire Expensive Contractor", risk_impact: -5, compliance_impact: 5, budget_impact: -15000, time_impact: 1 },
      { text: "Promote Junior Staff", risk_impact: 10, compliance_impact: -5, budget_impact: 0, time_impact: 3 },
      { text: "Pause Project Temporarily", risk_impact: 5, compliance_impact: 0, budget_impact: 0, time_impact: 7 }
    ]
  },
  {
    title: "Unexpected Audit from Regulator",
    description: "An external regulatory body dropped in for an unscheduled mini-audit. You must divert resources to assist.",
    options: [
      { text: "Fully Cooperate (Divert All Resources)", risk_impact: -5, compliance_impact: 10, budget_impact: -2000, time_impact: 5 },
      { text: "Provide Minimum Required Data", risk_impact: 5, compliance_impact: 0, budget_impact: 0, time_impact: 2 },
      { text: "Push Back on Scope", risk_impact: 15, compliance_impact: -15, budget_impact: 0, time_impact: 1 }
    ]
  },
  {
    title: "CEO Demands Update",
    description: "The CEO wants a premature presentation on your findings. Preparing the slides eats into your audit time.",
    options: [
      { text: "Prepare Comprehensive Report", risk_impact: 0, compliance_impact: 5, budget_impact: 0, time_impact: 3 },
      { text: "Give Quick Verbal Briefing", risk_impact: 5, compliance_impact: 0, budget_impact: 0, time_impact: 1 },
      { text: "Refuse to Present Early", risk_impact: 10, compliance_impact: -5, budget_impact: 0, time_impact: 0 }
    ]
  }
];

export function GameEngine() {
  const [isGameStarted, setIsGameStarted] = useState<boolean>(false);
  const [runTour, setRunTour] = useState<boolean>(false);
  const [initialDays, setInitialDays] = useState<number>(90);
  const [currentNodeId, setCurrentNodeId] = useState<string>('start_node');
  const [risk, setRisk] = useState<number>(50);
  const [compliance, setCompliance] = useState<number>(50);
  const [budget, setBudget] = useState<number>(100000);
  const [initialBudget, setInitialBudget] = useState<number>(100000);
  const [turnCount, setTurnCount] = useState<number>(1);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [critique, setCritique] = useState<{ option: GameOption; domain: string; nextNodeId: string; eventToTrigger: RandomEvent | null; } | null>(null);
  const [daysRemaining, setDaysRemaining] = useState<number>(90);
  const [evidence, setEvidence] = useState<string[]>([]);
  const [history, setHistory] = useState<{ step: number; risk: number; compliance: number; budget: number; days: number }[]>([
    { step: 1, risk: 50, compliance: 50, budget: 100000, days: 90 }
  ]);
  const [unlockedAchievements, setUnlockedAchievements] = useState<AchievementId[]>(() => {
    try {
      const saved = localStorage.getItem('cisa_achievements');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [recentlyUnlocked, setRecentlyUnlocked] = useState<AchievementId[]>([]);
  const [activeEvent, setActiveEvent] = useState<RandomEvent | null>(null);
  const [pendingNextNode, setPendingNextNode] = useState<string | null>(null);
  const [decisionHistory, setDecisionHistory] = useState<DecisionRecord[]>([]);
  const [isHistoryPanelOpen, setIsHistoryPanelOpen] = useState<boolean>(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState<boolean>(false);
  const [stress, setStress] = useState<number>(0);
  const [isEvidenceDrawerOpen, setIsEvidenceDrawerOpen] = useState<boolean>(false);

  const steps: Step[] = [
    {
      target: '.tour-metrics',
      content: 'This is your dashboard. Keep an eye on Compliance, Risk, Budget, and Time. If Risk hits 100 or others hit 0, the audit fails!',
      placement: 'right'
    },
    {
      target: '.tour-roadmap',
      content: 'The Audit Roadmap tracks your progression through various IT audit domains. You can see past stages and what is coming next.',
      placement: 'right'
    },
    {
      target: '.tour-scenario',
      content: 'Here you will face audit scenarios and dilemmas. Read carefully and consider the ISACA standards.',
      placement: 'bottom'
    },
    {
      target: '.tour-glossary',
      content: 'Need to look up a CISA term? The Glossary contains key definitions like RPO, RTO, and more.',
      placement: 'bottom'
    },
    {
      target: '.tour-options',
      content: 'Make your decision. Every choice impacts your metrics. Choose wisely!',
      placement: 'top'
    }
  ];

  useEffect(() => {
    if (isGameStarted && turnCount === 1) {
      const hasSeenTour = localStorage.getItem('cisa_tour_seen');
      if (!hasSeenTour) {
        setRunTour(true);
      }
    }
  }, [isGameStarted, turnCount]);

  const handleJoyrideCallback = (data: any) => {
    const { status } = data;
    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED];
    
    if (finishedStatuses.includes(status)) {
      setRunTour(false);
      localStorage.setItem('cisa_tour_seen', 'true');
    }
  };

  const domainHints: Record<string, string> = {
    "Protection of Information Assets": "Focus on data classification, encryption, and prompt incident response. CISA exams prioritize containment and forensic integrity during suspected breaches.",
    "Information Systems Auditing Process": "Maintain independence and adhere to risk-based audit planning over management preference. Understand the steps of evidence collection and sampling.",
    "IT Governance and Management": "Ensure IT strategies align with business objectives and senior management oversight. Look for policies approved by the IT Steering Committee.",
    "IS Acquisition, Development and Implementation": "Emphasize SDLC controls, segregation of duties (SoD), vendor risk assessments (e.g., SOC 2), and shift-left security principles.",
    "Business Resilience": "Prioritize rapid recovery of critical systems, testing backups, and maintaining functional BCP/DRP. Understand RTO and RPO metrics."
  };

  const formatCurrency = (value: number) => {
    try {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
    } catch (e) {
      return "$" + value;
    }
  };

  // Monitor metrics using useEffect as requested
  useEffect(() => {
    // If we're already in an ending node, don't trigger another one
    const currentNode = gameData.nodes[currentNodeId];
    if (currentNode?.isEnding) {
      const newlyGained: AchievementId[] = [];
      const checkAward = (id: AchievementId, condition: boolean = true) => {
        if (condition && !unlockedAchievements.includes(id)) {
          newlyGained.push(id);
        }
      };

      checkAward('first_audit');
      checkAward('flawless_compliance', compliance >= 90);
      checkAward('risk_taker', risk <= 20);
      checkAward('budget_saver', budget >= 100000);
      checkAward('auditor_general', risk <= 40 && compliance >= 80 && budget > 0);

      if (newlyGained.length > 0) {
        const newUnlocked = [...unlockedAchievements, ...newlyGained];
        setUnlockedAchievements(newUnlocked);
        setRecentlyUnlocked(newlyGained);
        try {
          localStorage.setItem('cisa_achievements', JSON.stringify(newUnlocked));
        } catch (e) {
          console.warn('Failed to save achievements to localStorage', e);
        }
      }
      return;
    }

    if (risk >= 100) {
      setCurrentNodeId('game_over_risk');
    } else if (compliance <= 0) {
      setCurrentNodeId('game_over_compliance');
    } else if (budget <= 0) {
      setCurrentNodeId('game_over_budget');
    } else if (daysRemaining <= 0) {
      setCurrentNodeId('game_over_time');
    }
  }, [risk, compliance, budget, daysRemaining, currentNodeId, unlockedAchievements]);

  const handleOptionClick = (option: GameOption) => {
    // Update metrics
    const newRisk = Math.max(0, Math.min(100, risk + option.risk_change));
    const newCompliance = Math.max(0, Math.min(100, compliance + option.compliance_change));
    const newBudget = budget + option.budget_change;
    const newDays = daysRemaining - (option.time_cost || 0);

    setRisk(newRisk);
    setCompliance(newCompliance);
    setBudget(newBudget);
    setDaysRemaining(newDays);
    setStress(prev => Math.min(100, prev + 5)); // Increase stress slightly each turn

    if (option.grants_evidence && !evidence.includes(option.grants_evidence)) {
      setEvidence(prev => [...prev, option.grants_evidence as string]);
    }

    setHistory(prev => [...prev, {
      step: turnCount + 1,
      risk: newRisk,
      compliance: newCompliance,
      budget: newBudget,
      days: newDays
    }]);

    setDecisionHistory(prev => [...prev, {
      id: Math.random().toString(36).substring(7),
      step: turnCount,
      type: 'decision',
      title: gameData.nodes[currentNodeId].title,
      action: option.text,
      riskImpact: option.risk_change,
      complianceImpact: option.compliance_change,
      budgetImpact: option.budget_change,
      timeImpact: option.time_cost || 0
    }]);

    // Check if next node is an ending node to avoid events right before game over
    const nextIsEnding = gameData.nodes[option.next_node]?.isEnding;

    // 15% chance for a random event, but don't trigger on ending nodes or quiz nodes
    const nextIsQuiz = gameData.nodes[option.next_node]?.isQuiz;
    let eventToTrigger = null;
    if (!nextIsEnding && !nextIsQuiz && Math.random() < 0.15) {
      eventToTrigger = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
    }

    setCritique({
      option,
      domain: gameData.nodes[currentNodeId].domain,
      nextNodeId: option.next_node,
      eventToTrigger
    });
  };

  const handleCritiqueAcknowledge = () => {
    if (!critique) return;
    
    if (critique.eventToTrigger) {
      setActiveEvent(critique.eventToTrigger);
      setPendingNextNode(critique.nextNodeId);
    } else {
      setCurrentNodeId(critique.nextNodeId);
    }

    setTurnCount(prev => prev + 1);
    setShowHint(false);
    setCritique(null);
  };

  const handleResolveEvent = (option: RandomEventOption) => {
    if (activeEvent && pendingNextNode) {
      const newRisk = Math.max(0, Math.min(100, risk + option.risk_impact));
      const newCompliance = Math.max(0, Math.min(100, compliance + option.compliance_impact));
      const newBudget = budget + option.budget_impact;
      const newDays = daysRemaining - option.time_impact;

      setRisk(newRisk);
      setCompliance(newCompliance);
      setBudget(newBudget);
      setDaysRemaining(newDays);

      setHistory(prev => [...prev, {
        step: turnCount + 1,
        risk: newRisk,
        compliance: newCompliance,
        budget: newBudget,
        days: newDays
      }]);

      setDecisionHistory(prev => [...prev, {
        id: Math.random().toString(36).substring(7),
        step: turnCount,
        type: 'event',
        title: activeEvent.title,
        action: option.text,
        riskImpact: option.risk_impact,
        complianceImpact: option.compliance_impact,
        budgetImpact: option.budget_impact,
        timeImpact: option.time_impact
      }]);

      setCurrentNodeId(pendingNextNode);
      setActiveEvent(null);
      setPendingNextNode(null);
    }
  };

  const handleRestart = () => {
    setCurrentNodeId('start_node');
    setRisk(50);
    setCompliance(50);
    setBudget(initialBudget);
    setDaysRemaining(initialDays);
    setEvidence([]);
    setTurnCount(1);
    setShowHint(false);
    setCritique(null);
    setRecentlyUnlocked([]);
    setHistory([{ step: 1, risk: 50, compliance: 50, budget: initialBudget, days: initialDays }]);
    setDecisionHistory([]);
    setIsGameStarted(false);
  };

  const currentNode: GameNode = gameData.nodes[currentNodeId];

  const handleDismissAchievement = (id: string) => {
    setRecentlyUnlocked(prev => prev.filter(aId => aId !== id));
  };

  if (!currentNode) {
    return <div className="p-8 text-red-500 font-mono">CRITICAL ERROR: Node '{currentNodeId}' not found in simulation data.</div>;
  }

  const optionLabels = ["Option Alpha", "Option Beta", "Option Gamma", "Option Delta"];

  if (!isGameStarted) {
    return (
      <div className="min-h-screen bg-halftone-yellow font-comic flex items-center justify-center p-4 md:p-6 text-black selection:bg-yellow-300">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: -1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          className="bg-[#FFFDF6] border-4 border-black rounded-2xl p-6 md:p-10 max-w-2xl w-full shadow-[12px_12px_0px_0px_#000] relative overflow-hidden"
        >
          {/* Comic Top Seal */}
          <div className="flex items-center justify-between border-b-4 border-black pb-4 mb-6">
            <div className="bg-yellow-400 border-2 border-black font-bangers text-xs px-2.5 py-1 rounded tracking-widest uppercase shadow-[2px_2px_0px_0px_#000]">
              ISSUE #1 • VOL. 2026
            </div>
            <div className="w-12 h-12 rounded-full border-2 border-black bg-white flex flex-col items-center justify-center font-bangers text-[8px] text-center leading-tight shadow-[2px_2px_0px_0px_#000]">
              <span className="text-red-600">APPROVED BY</span>
              <span className="text-black font-bold">CISA CODE</span>
            </div>
          </div>

          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-yellow-300 border-4 border-black rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_0px_#000] rotate-3">
              <Shield className="w-10 h-10 text-black stroke-[2.5]" />
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bangers text-center text-black tracking-wider mb-2 leading-none uppercase drop-shadow-[2px_2px_0px_#facc15]">
            NO REST FOR THE COMPLIANT
          </h1>
          <p className="text-center font-bangers text-stone-700 text-lg tracking-wide uppercase mb-6">
            AN INTERACTIVE IT AUDIT GRAPHIC NOVEL
          </p>

          {/* Speech Bubble Narrative */}
          <div className="speech-bubble p-4 mb-6 text-center font-bold text-sm text-stone-900 leading-relaxed">
            "Welcome, Lead Auditor! Your mission: Navigate high-stakes IT security crises, balance compliance, budget, and time before catastrophic system failure strikes!"
          </div>

          <div className="flex justify-center mb-8">
            <button 
              onClick={() => setIsHowToPlayOpen(true)}
              className="flex items-center gap-2 px-6 py-2.5 bg-cyan-300 hover:bg-cyan-200 text-black font-bangers text-base tracking-wider rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all uppercase"
            >
              <Info className="w-5 h-5 stroke-[2.5]" />
              HOW TO PLAY (AUDITOR'S GUIDE)
            </button>
          </div>

          <div className="space-y-4 mb-6">
            <h3 className="font-bangers text-lg tracking-widest text-black uppercase text-center bg-yellow-300 border-2 border-black py-1 px-4 inline-block rounded mx-auto shadow-[2px_2px_0px_0px_#000]">
              SELECT YOUR DIFFICULTY LEVEL
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button 
                onClick={() => { setRisk(30); setCompliance(70); setBudget(120000); setInitialBudget(120000); setDaysRemaining(140); setInitialDays(140); setHistory([{ step: 1, risk: 30, compliance: 70, budget: 120000, days: 140 }]); setIsGameStarted(true); }} 
                className="p-4 border-3 border-black bg-white rounded-xl hover:bg-teal-100 transition-all text-center shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <h4 className="font-bangers text-xl text-black">JUNIOR AUDITOR</h4>
                <p className="text-xs font-bold text-stone-700 mt-1">High budget ($120k), 140 days, low risk.</p>
              </button>

              <button 
                onClick={() => { setRisk(50); setCompliance(50); setBudget(100000); setInitialBudget(100000); setDaysRemaining(110); setInitialDays(110); setHistory([{ step: 1, risk: 50, compliance: 50, budget: 100000, days: 110 }]); setIsGameStarted(true); }} 
                className="p-4 border-4 border-black bg-yellow-300 rounded-xl relative text-center shadow-[6px_6px_0px_0px_#000] hover:bg-yellow-200 transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white font-bangers text-xs px-2.5 py-0.5 border border-black rounded-full uppercase tracking-wider shadow-[2px_2px_0px_0px_#000]">
                  RECOMMENDED
                </div>
                <h4 className="font-bangers text-2xl text-black mt-1">LEAD AUDITOR</h4>
                <p className="text-xs font-bold text-black mt-1">Standard CISA simulation ($100k, 110 days).</p>
              </button>

              <button 
                onClick={() => { setRisk(70); setCompliance(30); setBudget(75000); setInitialBudget(75000); setDaysRemaining(80); setInitialDays(80); setHistory([{ step: 1, risk: 70, compliance: 30, budget: 75000, days: 80 }]); setIsGameStarted(true); }} 
                className="p-4 border-3 border-black bg-white rounded-xl hover:bg-orange-100 transition-all text-center shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <h4 className="font-bangers text-xl text-black">AUDIT PARTNER</h4>
                <p className="text-xs font-bold text-stone-700 mt-1">Tight budget ($75k), 80 days, high initial risk.</p>
              </button>
            </div>
          </div>
        </motion.div>
        
        <HowToPlayModal isOpen={isHowToPlayOpen} onClose={() => setIsHowToPlayOpen(false)} />
        <EvidenceDrawer isOpen={isEvidenceDrawerOpen} onClose={() => setIsEvidenceDrawerOpen(false)} evidenceList={evidence} />
        <AchievementToast achievements={recentlyUnlocked} achievementData={ACHIEVEMENTS} onDismiss={handleDismissAchievement} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-900 p-2 md:p-6 font-comic flex flex-col text-black selection:bg-yellow-300">
      <div className="flex-1 bg-white border-4 border-black shadow-[12px_12px_0px_0px_#000] rounded-xl overflow-hidden flex flex-col relative">
        <Joyride 
          steps={steps} 
          run={runTour} 
          callback={handleJoyrideCallback} 
          continuous 
          showProgress 
          showSkipButton 
          styles={{
            options: {
              primaryColor: '#000',
              textColor: '#000',
              backgroundColor: '#fff',
              arrowColor: '#fff',
            },
            tooltip: {
              fontFamily: 'Bangers, cursive',
              border: '4px solid #000',
              boxShadow: '6px 6px 0px 0px #000',
              borderRadius: '12px',
              fontSize: '18px'
            },
            buttonNext: {
              backgroundColor: '#facc15',
              color: '#000',
              border: '2px solid #000',
              boxShadow: '2px 2px 0px 0px #000',
              fontFamily: 'Bangers, cursive',
              letterSpacing: '1px'
            },
            buttonBack: {
              color: '#000',
              fontFamily: 'Bangers, cursive'
            },
            buttonSkip: {
              color: '#000',
              fontFamily: 'Bangers, cursive'
            }
          }}
        />
        {/* Topbar */}
        <div className="h-16 bg-yellow-400 border-b-4 border-black flex items-center px-4 md:px-6 justify-between shrink-0 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="bg-black text-yellow-400 font-bangers px-3 py-1 rounded border-2 border-black shadow-[2px_2px_0px_0px_#fff] transform -rotate-2">
            <h1 className="text-xl tracking-wider uppercase">NO REST FOR THE COMPLIANT</h1>
          </div>
        </div>
        <div className="flex items-center gap-4 hidden lg:flex">
          {/* Level Indicator */}
          <div className="flex items-center gap-3 bg-white border-3 border-black shadow-[3px_3px_0px_0px_#000] rounded-full py-1.5 px-4 h-10 font-bold">
            <Shield className="w-5 h-5 text-teal-600 stroke-[2.5]" />
            <div className="flex flex-col justify-center">
               <span className="text-[10px] font-bangers uppercase text-stone-500 tracking-wider">LEVEL</span>
               <span className="text-sm text-black leading-none font-black">1</span>
            </div>
            <div className="w-1 h-6 bg-black mx-1 rounded-full"></div>
            <div className="flex flex-col items-center justify-center">
               <span className="text-[10px] font-bangers uppercase text-stone-500 tracking-wider">COMPLIANCE</span>
               <span className={`text-xs font-black ${compliance < 40 ? 'text-red-600' : compliance < 80 ? 'text-yellow-600' : 'text-teal-600'}`}>{compliance}%</span>
            </div>
            <div className="w-1 h-6 bg-black mx-1 rounded-full"></div>
            <div className="flex flex-col items-center justify-center">
               <span className="text-[10px] font-bangers uppercase text-stone-500 tracking-wider">RISK LEVEL</span>
               <span className={`text-xs font-black ${risk > 70 ? 'text-red-600' : risk > 30 ? 'text-yellow-600' : 'text-teal-600'}`}>{risk}%</span>
            </div>
          </div>
          
          <div className="flex gap-2 h-10">
            <button onClick={() => setRunTour(true)} className="px-2 border-3 border-black bg-white rounded-full hover:bg-stone-100 shadow-[2px_2px_0px_0px_#000] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none flex items-center justify-center w-10" title="Replay Tutorial">
              <HelpCircle className="w-5 h-5 text-black stroke-[2.5]" />
            </button>
            <button onClick={() => setIsGlossaryOpen(true)} className="tour-glossary px-2 border-3 border-black bg-white rounded-full hover:bg-stone-100 shadow-[2px_2px_0px_0px_#000] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none flex items-center justify-center w-10" title="Glossary">
              <BookOpen className="w-5 h-5 text-black stroke-[2.5]" />
            </button>
            <button className="px-2 border-3 border-black bg-white rounded-full hover:bg-stone-100 shadow-[2px_2px_0px_0px_#000] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none flex items-center justify-center w-10">
              <Terminal className="w-5 h-5 text-black stroke-[2.5]" />
            </button>
            <button className="flex items-center gap-1.5 px-5 py-1 bg-cyan-400 text-black border-3 border-black rounded-full text-sm font-bangers tracking-wider shadow-[3px_3px_0px_0px_#000] hover:bg-cyan-300 transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
              SAVE
            </button>
            <div className="flex flex-col items-end justify-center ml-2 border-l-4 border-black pl-4">
              <span className="text-[10px] font-bangers text-stone-600 tracking-widest uppercase leading-tight">ACTIVE PHASE</span>
              <span className="text-sm font-bold text-black leading-tight">1. PHASE 1</span>
            </div>
            
            <button 
              onClick={() => setIsEvidenceDrawerOpen(true)}
              className="flex items-center justify-center gap-2 px-4 border-3 border-black bg-white text-black font-bangers tracking-wider rounded-full hover:bg-stone-100 shadow-[3px_3px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all ml-2 relative text-sm"
            >
              <BookOpen className="w-4 h-4 stroke-[2.5]" />
              EVIDENCE ({evidence.length})
              {evidence.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-black animate-pulse"></span>
              )}
            </button>

            <div className="flex flex-col items-end justify-center ml-2 bg-white px-3 py-1 rounded-lg border-3 border-black shadow-[3px_3px_0px_0px_#000] transform rotate-1">
              <span className="text-[10px] font-bangers text-stone-500 tracking-widest uppercase leading-tight">STATUS</span>
              <span className="text-xs font-bold text-black leading-tight">DOCUMENT STEP</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Random Event Modal Styled as an OS Email */}
        <AnimatePresence>
          {activeEvent && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            >
              <motion.div 
                initial={{ y: 50, opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
                exit={{ y: 20, opacity: 0, scale: 0.9, rotate: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="bg-[#FFFDF6] border-4 border-black rounded-xl p-0 max-w-2xl w-full shadow-[10px_10px_0px_0px_#000] relative overflow-hidden flex flex-col font-comic"
              >
                {/* Email Header Bar */}
                <div className="bg-stone-200 border-b-4 border-black px-4 py-3 flex items-center justify-between">
                  <div className="flex gap-2">
                    <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-black"></div>
                    <div className="w-4 h-4 rounded-full bg-yellow-400 border-2 border-black"></div>
                    <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-black"></div>
                  </div>
                  <div className="text-xs font-bangers text-black tracking-widest uppercase bg-white px-2 py-0.5 border-2 border-black rounded shadow-[2px_2px_0px_0px_#000]">INCOMING TRANSMISSION</div>
                  <div className="w-16"></div>
                </div>
                
                {/* Email Meta */}
                <div className="p-6 border-b-4 border-black bg-red-100">
                  <div className="flex items-start gap-4 mb-2">
                    <div className="w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center shrink-0 border-3 border-black shadow-[3px_3px_0px_0px_#000]">
                      <AlertTriangle className="w-7 h-7 text-white stroke-[2.5]" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bangers text-black tracking-wider leading-none uppercase">{activeEvent.title}</h2>
                      <div className="text-[11px] text-black mt-2 font-bold bg-white inline-block px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_#000]">FROM: SOC_ALERT_SYSTEM &lt;noreply@corporate.internal&gt;</div>
                      <div className="flex gap-2 mt-1">
                        <div className="text-[10px] text-black font-bold bg-white inline-block px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_#000]">TO: LEAD_AUDITOR</div>
                        <div className="text-[10px] text-red-600 font-bold bg-white inline-block px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_#000] uppercase animate-pulse">PRIORITY: CRITICAL</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-halftone-dots">
                  <p className="bg-white text-black font-bold text-base leading-relaxed mb-8 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000]">
                    {activeEvent.description}
                  </p>

                  <div className="space-y-4">
                    <div className="text-sm font-bangers uppercase tracking-widest text-black mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4 fill-yellow-400 stroke-[2]" /> REQUIRED ACTIONS
                    </div>
                    {activeEvent.options.map((option, idx) => (
                      <button 
                        key={idx}
                        onClick={() => handleResolveEvent(option)}
                        className="w-full text-left p-4 bg-white border-3 border-black hover:bg-yellow-100 rounded-xl transition-all duration-200 shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <span className="text-black font-bold text-base leading-tight flex-1">{option.text}</span>
                        <div className="flex gap-2 text-[11px] font-bangers uppercase tracking-wider shrink-0 bg-stone-100 px-3 py-2 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                          {option.time_impact !== 0 && <span className="text-stone-700">TIME: <span className="text-red-600">-{option.time_impact}D</span></span>}
                          {option.budget_impact !== 0 && <span className="text-stone-700">BUDGET: <span className={option.budget_impact < 0 ? "text-red-600" : "text-teal-600"}>{option.budget_impact < 0 ? '' : '+'}{formatCurrency(option.budget_impact)}</span></span>}
                          {option.risk_impact !== 0 && <span className="text-stone-700">RISK: <span className={option.risk_impact > 0 ? "text-orange-600" : "text-teal-600"}>{option.risk_impact > 0 ? '+' : ''}{option.risk_impact}</span></span>}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <aside className="w-[360px] bg-white border-r-4 border-black flex flex-col shrink-0 h-[calc(100vh-4rem)] overflow-y-auto hidden md:flex font-comic">
          <div className="p-6 bg-halftone-blue min-h-full">
            <h3 className="font-bangers text-lg tracking-widest text-black uppercase mb-4 bg-white border-3 border-black px-3 py-1 rounded inline-block shadow-[4px_4px_0px_0px_#000] transform -rotate-1">OPERATIONAL METRICS</h3>
            
            <div className="space-y-4 tour-metrics">
              <div className="bg-white border-3 border-black rounded-xl p-4 shadow-[5px_5px_0px_0px_#000]">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bangers text-black flex items-center gap-1.5 uppercase tracking-wide">COMPLIANCE <HelpCircle className="w-4 h-4 text-stone-400 stroke-[2.5]"/></span>
                  <span className={`text-lg font-bangers ${compliance < 40 ? 'text-red-600' : compliance < 80 ? 'text-yellow-600' : 'text-teal-600'}`}>{compliance}%</span>
                </div>
                <div className="w-full bg-stone-200 h-3 rounded-full overflow-hidden border-2 border-black">
                  <div className={`h-full transition-all duration-500 ${compliance < 40 ? 'bg-red-500' : compliance < 80 ? 'bg-yellow-400' : 'bg-teal-400'}`} style={{ width: `${compliance}%` }}></div>
                </div>
              </div>
              
              <div className="bg-white border-3 border-black rounded-xl p-4 shadow-[5px_5px_0px_0px_#000]">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bangers text-black flex items-center gap-1.5 uppercase tracking-wide">RISK LEVEL <HelpCircle className="w-4 h-4 text-stone-400 stroke-[2.5]"/></span>
                  <span className={`text-lg font-bangers ${risk > 70 ? 'text-red-600' : risk > 30 ? 'text-yellow-600' : 'text-teal-600'}`}>{risk}%</span>
                </div>
                <div className="w-full bg-stone-200 h-3 rounded-full overflow-hidden border-2 border-black">
                  <div className={`h-full transition-all duration-500 ${risk > 70 ? 'bg-red-500' : risk > 30 ? 'bg-yellow-400' : 'bg-teal-400'}`} style={{ width: `${risk}%` }}></div>
                </div>
              </div>

              <div className="bg-white border-3 border-black rounded-xl p-4 shadow-[5px_5px_0px_0px_#000]">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bangers text-black flex items-center gap-1.5 uppercase tracking-wide">BUDGET <HelpCircle className="w-4 h-4 text-stone-400 stroke-[2.5]"/></span>
                  <span className={`text-lg font-bangers ${budget < 20000 ? 'text-red-600' : budget < 50000 ? 'text-yellow-600' : 'text-teal-600'}`}>{formatCurrency(budget)}</span>
                </div>
                <div className="w-full bg-stone-200 h-3 rounded-full overflow-hidden border-2 border-black">
                  <div className={`h-full transition-all duration-500 ${budget < 20000 ? 'bg-red-500' : budget < 50000 ? 'bg-yellow-400' : 'bg-teal-400'}`} style={{ width: `${Math.min(100, Math.max(0, (budget/initialBudget)*100))}%` }}></div>
                </div>
              </div>
              
              <div className="bg-white border-3 border-black rounded-xl p-4 shadow-[5px_5px_0px_0px_#000]">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bangers text-black flex items-center gap-1.5 uppercase tracking-wide">TIME REMAINING <HelpCircle className="w-4 h-4 text-stone-400 stroke-[2.5]"/></span>
                  <span className={`text-lg font-bangers ${daysRemaining < 15 ? 'text-red-600' : daysRemaining < 45 ? 'text-yellow-600' : 'text-teal-600'}`}>{daysRemaining} DAYS</span>
                </div>
                <div className="w-full bg-stone-200 h-3 rounded-full overflow-hidden border-2 border-black">
                  <div className={`h-full transition-all duration-500 ${daysRemaining < 15 ? 'bg-red-500' : daysRemaining < 45 ? 'bg-yellow-400' : 'bg-teal-400'}`} style={{ width: `${Math.min(100, Math.max(0, (daysRemaining/initialDays)*100))}%` }}></div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 tour-roadmap">
              <AuditRoadmap currentNodeId={currentNodeId} />
            </div>

            <div className="mt-8 bg-yellow-300 border-4 border-black rounded-xl p-4 shadow-[6px_6px_0px_0px_#000] relative overflow-hidden transform rotate-1">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bangers text-black flex items-center gap-1.5 uppercase">AUDITOR STRESS <Activity className="w-4 h-4 text-red-600 stroke-[2.5]"/></span>
                <span className={`text-xl font-bangers ${stress > 80 ? 'text-red-600 animate-pulse' : stress > 50 ? 'text-orange-600' : 'text-black'}`}>{stress}%</span>
              </div>
              <div className="w-full bg-stone-100 h-3 border-2 border-black rounded-full overflow-hidden">
                <div className={`h-full transition-all duration-500 ${stress > 80 ? 'bg-red-500' : stress > 50 ? 'bg-orange-500' : 'bg-black'}`} style={{ width: `${stress}%` }}></div>
              </div>
              {stress > 80 && <p className="text-xs bg-white border-2 border-black inline-block px-2 text-red-600 font-bangers mt-2 uppercase tracking-widest text-center shadow-[2px_2px_0px_0px_#000]">WARNING: HIGH BURNOUT RISK!</p>}
            </div>

            <div className="flex items-center justify-between mt-10 mb-4 bg-white border-3 border-black p-2 rounded shadow-[3px_3px_0px_0px_#000]">
              <h3 className="font-bangers text-lg tracking-widest text-black uppercase">DAILY TASKS</h3>
              <span className="text-xs bg-yellow-400 text-black font-bangers px-3 py-1 rounded border-2 border-black uppercase tracking-widest shadow-[2px_2px_0px_0px_#000]">{unlockedAchievements.length * 50} PTS</span>
            </div>
            
            <div className="space-y-4">
              {unlockedAchievements.map(id => {
                const ach = ACHIEVEMENTS.find(a => a.id === id);
                if (!ach) return null;
                return (
                  <div key={id} className="bg-white border-3 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_#000] transform -rotate-1">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-bangers text-black uppercase tracking-wide">{ach.title}</span>
                      <span className="text-xs font-bangers bg-yellow-300 border-2 border-black rounded px-2 py-0.5 text-black shadow-[2px_2px_0px_0px_#000]">+50</span>
                    </div>
                    <p className="text-xs font-bold text-stone-600 leading-tight">{ach.description}</p>
                  </div>
                );
              })}
              {unlockedAchievements.length === 0 && (
                <div className="text-sm font-bold text-stone-500 uppercase text-center p-6 border-4 border-dashed border-stone-400 rounded-xl bg-white/50">NO TASKS COMPLETED YET.</div>
              )}
            </div>
            
            <div className="mt-8 flex gap-4">
              <button className="flex-1 bg-cyan-400 text-black border-3 border-black shadow-[4px_4px_0px_0px_#000] font-bangers text-xl uppercase tracking-wider py-3 rounded-xl hover:bg-cyan-300 transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">MAP</button>
              <button 
                onClick={() => setIsHistoryPanelOpen(true)}
                className="flex-[1.5] flex items-center justify-center gap-2 bg-white border-3 border-black text-black shadow-[4px_4px_0px_0px_#000] font-bangers text-xl uppercase tracking-wider py-3 rounded-xl hover:bg-stone-100 transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <History className="w-5 h-5 stroke-[2.5]" />
                HISTORY
              </button>
            </div>
            
            <div className="mt-8 flex items-center gap-4 bg-white p-3 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000] transform rotate-1">
              <div className="w-10 h-10 bg-cyan-300 rounded-full flex items-center justify-center text-black font-bangers text-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                {turnCount}
              </div>
              <div>
                <div className="text-[11px] font-bangers tracking-widest text-black uppercase">PHASE {Math.ceil(turnCount/3)}</div>
                <div className="text-[10px] font-bold text-stone-600 tracking-wider uppercase">CURRENT TURN</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto h-[calc(100vh-4rem)] relative bg-halftone-dots font-comic">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentNodeId}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto p-4 md:p-8 space-y-6"
            >
            <div className={`inline-flex items-center gap-2 ${currentNode.isQuiz ? 'bg-purple-300' : 'bg-green-300'} border-3 border-black text-black px-3 py-1.5 rounded-lg text-xs font-bangers tracking-widest uppercase mb-2 shadow-[3px_3px_0px_0px_#000] transform -rotate-1`}>
              {currentNode.isQuiz ? <HelpCircle className="w-4 h-4 stroke-[2.5]" /> : <Terminal className="w-4 h-4 stroke-[2.5]" />}
              {currentNode.isQuiz ? 'KNOWLEDGE CHECK' : `SCENARIO ${Math.ceil(turnCount/3)}: ${currentNode.domain.split(' ')[0]}`}
            </div>
            
            <div className={`tour-scenario bg-white border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_#000] mb-6 relative transform ${currentNode.isQuiz ? 'rotate-1' : '-rotate-1'}`}>
              <div className={`text-sm uppercase font-bangers tracking-widest ${currentNode.isQuiz ? 'text-purple-600' : 'text-green-600'} mb-2`}>{currentNode.isQuiz ? 'CERTIFICATION QUESTION' : 'PHASE PROGRESS'}</div>
              <p className="text-black font-bold text-base leading-relaxed">{currentNode.description}</p>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bangers text-black tracking-wider leading-none mb-6 drop-shadow-[2px_2px_0px_#fff]">
              {currentNode.title}
            </h2>
            
            <div className="speech-bubble p-4 mb-8 text-black font-bold text-[15px] leading-relaxed transform rotate-1">
              {currentNode.isQuiz ? "Select the correct answer to proceed. Incorrect answers will cost you valuable time and resources." : (domainHints[currentNode.domain] || "Review the scenario and choose the best approach to mitigate risks and maintain compliance.")}
            </div>
            
            <div className="bg-yellow-200 border-3 border-black rounded-xl p-4 text-black text-sm font-bold mb-10 shadow-[4px_4px_0px_0px_#000] transform -rotate-1">
              <span className="text-red-600 font-bangers uppercase tracking-widest mr-2 text-base">CONTEXT:</span> 
              COMPONENT {turnCount}: {currentNode.domain} - {currentNode.title.split(':')[1] || currentNode.title}
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <button className="comic-btn bg-yellow-400 text-black font-bangers text-xl tracking-widest px-6 py-2 rounded-xl">
                DRAFT DOCUMENT
              </button>
              <button className="comic-btn bg-white text-stone-500 hover:text-black font-bangers text-xl tracking-widest px-6 py-2 rounded-xl flex items-center gap-2">
                <Shield className="w-5 h-5 stroke-[2.5]" />
                RISK MITIGATION
              </button>
            </div>
            
            <div className="tour-options bg-white comic-card-lg rounded-2xl overflow-hidden relative">
              <div className="h-3 w-full bg-cyan-400 absolute top-0 left-0 border-b-3 border-black"></div>
              <div className="px-6 py-4 border-b-4 border-black flex items-center justify-between bg-stone-100 mt-3">
                <div className="flex items-center gap-3 text-xs font-bold text-black font-mono">
                  <Terminal className="w-4 h-4 text-teal-600 stroke-[2.5]" />
                  <span>CORPORATE DMS</span>
                  <span>|</span>
                  <span className="text-teal-700 tracking-wide">DOC-NO: ISMS-POL-00{turnCount}</span>
                </div>
                <div className="flex items-center gap-3">
                   <span className="bg-orange-400 text-black px-2.5 py-1 rounded text-xs font-bangers uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_0px_#000]">AWAITING APPROVAL</span>
                   <span className="text-xs font-bold text-stone-600 font-mono">v1.0-Draft</span>
                </div>
              </div>
              
              <div className="p-6 md:p-10 bg-halftone-dots">
                <h3 className="text-center font-bangers text-3xl text-black tracking-wider mb-10 uppercase bg-white inline-block px-4 py-2 border-3 border-black rounded-lg shadow-[4px_4px_0px_0px_#000] transform -rotate-2">
                  {currentNode.title.replace(/Phase \d+: /, '')} ANALYSIS
                </h3>
                
                {critique ? (
                  <div className="bg-white border-4 border-black rounded-xl p-8 text-center relative overflow-hidden shadow-[8px_8px_0px_0px_#000]">
                    <div className="absolute top-0 left-0 w-full h-3 bg-purple-500 border-b-2 border-black"></div>
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-300 rounded-full border-3 border-black mb-6 shadow-[4px_4px_0px_0px_#000] transform rotate-6 mt-4">
                      <Info className="w-10 h-10 text-black stroke-[2.5]" />
                    </div>
                    <h3 className="text-3xl font-bangers text-black mb-4 tracking-wider uppercase">POST-DECISION CRITIQUE</h3>
                    <div className="text-black font-bold text-lg leading-relaxed mb-6 bg-purple-100 p-6 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] text-left relative transform -rotate-1">
                      <div className="absolute -left-4 top-6 w-8 h-8 bg-yellow-400 rounded-full border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_#000]">
                        <div className="w-3 h-3 bg-black rounded-full"></div>
                      </div>
                      <p>{critique.option.feedback}</p>
                    </div>
                    <div className="mb-8">
                      <span className="inline-block bg-white text-black border-2 border-black shadow-[2px_2px_0px_0px_#000] px-4 py-1.5 rounded-full text-sm font-bangers uppercase tracking-widest transform rotate-1">
                        DOMAIN FOCUS: {critique.domain.split(':')[0]}
                      </span>
                    </div>
                    <button
                      onClick={handleCritiqueAcknowledge}
                      className="bg-black text-white px-10 py-4 rounded-xl font-bangers text-xl hover:bg-stone-800 hover:-translate-y-1 transition-all tracking-wider shadow-[6px_6px_0px_0px_#facc15] active:translate-x-1 active:translate-y-1 active:shadow-none"
                    >
                      ACKNOWLEDGE & PROCEED
                    </button>
                  </div>
                ) : currentNode.isEnding ? (
                   <div className="text-center bg-white border-4 border-black rounded-xl p-8 shadow-[8px_8px_0px_0px_#000]">
                     <div className="inline-flex items-center justify-center w-28 h-28 bg-yellow-300 rounded-full mb-8 border-4 border-black shadow-[4px_4px_0px_0px_#000] transform rotate-6">
                        <Crown className="w-14 h-14 text-black stroke-[2.5]" />
                     </div>
                     <p className="text-xl font-bold text-black max-w-lg mx-auto mb-10 leading-relaxed">{currentNode.description}</p>
                     <button onClick={handleRestart} className="px-10 py-4 bg-cyan-400 text-black border-3 border-black rounded-xl font-bangers text-2xl hover:bg-cyan-300 transition-all shadow-[6px_6px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none uppercase">
                       RESTART SIMULATION
                     </button>
                   </div>
                ) : (
                  <div className="space-y-6">
                    {currentNode.options.map((option, idx) => {
                      const missingEvidence = option.requires_evidence && !evidence.includes(option.requires_evidence);
                      return (
                        <div key={idx} className={`relative group ${missingEvidence ? 'opacity-50 grayscale' : ''}`}>
                           <h4 className="text-sm font-bangers text-black mb-2 uppercase tracking-widest flex items-center gap-2">
                             {idx + 1}. OPTION {String.fromCharCode(65+idx)}
                             {missingEvidence && <span className="text-red-600 ml-2 font-bold lowercase tracking-normal flex items-center gap-1 bg-white border-2 border-black px-2 py-0.5 rounded"><Shield className="w-4 h-4 stroke-[2.5]"/> REQUIRES {option.requires_evidence}</span>}
                           </h4>
                           <button
                             onClick={() => !missingEvidence && handleOptionClick(option)}
                             disabled={missingEvidence}
                             className={`w-full text-left p-6 bg-white border-4 border-black rounded-xl transition-all duration-200 shadow-[6px_6px_0px_0px_#000] ${missingEvidence ? 'cursor-not-allowed' : 'hover:bg-yellow-100 hover:-translate-y-1 active:translate-x-1 active:translate-y-1 active:shadow-none'}`}
                           >
                             <p className="text-black text-lg leading-relaxed font-bold">{option.text}</p>
                             
                             <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t-4 border-stone-200">
                                {option.time_cost && <span className="text-xs font-bangers uppercase bg-stone-100 border-2 border-black px-2 py-1 rounded shadow-[2px_2px_0px_0px_#000] text-black tracking-wider">TIME: <span className="text-red-600">-{option.time_cost}D</span></span>}
                                {option.risk_change !== 0 && <span className="text-xs font-bangers uppercase bg-stone-100 border-2 border-black px-2 py-1 rounded shadow-[2px_2px_0px_0px_#000] text-black tracking-wider">RISK: <span className={`${option.risk_change > 0 ? "text-orange-600" : "text-teal-600"}`}>{option.risk_change > 0 ? '+' : ''}{option.risk_change}</span></span>}
                                {option.compliance_change !== 0 && <span className="text-xs font-bangers uppercase bg-stone-100 border-2 border-black px-2 py-1 rounded shadow-[2px_2px_0px_0px_#000] text-black tracking-wider">COMP: <span className={`${option.compliance_change > 0 ? "text-teal-600" : "text-orange-600"}`}>{option.compliance_change > 0 ? '+' : ''}{option.compliance_change}</span></span>}
                                {option.grants_evidence && <span className="text-xs font-bangers uppercase bg-purple-100 border-2 border-black px-2 py-1 rounded shadow-[2px_2px_0px_0px_#000] text-black tracking-wider">GRANTS: <span className="text-purple-700">{option.grants_evidence}</span></span>}
                             </div>
                           </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            
            {/* Charts section at the bottom for completeness */}
            <div className="mt-12 bg-white border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0px_0px_#000] overflow-hidden hidden md:block">
              <h3 className="text-lg font-bangers tracking-widest text-black uppercase mb-4">METRICS TELEMETRY</h3>
              <div className="w-full flex justify-center" style={{ height: '220px' }}>
                  <LineChart width={600} height={200} data={history} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <XAxis dataKey="step" hide />
                    <YAxis yAxisId="left" domain={[0, 100]} stroke="#000" tick={{ fontSize: 12, fill: '#000', fontFamily: 'Bangers' }} width={30} tickLine={false} axisLine={false} />
                    <YAxis yAxisId="right" orientation="right" stroke="#000" tick={{ fontSize: 12, fill: '#000', fontFamily: 'Bangers' }} width={40} tickFormatter={(value) => `$${value/1000}k`} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderColor: '#000', borderWidth: '3px', fontSize: '14px', borderRadius: '8px', boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)', fontFamily: 'system-ui' }}
                      itemStyle={{ color: '#000', fontWeight: 'bold' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '14px', paddingTop: '10px', color: '#000', fontFamily: 'Bangers' }} />
                    <Line yAxisId="left" type="monotone" dataKey="risk" name="Risk Score" stroke="#f97316" strokeWidth={4} dot={{ r: 5, fill: '#fff', strokeWidth: 3, stroke: '#000' }} activeDot={{ r: 8 }} />
                    <Line yAxisId="left" type="monotone" dataKey="compliance" name="Compliance" stroke="#14b8a6" strokeWidth={4} dot={{ r: 5, fill: '#fff', strokeWidth: 3, stroke: '#000' }} activeDot={{ r: 8 }} />
                    <Line yAxisId="right" type="monotone" dataKey="budget" name="Budget" stroke="#a855f7" strokeWidth={4} dot={{ r: 5, fill: '#fff', strokeWidth: 3, stroke: '#000' }} activeDot={{ r: 8 }} />
                  </LineChart>
              </div>
            </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Decision History Side Panel */}
      {isHistoryPanelOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] transition-opacity" 
            onClick={() => setIsHistoryPanelOpen(false)}
          />
          <div className="fixed top-0 right-0 h-full w-full max-w-md bg-halftone-yellow border-l-4 border-black shadow-[-10px_0px_0px_0px_rgba(0,0,0,0.2)] z-[101] flex flex-col animate-in slide-in-from-right duration-300 font-comic">
            <div className="flex items-center justify-between p-6 border-b-4 border-black bg-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-300 flex items-center justify-center border-3 border-black shadow-[3px_3px_0px_0px_#000] transform -rotate-3">
                  <History className="w-6 h-6 text-black stroke-[2.5]" />
                </div>
                <div>
                  <h2 className="text-3xl font-bangers text-black tracking-wider uppercase leading-none">AUDIT TRAIL</h2>
                  <p className="text-xs uppercase font-bold text-stone-600 tracking-widest mt-1">DECISION HISTORY</p>
                </div>
              </div>
              <button 
                onClick={() => setIsHistoryPanelOpen(false)}
                className="w-10 h-10 bg-white border-3 border-black flex items-center justify-center rounded-xl hover:bg-stone-200 transition-colors text-black shadow-[3px_3px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <X className="w-6 h-6 stroke-[3]" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {decisionHistory.length === 0 ? (
                <div className="text-center bg-white text-black font-bold uppercase text-lg p-12 border-4 border-dashed border-black rounded-xl transform rotate-1 shadow-[4px_4px_0px_0px_#000]">
                  NO DECISIONS MADE YET.
                </div>
              ) : (
                <div className="relative">
                  <div className="absolute top-4 bottom-4 left-[19px] w-1 bg-black rounded-full"></div>
                  <div className="space-y-8">
                    {decisionHistory.map((record) => (
                      <div key={record.id} className="relative pl-12">
                        <div className={`absolute left-0 top-2 w-10 h-10 rounded-full border-3 border-black flex items-center justify-center z-10 shadow-[2px_2px_0px_0px_#000] ${record.type === 'event' ? 'bg-red-500 text-white' : 'bg-green-400 text-black'}`}>
                          {record.type === 'event' ? <AlertTriangle className="w-5 h-5 stroke-[2.5]" /> : <CheckCircle className="w-5 h-5 stroke-[2.5]" />}
                        </div>
                        
                        <div className="bg-white border-4 border-black rounded-xl p-5 shadow-[6px_6px_0px_0px_#000] hover:-translate-y-1 transition-transform">
                          <div className="flex items-start justify-between mb-3">
                            <span className="text-xs font-bangers text-black tracking-widest uppercase bg-stone-100 border-2 border-black px-2 py-0.5 rounded">
                              TURN {record.step}
                            </span>
                            {record.type === 'event' && (
                              <span className="text-[10px] font-bangers bg-red-500 text-white px-2 py-0.5 rounded uppercase tracking-wider border-2 border-black">
                                RANDOM EVENT
                              </span>
                            )}
                          </div>
                          
                          <h3 className="font-bold text-black text-base mb-2">{record.title}</h3>
                          <p className="text-stone-700 text-sm mb-4 font-bold bg-stone-50 p-2 rounded border-2 border-stone-200">"{record.action}"</p>
                          
                          <div className="flex flex-wrap gap-2 text-[11px] font-bangers uppercase tracking-wider border-t-2 border-black pt-4">
                            {record.timeImpact !== 0 && (
                              <span className="bg-white border-2 border-black px-2 py-1 rounded flex items-center gap-1 shadow-[2px_2px_0px_0px_#000]">
                                <Clock className="w-3 h-3" />
                                <span className="text-red-600">-{record.timeImpact}D</span>
                              </span>
                            )}
                            {record.budgetImpact !== 0 && (
                              <span className="bg-white border-2 border-black px-2 py-1 rounded flex items-center gap-1 shadow-[2px_2px_0px_0px_#000]">
                                <DollarSign className="w-3 h-3" />
                                <span className={record.budgetImpact < 0 ? "text-red-600" : "text-green-600"}>
                                  {record.budgetImpact < 0 ? '-' : '+'}{formatCurrency(Math.abs(record.budgetImpact))}
                                </span>
                              </span>
                            )}
                            {record.riskImpact !== 0 && (
                              <span className="bg-white border-2 border-black px-2 py-1 rounded flex items-center gap-1 shadow-[2px_2px_0px_0px_#000]">
                                <Activity className="w-3 h-3" />
                                <span className={record.riskImpact > 0 ? "text-orange-600" : "text-green-600"}>
                                  {record.riskImpact > 0 ? '+' : ''}{record.riskImpact} RISK
                                </span>
                              </span>
                            )}
                            {record.complianceImpact !== 0 && (
                              <span className="bg-white border-2 border-black px-2 py-1 rounded flex items-center gap-1 shadow-[2px_2px_0px_0px_#000]">
                                <Shield className="w-3 h-3" />
                                <span className={record.complianceImpact > 0 ? "text-green-600" : "text-orange-600"}>
                                  {record.complianceImpact > 0 ? '+' : ''}{record.complianceImpact} COMP
                                </span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <GlossarySidebar isOpen={isGlossaryOpen} onClose={() => setIsGlossaryOpen(false)} />
      <EvidenceDrawer isOpen={isEvidenceDrawerOpen} onClose={() => setIsEvidenceDrawerOpen(false)} evidenceList={evidence} />
      <AchievementToast achievements={recentlyUnlocked} achievementData={ACHIEVEMENTS} onDismiss={handleDismissAchievement} />
      </div>
    </div>
  );
}
