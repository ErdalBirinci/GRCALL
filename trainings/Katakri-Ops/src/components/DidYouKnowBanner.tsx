import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info } from 'lucide-react';
import { katakriTrivia } from '../data';

export function DidYouKnowBanner() {
  const [show, setShow] = useState(false);
  const [trivia, setTrivia] = useState(katakriTrivia[0]);
  const [lastActiveTime, setLastActiveTime] = useState(Date.now());

  useEffect(() => {
    const handleActivity = () => {
      setLastActiveTime(Date.now());
      if (show) setShow(false);
    };

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('click', handleActivity);
    window.addEventListener('scroll', handleActivity);

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('click', handleActivity);
      window.removeEventListener('scroll', handleActivity);
    };
  }, [show]);

  useEffect(() => {
    const idleCheckInterval = setInterval(() => {
      const now = Date.now();
      // Show trivia if idle for 15 seconds and currently not showing
      if (now - lastActiveTime > 15000 && !show) {
        setTrivia(katakriTrivia[Math.floor(Math.random() * katakriTrivia.length)]);
        setShow(true);
      }
    }, 1000);

    return () => clearInterval(idleCheckInterval);
  }, [lastActiveTime, show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-lg pointer-events-none"
        >
          <div className="bg-white border-4 border-[#1a1a1a] shadow-[8px_8px_0px_#1a1a1a] p-4 relative rounded-2xl rounded-bl-none">
            <div className="absolute -bottom-5 left-6 w-8 h-8 bg-white border-l-4 border-b-4 border-[#1a1a1a] transform skew-x-12 -translate-x-2"></div>
            
            <div className="flex items-start gap-3 relative z-10">
              <div className="bg-[#00a8ff] p-2 border-2 border-[#1a1a1a] shrink-0 mt-0.5 rounded-full shadow-[2px_2px_0px_#1a1a1a]">
                <Info className="w-5 h-5 text-white" strokeWidth={3} />
              </div>
              <div>
                <span className="block text-[10px] font-black uppercase text-[#1a1a1a] mb-1 leading-none tracking-widest">
                  Did You Know?
                </span>
                <p className="text-sm font-bold text-[#1a1a1a] leading-tight">
                  {trivia}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
