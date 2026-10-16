import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { PanelData } from '../types';
import { parseGlossaryText } from '../glossary';

interface ComicPanelProps {
  data: PanelData;
  onNext: (nextPanelId?: string, choiceText?: string) => void;
  color: string;
  onTermClick?: (term: string, definition: string) => void;
  expertMode?: boolean;
  onUnlockSecret?: (id: string, name: string) => void;
  onBookmark?: () => void;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({ data, onNext, color, onTermClick, expertMode, onUnlockSecret, onBookmark }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  // @ts-ignore
  const IconComponent = data.imageIcon && Icons[data.imageIcon] ? Icons[data.imageIcon] : Icons.HelpCircle;

  useEffect(() => {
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

  const getCharacterImage = () => {
    switch (data.character) {
      case 'Captain Security':
        return 'bg-[#00A4EF] text-white';
      case 'The Hacker':
        return 'bg-[#F25022] text-white';
      case 'SysAdmin Sam':
        return 'bg-[#7FBA00] text-white';
      default:
        return 'bg-gray-800 text-white';
    }
  };

  const getExpressionClass = () => {
    switch (data.expression) {
      case 'happy':
        return 'animate-bounce drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] text-yellow-200';
      case 'concerned':
        return 'rotate-[-5deg] opacity-80 scale-95 drop-shadow-[0_0_10px_rgba(0,0,0,0.5)] text-gray-300';
      case 'serious':
        return 'scale-110 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] brightness-75';
      case 'angry':
        return 'animate-pulse scale-105 rotate-[3deg] text-red-300 drop-shadow-[0_0_20px_rgba(255,0,0,0.8)]';
      default:
        return 'transition-transform duration-300';
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col xl:flex-row gap-6 items-start relative">
      <div 
        className={`bg-white border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full flex flex-col md:flex-row relative`}
        role="region"
        aria-label="Comic Panel"
      >
        <div className="absolute -top-4 -left-4 bg-black text-white px-4 py-1 font-black skew-x-[-12deg] z-10 uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-2 border-black text-sm" aria-hidden="true">
          {data.title || 'M365 TRANSMISSION'}
        </div>

        {/* Image/Character Side */}
        <div className={`md:w-1/3 flex flex-col items-center justify-center p-8 border-b-4 md:border-b-0 md:border-r-4 border-black overflow-hidden relative ${getCharacterImage()}`}>
          {data.expression === 'angry' && <div className="absolute inset-0 bg-red-900/30 animate-pulse mix-blend-multiply"></div>}
          <div className={`transition-all duration-300 flex flex-col items-center ${getExpressionClass()}`}>
            <IconComponent size={100} strokeWidth={2} className="mb-4" aria-hidden="true" />
            <h2 className="text-xl font-black uppercase italic tracking-wider text-center" aria-label={`Character: ${data.character}`}>{data.character}</h2>
          </div>
        </div>

        {/* Content/Dialogue Side */}
        <div className={`md:w-2/3 p-8 flex flex-col justify-between bg-gray-50 bg-[radial-gradient(#ccc_1px,transparent_0)] bg-[length:12px_12px]`}>
          <div className="flex justify-end w-full absolute top-4 right-4 z-20 gap-2">
            {onBookmark && (
              <button 
                onClick={onBookmark}
                className="group text-gray-400 hover:text-black transition-colors p-1"
                title="Bookmark Mission"
              >
                <Icons.Bookmark size={20} className="group-hover:fill-current" />
              </button>
            )}
            {data.secret && (
              <button 
                onClick={() => onUnlockSecret && onUnlockSecret(data.secret!.id, data.secret!.name)}
                className="group text-gray-400 hover:text-black transition-colors p-1"
                title="Investigate..."
              >
                <Icons.Search size={20} className="group-hover:animate-bounce" />
              </button>
            )}
          </div>
          <div className="my-6 relative">
            <button 
              onClick={handleNarrate}
              className="absolute -top-6 -right-2 p-2 bg-white border-2 border-black rounded-full hover:bg-gray-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-black z-20"
              aria-label={isSpeaking ? "Stop narration" : "Read dialogue aloud"}
              title={isSpeaking ? "Stop narration" : "Read dialogue aloud"}
            >
              {isSpeaking ? <Icons.VolumeX size={16} /> : <Icons.Volume2 size={16} />}
            </button>
            <div 
              className="speech-bubble text-base md:text-lg leading-relaxed text-black"
              aria-live="polite" 
              aria-atomic="true"
            >
              {onTermClick ? parseGlossaryText(data.content, onTermClick, expertMode) : data.content}
            </div>
          </div>

          {data.choices && data.choices.length > 0 ? (
            <div className="flex flex-col gap-3 mt-4" role="group" aria-label="Choices">
              {data.choices.map((choice) => (
                <button
                  key={choice.id}
                  onClick={() => onNext(choice.nextPanelId || data.nextPanelId, choice.text)}
                  className="w-full text-left p-3 border-[3px] border-black font-black uppercase text-xs md:text-sm transition-colors shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] bg-white hover:bg-gray-100"
                  aria-label={choice.text}
                >
                  {choice.text}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex justify-end mt-4">
              <button
                onClick={() => onNext(data.nextPanelId)}
                className="comic-border-btn bg-[#FFB900] text-black px-8 py-2 font-black uppercase text-sm hover:bg-yellow-400 focus:ring-4 focus:ring-black focus:outline-none"
                aria-label={data.type === 'conclusion' ? 'Finish Episode' : 'Proceed to next panel'}
              >
                {data.type === 'conclusion' ? 'FINISH EPISODE' : 'PROCEED >'}
              </button>
            </div>
          )}
        </div>
      </div>
      
      {expertMode && data.expertInsight && (
        <div className="xl:w-64 w-full flex-shrink-0 bg-[#F4F4F4] border-[4px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-4 relative animate-in slide-in-from-right-4 duration-300">
          <div className="absolute -top-4 -right-2 bg-purple-600 text-white px-3 py-1 font-black skew-x-[-12deg] z-10 uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] border-2 border-black text-xs flex items-center gap-1">
            <Icons.Lightbulb size={12} /> Deep Dive
          </div>
          <p className="text-sm font-bold mt-2 text-gray-800 leading-relaxed border-l-4 border-purple-600 pl-3">
            {data.expertInsight}
          </p>
        </div>
      )}
    </div>
  );
};
