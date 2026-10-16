import React, { useState } from 'react';
import { ArrowDown, Check, RotateCcw } from 'lucide-react';

interface HierarchyPuzzleProps {
  onComplete: () => void;
}

interface ControlStep {
  id: string;
  level: number;
  name: string;
  description: string;
  example: string;
}

const CORRECT_HIERARCHY: ControlStep[] = [
  {
    id: 'c1',
    level: 1,
    name: '1. Elimination',
    description: 'Physically remove the hazard entirely from the workplace.',
    example: 'Removing work at height by assembling structures on the ground.',
  },
  {
    id: 'c2',
    level: 2,
    name: '2. Substitution',
    description: 'Replace the hazard with something less hazardous.',
    example: 'Replacing toxic solvent cleaner with water-based detergent.',
  },
  {
    id: 'c3',
    level: 3,
    name: '3. Engineering Controls',
    description: 'Isolate workers from the hazard using physical barriers or ventilation.',
    example: 'Installing machine guards, local exhaust ventilation, or interlocks.',
  },
  {
    id: 'c4',
    level: 4,
    name: '4. Administrative Controls',
    description: 'Change the way people work through policies, training, and job rotation.',
    example: 'Implementing safety signage, shift rotations, and lockout/tagout procedures.',
  },
  {
    id: 'c5',
    level: 5,
    name: '5. Personal Protective Equipment (PPE)',
    description: 'Protect workers with wearable gear (Last resort).',
    example: 'Providing safety helmets, earplugs, safety glasses, and steel-toe boots.',
  },
];

export const HierarchyPuzzle: React.FC<HierarchyPuzzleProps> = ({ onComplete }) => {
  const [items, setItems] = useState<ControlStep[]>(() => [...CORRECT_HIERARCHY].sort(() => Math.random() - 0.5));
  const [isCorrect, setIsCorrect] = useState(false);

  const moveUp = (index: number) => {
    if (index === 0) return;
    const next = [...items];
    const temp = next[index];
    next[index] = next[index - 1];
    next[index - 1] = temp;
    setItems(next);
    checkOrder(next);
  };

  const moveDown = (index: number) => {
    if (index === items.length - 1) return;
    const next = [...items];
    const temp = next[index];
    next[index] = next[index + 1];
    next[index + 1] = temp;
    setItems(next);
    checkOrder(next);
  };

  const checkOrder = (currentItems: ControlStep[]) => {
    const correct = currentItems.every((item, idx) => item.level === idx + 1);
    setIsCorrect(correct);
  };

  const resetOrder = () => {
    setItems([...CORRECT_HIERARCHY].sort(() => Math.random() - 0.5));
    setIsCorrect(false);
  };

  return (
    <div className="bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 my-6">
      <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-3">
        <div>
          <span className="bg-amber-400 text-black font-black px-3 py-1 border-2 border-black rounded-md text-xs uppercase tracking-wider">
            ISO 45001 CLAUSE 8 EXERCISE
          </span>
          <h3 className="text-xl font-black mt-2">Hierarchy of Controls Sorter</h3>
          <p className="text-sm text-gray-600">
            Arrange the 5 control measures from MOST effective (Top) to LEAST effective (Bottom) according to ISO 45001!
          </p>
        </div>
        <button
          onClick={resetOrder}
          className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-black px-3 py-2 border-2 border-black rounded-xl font-bold text-xs"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>

      <div className="space-y-3 my-4">
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`p-4 border-3 border-black rounded-xl flex items-center justify-between transition-all ${
              isCorrect ? 'bg-emerald-100' : index % 2 === 0 ? 'bg-amber-50' : 'bg-sky-50'
            } shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]`}
          >
            <div className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-full bg-black text-white font-black flex items-center justify-center text-sm">
                {index + 1}
              </span>
              <div>
                <h4 className="font-black text-base md:text-lg">{item.name}</h4>
                <p className="text-xs md:text-sm text-gray-700">{item.description}</p>
                <p className="text-xs font-semibold text-amber-900 mt-1 italic">Example: {item.example}</p>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <button
                onClick={() => moveUp(index)}
                disabled={index === 0 || isCorrect}
                className="p-1 bg-white border-2 border-black rounded hover:bg-gray-200 disabled:opacity-40"
                title="Move Up"
              >
                ▲
              </button>
              <button
                onClick={() => moveDown(index)}
                disabled={index === items.length - 1 || isCorrect}
                className="p-1 bg-white border-2 border-black rounded hover:bg-gray-200 disabled:opacity-40"
                title="Move Down"
              >
                ▼
              </button>
            </div>
          </div>
        ))}
      </div>

      {isCorrect ? (
        <div className="mt-6 p-4 bg-emerald-200 border-3 border-black rounded-xl text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center justify-center gap-2 font-black text-xl text-emerald-900 mb-2">
            <Check className="w-6 h-6 stroke-[3]" /> Perfect Hierarchy Order!
          </div>
          <p className="text-sm font-bold mb-4 text-gray-900">
            You successfully prioritized Elimination over PPE. Safety First!
          </p>
          <button
            onClick={onComplete}
            className="px-8 py-3 bg-emerald-400 hover:bg-emerald-500 text-black font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 transition-all text-lg"
          >
            PROCEED TO QUIZ & THEORY →
          </button>
        </div>
      ) : (
        <div className="mt-4 text-center text-sm font-bold text-gray-600">
          Hint: Remember that removing the hazard completely (Elimination) is always best, while PPE is the last line of defense.
        </div>
      )}
    </div>
  );
};
