import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Shield, Activity, Lock, ChevronRight } from 'lucide-react';

interface Props {
  onComplete: () => void;
}

export default function WelcomeTour({ onComplete }: Props) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      icon: <Shield className="w-8 h-8 text-black" />,
      title: "Welcome Hero!",
      description: "As the Senior GRC Specialist in Lord of the Pings, your mission is to defend your company's security posture against evil hackers!",
      position: "center",
    },
    {
      icon: <Activity className="w-8 h-8 text-black" />,
      title: "Battle Risk Gauge",
      description: "Keep your eye on the Risk Score in the top right! Wrong choices trigger catastrophic threat surges. Keep risk LOW at all costs!",
      position: "top-right",
    },
    {
      icon: <Target className="w-8 h-8 text-black" />,
      title: "Active Threat Quests",
      description: "The 'M365 Midnight Leak' data exfiltration attack is waiting for your decision! Select the case from the mission menu.",
      position: "bottom",
    },
    {
      icon: <Lock className="w-8 h-8 text-black" />,
      title: "Hero Guidance Ready!",
      description: "Analyze telemetry logs! Earn extra XP with Zero Trust strategy. Time to save the grid!",
      position: "center",
      isLast: true,
    }
  ];

  const current = steps[step];

  const handleNext = () => {
    if (current.isLast) {
      onComplete();
    } else {
      setStep(s => s + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-auto font-comic">
      {/* Dimmed Background Overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-xs"
        onClick={handleNext}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.05, y: -10 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={`absolute w-full max-w-sm bg-yellow-300 border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-3xl p-6 ${
            current.position === 'center' ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' :
            current.position === 'top-right' ? 'top-24 right-12' :
            current.position === 'bottom' ? 'bottom-12 left-1/2 -translate-x-1/2' : ''
          }`}
        >
          {/* Progress Indicators */}
          <div className="flex gap-2 mb-6">
            {steps.map((_, i) => (
              <div 
                key={i} 
                className={`h-2 flex-1 rounded-full border-2 border-black transition-colors duration-300 ${i === step ? 'bg-black' : i < step ? 'bg-cyan-400' : 'bg-white'}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-cyan-300 border-3 border-black shadow-[3px_3px_0px_0px_#000]">
              {current.icon}
            </div>
            <h3 className="text-2xl font-black text-black font-bangers uppercase tracking-wide leading-none">{current.title}</h3>
          </div>
          
          <p className="text-slate-900 font-bold text-sm leading-relaxed mb-6 min-h-[70px]">
            {current.description}
          </p>

          <button 
            onClick={handleNext}
            className="w-full py-3 bg-emerald-400 hover:bg-emerald-300 text-black font-black font-bangers text-lg rounded-2xl border-3 border-black flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 uppercase tracking-wider"
          >
            {current.isLast ? "START BATTLE!" : "NEXT PANEL"} 
            {!current.isLast && <ChevronRight className="w-5 h-5 stroke-[3]" />}
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
