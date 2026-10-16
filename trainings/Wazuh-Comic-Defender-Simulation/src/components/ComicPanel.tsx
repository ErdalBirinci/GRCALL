import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { PanelDef, Dialog, PanelChoice } from '../types';
import { CHARACTERS } from '../data/chapters';
import { TooltipText } from './TooltipText';

interface ComicPanelProps {
  panel: PanelDef;
  onChoiceSelect?: (difficultyModifier?: 'easy' | 'hard') => void;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({ panel, onChoiceSelect }) => {
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);

  // @ts-ignore
  const IconComponent = LucideIcons[panel.imageOrIcon] || LucideIcons.HelpCircle;

  const handleChoice = (choice: PanelChoice) => {
    setSelectedChoiceId(choice.id);
    if (onChoiceSelect) {
      onChoiceSelect(choice.difficultyModifier);
    }
  };

  const selectedChoice = panel.choices?.find(c => c.id === selectedChoiceId);
  const dialogsToRender = selectedChoice 
    ? [...panel.dialogs, ...selectedChoice.resultingDialog] 
    : panel.dialogs;

  const renderDialog = (dialog: Dialog, index: number) => {
    const char = CHARACTERS[dialog.characterId as keyof typeof CHARACTERS];
    // @ts-ignore
    const CharIcon = LucideIcons[char.icon] || LucideIcons.User;
    const isRight = dialog.position === 'right';
    const isCenter = dialog.position === 'center';

    return (
      <div key={`dialog-${index}`} className={`flex ${isRight ? 'flex-row-reverse' : 'flex-row'} ${isCenter ? 'flex-col items-center' : ''} items-start gap-4 flex-1 z-10`}>
        {/* Character Avatar */}
        <div className={`w-20 h-20 flex-shrink-0 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center ${char.color}`}>
          <CharIcon size={40} className="text-white" />
        </div>

        {/* Speech Bubble */}
        <div className="relative bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-w-[70%]">
          <p className="font-sans font-bold text-lg uppercase leading-tight"><TooltipText text={dialog.text} /></p>
          {/* Bubble Tail */}
          <div className={`absolute top-1/2 -mt-2 w-4 h-4 bg-white border-b-4 border-l-4 border-black transform ${isRight ? '-right-2 rotate-[225deg]' : '-left-2 rotate-45'} ${isCenter ? 'hidden' : ''}`}></div>
        </div>
      </div>
    );
  };

  return (
    <div className={`hover-pop relative flex flex-col items-center justify-center min-h-[300px] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 ${panel.bgColor} overflow-hidden`}>
      {/* Halftone dot pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>
      
      {panel.caption && (
        <div className="absolute top-0 left-0 bg-yellow-300 border-b-4 border-r-4 border-black px-3 py-1 font-bold font-sans uppercase text-sm z-10 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <TooltipText text={panel.caption} />
        </div>
      )}

      <div className="flex w-full items-center justify-around z-10 mt-8 gap-4 flex-wrap">
        {dialogsToRender.map(renderDialog)}
      </div>

      {panel.choices && !selectedChoiceId && (
        <div className="z-10 mt-8 flex flex-col md:flex-row gap-4 w-full max-w-2xl">
          {panel.choices.map(choice => (
            <button
              key={choice.id}
              onClick={() => handleChoice(choice)}
              className="hover-pop flex-1 bg-white border-4 border-black p-4 font-black uppercase text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-200"
            >
              <TooltipText text={choice.text} />
            </button>
          ))}
        </div>
      )}

      {/* Main Panel Icon Background */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-20 pointer-events-none z-0">
        <IconComponent size={200} />
      </div>
    </div>
  );
};
