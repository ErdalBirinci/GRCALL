import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ComicPageTurnProps {
  pageKey: string;
  children: React.ReactNode;
  soundText?: string;
  enableAudio?: boolean;
}

// Web Audio API paper flip sound generator
export function playPaperFlipSound() {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const duration = 0.18;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    // Generate filtered noise burst with exponential decay for realistic paper rustle
    for (let i = 0; i < bufferSize; i++) {
      const progress = i / bufferSize;
      const envelope = Math.sin(progress * Math.PI) * Math.exp(-progress * 2);
      data[i] = (Math.random() * 2 - 1) * envelope * 0.12;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1500, ctx.currentTime);
    filter.Q.setValueAtTime(1.2, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.8, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
  } catch (e) {
    // Ignore browser audio restrictions if user hasn't interacted yet
  }
}

export const ComicPageTurn: React.FC<ComicPageTurnProps> = ({
  pageKey,
  children,
  soundText = "FLIP!",
  enableAudio = true
}) => {
  const [showSoundBurst, setShowSoundBurst] = useState(false);
  const [currentSound, setCurrentSound] = useState(soundText);

  const soundWords = ["FLIP!", "SWOOSH!", "TURN!", "CHAPTER!", "POW!", "PAGE!"];

  useEffect(() => {
    // Trigger audio and visual sound badge on page change
    if (enableAudio) {
      playPaperFlipSound();
    }

    // Pick random comic sound burst if standard FLIP!
    const randomWord = soundWords[Math.floor(Math.random() * soundWords.length)];
    setCurrentSound(soundText || randomWord);

    setShowSoundBurst(true);
    const timer = setTimeout(() => {
      setShowSoundBurst(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [pageKey]);

  return (
    <div className="relative w-full h-full comic-perspective overflow-hidden flex-1 flex flex-col">
      {/* Visual Comic Sound Action Burst Overlay */}
      <AnimatePresence>
        {showSoundBurst && (
          <motion.div
            initial={{ scale: 0.2, rotate: -15, opacity: 0 }}
            animate={{ scale: 1.2, rotate: -5, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            className="absolute top-6 right-8 z-50 pointer-events-none flex items-center justify-center"
          >
            <div className="w-24 h-24 comic-starburst flex items-center justify-center p-2 shadow-2xl border-2 border-black rounded-full">
              <span className="font-comic text-2xl text-black comic-stroke text-white tracking-wider font-extrabold uppercase drop-shadow-[2px_2px_0px_#000]">
                {currentSound}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          initial={{
            rotateY: 85,
            opacity: 0.2,
            scale: 0.96,
            transformOrigin: "left center"
          }}
          animate={{
            rotateY: 0,
            opacity: 1,
            scale: 1,
            transformOrigin: "left center"
          }}
          exit={{
            rotateY: -85,
            opacity: 0.1,
            scale: 0.96,
            transformOrigin: "left center"
          }}
          transition={{
            duration: 0.45,
            ease: [0.25, 1, 0.5, 1] // Custom smooth page curl cubic beziers
          }}
          className="w-full h-full flex-1 flex flex-col relative bg-[#FFFDF0] transform-gpu backface-hidden"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Comic Spine Shadow Effect along the left binding */}
          <div className="comic-page-spine" />

          {/* Page Top Fold Line Decor */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-black/10 z-30" />

          {/* Children View Content */}
          <div className="w-full h-full flex-1 flex flex-col relative z-10">
            {children}
          </div>

          {/* Interactive Dog-Ear Corner Curl Overlay */}
          <motion.div
            whileHover={{ scale: 1.15, rotate: -5 }}
            className="comic-page-curl-corner hidden md:flex items-center justify-end p-1.5 cursor-pointer"
            title="Comic Book Page Fold"
          >
            <span className="font-comic text-[9px] text-black font-extrabold rotate-45 select-none opacity-80">
              TURN
            </span>
          </motion.div>

          {/* Bottom Crease Line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/10 z-30" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
