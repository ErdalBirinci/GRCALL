import React, { useState } from "react";
import {
  Terminal,
  LayoutDashboard,
  FileSearch,
  Users,
  AlertTriangle,
  ChevronRight,
  X,
} from "lucide-react";
import { initAudio } from "../utils/audio";

interface TutorialOverlayProps {
  onComplete: () => void;
}

const tutorialSteps = [
  {
    icon: <Terminal className="w-12 h-12 text-teal-600" />,
    title: "Welcome to the Audit",
    description:
      "You are the Lead Auditor. Your mission is to evaluate this organization's Information Security Management System (ISMS) against the ISO 27001:2022 standard. Your findings will determine if they achieve certification.",
  },
  {
    icon: <LayoutDashboard className="w-12 h-12 text-blue-400" />,
    title: "The Dashboard",
    description:
      "Your HUD displays critical information: Time Elapsed, Current Phase, and your Audit Findings score. Time is limited, so investigate efficiently. Keep an eye on your Evidence Bag and Auditor Notes.",
  },
  {
    icon: <FileSearch className="w-12 h-12 text-indigo-400" />,
    title: "Document Review",
    description:
      "In Stage 1, you will scrutinize policies, procedures, and records. Look for missing documents, outdated policies, or lack of management approval. A sharp eye is your best tool.",
  },
  {
    icon: <Users className="w-12 h-12 text-purple-400" />,
    title: "Employee Interviews",
    description:
      "During Stage 2, you'll speak with staff. Ask targeted questions, listen carefully, and read between the lines. Sometimes what they don't say is just as important as what they do say.",
  },
  {
    icon: <AlertTriangle className="w-12 h-12 text-amber-400" />,
    title: "Raising Non-Conformities",
    description:
      "When you spot an issue, flag it correctly against specific ISO 27001 clauses. Minor NCs are isolated lapses. Major NCs are systemic failures. Conformities prove they are doing it right. Good luck.",
  },
];

export default function TutorialOverlay({ onComplete }: TutorialOverlayProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    initAudio();
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    initAudio();
    onComplete();
  };

  const step = tutorialSteps[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-yellow-400/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-white comic-border comic-shadow overflow-hidden flex flex-col font-comic transform -rotate-1">
        {/* Header bar */}
        <div className="flex justify-between items-center px-6 py-4 border-b-[3px] border-black bg-cyan-400">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 comic-border"></div>
            <div className="w-4 h-4 bg-yellow-400 comic-border"></div>
            <div className="w-4 h-4 bg-green-500 comic-border"></div>
            <span className="ml-3 text-sm font-comic text-black uppercase tracking-widest font-bold bg-white px-2 border-2 border-black">
              NON_CONFORMITY_OS_INIT
            </span>
          </div>
          <button
            onClick={handleSkip}
            className="text-black bg-white comic-border shadow-[2px_2px_0_0_#000] p-1 hover:bg-red-400 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content area */}
        <div className="p-10 flex flex-col items-center text-center bg-white" style={{ backgroundImage: 'radial-gradient(circle, #e5e7eb 2px, transparent 2px)', backgroundSize: '16px 16px' }}>
          <div className="mb-8 p-6 bg-white comic-border shadow-[4px_4px_0_0_#000]">
            {React.cloneElement(step.icon as React.ReactElement, { className: 'w-16 h-16 text-black' })}
          </div>

          <h2 className="text-4xl font-bold text-black mb-4 tracking-widest uppercase bg-yellow-400 inline-block px-4 py-2 comic-border shadow-[4px_4px_0_0_#000] transform -rotate-2">
            {step.title}
          </h2>

          <p className="text-2xl text-black leading-relaxed max-w-lg mb-10 bg-white p-4 comic-border font-comic">
            {step.description}
          </p>

          {/* Progress dots */}
          <div className="flex gap-4 mb-4">
            {tutorialSteps.map((_, idx) => (
              <div
                key={idx}
                className={`h-4 transition-all duration-300 comic-border ${
                  idx === currentStep
                    ? "w-12 bg-red-500 shadow-[2px_2px_0_0_#000]"
                    : "w-4 bg-white shadow-[2px_2px_0_0_#000]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-8 py-6 bg-yellow-400 flex justify-between items-center border-t-[3px] border-black">
          <button
            onClick={handleSkip}
            className="text-black font-comic text-lg hover:text-white hover:bg-black px-2 py-1 transition-colors font-bold uppercase tracking-widest border-2 border-transparent hover:border-black"
          >
            [ SKIP_TUTORIAL ]
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 comic-button bg-cyan-400 hover:bg-cyan-300 text-black px-6 py-4 font-bold transition-all uppercase tracking-widest text-xl"
          >
            {currentStep === tutorialSteps.length - 1
              ? "BEGIN_AUDIT"
              : "NEXT_MODULE"}
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
