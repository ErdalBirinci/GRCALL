import React, { useState } from 'react';
import { PIPEDA_PRINCIPLES } from '../data/pipedaPrinciples';
import { soundEffects } from '../utils/soundEffects';
import { speechManager } from '../utils/speechSynthesis';
import { BookOpen, Check, AlertTriangle, ShieldCheck, RotateCw, Lightbulb, Search, Volume2 } from 'lucide-react';

export const PrinciplesExplorer: React.FC = () => {
  const [selectedPrincipleId, setSelectedPrincipleId] = useState(PIPEDA_PRINCIPLES[0].id);
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeTab, setActiveTab] = useState<'grid' | 'flashcards'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPrinciples = PIPEDA_PRINCIPLES.filter(p => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.fullDetails.toLowerCase().includes(q) ||
      p.keyRequirements.some(r => r.toLowerCase().includes(q)) ||
      p.commonMistakes.some(m => m.toLowerCase().includes(q))
    );
  });

  const activePrinciple = PIPEDA_PRINCIPLES.find(p => p.id === selectedPrincipleId) || PIPEDA_PRINCIPLES[0];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-400 border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="bg-black text-cyan-300 font-mono text-xs px-2.5 py-1 rounded font-black uppercase tracking-wider">
              PIPEDA SCHEDULE 1
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black mt-1">
              The 10 Fair Information Principles Deck
            </h2>
            <p className="text-sm font-bold text-gray-800 mt-1 max-w-2xl">
              Schedule 1 of PIPEDA sets out 10 mandatory ground rules that every commercial business in Canada must strictly observe when handling personal information.
            </p>
          </div>

          <div className="flex items-center bg-white border-2 border-black rounded-xl p-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <button
              onClick={() => {
                soundEffects.playPop();
                setActiveTab('grid');
              }}
              className={`px-3 py-1.5 rounded-lg font-black text-xs transition-all ${
                activeTab === 'grid' ? 'bg-yellow-300 text-black border border-black' : 'text-gray-700'
              }`}
            >
              Interactive Guide
            </button>
            <button
              onClick={() => {
                soundEffects.playPop();
                setActiveTab('flashcards');
              }}
              className={`px-3 py-1.5 rounded-lg font-black text-xs transition-all ${
                activeTab === 'flashcards' ? 'bg-yellow-300 text-black border border-black' : 'text-gray-700'
              }`}
            >
              Flashcards Deck 🎴
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'grid' ? (
        /* Grid Explorer Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Principles Sidebar Buttons */}
          <div className="lg:col-span-4 space-y-2 max-h-[600px] overflow-y-auto pr-1">
            <div className="relative mb-3">
              <Search className="w-4 h-4 text-gray-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search principles or topics..."
                className="w-full pl-9 pr-3 py-1.5 border-2 border-black rounded-xl font-bold text-xs bg-white text-black outline-none focus:ring-2 ring-yellow-400"
              />
            </div>

            {filteredPrinciples.map((principle) => {
              const isSelected = principle.id === selectedPrincipleId;
              return (
                <button
                  key={principle.id}
                  onClick={() => {
                    soundEffects.playPop();
                    setSelectedPrincipleId(principle.id);
                  }}
                  className={`w-full text-left p-3 rounded-xl border-3 border-black font-extrabold text-xs transition-all flex items-center gap-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                    isSelected ? 'bg-yellow-300 text-black scale-[1.02]' : 'bg-white hover:bg-gray-50 text-black'
                  }`}
                >
                  <span className="w-7 h-7 rounded-lg bg-black text-yellow-300 flex items-center justify-center font-mono font-black shrink-0 text-xs">
                    {principle.number}
                  </span>
                  <div className="flex-1">
                    <span className="block text-xs font-black truncate">{principle.name}</span>
                  </div>
                  <span className="text-lg">{principle.badgeIcon}</span>
                </button>
              );
            })}
          </div>

          {/* Principle Deep-Dive Detail View */}
          <div className="lg:col-span-8 bg-white border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
            
            <div className="flex items-center justify-between border-b-2 border-black pb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{activePrinciple.badgeIcon}</span>
                <div>
                  <span className="bg-black text-yellow-300 text-[10px] font-mono px-2 py-0.5 rounded font-black uppercase">
                    PRINCIPLE #{activePrinciple.number}
                  </span>
                  <h3 className="text-2xl font-black text-black leading-tight">
                    {activePrinciple.name}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => {
                  soundEffects.playPop();
                  speechManager.speak(`Principle ${activePrinciple.number}: ${activePrinciple.name}. ${activePrinciple.summary}`);
                }}
                className="bg-yellow-300 hover:bg-yellow-400 border-2 border-black p-2 rounded-xl text-black flex items-center gap-1.5 font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                title="Read Principle Aloud"
              >
                <Volume2 className="w-4 h-4" />
                <span className="hidden sm:inline">Listen</span>
              </button>
            </div>

            <div className="bg-amber-50 border-2 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <h4 className="font-extrabold text-xs text-black uppercase tracking-widest mb-1">
                SUMMARY DIRECTIVE
              </h4>
              <p className="text-xs md:text-sm font-semibold text-gray-900 leading-relaxed">
                {activePrinciple.summary}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-black text-xs uppercase tracking-widest text-black flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-cyan-600" />
                <span>Statutory Scope & Legal Context:</span>
              </h4>
              <p className="text-xs md:text-sm text-gray-800 leading-relaxed font-normal bg-gray-50 p-3 rounded-xl border border-black">
                {activePrinciple.fullDetails}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Key Requirements */}
              <div className="bg-emerald-50 border-2 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2">
                <h5 className="font-extrabold text-xs uppercase tracking-wider text-emerald-900 flex items-center gap-1">
                  <Check className="w-4 h-4 text-emerald-700" />
                  Mandatory Compliance Actions:
                </h5>
                <ul className="space-y-1.5 text-xs text-gray-900">
                  {activePrinciple.keyRequirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-emerald-700 font-bold">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Common Pitfalls */}
              <div className="bg-rose-50 border-2 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2">
                <h5 className="font-extrabold text-xs uppercase tracking-wider text-rose-900 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4 text-rose-700" />
                  Common Corporate Mistakes:
                </h5>
                <ul className="space-y-1.5 text-xs text-gray-900">
                  {activePrinciple.commonMistakes.map((mistake, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-rose-700 font-bold">•</span>
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* OPC Case Finding Example */}
            <div className="bg-purple-50 border-2 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" />
              <div className="text-xs">
                <strong className="block font-extrabold text-purple-950 uppercase tracking-wide mb-0.5">
                  REAL OPC CASE PRECEDENT:
                </strong>
                <p className="text-purple-900 font-medium">{activePrinciple.opcExample}</p>
              </div>
            </div>

          </div>
        </div>
      ) : (
        /* Flashcards Deck */
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center">
            <p className="text-xs font-bold text-gray-700">
              Click the flashcard to flip and test your PIPEDA Schedule 1 retention!
            </p>
          </div>

          <div
            onClick={() => {
              soundEffects.playPop();
              setIsFlipped(!isFlipped);
            }}
            className="cursor-pointer bg-white border-4 border-black rounded-3xl p-8 min-h-[320px] flex flex-col justify-between shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-all hover:scale-[1.01] relative overflow-hidden"
          >
            <div className="flex justify-between items-center border-b-2 border-black pb-3">
              <span className="bg-yellow-300 text-black border border-black font-black text-xs px-2.5 py-1 rounded">
                CARD #{activePrinciple.number} / 10
              </span>
              <span className="text-xs font-mono font-bold text-gray-600 flex items-center gap-1">
                <RotateCw className="w-3.5 h-3.5" /> Click to Flip
              </span>
            </div>

            {!isFlipped ? (
              <div className="my-auto text-center space-y-4">
                <span className="text-6xl block">{activePrinciple.badgeIcon}</span>
                <h3 className="text-3xl font-black text-black">
                  Principle #{activePrinciple.number}: {activePrinciple.name}
                </h3>
                <p className="text-sm font-bold text-gray-600">
                  (Click card to reveal definition, mandatory actions & OPC precedents)
                </p>
              </div>
            ) : (
              <div className="my-auto space-y-4 text-left">
                <h4 className="text-xl font-black text-black border-b border-black pb-2">
                  {activePrinciple.name} Overview
                </h4>
                <p className="text-xs md:text-sm text-gray-900 font-medium leading-relaxed">
                  {activePrinciple.summary}
                </p>
                <div className="bg-cyan-50 p-3 rounded-xl border border-black text-xs">
                  <strong className="block font-black text-black mb-1">Key Requirement:</strong>
                  {activePrinciple.keyRequirements[0]}
                </div>
              </div>
            )}

            <div className="flex justify-between items-center pt-3 border-t-2 border-black">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  soundEffects.playPageFlip();
                  const prevIdx = (activePrinciple.number - 2 + 10) % 10;
                  setSelectedPrincipleId(PIPEDA_PRINCIPLES[prevIdx].id);
                  setIsFlipped(false);
                }}
                className="bg-gray-100 hover:bg-gray-200 border-2 border-black px-3 py-1 rounded text-xs font-bold text-black"
              >
                ← Previous
              </button>

              <span className="text-xs font-extrabold text-black">
                {activePrinciple.name}
              </span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  soundEffects.playPageFlip();
                  const nextIdx = activePrinciple.number % 10;
                  setSelectedPrincipleId(PIPEDA_PRINCIPLES[nextIdx].id);
                  setIsFlipped(false);
                }}
                className="bg-yellow-400 hover:bg-yellow-300 border-2 border-black px-3 py-1 rounded text-xs font-bold text-black"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
