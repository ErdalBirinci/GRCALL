import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';

interface Props {
  onComplete: () => void;
}

const TUTORIAL_STEPS = [
  {
    title: "Welcome to Acme Corp",
    content: "You've just been appointed as the Lead Manager for DORA (Digital Operational Resilience Act) compliance. Your job is to prepare the bank before the regulatory deadline hits.",
    image: "🏛️"
  },
  {
    title: "Balance the Metrics",
    content: "Keep an eye on the top bar. You must balance your Budget, Compliance Score, Board Approval, and Staff Morale. If Board Approval hits 0, you'll be fired immediately.",
    image: "📊"
  },
  {
    title: "Navigate the Scenarios",
    content: "Each month, you will face complex scenarios, from angry board members to active cyber attacks. Read the context carefully before acting.",
    image: "📋"
  },
  {
    title: "Make Hard Choices",
    content: "Every decision has a cost. Look at the projected impact below each choice. Some choices will be locked if you don't have enough budget.",
    image: "⚖️"
  },
  {
    title: "Track Your Career",
    content: "Use the Decision Log to review your past actions, and try to unlock all Career Certificates by exploring different narrative branches. Good luck!",
    image: "🏆"
  }
];

export function TutorialModal({ onComplete }: Props) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < TUTORIAL_STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col">
        <div className="p-4 flex justify-between items-center border-b border-gray-100 bg-gray-50">
          <div className="flex gap-1">
            {TUTORIAL_STEPS.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-2 rounded-full transition-all duration-300 ${idx === currentStep ? 'w-6 bg-teal-500' : 'w-2 bg-gray-200'}`}
              />
            ))}
          </div>
          <button onClick={onComplete} className="text-gray-400 hover:text-gray-700 transition-colors text-[10px] font-bold tracking-widest uppercase flex items-center gap-1">
            SKIP <X className="w-4 h-4" />
          </button>
        </div>
        
        <div className="p-8 flex-1 flex flex-col items-center text-center min-h-[340px] justify-center relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="text-6xl mb-6 bg-teal-50 w-24 h-24 rounded-full flex items-center justify-center shadow-inner border border-teal-100">
                {TUTORIAL_STEPS[currentStep].image}
              </div>
              <h2 className="text-2xl font-heading font-extrabold text-gray-900 mb-4">{TUTORIAL_STEPS[currentStep].title}</h2>
              <p className="text-gray-600 font-medium leading-relaxed">
                {TUTORIAL_STEPS[currentStep].content}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center gap-4">
          <button 
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`px-4 py-2 font-bold rounded-lg transition-colors flex items-center gap-1 ${
              currentStep === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-200 hover:text-gray-800'
            }`}
          >
            <ChevronLeft className="w-5 h-5" /> BACK
          </button>
          
          <button 
            onClick={handleNext}
            className="px-6 py-2 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-lg transition-colors shadow-sm flex items-center gap-1"
          >
            {currentStep === TUTORIAL_STEPS.length - 1 ? 'START SIMULATION' : 'NEXT'} 
            {currentStep !== TUTORIAL_STEPS.length - 1 && <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
