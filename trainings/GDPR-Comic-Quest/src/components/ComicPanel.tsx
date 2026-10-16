import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CharacterType, DialogNode } from '../types';
import { User, ShieldCheck, Briefcase, Terminal, BookOpen } from 'lucide-react';
import { HighlightedText } from './HighlightedText';

const TypewriterText: React.FC<{ text: string; delay?: number; onHover?: (term: { term: string; desc: string } | null) => void; isLegalMode?: boolean }> = ({ text, delay = 25, onHover, isLegalMode = true }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let i = 0;
    setDisplayedText(''); // reset for new text
    const intervalId = setInterval(() => {
      setDisplayedText(text.substring(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(intervalId);
      }
    }, delay);

    return () => clearInterval(intervalId);
  }, [text, delay]);

  return <HighlightedText text={displayedText} onHover={onHover} isLegalMode={isLegalMode} />;
};

interface ComicPanelProps {
  dialog: DialogNode;
  isActive: boolean;
  isLegalMode: boolean;
  onChoiceSelect?: (scoreChange: number, feedback: string, choiceText: string) => void;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({ dialog, isActive, isLegalMode, onChoiceSelect }) => {
  const [selectedChoiceIndex, setSelectedChoiceIndex] = useState<number | null>(null);
  const isRightAligned = dialog.character === 'dpo' || dialog.character === 'boss' || dialog.character === 'lawyer' || dialog.character === 'auditor';

  const getCharacterIcon = (type: CharacterType) => {
    switch (type) {
      case 'hero': return <User size={48} className="text-amber-600" />;
      case 'dpo': return <ShieldCheck size={48} className="text-emerald-600" />;
      case 'boss': return <Briefcase size={48} className="text-red-600" />;
      case 'hacker': return <Terminal size={48} className="text-purple-600" />;
      case 'narrator': return <BookOpen size={48} className="text-blue-600" />;
      case 'lawyer': return <Briefcase size={48} className="text-gray-600" />;
      case 'auditor': return <ShieldCheck size={48} className="text-blue-600" />;
    }
  };

  const getCharacterBg = (type: CharacterType) => {
    switch (type) {
      case 'hero': return 'bg-amber-200';
      case 'dpo': return 'bg-emerald-200';
      case 'boss': return 'bg-red-200';
      case 'hacker': return 'bg-purple-200';
      case 'narrator': return 'bg-blue-300';
      case 'lawyer': return 'bg-gray-300';
      case 'auditor': return 'bg-blue-200';
    }
  };

  if (!isActive) return null;

  const handleChoiceClick = (index: number) => {
    if (selectedChoiceIndex !== null) return; // Already selected
    setSelectedChoiceIndex(index);
    if (onChoiceSelect && dialog.choices) {
      const choice = dialog.choices[index];
      onChoiceSelect(choice.scoreChange, choice.feedback, choice.text);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100, rotate: 2 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -100, rotate: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className={`w-full max-w-3xl mx-auto comic-border flex flex-col relative overflow-hidden ${dialog.character === 'narrator' ? 'bg-[#FF6600] text-white p-6' : 'bg-white p-6'}`}
    >
      {dialog.character === 'narrator' ? (
        <div className="flex flex-col">
          <h2 className="impact-text text-4xl mb-2 text-black drop-shadow-[2px_2px_0_#FFF100]">NARRATOR</h2>
          <p className="font-sans font-bold text-xl leading-snug"><TypewriterText text={dialog.text} isLegalMode={isLegalMode} /></p>
        </div>
      ) : (
        <>
          <div className="absolute top-0 right-0 bg-[#FF6600] text-white px-4 py-1 impact-text text-sm z-10">PANEL UPDATE</div>
          <div className={`flex-1 flex flex-col justify-center ${isRightAligned ? 'items-end' : 'items-start'} pt-4`}>
            <div className={`speech-bubble p-6 mb-8 w-full md:w-[85%] ${isRightAligned ? 'speech-bubble-right' : ''}`}>
              <p className="text-xl font-bold leading-tight text-black">"<TypewriterText text={dialog.text} isLegalMode={isLegalMode} />"</p>
            </div>
            <div className={`flex items-center gap-4 ${isRightAligned ? 'flex-row-reverse text-right' : ''}`}>
              <div className={`w-24 h-24 rounded-full border-4 border-black flex items-center justify-center overflow-hidden ${getCharacterBg(dialog.character)}`}>
                <div className="text-white font-bold text-5xl mt-2">{getCharacterIcon(dialog.character)}</div>
              </div>
              <div>
                <p className="font-black uppercase text-sm text-black">{dialog.speakerName}</p>
                <p className="italic text-xs text-gray-600 font-bold uppercase tracking-tighter">Status: {dialog.expression ? dialog.expression.toUpperCase() : 'ACTIVE'}</p>
              </div>
            </div>

            {dialog.choices && dialog.choices.length > 0 && (
              <div className="w-full mt-6 space-y-3 bg-gray-50 border-4 border-black p-4">
                <div className="bg-black text-white p-2 impact-text text-center text-xl mb-2">THE CRITICAL CHOICE</div>
                {dialog.choices.map((choice, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = selectedChoiceIndex === idx;
                  let btnClass = "bg-white hover:bg-yellow-100";
                  if (selectedChoiceIndex !== null) {
                    if (isSelected) {
                      btnClass = choice.isCorrect ? "bg-green-500 text-white" : "bg-red-500 text-white";
                    } else {
                      btnClass = "bg-gray-200 opacity-50 cursor-not-allowed";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleChoiceClick(idx)}
                      disabled={selectedChoiceIndex !== null}
                      className={`w-full border-4 border-black p-4 text-left group flex items-center gap-4 transition-colors ${btnClass}`}
                    >
                      <div className={`w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-black shrink-0 ${isSelected ? 'bg-black text-white border-white' : 'group-hover:bg-[#FF6600] bg-white text-black'}`}>
                        {letter}
                      </div>
                      <span className="font-bold text-lg">
                        <HighlightedText text={choice.text} isLegalMode={isLegalMode} />
                      </span>
                    </button>
                  );
                })}
                {selectedChoiceIndex !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-4 p-4 border-4 border-black ${dialog.choices[selectedChoiceIndex].isCorrect ? 'bg-green-100' : 'bg-red-100'}`}
                  >
                    <p className="font-sans font-bold text-black">
                      <HighlightedText text={dialog.choices[selectedChoiceIndex].feedback} isLegalMode={isLegalMode} />
                    </p>
                  </motion.div>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </motion.div>
  );
};
