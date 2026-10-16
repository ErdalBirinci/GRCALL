import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, Zap, Target, Mail, History, Sparkles } from 'lucide-react';

interface TutorialStep {
  title: string;
  content: string;
  icon: React.ReactNode;
}

const steps: TutorialStep[] = [
  {
    title: "WELCOME TO THE SIMULATION",
    content: "Your goal as the new GRC Manager is to pass the SOC 2 Type II audit. You must balance security requirements with business realities.",
    icon: <Map className="w-5 h-5 text-black" />
  },
  {
    title: "METRICS DASHBOARD",
    content: "Keep an eye on the top bar! You need high Compliance Readiness, but if Engineering Bandwidth hits 0, your team will mutiny. Don't run out of Budget, and manage the Sales Pressure!",
    icon: <Zap className="w-5 h-5 text-black" />
  },
  {
    title: "SCENARIOS & CHOICES",
    content: "Each panel presents a new challenge. Read the narrative carefully and choose your action. Every decision has trade-offs and impacts your final score.",
    icon: <Target className="w-5 h-5 text-black" />
  },
  {
    title: "EVIDENCE & CONTEXT",
    content: "Pay close attention to the Evidence dossier on the right! Secret emails and logs from stakeholders provide critical context that might change your decision.",
    icon: <Mail className="w-5 h-5 text-black" />
  },
  {
    title: "CHRONICLES & HISTORY",
    content: "You can use the History tab to review past decisions and turns. The audit is fast-paced, so keep track of your choices. Good luck, GRC Hero!",
    icon: <History className="w-5 h-5 text-black" />
  }
];

export default function TutorialTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const hasSeenTutorial = localStorage.getItem('grcp_tutorial_seen');
    if (!hasSeenTutorial) {
      setIsOpen(true);
    }
  }, []);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      closeTutorial();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const closeTutorial = () => {
    setIsOpen(false);
    localStorage.setItem('grcp_tutorial_seen', 'true');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white border-4 border-black shadow-[10px_10px_0_0_#000] max-w-md w-full overflow-hidden font-comic relative"
        >
          {/* Header */}
          <div className="bg-yellow-400 p-4 border-b-4 border-black flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white border-2 border-black shadow-[2px_2px_0_0_#000]">
                {steps[currentStep].icon}
              </div>
              <div>
                <span className="bg-black text-yellow-300 text-[10px] font-heading px-1.5 py-0.5 uppercase tracking-widest block">
                  GUIDE PANEL {currentStep + 1} OF 5
                </span>
                <h2 className="text-lg font-heading text-black tracking-wide uppercase">
                  {steps[currentStep].title}
                </h2>
              </div>
            </div>
            
            {/* Step Indicators */}
            <div className="flex gap-1">
              {steps.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`w-3 h-3 border border-black transform rotate-45 ${idx === currentStep ? 'bg-rose-500 scale-110' : 'bg-white'}`}
                />
              ))}
            </div>
          </div>

          {/* Content Speech Bubble */}
          <div className="p-6 min-h-[130px] flex items-center bg-yellow-50 text-slate-900 text-base font-bold leading-relaxed border-b-4 border-black">
            "{steps[currentStep].content}"
          </div>

          {/* Footer Controls */}
          <div className="p-4 bg-yellow-300 flex justify-between items-center">
            <button
              onClick={closeTutorial}
              className="text-xs font-heading uppercase tracking-widest text-slate-700 hover:text-black px-2 py-1 underline"
            >
              SKIP TOUR
            </button>
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                disabled={currentStep === 0}
                className="px-4 py-1.5 text-xs font-heading text-black bg-white border-2 border-black disabled:opacity-40 hover:bg-slate-100 shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5"
              >
                PREV
              </button>
              <button
                onClick={handleNext}
                className="px-5 py-1.5 text-xs font-heading text-black bg-rose-400 border-2 border-black hover:bg-rose-500 shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5"
              >
                {currentStep === steps.length - 1 ? "LET'S BEGIN!" : "NEXT PANEL →"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
