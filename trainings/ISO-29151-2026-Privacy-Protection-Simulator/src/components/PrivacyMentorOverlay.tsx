import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  X,
  Volume2,
  RotateCcw,
  BookOpen,
  ChevronRight,
  ShieldCheck,
  HelpCircle,
  Lightbulb,
  MessageSquare,
  Minus,
  Maximize2,
  GraduationCap,
} from 'lucide-react';
import { ScenarioChoice } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { ISO_29151_CLAUSES } from '../data/isoContent';
import { soundManager } from '../utils/audioUtils';
import { ttsService } from '../utils/ttsUtils';
import { RichComicText } from './RichComicText';

interface PrivacyMentorOverlayProps {
  choice: ScenarioChoice;
  question?: string;
  stepTitle?: string;
  onClose: () => void;
  onRetry?: () => void;
}

export const PrivacyMentorOverlay: React.FC<PrivacyMentorOverlayProps> = ({
  choice,
  question,
  stepTitle,
  onClose,
  onRetry,
}) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [showFullClauseDetails, setShowFullClauseDetails] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    soundManager.playAlert();
    const unsubscribe = ttsService.subscribe(() => {
      setIsSpeaking(ttsService.getActiveId() === 'mentor-speech');
    });
    return () => unsubscribe();
  }, []);

  // Find matching ISO 29151 clause details
  const matchedClause = ISO_29151_CLAUSES.find((c) => {
    const clauseNum = choice.clauseReference.replace(/[^0-9.]/g, '');
    return c.number === clauseNum || choice.clauseReference.includes(c.number);
  }) || ISO_29151_CLAUSES[1]; // fallback to consent & choice

  // Encouraging mentor speech text
  const mentorSpeech = `Don't worry! Non-conformities are valuable learning opportunities. Under ${choice.clauseReference}, remember that privacy controls should empower the user while enforcing data minimization. Consider what happens to user trust when data processing boundaries aren't explicitly respected. Take another look and ask yourself: which approach provides the strongest verifiable safeguard?`;

  const handleSpeakMentorAdvice = () => {
    if (isSpeaking) {
      ttsService.stop();
    } else {
      ttsService.speak('mentor-speech', mentorSpeech, 'lexi');
    }
  };

  return (
    <AnimatePresence>
      {/* Minimized Floating Mentor Button */}
      {isMinimized ? (
        <motion.div
          key="mentor-minimized"
          initial={{ scale: 0, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              soundManager.playPop();
              setIsMinimized(false);
            }}
            className="bg-yellow-300 hover:bg-yellow-400 text-black border-4 border-black p-3 rounded-2xl shadow-[6px_6px_0px_0px_#000] flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative">
              <CharacterAvatar character="lexi" emotion="thinking" size="sm" showName={false} />
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 rounded-full border border-black animate-ping" />
            </div>
            <div className="text-left">
              <span className="block text-[9px] font-black uppercase text-purple-900 tracking-wider">
                PRIVACY MENTOR ACTIVE
              </span>
              <span className="block text-xs font-black text-black">
                💡 View Lexi's Guidance
              </span>
            </div>
            <Maximize2 className="w-4 h-4 text-black group-hover:rotate-45 transition-transform" />
          </motion.button>
        </motion.div>
      ) : (
        /* Full Floating Mentor Card Overlay */
        <motion.div
          key="mentor-full"
          initial={{ opacity: 0, y: 40, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 320, damping: 25 }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 max-w-lg w-[calc(100vw-2rem)] bg-white border-4 border-black rounded-3xl shadow-[12px_12px_0px_0px_#9333EA] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="bg-purple-900 text-yellow-300 p-4 border-b-4 border-black flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-300 text-black p-1 rounded-xl border-2 border-black -skew-x-6 shadow-[2px_2px_0px_0px_#000]">
                <GraduationCap className="w-6 h-6 text-black" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-yellow-300 text-black font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                    ISO 29151 PRIVACY MENTOR
                  </span>
                  <span className="bg-emerald-400 text-black font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000] flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    GUIDED REFLECTION
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-yellow-300 mt-0.5 flex items-center gap-2">
                  Agent Lexi’s Mentor Advice
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  soundManager.playPop();
                  setIsMinimized(true);
                }}
                title="Minimize Mentor"
                className="bg-white hover:bg-gray-100 p-1.5 rounded-full border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000]"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  soundManager.playPop();
                  onClose();
                }}
                title="Close Mentor"
                className="bg-white hover:bg-gray-100 p-1.5 rounded-full border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-4 sm:p-5 space-y-3.5 bg-amber-50/60 max-h-[70vh] overflow-y-auto">
            {/* Lexi Dialogue Bubble */}
            <div className="flex items-start gap-3 bg-white border-3 border-black p-3.5 rounded-2xl shadow-[4px_4px_0px_0px_#000]">
              <CharacterAvatar character="lexi" emotion="thinking" size="md" showName={true} />
              <div className="flex-1 space-y-1.5">
                <p className="text-xs sm:text-sm font-extrabold text-black leading-snug">
                  "Don't worry! Complex compliance decisions require balancing technical requirements with human privacy rights. Let's think through this together without jumping straight to conclusions!"
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={handleSpeakMentorAdvice}
                    className={`text-[11px] font-black px-2.5 py-1 rounded-lg border border-black flex items-center gap-1.5 cursor-pointer shadow-[1px_1px_0px_0px_#000] ${
                      isSpeaking
                        ? 'bg-rose-500 text-white animate-pulse'
                        : 'bg-yellow-300 hover:bg-yellow-400 text-black'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{isSpeaking ? 'STOP VOICE' : 'LISTEN TO LEXI'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Clause Principle Spotlight Card */}
            <div className="bg-yellow-100 border-3 border-black p-3.5 rounded-2xl shadow-[3px_3px_0px_0px_#000] space-y-2">
              <div className="flex items-center justify-between gap-2 border-b border-black/20 pb-1.5">
                <div className="flex items-center gap-1.5 text-xs font-black text-black">
                  <BookOpen className="w-4 h-4 text-purple-900" />
                  <span>{matchedClause.title} ({choice.clauseReference})</span>
                </div>
                <span className="text-[10px] font-black bg-black text-yellow-300 px-2 py-0.5 rounded border border-black">
                  ISO CONTROL
                </span>
              </div>

              <p className="text-xs font-bold text-gray-900 leading-relaxed">
                {matchedClause.summary}
              </p>
            </div>

            {/* Socratic Thought Probes (Questions to ask yourself) */}
            <div className="bg-white border-3 border-black p-3.5 rounded-2xl shadow-[3px_3px_0px_0px_#000] space-y-2">
              <span className="text-[10px] font-black uppercase text-purple-900 flex items-center gap-1 tracking-wider">
                <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                GUIDED REFLECTION QUESTIONS
              </span>

              <ul className="space-y-1.5 text-xs font-extrabold text-black">
                <li className="flex items-start gap-2 bg-amber-50 p-2 rounded-xl border border-black">
                  <span className="text-purple-800 font-black">1.</span>
                  <span>Is PII processing bounded strictly by explicit, unbundled user consent?</span>
                </li>
                <li className="flex items-start gap-2 bg-amber-50 p-2 rounded-xl border border-black">
                  <span className="text-purple-800 font-black">2.</span>
                  <span>Does your approach minimize data retention or expose unneeded identity attributes?</span>
                </li>
                <li className="flex items-start gap-2 bg-amber-50 p-2 rounded-xl border border-black">
                  <span className="text-purple-800 font-black">3.</span>
                  <span>What technical control ensures automated, verifiable accountability?</span>
                </li>
              </ul>
            </div>

            {/* Expandable Full ISO Guideline Drawer */}
            <div className="border-2 border-black rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setShowFullClauseDetails(!showFullClauseDetails)}
                className="w-full text-left p-2.5 bg-gray-100 hover:bg-gray-200 font-black text-xs text-black flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>ISO 29151 Implementation Guideline</span>
                </span>
                <ChevronRight
                  className={`w-4 h-4 transition-transform ${showFullClauseDetails ? 'rotate-90' : ''}`}
                />
              </button>

              <AnimatePresence>
                {showFullClauseDetails && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="p-3 bg-emerald-50 border-t-2 border-black text-xs font-bold text-black space-y-1.5"
                  >
                    <p className="text-emerald-950">{matchedClause.implementationGuideline}</p>
                    <div className="pt-1 text-[10px] font-black text-emerald-900 uppercase">
                      Objective: {matchedClause.controlObjective}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-3 sm:p-4 bg-white border-t-4 border-black flex items-center justify-between gap-3">
            {onRetry && (
              <button
                onClick={() => {
                  soundManager.playSwoosh();
                  onRetry();
                  onClose();
                }}
                className="bg-yellow-300 hover:bg-yellow-400 text-black font-black text-xs px-4 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-105"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>TRY ANOTHER OPTION</span>
              </button>
            )}

            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="bg-black hover:bg-gray-800 text-white font-black text-xs px-5 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#9333EA] cursor-pointer ml-auto transition-transform hover:scale-105"
            >
              GOT IT, THANKS LEXI!
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
