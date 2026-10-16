import React, { useState, useEffect } from 'react';
import { ISO27028_DB } from '../lib/iso27028';
import { CheckCircle2, Sun, Clock, AlertCircle } from 'lucide-react';
import { toast } from '../lib/delight';

interface GameState {
  currentPhase: number;
  score: number;
  focus: number;
}

interface Phase5Props {
  onComplete: () => void;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

const THEMES = [
  { id: 'controlType', title: 'Control Type', options: ISO27028_DB.attributeThemes.controlType },
  { id: 'infoSecProperties', title: 'InfoSec Prop.', options: ISO27028_DB.attributeThemes.infoSecProperties },
  { id: 'cybersecurityConcepts', title: 'Cyber Concept', options: ISO27028_DB.attributeThemes.cybersecurityConcepts },
  { id: 'operationalCapabilities', title: 'Op. Capability', options: ISO27028_DB.attributeThemes.operationalCapabilities },
  { id: 'securityDomains', title: 'Security Domain', options: ISO27028_DB.attributeThemes.securityDomains }
] as const;

const ERROR_CONFIG = [
  { id: '8.11', theme: 'infoSecProperties', wrongValue: ['Availability'] },
  { id: '8.15', theme: 'controlType', wrongValue: ['Preventive'] },
  { id: '7.1', theme: 'securityDomains', wrongValue: ['Resilience'] },
  { id: '5.24', theme: 'controlType', wrongValue: ['Preventive'] },
  { id: '5.18', theme: 'cybersecurityConcepts', wrongValue: ['Recover'] }
];

const INITIAL_IDS = ['5.1', '5.7', '5.9', '5.10', '5.18', '5.19', '5.24', '5.30', '6.3', '7.1', '7.3', '8.1', '8.11', '8.13', '8.15'];

export default function Phase5({ onComplete, setGameState }: Phase5Props) {
  const [tableData, setTableData] = useState<any[]>([]);
  const [fixedErrors, setFixedErrors] = useState<Set<string>>(new Set());
  const [timeLeft, setTimeLeft] = useState(900); // 15 mins
  const [editingCell, setEditingCell] = useState<{rowId: string, themeId: string} | null>(null);
  const [errorCell, setErrorCell] = useState<{rowId: string, themeId: string} | null>(null);

  useEffect(() => {
    const initialData = INITIAL_IDS.map(id => {
      const correct = ISO27028_DB.getControlById(id)!;
      const errorConf = ERROR_CONFIG.find(e => e.id === id);
      
      let attributes = { ...correct.attributes };
      if (errorConf) {
        attributes = {
          ...attributes,
          [errorConf.theme]: errorConf.wrongValue
        };
      }
      
      return {
        id: correct.id,
        name: correct.name,
        attributes
      };
    });
    setTableData(initialData);
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && fixedErrors.size < 5) {
      const timerId = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timerId);
    }
  }, [timeLeft, fixedErrors.size]);

  const handleCellChange = (rowId: string, themeId: string, value: string) => {
    const correctControl = ISO27028_DB.getControlById(rowId)!;
    const validValues = correctControl.attributes[themeId as keyof typeof correctControl.attributes] as string[];

    if (validValues.includes(value)) {
      setTableData(prev => prev.map(row => {
        if (row.id === rowId) {
          return {
            ...row,
            attributes: {
              ...row.attributes,
              [themeId]: validValues
            }
          };
        }
        return row;
      }));

      const errorConf = ERROR_CONFIG.find(e => e.id === rowId && e.theme === themeId);
      if (errorConf && !fixedErrors.has(rowId)) {
        setFixedErrors(prev => new Set(prev).add(rowId));
        setGameState(prev => ({ ...prev, score: prev.score + 200 }));
        toast("Error Fixed!", `Corrected ${rowId} attribute.`, "success");
      }
      setEditingCell(null);
    } else {
      setErrorCell({ rowId, themeId });
      setGameState(prev => ({ ...prev, focus: Math.max(0, prev.focus - 5) }));
      setTimeout(() => setErrorCell(null), 500);
    }
  };

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timeString = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  const sunProgress = ((900 - Math.max(0, timeLeft)) / 900) * 100;

  const isComplete = fixedErrors.size === 5;
  const isGameOver = timeLeft <= 0 && !isComplete;

  if (isComplete || isGameOver) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6 text-center animate-tag-pop pt-10">
        <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] border-4 border-black ${isComplete ? 'bg-comic-green text-black' : 'bg-comic-red text-white'}`}>
           {isComplete ? <CheckCircle2 size={48} /> : <AlertCircle size={48} />}
        </div>
        <h2 className="text-5xl font-display text-black">
          {isComplete ? 'Database Audited Successfully!' : 'Sun Has Set!'}
        </h2>
        <p className="text-black font-bold font-sans text-xl max-w-md">
          {isComplete 
            ? "You've successfully corrected all inconsistencies in the database!" 
            : "The deadline passed before you could fix all the attributes. Still, great effort!"}
        </p>
        <button
          onClick={() => {
            if (isComplete) {
              toast("Auditor Extraordinaire!", "All database errors fixed.", "success");
            }
            onComplete();
          }}
          className="mt-8 px-10 py-4 bg-comic-cyan text-black uppercase rounded-xl font-display text-2xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          Complete Architecture
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full space-y-4 w-full max-w-6xl mx-auto">
      <div className="text-center">
        <h2 className="text-4xl font-display text-black">Phase 5: The Messy Database</h2>
        <p className="text-black font-bold font-sans text-lg mt-2">
          A junior analyst mixed up some attributes. Spot and fix the 5 logical errors before the sun sets!
        </p>
      </div>

      {/* Timer Bar */}
      <div className="flex flex-wrap items-center gap-4 px-4">
        <div className="flex items-center gap-2 font-display text-black text-xl bg-white px-4 py-2 rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-4 border-black">
          <Clock size={24} className="text-black" />
          {timeString}
        </div>
        <div className="flex-1 h-12 bg-white rounded-full relative shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-4 border-black overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-comic-cyan via-comic-yellow to-comic-purple opacity-50"></div>
          <div 
            className="absolute top-1/2 -translate-y-1/2 transition-all duration-1000 ease-linear z-10"
            style={{ left: `calc(${sunProgress}% - 16px)` }}
          >
            <Sun className="text-comic-yellow fill-comic-yellow w-10 h-10 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] animate-spin-slow" />
          </div>
        </div>
        <div className="font-display text-xl text-black bg-white px-4 py-2 rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-4 border-black">
          Fixed: <span className="text-comic-pink bg-black px-2 py-0.5 rounded-sm">{fixedErrors.size} / 5</span>
        </div>
      </div>

      {/* Database Table */}
      <div className="flex-1 overflow-auto bg-white rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] border-4 border-black">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-comic-cyan sticky top-0 z-10 border-b-4 border-black">
            <tr>
              <th className="p-3 font-display text-black uppercase tracking-widest text-sm border-r-4 border-black">ID</th>
              <th className="p-3 font-display text-black uppercase tracking-widest text-sm border-r-4 border-black">Control Name</th>
              {THEMES.map(t => <th key={t.id} className="p-3 font-display text-black uppercase tracking-widest text-sm border-r-4 border-black last:border-r-0">{t.title}</th>)}
            </tr>
          </thead>
          <tbody>
            {tableData.map(row => (
              <tr key={row.id} className="border-b-4 border-black hover:bg-slate-100 transition-colors">
                <td className="p-3 font-bold font-sans text-black whitespace-nowrap border-r-4 border-black">{row.id}</td>
                <td className="p-3 font-bold font-sans text-black min-w-[200px] border-r-4 border-black">{row.name}</td>
                {THEMES.map((theme, idx) => {
                  const isEditing = editingCell?.rowId === row.id && editingCell?.themeId === theme.id;
                  const isError = errorCell?.rowId === row.id && errorCell?.themeId === theme.id;
                  const values = row.attributes[theme.id] as string[];
                  
                  const wasError = ERROR_CONFIG.some(e => e.id === row.id && e.theme === theme.id);
                  const isFixed = wasError && fixedErrors.has(row.id);

                  return (
                    <td 
                      key={theme.id} 
                      className={`p-2 relative min-w-[140px] border-r-4 border-black last:border-r-0 ${isError ? 'animate-tag-shake bg-comic-red' : ''} ${isFixed ? 'bg-comic-green' : ''}`}
                    >
                      <div 
                        className="w-full h-full min-h-[32px] flex items-center cursor-pointer hover:bg-black/5 rounded p-1 transition-colors"
                        onClick={() => !isFixed && setEditingCell({ rowId: row.id, themeId: theme.id })}
                      >
                        {isEditing ? (
                          <select 
                            autoFocus
                            onBlur={() => setEditingCell(null)}
                            onChange={(e) => handleCellChange(row.id, theme.id, e.target.value)}
                            className="absolute inset-1 w-[calc(100%-8px)] p-1 border-4 border-black rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-white z-20 outline-none text-xs font-bold font-sans text-black appearance-none"
                          >
                            <option value="">Select correction...</option>
                            {theme.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                          </select>
                        ) : (
                          <div className="flex flex-wrap gap-1">
                            {values.map(v => (
                              <span key={v} className={`px-2 py-1 rounded text-[10px] font-display uppercase tracking-widest border-2 border-black ${isFixed ? 'bg-white text-black' : (isError ? 'bg-black text-white' : 'bg-comic-yellow text-black')}`}>
                                {v}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
