import React from 'react';
import { CharacterAvatar } from './CharacterAvatar';
import { StoryPanelData, DialogueOption } from '../types';
import { Info, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface StoryPanelProps {
  panel: StoryPanelData;
  onSelectOption?: (option: DialogueOption) => void;
  selectedOptionId?: string | null;
  panelIndex: number;
  totalPanels: number;
}

export const StoryPanel: React.FC<StoryPanelProps> = ({
  panel,
  onSelectOption,
  selectedOptionId,
  panelIndex,
  totalPanels,
}) => {
  const selectedOption = panel.options?.find((o) => o.id === selectedOptionId);

  return (
    <div className="relative bg-amber-50/70 border-3 border-black rounded-2xl p-4 sm:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] my-4 overflow-hidden">
      {/* Halftone Dot Pattern Background Overlay */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#475569 1.5px, transparent 1.5px)',
          backgroundSize: '12px 12px',
        }}
      />

      {/* Header Panel Tag & Title */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-4 border-b-2 border-black/20 pb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-black text-amber-300 font-black text-xs px-2 py-0.5 rounded border border-black uppercase tracking-wider">
              PANEL {panelIndex + 1} OF {totalPanels}
            </span>
            <h3 className="font-black text-lg text-slate-900 tracking-tight leading-tight">
              {panel.title}
            </h3>
          </div>
          {panel.subtitle && (
            <p className="text-xs font-bold text-slate-600 mt-0.5">{panel.subtitle}</p>
          )}
        </div>

        {/* Dynamic Pop Badge Tag */}
        {panel.badgeTag && (
          <div
            className={`px-3 py-1 rounded-full font-black text-xs border-2 border-black uppercase tracking-wide shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] animate-bounce ${
              panel.badgeTag.color === 'red'
                ? 'bg-red-500 text-white'
                : panel.badgeTag.color === 'green'
                ? 'bg-emerald-500 text-white'
                : panel.badgeTag.color === 'purple'
                ? 'bg-purple-600 text-white'
                : panel.badgeTag.color === 'yellow'
                ? 'bg-yellow-300 text-black'
                : 'bg-blue-500 text-white'
            }`}
          >
            💥 {panel.badgeTag.text}
          </div>
        )}
      </div>

      {/* Narration Box if present */}
      {panel.narrationBox && (
        <div className="relative z-10 bg-yellow-200 border-2 border-black p-2.5 rounded-lg mb-4 text-xs font-bold text-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
          <span>{panel.narrationBox}</span>
        </div>
      )}

      {/* Main Dialogue Layout: Character Avatar + Speech Bubble */}
      <div className="relative z-10 flex flex-col sm:flex-row items-start gap-4 my-2">
        {/* Character Avatar */}
        <div className="shrink-0 self-center sm:self-start">
          <CharacterAvatar
            speakerId={panel.speakerId}
            mood={selectedOption ? selectedOption.responseDialogue.mood : panel.mood}
            size="lg"
            showBadge={true}
          />
        </div>

        {/* Speech Bubble Container */}
        <div className="flex-1 w-full">
          <div className="relative bg-white border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            {/* Speech bubble pointer arrow */}
            <div className="hidden sm:block absolute -left-3 top-6 w-0 h-0 border-y-8 border-y-transparent border-r-12 border-r-black" />
            <div className="hidden sm:block absolute -left-2 top-6.5 w-0 h-0 border-y-6 border-y-transparent border-r-10 border-r-white" />

            <p className="font-extrabold text-sm sm:text-base text-slate-900 leading-relaxed font-sans">
              "{panel.speechBubble}"
            </p>
          </div>

          {/* Legal Tip Box if panel has one */}
          {panel.legalTip && (
            <div className="mt-3 bg-blue-50 border-2 border-blue-600 rounded-xl p-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center gap-1.5 text-blue-900 font-black text-xs uppercase mb-1">
                <Info className="w-4 h-4 text-blue-600 shrink-0" />
                <span>PIPL LEGAL STATUTE REFERENCE: {panel.legalTip.article}</span>
              </div>
              <p className="text-xs font-semibold text-slate-700 leading-normal">
                {panel.legalTip.summary}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Choice Options if panel is a decision point */}
      {panel.options && panel.options.length > 0 && (
        <div className="relative z-10 mt-6 pt-4 border-t-2 border-dashed border-black/30">
          <h4 className="font-black text-xs uppercase text-slate-700 tracking-wider mb-3 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>EXECUTIVE COMPLIANCE CHOICE — WHAT ACTION SHOULD WE TAKE?</span>
          </h4>

          <div className="grid grid-cols-1 gap-3">
            {panel.options.map((option) => {
              const isSelected = selectedOptionId === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => onSelectOption && onSelectOption(option)}
                  className={`text-left p-3.5 rounded-xl border-3 border-black font-extrabold text-xs sm:text-sm transition-all duration-200 ${
                    isSelected
                      ? option.complianceImpact > 0
                        ? 'bg-emerald-100 border-emerald-700 shadow-[4px_4px_0px_0px_rgba(4,120,87,1)]'
                        : 'bg-red-100 border-red-700 shadow-[4px_4px_0px_0px_rgba(185,28,28,1)]'
                      : 'bg-white hover:bg-yellow-100 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-slate-900 leading-snug">{option.text}</span>
                    {isSelected && (
                      <span className="shrink-0">
                        {option.complianceImpact > 0 ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                        )}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Response & Legal Explanation Feedback after selection */}
          {selectedOption && (
            <div className="mt-4 animate-fadeIn">
              {/* Character Response Bubble */}
              <div className="bg-amber-100 border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] my-2">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-black text-xs uppercase tracking-wider text-slate-800">
                    RESPONSE FEEDBACK ({selectedOption.responseDialogue.legalReference || 'PIPL ANALYSIS'}):
                  </span>
                  <span
                    className={`font-black text-[10px] px-2 py-0.5 rounded border border-black ${
                      selectedOption.complianceImpact > 0
                        ? 'bg-emerald-500 text-white'
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {selectedOption.complianceImpact > 0 ? `+${selectedOption.complianceImpact} HEALTH` : `${selectedOption.complianceImpact} HEALTH`}
                  </span>
                </div>
                <p className="font-bold text-xs sm:text-sm text-slate-900 italic">
                  "{selectedOption.responseDialogue.text}"
                </p>
              </div>

              {/* Legal Explanation Card */}
              <div className="bg-white border-2 border-slate-900 p-3.5 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="font-black text-xs uppercase text-slate-900 block mb-1">
                  📚 LEGAL DEEP-DIVE:
                </span>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                  {selectedOption.explanation}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
