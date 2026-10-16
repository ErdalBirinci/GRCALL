import React from 'react';
import { ComicPanelData, CharacterId } from '../types';
import { ShieldAlert, Zap, Bot, Skull, UserX, Lightbulb, Volume2 } from 'lucide-react';

interface ComicPanelProps {
  panel: ComicPanelData;
  panelIndex: number;
  totalPanels: number;
  onNext: () => void;
  onPrev: () => void;
  playSound: (type: 'page' | 'sfx' | 'correct') => void;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({
  panel,
  panelIndex,
  totalPanels,
  onNext,
  onPrev,
  playSound
}) => {
  const getCharacterConfig = (charId: CharacterId) => {
    switch (charId) {
      case 'apex':
        return {
          title: 'Commander Apex',
          role: 'Chief Security Officer',
          bgHeader: 'bg-amber-400',
          avatarBg: 'bg-amber-100 border-amber-500',
          bubbleBorder: 'border-amber-400',
          icon: ShieldAlert,
          iconColor: 'text-amber-800'
        };
      case 'nova':
        return {
          title: 'Agent Nova',
          role: 'Compliance Lead Analyst',
          bgHeader: 'bg-cyan-400',
          avatarBg: 'bg-cyan-100 border-cyan-500',
          bubbleBorder: 'border-cyan-400',
          icon: Zap,
          iconColor: 'text-cyan-800'
        };
      case 'byte':
        return {
          title: 'Byte Droid',
          role: 'AI Compliance Assistant',
          bgHeader: 'bg-purple-400',
          avatarBg: 'bg-purple-100 border-purple-500',
          bubbleBorder: 'border-purple-400',
          icon: Bot,
          iconColor: 'text-purple-800'
        };
      case 'cipher':
      case 'vector':
        return {
          title: 'Vector / Syndicate',
          role: 'Cyber Rogue Infiltrator',
          bgHeader: 'bg-red-500 text-white',
          avatarBg: 'bg-red-100 border-red-600',
          bubbleBorder: 'border-red-500',
          icon: Skull,
          iconColor: 'text-red-700'
        };
      default:
        return {
          title: 'System Security',
          role: 'Microsoft Portal',
          bgHeader: 'bg-blue-400',
          avatarBg: 'bg-blue-100 border-blue-500',
          bubbleBorder: 'border-blue-400',
          icon: UserX,
          iconColor: 'text-blue-800'
        };
    }
  };

  const charConfig = getCharacterConfig(panel.character);
  const IconComp = charConfig.icon;

  const getSfxTagStyle = (color?: string) => {
    switch (color) {
      case 'red':
        return 'bg-red-500 text-white border-black';
      case 'green':
        return 'bg-emerald-400 text-black border-black';
      case 'purple':
        return 'bg-purple-400 text-white border-black';
      case 'blue':
        return 'bg-cyan-400 text-black border-black';
      default:
        return 'bg-yellow-400 text-black border-black';
    }
  };

  return (
    <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-5 sm:p-8 relative overflow-hidden my-4 transition-all">
      {/* Background Halftone pattern */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #000 2px, transparent 2.5px)`,
          backgroundSize: '16px 16px'
        }}
      />

      {/* Top Panel Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6 border-b-2 border-black pb-3">
        <div className="flex items-center gap-2">
          <span className="bg-black text-white font-black text-xs px-2.5 py-1 rounded-md uppercase tracking-wider">
            PANEL {panelIndex + 1} OF {totalPanels}
          </span>
          {panel.sfxTag && (
            <span className={`font-black text-xs sm:text-sm px-3 py-1 rounded-md border-2 uppercase tracking-wide transform -rotate-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${getSfxTagStyle(panel.sfxColor)}`}>
              💥 {panel.sfxTag}
            </span>
          )}
        </div>

        <button 
          onClick={() => playSound('sfx')}
          className="flex items-center gap-1 text-xs font-black uppercase bg-slate-100 hover:bg-slate-200 border-2 border-black px-2.5 py-1 rounded-lg shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>AUDIO SFX</span>
        </button>
      </div>

      {/* Comic Scene Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Character Avatar Box */}
        <div className="md:col-span-4 flex flex-col items-center text-center bg-slate-50 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className={`w-24 h-24 rounded-2xl border-3 flex items-center justify-center mb-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transform hover:scale-105 transition-transform ${charConfig.avatarBg}`}>
            <IconComp className={`w-14 h-14 ${charConfig.iconColor} stroke-[2.5]`} />
          </div>
          <span className={`font-black text-sm px-3 py-1 rounded-md border-2 border-black uppercase shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${charConfig.bgHeader}`}>
            {charConfig.title}
          </span>
          <p className="text-xs font-bold text-gray-600 mt-1 uppercase tracking-wide">
            {charConfig.role}
          </p>
        </div>

        {/* Speech Bubble Box */}
        <div className="md:col-span-8 relative">
          {/* Comic Speech Bubble Arrow for Desktop */}
          <div className="hidden md:block absolute -left-3 top-8 w-6 h-6 bg-amber-50 border-l-3 border-b-3 border-black transform rotate-45 z-20" />
          {/* Comic Speech Bubble Arrow for Mobile */}
          <div className="md:hidden absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-amber-50 border-t-3 border-l-3 border-black transform rotate-45 z-20" />

          <div className="bg-amber-50/60 border-3 border-black p-5 sm:p-6 rounded-2xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] relative z-10">
            <p className="font-extrabold text-base sm:text-lg text-black leading-relaxed">
              "{panel.dialogue}"
            </p>

            {/* Visual Description Prompt Box */}
            {panel.visualPromptDescription && (
              <div className="mt-4 bg-white/80 border-2 border-dashed border-black p-3 rounded-xl text-xs font-bold text-slate-700 italic flex items-start gap-2">
                <span className="text-base">🎨</span>
                <span>Scene Layout: {panel.visualPromptDescription}</span>
              </div>
            )}
          </div>

          {/* Exam Tip Box */}
          {panel.examTip && (
            <div className="mt-4 bg-yellow-300 border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-start gap-3 transform rotate-0.5">
              <Lightbulb className="w-6 h-6 text-black shrink-0 mt-0.5" />
              <div>
                <span className="font-black text-xs uppercase bg-black text-yellow-300 px-2 py-0.5 rounded">
                  KEY SC-900 EXAM NUGGET
                </span>
                <p className="text-xs sm:text-sm font-extrabold text-black mt-1">
                  {panel.examTip}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Panel Navigation Buttons */}
      <div className="flex items-center justify-between gap-2 mt-8 pt-4 border-t-2 border-black">
        <button
          onClick={() => {
            playSound('page');
            onPrev();
          }}
          disabled={panelIndex === 0}
          className="px-3.5 py-2.5 min-h-[44px] bg-slate-200 hover:bg-slate-300 disabled:opacity-40 text-black font-black text-xs sm:text-sm uppercase border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-transform shrink-0"
        >
          ← PREV PANEL
        </button>

        <span className="font-black text-xs text-black uppercase tracking-wider hidden md:inline text-center">
          USE ARROWS OR BUTTONS TO NAVIGATE STORY
        </span>

        <button
          onClick={() => {
            playSound('page');
            onNext();
          }}
          className="px-4 py-2.5 min-h-[44px] bg-cyan-400 hover:bg-cyan-300 text-black font-black text-xs sm:text-sm uppercase border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-transform flex items-center gap-1.5 shrink-0"
        >
          <span>{panelIndex === totalPanels - 1 ? 'LAB / QUIZ' : 'NEXT PANEL'}</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
};
