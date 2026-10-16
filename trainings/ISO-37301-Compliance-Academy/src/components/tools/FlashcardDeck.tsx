import React, { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';

const CARDS = [
  { term: 'Clause 4: Context of Organization', definition: 'Understanding internal/external issues and stakeholder expectations that affect the compliance management system.' },
  { term: 'Clause 5: Leadership', definition: 'Top management accountability, tone from the top, compliance policy, and organizational roles & authority.' },
  { term: 'Clause 6: Planning', definition: 'Compliance risk assessment, compliance obligations register, risk treatment, and compliance objectives.' },
  { term: 'Clause 7: Support', definition: 'Resources, competence, awareness, communication, and documented information control.' },
  { term: 'Clause 8: Operation', definition: 'Operational planning and control, third-party due diligence, financial controls, and speak-up channels.' },
  { term: 'Clause 9: Performance Evaluation', definition: 'Monitoring, measurement, internal audits, and top management review.' },
  { term: 'Clause 10: Improvement', definition: 'Handling non-conformities, root-cause corrective actions, and continual improvement.' },
  { term: 'Compliance Obligation', definition: 'Requirements an organization has to mandatory laws/regulations plus voluntary commitments.' },
  { term: 'Facilitation Payment', definition: 'Small bribe paid to expedite routine government actions; prohibited under ISO 37301.' }
];

export const FlashcardDeck: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const nextCard = () => {
    setFlipped(false);
    setCurrentIndex((currentIndex + 1) % CARDS.length);
  };

  const prevCard = () => {
    setFlipped(false);
    setCurrentIndex((currentIndex - 1 + CARDS.length) % CARDS.length);
  };

  const card = CARDS[currentIndex];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-purple-50 rounded-lg text-purple-600">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Interactive ISO 37301 Flashcards</h3>
            <p className="text-sm text-slate-600">Card {currentIndex + 1} of {CARDS.length}</p>
          </div>
        </div>
      </div>

      <div
        onClick={() => setFlipped(!flipped)}
        className="min-h-[160px] bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-purple-300 transition shadow-inner mb-4"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 mb-2">
          {flipped ? 'Definition / Explanation' : 'ISO Term / Clause (Click to Flip)'}
        </span>
        <p className="text-lg font-bold text-slate-800">
          {flipped ? card.definition : card.term}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={prevCard}
          className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>
        <button
          onClick={() => setFlipped(!flipped)}
          className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg"
          title="Flip card"
        >
          <RotateCw className="w-4 h-4" />
        </button>
        <button
          onClick={nextCard}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg flex items-center gap-1"
        >
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
