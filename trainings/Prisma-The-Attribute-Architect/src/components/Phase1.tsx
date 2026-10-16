import React, { useState } from 'react';
import { toast } from '../lib/delight';

interface GameState {
  currentPhase: number;
  score: number;
  focus: number;
}

interface Phase1Props {
  onComplete: () => void;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

const THEMES = [
  { id: 'controlType', title: 'Control Type', border: 'border-comic-cyan', text: 'text-black', bg: 'bg-comic-cyan' },
  { id: 'infoSecProperties', title: 'InfoSec Properties', border: 'border-comic-pink', text: 'text-black', bg: 'bg-comic-pink' },
  { id: 'cybersecurityConcepts', title: 'Cyber Concept', border: 'border-comic-yellow', text: 'text-black', bg: 'bg-comic-yellow' },
  { id: 'operationalCapabilities', title: 'Operational Cap.', border: 'border-comic-purple', text: 'text-black', bg: 'bg-comic-purple' },
  { id: 'securityDomains', title: 'Security Domains', border: 'border-comic-blue', text: 'text-black', bg: 'bg-comic-blue' }
];

const INITIAL_TAGS = [
  { id: 't1', text: 'Preventive', theme: 'controlType' },
  { id: 't2', text: 'Detective', theme: 'controlType' },
  { id: 't3', text: 'Corrective', theme: 'controlType' },
  { id: 't4', text: 'Confidentiality', theme: 'infoSecProperties' },
  { id: 't5', text: 'Integrity', theme: 'infoSecProperties' },
  { id: 't6', text: 'Availability', theme: 'infoSecProperties' },
  { id: 't7', text: 'Identify', theme: 'cybersecurityConcepts' },
  { id: 't8', text: 'Protect', theme: 'cybersecurityConcepts' },
  { id: 't9', text: 'Detect', theme: 'cybersecurityConcepts' },
  { id: 't10', text: 'Governance', theme: 'operationalCapabilities' },
  { id: 't11', text: 'Asset management', theme: 'operationalCapabilities' },
  { id: 't12', text: 'Physical security', theme: 'operationalCapabilities' },
  { id: 't13', text: 'Protection', theme: 'securityDomains' },
  { id: 't14', text: 'Defence', theme: 'securityDomains' },
  { id: 't15', text: 'Resilience', theme: 'securityDomains' }
];

// Shuffle tags initially for a bit of challenge
const shuffledTags = [...INITIAL_TAGS].sort(() => Math.random() - 0.5);

export default function Phase1({ onComplete, setGameState }: Phase1Props) {
  const [availableTags, setAvailableTags] = useState(shuffledTags);
  const [placedTags, setPlacedTags] = useState<Record<string, typeof INITIAL_TAGS>>({
    controlType: [],
    infoSecProperties: [],
    cybersecurityConcepts: [],
    operationalCapabilities: [],
    securityDomains: []
  });
  const [errorTag, setErrorTag] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, tagId: string) => {
    e.dataTransfer.setData('text/plain', tagId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, themeId: string) => {
    e.preventDefault();
    const tagId = e.dataTransfer.getData('text/plain');
    const tag = availableTags.find(t => t.id === tagId);

    if (!tag) return;

    if (tag.theme === themeId) {
      // Correct!
      setAvailableTags(prev => prev.filter(t => t.id !== tagId));
      setPlacedTags(prev => ({
        ...prev,
        [themeId]: [...prev[themeId], tag]
      }));
      setGameState(prev => ({ ...prev, score: prev.score + 50 }));
    } else {
      // Wrong!
      setErrorTag(tagId);
      setTimeout(() => setErrorTag(null), 500);
      setGameState(prev => ({ ...prev, focus: Math.max(0, prev.focus - 5) }));
    }
  };

  const isComplete = availableTags.length === 0;

  return (
    <div className="flex flex-col h-full space-y-6 w-full max-w-6xl mx-auto">
      <div className="text-center">
        <h2 className="text-4xl font-display text-black">Phase 1: Core Attribute Mapping</h2>
        <p className="text-black font-bold font-sans text-lg mt-2">Drag the ISO/IEC 27028 attributes into their correct foundational themes!</p>
      </div>

      {/* Available Tags Area */}
      <div className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-xl p-6 min-h-[140px] flex flex-wrap gap-3 justify-center items-center">
        {isComplete ? (
          <div className="animate-tag-pop flex items-center gap-2 text-black font-display text-2xl uppercase tracking-wider bg-comic-green px-8 py-4 rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <span>💥</span> All attributes mapped successfully! <span>💥</span>
          </div>
        ) : (
          availableTags.map(tag => (
            <div
              key={tag.id}
              draggable
              onDragStart={(e) => handleDragStart(e, tag.id)}
              className={`px-4 py-2 bg-white rounded-lg border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-grab active:cursor-grabbing font-sans font-bold text-black text-lg hover:-translate-y-1 hover:shadow-[0_0_0_0_rgba(0,0,0,1)] transition-all select-none ${
                errorTag === tag.id ? 'animate-tag-shake bg-comic-red text-white' : ''
              }`}
            >
              {tag.text}
            </div>
          ))
        )}
      </div>

      {/* Drop Zones */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 flex-1 min-h-[300px]">
        {THEMES.map(theme => (
          <div
            key={theme.id}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, theme.id)}
            className={`flex flex-col rounded-xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-4 transition-transform hover:-translate-y-1 ${theme.bg}`}
          >
            <div className={`text-xl uppercase tracking-wider font-display text-black mb-4 text-center border-b-4 border-black pb-2`}>
              {theme.title}
            </div>
            <div className="flex-1 flex flex-col gap-3">
              {placedTags[theme.id].map(tag => (
                <div key={tag.id} className="animate-tag-pop px-3 py-2 bg-white border-4 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-lg font-bold font-sans text-black flex items-center justify-between">
                  <span className="truncate">{tag.text}</span>
                </div>
              ))}
              {placedTags[theme.id].length === 0 && (
                <div className="flex-1 flex items-center justify-center">
                  <span className="text-black text-xl font-display opacity-50">Drop here!</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {isComplete && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => {
              toast("Phase 1 Complete!", "Foundational architecture mapped.", "success");
              onComplete();
            }}
            className="px-10 py-4 bg-comic-cyan text-black rounded-xl font-display text-2xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all animate-tag-pop uppercase"
          >
            Proceed to Phase 2
          </button>
        </div>
      )}
    </div>
  );
}
