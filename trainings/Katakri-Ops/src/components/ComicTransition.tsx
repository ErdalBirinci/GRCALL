import React from 'react';
import { motion } from 'framer-motion';

export function ComicTransition() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 bg-white p-4 md:p-8 flex flex-col gap-4"
    >
      <motion.div 
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="w-full h-1/2 border-[8px] border-[#1a1a1a] bg-[#f1f2f6] shadow-[12px_12px_0px_#1a1a1a] origin-top relative overflow-hidden flex items-center justify-center"
      >
        <motion.div 
          initial={{ x: '-100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="absolute inset-0 bg-stripes opacity-10" 
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, #1a1a1a 25%, transparent 25%, transparent 75%, #1a1a1a 75%, #1a1a1a), repeating-linear-gradient(45deg, #1a1a1a 25%, transparent 25%, transparent 75%, #1a1a1a 75%, #1a1a1a)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }}
        />
      </motion.div>
      <div className="w-full h-1/2 flex gap-4">
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ scaleX: 0 }}
          transition={{ duration: 0.3, delay: 0.2, ease: 'easeInOut' }}
          className="w-1/3 h-full border-[8px] border-[#1a1a1a] bg-[#ff4757] shadow-[12px_12px_0px_#1a1a1a] origin-left"
        />
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ scaleX: 0 }}
          transition={{ duration: 0.3, delay: 0.4, ease: 'easeInOut' }}
          className="w-2/3 h-full border-[8px] border-[#1a1a1a] bg-[#ffde03] shadow-[12px_12px_0px_#1a1a1a] origin-left flex items-center justify-center relative overflow-hidden"
        >
           <motion.div 
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: -12 }}
            exit={{ scale: 0, rotate: 10 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.6 }}
            className="bg-white border-[6px] border-[#1a1a1a] px-8 py-4 z-10"
          >
            <span className="font-black uppercase text-3xl tracking-tight text-[#1a1a1a]">Meanwhile...</span>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
