import React from 'react';
import { ComicPanelData } from '../types';
import { ShieldAlert, Award, Bot, UserCheck, Briefcase, Zap } from 'lucide-react';

interface StoryPanelProps {
  panel: ComicPanelData;
  panelIndex: number;
  totalPanels: number;
}

export const StoryPanel: React.FC<StoryPanelProps> = ({ panel, panelIndex, totalPanels }) => {
  const getAvatarIcon = (type: string) => {
    switch (type) {
      case 'hero':
        return <ShieldAlert className="w-8 h-8 text-blue-600 animate-pulse" />;
      case 'villain':
        return <Bot className="w-8 h-8 text-red-600" />;
      case 'mentor':
        return <Award className="w-8 h-8 text-amber-600" />;
      case 'worker':
        return <UserCheck className="w-8 h-8 text-emerald-600" />;
      default:
        return <Briefcase className="w-8 h-8 text-purple-600" />;
    }
  };

  const getMoodBg = (mood: string) => {
    switch (mood) {
      case 'boardroom':
        return 'bg-amber-50/90 border-amber-300';
      case 'factory':
        return 'bg-stone-100/90 border-stone-300';
      case 'eco_lab':
        return 'bg-emerald-50/90 border-emerald-300';
      case 'community':
        return 'bg-sky-50/90 border-sky-300';
      default:
        return 'bg-white border-black';
    }
  };

  return (
    <div className={`relative p-6 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${getMoodBg(panel.backgroundMood)} transition-all duration-300 overflow-hidden`}>
      {/* Halftone dot overlay for story book aesthetic */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px]"></div>

      {/* Top bar of panel */}
      <div className="flex justify-between items-center mb-4 relative z-10">
        <div className="flex items-center space-x-3 bg-white px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <div className="p-1 rounded-lg bg-yellow-200 border border-black">
            {getAvatarIcon(panel.avatarType)}
          </div>
          <div>
            <h4 className="font-black text-sm text-gray-900">{panel.speaker}</h4>
            <p className="text-xs font-bold text-gray-600 uppercase tracking-wide">{panel.speakerRole}</p>
          </div>
        </div>

        <span className="text-xs font-black bg-black text-white px-3 py-1 rounded-full uppercase tracking-wider">
          Panel {panelIndex + 1} / {totalPanels}
        </span>
      </div>

      {/* Sound Effect Callout (POW! BAM! ZAP!) */}
      {panel.soundEffect && (
        <div className="absolute right-4 top-16 z-20 transform rotate-12 bg-yellow-400 text-black font-black text-2xl px-4 py-2 rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-bounce flex items-center space-x-1">
          <Zap className="w-6 h-6 fill-black" />
          <span>{panel.soundEffect}</span>
        </div>
      )}

      {/* Speech Bubble */}
      <div className="relative bg-white p-5 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mt-4 z-10">
        {/* Speech bubble tail */}
        <div className="absolute -top-3 left-8 w-6 h-6 bg-white border-t-3 border-l-3 border-black transform rotate-45"></div>
        <p className="text-lg font-bold text-gray-900 leading-snug font-sans">
          "{panel.dialogue}"
        </p>
      </div>
    </div>
  );
};
