import { X, ShieldAlert, Shield, ShieldCheck } from 'lucide-react';
import * as motion from 'motion/react-client';
import { audio } from '../utils/audio';

export type DifficultyLevel = 'easy' | 'normal' | 'hard';

interface Props {
  moduleId: string;
  onClose: () => void;
  onSelect: (difficulty: DifficultyLevel) => void;
}

export default function DifficultyModal({ moduleId, onClose, onSelect }: Props) {
  const getModuleName = () => {
    if (moduleId === 'm365') return 'M365 Security';
    if (moduleId === 'iso27001') return 'ISO 27001 Series';
    if (moduleId === 'nis2') return 'NIS2 Gap Analysis';
    return moduleId;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs font-comic">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-yellow-300 max-w-lg w-full rounded-3xl shadow-[10px_10px_0px_0px_#000] border-4 border-black flex flex-col overflow-hidden"
      >
        <div className="flex justify-between items-center p-6 border-b-4 border-black bg-yellow-400">
          <div>
            <h2 className="text-3xl font-black font-bangers text-black uppercase">SELECT DIFFICULTY</h2>
            <div className="text-xs font-black uppercase font-bangers text-black bg-white px-2 py-0.5 rounded border-2 border-black inline-block mt-1 shadow-[2px_2px_0_0_#000]">
              QUEST: {getModuleName()}
            </div>
          </div>
          <button 
            onClick={() => { audio.playClick(); onClose(); }}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-500 border-3 border-black text-white hover:bg-red-600 transition-colors shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>
        
        <div className="p-6 space-y-4 bg-yellow-100">
          <button
            onClick={() => { audio.playClick(); onSelect('easy'); }}
            className="w-full text-left p-4 rounded-2xl border-3 border-black bg-emerald-300 hover:bg-emerald-200 transition-colors shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                <ShieldCheck className="w-7 h-7 text-black" />
              </div>
              <div>
                <h3 className="font-black font-bangers text-xl text-black uppercase">EASY MODE (ROOKIE HERO)</h3>
                <p className="text-xs font-bold text-slate-900 mt-0.5">Provides active battle hints and permissive risk thresholds.</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => { audio.playClick(); onSelect('normal'); }}
            className="w-full text-left p-4 rounded-2xl border-3 border-black bg-cyan-300 hover:bg-cyan-200 transition-colors shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                <Shield className="w-7 h-7 text-black" />
              </div>
              <div>
                <h3 className="font-black font-bangers text-xl text-black uppercase">NORMAL MODE (VETERAN HERO)</h3>
                <p className="text-xs font-bold text-slate-900 mt-0.5">Standard tactical battle with balanced risk and rewards.</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => { audio.playClick(); onSelect('hard'); }}
            className="w-full text-left p-4 rounded-2xl border-3 border-black bg-orange-300 hover:bg-orange-200 transition-colors shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                <ShieldAlert className="w-7 h-7 text-black" />
              </div>
              <div>
                <h3 className="font-black font-bangers text-xl text-black uppercase">HARD MODE (CYBER GOD)</h3>
                <p className="text-xs font-bold text-slate-900 mt-0.5">Strict risk limits! Maximum XP gains for true masterminds!</p>
              </div>
            </div>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
