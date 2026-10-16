import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';

interface EmergencyDrillGameProps {
  onBack: () => void;
  onAddPoints: (pts: number) => void;
  onComplete?: () => void;
}

export const EmergencyDrillGame: React.FC<EmergencyDrillGameProps> = ({ onBack, onAddPoints, onComplete }) => {
  const [step, setStep] = useState(1);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [selectedChoices, setSelectedChoices] = useState<Record<number, number>>({});

  const drillSteps = [
    {
      id: 1,
      title: "Step 1: Chemical Solvent Drum Leaking!",
      description: "A forklift punctured a 200L drum of solvent in Warehouse Sector B. What is the immediate first action required under Clause 8.2?",
      options: [
        { text: "Run away and lock the warehouse doors.", correct: false, feedback: "Incorrect! Abandoning the spill without warning creates extreme hazard." },
        { text: "Sound the alarm, secure the immediate area, and notify the Environmental Officer and emergency team.", correct: true, feedback: "Spot on! Immediate notification and area containment are vital." },
        { text: "Wash the solvent down the nearest storm drain with a fire hose.", correct: false, feedback: "Disastrous! Washing solvents into storm drains causes severe water pollution and heavy fines." }
      ]
    },
    {
      id: 2,
      title: "Step 2: Deploying the Spill Kit",
      description: "You arrive with the hazardous spill kit. Which material should you deploy first to contain the flowing puddle?",
      options: [
        { text: "Absorbent absorbent pads placed directly on top of the drain grates and perimeter dike.", correct: true, feedback: "Correct! Diking and blocking floor drains prevents liquid spread." },
        { text: "Office paper shreddings.", correct: false, feedback: "Incorrect! Paper shreddings will dissolve and create a flammable mess." },
        { text: "Drinking water.", correct: false, feedback: "Incorrect! Adding water will dilute and spread the solvent further." }
      ]
    },
    {
      id: 3,
      title: "Step 3: Post-Spill Corrective Action",
      description: "The spill is contained and cleaned up safely. What mandatory action must follow according to Clause 10.1?",
      options: [
        { text: "Pretend nothing happened so management doesn't get upset.", correct: false, feedback: "Incorrect! Cover-ups violate ISO 14001 integrity." },
        { text: "Investigate root cause (why did the forklift puncture the drum?), document incident report, and update risk register.", correct: true, feedback: "Perfect! Root cause analysis prevents repeat incidents." }
      ]
    }
  ];

  const handleChooseOption = (stepId: number, optIndex: number, isCorrect: boolean) => {
    setSelectedChoices(prev => ({ ...prev, [stepId]: optIndex }));
    if (isCorrect) {
      setScore(prev => prev + 100);
    }
  };

  const handleNextStep = () => {
    if (step < drillSteps.length) {
      setStep(prev => prev + 1);
    } else {
      setCompleted(true);
      onAddPoints(score + (selectedChoices[step] !== undefined ? 50 : 0));
      if (onComplete) onComplete();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between bg-white border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_0_#000]">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-neutral-100 hover:bg-neutral-200 border-2 border-black rounded-xl font-bold text-sm shadow-[2px_2px_0_0_#000]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Hub
        </button>
        <div className="text-center">
          <span className="text-xs font-black uppercase tracking-widest bg-amber-200 px-3 py-1 border border-black rounded-full">
            Clause 8.2 Simulation
          </span>
          <h2 className="text-xl font-black text-neutral-900 mt-1">Emergency Spill Drill</h2>
        </div>
        <button
          onClick={() => { setStep(1); setScore(0); setCompleted(false); setSelectedChoices({}); }}
          className="p-2 bg-amber-200 hover:bg-amber-300 border-2 border-black rounded-xl shadow-[2px_2px_0_0_#000]"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {!completed ? (
        <div className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <span className="text-xs font-black uppercase bg-yellow-300 px-3 py-1 border border-black rounded-full">
              Drill Step {step} of {drillSteps.length}
            </span>
            <span className="text-sm font-black text-emerald-700">Score: {score} PTS</span>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-neutral-900">{drillSteps[step - 1].title}</h3>
            <p className="text-base text-neutral-700 font-medium">{drillSteps[step - 1].description}</p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {drillSteps[step - 1].options.map((opt, idx) => {
              const isSelected = selectedChoices[step] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleChooseOption(step, idx, opt.correct)}
                  className={`text-left p-4 rounded-xl border-3 border-black font-bold text-sm md:text-base shadow-[3px_3px_0_0_#000] transition-all flex items-center justify-between ${
                    isSelected ? (opt.correct ? 'bg-emerald-200' : 'bg-rose-200') : 'bg-white hover:bg-neutral-50'
                  }`}
                >
                  <span>{opt.text}</span>
                  {isSelected && (
                    <span>{opt.correct ? <CheckCircle2 className="w-6 h-6 text-emerald-800" /> : <AlertTriangle className="w-6 h-6 text-rose-800" />}</span>
                  )}
                </button>
              );
            })}
          </div>

          {selectedChoices[step] !== undefined && (
            <div className={`p-4 rounded-xl border-2 border-black font-medium text-sm ${
              drillSteps[step - 1].options[selectedChoices[step]].correct ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
            }`}>
              <div className="font-black mb-1">
                {drillSteps[step - 1].options[selectedChoices[step]].correct ? '✅ Correct Action!' : '❌ Incorrect Action:'}
              </div>
              {drillSteps[step - 1].options[selectedChoices[step]].feedback}
            </div>
          )}

          <div className="pt-4 border-t-3 border-black flex justify-end">
            <button
              onClick={handleNextStep}
              disabled={selectedChoices[step] === undefined}
              className="px-8 py-3.5 bg-emerald-400 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed border-3 border-black rounded-xl font-black text-base shadow-[4px_4px_0_0_#000]"
            >
              {step === drillSteps.length ? 'Complete Drill 🎉' : 'Next Step →'}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-emerald-100 border-4 border-black rounded-3xl p-8 shadow-[8px_8px_0_0_#000] text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-300 border-3 border-black rounded-2xl mx-auto flex items-center justify-center text-4xl shadow-[4px_4px_0_0_#000]">
            🏆
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-black text-neutral-900">Emergency Spill Drill Passed!</h3>
            <p className="text-neutral-700 font-medium max-w-lg mx-auto">
              You successfully contained the chemical spill, deployed absorbent dikes, prevented storm drain contamination, and initiated root-cause corrective action.
            </p>
          </div>
          <div className="inline-block bg-yellow-300 border-3 border-black px-6 py-3 rounded-xl font-black text-xl shadow-[4px_4px_0_0_#000]">
            Total Drill Score: {score} Points! ⭐
          </div>
          <div className="pt-4">
            <button
              onClick={onBack}
              className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 border-3 border-black rounded-xl font-black text-base shadow-[4px_4px_0_0_#000]"
            >
              Return to Training Hub →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
