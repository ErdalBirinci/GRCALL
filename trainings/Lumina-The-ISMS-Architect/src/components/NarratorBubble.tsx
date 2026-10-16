import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles, X, ChevronRight, MessageSquareQuote, ShieldAlert, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NarratorBubbleProps {
  currentPhase: number;
}

const NARRATIVES: Record<number, { title: string; subtitle: string; story: string; tag: string; tagBg: string }> = {
  1: {
    title: "MEANWHILE AT LUMINA HQ...",
    subtitle: "THE CALL TO GOVERNANCE HEROISM",
    story: "Cyber threats loom over the corporate grid! Before you can deploy ISMS shields, you must master the core ISO/IEC 27000 governance vocabulary in Bootcamp. Match every term to its definition to build your foundation!",
    tag: "EPISODE #1: BOOTCAMP",
    tagBg: "bg-yellow-300 text-black"
  },
  2: {
    title: "SUDDENLY IN THE BOARDROOM...",
    subtitle: "THE EXECUTIVE JARGON BATTLE",
    story: "Executive stakeholders demand business justification! Defend your security vision against directors without confusing corporate leadership with impenetrable technical jargon!",
    tag: "EPISODE #2: STAKEHOLDERS",
    tagBg: "bg-cyan-300 text-black"
  },
  3: {
    title: "INCOMING CYBER ASSAULT!",
    subtitle: "ISO 27005 THREAT TREATMENT",
    story: "Rogue threats and vulnerabilities threaten production customer databases and payment portals! Monitor the real-time Threat Map, analyze attack vectors, and execute precise risk treatment strategies!",
    tag: "EPISODE #3: THREAT ATTACK",
    tagBg: "bg-rose-500 text-white"
  },
  4: {
    title: "POLICY EMERGENCY ALARM!",
    subtitle: "INTERNAL INCIDENT PATROL",
    story: "Risky employee habits are causing internal compliance leaks! Audit incoming staff communications, reject security policy violations, and assign correct control categories!",
    tag: "EPISODE #4: POLICY PATROL",
    tagBg: "bg-amber-300 text-black"
  },
  5: {
    title: "THE FINAL TRIAL ARRIVES!",
    subtitle: "LEAD AUDITOR INSPECTION",
    story: "The relentless External ISO Auditor has stepped into Lumina HQ for inspection! Complete the official audit statements using precise ISO 27000 terminology to pass the audit!",
    tag: "EPISODE #5: AUDITOR BOSS",
    tagBg: "bg-emerald-300 text-black"
  },
  6: {
    title: "VICTORY IS YOURS, HERO!",
    subtitle: "CERTIFIED ISMS ARCHITECT",
    story: "You have defeated all compliance threats, aligned corporate leadership, and established a fully certified ISO/IEC 27001 Information Security Management System!",
    tag: "EPISODE #6: CERTIFICATION",
    tagBg: "bg-purple-300 text-black"
  }
};

export function NarratorBubble({ currentPhase }: NarratorBubbleProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);

  // Re-open bubble when phase changes
  useEffect(() => {
    setIsVisible(true);
    setIsMinimized(false);
  }, [currentPhase]);

  const narrative = NARRATIVES[currentPhase] || NARRATIVES[1];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -15, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          className="mb-4 shrink-0 print-hidden"
        >
          {isMinimized ? (
            /* Minimized comic banner ribbon */
            <div className="bg-yellow-300 comic-panel p-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-rose-500 text-yellow-300 rounded-lg border-2 border-black flex items-center justify-center shrink-0 shadow-[1px_1px_0px_0px_#000]">
                  <MessageSquareQuote size={16} />
                </div>
                <span className="font-bangers text-sm text-black tracking-wide uppercase">
                  NARRATOR: <span className="text-rose-600">{narrative.title}</span>
                </span>
              </div>

              <button
                onClick={() => setIsMinimized(false)}
                className="bg-white hover:bg-yellow-100 text-black font-bangers text-xs px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] comic-button flex items-center gap-1"
              >
                <span>READ STORY</span>
                <ChevronRight size={14} />
              </button>
            </div>
          ) : (
            /* Expanded Comic Narrator Box */
            <div className="bg-white comic-panel relative overflow-hidden p-4 md:p-5">
              {/* Top Accent Ribbon */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b-2 border-black">
                <div className="flex items-center gap-2">
                  <span className={`font-bangers text-xs px-2.5 py-0.5 rounded-md border-2 border-black shadow-[2px_2px_0px_0px_#000] uppercase ${narrative.tagBg}`}>
                    {narrative.tag}
                  </span>
                  <span className="font-bangers text-xs text-slate-700 tracking-wider uppercase hidden sm:inline-block">
                    {narrative.subtitle}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMinimized(true)}
                    className="font-bangers text-xs bg-yellow-200 hover:bg-yellow-300 text-black border-2 border-black px-2.5 py-0.5 rounded-lg shadow-[1px_1px_0px_0px_#000] comic-button"
                  >
                    MINIMIZE
                  </button>
                  <button
                    onClick={() => setIsVisible(false)}
                    className="text-black hover:bg-rose-100 border-2 border-black p-0.5 rounded-lg comic-button"
                    title="Dismiss Narrator"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Main Narrator Speech Box */}
              <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                <div className="w-12 h-12 bg-rose-500 border-2 border-black text-yellow-300 rounded-2xl flex items-center justify-center shrink-0 -rotate-3 shadow-[3px_3px_0px_0px_#000]">
                  <MessageSquareQuote size={26} className="fill-yellow-300 text-yellow-300" />
                </div>

                <div className="flex-1">
                  <h3 className="font-bangers text-xl md:text-2xl text-rose-600 tracking-wider uppercase mb-0.5">
                    {narrative.title}
                  </h3>
                  <p className="text-xs md:text-sm font-bold text-black leading-relaxed">
                    "{narrative.story}"
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
