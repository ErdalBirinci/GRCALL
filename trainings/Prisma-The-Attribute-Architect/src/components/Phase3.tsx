import React, { useState } from 'react';
import { ISO27028_DB, ISO27002Control } from '../lib/iso27028';
import { CheckCircle2 } from 'lucide-react';
import { toast } from '../lib/delight';

interface GameState {
  currentPhase: number;
  score: number;
  focus: number;
}

interface Phase3Props {
  onComplete: () => void;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

const SELECTED_CONTROL_IDS = ['5.1', '5.9', '5.10', '8.1', '8.15', '8.16', '5.24', '5.30', '8.13', '6.3'];

const PIPELINE_STAGES = [
  { id: 'setup', name: 'Setup', concepts: ['Identify', 'Protect'], border: 'border-comic-cyan', bg: 'bg-comic-cyan', text: 'text-black', line: 'bg-black' },
  { id: 'attack', name: 'Attack', concepts: ['Detect'], border: 'border-comic-yellow', bg: 'bg-comic-yellow', text: 'text-black', line: 'bg-black' },
  { id: 'breach', name: 'Breach', concepts: ['Respond'], border: 'border-comic-pink', bg: 'bg-comic-pink', text: 'text-black', line: 'bg-black' },
  { id: 'cleanup', name: 'Cleanup', concepts: ['Recover'], border: 'border-comic-blue', bg: 'bg-comic-blue', text: 'text-black', line: 'bg-black' }
];

export default function Phase3({ onComplete, setGameState }: Phase3Props) {
  const [availableCards, setAvailableCards] = useState<ISO27002Control[]>(() => {
    return SELECTED_CONTROL_IDS.map(id => ISO27028_DB.getControlById(id)!).sort(() => Math.random() - 0.5);
  });
  
  const [placedCards, setPlacedCards] = useState<Record<string, ISO27002Control[]>>({
    setup: [],
    attack: [],
    breach: [],
    cleanup: []
  });
  
  const [errorCard, setErrorCard] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, cardId: string) => {
    e.dataTransfer.setData('text/plain', cardId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, stageId: string) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('text/plain');
    const card = availableCards.find(c => c.id === cardId);

    if (!card) return;

    const stage = PIPELINE_STAGES.find(s => s.id === stageId)!;
    const hasValidConcept = card.attributes.cybersecurityConcepts.some(concept => stage.concepts.includes(concept));

    if (hasValidConcept) {
      // Correct placement
      setAvailableCards(prev => prev.filter(c => c.id !== cardId));
      setPlacedCards(prev => ({
        ...prev,
        [stageId]: [...prev[stageId], card]
      }));
      setGameState(prev => ({ ...prev, score: prev.score + 100 }));
      toast("Bridge Established!", `Control slotted into ${stage.name}.`, "success");
    } else {
      // Wrong placement
      setErrorCard(cardId);
      setTimeout(() => setErrorCard(null), 500);
      setGameState(prev => ({ ...prev, focus: Math.max(0, prev.focus - 10) }));
    }
  };

  const isComplete = availableCards.length === 0;

  if (isComplete) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6 text-center animate-tag-pop pt-10">
        <div className="w-24 h-24 bg-comic-green rounded-full flex items-center justify-center text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-4">
           <CheckCircle2 size={48} />
        </div>
        <h2 className="text-5xl font-display text-black">Bridge Established!</h2>
        <p className="text-black font-bold font-sans text-xl max-w-md">
          You've successfully mapped ISO 27028 concepts to the NIST CSF incident pipeline!
        </p>
        <button
          onClick={() => {
            toast("Phase 3 Complete!", "Proceeding to Custom Views.", "info");
            onComplete();
          }}
          className="mt-8 px-10 py-4 bg-comic-cyan text-black uppercase rounded-xl font-display text-2xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          Proceed to Phase 4
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full space-y-8 w-full max-w-6xl mx-auto">
      <div className="text-center">
        <h2 className="text-4xl font-display text-black">Phase 3: The NIST CSF Bridge</h2>
        <p className="text-black font-bold font-sans text-lg mt-2">
          Slot the controls into the incident pipeline based strictly on their <span className="font-extrabold uppercase bg-comic-yellow px-1 border-2 border-black">Cybersecurity Concept</span> attribute!
        </p>
      </div>

      {/* Control Deck */}
      <div className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-xl p-6 min-h-[160px] flex flex-wrap gap-4 justify-center items-start overflow-y-auto">
        {availableCards.map(card => (
          <div
            key={card.id}
            draggable
            onDragStart={(e) => handleDragStart(e, card.id)}
            className={`w-64 bg-white rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4 flex flex-col gap-3 cursor-grab active:cursor-grabbing hover:-translate-y-1 hover:shadow-[0_0_0_0_rgba(0,0,0,1)] transition-all
              ${errorCard === card.id ? 'animate-tag-shake bg-comic-red text-white' : ''}
            `}
          >
            <div className="flex justify-between items-start">
              <span className={`text-xs font-display text-black uppercase tracking-widest px-2 py-0.5 border-2 border-black rounded-sm ${errorCard === card.id ? 'bg-black text-white' : 'bg-comic-yellow'}`}>Control {card.id}</span>
            </div>
            <div className={`text-lg font-bold font-sans leading-tight ${errorCard === card.id ? 'text-white' : 'text-black'}`}>{card.name}</div>
            <div className="flex flex-wrap gap-1 mt-auto">
              {card.attributes.cybersecurityConcepts.map(c => (
                <span key={c} className="text-[10px] font-display uppercase tracking-wider bg-black text-white px-2 py-1 rounded-sm border-2 border-black">
                  {c}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Incident Pipeline */}
      <div className="flex-1 flex flex-col md:flex-row gap-4 items-stretch relative">
        {PIPELINE_STAGES.map((stage, index) => (
          <div key={stage.id} className="flex-1 flex flex-col relative group">
            {/* Visual Pipeline Connector */}
            {index < PIPELINE_STAGES.length - 1 && (
              <div className="hidden md:block absolute top-10 -right-4 w-8 h-4 bg-black z-0 border-y-2 border-white"></div>
            )}
            
            {/* Stage Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, stage.id)}
              className={`flex-1 flex flex-col rounded-xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-4 transition-all duration-300 relative z-10 hover:-translate-y-1 ${stage.bg}`}
            >
              <div className="flex items-center gap-2 mb-2 bg-white px-2 py-1 border-2 border-black rounded-lg">
                <div className={`w-4 h-4 rounded-full ${stage.line} border-2 border-black`}></div>
                <h3 className={`text-xl uppercase tracking-widest font-display ${stage.text}`}>{stage.name}</h3>
              </div>
              
              <div className="text-xs uppercase font-sans font-bold text-black bg-white/50 px-2 py-1 rounded-md border-2 border-black mb-4">
                Accepts: {stage.concepts.join(', ')}
              </div>

              <div className="flex-1 flex flex-col gap-3">
                {placedCards[stage.id].map(card => (
                  <div key={card.id} className="relative animate-tag-pop">
                    {/* Glowing animated connection line */}
                    <div className={`absolute -left-5 top-1/2 -translate-y-1/2 w-5 h-2 ${stage.line} rounded-l-full border-y-2 border-l-2 border-black`}></div>
                    
                    <div className="bg-white border-4 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] p-3 flex flex-col gap-1 z-10 relative">
                      <span className="text-[10px] font-display text-black uppercase bg-comic-yellow px-1 self-start border border-black">Control {card.id}</span>
                      <span className="text-sm font-bold font-sans text-black leading-tight">{card.name}</span>
                    </div>
                  </div>
                ))}
                {placedCards[stage.id].length === 0 && (
                  <div className="flex-1 flex items-center justify-center">
                    <span className="text-black text-xl font-display opacity-50">Drop controls here!</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
