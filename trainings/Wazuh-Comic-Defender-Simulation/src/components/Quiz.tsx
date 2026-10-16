import React, { useState } from 'react';
import { QuizTask } from '../types';
import { CheckCircle2, XCircle } from 'lucide-react';
import { TooltipText } from './TooltipText';

interface QuizProps {
  quiz: QuizTask;
  onSuccess: () => void;
  onError?: () => void;
}

export const Quiz: React.FC<QuizProps> = ({ quiz, onSuccess, onError }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleSelect = (id: string) => {
    if (showResult) return;
    setSelectedId(id);
    setShowResult(true);

    const isCorrect = quiz.options.find(o => o.id === id)?.isCorrect;
    if (isCorrect) {
      timeoutRef.current = setTimeout(() => {
        onSuccess();
      }, 3000);
    } else {
      onError?.();
    }
  };

  const selectedOption = quiz.options.find(o => o.id === selectedId);

  return (
    <div className="w-full max-w-4xl mx-auto border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 bg-white relative">
      <div className="absolute -top-4 -right-2 bg-[#FFD600] border-4 border-black px-2 py-1 rotate-3 font-black text-xs">
        POP QUIZ!
      </div>
      
      <p className="text-xl font-bold mb-8 uppercase tracking-tighter"><TooltipText text={quiz.question} /></p>

      <div className="space-y-4">
        {quiz.options.map((opt) => {
          const isSelected = selectedId === opt.id;
          let btnClass = "hover-pop w-full text-left p-4 border-4 border-black font-bold uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-[#00D1FF]";
          
          if (showResult && isSelected) {
            btnClass = opt.isCorrect 
              ? "w-full text-left p-4 border-4 border-black font-bold uppercase bg-[#00FF41] text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" 
              : "w-full text-left p-4 border-4 border-black font-bold uppercase bg-[#FF3E3E] text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]";
          } else if (showResult && opt.isCorrect) {
             btnClass = "w-full text-left p-4 border-4 border-black font-bold uppercase bg-green-200 text-black";
          } else if (showResult) {
             btnClass = "w-full text-left p-4 border-4 border-black font-bold uppercase bg-gray-200 text-gray-500";
          }

          return (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt.id)}
              disabled={showResult}
              className={btnClass}
            >
              <div className="flex justify-between items-center">
                <span><TooltipText text={opt.text} /></span>
                {showResult && opt.isCorrect && <CheckCircle2 className="text-black" size={24} />}
                {showResult && isSelected && !opt.isCorrect && <XCircle className="text-black" size={24} />}
              </div>
            </button>
          );
        })}
      </div>

      {showResult && selectedOption && (
        <div className={`mt-8 p-4 border-4 border-black font-bold text-lg ${selectedOption.isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
          <p className="uppercase font-black tracking-widest">{selectedOption.isCorrect ? 'Correct!' : 'Incorrect!'}</p>
          <p className="mt-2 text-base normal-case font-bold"><TooltipText text={selectedOption.explanation} /></p>
          {!selectedOption.isCorrect && (
            <button 
              onClick={() => { setSelectedId(null); setShowResult(false); }}
              className="mt-4 px-4 py-2 bg-[#FFD600] border-4 border-black font-black uppercase hover:bg-yellow-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              Try Again
            </button>
          )}
        </div>
      )}
    </div>
  );
};
