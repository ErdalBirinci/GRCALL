import React, { useState, useMemo } from 'react';
import { ISO27028_DB } from '../lib/iso27028';
import { Target, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from '../lib/delight';

interface GameState {
  currentPhase: number;
  score: number;
  focus: number;
}

interface Phase2Props {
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

export default function Phase2({ onComplete, setGameState }: Phase2Props) {
  const controls = useMemo(() => {
    return [...ISO27028_DB.controls].sort(() => Math.random() - 0.5).slice(0, 8);
  }, []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [success, setSuccess] = useState(false);

  const currentControl = controls[currentIndex];
  const isComplete = currentIndex >= controls.length;

  const handleVerify = () => {
    const newErrors: Record<string, boolean> = {};
    let hasError = false;

    THEMES.forEach(theme => {
      const selectedValue = selected[theme.id];
      // Type assertion since we know it's one of the attributes
      const validValues = currentControl.attributes[theme.id as keyof typeof currentControl.attributes] as string[];
      
      if (!selectedValue || !validValues.includes(selectedValue)) {
        newErrors[theme.id] = true;
        hasError = true;
      }
    });

    setErrors(newErrors);

    if (hasError) {
      setGameState(prev => ({ ...prev, focus: Math.max(0, prev.focus - 5) }));
    } else {
      setGameState(prev => ({ ...prev, score: prev.score + 100 }));
      setSuccess(true);
      toast("Perfect Alignment!", "Correct attributes tagged.", "success");
      setTimeout(() => {
        setSuccess(false);
        setSelected({});
        setErrors({});
        setCurrentIndex(prev => prev + 1);
      }, 1500);
    }
  };

  if (isComplete) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6 text-center animate-tag-pop pt-10">
        <div className="w-24 h-24 bg-comic-green rounded-full flex items-center justify-center text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-4">
           <CheckCircle2 size={48} />
        </div>
        <h2 className="text-5xl font-display text-black">Assessment Complete!</h2>
        <p className="text-black font-bold font-sans text-xl max-w-md">
          You've successfully mapped attributes to {controls.length} controls. Your foundational architecture is getting stronger!
        </p>
        <button
          onClick={() => {
            toast("Phase 2 Complete!", "Ready for Phase 3.", "info");
            onComplete();
          }}
          className="mt-8 px-10 py-4 bg-comic-cyan text-black uppercase rounded-xl font-display text-2xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          Proceed to Phase 3
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full space-y-6 w-full max-w-5xl mx-auto">
      <div className="text-center">
        <h2 className="text-4xl font-display text-black">Phase 2: Tagging the Raw Controls</h2>
        <p className="text-black font-bold font-sans text-lg mt-2">Read the security control and assign the correct attributes! <br/> Progress: {currentIndex + 1} / {controls.length}</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative">
        <div className={`w-full bg-white border-8 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] rounded-2xl p-8 md:p-12 transition-all duration-300 ${success ? 'scale-105 border-comic-green bg-green-50 shadow-[0_0_0_0_rgba(0,0,0,1)]' : ''}`}>
          
          <div className="flex justify-between items-center mb-8 border-b-4 border-black pb-6">
            <span className="px-4 py-2 bg-comic-yellow text-black border-2 border-black rounded-lg text-sm font-display tracking-widest">
              Control {currentControl.id}
            </span>
            <span className="text-sm font-display text-black tracking-widest">
              Assessment Board
            </span>
          </div>

          <div className="text-center mb-10">
            <h3 className="text-4xl md:text-5xl font-sans font-bold text-black tracking-tight leading-tight mb-2">
              "{currentControl.name}"
            </h3>
            {success && (
              <p className="text-green-500 font-bold animate-tag-pop">Perfect Alignment!</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
            {THEMES.map(theme => (
              <div key={theme.id} className="flex flex-col gap-2">
                <label className="text-sm uppercase font-display text-black tracking-wider px-1">
                  {theme.title}
                </label>
                <select
                  value={selected[theme.id] || ''}
                  onChange={(e) => setSelected(prev => ({ ...prev, [theme.id]: e.target.value }))}
                  disabled={success}
                  className={`w-full p-3 rounded-lg bg-white border-4 outline-none font-sans font-bold text-black transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 appearance-none truncate
                    ${errors[theme.id] ? 'border-comic-red bg-red-50 focus:border-comic-red animate-tag-shake' : 'border-black focus:border-comic-blue focus:bg-comic-yellow'}
                  `}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 0.75rem center',
                    backgroundSize: '1em',
                    paddingRight: '2rem'
                  }}
                >
                  <option value="" disabled>Select...</option>
                  {theme.options.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
             <button
                onClick={handleVerify}
                disabled={success}
                className="px-10 py-4 bg-comic-red text-white uppercase rounded-xl font-display text-2xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50 disabled:transform-none"
              >
                Verify Alignment!
             </button>
          </div>

        </div>
      </div>
    </div>
  );
}
