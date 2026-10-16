import { LogEntry } from '../types';
import { Terminal, MessageSquareCode } from 'lucide-react';

interface EventLogProps {
  logs: LogEntry[];
}

const logBadgeStyles = {
  info: 'bg-sky-300 text-black border-black',
  success: 'bg-emerald-300 text-black border-black',
  warning: 'bg-amber-300 text-black border-black',
  error: 'bg-red-400 text-white border-black'
};

export default function EventLog({ logs }: EventLogProps) {
  return (
    <aside className="w-64 flex flex-col bg-[#FFFBEB] border-l-4 border-black shrink-0 h-full overflow-hidden">
      <div className="p-3 border-b-4 border-black bg-[#FFDE59] flex items-center gap-2 shrink-0 shadow-comic-sm">
        <MessageSquareCode className="w-5 h-5 text-black" />
        <span className="font-comic text-lg uppercase text-black tracking-wider">SECOPS WIRE LOG</span>
      </div>
      
      <div className="flex-1 p-3 space-y-3 overflow-y-auto bg-comic-dots">
        {logs.length === 0 ? (
          <div className="text-slate-600 font-comic text-sm text-center mt-4 bg-white p-3 border-2 border-black rounded-lg shadow-comic-sm">
            Awaiting field events...
          </div>
        ) : (
          logs.map(log => (
            <div 
              key={log.id} 
              className="bg-white border-2 border-black p-3 rounded-xl shadow-comic-sm relative animate-in fade-in slide-in-from-right-2 duration-300"
            >
              <div className="flex justify-between items-center mb-1">
                <span className={`text-[10px] font-comic uppercase px-1.5 py-0.2 rounded border ${logBadgeStyles[log.type]}`}>
                  {log.type}
                </span>
                <span className="font-mono text-[10px] font-bold text-slate-500">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <div className="font-comic-body font-bold text-xs text-slate-900 leading-snug mt-1">
                {log.message}
              </div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
