import { GlobalEvent } from '../types';
import { AlertTriangle, Zap, Flame } from 'lucide-react';

interface GlobalCrisisModalProps {
  event: GlobalEvent;
  onAcknowledge: () => void;
}

export default function GlobalCrisisModal({ event, onAcknowledge }: GlobalCrisisModalProps) {
  return (
    <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white border-4 border-black rounded-2xl max-w-lg w-full shadow-comic-xl overflow-hidden">
        
        {/* Banner */}
        <div className="bg-red-500 border-b-4 border-black p-4 flex items-center gap-3 text-white shadow-comic-sm">
          <Flame className="w-8 h-8 animate-bounce text-yellow-300" />
          <div>
            <span className="font-comic text-xs uppercase bg-black text-yellow-300 px-2 py-0.5 rounded border border-black shadow-comic-sm">
              CODE RED EVENT
            </span>
            <h2 className="text-2xl font-comic tracking-wider uppercase text-white">GLOBAL CRISIS ALERT!</h2>
          </div>
        </div>
        
        {/* Body */}
        <div className="p-6 bg-[#FFFBEB] bg-comic-dots">
          <h3 className="text-2xl font-comic text-black mb-2">{event.title}</h3>
          <div className="bg-white border-2 border-black p-3 rounded-xl shadow-comic-sm mb-6">
            <p className="font-comic-body font-bold text-sm text-slate-800 leading-relaxed">{event.description}</p>
          </div>
          
          <div className="bg-yellow-100 border-2 border-black rounded-xl p-4 mb-6 shadow-comic-sm">
            <h4 className="font-comic text-sm text-black uppercase tracking-wider mb-2">IMMEDIATE IMPACT</h4>
            <div className="flex flex-col gap-2 font-mono text-sm font-bold">
              <ImpactRow label="Security Posture" value={event.impact.postureChange} />
              <ImpactRow label="Productivity" value={event.impact.productivityChange} />
              <ImpactRow label="Budget" value={event.impact.budgetChange} isCurrency />
            </div>
          </div>
          
          <button
            onClick={onAcknowledge}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-comic text-xl py-3 px-4 rounded-xl border-3 border-black shadow-comic active:translate-x-1 active:translate-y-1 active:shadow-none transition-all uppercase tracking-wider cursor-pointer"
          >
            ACKNOWLEDGE & ADAPT [KAPOW!]
          </button>
        </div>
      </div>
    </div>
  );
}

function ImpactRow({ label, value, isCurrency = false }: { label: string; value: number; isCurrency?: boolean }) {
  if (value === 0) return null;
  
  const isPositive = value > 0;
  const colorClass = isPositive ? 'text-emerald-700 bg-emerald-200' : 'text-red-700 bg-red-200';
  const prefix = isPositive ? '+' : '';
  const displayValue = isCurrency 
    ? `${prefix}$${Math.abs(value).toLocaleString()}` 
    : `${prefix}${value}%`;

  return (
    <div className="flex justify-between items-center">
      <span className="font-comic-body font-bold text-slate-800">{label}:</span>
      <span className={`px-2 py-0.5 rounded border border-black font-comic text-sm ${colorClass}`}>
        {displayValue}
      </span>
    </div>
  );
}
