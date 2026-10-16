import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Shuffle, Copy, Check, Sparkles, Volume2, User, Filter } from 'lucide-react';
import { CHARACTER_QUICK_QUOTES, QuickQuote as QuickQuoteType } from '../data/quickQuotesData';
import { CharacterAvatar } from './CharacterAvatar';
import { CharacterId } from '../types';
import { RichComicText } from './RichComicText';
import { soundManager } from '../utils/audioUtils';

interface QuickQuoteProps {
  className?: string;
}

export const QuickQuote: React.FC<QuickQuoteProps> = ({ className = '' }) => {
  const [selectedCharacterFilter, setSelectedCharacterFilter] = useState<CharacterId | 'all'>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  // Filter quotes by selected character
  const availableQuotes = selectedCharacterFilter === 'all'
    ? CHARACTER_QUICK_QUOTES
    : CHARACTER_QUICK_QUOTES.filter((q) => q.character === selectedCharacterFilter);

  const currentQuote: QuickQuoteType = availableQuotes[currentIndex % availableQuotes.length] || CHARACTER_QUICK_QUOTES[0];

  // Auto rotate quotes
  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % availableQuotes.length);
    }, 12000);
    return () => clearInterval(interval);
  }, [autoPlay, availableQuotes.length]);

  const handleNextQuote = () => {
    soundManager.playPop();
    setCurrentIndex((prev) => (prev + 1) % availableQuotes.length);
  };

  const handleCopy = () => {
    soundManager.playPop();
    const textToCopy = `"${currentQuote.quote}" — ${currentQuote.character.toUpperCase()} (ISO 29151 Champion)`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFilterChange = (charId: CharacterId | 'all') => {
    soundManager.playPop();
    setSelectedCharacterFilter(charId);
    setCurrentIndex(0);
  };

  const characterTags: Record<CharacterId, { title: string; badgeColor: string }> = {
    lexi: { title: 'Agent Lexi', badgeColor: 'bg-purple-600 text-white' },
    bytes: { title: 'Bytes AI', badgeColor: 'bg-cyan-700 text-white' },
    shadowbyte: { title: 'Dr. Shadowbyte', badgeColor: 'bg-gray-800 text-purple-300' },
    buzz: { title: 'CMO Buzz', badgeColor: 'bg-orange-600 text-white' },
    thorne: { title: 'Auditor Thorne', badgeColor: 'bg-emerald-800 text-white' },
  };

  return (
    <div className={`bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-400 border-4 border-black rounded-2xl p-4 shadow-[6px_6px_0px_0px_#000] relative overflow-hidden ${className}`}>
      {/* Background Comic Dots Decor */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1.5px,transparent_1.5px)] [background-size:12px_12px] pointer-events-none" />

      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 relative z-10 border-b-2 border-black/20 pb-2">
        <div className="flex items-center gap-2">
          <div className="bg-black text-yellow-300 p-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">
            <Quote className="w-4 h-4 text-yellow-300" />
          </div>
          <div>
            <h3 className="font-black text-xs uppercase tracking-wider text-black flex items-center gap-1.5">
              <span>Quick Privacy Catchphrase</span>
              <Sparkles className="w-3.5 h-3.5 text-purple-700 animate-spin" />
            </h3>
            <p className="text-[10px] text-gray-800 font-bold">
              Character Wisdom & ISO 29151 Motivation
            </p>
          </div>
        </div>

        {/* Character Filter Pills */}
        <div className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-none">
          <button
            onClick={() => handleFilterChange('all')}
            className={`text-[10px] font-black px-2 py-0.5 rounded-md border-2 border-black transition-transform cursor-pointer ${
              selectedCharacterFilter === 'all'
                ? 'bg-black text-yellow-300 shadow-[2px_2px_0px_0px_#000] scale-105'
                : 'bg-white text-black hover:bg-gray-100'
            }`}
          >
            All
          </button>
          {(['lexi', 'bytes', 'shadowbyte', 'buzz', 'thorne'] as CharacterId[]).map((cId) => (
            <button
              key={cId}
              onClick={() => handleFilterChange(cId)}
              className={`text-[10px] font-black px-2 py-0.5 rounded-md border-2 border-black transition-transform cursor-pointer capitalize ${
                selectedCharacterFilter === cId
                  ? 'bg-black text-yellow-300 shadow-[2px_2px_0px_0px_#000] scale-105'
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              {cId}
            </button>
          ))}
        </div>
      </div>

      {/* Speech Bubble Display Area */}
      <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-4">
        {/* Character Avatar */}
        <div className="flex flex-col items-center flex-shrink-0">
          <CharacterAvatar
            character={currentQuote.character}
            emotion={currentQuote.emotion}
            size="md"
            showName={true}
          />
        </div>

        {/* Comic Speech Bubble */}
        <div className="flex-1 w-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote.id}
              initial={{ opacity: 0, scale: 0.95, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -5 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="bg-white border-3 border-black rounded-2xl p-3.5 shadow-[4px_4px_0px_0px_#000] relative"
            >
              {/* Speech Bubble Arrow Tail pointing left on desktop, top on mobile */}
              <div className="hidden md:block absolute top-6 -left-3 w-0 h-0 border-t-[8px] border-t-transparent border-r-[12px] border-r-black border-b-[8px] border-b-transparent" />
              <div className="hidden md:block absolute top-6 -left-2 w-0 h-0 border-t-[6px] border-t-transparent border-r-[10px] border-r-white border-b-[6px] border-b-transparent" />

              <div className="md:hidden absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-b-[12px] border-b-black border-r-[8px] border-r-transparent" />
              <div className="md:hidden absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-b-[10px] border-b-white border-r-[6px] border-r-transparent" />

              {/* Quote Category Badge */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border border-black ${characterTags[currentQuote.character].badgeColor}`}>
                  {characterTags[currentQuote.character].title}
                </span>

                <span className="bg-amber-100 text-amber-900 text-[9px] font-extrabold px-2 py-0.5 rounded-full border border-amber-300">
                  🏷️ {currentQuote.topicTag}
                </span>
              </div>

              {/* Quote Text */}
              <p className="text-xs sm:text-sm font-black text-gray-900 italic leading-relaxed mb-3">
                "<RichComicText text={currentQuote.quote} />"
              </p>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-black/10 text-xs">
                <span className="text-[10px] text-gray-500 font-bold">
                  Quote {currentIndex + 1} of {availableQuotes.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="bg-gray-100 hover:bg-gray-200 text-black text-[10px] font-black px-2.5 py-1 rounded-md border border-black shadow-[1px_1px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform active:scale-95"
                    title="Copy catchphrase"
                  >
                    {copied ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3 text-black" />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>

                  <button
                    onClick={handleNextQuote}
                    className="bg-yellow-400 hover:bg-yellow-300 text-black text-[10px] font-black px-2.5 py-1 rounded-md border border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform active:scale-95 hover:scale-105"
                  >
                    <Shuffle className="w-3 h-3 text-black" />
                    <span>Next Catchphrase</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
