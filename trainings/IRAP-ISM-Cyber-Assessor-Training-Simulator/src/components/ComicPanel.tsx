import React from 'react';
import { ComicPanel as ComicPanelType, Character } from '../types';
import { CHARACTERS } from '../data/charactersData';
import { ShieldAlert, FileCheck2, Building2, Skull, CheckCircle, AlertTriangle, ExternalLink, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ComicPanelProps {
  panel: ComicPanelType;
  selectedChoiceId?: string;
  onSelectChoice: (choiceId: string, scoreDelta: number, isCorrect: boolean) => void;
  onOpenIsmModal?: (ismId: string) => void;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({
  panel,
  selectedChoiceId,
  onSelectChoice,
  onOpenIsmModal
}) => {
  const character: Character = CHARACTERS.find(c => c.id === panel.avatarId) || CHARACTERS[0];

  const renderAvatarIcon = (avatarId?: string) => {
    switch (avatarId) {
      case 'maya':
        return <ShieldAlert className="w-10 h-10 text-cyan-600" />;
      case 'jack':
        return <FileCheck2 className="w-10 h-10 text-amber-600" />;
      case 'vance':
        return <Building2 className="w-10 h-10 text-blue-600" />;
      case 'shadow':
        return <Skull className="w-10 h-10 text-rose-600" />;
      default:
        return <ShieldAlert className="w-10 h-10 text-slate-700" />;
    }
  };

  const selectedChoice = panel.choices?.find(c => c.id === selectedChoiceId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white comic-border-lg rounded-2xl p-4 md:p-6 mb-6 shadow-xl relative overflow-hidden"
    >
      {/* Top Comic Context Tag */}
      {panel.contextBox && (
        <div className="inline-block bg-amber-400 text-slate-900 font-extrabold text-xs md:text-sm uppercase tracking-wider px-3 py-1 comic-border rounded-md mb-4 shadow-sm">
          📍 {panel.contextBox}
        </div>
      )}

      {/* Sound Effect Pop Overlay */}
      {panel.soundEffect && (
        <div className="absolute top-3 right-4 transform rotate-6 bg-rose-500 text-white font-black text-xs md:text-base px-3 py-1 rounded-lg border-2 border-slate-900 shadow-[3px_3px_0px_#000] z-10 animate-bounce">
          ⚡ {panel.soundEffect}
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-5 items-start">
        {/* Character Avatar Box */}
        <div className="flex flex-row md:flex-col items-center gap-3 min-w-[140px] bg-slate-50 p-3 rounded-xl border-2 border-slate-900 text-center">
          <div className="w-16 h-16 rounded-full bg-white border-2 border-slate-900 flex items-center justify-center shadow-inner">
            {renderAvatarIcon(panel.avatarId)}
          </div>
          <div className="text-left md:text-center">
            <h4 className="font-extrabold text-slate-900 text-sm">{panel.speaker}</h4>
            <p className="text-xs font-semibold text-slate-500">{panel.speakerRole}</p>
            <span className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${character.color}`}>
              {character.badge}
            </span>
          </div>
        </div>

        {/* Speech Bubble Main Content */}
        <div className="flex-1 w-full">
          <div className="bg-slate-50 border-2 border-slate-900 rounded-2xl p-4 md:p-5 relative shadow-[4px_4px_0px_#1e293b] mb-4">
            <p className="text-slate-800 font-medium text-base md:text-lg leading-relaxed">
              "{panel.dialogue}"
            </p>
          </div>

          {/* Key Takeaway Banner */}
          {panel.keyTakeaway && (
            <div className="bg-cyan-50 border-l-4 border-cyan-500 p-3 rounded-r-lg text-xs md:text-sm text-cyan-900 font-semibold mb-4 flex items-start gap-2">
              <span className="text-cyan-600 font-bold">💡 KEY LESSON:</span>
              <span>{panel.keyTakeaway}</span>
            </div>
          )}

          {/* ISM Reference Badge */}
          {panel.ismReferenceId && (
            <div className="mb-4">
              <button
                onClick={() => onOpenIsmModal && onOpenIsmModal(panel.ismReferenceId!)}
                className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs px-3 py-1.5 rounded-lg border border-slate-700 shadow-sm transition-colors cursor-pointer"
              >
                <span>📜 ISM Ref: {panel.ismReferenceId}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Interactive Comic Choices */}
          {panel.choices && panel.choices.length > 0 && (
            <div className="space-y-3 mt-4 pt-3 border-t-2 border-dashed border-slate-200">
              <h5 className="font-extrabold text-slate-900 text-sm flex items-center gap-2 uppercase tracking-wide">
                <HelpCircle className="w-4 h-4 text-amber-500" />
                Make Your Assessor Decision:
              </h5>

              <div className="grid grid-cols-1 gap-3">
                {panel.choices.map((choice) => {
                  const isSelected = selectedChoiceId === choice.id;

                  return (
                    <button
                      key={choice.id}
                      onClick={() => onSelectChoice(choice.id, choice.scoreDelta, choice.isCorrect)}
                      className={`w-full text-left p-3 md:p-4 rounded-xl border-2 transition-all cursor-pointer font-medium text-sm md:text-base flex items-start gap-3 ${
                        isSelected
                          ? choice.isCorrect
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-950 shadow-[3px_3px_0px_#059669]'
                            : 'bg-rose-50 border-rose-600 text-rose-950 shadow-[3px_3px_0px_#e11d48]'
                          : 'bg-white border-slate-900 hover:bg-amber-50 hover:border-amber-500 text-slate-800 shadow-[2px_2px_0px_#0f172a]'
                      }`}
                    >
                      <div className="mt-0.5">
                        {isSelected ? (
                          choice.isCorrect ? (
                            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                          ) : (
                            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                          )
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-slate-900 flex items-center justify-center font-bold text-xs text-slate-700 shrink-0">
                            ?
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <span>{choice.text}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Feedback outcome display */}
              {selectedChoice && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-4 rounded-xl border-2 mt-3 text-sm ${
                    selectedChoice.isCorrect
                      ? 'bg-emerald-100 border-emerald-600 text-emerald-900'
                      : 'bg-rose-100 border-rose-600 text-rose-900'
                  }`}
                >
                  <div className="flex items-center gap-2 font-black text-base mb-1">
                    {selectedChoice.isCorrect ? '🎉 EXCELLENT DECISION!' : '❌ AUDIT DEFECT IDENTIFIED!'}
                  </div>
                  <p className="font-semibold mb-1">{selectedChoice.outcomeText}</p>
                  <p className="text-xs opacity-90">{selectedChoice.explanation}</p>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
