import React from "react";
import { Settings, RefreshCw, X } from "lucide-react";

interface Props {
  onClose: () => void;
  onReplayTutorial: () => void;
}

export default function SettingsModal({ onClose, onReplayTutorial }: Props) {
  return (
    <div className="fixed inset-0 bg-yellow-400/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-sm comic-border comic-shadow overflow-hidden flex flex-col transform rotate-1">
        <div className="bg-cyan-400 p-6 border-b-[3px] border-black flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white comic-border shadow-[2px_2px_0_0_#000]">
              <Settings className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-2xl font-comic font-bold text-black uppercase tracking-widest">Game Settings</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 bg-white comic-border shadow-[2px_2px_0_0_#000] hover:bg-red-400 text-black transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 space-y-4 bg-white" style={{ backgroundImage: 'radial-gradient(circle, #e5e7eb 2px, transparent 2px)', backgroundSize: '16px 16px' }}>
          <button
            onClick={() => {
              onReplayTutorial();
              onClose();
            }}
            className="w-full flex items-center gap-4 bg-white comic-border comic-shadow-sm p-4 transition-transform hover:translate-x-1 hover:-translate-y-1 hover:bg-yellow-100 text-left"
          >
            <div className="p-2 bg-yellow-400 comic-border shrink-0">
              <RefreshCw className="w-6 h-6 text-black" />
            </div>
            <div>
              <div className="font-comic font-bold text-black text-xl tracking-wide uppercase">Replay Tutorial</div>
              <div className="font-comic text-black text-sm">Review the onboarding walk-through without losing progress.</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
