import React, { useState, useEffect } from 'react';
import { Book, X, Edit, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AgentNotebook: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const savedNotes = localStorage.getItem('agent-notebook');
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setNotes(val);
    localStorage.setItem('agent-notebook', val);
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-40 bg-[#7FBA00] text-white p-4 border-[4px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center group"
            aria-label="Open Agent Notebook"
          >
            <Book size={28} className="group-hover:rotate-12 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 w-[90vw] max-w-[400px] h-[60vh] min-h-[400px] max-h-[600px] z-50 bg-[#FFF9E6] border-[4px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col"
            style={{ backgroundImage: 'radial-gradient(#E5D9B6 2px, transparent 2px)', backgroundSize: '24px 24px' }}
          >
            <div className="bg-[#7FBA00] border-b-[4px] border-black p-3 flex justify-between items-center text-white">
              <h2 className="font-black uppercase italic tracking-wider flex items-center gap-2">
                <Edit size={20} /> Agent Notebook
              </h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="bg-black text-white p-1 hover:bg-gray-800 transition-colors shadow-[2px_2px_0px_0px_rgba(255,255,255,0.5)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                aria-label="Close Notebook"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 flex-grow flex flex-col bg-white/90">
              <textarea
                value={notes}
                onChange={handleChange}
                placeholder="Take personal notes on security concepts, module clues, or observations here..."
                className="w-full h-full flex-grow p-3 border-[3px] border-black bg-white resize-none font-medium focus:outline-none focus:ring-4 focus:ring-[#7FBA00]/30 shadow-[inset_3px_3px_0px_0px_rgba(0,0,0,0.1)] leading-relaxed"
                aria-label="Notebook content"
              />
              <div className="mt-3 flex justify-between items-center text-xs font-bold text-gray-500 uppercase">
                <span>Local Storage</span>
                <span className="flex items-center gap-1"><Save size={14} /> Auto-saved</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
