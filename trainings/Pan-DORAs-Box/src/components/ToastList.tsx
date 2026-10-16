import React from 'react';
import { AnimatePresence, motion } from 'motion/react';

export type Toast = {
  id: number;
  message: string;
  colorClass: string;
};

export function ToastList({ toasts }: { toasts: Toast[] }) {
  return (
    <div className="fixed bottom-12 right-6 z-50 flex flex-col gap-2 pointer-events-none items-end">
      <AnimatePresence mode="popLayout">
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
            className={`px-4 py-2 border shadow-lg font-sans font-bold text-sm tracking-wide rounded-md ${toast.colorClass}`}
          >
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
