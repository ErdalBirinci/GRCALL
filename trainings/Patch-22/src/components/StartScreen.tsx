import React, { useState } from 'react';
import { ShieldCheck, Play, HelpCircle, Activity, DollarSign, AlertCircle, Zap, Skull, Award } from 'lucide-react';
import { Difficulty } from '../types';

interface StartScreenProps {
  onStart: (difficulty: Difficulty) => void;
}

const MECHANICS_STEPS = [
  {
    title: "1. MISSION BRIEFING",
    description: "Welcome to Patch-22! As SecOps Lead, you are the last line of defense against cyber chaos. Protect the organization while balancing Security Posture, Productivity, and Budget!",
    icon: <ShieldCheck className="w-12 h-12 text-black" />,
    badge: "CHAPTER I",
    badgeBg: "bg-yellow-300 text-black"
  },
  {
    title: "2. MONITOR STATUS GAUGES",
    description: "Keep your eyes on the top comic bar! If Security Posture or Productivity hits 0%, it's GAME OVER! Every defense action costs hard cash, so manage your budget like a pro.",
    icon: <Activity className="w-12 h-12 text-black" />,
    badge: "STATUS ALERT",
    badgeBg: "bg-sky-300 text-black"
  },
  {
    title: "3. TRIAGE THREAT FILES",
    description: "In the Alert Dossier on the left, active incidents stream in from Defender, Entra ID, and Purview. Click an alert to inspect the cyber dossier and assess threat severity!",
    icon: <AlertCircle className="w-12 h-12 text-black" />,
    badge: "THREAT INTEL",
    badgeBg: "bg-amber-300 text-black"
  },
  {
    title: "4. EXECUTE RESPONSE ACTIONS",
    description: "Choose your countermeasure! Remediation (Green) boosts security but costs money & productivity. Dismissing (Red) saves budget but harms security. Watch out for ticking 0-Day timers — act before time runs out!",
    icon: <DollarSign className="w-12 h-12 text-black" />,
    badge: "KAPOW! COUNTER",
    badgeBg: "bg-emerald-300 text-black"
  },
  {
    title: "5. SURVIVE GLOBAL CRISES",
    description: "Random Global Crises will test your nerve! Stay sharp, survive the chaos, and visit the Sec-Store to acquire game-changing permanent upgrades!",
    icon: <Zap className="w-12 h-12 text-black" />,
    badge: "MAYHEM MODE",
    badgeBg: "bg-red-400 text-white"
  }
];

export default function StartScreen({ onStart }: StartScreenProps) {
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showDifficulty, setShowDifficulty] = useState(false);
  const [howToPlayStep, setHowToPlayStep] = useState(0);

  const handleNextHelp = () => {
    if (howToPlayStep < MECHANICS_STEPS.length - 1) {
      setHowToPlayStep(prev => prev + 1);
    } else {
      setShowHowToPlay(false);
      setHowToPlayStep(0);
    }
  };

  const handlePrevHelp = () => {
    if (howToPlayStep > 0) {
      setHowToPlayStep(prev => prev - 1);
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-[#FFDE59] bg-comic-dots-yellow overflow-y-auto">
      <div className="absolute inset-0 scanlines pointer-events-none opacity-40"></div>
      
      {!showHowToPlay && !showDifficulty && (
        <div className="bg-white border-4 border-black rounded-2xl max-w-lg w-full shadow-comic-xl overflow-hidden flex flex-col items-center p-8 md:p-12 relative z-10 animate-in fade-in zoom-in-95 duration-500 my-auto">
          
          {/* Comic Header Banner */}
          <div className="w-full bg-yellow-300 border-2 border-black px-4 py-1.5 rounded-lg mb-6 flex justify-between items-center shadow-comic-sm">
            <span className="font-comic text-xs uppercase tracking-wider text-black">ISSUE #22 • SPECIAL EDITION</span>
            <span className="font-comic text-xs uppercase bg-black text-white px-2 py-0.5 rounded">APPROVED BY CISO</span>
          </div>

          {/* Icon with Starburst */}
          <div className="relative mb-6">
            <div className="w-28 h-28 bg-red-500 starburst absolute -inset-2 animate-pulse opacity-90"></div>
            <div className="w-24 h-24 bg-black rounded-2xl flex items-center justify-center shadow-comic border-3 border-black relative transform -rotate-3">
              <ShieldCheck className="w-14 h-14 text-yellow-300" />
            </div>
          </div>

          {/* Comic Main Title */}
          <h1 className="text-5xl md:text-6xl font-comic text-black tracking-wider text-center drop-shadow-[2px_2px_0px_#FFDE59]">
            PATCH-22
          </h1>
          
          {/* Subtitle speech banner */}
          <div className="bg-cyan-200 border-2 border-black px-4 py-2 rounded-xl my-4 text-center shadow-comic-sm transform rotate-1">
            <p className="font-comic text-base text-black uppercase tracking-wide">
              ⚡ THE SECOPS DEFENSE SIMULATOR! ⚡
            </p>
          </div>

          <p className="font-comic-body text-slate-700 text-center mb-8 text-sm font-bold max-w-sm">
            Ransomware is knocking. Phishers are baiting. Can you secure the tenant before the timer hits ZERO?
          </p>

          {/* Menu Action Buttons */}
          <div className="w-full space-y-4">
            <button
              onClick={() => setShowDifficulty(true)}
              className="w-full flex items-center justify-center gap-3 bg-red-500 text-white font-comic text-2xl py-4 px-6 rounded-xl border-3 border-black shadow-comic hover:bg-red-600 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer uppercase tracking-wider"
            >
              <Play className="w-6 h-6 fill-current" />
              KAPOW! NEW GAME
            </button>
            
            <button
              onClick={() => setShowHowToPlay(true)}
              className="w-full flex items-center justify-center gap-3 bg-white text-black font-comic text-xl py-3.5 px-6 rounded-xl border-3 border-black shadow-comic hover:bg-yellow-100 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer uppercase tracking-wider"
            >
              <HelpCircle className="w-6 h-6 text-black" />
              HOW TO PLAY
            </button>
          </div>
        </div>
      )}

      {/* Difficulty Selection Modal */}
      {showDifficulty && (
        <div className="bg-white border-4 border-black rounded-2xl max-w-lg w-full shadow-comic-xl overflow-hidden p-8 relative z-10 animate-in fade-in zoom-in-95 duration-200">
          <div className="bg-yellow-300 border-2 border-black p-3 rounded-xl mb-6 shadow-comic-sm text-center">
            <h2 className="text-3xl font-comic text-black uppercase">SELECT DIFFICULTY LEVEL!</h2>
          </div>
          
          <div className="flex flex-col gap-4 w-full">
            <button 
              onClick={() => onStart('easy')}
              className="w-full text-left p-4 rounded-xl border-3 border-black bg-emerald-100 hover:bg-emerald-200 shadow-comic transition-all flex items-center gap-4 active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer"
            >
              <div className="bg-emerald-400 p-3 rounded-lg border-2 border-black shrink-0 shadow-comic-sm">
                <ShieldCheck className="w-7 h-7 text-black" />
              </div>
              <div>
                <div className="font-comic text-2xl text-black">ROOKIE (EASY)</div>
                <div className="font-comic-body text-xs font-bold text-slate-800 mt-0.5">Generous $25,000 budget & relaxed starting metrics.</div>
              </div>
            </button>

            <button 
              onClick={() => onStart('medium')}
              className="w-full text-left p-4 rounded-xl border-3 border-black bg-sky-100 hover:bg-sky-200 shadow-comic transition-all flex items-center gap-4 active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer"
            >
              <div className="bg-sky-400 p-3 rounded-lg border-2 border-black shrink-0 shadow-comic-sm">
                <Activity className="w-7 h-7 text-black" />
              </div>
              <div>
                <div className="font-comic text-2xl text-black">AGENT (MEDIUM)</div>
                <div className="font-comic-body text-xs font-bold text-slate-800 mt-0.5">Standard $15,000 budget & balanced threat pressure.</div>
              </div>
            </button>

            <button 
              onClick={() => onStart('hard')}
              className="w-full text-left p-4 rounded-xl border-3 border-black bg-red-100 hover:bg-red-200 shadow-comic transition-all flex items-center gap-4 active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer"
            >
              <div className="bg-red-500 p-3 rounded-lg border-2 border-black shrink-0 shadow-comic-sm">
                <Skull className="w-7 h-7 text-yellow-300" />
              </div>
              <div>
                <div className="font-comic text-2xl text-black">VETERAN (HARD)</div>
                <div className="font-comic-body text-xs font-bold text-slate-800 mt-0.5">Tight $8,000 budget & critical starting metrics. Zero mercy!</div>
              </div>
            </button>
          </div>

          <button 
            onClick={() => setShowDifficulty(false)}
            className="w-full mt-6 py-3 bg-slate-200 hover:bg-slate-300 border-2 border-black rounded-lg font-comic text-lg uppercase tracking-wider text-black shadow-comic-sm transition-all"
          >
            ← BACK TO TITLE
          </button>
        </div>
      )}

      {/* How To Play Comic Book Walkthrough */}
      {showHowToPlay && (
        <div className="bg-white border-4 border-black rounded-2xl max-w-lg w-full shadow-comic-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 relative z-10">
          <div className="bg-cyan-300 border-b-4 border-black p-4 flex justify-between items-center">
            <span className="font-comic text-xl text-black">FIELD MANUAL & GAME MECHANICS</span>
            <span className={`font-comic text-xs px-2.5 py-1 rounded border-2 border-black shadow-comic-sm ${MECHANICS_STEPS[howToPlayStep].badgeBg}`}>
              {MECHANICS_STEPS[howToPlayStep].badge}
            </span>
          </div>

          <div className="p-8 flex flex-col items-center text-center bg-comic-dots">
            <div className="mb-6 p-5 bg-white rounded-2xl border-3 border-black shadow-comic transform rotate-2">
              {MECHANICS_STEPS[howToPlayStep].icon}
            </div>

            <h2 className="text-3xl font-comic text-black mb-3">
              {MECHANICS_STEPS[howToPlayStep].title}
            </h2>

            <div className="bg-white border-2 border-black rounded-xl p-4 shadow-comic-sm mb-2 text-left">
              <p className="font-comic-body text-slate-800 font-bold text-sm leading-relaxed min-h-[5.5rem]">
                {MECHANICS_STEPS[howToPlayStep].description}
              </p>
            </div>
          </div>

          <div className="bg-yellow-300 border-t-4 border-black p-4 flex justify-between items-center">
            {/* Step Indicators */}
            <div className="flex gap-1.5">
              {MECHANICS_STEPS.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-3 rounded-full border-2 border-black transition-all ${
                    idx === howToPlayStep ? 'w-8 bg-black' : 'w-3 bg-white'
                  }`} 
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button 
                onClick={handlePrevHelp}
                disabled={howToPlayStep === 0}
                className="px-4 py-1.5 font-comic text-base text-black bg-white border-2 border-black rounded-lg shadow-comic-sm disabled:opacity-40 hover:bg-slate-100 transition-colors"
              >
                PREV
              </button>
              <button 
                onClick={handleNextHelp}
                className="px-6 py-1.5 bg-red-500 text-white font-comic text-lg rounded-lg border-2 border-black shadow-comic-sm hover:bg-red-600 transition-colors"
              >
                {howToPlayStep === MECHANICS_STEPS.length - 1 ? "GOT IT! [START]" : "NEXT →"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
