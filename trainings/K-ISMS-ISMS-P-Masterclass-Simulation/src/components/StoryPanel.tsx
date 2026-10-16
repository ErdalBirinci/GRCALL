import React from 'react';
import { motion } from 'motion/react';

interface StoryPanelProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  soundEffect?: string;
}

export const StoryPanel: React.FC<StoryPanelProps> = ({ children, className = '', title, soundEffect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`relative bg-amber-50/90 dark:bg-zinc-900/90 border-3 border-zinc-900 dark:border-zinc-100 rounded-xl p-6 shadow-[6px_6px_0px_#18181b] dark:shadow-[6px_6px_0px_#f4f4f5] ${className}`}
    >
      {soundEffect && (
        <span className="absolute -top-4 -right-3 bg-yellow-400 text-zinc-900 font-black px-3 py-1 text-xs uppercase tracking-widest border-2 border-zinc-900 rotate-6 shadow-[2px_2px_0px_#18181b] animate-bounce">
          {soundEffect}
        </span>
      )}
      {title && (
        <div className="mb-4 pb-2 border-b-2 border-dashed border-zinc-300 dark:border-zinc-700 flex items-center justify-between">
          <h3 className="font-black text-lg tracking-wide uppercase text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <span className="w-3 h-3 bg-indigo-600 rounded-full inline-block border border-zinc-900"></span>
            {title}
          </h3>
        </div>
      )}
      {children}
    </motion.div>
  );
};
