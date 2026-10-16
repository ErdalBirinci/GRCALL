import React, { useState, useEffect } from 'react';
import { Alert, Action } from '../types';
import { AlertTriangle, Clock, ArrowRight, Zap, Shield, HelpCircle, XCircle } from 'lucide-react';

interface AlertDetailsProps {
  alert: Alert | null;
  currentBudget: number;
  onTakeAction: (alert: Alert, action: Action) => void;
}

export default function AlertDetails({ alert, currentBudget, onTakeAction }: AlertDetailsProps) {
  const [typedDescription, setTypedDescription] = useState('');

  useEffect(() => {
    if (!alert) return;
    
    let currentText = '';
    let i = 0;
    setTypedDescription('');
    
    const interval = setInterval(() => {
      if (i < alert.description.length) {
        currentText += alert.description.charAt(i);
        setTypedDescription(currentText);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 12);
    
    return () => clearInterval(interval);
  }, [alert?.id]);

  if (!alert) {
    return (
      <section className="flex-1 flex flex-col items-center justify-center bg-[#FFFBEB] bg-comic-dots text-slate-700 p-8">
        <div className="bg-white border-4 border-black p-8 rounded-2xl shadow-comic text-center max-w-md">
          <AlertTriangle className="w-16 h-16 mb-4 text-amber-500 mx-auto" />
          <h3 className="font-comic text-2xl text-black">AWAITING THREAT SELECTION</h3>
          <p className="font-comic-body text-sm font-bold text-slate-700 mt-2">
            Select an active incident file from the Dossier Inbox on the left to begin your investigation!
          </p>
        </div>
      </section>
    );
  }

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-500 text-white border-black';
      case 'High': return 'bg-amber-400 text-black border-black';
      case 'Medium': return 'bg-sky-400 text-black border-black';
      default: return 'bg-slate-200 text-black border-black';
    }
  };

  return (
    <section className="flex-1 flex flex-col bg-[#FFFBEB] bg-comic-dots relative z-10 overflow-hidden">
      <div className="p-6 md:p-8 flex-1 overflow-y-auto flex flex-col relative">
        
        {/* Header Briefing Box */}
        <div className="bg-white border-4 border-black p-6 rounded-2xl shadow-comic-lg mb-6 relative">
          {/* Top Stamp */}
          <div className="flex flex-wrap justify-between items-start gap-4 mb-4 pb-4 border-b-2 border-black/20">
            <div className="flex flex-wrap gap-2 items-center">
              <span className={`px-3 py-1 font-comic text-xs uppercase rounded border-2 shadow-comic-sm ${getSeverityStyle(alert.severity)}`}>
                {alert.severity} THREAT
              </span>
              <span className="font-mono text-xs font-bold text-slate-700 bg-yellow-200 border-2 border-black px-2 py-0.5 rounded shadow-comic-sm">
                ID: {alert.id}
              </span>
              {alert.isZeroDay && (
                <span className="px-3 py-1 font-comic text-xs rounded border-2 border-black bg-red-600 text-white animate-pulse shadow-comic-sm flex items-center gap-1">
                  ⚡ 0-DAY EMERGENCY! ⚡
                </span>
              )}
            </div>

            <div className="text-right">
              <div className="text-[10px] font-comic uppercase text-slate-600">TIME DETECTED</div>
              <div className="text-xs font-mono font-bold bg-slate-100 border-2 border-black px-2 py-0.5 rounded shadow-comic-sm">
                {new Date(alert.timestamp).toLocaleTimeString()}
              </div>
              <div className="text-xs font-comic text-slate-800 mt-1">SOURCE: <span className="bg-cyan-200 border border-black px-1.5 py-0.2 rounded">{alert.source}</span></div>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-comic text-black tracking-wide leading-tight mb-4">
            {alert.title}
          </h2>

          {/* Typewriter Speech Bubble Box */}
          <div className="bg-yellow-100 border-3 border-black rounded-xl p-4 shadow-comic relative min-h-[5rem]">
            <div className="text-[10px] font-comic uppercase text-black bg-yellow-300 border border-black px-2 py-0.5 rounded shadow-comic-sm inline-block mb-2">
              INCIDENT DESCRIPTION
            </div>
            <p className="font-comic-body text-slate-900 font-bold text-base leading-relaxed">
              {typedDescription}
              {typedDescription.length < alert.description.length && (
                <span className="inline-block w-2.5 h-5 ml-1 bg-black animate-pulse align-middle"></span>
              )}
            </p>
          </div>
        </div>

        {/* Action Options Frame */}
        <div className="mt-auto border-t-4 border-black pt-6">
          <div className="flex items-center gap-2 mb-4 bg-black text-yellow-300 px-3 py-1 rounded-lg border-2 border-black inline-block shadow-comic-sm">
            <span className="font-comic text-sm uppercase tracking-wider">CHOOSE COUNTERMEASURE ACTION</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {alert.actions.map((action, index) => {
              const isRemediation = index === 0;
              const isDismiss = index === alert.actions.length - 1;
              
              let cardBg = "bg-white hover:bg-yellow-50";
              let catLabel = "INVESTIGATE";
              let catBadgeBg = "bg-sky-300 text-black";
              
              if (isRemediation) {
                cardBg = "bg-emerald-100 hover:bg-emerald-200";
                catLabel = "REMEDIATE [RECOMMENDED]";
                catBadgeBg = "bg-emerald-400 text-black";
              } else if (isDismiss) {
                cardBg = "bg-red-50 hover:bg-red-100";
                catLabel = "DISMISS / TRIAGE";
                catBadgeBg = "bg-red-400 text-white";
              }

              const isAffordable = currentBudget + action.effect.budgetChange >= 0;
              if (!isAffordable) {
                cardBg = "bg-slate-200 opacity-60 cursor-not-allowed";
              }

              return (
                <button
                  key={action.id}
                  onClick={() => isAffordable && onTakeAction(alert, action)}
                  disabled={!isAffordable}
                  className={`p-4 rounded-xl border-3 border-black text-left shadow-comic transition-all flex flex-col justify-between group cursor-pointer ${cardBg} ${
                    isAffordable ? 'active:translate-x-1 active:translate-y-1 active:shadow-none' : ''
                  }`}
                >
                  <div>
                    <span className={`text-[10px] font-comic uppercase px-2 py-0.5 rounded border border-black shadow-comic-sm inline-block mb-2 ${catBadgeBg}`}>
                      {catLabel}
                    </span>
                    <h3 className="font-comic text-xl text-black leading-snug">{action.label}</h3>
                    <p className="font-comic-body text-xs font-bold text-slate-700 mt-2 leading-relaxed">
                      {action.description}
                    </p>
                  </div>

                  {/* Effects Preview Badges */}
                  <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t-2 border-black/20 text-xs font-mono font-bold">
                    <ComicEffectBadge label="POS" value={action.effect.postureChange} />
                    <ComicEffectBadge label="PROD" value={action.effect.productivityChange} />
                    <ComicEffectBadge label="CST" value={action.effect.budgetChange} isCurrency />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

function ComicEffectBadge({ label, value, isCurrency = false }: { label: string, value: number, isCurrency?: boolean }) {
  if (value === 0) return null;
  const isPositive = value > 0;
  
  const badgeStyle = isPositive 
    ? 'bg-emerald-300 text-black border-black' 
    : 'bg-red-300 text-black border-black';
  
  const displayValue = isCurrency 
    ? (isPositive ? `+$${value}` : `-$${Math.abs(value)}`)
    : (isPositive ? `+${value}%` : `${value}%`);

  return (
    <div className={`px-2 py-0.5 rounded border font-comic text-xs shadow-comic-sm ${badgeStyle}`}>
      {label}: {displayValue}
    </div>
  );
}
