import React from 'react';
import { CharacterId, CharacterExpression } from '../types';
import { CHARACTERS } from '../data/characters';
import { ShieldAlert, AlertTriangle, CheckCircle, MessageSquareQuote } from 'lucide-react';

interface CharacterDialogueProps {
  characterId: CharacterId;
  expression?: CharacterExpression;
  statement: string;
  actionCallout?: string;
  calloutBg?: string;
  mentorTip?: string;
  isObjection?: boolean;
}

export const CharacterDialogue: React.FC<CharacterDialogueProps> = ({
  characterId,
  statement,
  actionCallout,
  calloutBg = 'bg-rose-500 text-white',
  mentorTip,
  isObjection = false,
}) => {
  const char = CHARACTERS[characterId] || CHARACTERS.vance;

  // Character SVG Avatar / Visual Face Representation
  const renderAvatarGraphic = () => {
    switch (characterId) {
      case 'vance':
        return (
          <div className="w-16 h-16 rounded-2xl bg-rose-600 border-3 border-slate-950 flex flex-col items-center justify-center shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
            {/* Auditor Glasses & Suit */}
            <div className="absolute top-2 text-2xl font-black">🧐</div>
            <div className="absolute bottom-1 text-[10px] font-black uppercase text-rose-100 bg-rose-900 px-1 rounded">
              AUDITOR
            </div>
          </div>
        );
      case 'elena':
        return (
          <div className="w-16 h-16 rounded-2xl bg-blue-600 border-3 border-slate-950 flex flex-col items-center justify-center shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
            <div className="absolute top-2 text-2xl font-black">👩‍💼</div>
            <div className="absolute bottom-1 text-[10px] font-black uppercase text-blue-100 bg-blue-900 px-1 rounded">
              CISO
            </div>
          </div>
        );
      case 'dave':
        return (
          <div className="w-16 h-16 rounded-2xl bg-amber-500 border-3 border-slate-950 flex flex-col items-center justify-center shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
            <div className="absolute top-2 text-2xl font-black">👨‍💻</div>
            <div className="absolute bottom-1 text-[10px] font-black uppercase text-amber-950 bg-amber-300 px-1 rounded">
              DEVOPS
            </div>
          </div>
        );
      case 'maya':
        return (
          <div className="w-16 h-16 rounded-2xl bg-purple-600 border-3 border-slate-950 flex flex-col items-center justify-center shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
            <div className="absolute top-2 text-2xl font-black">👩‍⚖️</div>
            <div className="absolute bottom-1 text-[10px] font-black uppercase text-purple-100 bg-purple-900 px-1 rounded">
              LEGAL
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start my-4">
      {/* Character Portrait Box */}
      <div className="flex flex-row sm:flex-col items-center gap-2 sm:gap-1 shrink-0 bg-slate-100 sm:bg-transparent p-2 sm:p-0 rounded-xl border-2 sm:border-0 border-slate-950 w-full sm:w-auto">
        {renderAvatarGraphic()}
        <div className="text-left sm:text-center">
          <span className="text-xs font-black text-slate-950 block uppercase tracking-tight max-w-[120px] sm:max-w-[90px] leading-tight">
            {char.name}
          </span>
          <span className="text-[10px] font-bold text-slate-600 block max-w-[120px] sm:max-w-[90px] leading-tight mt-0.5">
            {char.role.split('(')[0]}
          </span>
        </div>
      </div>

      {/* Comic Speech Bubble */}
      <div className="flex-1 w-full relative">
        {/* Action Burst Callout Badge */}
        {actionCallout && (
          <div className={`mb-2 inline-flex items-center gap-1.5 px-3 py-1 font-black text-xs uppercase tracking-wider rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] -rotate-2 animate-bounce ${calloutBg}`}>
            {isObjection ? <ShieldAlert className="w-4 h-4" /> : <MessageSquareQuote className="w-4 h-4" />}
            <span>{actionCallout}</span>
          </div>
        )}

        <div
          className={`relative bg-white rounded-2xl p-4 md:p-5 border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] ${
            isObjection ? 'bg-rose-50 border-rose-900 ring-2 ring-rose-500' : ''
          }`}
        >
          {/* Speech Bubble Pointer */}
          <div className="hidden md:block absolute -left-3 top-6 w-0 h-0 border-t-8 border-t-transparent border-r-[12px] border-r-slate-950 border-b-8 border-b-transparent" />
          <div className="hidden md:block absolute -left-[9px] top-6 w-0 h-0 border-t-6 border-t-transparent border-r-[10px] border-r-white border-b-6 border-b-transparent" />

          {/* Dialogue Statement */}
          <p className="text-slate-950 text-base md:text-lg font-bold leading-relaxed tracking-wide">
            "{statement}"
          </p>

          {/* Mentor Tip Box (if provided) */}
          {mentorTip && (
            <div className="mt-3 p-3 bg-blue-50 border-2 border-blue-900 rounded-xl flex items-start gap-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <AlertTriangle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="text-xs text-blue-950 font-bold leading-snug">
                <span className="uppercase font-black text-blue-900 block mb-0.5">COMPLIANCE MENTOR TIP:</span>
                {mentorTip}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
