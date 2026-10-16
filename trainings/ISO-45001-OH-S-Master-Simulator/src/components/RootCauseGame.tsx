import React, { useState } from 'react';
import { Target, CheckCircle } from 'lucide-react';

interface RootCauseGameProps {
  onComplete: () => void;
}

interface WhyStep {
  level: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const WHYS: WhyStep[] = [
  {
    level: 1,
    question: 'Why 1: Why did the forklift slip and crash into the racking?',
    options: [
      'The driver was listening to loud music on headphones.',
      'There was a puddle of hydraulic oil on the warehouse floor.',
      'The forklift tires were brand new.',
      'The warehouse lights were too bright.'
    ],
    correctIndex: 1,
    explanation: 'Correct! The immediate physical symptom was slipping on hydraulic oil.'
  },
  {
    level: 2,
    question: 'Why 2: Why was there a puddle of hydraulic oil on the floor?',
    options: [
      'A hydraulic hose on Forklift #4 ruptured due to aging wear.',
      'Someone spilled their coffee.',
      'It rained inside the warehouse roof.',
      'The cleaning crew forgot to mop.'
    ],
    correctIndex: 0,
    explanation: 'Correct! The hose ruptured due to lack of scheduled replacement.'
  },
  {
    level: 3,
    question: 'Why 3: Why did the hydraulic hose rupture without being replaced?',
    options: [
      'The maintenance team was too lazy.',
      'Preventive maintenance schedules were skipped due to production pressure.',
      'Hydraulic hoses never need replacement.',
      'Spare parts were too expensive.'
    ],
    correctIndex: 1,
    explanation: 'Correct! Skipping preventive maintenance under production pressure is a systemic management failure.'
  },
  {
    level: 4,
    question: 'Why 4 (Root Cause): What is the systemic root cause under ISO 45001 Clause 10?',
    options: [
      'Lack of a robust Preventive Maintenance Management System and resource prioritization for safety over speed.',
      'Firing the forklift driver immediately.',
      'Painting the floor bright yellow.',
      'Banning all forklifts from the facility.'
    ],
    correctIndex: 0,
    explanation: 'Correct! The true root cause is inadequate preventive maintenance management and safety resource prioritization.'
  }
];

export const RootCauseGame: React.FC<RootCauseGameProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const step = WHYS[currentStep];

  const handleSelect = (optionIndex: number) => {
    const correct = optionIndex === step.correctIndex;
    setIsCorrect(correct);
    setFeedback(step.explanation);
    if (correct) {
      setSelectedAnswers([...selectedAnswers, optionIndex]);
    }
  };

  const handleNext = () => {
    if (currentStep < WHYS.length - 1) {
      setCurrentStep(currentStep + 1);
      setIsCorrect(null);
      setFeedback(null);
    } else {
      setCurrentStep(WHYS.length);
    }
  };

  const finished = currentStep >= WHYS.length;

  return (
    <div className="bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 my-6">
      <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-3">
        <div>
          <span className="bg-amber-400 text-black font-black px-3 py-1 border-2 border-black rounded-md text-xs uppercase tracking-wider">
            ISO 45001 CLAUSE 10 EXERCISE
          </span>
          <h3 className="text-xl font-black mt-2">The 5 Whys Root Cause Analyzer</h3>
          <p className="text-sm text-gray-600">
            Uncover the deep systemic root cause of the forklift accident step by step!
          </p>
        </div>
        <span className="bg-black text-white px-3 py-1 font-black text-sm rounded-lg">
          Step {Math.min(currentStep + 1, WHYS.length)} of {WHYS.length}
        </span>
      </div>

      {!finished ? (
        <div className="my-4">
          <div className="p-4 bg-amber-50 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] mb-4">
            <h4 className="font-black text-lg text-black">{step.question}</h4>
          </div>

          <div className="space-y-3">
            {step.options.map((opt, i) => {
              const isSelected = isCorrect !== null && i === step.correctIndex;
              const isWrongSelected = isCorrect === false && feedback && i !== step.correctIndex; // user might have clicked
              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={isCorrect === true}
                  className={`w-full text-left p-4 border-3 border-black rounded-xl font-bold transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                    isSelected
                      ? 'bg-emerald-200 text-emerald-900'
                      : 'bg-white hover:bg-gray-50 active:translate-x-1 active:translate-y-1'
                  }`}
                >
                  <span className="inline-block w-6 h-6 rounded-full bg-black text-white text-center text-xs leading-6 mr-2 font-black">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {feedback && (
            <div
              className={`mt-4 p-4 border-3 border-black rounded-xl ${
                isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
              } shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]`}
            >
              <p className="font-black mb-1">{isCorrect ? '✓ Correct!' : '✗ Try again!'}</p>
              <p className="text-sm font-medium">{feedback}</p>
              {isCorrect && (
                <button
                  onClick={handleNext}
                  className="mt-4 px-6 py-2 bg-black text-white font-black rounded-xl hover:bg-gray-800 border-2 border-black"
                >
                  {currentStep < WHYS.length - 1 ? 'NEXT WHY? →' : 'COMPLETE ROOT CAUSE ANALYSIS 🎉'}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-2 font-black text-2xl text-emerald-900 mb-2">
            <CheckCircle className="w-8 h-8 stroke-[3]" /> Root Cause Successfully Solved!
          </div>
          <p className="text-base font-bold text-gray-800 mb-6 max-w-lg mx-auto">
            By drilling down past symptoms to preventive maintenance failures, you fulfilled ISO 45001 Clause 10 corrective action requirements!
          </p>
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
