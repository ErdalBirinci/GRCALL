import React, { useState } from 'react';
import { GameEvent, Choice, GameState } from '../types';
import { MailOpen, ShieldAlert, CheckCircle, AlertTriangle, Trophy } from 'lucide-react';

interface MainAreaProps {
  selectedEvent: GameEvent | undefined;
  onChoiceSelect: (eventId: string, choice: Choice) => void;
  gameState: GameState;
}

export function MainArea({ selectedEvent, onChoiceSelect, gameState }: MainAreaProps) {
  const [feedback, setFeedback] = useState<string | null>(null);
  
  // Clear feedback when email changes
  React.useEffect(() => {
    setFeedback(null);
  }, [selectedEvent?.id]);

  if (gameState.gameOver) {
    return (
      <main className="flex-1 bg-comic-dots flex flex-col items-center justify-center p-8 overflow-y-auto">
        <div className="bg-[#FF5757] border-4 border-black p-8 max-w-lg text-center shadow-[10px_10px_0_0_#000] -rotate-1 relative">
          <div className="absolute -top-6 -left-6 bg-[#FFDE59] text-black border-3 border-black px-4 py-1 font-comic text-xl shadow-[3px_3px_0_0_#000] rotate-6">
            KABOOM! 💥
          </div>
          <AlertTriangle className="w-20 h-20 text-black mx-auto mb-4 stroke-[2.5]" />
          <h2 className="text-4xl font-comic text-white mb-4 uppercase tracking-wider drop-shadow-[3px_3px_0_#000]">
            GAME OVER!
          </h2>
          <p className="text-black bg-white border-2 border-black p-4 text-base mb-6 font-bold shadow-[3px_3px_0_0_#000]">
            {gameState.gameOverReason}
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-[#FFDE59] hover:bg-[#ffe600] text-black border-3 border-black px-8 py-3 text-xl font-comic tracking-wide shadow-[5px_5px_0_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 transition-all cursor-pointer uppercase"
          >
            ⚡ TRY AGAIN!
          </button>
        </div>
      </main>
    );
  }

  if (gameState.victory) {
    return (
      <main className="flex-1 bg-comic-dots flex flex-col items-center justify-center p-8 overflow-y-auto">
        <div className="bg-[#00E676] border-4 border-black p-8 max-w-lg text-center shadow-[10px_10px_0_0_#000] rotate-1 relative">
          <div className="absolute -top-6 -right-6 bg-[#38BDF8] text-black border-3 border-black px-4 py-1 font-comic text-xl shadow-[3px_3px_0_0_#000] -rotate-6">
            VICTORY! 🎉
          </div>
          <Trophy className="w-20 h-20 text-black mx-auto mb-4 stroke-[2.5]" />
          <h2 className="text-4xl font-comic text-black mb-4 uppercase tracking-wider drop-shadow-[2px_2px_0_#FFF]">
            MISSION ACCOMPLISHED!
          </h2>
          <p className="text-black bg-white border-2 border-black p-4 text-base mb-6 font-bold shadow-[3px_3px_0_0_#000]">
            Congratulations! You survived 30 days as the Data Protection Officer without bankrupting the company or incurring the wrath of the Attorney General. You are a true Data Guardian hero!
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-[#FFDE59] hover:bg-[#ffe600] text-black border-3 border-black px-8 py-3 text-xl font-comic tracking-wide shadow-[5px_5px_0_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 transition-all cursor-pointer uppercase"
          >
            🚀 PLAY AGAIN!
          </button>
        </div>
      </main>
    );
  }

  if (!selectedEvent) {
    return (
      <main className="flex-1 bg-comic-dots flex items-center justify-center p-8 overflow-y-auto">
        <div className="text-center max-w-md bg-white border-4 border-black p-8 shadow-[8px_8px_0_0_#000] rotate-1">
          <div className="bg-[#FFDE59] border-3 border-black w-20 h-20 flex items-center justify-center mx-auto mb-4 text-black shadow-[3px_3px_0_0_#000] -rotate-3">
            <MailOpen className="w-10 h-10 stroke-[2.5]" />
          </div>
          <h2 className="text-2xl font-comic text-black mb-2 uppercase tracking-wide">NO PANEL SELECTED!</h2>
          <p className="text-base text-slate-800 font-sans font-bold">Select an email from your inbox to investigate the CCPA request and save the day!</p>
        </div>
      </main>
    );
  }

  const handleChoiceClick = (choice: Choice) => {
    if (selectedEvent.handled) return;
    setFeedback(choice.feedback);
    onChoiceSelect(selectedEvent.id, choice);
  };

  const getInitials = (name: string) => {
    const parts = name.split('@')[0].split(/[._-]/);
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0].substring(0, 2).toUpperCase();
  };

  return (
    <main className="flex-1 bg-comic-dots p-6 md:p-8 flex flex-col gap-6 overflow-y-auto">
      <div className="bg-white border-4 border-black p-6 md:p-8 shadow-[8px_8px_0_0_#000] relative">
        <div className="flex items-center gap-4 mb-6 pb-4 border-b-3 border-black">
          <div className="h-14 w-14 bg-[#FFDE59] border-3 border-black flex items-center justify-center text-black font-comic text-xl font-black shrink-0 shadow-[3px_3px_0_0_#000] -rotate-2">
            {getInitials(selectedEvent.sender)}
          </div>
          <div className="truncate pr-4">
            <h2 className="text-2xl font-comic text-black tracking-wide truncate">{selectedEvent.sender}</h2>
            <p className="text-xs font-comic font-black text-black uppercase tracking-widest truncate mt-0.5 bg-[#38BDF8] inline-block px-2 py-0.5 border border-black shadow-[1px_1px_0_0_#000]">
              CONSUMER REQUEST &bull; TODAY
            </p>
          </div>
          <div className="ml-auto px-3 py-1 bg-[#FF5757] text-white border-2 border-black font-comic text-sm uppercase shrink-0 tracking-wider shadow-[2px_2px_0_0_#000] rotate-2">
            🚨 URGENT!
          </div>
        </div>

        <div className="bg-[#FFFDF0] border-3 border-black p-5 mb-8 shadow-[4px_4px_0_0_#000] relative">
          <h3 className="font-comic text-xl text-black mb-2 uppercase tracking-wide border-b-2 border-black pb-1">
            SUBJECT: {selectedEvent.subject}
          </h3>
          <p className="text-slate-900 text-base leading-relaxed font-sans font-bold whitespace-pre-line">
            "{selectedEvent.body}"
          </p>
        </div>

        <div className="border-t-3 border-black pt-6">
          {selectedEvent.handled ? (
            <div className="bg-[#00E676] border-3 border-black p-5 flex items-start shadow-[4px_4px_0_0_#000]">
              <CheckCircle className="w-8 h-8 text-black mr-4 shrink-0 mt-0.5 stroke-[2.5]" />
              <div>
                <h4 className="text-black font-comic text-xl mb-1 uppercase tracking-wide">ACTION TAKEN!</h4>
                <p className="text-black text-base font-sans font-bold bg-white border-2 border-black p-3 shadow-[2px_2px_0_0_#000]">{feedback}</p>
              </div>
            </div>
          ) : (
            <>
              <h3 className="text-sm font-comic font-black text-black uppercase tracking-widest mb-4 flex items-center bg-[#FFDE59] inline-block px-3 py-1 border-2 border-black shadow-[2px_2px_0_0_#000] -rotate-1">
                <ShieldAlert className="w-5 h-5 mr-2 stroke-[2.5]" />
                SELECT YOUR STRATEGIC RESPONSE
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedEvent.choices.map((choice, idx) => {
                  const badgeColors = ['bg-[#00E676]', 'bg-[#FFDE59]', 'bg-[#FF5757]', 'bg-[#38BDF8]'];
                  const colorClass = badgeColors[idx % badgeColors.length];
                  
                  return (
                    <button
                      key={choice.id}
                      onClick={() => handleChoiceClick(choice)}
                      className="flex flex-col items-start p-5 bg-white hover:bg-[#FFF9E6] border-3 border-black transition-all text-left cursor-pointer shadow-[4px_4px_0_0_#000] hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_0_#000] group"
                    >
                      <span className={`text-xs font-comic font-black mb-2 uppercase tracking-wider px-2 py-0.5 border border-black shadow-[1px_1px_0_0_#000] text-black ${colorClass}`}>
                        OPTION {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-base text-black font-bold mb-4 font-sans leading-snug">{choice.text}</span>
                      <span className="text-xs font-comic font-bold text-black flex justify-between w-full mt-auto pt-3 border-t-2 border-black bg-slate-50 px-2 py-1">
                        <span className="flex items-center gap-1">
                          TRUST: 
                          <span className={choice.impact.consumerTrust > 0 ? 'text-green-700 font-extrabold' : choice.impact.consumerTrust < 0 ? 'text-red-700 font-extrabold' : 'text-black'}>
                            {choice.impact.consumerTrust > 0 ? '+' : ''}{choice.impact.consumerTrust}
                          </span>
                        </span>
                        <span className="flex items-center gap-1">
                          COMPLIANCE: 
                          <span className={choice.impact.complianceScore > 0 ? 'text-green-700 font-extrabold' : choice.impact.complianceScore < 0 ? 'text-red-700 font-extrabold' : 'text-black'}>
                            {choice.impact.complianceScore > 0 ? '+' : ''}{choice.impact.complianceScore}
                          </span>
                        </span>
                        <span className="flex items-center gap-1">
                          COST: <span className="text-black font-mono font-black">${Math.abs(choice.impact.budget)}</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
