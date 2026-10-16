import React, { useState, useEffect } from 'react';

const steps = [
  {
    target: null,
    title: 'Welcome, DPO!',
    content: 'Welcome to your new role as DPO of TechNova! Your goal is to navigate the California Consumer Privacy Act (CCPA).',
  },
  {
    target: 'tour-metrics',
    title: 'Dashboard Metrics',
    content: 'Your decisions affect Compliance, Trust, and Budget. Reaching 0 on Compliance or Budget means Game Over.',
  },
  {
    target: 'tour-inbox',
    title: 'Inbox',
    content: 'Data Subject Access Requests (DSARs) and internal memos will appear here.',
  },
  {
    target: 'tour-cheatsheet',
    title: 'CCPA Cheat Sheet',
    content: "Consult this if you don't know the legal requirement.",
  }
];

interface TutorialTourProps {
  onComplete: () => void;
}

export function TutorialTour({ onComplete }: TutorialTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [windowSize, setWindowSize] = useState({ width: 1024, height: 768 });

  useEffect(() => {
    const updateRect = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      const step = steps[currentStep];
      if (step.target) {
        const el = document.getElementById(step.target);
        if (el) {
          setTargetRect(el.getBoundingClientRect());
        }
      } else {
        setTargetRect(null);
      }
    };

    updateRect();
    const timeout = setTimeout(updateRect, 50);
    window.addEventListener('resize', updateRect);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', updateRect);
    };
  }, [currentStep]);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const step = steps[currentStep];

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <svg className="absolute inset-0 w-full h-full pointer-events-auto transition-all duration-500" style={{ fill: 'rgba(0,0,0,0.75)' }}>
        <mask id="cutout-mask">
          <rect width="100%" height="100%" fill="white" />
          {targetRect && (
            <rect 
              x={targetRect.left - 8} 
              y={targetRect.top - 8} 
              width={targetRect.width + 16} 
              height={targetRect.height + 16} 
              fill="black" 
              rx="0" 
              className="transition-all duration-300"
            />
          )}
        </mask>
        <rect width="100%" height="100%" mask="url(#cutout-mask)" />
        {targetRect && (
           <rect 
              x={targetRect.left - 8} 
              y={targetRect.top - 8} 
              width={targetRect.width + 16} 
              height={targetRect.height + 16} 
              fill="none" 
              stroke="#FFDE59" 
              strokeWidth="5" 
              rx="0" 
              className="transition-all duration-300"
            />
        )}
      </svg>

      <div 
        className="absolute pointer-events-auto bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6 w-80 text-black transition-all duration-300"
        style={getTooltipStyle(targetRect, currentStep, windowSize)}
      >
        <h3 className="text-2xl font-comic text-black mb-2 uppercase tracking-wide border-b-2 border-black pb-1">
          {step.title}
        </h3>
        <p className="text-sm text-slate-900 mb-6 leading-relaxed font-sans font-bold">
          {step.content}
        </p>
        <div className="flex justify-between items-center pt-2 border-t-2 border-black">
          <span className="text-xs font-comic font-black bg-[#38BDF8] text-black px-2 py-0.5 border border-black shadow-[1px_1px_0_0_#000] uppercase tracking-wider">
            STEP {currentStep + 1} OF {steps.length}
          </span>
          <button 
            onClick={nextStep}
            className="bg-[#FFDE59] hover:bg-[#ffe600] text-black px-5 py-1.5 border-2 border-black text-lg font-comic uppercase tracking-wide shadow-[3px_3px_0_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            {currentStep === steps.length - 1 ? 'START! ⚡' : 'NEXT ➔'}
          </button>
        </div>
      </div>
    </div>
  );
}

function getTooltipStyle(rect: DOMRect | null, stepIndex: number, windowSize: { width: number, height: number }): React.CSSProperties {
  if (!rect || stepIndex === 0) {
    return {
      top: `${windowSize.height / 2 - 100}px`,
      left: `${windowSize.width / 2 - 160}px`,
    };
  }

  if (stepIndex === 1) {
    return {
      top: `${rect.bottom + 24}px`,
      left: `${Math.min(windowSize.width - 320 - 24, rect.right - 320)}px`,
    };
  }
  
  if (stepIndex === 2) {
    return {
      top: `${rect.top + 64}px`,
      left: `${rect.right + 24}px`,
    };
  }

  if (stepIndex === 3) {
    return {
      top: `${rect.top + 64}px`,
      left: `${rect.left - 320 - 24}px`,
    };
  }

  return {};
}
