import React from 'react';
import { ComicSlide } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { MessageSquare, AlertCircle, Shield, Lock, FileSearch, Radio, Cpu, Gavel, AlertOctagon } from 'lucide-react';

interface ComicPanelProps {
  slide: ComicSlide;
  currentSlideIndex: number;
  totalSlides: number;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({
  slide,
  currentSlideIndex,
  totalSlides,
}) => {
  // Theme styling for comic panel background
  const themeBgClasses = {
    default: 'bg-gradient-to-br from-amber-50 via-yellow-100 to-amber-100 border-amber-900',
    alert: 'bg-gradient-to-br from-rose-100 via-amber-100 to-rose-200 border-rose-900',
    success: 'bg-gradient-to-br from-emerald-50 via-teal-100 to-emerald-200 border-emerald-900',
    investigation: 'bg-gradient-to-br from-sky-100 via-indigo-100 to-blue-200 border-blue-900',
    dnc: 'bg-gradient-to-br from-purple-100 via-pink-100 to-purple-200 border-purple-900',
    breach: 'bg-gradient-to-br from-red-200 via-rose-300 to-amber-200 border-red-950',
  }[slide.visualTheme || 'default'];

  // Render stylized SVG comic graphic illustration based on visual theme
  const renderComicIllustration = () => {
    switch (slide.visualTheme) {
      case 'alert':
      case 'breach':
        return (
          <div className="bg-slate-900 border-3 border-black p-4 rounded-2xl text-white shadow-[4px_4px_0_#000] flex flex-col items-center justify-center space-y-2 text-center my-2">
            <div className="p-3 bg-red-600 rounded-2xl border-2 border-black animate-pulse">
              <AlertOctagon className="w-10 h-10 text-white" />
            </div>
            <span className="font-mono font-black text-xs text-red-400 uppercase tracking-widest">
              CYBER BREACH ALERT DETECTED
            </span>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden border border-slate-700">
              <div className="bg-red-500 h-full w-3/4 animate-ping" />
            </div>
          </div>
        );
      case 'investigation':
        return (
          <div className="bg-slate-900 border-3 border-black p-4 rounded-2xl text-cyan-300 shadow-[4px_4px_0_#000] flex items-center justify-around my-2">
            <FileSearch className="w-10 h-10 text-cyan-400" />
            <div className="text-left font-mono">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">PDPC ENFORCEMENT DOSSIER</span>
              <span className="text-xs font-black text-white">EVIDENCE VERIFICATION ACTIVE</span>
            </div>
            <Gavel className="w-8 h-8 text-amber-400" />
          </div>
        );
      case 'dnc':
        return (
          <div className="bg-purple-950 border-3 border-black p-4 rounded-2xl text-pink-300 shadow-[4px_4px_0_#000] flex items-center justify-around my-2">
            <Radio className="w-10 h-10 text-pink-400 animate-pulse" />
            <div className="text-left font-mono">
              <span className="text-[10px] font-bold text-purple-300 uppercase block">SINGAPORE DNC SATELLITE ARRAY</span>
              <span className="text-xs font-black text-white">PART 9 TELEMARKETING SCRUBBER</span>
            </div>
          </div>
        );
      case 'success':
        return (
          <div className="bg-emerald-950 border-3 border-black p-4 rounded-2xl text-emerald-300 shadow-[4px_4px_0_#000] flex items-center justify-around my-2">
            <Shield className="w-10 h-10 text-emerald-400" />
            <div className="text-left font-mono">
              <span className="text-[10px] font-bold text-emerald-400 uppercase block">COMPLIANCE FORTRESS ACTIVE</span>
              <span className="text-xs font-black text-white">STATUTORY OBLIGATIONS VERIFIED</span>
            </div>
          </div>
        );
      default:
        return (
          <div className="bg-amber-300/40 border-2 border-black p-3 rounded-xl flex items-center justify-between text-xs font-mono font-bold text-black my-2 shadow-[2px_2px_0_#000]">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-blue-700" />
              SINGAPORE LION CITY DATA HUB • SCENARIO PANEL
            </span>
            <Lock className="w-4 h-4 text-slate-800" />
          </div>
        );
    }
  };

  return (
    <div className={`border-4 border-black rounded-3xl p-4 sm:p-6 shadow-[8px_8px_0px_#000] relative overflow-hidden ${themeBgClasses}`}>
      {/* Comic Book Panel Frame Header Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-3 border-black pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="bg-yellow-400 text-black font-extrabold text-xs px-2.5 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_#000] uppercase tracking-wider font-mono">
            PANEL {currentSlideIndex + 1} OF {totalSlides}
          </span>
          <h3 className="font-mono font-black text-base sm:text-xl text-black uppercase tracking-tight">
            {slide.title}
          </h3>
        </div>
        {slide.subtitle && (
          <span className="text-xs font-extrabold bg-black text-white px-2.5 py-1 rounded-full uppercase tracking-wide font-mono">
            {slide.subtitle}
          </span>
        )}
      </div>

      {/* Narration Box (Classic comic top narration bar) */}
      {slide.narration && (
        <div className="bg-yellow-200 border-2 border-black p-3 rounded-xl shadow-[3px_3px_0_#000] mb-4 relative">
          <div className="absolute -top-3 left-3 bg-red-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-widest font-mono">
            SCENE NARRATION
          </div>
          <p className="text-xs sm:text-sm font-serif italic text-black leading-relaxed pt-1 font-bold">
            "{slide.narration}"
          </p>
        </div>
      )}

      {/* Dynamic Stylized Graphic Scene */}
      {renderComicIllustration()}

      {/* Primary Comic Panel Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start mt-4">
        {/* Character Avatar Column */}
        {slide.speaker && (
          <div className="md:col-span-3 flex justify-center md:justify-start">
            <CharacterAvatar character={slide.speaker} size="lg" />
          </div>
        )}

        {/* Speech Bubble / Dialogue Area */}
        <div className={`${slide.speaker ? 'md:col-span-9' : 'md:col-span-12'}`}>
          {slide.dialogue && (
            <div className="relative bg-white border-3 border-black p-4 sm:p-5 rounded-2xl shadow-[5px_5px_0_#000] mb-3">
              {/* Speech bubble pointer arrow */}
              {slide.speaker && (
                <div className="hidden md:block absolute top-6 -left-3 w-0 h-0 border-t-[10px] border-t-transparent border-r-[14px] border-r-black border-b-[10px] border-b-transparent">
                  <div className="absolute top-[-8px] left-[3px] w-0 h-0 border-t-[8px] border-t-transparent border-r-[11px] border-r-white border-b-[8px] border-b-transparent" />
                </div>
              )}

              <div className="flex items-center gap-1.5 mb-1 text-xs font-bold text-slate-600 font-mono">
                <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                <span>{slide.speaker?.name || 'Comms Log'}</span>
              </div>

              <p className="font-sans font-bold text-sm sm:text-base text-slate-900 leading-relaxed whitespace-pre-line">
                {slide.dialogue}
              </p>
            </div>
          )}

          {/* Visual Scene Prompt Descriptor badge if applicable */}
          {slide.imagePromptDescription && (
            <div className="bg-amber-100 border-2 border-dashed border-black p-3 rounded-xl mb-3 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <p className="text-xs font-mono text-amber-900">
                <span className="font-extrabold uppercase">SCENE VISUAL CUE:</span> {slide.imagePromptDescription}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
