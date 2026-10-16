import React from 'react';
import { ComicPanelData } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { playComicPop, playZapSound } from '../utils/audio';

interface ComicPanelProps {
  panel: ComicPanelData;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({ panel }) => {
  const bgStyles = {
    yellow: 'bg-amber-300 border-black',
    cyan: 'bg-cyan-300 border-black',
    rose: 'bg-rose-300 border-black',
    slate: 'bg-slate-200 border-black',
    emerald: 'bg-emerald-300 border-black',
  }[panel.bgStyle || 'yellow'];

  return (
    <div
      className={`relative p-5 md:p-6 rounded-2xl border-4 ${bgStyles} shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] my-6 transition-all`}
    >
      {/* Halftone / Comic Strip Header */}
      {panel.title && (
        <div className="inline-block bg-black text-amber-400 font-black text-xs md:text-sm uppercase tracking-widest px-3 py-1 rounded border-2 border-black mb-4 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
          {panel.title}
        </div>
      )}

      {/* Dialogues */}
      <div className="space-y-6">
        {panel.dialogues.map((dlg, idx) => {
          const isNova = dlg.characterId === 'nova';
          return (
            <div
              key={idx}
              className={`flex flex-col sm:flex-row items-start gap-4 ${
                isNova ? 'sm:flex-row-reverse' : ''
              }`}
            >
              <CharacterAvatar characterId={dlg.characterId} size="md" showLabel />

              {/* Speech Bubble */}
              <div className="relative flex-1">
                {/* Sound Effect Action Tag */}
                {dlg.soundEffect && (
                  <div
                    onClick={() => {
                      if (dlg.soundEffect?.includes('ZAP')) playZapSound();
                      else playComicPop();
                    }}
                    className={`absolute -top-4 ${
                      isNova ? '-left-2 rotate-[-6deg]' : '-right-2 rotate-[6deg]'
                    } z-10 cursor-pointer select-none bg-rose-500 text-yellow-300 font-black text-xs uppercase px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform`}
                  >
                    💥 {dlg.soundEffect}
                  </div>
                )}

                <div
                  className={`relative p-4 md:p-5 rounded-2xl border-3 border-black bg-white text-black font-medium text-sm md:text-base leading-relaxed shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}
                >
                  <p className="font-sans text-gray-900">{dlg.text}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Key Takeaway / Clause Highlight */}
      {panel.clauseHighlight && (
        <div className="mt-5 bg-black text-cyan-300 font-mono font-bold text-xs md:text-sm p-3 rounded-xl border-2 border-black flex items-center gap-2">
          <span className="text-amber-400 text-lg">⚡</span>
          <span>{panel.clauseHighlight}</span>
        </div>
      )}

      {panel.keyTakeaway && (
        <div className="mt-3 bg-amber-100 border-2 border-black p-3 rounded-xl text-black font-semibold text-xs md:text-sm flex items-start gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <span className="text-rose-500 font-bold text-base">💡 COMIC LESSON:</span>
          <span>{panel.keyTakeaway}</span>
        </div>
      )}
    </div>
  );
};
