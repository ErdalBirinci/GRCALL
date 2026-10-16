import React from 'react';
import { CismDomain } from '../types';
import { AlertTriangle, Zap, Brain, ShieldAlert, Timer, Search } from 'lucide-react';
import { motion } from 'motion/react';

export type ScenarioType = 'Action' | 'Decision' | 'Threat';

export function getScenarioType(domain: CismDomain, title: string = '', situation: string = ''): ScenarioType {
  const text = (title + ' ' + situation).toLowerCase();
  if (
    domain === CismDomain.IncidentManagement ||
    /incident|breach|malware|ransomware|attack|threat|phishing|vulnerability|exploit|hacked/i.test(text)
  ) {
    return 'Threat';
  }
  if (
    domain === CismDomain.Governance ||
    domain === CismDomain.ProgramManagement ||
    /policy|board|audit|compliance|framework|governance|strategy|budget/i.test(text)
  ) {
    return 'Decision';
  }
  return 'Action';
}

interface PanelLayoutProps {
  scenarioType: ScenarioType;
  domain: CismDomain;
  title: string;
  sceneNumber: number;
  totalScenes: number;
  timeSpent: number;
  bonusAmount: string;
  children: React.ReactNode;
  onOverrideType?: (type: ScenarioType) => void;
}

export const PanelLayout: React.FC<PanelLayoutProps> = ({
  scenarioType,
  domain,
  title,
  sceneNumber,
  totalScenes,
  timeSpent,
  bonusAmount,
  children,
  onOverrideType,
}) => {
  // Styles based on ScenarioType
  const config = {
    Threat: {
      headerBg: 'bg-rose-400 text-black',
      badgeBg: 'bg-black text-rose-300',
      borderAccent: 'border-rose-600',
      tag: 'THREAT SCENARIO',
      soundEffect: 'BOOM!',
      icon: ShieldAlert,
      panelShapeClass: 'clip-threat-panel',
      clipStyle: {
        clipPath: 'polygon(0% 0%, 98% 0%, 100% 4%, 100% 96%, 98% 100%, 0% 100%)',
      },
      outerBorder: 'border-4 border-black bg-rose-500/20',
      headerLabel: 'CRITICAL THREAT VECTOR DETECTED',
      badgeColor: 'bg-rose-500 text-black',
      patternBg: 'bg-halftone',
    },
    Decision: {
      headerBg: 'bg-cyan-300 text-black',
      badgeBg: 'bg-black text-cyan-300',
      borderAccent: 'border-cyan-600',
      tag: 'DECISION SCENARIO',
      soundEffect: 'THINK!',
      icon: Brain,
      panelShapeClass: 'clip-decision-panel',
      clipStyle: {
        clipPath: 'polygon(2% 0%, 100% 0%, 98% 100%, 0% 100%)',
      },
      outerBorder: 'border-4 border-black bg-cyan-500/20',
      headerLabel: 'STRATEGIC BOARDROOM GOVERNANCE',
      badgeColor: 'bg-cyan-300 text-black',
      patternBg: 'bg-halftone',
    },
    Action: {
      headerBg: 'bg-yellow-300 text-black',
      badgeBg: 'bg-black text-yellow-300',
      borderAccent: 'border-yellow-600',
      tag: 'ACTION SCENARIO',
      soundEffect: 'KAPOW!',
      icon: Zap,
      panelShapeClass: 'clip-action-panel',
      clipStyle: {
        clipPath: 'polygon(0% 2%, 100% 0%, 98% 98%, 0% 100%)',
      },
      outerBorder: 'border-4 border-black bg-yellow-500/20',
      headerLabel: 'OPERATIONAL RESPONSE REQUIRED',
      badgeColor: 'bg-yellow-300 text-black',
      patternBg: 'bg-halftone',
    },
  }[scenarioType];

  const IconComponent = config.icon;

  return (
    <div className="flex flex-col space-y-6 font-neue">
      {/* Top Bar for Timer, Speed Bonus & Panel Type Selector */}
      <div className="flex flex-wrap items-center justify-between bg-white border-3 border-black rounded-2xl p-3 shadow-[4px_4px_0px_0px_#000] gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 font-bangers text-black text-base">
            <Timer className="w-5 h-5 text-black stroke-[2.5]" />
            <span>TIMER: <span className="text-rose-600 font-black">{timeSpent}s</span></span>
          </div>
          <div className="flex items-center gap-1 text-sm font-black px-2.5 py-1 rounded-lg border border-black bg-yellow-300 shadow-[2px_2px_0px_0px_#000]">
            <Zap className="w-4 h-4 fill-black" />
            <span>{bonusAmount}</span>
          </div>
        </div>

        {/* Panel Type Selector / Indicator */}
        <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl border-2 border-black">
          <span className="text-[10px] font-black font-bangers uppercase tracking-wider text-black px-1.5 hidden sm:inline">
            PANEL SHAPE:
          </span>
          {(['Action', 'Decision', 'Threat'] as ScenarioType[]).map((type) => {
            const isActive = scenarioType === type;
            let activeBg = 'bg-yellow-300 text-black';
            if (type === 'Decision') activeBg = 'bg-cyan-300 text-black';
            if (type === 'Threat') activeBg = 'bg-rose-400 text-black';

            return (
              <button
                key={type}
                onClick={() => onOverrideType && onOverrideType(type)}
                className={`px-2.5 py-0.5 rounded-lg text-xs font-black font-bangers uppercase transition-all cursor-pointer border ${
                  isActive
                    ? `${activeBg} border-black shadow-[1px_1px_0px_0px_#000] scale-105`
                    : 'bg-white text-stone-600 border-stone-300 hover:text-black hover:border-black'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Panel Frame Wrapper */}
      <motion.div
        layout
        transition={{ duration: 0.3, type: 'spring', stiffness: 300, damping: 25 }}
        className={`relative border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_#000] overflow-hidden bg-white ${config.patternBg}`}
      >
        {/* Dynamic Corner Sound Effect Burst Badge */}
        <div className="absolute top-0 right-0 z-20 flex items-center">
          <div className="bg-black text-yellow-300 px-3 py-1 text-xs font-black font-bangers tracking-wider border-b-2 border-l-2 border-black shadow-sm flex items-center gap-1">
            <span className="text-rose-400 font-extrabold animate-pulse">{config.soundEffect}</span>
            <span className="text-white">|</span>
            <span>PANEL #{sceneNumber} / {totalScenes}</span>
          </div>
        </div>

        {/* Header Banner */}
        <div className={`p-5 border-b-4 border-black relative overflow-hidden ${config.headerBg}`}>
          <div className="flex flex-wrap justify-between items-center mb-1 gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black font-bangers tracking-wider uppercase text-black bg-white px-2.5 py-0.5 rounded-lg border-2 border-black shadow-[1px_1px_0px_0px_#000] flex items-center gap-1">
                <IconComponent className="w-3.5 h-3.5 stroke-[3]" />
                {config.tag}
              </span>
              <span className="text-xs font-black font-bangers tracking-wider uppercase text-black/80 hidden md:inline">
                • {config.headerLabel}
              </span>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-black font-bangers tracking-wide text-black mb-1 leading-tight hero-text-stroke">
            {title.toUpperCase()}
          </h2>

          <div className="text-xs font-black font-bangers text-black/90 tracking-wider">
            DOMAIN: {domain.toUpperCase()}
          </div>
        </div>

        {/* Content area */}
        <div className="p-6 md:p-8">
          {children}
        </div>
      </motion.div>
    </div>
  );
};
