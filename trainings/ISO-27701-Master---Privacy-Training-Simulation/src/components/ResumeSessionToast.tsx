import React, { useState } from 'react';
import { comicSound } from '../utils/sound';
import { RotateCcw, ArrowRight, X, Bookmark } from 'lucide-react';

interface ResumeSessionToastProps {
  lastModuleId: number;
  lastModuleTitle: string;
  onJumpToLast: (moduleId: number) => void;
  onStartFromBeginning: () => void;
}

export const ResumeSessionToast: React.FC<ResumeSessionToastProps> = ({
  lastModuleId,
  lastModuleTitle,
  onJumpToLast,
  onStartFromBeginning
}) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-md w-[calc(100vw-3rem)] bg-white border-3 border-slate-900 rounded-2xl p-4 shadow-[6px_6px_0_0_#0f172a] animate-in slide-in-from-bottom-5 duration-300">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-yellow-400 border-2 border-slate-900 rounded-xl flex items-center justify-center text-slate-900 font-black shrink-0">
            <Bookmark className="w-4 h-4" />
          </div>
          <div>
            <span className="bg-purple-100 text-purple-900 text-[10px] font-black px-2 py-0.5 rounded border border-purple-300 uppercase tracking-wider">
              WELCOME BACK
            </span>
            <h4 className="text-xs font-black text-slate-900 mt-0.5">
              Resume your learning session?
            </h4>
          </div>
        </div>

        <button
          onClick={() => setIsVisible(false)}
          className="text-slate-400 hover:text-slate-900 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          title="Dismiss Toast"
          aria-label="Dismiss Toast"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs font-semibold text-slate-700 mt-2">
        Your last active module was <strong className="text-slate-900">{lastModuleTitle}</strong>.
      </p>

      <div className="flex items-center gap-2 mt-3 pt-2.5 border-t-2 border-slate-100">
        <button
          onClick={() => {
            comicSound.playClick();
            onJumpToLast(lastModuleId);
            setIsVisible(false);
          }}
          className="bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-slate-900 font-black text-xs px-3.5 py-2 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <span>Jump to Mod #{lastModuleId}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => {
            comicSound.playClick();
            onStartFromBeginning();
            setIsVisible(false);
          }}
          className="bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 font-bold text-xs px-3 py-2 rounded-xl border-2 border-slate-900 transition-all flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3 text-slate-600" />
          <span>Start Beginning</span>
        </button>
      </div>
    </div>
  );
};
