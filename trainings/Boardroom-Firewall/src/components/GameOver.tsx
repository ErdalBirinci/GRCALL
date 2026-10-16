import { useGame } from '../context/GameContext';
import { GameOverReason } from '../types';
import { motion } from 'motion/react';
import { RefreshCw, Trophy, Skull } from 'lucide-react';

export function GameOver() {
  const { state, dispatch } = useGame();
  const { metrics, gameOverReason } = state;

  const score = Math.round(
    (metrics.securityPosture + (100 - metrics.riskLevel) + metrics.executiveBuyIn) / 3
  );

  let title = '';
  let description = '';
  let colorClass = '';
  let Icon = Trophy;

  if (gameOverReason === GameOverReason.RiskCritical) {
    title = 'MASSIVE DATA BREACH!';
    description = 'Risk levels reached critical mass! The organization suffered a catastrophic breach and you are being held liable by the board!';
    colorClass = 'bg-rose-400 text-black';
    Icon = Skull;
  } else if (gameOverReason === GameOverReason.Fired) {
    title = 'YOU ARE FIRED!';
    description = 'Executive buy-in completely evaporated! Security was seen as a roadblock rather than a business enabler. Contract terminated!';
    colorClass = 'bg-rose-400 text-black';
    Icon = Skull;
  } else if (gameOverReason === GameOverReason.Bankrupt) {
    title = 'BUDGET DEPLETED!';
    description = 'You ran out of funding! Without budget, the security program collapsed, leaving the organization defenseless!';
    colorClass = 'bg-amber-300 text-black';
    Icon = Skull;
  } else if (gameOverReason === GameOverReason.Win) {
    if (score >= 80) {
      title = 'CISO PROMOTION!';
      description = 'Outstanding superhero work! You demonstrated a master-level understanding of Information Security management, balancing risk and business objectives perfectly!';
      colorClass = 'bg-yellow-300 text-black';
      Icon = Trophy;
    } else if (score >= 60) {
      title = 'COMPETENT MANAGER!';
      description = 'Good effort! You survived the assignment, but there is room for improvement in balancing technical controls with business goals.';
      colorClass = 'bg-cyan-300 text-black';
      Icon = Trophy;
    } else {
      title = 'NEEDS IMPROVEMENT!';
      description = 'You technically survived, but the security posture is weak. Focus more on governance and programmatic risk management next time!';
      colorClass = 'bg-amber-300 text-black';
      Icon = Trophy;
    }
  } else {
    title = 'SIMULATION ENDED!';
    description = 'The simulation run was completed.';
    colorClass = 'bg-cyan-300 text-black';
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center space-y-6 h-full py-12 font-neue"
    >
      <div className="bg-white rounded-2xl shadow-[10px_10px_0px_0px_#000] p-8 text-center max-w-2xl border-4 border-black bg-halftone relative">
        <div className="flex justify-center mb-4">
          <div className={`p-4 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000] ${colorClass}`}>
            <Icon className="w-16 h-16 stroke-[2.5]" />
          </div>
        </div>
        <div className="text-xs font-black font-bangers tracking-wider uppercase mb-1 bg-yellow-300 px-3 py-1 rounded-md border border-black inline-block shadow-[1px_1px_0px_0px_#000] text-black">
          SIMULATION TERMINATED!
        </div>
        <h1 className="text-4xl font-black font-bangers mb-4 text-black tracking-wide mt-2 hero-text-stroke">{title}</h1>
        
        <div className="bg-white border-3 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_#000] mb-6 speech-bubble speech-bubble-white">
          <p className="text-black leading-relaxed text-base font-extrabold font-neue">
            "{description}"
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 bg-yellow-300 border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_#000]">
            <h3 className="text-xs font-black font-bangers text-black uppercase tracking-wider mb-1">FINAL EVALUATION SCORE</h3>
            <div className="text-4xl font-black font-bangers text-black">
              {score}<span className="text-xl text-stone-700">/100</span>
            </div>
          </div>
          <div className="flex-1 bg-cyan-300 border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_#000]">
            <h3 className="text-xs font-black font-bangers text-black uppercase tracking-wider mb-1">HERO XP EARNED</h3>
            <div className="text-4xl font-black font-bangers text-black">
              +{state.earnedXP} XP
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => dispatch({ type: 'RESTART' })}
          className="hero-btn bg-yellow-300 hover:bg-yellow-400 text-black font-black font-bangers px-8 py-3.5 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000] uppercase text-lg tracking-wider flex items-center gap-2 mx-auto cursor-pointer"
        >
          <RefreshCw className="w-6 h-6 stroke-[3]" />
          RESTART SIMULATION
        </motion.button>
      </div>
    </motion.div>
  );
}
