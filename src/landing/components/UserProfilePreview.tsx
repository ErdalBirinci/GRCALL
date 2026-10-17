import { Star, Download, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { useProgress } from '../../lib/progress';
import { library } from '../../lib/library';

/**
 * The header's progress chip.
 *
 * It used to read "Jane Doe / Lvl 1 Analyst / 450 / 1000 XP" with a bar animated to a
 * hardcoded 45%. There is no account and no XP, so it now shows what is actually known: how
 * many trainings have been opened and marked complete in this browser, and how far that is
 * from a real denominator. "Reset progress" clears the local record — the only honest
 * counterpart to the sign-out button it replaces.
 */
export function UserProfilePreview() {
  const p = useProgress();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center justify-between md:justify-start gap-3 bg-white border-2 border-black pl-3 pr-2 py-1.5 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
    >
      <div className="flex items-center gap-2 pr-3 border-r-2 border-black/10">
        <div className="w-8 h-8 rounded-full bg-[#ffdc58] border-2 border-black flex items-center justify-center">
          <Star className="w-4 h-4 text-black" />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-[11px] font-black uppercase tracking-wider text-black whitespace-nowrap">
            {p.completedCount} / {p.total} complete
          </span>
          <span className="text-[10px] font-bold text-gray-600 uppercase whitespace-nowrap">
            {p.visitedCount} opened · {p.percent}%
          </span>
        </div>
      </div>

      <div className="flex flex-col w-24 gap-1" aria-hidden="true">
        <div className="w-full h-2 bg-gray-200 rounded-full border border-black overflow-hidden relative">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${p.percent}%` }}
            transition={{ duration: 0.6 }}
            className="absolute top-0 left-0 h-full bg-[#2dd4bf] border-r border-black"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        title="Print or save your progress record"
        aria-label="Print or save your progress record"
        className="w-8 h-8 rounded-full border-2 border-black bg-white hover:bg-black hover:text-white flex items-center justify-center transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none"
      >
        <Download className="w-4 h-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => {
          if (window.confirm('Clear the training progress stored in this browser?')) library.reset();
        }}
        title="Clear progress stored in this browser"
        aria-label="Clear progress stored in this browser"
        className="w-8 h-8 rounded-full border-2 border-black bg-white hover:bg-[#ff6b6b] hover:text-white flex items-center justify-center transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none"
      >
        <RotateCcw className="w-4 h-4" aria-hidden="true" />
      </button>
    </motion.div>
  );
}
