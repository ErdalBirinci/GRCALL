import React, { useState, useRef, useEffect } from 'react';
import { TerminalTask } from '../types';
import { Terminal as TerminalIcon } from 'lucide-react';

import { TooltipText } from './TooltipText';

interface TerminalProps {
  task: TerminalTask;
  onSuccess: () => void;
  onError?: () => void;
  difficulty?: 'easy' | 'normal' | 'hard';
}

export const Terminal: React.FC<TerminalProps> = ({ task, onSuccess, onError, difficulty = 'normal' }) => {
  const [history, setHistory] = useState<string[]>(task.initialLines || []);
  const [input, setInput] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isSuccess) return;

    const newHistory = [...history, `root@web-server-01:~# ${input}`];

    if (input.trim() === task.expectedCommand) {
      newHistory.push(task.successOutput);
      setHistory(newHistory);
      setIsSuccess(true);
      timeoutRef.current = setTimeout(() => {
        onSuccess();
      }, 1500);
    } else {
      newHistory.push(task.errorOutput);
      setHistory(newHistory);
      onError?.();
    }
    setInput('');
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-black border-4 border-black shadow-[8px_8px_0px_0px_rgba(255,62,62,1)] p-4 font-mono flex flex-col h-[400px]">
      <div className="flex justify-between items-center mb-4 border-b-2 border-gray-700 pb-2">
        <div className="text-[#00FF41] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <TerminalIcon size={16} /> SECURITY_CONSOLE_V1.0.42
        </div>
        <div className="flex items-center gap-4">
          {difficulty !== 'hard' && (
            <div className="text-[#FFD600] text-xs font-bold uppercase border-2 border-[#FFD600] px-2 py-0.5">
              Hint: <TooltipText text={difficulty === 'easy' ? `Command: ${task.expectedCommand}` : task.hint} />
            </div>
          )}
          <div className="flex gap-1 hidden md:flex">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto text-[#00FF41] text-sm md:text-base space-y-1">
        {history.map((line, i) => (
          <div key={i} className="whitespace-pre-wrap"><TooltipText text={line} /></div>
        ))}
        {!isSuccess && (
          <form onSubmit={handleSubmit} className="flex mt-2 items-center">
            <span className="mr-2">root@web-server-01:~#</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent outline-none border-none text-[#00FF41] font-mono"
              autoFocus
              autoComplete="off"
              spellCheck="false"
            />
            {input.length === 0 && <span className="bg-[#00FF41] text-black px-1 font-black animate-pulse">_</span>}
          </form>
        )}
        {isSuccess && (
          <div className="mt-4 text-[#00FF41] font-black uppercase text-xl animate-pulse">
            [SYSTEM] Task Completed Successfully!
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};
