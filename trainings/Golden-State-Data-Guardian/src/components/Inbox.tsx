import React from 'react';
import { GameEvent } from '../types';
import { Mail, MailOpen, AlertCircle, CheckCircle } from 'lucide-react';

interface InboxProps {
  events: GameEvent[];
  selectedEventId: string | null;
  onSelectEvent: (id: string) => void;
}

export function Inbox({ events, selectedEventId, onSelectEvent }: InboxProps) {
  return (
    <aside id="tour-inbox" className="w-72 bg-[#FFF9E6] border-r-4 border-black flex flex-col shrink-0 z-10 shadow-[4px_0_0_0_#000]">
      <div className="p-3 bg-[#38BDF8] border-b-3 border-black flex items-center justify-between">
        <h2 className="text-xl uppercase font-comic tracking-wider text-black drop-shadow-[1px_1px_0_#FFF]">
          📬 INBOX PANELS
        </h2>
        <span className="text-xs font-comic font-black bg-black text-yellow-300 px-2 py-0.5 rounded-none border border-black">
          {events.filter(e => !e.handled).length} NEW
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {events.length === 0 ? (
          <div className="p-6 text-center text-slate-700 font-comic text-lg">
            No events in your inbox!
          </div>
        ) : (
          <div className="flex flex-col space-y-2">
            {events.map((event) => {
              const isSelected = selectedEventId === event.id;
              
              return (
                <div 
                  key={event.id}
                  onClick={() => onSelectEvent(event.id)}
                  className={`p-3 border-2 border-black cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-[#FFDE59] shadow-[4px_4px_0_0_#000] -rotate-1 font-bold' 
                      : 'bg-white hover:bg-[#FFFDE0] shadow-[2px_2px_0_0_#000] hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-[11px] font-comic font-bold uppercase tracking-wide px-1.5 py-0.5 border border-black ${
                      event.handled 
                        ? 'bg-[#00E676] text-black' 
                        : isSelected || !event.read 
                        ? 'bg-[#FF5757] text-white' 
                        : 'bg-slate-200 text-slate-800'
                    }`}>
                      {event.handled ? '✓ HANDLED' : '⚡ NEW REQUEST'}
                    </span>
                    {event.handled && (
                      <CheckCircle className="w-4 h-4 text-black shrink-0 stroke-[2.5]" />
                    )}
                  </div>
                  <h3 className={`text-base font-comic tracking-wide truncate mt-1 ${
                    isSelected ? 'text-black font-extrabold' : 'text-slate-900 font-bold'
                  }`}>
                    {event.subject}
                  </h3>
                  <p className="text-xs text-slate-800 line-clamp-1 font-sans font-medium">
                    {event.body}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
