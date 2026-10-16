import React, { useState } from 'react';
import { KnowledgeCheck } from '../types';
import { Brain, CheckCircle, XCircle } from 'lucide-react';

interface KnowledgeCheckScreenProps {
  knowledgeCheck: KnowledgeCheck;
  onComplete: (passed: boolean) => void;
}

export const KnowledgeCheckScreen: React.FC<KnowledgeCheckScreenProps> = ({ knowledgeCheck, onComplete }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const isCorrect = selectedOption === knowledgeCheck.correctOptionIndex;

  const handleSubmit = () => {
    if (selectedOption !== null) {
      setHasSubmitted(true);
    }
  };

  const handleNext = () => {
    onComplete(isCorrect);
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 h-full">
      <div className="max-w-2xl w-full bg-white border-8 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        
        {/* Decorative corner element */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-400 rotate-45 border-b-8 border-black z-0"></div>

        <div className="relative z-10 flex flex-col items-center">
          <Brain className="w-16 h-16 mb-4 text-black" />
          <h2 className="text-3xl font-black uppercase tracking-tighter italic mb-2 text-center bg-black text-white px-4 py-1">Knowledge Check</h2>
          <p className="text-xl font-bold mb-8 text-center uppercase tracking-widest">{knowledgeCheck.question}</p>

          <div className="w-full space-y-4 mb-8">
            {knowledgeCheck.options.map((option, index) => (
              <button
                key={index}
                onClick={() => !hasSubmitted && setSelectedOption(index)}
                disabled={hasSubmitted}
                className={`w-full text-left p-4 border-4 border-black font-bold uppercase transition-all ${
                  selectedOption === index
                    ? 'bg-yellow-400 translate-x-2'
                    : 'bg-white hover:bg-gray-100'
                } ${hasSubmitted ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 flex-shrink-0 border-2 border-black flex items-center justify-center font-black ${selectedOption === index ? 'bg-black text-white' : 'bg-white text-black'}`}>
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>

          {!hasSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={selectedOption === null}
              className="w-full bg-red-500 hover:bg-red-400 disabled:bg-gray-400 text-white font-black uppercase tracking-widest border-4 border-black px-8 py-4 text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] disabled:shadow-none disabled:translate-x-1 disabled:translate-y-1 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
            >
              Submit Answer
            </button>
          ) : (
            <div className={`w-full border-4 border-black p-6 flex flex-col items-center ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
              <div className="flex items-center gap-3 mb-4">
                {isCorrect ? <CheckCircle className="w-10 h-10 text-green-600" /> : <XCircle className="w-10 h-10 text-red-600" />}
                <h3 className={`text-2xl font-black uppercase ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                  {isCorrect ? 'Correct!' : 'Incorrect'}
                </h3>
              </div>
              <p className="font-bold text-center mb-6 uppercase tracking-widest text-sm leading-relaxed border-t-2 border-black pt-4">
                {knowledgeCheck.explanation}
              </p>
              <button
                onClick={handleNext}
                className="bg-black hover:bg-gray-800 text-white font-black uppercase tracking-widest border-4 border-black px-8 py-4 text-lg shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.4)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
              >
                {isCorrect ? 'Proceed to Next Chapter' : 'Try Again'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
