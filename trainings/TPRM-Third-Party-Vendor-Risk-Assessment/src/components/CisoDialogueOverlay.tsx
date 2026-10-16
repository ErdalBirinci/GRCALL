import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ModuleId, GameState } from '../types';
import { CISO_INFO, CISO_DIALOGUES, CisoDialogue } from '../data/cisoDialogue';
import { useCisoAnimation } from '../hooks/useCisoAnimation';
import { MessageSquare, ShieldAlert, Sparkles, X, Lightbulb, Award, Zap, HelpCircle, ChevronRight, Volume2 } from 'lucide-react';
import { playComicSound } from '../utils/audio';

interface CisoDialogueOverlayProps {
  currentModule: ModuleId;
  gameState: GameState;
  audioEnabled: boolean;
  isOpen: boolean;
  onClose: () => void;
  mode?: 'briefing' | 'debrief' | 'hint';
}

export const CisoDialogueOverlay: React.FC<CisoDialogueOverlayProps> = ({
  currentModule,
  gameState,
  audioEnabled,
  isOpen,
  onClose,
  mode = 'briefing',
}) => {
  const [activeTab, setActiveTab] = useState<'briefing' | 'hint' | 'debrief'>(mode);

  useEffect(() => {
    setActiveTab(mode);
  }, [mode, currentModule]);

  useEffect(() => {
    if (isOpen) {
      playComicSound('pop', audioEnabled);
    }
  }, [isOpen, currentModule, audioEnabled]);

  if (!isOpen) return null;

  const moduleData = CISO_DIALOGUES[currentModule] || CISO_DIALOGUES.module1;
  const { securityScore, velocityScore } = gameState;

  // Determine Debrief Dialogue based on scores
  let debriefDialogue: CisoDialogue = moduleData.debriefBalanced;
  if (securityScore >= 80 && securityScore > velocityScore + 15) {
    debriefDialogue = moduleData.debriefHighSecurity;
  } else if (velocityScore >= 80 && velocityScore > securityScore + 15) {
    debriefDialogue = moduleData.debriefHighVelocity;
  }

  const currentContent: CisoDialogue =
    activeTab === 'hint'
      ? moduleData.hintAdvice
      : activeTab === 'debrief'
      ? debriefDialogue
      : moduleData.startBriefing;

  const cisoAnim = useCisoAnimation(currentContent.mood);

  useEffect(() => {
    if (isOpen) {
      playComicSound(cisoAnim.soundEffect, audioEnabled);
    }
  }, [isOpen, activeTab, currentContent.mood, audioEnabled, cisoAnim.soundEffect]);

  const getMoodBadge = (mood: CisoDialogue['mood']) => {
    switch (mood) {
      case 'snarky':
        return { bg: 'bg-amber-500 text-black', label: '😼 SNARKY CISO' };
      case 'impressed':
        return { bg: 'bg-emerald-600 text-white', label: '⭐ IMPRESSED CISO' };
      case 'alarmed':
        return { bg: 'bg-rose-600 text-white', label: '🚨 ALARMED CISO' };
      case 'tactical':
        return { bg: 'bg-purple-600 text-white', label: '🎯 TACTICAL CISO' };
      default:
        return { bg: 'bg-black text-white', label: '🛡️ CISO DIRECTIVE' };
    }
  };

  const moodBadge = getMoodBadge(currentContent.mood);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto">
        
        {/* Animated Main Container */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 30, rotate: -2 }}
          animate={{ scale: 1, opacity: 1, y: 0, rotate: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 30 }}
          transition={{ duration: 0.3, ease: 'backOut' }}
          className="relative max-w-2xl w-full bg-amber-400 border-4 border-black rounded-3xl p-5 sm:p-7 shadow-[12px_12px_0_0_rgba(0,0,0,1)] text-black my-auto overflow-hidden"
        >
          {/* Comic Halftone Background Accent Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#000_2px,transparent_2px)] [background-size:12px_12px]" />

          {/* Close Button */}
          <button
            onClick={() => {
              playComicSound('pop', audioEnabled);
              onClose();
            }}
            className="absolute top-4 right-4 p-2 bg-white hover:bg-rose-100 text-black rounded-full border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-transform hover:scale-110 cursor-pointer"
            title="Close Intercom"
          >
            <X size={20} />
          </button>

          {/* Top Bar / CISO Identity */}
          <div className="flex items-center gap-3 border-b-3 border-black pb-4 mb-4 pr-10">
            {/* CISO Avatar Badge */}
            <div className="relative shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-black text-yellow-300 rounded-2xl border-3 border-black shadow-[4px_4px_0_0_rgba(255,255,255,1)] flex items-center justify-center text-3xl sm:text-4xl transform -rotate-3 overflow-hidden">
                <span className="animate-bounce-slow">{CISO_INFO.avatarEmoji}</span>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-rose-600 text-white p-1 rounded-full border-2 border-black shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
                <Sparkles size={12} />
              </div>
            </div>

            {/* CISO Title & Department */}
            <div>
              <div className="flex items-center gap-1.5">
                <span className={`px-2 py-0.5 font-mono font-black text-[10px] uppercase rounded border border-black shadow-[1px_1px_0_0_rgba(0,0,0,1)] ${moodBadge.bg}`}>
                  {moodBadge.label}
                </span>
                <span className="px-2 py-0.5 bg-white text-black font-mono font-black text-[10px] uppercase rounded border border-black">
                  INTERCOM ONLINE
                </span>
              </div>

              <h2 className="font-black text-lg sm:text-2xl uppercase tracking-tight text-black mt-1">
                {CISO_INFO.name}
              </h2>
              <p className="font-mono text-[11px] font-bold text-zinc-800">
                {CISO_INFO.title}
              </p>
            </div>
          </div>

          {/* Tab Selection Bar */}
          <div className="flex items-center gap-1.5 mb-4 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => {
                playComicSound('click', audioEnabled);
                setActiveTab('briefing');
              }}
              className={`px-3.5 py-1.5 rounded-xl border-2 border-black font-black text-xs uppercase flex items-center gap-1.5 transition-all shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer ${
                activeTab === 'briefing'
                  ? 'bg-black text-yellow-300 translate-y-0.5'
                  : 'bg-white text-black hover:bg-yellow-200'
              }`}
            >
              <MessageSquare size={14} />
              <span>Module Briefing</span>
            </button>

            <button
              onClick={() => {
                playComicSound('click', audioEnabled);
                setActiveTab('hint');
              }}
              className={`px-3.5 py-1.5 rounded-xl border-2 border-black font-black text-xs uppercase flex items-center gap-1.5 transition-all shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer ${
                activeTab === 'hint'
                  ? 'bg-black text-yellow-300 translate-y-0.5'
                  : 'bg-white text-black hover:bg-yellow-200'
              }`}
            >
              <Lightbulb size={14} className="text-amber-500" />
              <span>Ask CISO Hint</span>
            </button>

            <button
              onClick={() => {
                playComicSound('click', audioEnabled);
                setActiveTab('debrief');
              }}
              className={`px-3.5 py-1.5 rounded-xl border-2 border-black font-black text-xs uppercase flex items-center gap-1.5 transition-all shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer ${
                activeTab === 'debrief'
                  ? 'bg-black text-yellow-300 translate-y-0.5'
                  : 'bg-white text-black hover:bg-yellow-200'
              }`}
            >
              <Award size={14} className="text-purple-400" />
              <span>CISO Debrief Evaluation</span>
            </button>
          </div>

          {/* Comic Speech Bubble Box with Dynamic Sentiment Entry Animation */}
          <motion.div
            key={`${activeTab}_${currentContent.quote}`}
            initial={cisoAnim.initial}
            animate={cisoAnim.animate}
            transition={cisoAnim.transition}
            className={`relative p-5 rounded-2xl border-3 transition-colors space-y-3 mb-5 ${cisoAnim.bubbleClassNames}`}
          >
            {/* Sentiment Animation Tag Badge */}
            <div className="absolute top-3 right-4 flex items-center gap-1 bg-black text-yellow-300 px-2 py-0.5 rounded-full font-mono font-black text-[9px] uppercase border border-black shadow-[1px_1px_0_0_rgba(255,255,255,1)]">
              <span>{cisoAnim.badgeEmoji}</span>
            </div>

            {/* Speech Bubble Arrow Accent */}
            <div className="absolute -top-3 left-8 w-5 h-5 bg-white border-t-3 border-l-3 border-black transform rotate-45" />

            {/* Quote Body */}
            <div className="font-sans font-black text-sm sm:text-base text-black leading-relaxed italic pr-28">
              "{currentContent.quote}"
            </div>

            {/* Corporate Subtext Context */}
            <p className="text-xs font-bold text-zinc-800 leading-snug border-t-2 border-dashed border-black/20 pt-2">
              📌 {currentContent.subtext}
            </p>

            {/* Tactical Tip Box */}
            <div className="bg-yellow-100/90 p-3 rounded-xl border-2 border-black space-y-1">
              <div className="flex items-center gap-1.5 font-mono font-black text-[11px] uppercase text-black">
                <Zap size={14} className="text-amber-700" />
                <span>CISO TACTICAL DIRECTIVE:</span>
              </div>
              <p className="text-xs font-bold text-black">
                {currentContent.tip}
              </p>
            </div>
          </motion.div>

          {/* Bottom Action Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <span className="font-mono text-[11px] font-bold text-black italic text-center sm:text-left">
              "{CISO_INFO.motto}"
            </span>

            <button
              onClick={() => {
                playComicSound('pop', audioEnabled);
                onClose();
              }}
              className="w-full sm:w-auto px-6 py-3 bg-black hover:bg-zinc-800 text-yellow-300 rounded-xl font-black text-xs uppercase border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>UNDERSTOOD, CISO! BACK TO AUDIT</span>
              <ChevronRight size={16} />
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
