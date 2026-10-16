import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SpeechBubbleProps {
  children: ReactNode;
  character: 'Lex' | 'Nova' | 'Narrator';
}

export function SpeechBubble({ children, character }: SpeechBubbleProps) {
  const isLex = character === 'Lex';
  const isNova = character === 'Nova';
  const isNarrator = character === 'Narrator';

  if (isNarrator) {
    return (
      <div className="bg-[#FFE000] border-4 border-black p-4 mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="font-black text-xl text-black mb-2 uppercase tracking-widest bg-white inline-block px-2 border-2 border-black">
          SYSTEM NARRATIVE
        </div>
        <div className="text-lg font-bold text-gray-900 leading-tight">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col ${isNova ? 'items-end' : 'items-start'} mb-6`}>
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`p-4 max-w-[85%] border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${
          isLex ? 'bg-blue-100' : 'bg-red-100'
        }`}
      >
        <div className={`font-black text-sm uppercase mb-1 ${isLex ? 'text-blue-800' : 'text-red-800'}`}>
          {isLex ? 'AGENT LEX' : 'DEV NOVA'}
        </div>
        <div className="text-md font-bold leading-tight text-black">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
