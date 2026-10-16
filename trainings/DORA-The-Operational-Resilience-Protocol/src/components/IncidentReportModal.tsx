import React from 'react';
import { GameEvent } from '../types';

interface IncidentReportModalProps {
  events: GameEvent[];
  onClose: () => void;
}

export const IncidentReportModal: React.FC<IncidentReportModalProps> = ({ events, onClose }) => {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-yellow-400/90 backdrop-blur-sm">
      <div className="bg-white border-8 border-black w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative flex flex-col">
        <div className="sticky top-0 bg-white border-b-4 border-black p-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-black uppercase tracking-tighter italic">Incident Report Log</h2>
          <button 
            onClick={onClose}
            className="text-black hover:text-red-500 font-black text-3xl px-2 leading-none"
          >
            &times;
          </button>
        </div>
        
        <div className="p-8">
          {events.length === 0 ? (
            <p className="text-lg font-bold uppercase text-center text-gray-500">No incidents logged yet.</p>
          ) : (
            <div className="space-y-6">
              {events.map((event, index) => (
                <div key={index} className={`border-4 border-black p-4 flex flex-col gap-2 ${event.scoreChange >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
                  <div className="flex justify-between items-start border-b-2 border-black pb-2 mb-2">
                    <div>
                      <h3 className="font-black uppercase tracking-widest text-sm">{event.chapterTitle}</h3>
                      <span className="text-xs font-bold uppercase bg-black text-white px-2 py-0.5">Time: {formatTime(event.timeLogged)}</span>
                    </div>
                    <div className={`font-black text-lg ${event.scoreChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {event.scoreChange >= 0 ? '+' : ''}{event.scoreChange}
                    </div>
                  </div>
                  <div className="mb-2">
                    <span className="text-xs font-black uppercase text-gray-500 block mb-1">Action Taken:</span>
                    <p className="font-bold text-sm italic">"{event.choiceText}"</p>
                  </div>
                  <div>
                    <span className="text-xs font-black uppercase text-gray-500 block mb-1">Outcome:</span>
                    <p className="font-bold text-sm">{event.consequenceText}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className="mt-12 text-center border-t-4 border-black pt-8">
            <button 
              onClick={onClose}
              className="bg-black hover:bg-gray-800 text-white font-black uppercase tracking-widest border-4 border-black px-12 py-4 text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.4)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
            >
              CLOSE LOG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
