import { useGame } from '../context/GameContext';
import { motion } from 'motion/react';
import { Shield, AlertTriangle, DollarSign, Briefcase, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { ActionBurstOverlay } from './ActionBurstOverlay';

export function FeedbackView() {
  const { state, dispatch } = useGame();
  const { feedback, runScenarios } = state;

  if (!feedback) return null;

  const isCorrect = feedback.choice.rationale.startsWith('Correct') || feedback.choice.rationale.startsWith('Also a good approach');

  const impacts = [
    { label: 'Security', value: feedback.choice.impact.securityPosture, icon: Shield },
    { label: 'Risk', value: feedback.choice.impact.riskLevel, icon: AlertTriangle, inverse: true },
    { label: 'Budget', value: feedback.choice.impact.budget, icon: DollarSign },
    { label: 'Buy-In', value: feedback.choice.impact.executiveBuyIn, icon: Briefcase },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex flex-col space-y-6 font-neue relative"
    >
      <ActionBurstOverlay
        show={true}
        text={isCorrect ? "HERO!" : "CRASH!"}
        variant={isCorrect ? "pow" : "crash"}
        position="top-right"
      />
      <div className={`rounded-2xl p-6 sm:p-8 relative overflow-hidden border-4 border-black shadow-[8px_8px_0px_0px_#000] bg-white bg-halftone ${
        isCorrect ? 'bg-emerald-50' : 'bg-rose-50'
      }`}>
        <div className={`absolute top-0 right-0 px-4 py-1.5 rounded-bl-xl text-xs font-black font-bangers tracking-wider border-b-2 border-l-2 border-black z-10 ${
          isCorrect ? 'bg-emerald-400 text-black' : 'bg-rose-500 text-black'
        }`}>
          {isCorrect ? 'SUPERHERO DECISION!' : 'SUBOPTIMAL DECISION!'}
        </div>
        
        <h2 className="text-3xl font-black font-bangers mb-6 tracking-wide flex flex-wrap items-center justify-between gap-2 text-black">
          <span>{isCorrect ? 'ANALYSIS: POLICY ALIGNED!' : 'ANALYSIS: RISK INCREASED!'}</span>
          {feedback.xpGained > 0 && (
            <motion.span 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-base font-black font-bangers bg-yellow-300 text-black px-4 py-1 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]"
            >
              +{feedback.xpGained} XP GAINED!
            </motion.span>
          )}
        </h2>
        
        <div className="mb-6 bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_#000]">
          <span className="text-xs font-black font-bangers tracking-wider uppercase mb-1 block text-black">ACTION TAKEN:</span>
          <p className="text-base font-extrabold text-black">
            "{feedback.choice.text}"
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {impacts.map((imp, idx) => {
            const Icon = imp.icon;
            const isPositiveValue = imp.value > 0;
            const isNegativeValue = imp.value < 0;
            const isGood = imp.inverse ? isNegativeValue : isPositiveValue;
            const isBad = imp.inverse ? isPositiveValue : isNegativeValue;
            
            let bgClass = 'bg-stone-100';
            if (isGood) {
              bgClass = 'bg-cyan-300';
            } else if (isBad) {
              bgClass = 'bg-rose-400';
            }

            return (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.1, type: "spring" }}
                key={idx} 
                className={`p-3 rounded-xl border-3 border-black flex flex-col items-center justify-center text-center shadow-[3px_3px_0px_0px_#000] ${bgClass}`}
              >
                <div className="mb-1 flex items-center justify-center text-black">
                  <Icon className="w-6 h-6 mb-1 stroke-[2.5]" />
                </div>
                <div className="text-xs font-black font-bangers text-black uppercase tracking-wider mb-0.5">{imp.label}</div>
                <div className="text-base font-black font-bangers flex items-center gap-1 text-black">
                  {imp.value > 0 ? '+' : ''}{imp.label === 'Budget' ? `$${imp.value.toLocaleString()}` : imp.value}
                  {imp.value > 0 ? <TrendingUp className="w-4 h-4 stroke-[2.5]" /> : imp.value < 0 ? <TrendingDown className="w-4 h-4 stroke-[2.5]" /> : null}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mb-2">
          <span className="text-xs font-black font-bangers tracking-wider uppercase mb-1 block text-black">CISM RATIONALE:</span>
          <div className="bg-yellow-100 border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_#000] speech-bubble speech-bubble-white relative">
            <p className="text-sm md:text-base leading-relaxed text-black font-bold">
              {feedback.choice.rationale}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => dispatch({ type: 'NEXT_SCENARIO' })}
          className="hero-btn bg-yellow-300 hover:bg-yellow-400 text-black font-black font-bangers px-8 py-3.5 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] uppercase text-lg tracking-wider flex items-center gap-2 cursor-pointer"
        >
          {state.currentScenarioIndex >= runScenarios.length - 1 ? 'FINISH SIMULATION' : 'ACKNOWLEDGE & CONTINUE'}
          <ChevronRight className="w-6 h-6 stroke-[3]" />
        </motion.button>
      </div>
    </motion.div>
  );
}

