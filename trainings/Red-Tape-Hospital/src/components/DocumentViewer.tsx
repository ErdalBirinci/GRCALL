import { Evidence } from '../types';
import { User, AlertCircle, Building, Stamp } from 'lucide-react';

interface DocumentViewerProps {
  evidence: Evidence;
}

export function DocumentViewer({ evidence }: DocumentViewerProps) {
  const isEmail = evidence.type === 'email';
  const isPolicy = evidence.type === 'policy';
  const isReport = evidence.type === 'report';

  return (
    <div className="flex flex-col h-full font-comic">
      {/* Viewer Header */}
      <div className="flex items-center justify-between mb-3 flex-shrink-0">
        <div className="flex gap-1.5">
          <div className="w-3.5 h-3.5 rounded-full bg-[#FF007A] border-2 border-black"></div>
          <div className="w-3.5 h-3.5 rounded-full bg-[#FFDE59] border-2 border-black"></div>
          <div className="w-3.5 h-3.5 rounded-full bg-[#00FF66] border-2 border-black"></div>
        </div>
        <div className="text-xs text-black font-heading tracking-widest uppercase bg-[#FFDE59] px-2.5 py-0.5 border-2 border-black rounded shadow-[2px_2px_0px_0px_#000]">
          EXHIBIT READER
        </div>
      </div>

      {/* Document Body */}
      <div className="flex-1 bg-white text-black rounded-xl border-3 border-black comic-shadow relative overflow-hidden flex flex-col">
        
        {/* Comic Red Confidential Stamp */}
        <div className="absolute top-12 right-6 pointer-events-none z-20 opacity-80 rotate-[-12deg]">
          <div className="border-4 border-[#FF007A] text-[#FF007A] px-3 py-1 font-heading text-lg sm:text-2xl tracking-widest uppercase rounded-lg shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 bg-white/90">
            <Stamp className="w-5 h-5" />
            CLASSIFIED
          </div>
        </div>

        {isEmail ? (
          <div className="bg-[#FFF9E6] p-4 border-b-3 border-black flex-shrink-0 relative z-10">
            <div className="flex gap-3 items-center">
              <div className="w-10 h-10 rounded-lg bg-[#FFDE59] border-2 border-black flex items-center justify-center shrink-0 comic-shadow-sm">
                <User className="w-5 h-5 text-black" />
              </div>
              <div className="flex-1 text-xs font-bold">
                <div className="text-slate-900 font-comic">FROM: <span className="font-mono text-black uppercase">{evidence.sender || 'SYSTEM'}</span></div>
                <div className="text-slate-800 font-comic">TO: <span className="font-mono text-black">CPO@ST-JUDE.ORG</span></div>
                {evidence.date && <div className="text-slate-600 font-mono text-[11px]">DATE: {evidence.date}</div>}
              </div>
            </div>
            <div className="text-sm sm:text-base font-heading mt-3 text-black uppercase border-t-2 border-black/20 pt-2 tracking-wide">
              SUBJECT: {evidence.title}
            </div>
          </div>
        ) : (
          <div className="bg-[#FFF9E6] p-4 border-b-3 border-black flex-shrink-0 flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#00F0FF] border-2 border-black flex items-center justify-center shrink-0 comic-shadow-sm">
                {isPolicy ? <Building className="w-5 h-5 text-black" /> : <AlertCircle className="w-5 h-5 text-black" />}
              </div>
              <div className="text-base font-heading text-black uppercase">{evidence.title}</div>
            </div>
            <div className="text-xs uppercase tracking-wider text-black font-heading border-2 border-black bg-[#FFDE59] px-2.5 py-1 rounded shadow-[2px_2px_0px_0px_#000] shrink-0">
              {evidence.type}
            </div>
          </div>
        )}
        
        {/* Document Text */}
        <div className="p-5 sm:p-6 text-black font-comic text-sm sm:text-base leading-relaxed whitespace-pre-wrap flex-1 flex flex-col relative z-10 bg-white">
          <div className="flex-1 font-bold text-slate-800">
            {evidence.content}
          </div>
          
          <div className="mt-6 pt-4 border-t-2 border-black flex items-center justify-between">
            <div className="text-xs font-heading text-black tracking-wider uppercase bg-[#FFDE59] px-2 py-0.5 border border-black rounded">
              ST. JUDE HOSPITAL ARCHIVES • CASE #{Math.floor(Math.random() * 9000) + 1000}
            </div>
            {isReport && (
              <div className="px-2 py-0.5 border-2 border-black bg-[#FF007A] text-white font-heading text-xs tracking-widest uppercase rounded">
                INCIDENT LOG
              </div>
            )}
            {isPolicy && (
              <div className="px-2 py-0.5 border-2 border-black bg-[#00F0FF] text-black font-heading text-xs tracking-widest uppercase rounded">
                POLICY RULE
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
