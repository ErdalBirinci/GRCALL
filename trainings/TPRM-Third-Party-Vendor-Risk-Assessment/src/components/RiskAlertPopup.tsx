import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Zap, AlertTriangle, X } from 'lucide-react';
import { playComicSound } from '../utils/audio';

export interface RiskAlertData {
  type: 'security' | 'velocity' | 'both';
  score: number;
  delta: number;
  threshold: number;
  moduleName: string;
  message: string;
}

interface RiskAlertPopupProps {
  alertData: RiskAlertData | null;
  audioEnabled: boolean;
  onClose: () => void;
}

export const RiskAlertPopup: React.FC<RiskAlertPopupProps> = ({
  alertData,
  audioEnabled,
  onClose,
}) => {
  useEffect(() => {
    if (alertData) {
      playComicSound('alarm', audioEnabled);
    }
  }, [alertData, audioEnabled]);

  if (!alertData) return null;

  const isSecurity = alertData.type === 'security' || alertData.type === 'both';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
        
        {/* Animated Main Modal Container */}
        <motion.div
          initial={{ scale: 0.2, opacity: 0, rotate: -12 }}
          animate={{ scale: [0.2, 1.1, 1], opacity: 1, rotate: [ -12, 4, 0 ] }}
          exit={{ scale: 0.5, opacity: 0, rotate: 12 }}
          transition={{ duration: 0.35, ease: 'backOut' }}
          className="relative max-w-lg w-full bg-amber-400 border-4 border-black rounded-3xl p-6 shadow-[12px_12px_0_0_rgba(0,0,0,1)] text-black overflow-hidden"
        >
          {/* Halftone / Comic Background Accent Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#000_2px,transparent_2px)] [background-size:12px_12px]" />

          {/* Top Starburst Graphic Header */}
          <div className="relative flex justify-center -mt-10 mb-2">
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [-3, 3, -3] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="bg-rose-600 text-white font-black text-3xl sm:text-4xl tracking-widest px-8 py-3 rounded-2xl border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] transform -rotate-3 border-dashed"
              style={{
                clipPath: 'polygon(0% 15%, 15% 0%, 85% 5%, 100% 25%, 90% 85%, 75% 100%, 10% 90%, 0% 70%)',
              }}
            >
              <div className="flex items-center gap-2 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
                <span>💥</span>
                <span>POW!</span>
                <span>💥</span>
              </div>
            </motion.div>
          </div>

          {/* Close Button */}
          <button
            onClick={() => {
              playComicSound('pop', audioEnabled);
              onClose();
            }}
            className="absolute top-4 right-4 p-2 bg-white hover:bg-rose-100 text-black rounded-full border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-transform hover:scale-110"
            title="Close Alert"
          >
            <X size={20} />
          </button>

          {/* Modal Header & Subtitle */}
          <div className="text-center space-y-1 mb-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-rose-400 rounded-full font-mono font-black text-xs uppercase border border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <AlertTriangle size={14} className="animate-pulse text-rose-500" />
              <span>CRITICAL THRESHOLD BREACH DETECTED</span>
            </div>

            <h2 className="font-black text-2xl sm:text-3xl uppercase tracking-tight text-black drop-shadow-[1px_1px_0_rgba(255,255,255,1)]">
              {isSecurity ? 'Security Defense Compromised!' : 'Procurement Stalled!'}
            </h2>

            <p className="font-mono text-xs font-bold text-zinc-800">
              Triggered during <span className="underline decoration-2 decoration-rose-600">{alertData.moduleName}</span>
            </p>
          </div>

          {/* Metric Plunge Banner */}
          <div className="bg-white p-4 rounded-2xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] space-y-3 mb-5">
            <div className="flex items-center justify-between gap-3 bg-rose-50 p-2.5 rounded-xl border-2 border-black">
              <div className="flex items-center gap-2">
                {isSecurity ? (
                  <div className="p-2 bg-rose-500 text-white rounded-lg border border-black">
                    <ShieldAlert size={20} />
                  </div>
                ) : (
                  <div className="p-2 bg-blue-600 text-white rounded-lg border border-black">
                    <Zap size={20} />
                  </div>
                )}
                <div>
                  <div className="font-black text-xs uppercase text-black">
                    {isSecurity ? 'Security Score Drop' : 'Velocity Index Drop'}
                  </div>
                  <div className="font-mono text-xs font-bold text-zinc-600">
                    Current Level: <strong className="text-rose-600">{alertData.score}%</strong> (Threshold: {alertData.threshold}%)
                  </div>
                </div>
              </div>

              <div className="font-mono font-black text-lg text-rose-600 bg-rose-200 px-2.5 py-1 rounded-lg border border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                {alertData.delta < 0 ? `${alertData.delta}%` : `-${alertData.delta}%`}
              </div>
            </div>

            {/* Narrative Explanation */}
            <p className="text-xs font-bold text-black leading-relaxed">
              "{alertData.message}"
            </p>
          </div>

          {/* Action Acknowledge Button */}
          <button
            onClick={() => {
              playComicSound('pop', audioEnabled);
              onClose();
            }}
            className="w-full py-3.5 px-6 bg-black hover:bg-zinc-800 text-yellow-300 rounded-xl font-black text-sm uppercase tracking-wider border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>ACKNOWLEDGE & REMEDIATE RISK ⚡</span>
          </button>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
