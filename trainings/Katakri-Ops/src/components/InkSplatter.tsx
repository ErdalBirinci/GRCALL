import React from 'react';
import { motion } from 'framer-motion';

export function InkSplatter() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
      {/* Splatter 1 */}
      <motion.div
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: 2, opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute w-8 h-8 bg-[#1a1a1a] rounded-full"
        style={{ top: '20%', left: '10%' }}
      />
      {/* Splatter 2 */}
      <motion.div
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: 3, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        className="absolute w-12 h-12 bg-[#1a1a1a] rounded-full"
        style={{ top: '60%', left: '70%' }}
      />
      {/* Splatter 3 */}
      <motion.div
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: 1.5, opacity: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
        className="absolute w-6 h-6 bg-[#1a1a1a] rounded-full"
        style={{ top: '80%', left: '30%' }}
      />
      {/* Splatter 4 */}
      <motion.div
        initial={{ scale: 0, opacity: 1, rotate: 0 }}
        animate={{ scale: 2.5, opacity: 0, rotate: 45 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute w-10 h-10 bg-[#1a1a1a] rounded-full transform rotate-12"
        style={{ top: '40%', left: '40%', borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' }}
      />
       {/* Splatter 5 */}
      <motion.div
        initial={{ scale: 0, opacity: 1, rotate: 0 }}
        animate={{ scale: 2, opacity: 0, rotate: -45 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
        className="absolute w-14 h-14 bg-[#1a1a1a]"
        style={{ top: '10%', left: '80%', clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }}
      />
    </div>
  );
}
