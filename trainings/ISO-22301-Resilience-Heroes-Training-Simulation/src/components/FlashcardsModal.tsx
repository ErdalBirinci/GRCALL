import React, { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Shuffle, Sparkles, RotateCw } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface Flashcard {
  id: number;
  clause: string;
  question: string;
  answer: string;
  hint: string;
}

const FLASHCARDS: Flashcard[] = [
  { id: 1, clause: 'Clause 4.1', question: 'What is PESTLE used for in ISO 22301?', answer: 'Evaluating external context issues (Political, Economic, Social, Technological, Legal, Environmental).', hint: 'Strategic environmental analysis tool.' },
  { id: 2, clause: 'Clause 4.3', question: 'What is required when excluding parts of the organization from the BCMS scope?', answer: 'Explicit documentation and rigorous justification proving it does not affect the organization\'s ability to deliver critical products and services.', hint: 'Cannot arbitrarily exclude critical services.' },
  { id: 3, clause: 'Clause 5.1', question: 'Can top management delegate their ultimate accountability for the BCMS?', answer: 'NO! Top management retains ultimate accountability and responsibility for the effectiveness of the BCMS.', hint: 'Executive accountability is non-delegable.' },
  { id: 4, clause: 'Clause 5.2', question: 'What three core commitments must every ISO 22301 Business Continuity Policy contain?', answer: '1) Commitment to satisfy applicable requirements. 2) Commitment to continual improvement of the BCMS. 3) Framework for setting BC objectives.', hint: 'Compliance, improvement, objectives framework.' },
  { id: 5, clause: 'Clause 6.2', question: 'What does SMART stand for when setting Business Continuity Objectives?', answer: 'Specific, Measurable, Achievable, Relevant, and Time-bound.', hint: 'Standard quality criteria for objectives.' },
  { id: 6, clause: 'Clause 8.2.2', question: 'Define MTPD, RTO, and RPO in a Business Impact Analysis.', answer: 'MTPD: Maximum Tolerable Period of Disruption. RTO: Recovery Time Objective (target recovery time). RPO: Recovery Point Objective (maximum acceptable data loss gap in time).', hint: 'Survival limits and recovery targets.' },
  { id: 7, clause: 'Clause 8.3', question: 'Is paying a ransomware hacker considered an ISO 22301 approved BC Strategy?', answer: 'NO! Ransom payments do not guarantee operational restoration and violate sound risk management.', hint: 'Criminal extortion is not an ISO control.' },
  { id: 8, clause: 'Clause 8.5', question: 'Why are regular BCP exercises and drills mandatory under ISO 22301?', answer: 'To validate continuity arrangements in practice, identify gaps, and ensure plans work when real disasters strike.', hint: 'Untested plans are just fairy tales.' },
  { id: 9, clause: 'Clause 9.2', question: 'Who can perform internal ISO 22301 audits?', answer: 'Trained, impartial internal auditors who do NOT audit their own work or departments.', hint: 'Auditor objectivity is mandatory.' },
  { id: 10, clause: 'Clause 10.1', question: 'What is the correct sequence when handling an incident non-conformity?', answer: '1) React / contain. 2) Investigate root cause. 3) Issue Corrective Action Plan (CAP). 4) Verify effectiveness.', hint: 'Root cause analysis and CAPA.' }
];

export function FlashcardsModal({ onClose }: { onClose: () => void }) {
  const [cards, setCards] = useState<Flashcard[]>(FLASHCARDS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const current = cards[currentIndex];

  const handleNext = () => {
    soundFx.pageTurn();
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    soundFx.pageTurn();
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const shuffleCards = () => {
    soundFx.pop();
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-3xl shadow-md max-w-xl w-full flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-cyan-400 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-black fill-cyan-200" />
            <div>
              <h2 className="text-2xl font-bangers tracking-wide text-black">ISO 22301 Flashcard Study Deck</h2>
              <p className="text-xs font-bold text-slate-800">Card {currentIndex + 1} of {cards.length}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={shuffleCards}
              title="Shuffle Deck"
              className="w-9 h-9 bg-white text-black font-bangers rounded-xl border-2 border-black flex items-center justify-center hover:bg-yellow-200 transition shadow-md"
            >
              <Shuffle className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                soundFx.pop();
                onClose();
              }}
              className="w-9 h-9 bg-black text-white font-bangers rounded-xl border-2 border-black flex items-center justify-center hover:bg-slate-800 transition shadow-md text-lg"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex flex-col items-center">
          <div
            onClick={() => {
              soundFx.pop();
              setIsFlipped(!isFlipped);
            }}
            className={`w-full min-h-[260px] bg-white border-4 border-black rounded-3xl p-6 shadow-md cursor-pointer transition-all duration-300 flex flex-col justify-between relative select-none ${
              isFlipped ? 'bg-yellow-50 border-cyan-600' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-yellow-300 text-black font-bangers text-xs rounded-xl border-2 border-black">
                {current.clause}
              </span>
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                <RotateCw className="w-3.5 h-3.5" /> Click card to flip
              </span>
            </div>

            <div className="my-6 text-center">
              {!isFlipped ? (
                <div>
                  <h3 className="font-bangers text-2xl text-black tracking-wide mb-3">{current.question}</h3>
                  <p className="text-xs font-bold text-slate-500 italic">💡 Hint: {current.hint}</p>
                </div>
              ) : (
                <div>
                  <span className="text-xs font-bangers text-cyan-600 uppercase tracking-widest block mb-2">Answer:</span>
                  <p className="font-bold text-lg text-slate-800 leading-relaxed">{current.answer}</p>
                </div>
              )}
            </div>

            <div className="text-center text-xs font-bangers text-slate-400">
              {isFlipped ? '✨ Showing Answer' : '❓ Showing Question'}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between w-full mt-6">
            <button
              onClick={handlePrev}
              className="flex items-center gap-2 px-4 py-2 bg-white text-black font-bangers rounded-xl border-2 border-black shadow-md hover:bg-slate-100 transition"
            >
              <ChevronLeft className="w-5 h-5" /> Previous Card
            </button>
            <button
              onClick={() => {
                soundFx.pop();
                setIsFlipped(!isFlipped);
              }}
              className="px-5 py-2 bg-yellow-400 text-black font-bangers rounded-xl border-2 border-black shadow-md hover:bg-yellow-300 transition"
            >
              {isFlipped ? 'Show Question' : 'Reveal Answer'}
            </button>
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-400 text-black font-bangers rounded-xl border-2 border-black shadow-md hover:bg-cyan-300 transition"
            >
              Next Card <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
