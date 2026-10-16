import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Radio } from 'lucide-react';

const HEADLINES = [
  "GLOBAL CORP TARGETED BY MASSIVE SPEAR-PHISHING CAMPAIGN...",
  "ZERO-DAY VULNERABILITY DISCOVERED IN POPULAR ROUTER FIRMWARE...",
  "CYBER SECURITY AGENCY WARNS OF NEW RANSOMWARE VARIANT...",
  "DATA BREACH AT MAJOR BANK EXPOSES 2 MILLION RECORDS...",
  "MULTI-FACTOR AUTHENTICATION ADOPTION RISES BY 40%...",
  "NEW REGULATIONS REQUIRE STRICTER DATA RESIDENCY CONTROLS...",
  "HACKTIVIST GROUP CLAIMS RESPONSIBILITY FOR DDOS ATTACK...",
  "AI-POWERED SECURITY TOOLS CATCHING MORE ANOMALIES THAN EVER...",
  "INSIDER THREAT DETECTED: EMPLOYEE ATTEMPTED EXFILTRATION...",
  "EMERGENCY PATCH RELEASED FOR CRITICAL OS VULNERABILITY..."
];

export const CyberNews: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HEADLINES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-black text-green-400 p-2 border-[3px] border-black flex items-center gap-3 overflow-hidden font-mono text-[10px] md:text-xs uppercase relative mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex items-center gap-2 font-black shrink-0 bg-black z-10 pr-2">
        <Radio size={14} className="animate-pulse" />
        CYBER-NEWS FEED:
      </div>
      <div className="flex-1 relative h-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 truncate whitespace-nowrap font-bold"
          >
            {HEADLINES[currentIndex]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
