import React, { useState, useEffect } from 'react';
import { ISO27000_DB, IsoConcept } from '../data/iso27000';
import { CheckCircle2, XCircle, Tag, Layers, Check, Zap, Sparkles } from 'lucide-react';

interface Phase1Props {
  onComplete: () => void;
  onCorrect: () => void;
  onIncorrect: () => void;
  onLogAction?: (action: string, feedback: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export function Phase1({ onComplete, onCorrect, onIncorrect, onLogAction }: Phase1Props) {
  const [slots, setSlots] = useState<{ concept: IsoConcept; filled: boolean; error: boolean }[]>([]);
  const [terms, setTerms] = useState<IsoConcept[]>([]);
  const [activeTermId, setActiveTermId] = useState<string | null>(null);

  useEffect(() => {
    const shuffled = [...ISO27000_DB].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 10);
    setSlots(selected.map(c => ({ concept: c, filled: false, error: false })));
    
    const initialTerms = [...selected].sort(() => 0.5 - Math.random());
    setTerms(initialTerms);
  }, []);

  const handleDragStart = (e: React.DragEvent, termId: string) => {
    e.dataTransfer.setData('text/plain', termId);
    setActiveTermId(null);
  };

  const handleDrop = (e: React.DragEvent, targetConceptId: string) => {
    e.preventDefault();
    const draggedTermId = e.dataTransfer.getData('text/plain');
    processMatch(draggedTermId, targetConceptId);
  };

  const processMatch = (termId: string, targetConceptId: string) => {
    const targetSlot = slots.find(s => s.concept.id === targetConceptId);
    const matchedTerm = terms.find(t => t.id === termId);

    if (termId === targetConceptId) {
      setSlots(prev => prev.map(s => s.concept.id === targetConceptId ? { ...s, filled: true, error: false } : s));
      setTerms(prev => prev.filter(t => t.id !== termId));
      onCorrect();
      onLogAction?.("Matched Governance Term", `Correctly assigned "${matchedTerm?.term || 'term'}" to its governance definition!`, 'success');
      setActiveTermId(null);
    } else {
      setSlots(prev => prev.map(s => s.concept.id === targetConceptId ? { ...s, error: true } : s));
      setTimeout(() => {
        setSlots(prev => prev.map(s => s.concept.id === targetConceptId ? { ...s, error: false } : s));
      }, 1000);
      onIncorrect();
      onLogAction?.("Card Mismatch Error", `Attempted to place card on incorrect definition slot.`, 'error');
      setActiveTermId(null);
    }
  };

  const handleTermKeyDown = (e: React.KeyboardEvent, termId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveTermId(activeTermId === termId ? null : termId);
    }
  };

  const handleSlotKeyDown = (e: React.KeyboardEvent, slotId: string) => {
    if ((e.key === 'Enter' || e.key === ' ') && activeTermId) {
      e.preventDefault();
      processMatch(activeTermId, slotId);
    }
  };

  useEffect(() => {
    if (slots.length > 0 && slots.every(s => s.filled)) {
      onComplete();
    }
  }, [slots, onComplete]);

  return (
    <div className="w-full flex flex-col h-full overflow-hidden text-left animate-in fade-in duration-300" role="region" aria-label="Phase 1: Concept Matching">
      
      {/* Available Terms Dock */}
      <div className="mb-4 bg-cyan-200 comic-panel p-4" aria-label="Available Terms to place">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Tag size={20} className="text-black" />
            <h3 className="font-bangers text-lg text-black uppercase tracking-wide">UNASSIGNED GOVERNANCE CARDS</h3>
          </div>
          <span className="font-bold text-xs bg-white border-2 border-black px-2 py-0.5 rounded shadow-[2px_2px_0px_0px_#000]">
            {terms.length} CARDS LEFT
          </span>
        </div>

        <div className="flex flex-wrap gap-2 min-h-[50px] items-center">
          {terms.map((term) => {
            const isActive = activeTermId === term.id;
            return (
              <div
                key={term.id}
                draggable
                onDragStart={(e) => handleDragStart(e, term.id)}
                onClick={() => setActiveTermId(isActive ? null : term.id)}
                onKeyDown={(e) => handleTermKeyDown(e, term.id)}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
                aria-label={`Select term: ${term.term}`}
                className={`px-3.5 py-1.5 rounded-xl font-bangers text-base tracking-wide cursor-grab active:cursor-grabbing transition-all comic-button ${
                  isActive 
                    ? 'bg-rose-500 text-white shadow-[4px_4px_0px_0px_#000] scale-105 z-10' 
                    : 'bg-yellow-300 text-black hover:bg-yellow-400'
                }`}
              >
                {term.term}
              </div>
            );
          })}

          {terms.length === 0 && (
            <div className="text-black font-bangers text-base flex items-center gap-2 bg-emerald-300 comic-panel-sm px-4 py-2 w-full justify-center">
              <CheckCircle2 size={20} className="text-black" /> 
              <span>BOOM! ALL 10 GOVERNANCE TERMS MATCHED PERFECTLY!</span>
            </div>
          )}
        </div>
      </div>

      {/* Policy Definition Canvas Grid */}
      <div className="flex-1 overflow-y-auto pr-1 pb-4" aria-label="Definition Slots">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Layers size={20} className="text-black" />
            <h3 className="font-bangers text-lg text-black uppercase tracking-wide">ISMS GOVERNANCE CANVAS</h3>
          </div>
          <span className="font-bold text-xs text-black">Drag term cards into matching slots</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {slots.map((slot) => (
            <div
              key={slot.concept.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, slot.concept.id)}
              onClick={() => { if(activeTermId) processMatch(activeTermId, slot.concept.id); }}
              onKeyDown={(e) => handleSlotKeyDown(e, slot.concept.id)}
              tabIndex={!slot.filled ? 0 : -1}
              role="button"
              aria-label={`Definition slot: ${slot.concept.definition}. ${slot.filled ? `Filled with ${slot.concept.term}` : 'Empty.'}`}
              className={`p-4 rounded-xl transition-all flex flex-col justify-between comic-panel-sm ${
                slot.filled 
                  ? 'bg-emerald-200 border-black' 
                  : slot.error 
                    ? 'bg-rose-400 border-black animate-pulse'
                    : activeTermId 
                      ? 'bg-yellow-200 border-black border-dashed cursor-pointer hover:bg-yellow-300' 
                      : 'bg-white border-black hover:bg-slate-50'
              }`}
            >
              <p className="text-xs md:text-sm font-bold text-black leading-snug mb-3">
                "{slot.concept.definition}"
              </p>
              
              <div className="pt-2 border-t-2 border-black flex items-center justify-between">
                {slot.filled ? (
                  <div className="inline-flex items-center gap-1.5 bg-black text-yellow-300 font-bangers text-base px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                    <Check size={16} />
                    <span>{slot.concept.term}</span>
                  </div>
                ) : (
                  <div className={`font-bangers text-sm px-3 py-1 rounded-lg border-2 border-black ${
                    slot.error 
                      ? 'bg-rose-500 text-white' 
                      : activeTermId 
                      ? 'bg-cyan-300 text-black' 
                      : 'bg-slate-200 text-black'
                  }`}>
                    {slot.error ? (
                      <span className="flex items-center gap-1"><XCircle size={16}/> MISMATCH!</span>
                    ) : (
                      'DROP CARD HERE'
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
