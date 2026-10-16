import { X, Volume2, VolumeX, Trash2 } from 'lucide-react';
import * as motion from 'motion/react-client';
import { audio } from '../utils/audio';

interface Props {
  onClose: () => void;
  onReset: () => void;
  isAudioEnabled: boolean;
  onToggleAudio: () => void;
}

export default function SettingsModal({ onClose, onReset, isAudioEnabled, onToggleAudio }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs font-comic">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-yellow-300 max-w-md w-full rounded-3xl shadow-[10px_10px_0px_0px_#000] border-4 border-black overflow-hidden"
      >
        <div className="flex justify-between items-center p-6 border-b-4 border-black bg-yellow-400">
          <h2 className="text-3xl font-black font-bangers text-black uppercase">HERO SETTINGS</h2>
          <button 
            onClick={() => { audio.playClick(); onClose(); }}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-500 border-3 border-black text-white hover:bg-red-600 transition-colors shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>
        
        <div className="p-6 space-y-6 bg-yellow-100">
          <div className="flex justify-between items-center bg-white p-4 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
            <div>
              <h3 className="font-black font-bangers text-xl text-black uppercase">SOUND EFFECTS</h3>
              <p className="text-xs font-bold text-slate-800">Enable audio battle sounds</p>
            </div>
            <button
              onClick={() => { onToggleAudio(); audio.playClick(); }}
              className={`p-3 rounded-xl border-2 border-black shadow-[2px_2px_0_0_#000] transition-colors active:translate-x-0.5 active:translate-y-0.5 ${isAudioEnabled ? 'bg-emerald-300 text-black' : 'bg-slate-200 text-slate-500'}`}
            >
              {isAudioEnabled ? <Volume2 className="w-6 h-6 text-black stroke-[3]" /> : <VolumeX className="w-6 h-6 text-black stroke-[3]" />}
            </button>
          </div>

          <div className="flex justify-between items-center bg-red-100 p-4 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
            <div>
              <h3 className="font-black font-bangers text-xl text-red-600 uppercase">DANGER ZONE</h3>
              <p className="text-xs font-bold text-slate-800">Reset all progress and XP points</p>
            </div>
            <button
              onClick={() => {
                if (window.confirm("Are you sure you want to reset all progress? This cannot be undone.")) {
                  audio.playClick();
                  onReset();
                  onClose();
                }
              }}
              className="flex items-center gap-1.5 px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-black font-bangers text-base rounded-xl border-2 border-black shadow-[2px_2px_0_0_#000] transition-colors active:translate-x-0.5 active:translate-y-0.5"
            >
              <Trash2 className="w-4 h-4 stroke-[3]" /> RESET
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
