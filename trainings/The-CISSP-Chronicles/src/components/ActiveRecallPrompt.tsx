import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Domain, Concept } from '../types';
import { ComicButton } from './ComicButton';
import { BrainCircuit, BookOpen } from 'lucide-react';

interface ActiveRecallPromptProps {
  domain: Domain;
  onComplete: () => void;
}

export function ActiveRecallPrompt({ domain, onComplete }: ActiveRecallPromptProps) {
  const [concept, setConcept] = useState<Concept | null>(null);
  const [explanation, setExplanation] = useState('');

  useEffect(() => {
    // Pick a random concept from the domain
    if (domain.concepts.length > 0) {
      const randomIndex = Math.floor(Math.random() * domain.concepts.length);
      setConcept(domain.concepts[randomIndex]);
    }
  }, [domain]);

  const handleSave = () => {
    if (!explanation.trim()) {
      onComplete();
      return;
    }
    
    const domainId = domain.id;
    const savedNotesStr = sessionStorage.getItem('cissp_notebook');
    let savedNotes: Record<string, string> = savedNotesStr ? JSON.parse(savedNotesStr) : {};
    
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newEntry = `\n\n[${timestamp}] Active Recall - ${concept?.term}:\n${explanation}`;
    
    savedNotes[domainId] = (savedNotes[domainId] || '') + newEntry;
    sessionStorage.setItem('cissp_notebook', JSON.stringify(savedNotes));
    
    onComplete();
  };

  if (!concept) return null;

  return (
    <div className="w-full max-w-2xl mx-auto text-center">
      <div className="flex items-center justify-center gap-3 mb-6">
        <BrainCircuit className="w-10 h-10 text-cyan-400" />
        <h2 className="text-4xl font-bangers uppercase action-text text-white text-cyan-400">
          ACTIVE RECALL
        </h2>
      </div>
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white border-8 border-black rounded-3xl p-8 comic-shadow mb-8 relative"
      >
        <div className="bg-yellow-100 border-4 border-black p-4 rounded-xl mb-6 rotate-1">
          <p className="font-sans font-bold text-lg text-slate-800">
            Memory check! Explain the following concept in your own words. 
            This will be saved to your Digital Notebook.
          </p>
        </div>

        <h3 className="font-bangers text-4xl mb-6 text-black underline decoration-wavy decoration-cyan-400">
          {concept.term}
        </h3>

        <textarea
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          className="w-full h-40 bg-white border-4 border-black p-4 font-sans text-lg font-medium resize-none rounded-xl focus:outline-none focus:ring-4 focus:ring-cyan-400 mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          placeholder="I think it means..."
        />

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <ComicButton onClick={handleSave} variant="primary">
             SAVE TO NOTEBOOK <BookOpen className="inline ml-2 w-5 h-5" />
          </ComicButton>
          <ComicButton onClick={onComplete} variant="secondary">
            SKIP FOR NOW
          </ComicButton>
        </div>
      </motion.div>
    </div>
  );
}
