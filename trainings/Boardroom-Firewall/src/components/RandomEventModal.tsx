import { useGame } from '../context/GameContext';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, TrendingUp, DollarSign, Users, ShieldAlert } from 'lucide-react';
import { ActionBurstOverlay } from './ActionBurstOverlay';

export function RandomEventModal() {
  const { state, dispatch } = useGame();
  
  if (!state.activeEvent) return null;
  const event = state.activeEvent;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 font-neue">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="bg-white rounded-2xl shadow-[10px_10px_0px_0px_#000] max-w-md w-full border-4 border-black overflow-hidden bg-halftone relative"
        >
          <ActionBurstOverlay
            show={true}
            text={event.impact.riskLevel > 0 ? "THREAT!" : "EVENT!"}
            variant={event.impact.riskLevel > 0 ? "threat" : "pow"}
            position="top-right"
          />
          <div className="p-6 bg-yellow-300 border-b-4 border-black flex items-center space-x-4">
            <div className="p-3 bg-rose-400 text-black border-2 border-black rounded-2xl shadow-[2px_2px_0px_0px_#000]">
              <AlertCircle size={28} className="stroke-[3]" />
            </div>
            <div>
              <span className="text-xs font-black font-bangers uppercase tracking-wider text-black bg-white px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                RANDOM EVENT!
              </span>
              <h2 className="text-2xl font-black font-bangers text-black leading-tight mt-1">{event.title.toUpperCase()}</h2>
            </div>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="bg-white border-3 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_#000] speech-bubble speech-bubble-white">
              <p className="text-black text-base font-extrabold font-neue leading-relaxed">
                "{event.description}"
              </p>
            </div>
            
            <div className="bg-cyan-300 rounded-2xl p-4 border-3 border-black shadow-[3px_3px_0px_0px_#000]">
              <h4 className="text-xs font-black font-bangers uppercase tracking-wider text-black mb-2">METRIC IMPACT</h4>
              <div className="grid grid-cols-2 gap-3">
                {event.impact.securityPosture !== 0 && (
                  <div className="flex items-center text-xs font-bold bg-white p-2 rounded-xl border border-black">
                    <ShieldAlert className="w-4 h-4 mr-1.5 text-black stroke-[2.5]" />
                    <span className={event.impact.securityPosture > 0 ? 'text-emerald-600 font-black font-bangers text-sm' : 'text-rose-600 font-black font-bangers text-sm'}>
                      {event.impact.securityPosture > 0 ? '+' : ''}{event.impact.securityPosture} Posture
                    </span>
                  </div>
                )}
                {event.impact.riskLevel !== 0 && (
                  <div className="flex items-center text-xs font-bold bg-white p-2 rounded-xl border border-black">
                    <TrendingUp className="w-4 h-4 mr-1.5 text-black stroke-[2.5]" />
                    <span className={event.impact.riskLevel < 0 ? 'text-emerald-600 font-black font-bangers text-sm' : 'text-rose-600 font-black font-bangers text-sm'}>
                      {event.impact.riskLevel > 0 ? '+' : ''}{event.impact.riskLevel} Risk
                    </span>
                  </div>
                )}
                {event.impact.budget !== 0 && (
                  <div className="flex items-center text-xs font-bold bg-white p-2 rounded-xl border border-black">
                    <DollarSign className="w-4 h-4 mr-1.5 text-black stroke-[2.5]" />
                    <span className={event.impact.budget > 0 ? 'text-emerald-600 font-black font-bangers text-sm' : 'text-rose-600 font-black font-bangers text-sm'}>
                      {event.impact.budget > 0 ? '+' : ''}${Math.abs(event.impact.budget).toLocaleString()} Budget
                    </span>
                  </div>
                )}
                {event.impact.executiveBuyIn !== 0 && (
                  <div className="flex items-center text-xs font-bold bg-white p-2 rounded-xl border border-black">
                    <Users className="w-4 h-4 mr-1.5 text-black stroke-[2.5]" />
                    <span className={event.impact.executiveBuyIn > 0 ? 'text-emerald-600 font-black font-bangers text-sm' : 'text-rose-600 font-black font-bangers text-sm'}>
                      {event.impact.executiveBuyIn > 0 ? '+' : ''}{event.impact.executiveBuyIn} Exec Buy-In
                    </span>
                  </div>
                )}
              </div>
            </div>
            
            <button
              onClick={() => dispatch({ type: 'DISMISS_EVENT' })}
              className="hero-btn w-full bg-yellow-300 text-black border-3 border-black rounded-2xl py-3.5 px-4 font-black font-bangers text-lg tracking-wider shadow-[4px_4px_0px_0px_#000] cursor-pointer uppercase"
            >
              ACKNOWLEDGE & CONTINUE
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
