import React, { useState, useEffect } from 'react';
import { Lightbulb, ChevronRight, Minimize2, Maximize2, Sparkles, RefreshCw } from 'lucide-react';
import { soundFX } from '../utils/soundEffects';

interface ProTip {
  id: string;
  category: 'GOVERNANCE' | 'RISK ACCEPTANCE' | 'COMPENSATING CONTROL' | 'AUDIT EVIDENCE' | 'SLA & METRICS';
  title: string;
  tip: string;
}

const GRC_PRO_TIPS: ProTip[] = [
  {
    id: 'tip-1',
    category: 'RISK ACCEPTANCE',
    title: 'Waivers Are Not Forever',
    tip: 'Never issue permanent policy exceptions. Every risk acceptance MUST have a strict sunset date (30-90 days) and an assigned C-level owner.'
  },
  {
    id: 'tip-2',
    category: 'COMPENSATING CONTROL',
    title: 'Match Threat Intent',
    tip: 'Compensating controls must directly offset the specific vulnerability being waived—not just add unrelated security busywork.'
  },
  {
    id: 'tip-3',
    category: 'AUDIT EVIDENCE',
    title: 'If It Is Not Logged, It Did Not Happen',
    tip: 'External auditors reject verbal assurances. Ensure change approvals, emergency tickets, and executive waivers leave tamper-evident logs.'
  },
  {
    id: 'tip-4',
    category: 'GOVERNANCE',
    title: 'Align Risk Appetite Early',
    tip: 'NIST SP 800-39 emphasizes establishing organizational risk appetite before high-stakes sales deals demand policy bypasses.'
  },
  {
    id: 'tip-5',
    category: 'SLA & METRICS',
    title: 'Friction vs Security Balance',
    tip: 'Overly restrictive security controls trigger "Shadow IT". Aim for controls with high threat mitigation and low developer friction.'
  },
  {
    id: 'tip-6',
    category: 'AUDIT EVIDENCE',
    title: 'SOC 2 Type II Exception Tracking',
    tip: 'A single unmonitored policy exception during an audit period can result in a qualified audit opinion. Track all active waivers centrally.'
  },
  {
    id: 'tip-7',
    category: 'GOVERNANCE',
    title: 'Three Lines of Defense Model',
    tip: 'Line 1 (Business/Dev) owns operational risk; Line 2 (GRC/Security) sets policy & monitors; Line 3 (Internal Audit) provides independent oversight.'
  },
  {
    id: 'tip-8',
    category: 'COMPENSATING CONTROL',
    title: 'Defense in Depth Layering',
    tip: 'When waiving IP whitelisting or static keys, layer dynamic MFA, hourly token rotation, and strict DLP monitoring together.'
  }
];

export function GRCProTipWidget() {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isAutoCycling, setIsAutoCycling] = useState(true);

  // Auto-cycle tip every 12 seconds unless paused
  useEffect(() => {
    if (!isAutoCycling || isCollapsed) return;

    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % GRC_PRO_TIPS.length);
    }, 12000);

    return () => clearInterval(interval);
  }, [isAutoCycling, isCollapsed]);

  const currentTip = GRC_PRO_TIPS[currentTipIndex];

  const handleNextTip = () => {
    soundFX.playSound('CLICK');
    setCurrentTipIndex((prev) => (prev + 1) % GRC_PRO_TIPS.length);
  };

  const handleToggleCollapse = () => {
    soundFX.playSound('CLICK');
    setIsCollapsed((prev) => !prev);
  };

  const getCategoryColor = (cat: ProTip['category']) => {
    switch (cat) {
      case 'RISK ACCEPTANCE':
        return 'bg-red-500 text-white border-black';
      case 'COMPENSATING CONTROL':
        return 'bg-cyan-400 text-black border-black';
      case 'AUDIT EVIDENCE':
        return 'bg-emerald-400 text-black border-black';
      case 'GOVERNANCE':
        return 'bg-indigo-600 text-white border-black';
      case 'SLA & METRICS':
        return 'bg-amber-400 text-black border-black';
      default:
        return 'bg-black text-white border-black';
    }
  };

  if (isCollapsed) {
    return (
      <div className="fixed bottom-4 left-4 z-40">
        <button
          onClick={handleToggleCollapse}
          className="bg-yellow-300 hover:bg-yellow-400 text-black font-black text-xs px-3 py-2 border-3 border-black shadow-[4px_4px_0px_#000] flex items-center gap-2 uppercase tracking-wide transition-all transform hover:scale-105 cursor-pointer"
          title="Expand GRC Pro-Tip Widget"
        >
          <Lightbulb className="w-4 h-4 text-black animate-pulse" />
          <span>GRC PRO-TIP</span>
          <Maximize2 className="w-3.5 h-3.5 text-black ml-1" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-xs sm:max-w-sm w-full select-none">
      <div className="bg-yellow-300 border-3 border-black p-3 shadow-[6px_6px_0px_#000] relative">
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-2 mb-2 border-b-2 border-black">
          <div className="flex items-center gap-1.5">
            <div className="p-1 bg-black text-yellow-300 border border-black shadow-[1px_1px_0px_#000]">
              <Lightbulb className="w-3.5 h-3.5 animate-pulse" />
            </div>
            <span className="font-black text-xs uppercase tracking-wider text-black">
              GRC PRO-TIP
            </span>
            <span
              className={`text-[9px] font-black uppercase px-1.5 py-0.5 border shadow-[1px_1px_0px_#000] ml-1 ${getCategoryColor(
                currentTip.category
              )}`}
            >
              {currentTip.category}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleNextTip}
              className="p-1 bg-white hover:bg-yellow-100 text-black border border-black shadow-[1px_1px_0px_#000] active:translate-y-0.5 transition-transform cursor-pointer"
              title="Next Pro-Tip"
            >
              <RefreshCw className="w-3 h-3" />
            </button>
            <button
              onClick={handleToggleCollapse}
              className="p-1 bg-black hover:bg-zinc-800 text-white border border-black shadow-[1px_1px_0px_#000] active:translate-y-0.5 transition-transform cursor-pointer"
              title="Minimize Widget"
            >
              <Minimize2 className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Tip Content */}
        <div className="space-y-1.5">
          <div className="font-extrabold text-xs text-black uppercase tracking-tight flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-red-600 shrink-0" />
            <span>{currentTip.title}</span>
          </div>
          <p className="font-bold text-[11px] text-zinc-900 leading-snug">
            "{currentTip.tip}"
          </p>
        </div>

        {/* Footer Navigation Bar */}
        <div className="mt-2.5 pt-1.5 border-t border-black/20 flex items-center justify-between text-[9px] font-black text-zinc-800 uppercase">
          <span>TIP {currentTipIndex + 1} OF {GRC_PRO_TIPS.length}</span>
          <button
            onClick={handleNextTip}
            className="flex items-center gap-0.5 text-black font-black hover:underline cursor-pointer"
          >
            <span>NEXT TIP</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
