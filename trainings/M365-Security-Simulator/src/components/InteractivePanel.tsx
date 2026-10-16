import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { motion, useAnimation } from 'motion/react';
import { PanelData, Choice } from '../types';
import { parseGlossaryText } from '../glossary';

interface InteractivePanelProps {
  data: PanelData;
  onComplete: (isCorrect: boolean, nextPanelId?: string, choiceText?: string) => void;
  color: string;
  onTermClick?: (term: string, definition: string) => void;
  expertMode?: boolean;
  onUnlockSecret?: (id: string, name: string) => void;
}

export const InteractivePanel: React.FC<InteractivePanelProps> = ({ data, onComplete, color, onTermClick, expertMode, onUnlockSecret }) => {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [shuffledChoices, setShuffledChoices] = useState<Choice[]>([]);
  const controls = useAnimation();

  // @ts-ignore
  const IconComponent = data.imageIcon && Icons[data.imageIcon] ? Icons[data.imageIcon] : Icons.HelpCircle;

  useEffect(() => {
    // Shuffle choices on mount or when data.id changes
    if (data.choices) {
      const choicesCopy = [...data.choices];
      for (let i = choicesCopy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [choicesCopy[i], choicesCopy[j]] = [choicesCopy[j], choicesCopy[i]];
      }
      setShuffledChoices(choicesCopy);
    } else {
      setShuffledChoices([]);
    }
    
    // Reset state for new panel
    setSelectedChoice(null);
    setShowFeedback(false);

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [data.id]);

  const handleNarrate = () => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      } else {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(data.content);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
      }
    }
  };

  const handleSelect = async (choiceId: string) => {
    if (showFeedback) return;
    setSelectedChoice(choiceId);
    setShowFeedback(true);
    
    const choice = data.choices?.find(c => c.id === choiceId);
    if (choice && !choice.isCorrect) {
      await controls.start({
        x: [0, -15, 15, -10, 10, -5, 5, 0],
        transition: { duration: 0.4, ease: "easeInOut" }
      });
    }
  };

  const handleNext = () => {
    if (!selectedChoice) return;
    const choice = data.choices?.find(c => c.id === selectedChoice);
    if (choice) {
      onComplete(choice.isCorrect, choice.nextPanelId, choice.text);
    }
  };

  const getChoiceClass = (choice: Choice) => {
    if (!showFeedback) {
      return selectedChoice === choice.id ? 'bg-gray-800 text-white' : 'bg-white hover:bg-gray-100';
    }
    if (choice.isCorrect) {
      return 'bg-[#7FBA00] text-black';
    }
    if (selectedChoice === choice.id && !choice.isCorrect) {
      return 'bg-[#F25022] text-white';
    }
    return 'bg-gray-200 opacity-50';
  };

  const selectedChoiceData = data.choices?.find(c => c.id === selectedChoice);

  return (
    <motion.div 
      animate={controls}
      className={`bg-white border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full max-w-4xl mx-auto flex flex-col md:flex-row relative`}
      role="region"
      aria-label="Interactive Scenario"
    >
      <div className="absolute -top-4 -left-4 bg-black text-white px-4 py-1 font-black skew-x-[-12deg] z-10 uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-2 border-black text-sm" aria-hidden="true">
        {data.type === 'quiz' ? 'KNOWLEDGE CHECK' : data.title || 'TACTICAL SCENARIO'}
      </div>

       {/* Character/Icon Side */}
       {data.character && (
         <div className={`md:w-1/3 flex flex-col items-center justify-center p-6 border-b-4 md:border-b-0 md:border-r-4 border-black bg-gray-800 text-white`}>
           <IconComponent size={80} strokeWidth={2} className="mb-4" aria-hidden="true" />
           <h2 className="text-xl font-black uppercase italic tracking-wider text-center" aria-label={`Character: ${data.character}`}>{data.character}</h2>
         </div>
       )}

      {/* Content Side */}
      <div className={`${data.character ? 'md:w-2/3' : 'w-full'} p-8 flex flex-col bg-gray-50 bg-[radial-gradient(#ccc_1px,transparent_0)] bg-[length:12px_12px]`}>
        
        <div className="bg-white border-[3px] border-black p-4 mb-6 mt-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative">
          <button 
            onClick={handleNarrate}
            className="absolute -top-6 -right-2 p-2 bg-white border-2 border-black rounded-full hover:bg-gray-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-black z-20"
            aria-label={isSpeaking ? "Stop narration" : "Read dialogue aloud"}
            title={isSpeaking ? "Stop narration" : "Read dialogue aloud"}
          >
            {isSpeaking ? <Icons.VolumeX size={16} /> : <Icons.Volume2 size={16} />}
          </button>
          <div 
            className="text-sm md:text-base font-bold italic leading-relaxed"
            aria-live="polite"
            aria-atomic="true"
          >
            "{onTermClick ? parseGlossaryText(data.content, onTermClick, expertMode) : data.content}"
          </div>
          <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-b-[3px] border-r-[3px] border-black rotate-45" aria-hidden="true"></div>
        </div>

        {expertMode && data.expertInsight && (
          <div className="mb-6 p-4 border-[3px] border-purple-600 bg-purple-50 text-purple-900 shadow-[4px_4px_0px_0px_rgba(147,51,234,1)] relative">
            <div className="absolute -top-3 left-4 bg-purple-600 text-white px-2 py-1 text-xs font-black uppercase border-2 border-purple-900">
              Agent Tip
            </div>
            <p className="text-sm font-bold mt-2">
              {data.expertInsight}
            </p>
          </div>
        )}

        {data.secret && (
          <button 
            onClick={() => onUnlockSecret && onUnlockSecret(data.secret!.id, data.secret!.name)}
            className="group absolute top-4 right-4 text-gray-300 hover:text-black transition-colors p-1"
            title="Investigate..."
          >
            <Icons.Search size={20} className="group-hover:animate-bounce" />
          </button>
        )}

        <div className="grid grid-cols-1 gap-3 flex-grow" role="group" aria-label="Scenario Choices">
          {shuffledChoices.map((choice) => (
            <button
              key={choice.id}
              onClick={() => handleSelect(choice.id)}
              disabled={showFeedback}
              className={`w-full text-left p-3 border-[3px] border-black font-black uppercase text-xs md:text-sm transition-colors shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] focus:ring-4 focus:ring-black focus:outline-none disabled:cursor-not-allowed ${getChoiceClass(choice)}`}
              aria-label={choice.text}
              aria-pressed={selectedChoice === choice.id}
            >
              {choice.text}
            </button>
          ))}
        </div>

        {showFeedback && selectedChoiceData && (
          <div 
            className={`mt-6 p-4 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold ${selectedChoiceData.isCorrect ? 'bg-[#7FBA00] text-black' : 'bg-[#F25022] text-white'}`}
            role="alert"
            aria-live="assertive"
          >
            <div className="flex items-center mb-2">
              {selectedChoiceData.isCorrect ? (
                <Icons.CheckCircle className="mr-2" size={24} aria-hidden="true" />
              ) : (
                <Icons.AlertTriangle className="mr-2" size={24} aria-hidden="true" />
              )}
              <span className="uppercase font-black">{selectedChoiceData.isCorrect ? 'MISSION SUCCESS' : 'SYSTEM COMPROMISED'}</span>
            </div>
            
            {selectedChoiceData.isCorrect ? (
              <p className="text-sm">{selectedChoiceData.feedback}</p>
            ) : (
              <div className="mt-3 bg-white text-black border-[2px] border-black p-3 flex items-start gap-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)]">
                <div className="bg-gray-800 text-white p-2 border-2 border-black flex-shrink-0">
                  <IconComponent size={24} />
                </div>
                <div>
                  <div className="text-xs font-black uppercase text-[#F25022] mb-1">{data.character || 'Agent'} Intervention:</div>
                  <p className="text-sm italic">"{selectedChoiceData.feedback}"</p>
                </div>
              </div>
            )}
          </div>
        )}

        {showFeedback && (
          <div className="flex justify-end mt-6">
            <button
              onClick={handleNext}
              className="comic-border-btn bg-[#FFB900] text-black px-8 py-2 font-black uppercase text-sm hover:bg-yellow-400 focus:ring-4 focus:ring-black focus:outline-none"
              aria-label="Continue to next panel"
            >
              CONTINUE &gt;
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};
