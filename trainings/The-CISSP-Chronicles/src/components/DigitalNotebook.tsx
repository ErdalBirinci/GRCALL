import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, X, Save } from 'lucide-react';
import { Domain } from '../types';

interface DigitalNotebookProps {
  currentDomain: Domain | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DigitalNotebook({ currentDomain, isOpen, onClose }: DigitalNotebookProps) {
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [currentNote, setCurrentNote] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  // Load notes from session storage on mount
  useEffect(() => {
    const savedNotes = sessionStorage.getItem('cissp_notebook');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Update current note when domain changes or when opened
  useEffect(() => {
    if (isOpen) {
      const domainId = currentDomain ? currentDomain.id : 'general';
      setCurrentNote(notes[domainId] || '');
      setIsSaved(false);
    }
  }, [currentDomain, notes, isOpen]);

  const handleSave = () => {
    const domainId = currentDomain ? currentDomain.id : 'general';
    const newNotes = { ...notes, [domainId]: currentNote };
    setNotes(newNotes);
    sessionStorage.setItem('cissp_notebook', JSON.stringify(newNotes));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40 md:hidden"
          />
          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="fixed top-0 right-0 h-full w-full md:w-96 bg-yellow-100 border-l-8 border-black comic-shadow z-50 flex flex-col"
          >
            <div className="bg-black text-white p-4 flex justify-between items-center">
              <h2 className="font-bangers text-2xl flex items-center gap-2">
                <BookOpen className="w-6 h-6" /> DIGITAL NOTEBOOK
              </h2>
              <button onClick={onClose} className="hover:text-red-400 transition-colors">
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <div className="p-4 flex-grow flex flex-col">
              <div className="mb-4 bg-white border-4 border-black p-3 rounded-xl comic-shadow-sm rotate-1">
                <h3 className="font-bangers text-xl text-slate-800">
                  {currentDomain ? `DOMAIN: ${currentDomain.title}` : 'GENERAL NOTES'}
                </h3>
                <p className="text-sm font-sans font-bold text-slate-600">
                  Jot down key takeaways. Notes persist in your session!
                </p>
              </div>
              
              <textarea
                value={currentNote}
                onChange={(e) => {
                  setCurrentNote(e.target.value);
                  setIsSaved(false);
                }}
                className="flex-grow w-full bg-white border-4 border-black p-4 font-sans text-lg font-medium resize-none rounded-xl focus:outline-none focus:ring-4 focus:ring-cyan-400 mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                placeholder="Type your notes here..."
              />
              
              <button
                onClick={handleSave}
                className={`${isSaved ? 'bg-green-400' : 'bg-cyan-400 hover:bg-cyan-300'} text-black border-4 border-black font-bangers text-xl py-3 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-2`}
              >
                <Save className="w-6 h-6" /> {isSaved ? 'SAVED!' : 'SAVE NOTES'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
