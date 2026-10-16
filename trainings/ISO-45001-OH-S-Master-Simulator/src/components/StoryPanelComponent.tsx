import React, { useState } from 'react';
import { ComicPanelData } from '../types';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

interface StoryPanelProps {
  panel: ComicPanelData;
  panelIndex: number;
  totalPanels: number;
  onNext: () => void;
  onPrev: () => void;
  onFinishStory: () => void;
}

export const StoryPanelComponent: React.FC<StoryPanelProps> = ({
  panel,
  panelIndex,
  totalPanels,
  onNext,
  onPrev,
  onFinishStory,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const toggleAudio = () => {
    setIsPlayingAudio(!isPlayingAudio);
    // Simulated speech synthesis or audio tone toggle
    if (!isPlayingAudio && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(`${panel.speaker} says: ${panel.dialogue}`);
      utterance.rate = 1.0;
      utterance.onend = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    } else if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto my-6 bg-white border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 md:p-8 relative overflow-hidden">
      {/* Background dot pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#000_2px,transparent_2px)] [background-size:16px_16px]"></div>

      {/* Header Badge */}
      <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-4">
        <div className="flex items-center gap-3">
          <span className="bg-amber-400 text-black font-black px-3 py-1 border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            SCENARIO PANEL {panelIndex + 1} OF {totalPanels}
          </span>
          <span className="text-sm font-bold uppercase tracking-wider text-gray-700 hidden sm:inline">
            ISO 45001 Interactive Storyline
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleAudio}
            className={`flex items-center gap-1.5 px-3 py-1.5 border-2 border-black rounded-xl font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
              isPlayingAudio ? 'bg-emerald-400 text-black animate-pulse' : 'bg-gray-100 text-black hover:bg-gray-200'
            }`}
            title="Listen to Audio Narration"
          >
            {isPlayingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            {isPlayingAudio ? 'Stop Audio' : 'Listen Narration'}
          </button>

          {panel.soundEffect && (
            <span className="bg-red-500 text-white font-black italic text-sm px-3 py-1 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] animate-bounce">
              {panel.soundEffect}
            </span>
          )}
        </div>
      </div>

      {/* Character & Speech Bubble Scene */}
      <div className="flex flex-col md:flex-row gap-6 items-center my-6">
        {/* Avatar Character */}
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-amber-200 border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-7xl flex-shrink-0 transform hover:scale-105 transition-transform">
          {panel.avatar}
        </div>

        {/* Speech Bubble */}
        <div className="flex-1 relative p-6 border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-amber-50">
          {/* Speaker Tag */}
          <div className="absolute -top-4 left-6 bg-black text-white px-4 py-1 font-black text-xs uppercase rounded-md border-2 border-black tracking-widest shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
            {panel.speaker}
          </div>
          
          <p className="text-lg md:text-xl font-bold text-gray-900 mt-2 leading-relaxed">
            "{panel.dialogue}"
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mt-8 pt-4 border-t-2 border-dashed border-black">
        <button
          onClick={onPrev}
          disabled={panelIndex === 0}
          className={`px-6 py-3 font-black border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all ${
            panelIndex === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
              : 'bg-white hover:bg-gray-50 active:translate-x-1 active:translate-y-1'
          }`}
        >
          ← PREV PANEL
        </button>

        <div className="hidden md:flex gap-1.5">
          {Array.from({ length: totalPanels }).map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full border-2 border-black ${
                i === panelIndex ? 'bg-amber-400' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        {panelIndex < totalPanels - 1 ? (
          <button
            onClick={onNext}
            className="px-6 py-3 font-black bg-amber-400 hover:bg-amber-500 text-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 transition-all"
          >
            NEXT PANEL →
          </button>
        ) : (
          <button
            onClick={onFinishStory}
            className="px-6 py-3 font-black bg-emerald-400 hover:bg-emerald-500 text-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 transition-all animate-pulse"
          >
            START THEORY & PRACTICE 🚀
          </button>
        )}
      </div>
    </div>
  );
};
