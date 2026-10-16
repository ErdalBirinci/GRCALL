import React, { useState, useMemo } from 'react';
import { ISO27028_DB, ISO27002Control } from '../lib/iso27028';
import { CheckCircle2, User, Play, AlertCircle } from 'lucide-react';
import { toast } from '../lib/delight';

interface GameState {
  currentPhase: number;
  score: number;
  focus: number;
}

interface Phase4Props {
  onComplete: () => void;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

const THEMES = [
  { id: 'controlType', title: 'Control Type', options: ISO27028_DB.attributeThemes.controlType },
  { id: 'infoSecProperties', title: 'InfoSec Properties', options: ISO27028_DB.attributeThemes.infoSecProperties },
  { id: 'cybersecurityConcepts', title: 'Cyber Concept', options: ISO27028_DB.attributeThemes.cybersecurityConcepts },
  { id: 'operationalCapabilities', title: 'Operational Capability', options: ISO27028_DB.attributeThemes.operationalCapabilities },
  { id: 'securityDomains', title: 'Security Domain', options: ISO27028_DB.attributeThemes.securityDomains }
] as const;

const CHALLENGES = [
  {
    text: "I need a view of all controls that protect Confidentiality in Supplier Relationships.",
    expectedIds: ['5.19']
  },
  {
    text: "Show me only Detective controls used for Information security event management.",
    expectedIds: ['8.15', '8.16']
  },
  {
    text: "Find all controls that help us Recover Availability after an incident.",
    expectedIds: ['5.30', '8.13']
  },
  {
    text: "Which Preventive controls are in the Protection domain?",
    expectedIds: ['5.10', '5.18', '6.3', '7.1', '7.3', '8.1', '8.11', '8.17', '8.20', '8.22', '8.28']
  }
];

export default function Phase4({ onComplete, setGameState }: Phase4Props) {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [queryResults, setQueryResults] = useState<ISO27002Control[] | null>(null);
  const [validationStatus, setValidationStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const currentChallenge = CHALLENGES[challengeIndex];
  const isComplete = challengeIndex >= CHALLENGES.length;

  const handleRunQuery = () => {
    // 1. Filter the database
    let results = [...ISO27028_DB.controls];
    let hasFilters = false;

    Object.entries(filters).forEach(([theme, value]) => {
      if (value) {
        hasFilters = true;
        results = results.filter(c => 
          (c.attributes[theme as keyof typeof c.attributes] as string[]).includes(value)
        );
      }
    });

    if (!hasFilters) {
      setValidationStatus('error');
      setQueryResults([]);
      return;
    }

    setQueryResults(results);

    // 2. Validate against expected IDs
    const resultIds = results.map(r => r.id);
    const expectedIds = currentChallenge.expectedIds;
    
    const isPerfectMatch = 
      resultIds.length === expectedIds.length && 
      expectedIds.every(id => resultIds.includes(id));

    if (isPerfectMatch) {
      setValidationStatus('success');
      setGameState(prev => ({ ...prev, score: prev.score + 150 }));
      toast("Query Accepted!", "Perfect stakeholder alignment.", "success");
      
      setTimeout(() => {
        setValidationStatus('idle');
        setFilters({});
        setQueryResults(null);
        setChallengeIndex(prev => prev + 1);
      }, 2500);
    } else {
      setValidationStatus('error');
      setGameState(prev => ({ ...prev, focus: Math.max(0, prev.focus - 5) }));
    }
  };

  if (isComplete) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6 text-center animate-tag-pop pt-10">
        <div className="w-24 h-24 bg-comic-green rounded-full flex items-center justify-center text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-4">
           <CheckCircle2 size={48} />
        </div>
        <h2 className="text-5xl font-display text-black">Stakeholder Alignment Achieved!</h2>
        <p className="text-black font-bold font-sans text-xl max-w-md">
          You've successfully built custom views to answer specific stakeholder requests using the ISO 27028 attributes!
        </p>
        <button
          onClick={() => {
            toast("Phase 4 Complete!", "Entering the final audit.", "info");
            onComplete();
          }}
          className="mt-8 px-10 py-4 bg-comic-cyan text-black uppercase rounded-xl font-display text-2xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          Proceed to Phase 5
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full space-y-6 w-full max-w-6xl mx-auto">
      <div className="text-center">
        <h2 className="text-4xl font-display text-black">Phase 4: Custom Views & Stakeholders</h2>
        <p className="text-black font-bold font-sans text-lg mt-2">Build exact queries to answer the CISO's requests! <br/> Progress: {challengeIndex + 1} / {CHALLENGES.length}</p>
      </div>

      {/* CISO Dialogue Box */}
      <div className="bg-white rounded-xl p-6 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex items-center gap-6 relative">
        <div className="absolute top-2 left-2 bg-comic-yellow px-2 py-0.5 border-2 border-black rounded-sm transform -rotate-2">
            <span className="text-xs font-display tracking-widest text-black uppercase">Message!</span>
        </div>
        <div className="w-16 h-16 rounded-full bg-comic-cyan border-4 border-black flex items-center justify-center flex-shrink-0 mt-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <User className="text-black w-8 h-8" />
        </div>
        <div className="flex-1 mt-4">
          <h3 className="text-lg font-display text-black uppercase tracking-widest mb-1">CISO Request:</h3>
          <p className="text-2xl font-bold font-sans text-black leading-snug">"{currentChallenge.text}"</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6 h-full min-h-0">
        {/* Query Builder */}
        <div className="w-full md:w-1/3 bg-comic-pink border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-2xl p-6 flex flex-col">
          <h3 className="text-2xl font-display text-black mb-6 flex items-center gap-2 uppercase tracking-widest bg-white border-4 border-black rounded-xl p-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] justify-center">
            <span className="text-2xl">✨</span> Query Builder
          </h3>
          
          <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-2">
            {THEMES.map(theme => (
              <div key={theme.id} className="flex flex-col gap-1">
                <label className="text-xs uppercase font-display text-black tracking-wider ml-1 bg-white border-2 border-black rounded px-1 self-start">
                  {theme.title}
                </label>
                <select
                  value={filters[theme.id] || ''}
                  onChange={(e) => setFilters(prev => ({ ...prev, [theme.id]: e.target.value }))}
                  disabled={validationStatus === 'success'}
                  className="w-full p-2.5 rounded-lg bg-white border-4 border-black outline-none font-sans font-bold text-black focus:bg-comic-yellow shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1 appearance-none text-sm"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 0.75rem center',
                    paddingRight: '2rem'
                  }}
                >
                  <option value="">Any {theme.title}...</option>
                  {theme.options.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <button
            onClick={handleRunQuery}
            disabled={validationStatus === 'success'}
            className={`mt-6 py-4 rounded-xl font-display text-2xl uppercase text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-4 border-black flex items-center justify-center gap-2 transition-transform hover:-translate-y-1 hover:shadow-[0_0_0_0_rgba(0,0,0,1)]
              ${validationStatus === 'success' 
                ? 'bg-comic-green text-black' 
                : 'bg-comic-cyan text-black'
              }
            `}
          >
            {validationStatus === 'success' ? (
              <><CheckCircle2 size={24} /> Accepted!</>
            ) : (
              <><Play size={24} fill="currentColor" /> Run Query!</>
            )}
          </button>
        </div>

        {/* Results View */}
        <div className="w-full md:w-2/3 bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-2xl p-6 flex flex-col relative overflow-hidden">
          <div className="flex justify-between items-center mb-6 border-b-4 border-black pb-4">
            <h3 className="text-2xl font-display text-black uppercase tracking-widest">Generated View</h3>
            {queryResults && (
              <span className={`px-4 py-2 rounded-lg border-2 border-black text-sm font-display uppercase ${validationStatus === 'success' ? 'bg-comic-green text-black' : 'bg-comic-yellow text-black'}`}>
                {queryResults.length} Controls Found
              </span>
            )}
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col gap-4 pr-2">
            {!queryResults && (
              <div className="flex-1 flex flex-col items-center justify-center text-black opacity-60">
                 <Play className="w-16 h-16 mb-4 text-black border-4 border-black rounded-full p-2 bg-comic-yellow" fill="currentColor"/>
                 <span className="font-display text-2xl uppercase tracking-widest">Awaiting Query Execution...</span>
              </div>
            )}
            
            {queryResults && queryResults.length === 0 && (
              <div className="flex-1 flex flex-col items-center justify-center text-black opacity-60">
                 <AlertCircle className="w-16 h-16 mb-4 text-black bg-comic-red rounded-full border-4 border-black p-2 text-white" />
                 <span className="font-display text-2xl uppercase tracking-widest">No controls match this query!</span>
              </div>
            )}

            {queryResults && queryResults.map(control => (
              <div key={control.id} className="bg-white rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-4 border-black p-4 animate-tag-pop">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-display text-black uppercase tracking-widest bg-comic-cyan border-2 border-black px-2 py-0.5 rounded-sm">
                    {control.id}
                  </span>
                  <span className="font-bold font-sans text-black">{control.name}</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                   {Object.entries(filters).map(([theme, value]) => {
                     if (value && (control.attributes[theme as keyof typeof control.attributes] as string[]).includes(value)) {
                       return (
                         <span key={theme} className="text-[10px] font-display uppercase tracking-wider bg-comic-yellow text-black border-2 border-black px-2 py-1 rounded-sm">
                           {value}
                         </span>
                       );
                     }
                     return null;
                   })}
                </div>
              </div>
            ))}
          </div>

          {validationStatus === 'error' && queryResults && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-comic-red text-white font-sans font-bold px-6 py-3 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-4 border-black flex items-center gap-2 animate-tag-shake">
              <AlertCircle size={24} /> That view doesn't perfectly match the request!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
