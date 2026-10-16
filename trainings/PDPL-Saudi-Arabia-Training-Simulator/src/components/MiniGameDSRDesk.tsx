import React, { useState } from 'react';
import { DSR_TICKETS } from '../data/miniGamesData';
import { CheckCircle2, XCircle, Clock, ArrowRight } from 'lucide-react';

interface MiniGameDSRDeskProps {
  onGameComplete: (score: number) => void;
}

export const MiniGameDSRDesk: React.FC<MiniGameDSRDeskProps> = ({ onGameComplete }) => {
  const [ticketIndex, setTicketIndex] = useState(0);
  const [selectedAction, setSelectedAction] = useState<'FULFILL' | 'REJECT_WITH_REASON' | 'PARTIAL_FULFILL' | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const ticket = DSR_TICKETS[ticketIndex];

  const handleAction = (action: 'FULFILL' | 'REJECT_WITH_REASON' | 'PARTIAL_FULFILL') => {
    if (isSubmitted) return;
    setSelectedAction(action);
    setIsSubmitted(true);

    if (action === ticket.correctAction) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (ticketIndex < DSR_TICKETS.length - 1) {
      setTicketIndex(prev => prev + 1);
      setSelectedAction(null);
      setIsSubmitted(false);
    } else {
      setIsFinished(true);
      const score = Math.round((correctCount / DSR_TICKETS.length) * 100);
      onGameComplete(score);
    }
  };

  if (isFinished) {
    const score = Math.round((correctCount / DSR_TICKETS.length) * 100);
    return (
      <div className="app-border app-shadow-lg rounded-2xl p-6 sm:p-8 bg-sky-50 border-4 border-slate-900 text-slate-900 text-center animate-pop my-6">
        <div className="w-16 h-16 bg-sky-400 app-border rounded-full flex items-center justify-center text-3xl mx-auto mb-3 app-shadow-sm rotate-[3deg]">
          📬
        </div>
        <h3 className="font-black text-xl sm:text-2xl text-slate-900 uppercase tracking-tight mb-2">
          DSR DESK WORKBENCH COMPLETED!
        </h3>
        <div className="bg-white app-border rounded-xl p-4 max-w-xs mx-auto mb-4 app-shadow-sm">
          <div className="text-3xl font-black text-sky-600 font-mono">{score}%</div>
          <div className="text-xs font-extrabold text-slate-500 uppercase mt-1">
            {correctCount} / {DSR_TICKETS.length} DSR Tickets Handled Lawfully
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 max-w-md mx-auto mb-5 font-medium">
          You now navigate the delicate balance between individual Data Subject Rights under Article 4 and statutory legal retention rules under KSA law.
        </p>
      </div>
    );
  }

  return (
    <div className="app-border app-shadow-lg rounded-2xl p-5 sm:p-6 mb-6 bg-slate-900 text-white border-4 border-slate-950">
      
      {/* Workbench Header */}
      <div className="flex items-center justify-between border-b-2 border-slate-700 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <span className="bg-sky-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded app-border-sm uppercase">
            📬 WORKBENCH: DATA SUBJECT REQUEST DESK
          </span>
          <span className="text-xs font-mono text-amber-300 font-bold">
            Ticket {ticketIndex + 1} of {DSR_TICKETS.length}
          </span>
        </div>
        <div className="flex items-center space-x-1 text-xs font-black text-emerald-400 font-mono">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span>Statutory 30-Day Window</span>
        </div>
      </div>

      {/* Ticket Card */}
      <div className="bg-white text-slate-900 app-border p-5 rounded-2xl mb-5 app-shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">{ticket.avatar}</span>
            <div>
              <h5 className="font-extrabold text-sm text-slate-900">{ticket.customerName}</h5>
              <span className="text-[10px] font-bold text-slate-500 uppercase">Customer Requestor</span>
            </div>
          </div>
          <span className="bg-slate-900 text-amber-300 text-xs font-extrabold px-2.5 py-1 rounded app-border-sm uppercase">
            {ticket.ticketType}
          </span>
        </div>

        <div className="bg-slate-50 app-border-sm border-slate-300 p-3 rounded-xl mb-3 text-xs sm:text-sm font-medium text-slate-800 italic">
          "{ticket.requestBody}"
        </div>

        <div className="bg-amber-50 app-border-sm border-amber-300 p-2.5 rounded-lg text-xs font-semibold text-amber-950">
          ℹ️ CONTEXT: {ticket.contextInfo}
        </div>
      </div>

      {/* Decision Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        
        <button
          onClick={() => handleAction('FULFILL')}
          disabled={isSubmitted}
          className={`p-3.5 rounded-xl app-border-sm font-extrabold text-xs sm:text-sm transition-all text-center ${
            isSubmitted && ticket.correctAction === 'FULFILL'
              ? 'bg-emerald-500 text-slate-950 app-shadow-sm ring-4 ring-emerald-300'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white app-shadow-sm'
          }`}
        >
          ✅ FULFILL REQUEST
          <span className="block text-[10px] font-normal opacity-90 mt-0.5">(Full access, erasure or update)</span>
        </button>

        <button
          onClick={() => handleAction('PARTIAL_FULFILL')}
          disabled={isSubmitted}
          className={`p-3.5 rounded-xl app-border-sm font-extrabold text-xs sm:text-sm transition-all text-center ${
            isSubmitted && ticket.correctAction === 'PARTIAL_FULFILL'
              ? 'bg-amber-400 text-slate-950 app-shadow-sm ring-4 ring-amber-200'
              : 'bg-amber-500 hover:bg-amber-400 text-slate-950 app-shadow-sm'
          }`}
        >
          ⚠️ PARTIAL FULFILLMENT
          <span className="block text-[10px] font-normal opacity-90 mt-0.5">(Erase profile, retain statutory tax logs)</span>
        </button>

        <button
          onClick={() => handleAction('REJECT_WITH_REASON')}
          disabled={isSubmitted}
          className={`p-3.5 rounded-xl app-border-sm font-extrabold text-xs sm:text-sm transition-all text-center ${
            isSubmitted && ticket.correctAction === 'REJECT_WITH_REASON'
              ? 'bg-rose-500 text-white app-shadow-sm ring-4 ring-rose-300'
              : 'bg-rose-600 hover:bg-rose-500 text-white app-shadow-sm'
          }`}
        >
          🛑 REJECT WITH STATUTORY REASON
          <span className="block text-[10px] font-normal opacity-90 mt-0.5">(Issue written refusal letter)</span>
        </button>

      </div>

      {/* Explanation Box when answered */}
      {isSubmitted && (
        <div
          className={`p-4 rounded-xl app-border border-2 mb-4 animate-pop ${
            selectedAction === ticket.correctAction
              ? 'bg-emerald-900/80 border-emerald-400 text-emerald-100'
              : 'bg-rose-900/80 border-rose-400 text-rose-100'
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/20 pb-2 mb-2">
            <span className="font-extrabold text-xs uppercase flex items-center space-x-1.5">
              {selectedAction === ticket.correctAction ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span className="text-emerald-300">LAWFUL TICKET RESOLUTION!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-300" />
                  <span className="text-rose-300">INCORRECT LEGAL ACTION!</span>
                </>
              )}
            </span>
            <span className="bg-slate-950 text-amber-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-amber-400">
              {ticket.pdplArticleRef}
            </span>
          </div>
          <p className="text-xs sm:text-sm font-medium leading-relaxed">
            {ticket.correctExplanation}
          </p>
        </div>
      )}

      {/* Next Ticket Button */}
      {isSubmitted && (
        <button
          onClick={handleNext}
          className="w-full bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-sm py-3 px-4 rounded-xl app-border app-shadow-sm flex items-center justify-center space-x-2 uppercase tracking-wide transition-transform active:translate-y-0.5"
        >
          <span>Next DSR Ticket</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}

    </div>
  );
};
