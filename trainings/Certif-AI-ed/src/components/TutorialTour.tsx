import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Check, Sparkles } from 'lucide-react';

interface TutorialTourProps {
  onComplete: () => void;
}

const steps = [
  {
    title: "WELCOME TO CERTIF-AI-ED",
    content: "Your goal is to implement an Artificial Intelligence Management System (AIMS) and prepare your organization for certification. Make strategic decisions to ensure compliance and defeat risks!",
  },
  {
    title: "MODULES & TASKS",
    content: "On the left sidebar, explore various ISO 42001 clauses. Complete tasks in these modules to earn XP and level up. High-level modules unlock as your agent prestige grows!",
  },
  {
    title: "RESOURCE MANAGEMENT",
    content: "Keep an eye on the top HUD bar! Implementing controls costs Budget and impacts Team Morale. Don't run out of budget or let team morale collapse!",
  },
  {
    title: "EVENTS & AUDITS",
    content: "Random incidents will trigger as days pass. Once you reach Level 5, you will face the ultimate test: The External Audit. Good luck, AIMS Hero!",
  }
];

export const TutorialTour: React.FC<TutorialTourProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0f172a]/80 backdrop-blur-md p-4">
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="bg-[#fffdf0] rounded-2xl shadow-[8px_8px_0px_#0f172a] border-[4px] border-[#0f172a] overflow-hidden max-w-md w-full relative"
      >
        {/* Comic Progress Bar Header */}
        <div className="h-3 w-full bg-slate-200 border-b-[2px] border-[#0f172a]">
          <div 
            className="h-full bg-[#06b6d4] transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>

        <div className="p-8 text-center relative">
          <div className="inline-flex items-center gap-1.5 bg-[#facc15] border-[2px] border-[#0f172a] px-3 py-1 rounded-full text-xs font-bold font-heading text-[#0f172a] shadow-[2px_2px_0px_#0f172a] mb-3 uppercase">
            <Sparkles className="w-4 h-4 fill-[#0f172a]" />
            STEP {currentStep + 1} OF {steps.length}
          </div>

          <h2 className="text-2xl font-bold text-[#0f172a] mb-4 font-heading tracking-wide uppercase">{steps[currentStep].title}</h2>
          
          <div className="bg-white border-[3px] border-[#0f172a] shadow-[4px_4px_0px_#0f172a] rounded-xl p-4 text-left">
            <p className="text-[#0f172a] text-sm md:text-base leading-relaxed font-semibold">
              "{steps[currentStep].content}"
            </p>
          </div>
        </div>

        <div className="bg-[#facc15] p-4 border-t-[3px] border-[#0f172a] flex items-center justify-between">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className="p-2 text-[#0f172a] hover:bg-white border-[2px] border-transparent hover:border-[#0f172a] rounded-lg disabled:opacity-0 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6 stroke-[3]" />
          </button>
          
          <div className="flex gap-2">
            {steps.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-3 h-3 rounded-full border border-[#0f172a] transition-all ${idx === currentStep ? 'bg-[#06b6d4] scale-125' : 'bg-white'}`}
              />
            ))}
          </div>

          <button
            onClick={nextStep}
            className="comic-btn-primary text-xs py-2 px-4 flex items-center gap-1"
          >
            {currentStep === steps.length - 1 ? (
              <>BEGIN <Check className="w-4 h-4 stroke-[3]" /></>
            ) : (
              <>NEXT <ChevronRight className="w-4 h-4 stroke-[3]" /></>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

