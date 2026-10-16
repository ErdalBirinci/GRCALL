import React from 'react';
import { StoryPanelData } from '../types';
import { CHARACTERS } from '../data/characters';
import { GlossaryText } from './GlossaryText';

interface StoryPanelProps {
  panel: StoryPanelData;
  panelIndex: number;
  totalPanels: number;
}

export const StoryPanel: React.FC<StoryPanelProps> = ({ panel, panelIndex, totalPanels }) => {
  return (
    <div className={`app-border app-shadow-lg rounded-2xl p-4 sm:p-6 mb-6 ${panel.bgPattern || 'halftone-bg'} border-4 border-slate-900 transition-all duration-300 animate-page-turn relative overflow-hidden`}>
      
      {/* Story Page Corner Dog-Ear Fold Accent */}
      <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-12 h-12 bg-amber-200 border-b-2 border-l-2 border-slate-900 transform rotate-45 translate-x-6 -translate-y-6 app-shadow-sm opacity-90" />
      </div>

      {/* Panel Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-900 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <span className="bg-slate-900 text-amber-400 font-extrabold text-xs px-2.5 py-1 rounded app-border-sm uppercase font-mono">
            PANEL {panelIndex + 1} OF {totalPanels}
          </span>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">
            {panel.panelTitle}
          </h3>
        </div>
        {panel.panelSubtitle && (
          <span className="text-xs font-bold text-slate-600 bg-white/80 px-2 py-0.5 rounded app-border-sm">
            📍 {panel.panelSubtitle}
          </span>
        )}
      </div>

      {/* Dialogue Panels */}
      <div className="space-y-4">
        {panel.dialogues.map((dialogue) => {
          const char = CHARACTERS[dialogue.characterId] || CHARACTERS.SYSTEM;
          const isPlayer = dialogue.characterId === 'CPO';

          return (
            <div
              key={dialogue.id}
              className={`flex items-start gap-3 sm:gap-4 ${isPlayer ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Character Avatar Box */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl app-border app-shadow-sm flex items-center justify-center text-2xl sm:text-3xl ${char.bgColor} ${char.accentBorder} relative`}
                >
                  {char.avatar}
                </div>
                <span className="text-[11px] font-extrabold text-slate-900 mt-1 max-w-[80px] text-center leading-tight">
                  {char.name.split(' ')[0]}
                </span>
                <span className="text-[9px] font-bold text-slate-500 text-center leading-none">
                  {char.id}
                </span>
              </div>

              {/* Dialogue Speech Bubble */}
              <div className={`flex-1 max-w-2xl relative ${isPlayer ? 'text-right' : 'text-left'}`}>
                
                {/* Sound Effect Badge (e.g., BOOM!, SDAIA AUDIT!) */}
                {dialogue.soundEffect && (
                  <div
                    className={`inline-block bg-rose-500 text-white font-black text-xs px-2.5 py-0.5 rounded-full app-border-sm app-shadow-sm uppercase tracking-wider mb-1 animate-pulse transform ${
                      isPlayer ? 'rotate-2 float-right' : '-rotate-2 float-left'
                    }`}
                  >
                    💥 {dialogue.soundEffect}
                  </div>
                )}

                <div className="clear-both"></div>

                <div
                  className={`p-3.5 sm:p-4 rounded-2xl app-border app-shadow-sm bg-white text-slate-900 text-sm sm:text-base leading-relaxed ${
                    isPlayer ? 'bg-emerald-50 border-emerald-950' : 'bg-white border-slate-900'
                  }`}
                >
                  <div className="font-black text-xs text-slate-600 mb-1 flex items-center justify-between">
                    <span>{char.name} ({char.title})</span>
                  </div>
                  <div className="font-medium text-slate-800">
                    <GlossaryText text={dialogue.text} />
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Learning Takeaway Box if available */}
      {panel.learningTakeaway && (
        <div className="mt-5 bg-amber-50 app-border border-amber-900 rounded-xl p-3.5 app-shadow-sm">
          <div className="flex items-center space-x-2 text-amber-900 font-black text-xs uppercase mb-1">
            <span>💡 KEY LEGAL TAKEAWAY</span>
            <span className="bg-amber-200 text-amber-950 px-2 py-0.5 rounded text-[10px] border border-amber-800">
              {panel.learningTakeaway.articleRef}
            </span>
          </div>
          <div className="text-xs sm:text-sm font-semibold text-amber-950">
            <GlossaryText text={panel.learningTakeaway.description} />
          </div>
        </div>
      )}

    </div>
  );
};
