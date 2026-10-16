import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Map, FileText, CheckSquare, BookOpen, X, ChevronRight } from 'lucide-react';

interface TutorialTourProps {
  onComplete: () => void;
}

const tutorialSteps = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-teal-500" />,
    title: "Welcome to L-AI-wful Good",
    description: "Your objective is to navigate complex AI compliance scenarios. You must balance your Compliance Readiness, Budget, and Company Reputation to successfully launch your AI system.",
  },
  {
    icon: <Map className="w-8 h-8 text-blue-500" />,
    title: "Track Your Progress",
    description: "The left sidebar is your dashboard. Keep a close eye on your metrics. If Compliance, Budget, or Reputation drops to zero, the simulation ends in failure!",
  },
  {
    icon: <FileText className="w-8 h-8 text-orange-500" />,
    title: "Realistic Scenarios",
    description: "In the center view, you will face multi-stage scenarios: Document Drafts, Committee Meetings, and Evidence Checks. Read carefully!",
  },
  {
    icon: <CheckSquare className="w-8 h-8 text-purple-500" />,
    title: "Make Crucial Decisions",
    description: "At the end of each stage, you must make a decision. Every choice has consequences. Think like a true compliance officer.",
  },
  {
    icon: <BookOpen className="w-8 h-8 text-amber-500" />,
    title: "Use Your Tools",
    description: "Use the top navigation bar to access the Glossary if you encounter unfamiliar terms. Good luck on your compliance journey!",
  }
];

export const TutorialTour: React.FC<TutorialTourProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const step = tutorialSteps[currentStep];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <motion.div 
        key={currentStep}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-md w-full overflow-hidden relative"
      >
        {/* Progress bar */}
        <div className="w-full bg-slate-100 h-1.5 flex">
          {tutorialSteps.map((_, idx) => (
            <div 
              key={idx} 
              className={`flex-1 h-full transition-colors ${idx <= currentStep ? 'bg-teal-400' : 'bg-transparent'}`}
            />
          ))}
        </div>

        <button 
          onClick={handleSkip}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 pb-10 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
            {step.icon}
          </div>
          
          <h2 className="text-xl font-extrabold text-slate-800 mb-3 tracking-tight">
            {step.title}
          </h2>
          
          <p className="text-slate-500 text-sm leading-relaxed mb-8 h-20">
            {step.description}
          </p>

          <div className="flex gap-3 w-full">
            <button 
              onClick={handleSkip}
              className="flex-1 py-3 px-4 font-bold text-xs uppercase tracking-widest text-slate-500 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200"
            >
              Skip
            </button>
            <button 
              onClick={handleNext}
              className="flex-[2] py-3 px-4 font-bold text-xs uppercase tracking-widest text-white bg-teal-400 hover:bg-teal-500 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              {currentStep < tutorialSteps.length - 1 ? 'Next' : 'Start Playing'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
