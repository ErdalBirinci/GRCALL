import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface HazardSpotterGameProps {
  onComplete: () => void;
}

interface HazardPin {
  id: string;
  title: string;
  description: string;
  x: number; // percentage
  y: number; // percentage
  risk: 'High' | 'Medium';
}

const HAZARDS: HazardPin[] = [
  {
    id: 'h1',
    title: 'Unguarded Rotating Conveyor Belt',
    description: 'Exposed pinch point on conveyor belt without fixed guard (Clause 6.1.2 & 8.1.2).',
    x: 25,
    y: 40,
    risk: 'High',
  },
  {
    id: 'h2',
    title: 'Blocked Electrical Panel',
    description: 'Cardboard boxes blocking immediate access to emergency electrical breaker switch.',
    x: 75,
    y: 30,
    risk: 'High',
  },
  {
    id: 'h3',
    title: 'Chemical Spill on Walkway',
    description: 'Unlabeled solvent puddle causing slip and inhalation hazard without spill kit.',
    x: 50,
    y: 70,
    risk: 'High',
  },
  {
    id: 'h4',
    title: 'Worker without Safety Glasses',
    description: 'Grinding operation underway while operator lacks mandated eye protection.',
    x: 80,
    y: 75,
    risk: 'Medium',
  },
];

export const HazardSpotterGame: React.FC<HazardSpotterGameProps> = ({ onComplete }) => {
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [selectedHazard, setSelectedHazard] = useState<HazardPin | null>(null);

  const handleSpot = (hazard: HazardPin) => {
    if (!foundIds.includes(hazard.id)) {
      const nextFound = [...foundIds, hazard.id];
      setFoundIds(nextFound);
      setSelectedHazard(hazard);
    } else {
      setSelectedHazard(hazard);
    }
  };

  const allFound = foundIds.length === HAZARDS.length;

  return (
    <div className="bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 my-6">
      <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-3">
        <div>
          <span className="bg-amber-400 text-black font-black px-3 py-1 border-2 border-black rounded-md text-xs uppercase tracking-wider">
            ISO 45001 INTERACTIVE EXERCISE
          </span>
          <h3 className="text-xl font-black mt-2">Factory Floor Hazard Spotter</h3>
          <p className="text-sm text-gray-600">
            Click on all 4 hidden workplace hazards in the warehouse diagram below! ({foundIds.length}/{HAZARDS.length} Found)
          </p>
        </div>
        {allFound && (
          <span className="bg-emerald-400 text-black font-black px-4 py-2 border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] animate-bounce">
            🎉 ALL HAZARDS FOUND!
          </span>
        )}
      </div>

      {/* Simulated Factory Floor Diagram */}
      <div className="relative w-full h-80 bg-amber-50 border-4 border-black rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
        {/* Background grid lines to look like blueprint */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000010_1px,transparent_1px),linear-gradient(to_bottom,#00000010_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        {/* Warehouse Layout Drawing */}
        <div className="absolute inset-4 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center pointer-events-none">
          <span className="text-gray-400 font-bold uppercase tracking-widest text-lg">Apex Factory Floor - Zone B</span>
        </div>

        {/* Hazard Hotspots */}
        {HAZARDS.map((h) => {
          const isFound = foundIds.includes(h.id);
          return (
            <button
              key={h.id}
              onClick={() => handleSpot(h)}
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-3 border-black flex items-center justify-center font-black text-lg transition-all ${
                isFound
                  ? 'bg-emerald-400 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] scale-110'
                  : 'bg-red-500 text-white animate-pulse shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-125'
              }`}
              title={h.title}
            >
              {isFound ? <CheckCircle className="w-6 h-6 stroke-[3]" /> : <AlertTriangle className="w-6 h-6 stroke-[3]" />}
            </button>
          );
        })}
      </div>

      {/* Selected Hazard Info */}
      {selectedHazard ? (
        <div className="mt-4 p-4 bg-amber-100 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 font-black text-lg text-black mb-1">
            <Info className="w-5 h-5" />
            <span>{selectedHazard.title}</span>
            <span className={`text-xs px-2 py-0.5 border border-black rounded ${selectedHazard.risk === 'High' ? 'bg-red-400 text-white' : 'bg-yellow-300 text-black'}`}>
              {selectedHazard.risk} Risk
            </span>
          </div>
          <p className="text-sm font-medium text-gray-800">{selectedHazard.description}</p>
        </div>
      ) : (
        <div className="mt-4 p-4 bg-gray-50 border-2 border-black border-dashed rounded-xl text-center text-gray-500 text-sm font-bold">
          Click on any pulsing red hazard marker on the floor plan above to inspect details!
        </div>
      )}

      {allFound && (
        <div className="mt-6 text-center">
          <button
            onClick={onComplete}
            className="px-8 py-3 bg-emerald-400 hover:bg-emerald-500 text-black font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 transition-all text-lg"
          >
            PROCEED TO QUIZ & THEORY →
          </button>
        </div>
      )}
    </div>
  );
};
