import React, { useState } from 'react';
import { ComicPanelData, ChoiceOption } from '../types';
import { CHARACTERS } from '../data/characters';
import { soundEffects } from '../utils/soundEffects';
import { speechManager } from '../utils/speechSynthesis';
import { CheckCircle2, AlertTriangle, XCircle, Shield, Award, ArrowRight, Lightbulb, BookOpen, Volume2 } from 'lucide-react';

interface ComicPanelProps {
  panel: ComicPanelData;
  panelIndex: number;
  totalPanels: number;
  selectedChoiceId?: string;
  onMakeChoice: (panelId: string, choice: ChoiceOption) => void;
  onNextPanel?: () => void;
  onPrevPanel?: () => void;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({
  panel,
  panelIndex,
  totalPanels,
  selectedChoiceId,
  onMakeChoice,
  onNextPanel,
  onPrevPanel
}) => {
  const character = CHARACTERS[panel.characterId] || CHARACTERS.maya;
  const [activeVerdict, setActiveVerdict] = useState<ChoiceOption | null>(
    panel.options?.find(o => o.id === selectedChoiceId) || null
  );

  const handleSelectOption = (option: ChoiceOption) => {
    if (option.pipedaVerdict === 'correct') {
      soundEffects.playSuccess();
    } else {
      soundEffects.playViolation();
    }
    setActiveVerdict(option);
    onMakeChoice(panel.id, option);
  };

  return (
    <div className="bg-white border-4 border-black rounded-2xl p-4 md:p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden my-6 transition-all">
      
      {/* Comic Halftone Background Accent */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)',
          backgroundSize: '12px 12px'
        }}
      />

      {/* Header Bar of Comic Panel */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="bg-yellow-400 text-black border-2 border-black font-black text-xs px-2.5 py-1 rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase tracking-wider">
            {panel.panelTitle || `PANEL ${panelIndex + 1} / ${totalPanels}`}
          </span>
          {panel.sfx && (
            <span className="bg-pink-500 text-white font-black text-xs px-2 py-0.5 rounded border-2 border-black transform -rotate-3 animate-pulse shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase tracking-widest">
              {panel.sfx}
            </span>
          )}
        </div>
        <div className="text-xs font-mono font-bold text-gray-600">
          PIPEDA CHAPTER SCENARIO
        </div>
      </div>

      {/* Main Comic Frame Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start relative z-10">
        
        {/* Character Avatar Box */}
        <div className="md:col-span-4 flex flex-col items-center text-center bg-amber-50 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-2 ${character.avatarBg}`}>
            {character.avatarEmoji}
          </div>
          <h3 className="font-extrabold text-base text-black">{character.name}</h3>
          <p className="text-xs font-bold text-gray-700 mb-2">{character.role}</p>
          <p className="text-[11px] italic bg-white p-2 border border-black rounded text-gray-800 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
            "{character.quote}"
          </p>
        </div>

        {/* Speech Bubble & Panel Narrative */}
        <div className="md:col-span-8 flex flex-col gap-4">
          
          {/* Speech Bubble with Comic Tail */}
          <div className="relative bg-white border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="hidden md:block absolute -left-3 top-8 w-0 h-0 border-t-[10px] border-t-transparent border-r-[14px] border-r-black border-b-[10px] border-b-transparent" />
            <div className="hidden md:block absolute -left-2 top-8 w-0 h-0 border-t-[8px] border-t-transparent border-r-[12px] border-r-white border-b-[8px] border-b-transparent" />
            
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm md:text-base font-medium text-black leading-relaxed flex-1">
                {panel.dialogue}
              </p>

              <button
                onClick={() => {
                  soundEffects.playPop();
                  speechManager.speak(`${character.name} says: ${panel.dialogue}`);
                }}
                className="bg-yellow-300 hover:bg-yellow-400 border-2 border-black p-1.5 rounded-lg text-black shrink-0 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                title="Read Dialogue Aloud"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Context Legal Note */}
          {panel.contextNote && (
            <div className="bg-cyan-50 border-2 border-black p-3 rounded-xl flex items-start gap-2 text-xs font-semibold text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-black font-extrabold uppercase tracking-wide">
                  PIPEDA Context Note:
                </strong>
                {panel.contextNote}
              </div>
            </div>
          )}

          {/* Interactive Choices Options */}
          {panel.options && panel.options.length > 0 && (
            <div className="mt-2 space-y-3">
              <h4 className="font-black text-xs uppercase tracking-widest text-black bg-yellow-300 inline-block px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                MAKE YOUR CPO DECISION:
              </h4>

              <div className="space-y-3">
                {panel.options.map((option) => {
                  const isSelected = activeVerdict?.id === option.id;
                  let btnBg = "bg-white hover:bg-yellow-50 text-black";
                  if (isSelected) {
                    btnBg = option.pipedaVerdict === 'correct' 
                      ? "bg-emerald-200 text-black border-emerald-700" 
                      : "bg-rose-200 text-black border-rose-700";
                  }

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleSelectOption(option)}
                      className={`w-full text-left p-4 rounded-xl border-3 border-black font-bold text-xs sm:text-sm transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 ${btnBg}`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="bg-black text-yellow-300 px-2 py-0.5 rounded text-xs font-mono font-black shrink-0">
                          {option.id.includes('a') ? 'DECISION A' : 'DECISION B'}
                        </span>
                        <span className="flex-1">{option.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* PIPEDA Verdict Card & OPC Breakdown Modal/Box */}
          {activeVerdict && (
            <div className={`mt-4 border-3 border-black p-5 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${
              activeVerdict.pipedaVerdict === 'correct' ? 'bg-emerald-100' : 'bg-rose-100'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                {activeVerdict.pipedaVerdict === 'correct' ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-700 shrink-0" />
                )}
                <h4 className="font-extrabold text-base uppercase tracking-wide text-black">
                  {activeVerdict.consequenceText}
                </h4>
              </div>

              <div className="bg-white border-2 border-black p-3 rounded-xl mb-3 space-y-1 text-xs">
                <p className="font-semibold text-black">
                  <strong className="text-gray-900 font-extrabold">Legal Explanation: </strong>
                  {activeVerdict.explanation}
                </p>
                <p className="text-gray-700">
                  <strong className="font-extrabold text-black">PIPEDA Principle: </strong>
                  {activeVerdict.pipedaPrinciple}
                </p>
                {activeVerdict.sectionRef && (
                  <p className="text-gray-700">
                    <strong className="font-extrabold text-black">Statutory Section: </strong>
                    <span className="font-mono bg-yellow-200 px-1 py-0.5 rounded border border-black text-black">
                      {activeVerdict.sectionRef}
                    </span>
                  </p>
                )}
              </div>

              <div className="bg-amber-100 border-2 border-black p-3 rounded-xl flex items-start gap-2 text-xs">
                <Shield className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-black text-black">OPC INSPECTOR TIP:</strong>
                  {activeVerdict.opcTip}
                </div>
              </div>
            </div>
          )}

          {/* Panel Page Navigation Controls */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t-2 border-black">
            {onPrevPanel ? (
              <button
                onClick={() => {
                  soundEffects.playPageFlip();
                  onPrevPanel();
                }}
                className="bg-gray-100 hover:bg-gray-200 border-2 border-black px-3 py-1.5 rounded-lg text-xs font-bold text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                ← Previous Panel
              </button>
            ) : <div />}

            {onNextPanel && (
              <button
                onClick={() => {
                  soundEffects.playPageFlip();
                  onNextPanel();
                }}
                className="bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-black px-4 py-2 rounded-xl text-xs font-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1 active:translate-x-0.5 active:translate-y-0.5"
              >
                <span>Next Panel</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
