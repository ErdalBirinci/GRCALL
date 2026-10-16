import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle } from 'lucide-react';

export const ThreatWarning: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4"
    >
      <div className="relative text-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="text-red-500 flex justify-center mb-6"
        >
          <AlertTriangle size={120} strokeWidth={3} />
        </motion.div>
        <h1 
          className="text-6xl md:text-8xl font-black italic text-transparent uppercase bg-clip-text relative threat-glitch"
          style={{ WebkitTextStroke: '2px #ef4444' }}
          data-text="DANGER"
        >
          DANGER
        </h1>
        <motion.p
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="mt-6 text-red-500 font-mono text-xl tracking-[0.3em] uppercase font-bold"
        >
          Incoming Threat Detected
        </motion.p>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .threat-glitch {
          position: relative;
          color: white;
          text-shadow: 4px 4px 0px #000;
        }
        .threat-glitch::before,
        .threat-glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: transparent;
        }
        .threat-glitch::before {
          left: 4px;
          text-shadow: -2px 0 red;
          animation: glitch-anim-1 2s infinite linear alternate-reverse;
        }
        .threat-glitch::after {
          left: -4px;
          text-shadow: 2px 0 blue;
          animation: glitch-anim-2 3s infinite linear alternate-reverse;
        }
        @keyframes glitch-anim-1 {
          0% { clip-path: inset(20% 0 80% 0); }
          20% { clip-path: inset(60% 0 10% 0); }
          40% { clip-path: inset(40% 0 50% 0); }
          60% { clip-path: inset(80% 0 5% 0); }
          80% { clip-path: inset(10% 0 70% 0); }
          100% { clip-path: inset(30% 0 40% 0); }
        }
        @keyframes glitch-anim-2 {
          0% { clip-path: inset(10% 0 60% 0); }
          20% { clip-path: inset(30% 0 20% 0); }
          40% { clip-path: inset(70% 0 10% 0); }
          60% { clip-path: inset(20% 0 50% 0); }
          80% { clip-path: inset(50% 0 30% 0); }
          100% { clip-path: inset(5% 0 80% 0); }
        }
      `}} />
    </motion.div>
  );
};
