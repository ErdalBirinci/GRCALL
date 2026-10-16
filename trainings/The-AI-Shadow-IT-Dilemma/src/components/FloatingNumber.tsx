import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface FloatingNumberProps {
  value: number;
  label: string;
  key?: React.Key;
}

export function FloatingNumber({ value, label }: FloatingNumberProps) {
  if (value === 0) return null;
  
  const isPositive = value > 0;
  const color = isPositive ? 'text-green-500' : 'text-red-500';
  const prefix = isPositive ? '+' : '';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 0, scale: 0.5, rotate: -15 }}
        animate={{ opacity: [0, 1, 1, 0], y: -50, scale: 1.2, rotate: 10 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className={`absolute -top-10 -right-6 w-16 h-16 flex items-center justify-center font-bangers text-2xl z-20 pointer-events-none`}
      >
        <div className="absolute inset-0 bg-yellow-400 comic-burst-shape border-2 border-black -z-10" />
        <span className={`${color} drop-shadow-[1px_1px_0_rgba(0,0,0,1)] relative z-10`}>{prefix}{value}</span>
      </motion.div>
    </AnimatePresence>
  );
}
