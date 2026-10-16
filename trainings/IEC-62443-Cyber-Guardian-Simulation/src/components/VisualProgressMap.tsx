import React from 'react';
import { CHAPTERS } from '../data/storyChapters';
import { ChapterId } from '../types';
import { soundFx } from '../utils/soundEffects';
import { CheckCircle2, Lock, Play, Shield, Zap, Compass, MapPin, Award, X, Sparkles, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface VisualProgressMapProps {
  currentChapterId: ChapterId;
  completedChapters: ChapterId[];
  onSelectChapter: (chapterId: ChapterId) => void;
  isOpen?: boolean;
  onClose?: () => void;
  isEmbedded?: boolean;
}

export const VisualProgressMap: React.FC<VisualProgressMapProps> = ({
  currentChapterId,
  completedChapters,
  onSelectChapter,
  isOpen = false,
  onClose,
  isEmbedded = false,
}) => {
  const chapterOrder: ChapterId[] = [
    'ch1-breach',
    'ch2-zones-conduits',
    'ch3-foundational-reqs',
    'ch4-risk-sl',
    'ch5-vendor-patch',
    'ch6-component-security',
    'ch7-incident-command',
    'ch8-final-exam'
  ];

  const currentIdx = chapterOrder.indexOf(currentChapterId);

  const getChapterStatus = (chId: ChapterId) => {
    const idx = chapterOrder.indexOf(chId);
    if (completedChapters.includes(chId)) return 'completed';
    if (chId === currentChapterId) return 'current';
    if (idx <= currentIdx || idx === 0 || completedChapters.includes(chapterOrder[idx - 1])) return 'unlocked';
    return 'locked';
  };

  const handleNodeClick = (chId: ChapterId, status: string) => {
    if (status === 'locked') {
      soundFx.playAlert();
      return;
    }
    soundFx.playClick();
    onSelectChapter(chId);
    if (onClose) onClose();
  };

  const mapContent = (
    <div className="space-y-4">
      {/* Progress Stats Summary */}
      <div className="bg-black text-yellow-300 p-4 rounded-2xl border-4 border-black flex flex-wrap items-center justify-between gap-3 shadow-[4px_4px_0px_#000]">
        <div className="flex items-center gap-3">
          <div className="bg-yellow-400 text-black p-2 rounded-xl border-2 border-black rotate-[-3deg]">
            <Compass className="w-6 h-6 text-black" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-black text-yellow-400 uppercase tracking-widest block">
              OT SECURITY ROADMAP
            </span>
            <h3 className="font-black text-lg md:text-xl uppercase italic text-yellow-300">
              TITAN REFINERY DEFENSE PATH
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-yellow-400 text-black font-mono font-black text-xs px-3 py-1.5 rounded-lg border-2 border-black flex items-center gap-1.5 shadow-[2px_2px_0px_#fff]">
            <Award className="w-4 h-4 text-black" />
            <span>PROGRESS: {completedChapters.length}/8 ACTS</span>
          </div>
        </div>
      </div>

      {/* Node Grid/Roadmap Layout */}
      <div className="relative pt-2 pb-4">
        {/* Connecting Line Conduit Path */}
        <div className="hidden lg:block absolute left-10 right-10 top-1/2 -translate-y-1/2 h-3 bg-slate-900 border-2 border-black z-0 rounded-full shadow-[2px_2px_0px_#000]" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          {CHAPTERS.map((ch, idx) => {
            const status = getChapterStatus(ch.id);
            const isCurrent = status === 'current';
            const isCompleted = status === 'completed';
            const isLocked = status === 'locked';

            return (
              <motion.div
                key={ch.id}
                whileHover={!isLocked ? { scale: 1.03, y: -4 } : {}}
                whileTap={!isLocked ? { scale: 0.98 } : {}}
                onClick={() => handleNodeClick(ch.id, status)}
                className={`p-4 rounded-2xl border-4 border-black relative transition-all cursor-pointer flex flex-col justify-between min-h-[160px] ${
                  isCurrent
                    ? 'bg-yellow-300 text-black shadow-[8px_8px_0px_#000] ring-4 ring-yellow-400 animate-pulse'
                    : isCompleted
                    ? 'bg-emerald-300 text-black shadow-[6px_6px_0px_#000]'
                    : isLocked
                    ? 'bg-slate-200 text-slate-500 border-slate-400 cursor-not-allowed opacity-80 shadow-none'
                    : 'bg-white text-black hover:bg-cyan-100 shadow-[6px_6px_0px_#000]'
                }`}
              >
                {/* Node Top Header */}
                <div className="flex items-center justify-between mb-2">
                  <span className={`font-mono text-[10px] font-black px-2 py-0.5 rounded border border-black uppercase ${
                    isCurrent ? 'bg-black text-yellow-300' : isCompleted ? 'bg-emerald-900 text-emerald-100' : 'bg-slate-800 text-white'
                  }`}>
                    ACT {idx + 1}
                  </span>

                  <div className="flex items-center gap-1">
                    {isCompleted && (
                      <span className="bg-emerald-800 text-white font-black text-[9px] px-2 py-0.5 rounded border border-black uppercase flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-300" />
                        PASSED
                      </span>
                    )}
                    {isCurrent && (
                      <span className="bg-red-600 text-white font-black text-[9px] px-2 py-0.5 rounded border border-black uppercase flex items-center gap-1 animate-bounce">
                        <Zap className="w-3 h-3 text-yellow-300" />
                        ACTIVE
                      </span>
                    )}
                    {isLocked && (
                      <span className="bg-slate-400 text-slate-800 font-black text-[9px] px-2 py-0.5 rounded border border-slate-600 uppercase flex items-center gap-1">
                        <Lock className="w-3 h-3 text-slate-700" />
                        LOCKED
                      </span>
                    )}
                  </div>
                </div>

                {/* Node Title & Description */}
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase text-slate-700 mb-0.5">
                    IEC {ch.partReference.join(', ')}
                  </div>
                  <h4 className="font-black text-sm md:text-base uppercase tracking-tight italic leading-tight mb-1">
                    {ch.title.split(':')[1] || ch.title}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-800 line-clamp-2 leading-snug">
                    {ch.badgeName}
                  </p>
                </div>

                {/* Node Footer Button / Indicator */}
                <div className="mt-3 pt-2 border-t-2 border-black/20 flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider">
                    {ch.estimatedTimeMinutes} MINS
                  </span>

                  {!isLocked ? (
                    <span className="text-xs font-black uppercase flex items-center gap-1 underline">
                      {isCompleted ? 'REVIEW ➔' : isCurrent ? 'CONTINUE ➔' : 'START ➔'}
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-slate-500">
                      COMPLETE ACT {idx}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (isEmbedded) {
    return <div className="mb-6">{mapContent}</div>;
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-yellow-100 border-8 border-black rounded-3xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-[16px_16px_0px_#000] overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="bg-black text-yellow-300 p-5 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 text-black p-2 rounded-xl border-2 border-black rotate-[-2deg]">
              <MapPin className="w-7 h-7 text-black" />
            </div>
            <div>
              <span className="bg-cyan-300 text-black font-mono text-[10px] font-black px-2 py-0.5 rounded border border-black uppercase">
                TITAN REFINERY MAP
              </span>
              <h2 className="font-black text-xl md:text-2xl uppercase tracking-wider italic text-yellow-300">
                VISUAL PROGRESS ROADMAP
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-yellow-400 text-black rounded-lg border-2 border-black hover:bg-yellow-300 transition-all shadow-[2px_2px_0px_#fff]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {mapContent}
        </div>

        {/* Modal Footer */}
        <div className="bg-white border-t-4 border-black p-4 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black hover:bg-slate-800 text-yellow-400 font-black text-xs md:text-sm py-2.5 px-6 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] transition-all"
          >
            CLOSE MAP
          </button>
        </div>
      </div>
    </div>
  );
};
