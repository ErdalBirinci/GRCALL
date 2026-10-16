import React, { useState, useEffect } from 'react';
import { Sparkles, X, ChevronRight, RefreshCw, Volume2, ShieldCheck, Zap } from 'lucide-react';
import { PRIVACY_TIPS, PrivacyTip } from '../data/privacyTipsData';
import { soundManager } from '../utils/audioUtils';

interface PrivacyTipTickerProps {
  timeSpentSeconds: number;
  onRewardXp: (amount: number) => void;
  onOpenGlossary: () => void;
}

export const PrivacyTipTicker: React.FC<PrivacyTipTickerProps> = ({
  timeSpentSeconds,
  onRewardXp,
  onOpenGlossary,
}) => {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [claimedTipIds, setClaimedTipIds] = useState<string[]>([]);
  const [lastTriggeredMinute, setLastTriggeredMinute] = useState(-1);

  const currentTip: PrivacyTip = PRIVACY_TIPS[currentTipIndex] || PRIVACY_TIPS[0];
  const isClaimed = claimedTipIds.includes(currentTip.id);

  // Trigger ticker automatically every 5 minutes (300 seconds)
  useEffect(() => {
    const currentMinute = Math.floor(timeSpentSeconds / 300); // every 5 minutes (0, 300, 600, 900...)
    
    // Trigger on initial 15 seconds for first time impression, and every 5 minutes thereafter
    if (timeSpentSeconds === 15 && lastTriggeredMinute < 0) {
      setIsVisible(true);
      setLastTriggeredMinute(0);
      soundManager.playPop();
    } else if (currentMinute > 0 && currentMinute !== lastTriggeredMinute && timeSpentSeconds % 300 === 0) {
      setIsVisible(true);
      setLastTriggeredMinute(currentMinute);
      soundManager.playPop();
    }
  }, [timeSpentSeconds, lastTriggeredMinute]);

  const handleNextTip = () => {
    soundManager.playPop();
    setCurrentTipIndex((prev) => (prev + 1) % PRIVACY_TIPS.length);
  };

  const handleClaimXp = () => {
    if (!isClaimed) {
      soundManager.playSuccess();
      setClaimedTipIds((prev) => [...prev, currentTip.id]);
      onRewardXp(10);
    }
  };

  const handleClose = () => {
    soundManager.playSwoosh();
    setIsVisible(false);
  };

  const handleTriggerManually = () => {
    soundManager.playPop();
    setCurrentTipIndex((prev) => (prev + 1) % PRIVACY_TIPS.length);
    setIsVisible(true);
  };

  return (
    <>
      {/* Floating Collapsed Ticker Launcher Button (Always present at bottom right) */}
      {!isVisible && (
        <button
          onClick={handleTriggerManually}
          className="fixed bottom-4 right-4 z-40 bg-yellow-300 hover:bg-yellow-400 text-black border-3 border-black px-3.5 py-2 rounded-2xl shadow-[4px_4px_0px_0px_#000] flex items-center gap-2 cursor-pointer font-black text-xs transition-transform hover:scale-105 active:scale-95 animate-bounce"
          title="Click to reveal a quick ISO 29151 Privacy Tip!"
        >
          <Zap className="w-4 h-4 text-purple-900 fill-purple-900" />
          <span className="hidden sm:inline">ISO PRIVACY TIP</span>
          <span className="bg-black text-yellow-300 text-[10px] px-1.5 py-0.5 rounded border border-black uppercase">
            ⚡ QUICK FACT
          </span>
        </button>
      )}

      {/* Sliding Comic Tip Speech Banner */}
      {isVisible && (
        <div className="fixed bottom-4 right-4 sm:right-6 left-4 sm:left-auto max-w-lg z-50 animate-in slide-in-from-bottom-8 duration-300">
          <div className="bg-cyan-300 border-4 border-black rounded-3xl p-4 sm:p-5 shadow-[8px_8px_0px_0px_#000] space-y-3 relative overflow-hidden">
            {/* Top Tag Header */}
            <div className="flex items-center justify-between gap-2 border-b-2 border-black/80 pb-2">
              <div className="flex items-center gap-2">
                <span className="bg-black text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider -skew-x-6 shadow-[1px_1px_0px_0px_#FF3366]">
                  ⚡ 5-MIN ISO 29151 FLASH TIP
                </span>
                <span className="bg-white text-black font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                  {currentTip.clause}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleNextTip}
                  title="Next Random Tip"
                  className="bg-white hover:bg-yellow-100 p-1.5 rounded-lg border-2 border-black text-black cursor-pointer shadow-[1px_1px_0px_0px_#000] transition-transform active:scale-90"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleClose}
                  className="bg-white hover:bg-gray-100 p-1.5 rounded-lg border-2 border-black text-black cursor-pointer shadow-[1px_1px_0px_0px_#000] transition-transform active:scale-90"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Tip Body */}
            <div className="flex items-start gap-3">
              <div className="text-3xl bg-white p-2 rounded-2xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex-shrink-0">
                {currentTip.iconEmoji}
              </div>

              <div className="space-y-1 flex-1">
                <h4 className="text-sm font-black text-black leading-tight">{currentTip.title}</h4>
                <p className="text-xs font-extrabold text-black leading-relaxed bg-white/90 p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                  "{currentTip.tipText}"
                </p>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                onClick={() => {
                  soundManager.playPop();
                  onOpenGlossary();
                }}
                className="text-[10px] font-black uppercase text-purple-900 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Read Full Glossary</span>
                <ChevronRight className="w-3 h-3" />
              </button>

              <button
                onClick={handleClaimXp}
                disabled={isClaimed}
                className={`px-3 py-1.5 rounded-xl border-2 border-black font-black text-xs shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-105 active:scale-95 ${
                  isClaimed
                    ? 'bg-emerald-400 text-black cursor-default opacity-90'
                    : 'bg-yellow-300 hover:bg-yellow-400 text-black'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-black" />
                <span>{isClaimed ? 'Learned! (+10 XP)' : 'Got It! (+10 XP)'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
