import { X } from 'lucide-react';
import * as motion from 'motion/react-client';
import { audio } from '../utils/audio';
import Leaderboard from './Leaderboard';

interface Props {
  onClose: () => void;
  userXP: number;
}

export default function LeaderboardModal({ onClose, userXP }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs font-comic">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-yellow-300 max-w-2xl w-full rounded-3xl shadow-[10px_10px_0px_0px_#000] border-4 border-black flex flex-col max-h-[85vh] overflow-hidden"
      >
        <div className="flex justify-between items-center p-6 border-b-4 border-black bg-yellow-400 shrink-0">
          <h2 className="text-3xl font-black font-bangers text-black uppercase">GLOBAL HERO RANKINGS</h2>
          <button 
            onClick={() => { audio.playClick(); onClose(); }}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-500 border-3 border-black text-white hover:bg-red-600 transition-colors shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>
        
        <div className="overflow-y-auto custom-scrollbar flex-1 relative bg-yellow-100 p-6">
          <Leaderboard userXP={userXP} />
        </div>
      </motion.div>
    </div>
  );
}
