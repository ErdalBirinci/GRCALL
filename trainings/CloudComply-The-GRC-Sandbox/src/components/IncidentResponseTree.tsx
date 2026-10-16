import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle2, AlertTriangle, ArrowRight, XCircle } from 'lucide-react';
import { ThoughtBubble } from './ThoughtBubble';
import { ActionOverlay } from './ActionOverlay';

interface Option {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
  thoughtBubbleText?: string;
}

interface Step {
  id: number;
  question: string;
  options: Option[];
}

const steps: Step[] = [
  {
    id: 1,
    question: "The vendor 'AnalyticsPro' has just reported a major data breach affecting their infrastructure. Under NIS2 incident response directives, what is your FIRST administrative action?",
    options: [
      {
        id: '1a',
        label: "Delete all tenant data to prevent exposure",
        isCorrect: false,
        feedback: "Destructive actions violate data retention policies and destroy forensic evidence. Containment is the priority.",
        thoughtBubbleText: "Burn it all down! No data, no breach, right?"
      },
      {
        id: '1b',
        label: "Isolate the application (Revoke Access)",
        isCorrect: true,
        feedback: "Correct. NIS2 requires rapid containment. Isolating the compromised entity prevents lateral movement.",
        thoughtBubbleText: "Just unplug their router. Virtually."
      },
      {
        id: '1c',
        label: "Immediately email all customers",
        isCorrect: false,
        feedback: "Too early. You must assess the impact and contain the threat before notifying data subjects, to avoid unnecessary panic.",
        thoughtBubbleText: "Let's cause mass panic immediately!"
      }
    ]
  },
  {
    id: 2,
    question: "The application is now isolated. According to NIS2 Article 23, who must you notify regarding this significant incident within 24 hours?",
    options: [
      {
        id: '2a',
        label: "The public media and press",
        isCorrect: false,
        feedback: "Incorrect. Notifying the press before the competent authority or without a full assessment is not required and can cause reputational damage.",
        thoughtBubbleText: "Get me the New York Times on the line!"
      },
      {
        id: '2b',
        label: "The threat actors to negotiate",
        isCorrect: false,
        feedback: "Incorrect. Engaging with threat actors is generally discouraged and not a regulatory requirement.",
        thoughtBubbleText: "Maybe we can offer them some pizza?"
      },
      {
        id: '2c',
        label: "The CSIRT / Competent Authority and DPO",
        isCorrect: true,
        feedback: "Correct. NIS2 mandates an 'early warning' to the CSIRT or competent authority within 24 hours of becoming aware of a significant incident.",
        thoughtBubbleText: "Call the compliance nerds."
      }
    ]
  },
  {
    id: 3,
    question: "The authorities have been notified and the threat is contained. What is the final critical step in the immediate response phase?",
    options: [
      {
        id: '3a',
        label: "Log the incident and initiate post-incident review",
        isCorrect: true,
        feedback: "Correct. Documentation, logging, and continuous improvement are core requirements for maintaining compliance and resilience.",
        thoughtBubbleText: "Paperwork. It's always paperwork."
      },
      {
        id: '3b',
        label: "Re-enable the vendor's API tokens",
        isCorrect: false,
        feedback: "Incorrect. Never re-enable access until a full forensic investigation is complete and the vendor proves they have secured their environment.",
        thoughtBubbleText: "I'm sure they fixed it by now, right?"
      },
      {
        id: '3c',
        label: "Halt all business operations for the week",
        isCorrect: false,
        feedback: "Incorrect. Business continuity is a key goal. You have isolated the threat, so halting unaffected operations is unnecessary.",
        thoughtBubbleText: "Early weekend? Let's shut it all down."
      }
    ]
  }
];

interface Props {
  onComplete: () => void;
}

export function IncidentResponseTree({ onComplete }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [errorFeedback, setErrorFeedback] = useState<string | null>(null);
  const [hoveredOptionId, setHoveredOptionId] = useState<string | null>(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [overlayText, setOverlayText] = useState("");

  const step = steps[currentStep];

  const handleSelect = (option: Option) => {
    if (selectedOption) return; // Prevent multiple clicks
    setSelectedOption(option.id);
    setHoveredOptionId(null);

    if (option.isCorrect) {
      setErrorFeedback(null);
      setOverlayText(["BAM!", "POW!", "RIGHT!"][Math.floor(Math.random() * 3)]);
      setShowOverlay(true);
      setTimeout(() => {
        if (currentStep < steps.length - 1) {
          setCurrentStep(currentStep + 1);
          setSelectedOption(null);
        } else {
          onComplete();
        }
      }, 1500);
    } else {
      setErrorFeedback(option.feedback);
      setTimeout(() => {
        setSelectedOption(null);
        setErrorFeedback(null);
      }, 4000);
    }
  };

  if (!step) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-yellow-50">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-black mb-2 font-display">Administrative Response Complete</h2>
        <p className="text-gray-800 font-bold">You have successfully navigated the NIS2 incident response requirements.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-yellow-50 relative overflow-hidden">
      <ActionOverlay 
        text={overlayText} 
        isVisible={showOverlay} 
        onComplete={() => setShowOverlay(false)} 
        color="cyan"
      />
      <div className="p-6 border-b-4 border-black bg-white flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-lg font-bold text-black">Incident Response Flow</h2>
          <p className="text-sm font-bold text-gray-800">Step {currentStep + 1} of {steps.length}</p>
        </div>
        <div className="flex gap-2">
          {steps.map((s, i) => (
            <div key={s.id} className={`w-3 h-3 rounded-full border-2 border-black ${i < currentStep ? 'bg-emerald-500' : i === currentStep ? 'bg-cyan-400' : 'bg-white'}`} />
          ))}
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <div className="comic-panel p-6 mb-8 relative">
            <h3 className="text-lg font-bold font-display tracking-wide text-black leading-relaxed">
              {step.question}
            </h3>
          </div>

          <div className="space-y-4">
            {step.options.map((option, idx) => {
              const isSelected = selectedOption === option.id;
              const isWrong = isSelected && !option.isCorrect;
              const isRight = isSelected && option.isCorrect;
              const isHovered = hoveredOptionId === option.id && !selectedOption;

              let cardClass = "w-full text-left p-4 rounded-xl border-4 transition-all flex items-start gap-4 relative z-10 ";
              if (isWrong) {
                cardClass += "border-black bg-rose-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]";
              } else if (isRight) {
                cardClass += "border-black bg-emerald-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]";
              } else if (selectedOption) {
                cardClass += "border-black bg-yellow-100 opacity-50 cursor-not-allowed shadow-none translate-y-1 translate-x-1";
              } else {
                cardClass += "border-black bg-white hover:bg-yellow-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 cursor-pointer";
              }

              return (
                <div key={option.id} className="relative group">
                  {isHovered && option.thoughtBubbleText && (
                    <ThoughtBubble text={option.thoughtBubbleText} isVisible={isHovered} position={idx === 0 ? "top" : "left"} className="hidden sm:block" />
                  )}
                  <button
                    onClick={() => handleSelect(option)}
                    onMouseEnter={() => setHoveredOptionId(option.id)}
                    onMouseLeave={() => setHoveredOptionId(null)}
                    disabled={!!selectedOption}
                    className={cardClass}
                  >
                    <div className="mt-0.5 shrink-0 bg-white rounded-full p-0.5 border-2 border-black">
                      {isWrong ? <XCircle className="w-5 h-5 text-rose-600" /> : 
                       isRight ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : 
                       <ArrowRight className="w-5 h-5 text-black" />}
                    </div>
                    <span className={`text-sm font-bold ${isWrong ? 'text-black' : isRight ? 'text-black' : 'text-black'}`}>
                      {option.label}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <AnimatePresence>
            {errorFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="mt-8 comic-panel bg-rose-100 p-4 flex gap-3 items-start"
              >
                <div className="bg-white rounded-full p-1 border-2 border-black">
                  <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-black uppercase tracking-widest mb-1">Compliance Violation</h4>
                  <p className="text-sm font-bold text-black">{errorFeedback}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
