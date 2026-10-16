import React, { MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ShieldAlert, Play, User, ShieldCheck } from 'lucide-react';

interface BriefingModalProps {
  key?: React.Key;
  chapter: string;
  title: string;
  text: string;
  onStart: () => void;
}

export function BriefingModal({ chapter, title, text, onStart }: BriefingModalProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: MouseEvent) => {
    // Normalize coordinates from -1 to 1 based on window width and height
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    mouseX.set(x);
    mouseY.set(y);
  };

  const parallax1X = useTransform(smoothMouseX, [-1, 1], [-20, 20]);
  const parallax1Y = useTransform(smoothMouseY, [-1, 1], [-20, 20]);
  
  const parallax2X = useTransform(smoothMouseX, [-1, 1], [30, -30]);
  const parallax2Y = useTransform(smoothMouseY, [-1, 1], [30, -30]);

  const parallax3X = useTransform(smoothMouseX, [-1, 1], [-15, 15]);
  const parallax3Y = useTransform(smoothMouseY, [-1, 1], [15, -15]);

  const modalX = useTransform(smoothMouseX, [-1, 1], [-5, 5]);
  const modalY = useTransform(smoothMouseY, [-1, 1], [-5, 5]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0, x: '-100vw', transition: { duration: 0.3 } }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a1a1a]/80 backdrop-blur-sm overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background Parallax Comic Elements */}
      <motion.div 
        style={{ x: parallax1X, y: parallax1Y }}
        className="absolute top-10 left-10 md:top-20 md:left-20 opacity-30 pointer-events-none hidden md:block"
      >
        <div className="bg-[#ff4757] w-32 h-32 md:w-48 md:h-48 border-8 border-[#1a1a1a] flex items-center justify-center rotate-[-15deg] shadow-[12px_12px_0px_#1a1a1a]">
          <ShieldCheck className="w-16 h-16 md:w-24 md:h-24 text-[#1a1a1a]" strokeWidth={3} />
        </div>
      </motion.div>
      
      <motion.div 
        style={{ x: parallax2X, y: parallax2Y }}
        className="absolute bottom-10 right-10 md:bottom-20 md:right-32 opacity-30 pointer-events-none hidden md:block"
      >
        <div className="bg-[#00a8ff] w-40 h-40 md:w-56 md:h-56 rounded-full border-8 border-[#1a1a1a] flex items-center justify-center rotate-[10deg] shadow-[-12px_12px_0px_#1a1a1a]">
          <User className="w-20 h-20 md:w-28 md:h-28 text-[#1a1a1a]" strokeWidth={3} />
        </div>
      </motion.div>

      <motion.div 
        style={{ x: parallax3X, y: parallax3Y }}
        className="absolute top-1/2 -right-10 md:right-10 opacity-30 pointer-events-none hidden md:block"
      >
        <div className="bg-[#ffde03] w-24 h-24 md:w-32 md:h-32 border-8 border-[#1a1a1a] flex items-center justify-center rotate-[45deg] shadow-[8px_8px_0px_#1a1a1a]">
          <div className="w-12 h-12 bg-white border-4 border-[#1a1a1a]"></div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ y: 50, scale: 0.9 }} 
        animate={{ y: 0, scale: 1 }}
        style={{ x: modalX, y: modalY }}
        className="bg-[#fdf6e3] border-[8px] border-[#1a1a1a] shadow-[16px_16px_0px_#ffde03] max-w-2xl w-full p-8 relative flex flex-col items-center text-center z-10"
      >
        <div className="absolute -top-8 bg-[#ff4757] border-4 border-[#1a1a1a] p-4 shadow-[4px_4px_0px_#1a1a1a] rotate-[-2deg]">
          <ShieldAlert className="w-10 h-10 text-white" strokeWidth={3} />
        </div>
        
        <div className="mt-8 mb-2 text-[#00a8ff] font-black uppercase tracking-widest text-sm bg-[#1a1a1a] px-3 py-1 text-white skew-x-[-12deg]">
          {chapter}
        </div>
        <h2 className="text-4xl font-black uppercase text-[#1a1a1a] mb-6 leading-tight italic">
          {title}
        </h2>
        
        <div className="bg-white border-4 border-[#1a1a1a] p-6 text-xl font-bold leading-relaxed mb-8 shadow-[inset_4px_4px_0px_rgba(0,0,0,0.05)] w-full text-left relative">
          <div className="absolute -top-3 -left-3 w-6 h-6 bg-[#ffde03] border-4 border-[#1a1a1a] rounded-full"></div>
          <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-[#ffde03] border-4 border-[#1a1a1a] rounded-full"></div>
          "{text}"
        </div>
        
        <button 
          onClick={onStart}
          className="bg-[#7bed9f] hover:bg-[#7bed9f]/80 text-[#1a1a1a] border-4 border-[#1a1a1a] px-8 py-4 font-black uppercase text-2xl shadow-[6px_6px_0px_#1a1a1a] active:translate-y-1 active:shadow-[0px_0px_0px_#1a1a1a] transition-all flex items-center gap-3 cursor-pointer"
        >
          <span>Engage</span>
          <Play className="w-6 h-6" fill="currentColor" strokeWidth={3} />
        </button>
      </motion.div>
    </motion.div>
  );
}
