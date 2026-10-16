import React, { useState } from 'react';
import { GameMetrics, ModuleId, RiskAppetiteProfile } from '../types';
import { Volume2, VolumeX, RotateCcw, BookOpen, Sliders, ShieldCheck, Award, Layers, Info, HelpCircle, Gauge, CheckCircle2 } from 'lucide-react';
import { soundFX } from '../utils/soundEffects';

interface ComicHeaderProps {
  metrics: GameMetrics;
  activeModule: ModuleId;
  currentStageId?: string;
  riskAppetite?: RiskAppetiteProfile;
  onSelectModule: (mod: ModuleId) => void;
  onRestart: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenKnowledgeDrawer?: () => void;
}

export const ComicHeader: React.FC<ComicHeaderProps> = ({
  metrics,
  activeModule,
  currentStageId,
  riskAppetite = 'moderate',
  onSelectModule,
  onRestart,
  isMuted,
  onToggleMute,
  onOpenKnowledgeDrawer
}) => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const getStageProgress = (module: ModuleId, stageId?: string) => {
    if (module === 'module1') {
      let current = 1;
      if (stageId === 'm1_stage2_escalation') current = 2;
      if (stageId === 'm1_stage3_resolution') current = 3;
      return { current, total: 3, percent: Math.round((current / 3) * 100), label: `Stage ${current} of 3` };
    }
    if (module === 'module2') {
      let current = 1;
      if (stageId === 'm2_stage2_architecture_risk') current = 2;
      if (stageId?.includes('stage3')) current = 3;
      return { current, total: 3, percent: Math.round((current / 3) * 100), label: `Stage ${current} of 3` };
    }
    if (module === 'module3') {
      return { current: 1, total: 1, percent: 100, label: 'Lab Active' };
    }
    if (module === 'module4') {
      let current = 1;
      if (stageId === 'm4_stage2_ticket_construction') current = 2;
      if (stageId === 'm4_stage3_csuite_signoff') current = 3;
      return { current, total: 3, percent: Math.round((current / 3) * 100), label: `Stage ${current} of 3` };
    }
    if (module === 'module5') {
      let current = 1;
      if (stageId === 'm5_stage2_evidence_defense') current = 2;
      if (stageId === 'm5_stage3_final_verdict') current = 3;
      return { current, total: 3, percent: Math.round((current / 3) * 100), label: `Stage ${current} of 3` };
    }
    return null;
  };

  const stageProgress = getStageProgress(activeModule, currentStageId);

  const getMeterColor = (val: number) => {
    if (val >= 75) return 'bg-emerald-400 text-black';
    if (val >= 45) return 'bg-yellow-400 text-black';
    return 'bg-red-500 text-white animate-pulse';
  };

  const navItems: { id: ModuleId; label: string; icon: React.ReactNode }[] = [
    { id: 'module1', label: '1. Mega-Deal', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'module2', label: '2. R&D Speed', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'module3', label: '3. Control Lab', icon: <Sliders className="w-3.5 h-3.5" /> },
    { id: 'module4', label: '4. C-Suite Waiver', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'module5', label: '5. Audit Defense', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'sandbox', label: 'GRC Sandbox', icon: <Sliders className="w-3.5 h-3.5" /> },
    { id: 'knowledge', label: 'GRC Library', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'achievements', label: 'Badges', icon: <Award className="w-3.5 h-3.5" /> },
    { id: 'reportCard', label: 'Report Card', icon: <Award className="w-3.5 h-3.5" /> },
  ];

  const metricInfo = [
    {
      id: 'business',
      label: '💼 Business Enablement',
      score: metrics.businessScore,
      labelColor: 'text-yellow-300',
      badgeBg: 'bg-yellow-300 text-black',
      borderColor: 'border-yellow-300',
      definition: 'Measures commercial deal velocity, sales enablement, and product release speed.',
      increases: 'Granting pragmatic waivers, BYOK key encryption options, compensating control compromises, and fast-tracking revenue deals.',
      decreases: 'Flat policy blockades, multi-month audit delays, and refusing commercial risk acceptance.',
      warning: '<45% score risks lost enterprise contracts, missed quarterly targets, and sales team friction.'
    },
    {
      id: 'security',
      label: '🛡️ Security Posture Integrity',
      score: metrics.securityScore,
      labelColor: 'text-cyan-300',
      badgeBg: 'bg-cyan-300 text-black',
      borderColor: 'border-cyan-300',
      definition: 'Measures defense strength against vulnerability exploits, data leaks, and architectural debt.',
      increases: 'Enforcing multi-layered compensating controls, tenant isolation, automated CI/CD gating, and key rotation.',
      decreases: 'Rubber-stamp waivers, unencrypted cloud storage, skipping vulnerability scans for release speed.',
      warning: '<45% score exposes systems to critical breach risk and zero-day vulnerabilities.'
    },
    {
      id: 'audit',
      label: '📋 Audit Trail Rigor',
      score: metrics.auditScore,
      labelColor: 'text-emerald-300',
      badgeBg: 'bg-emerald-300 text-black',
      borderColor: 'border-emerald-300',
      definition: 'Measures compliance documentation, timestamped decision logging, and ISO 27001/NIST traceability.',
      increases: 'Creating formal exception tickets, setting mandatory expiration sunset dates, documenting NIST SP 800-39 rationale.',
      decreases: 'Informal verbal waivers, untracked emergency patches, missing risk sign-off records.',
      warning: '<45% score triggers severe ISO surveillance audit findings and regulatory non-compliance.'
    },
    {
      id: 'trust',
      label: '👑 Executive Board Trust',
      score: metrics.trustScore,
      labelColor: 'text-purple-300',
      badgeBg: 'bg-purple-300 text-black',
      borderColor: 'border-purple-300',
      definition: 'Measures C-suite and Board of Directors confidence in your risk leadership and governance balance.',
      increases: 'Diplomatic stakeholder alignment, transparent C-suite risk exposure reporting, and balanced risk proposals.',
      decreases: 'Blaming engineering/sales, uncommunicated security outages, or inflexible obstructionism.',
      warning: '<45% score leads to loss of governance authority and executive board override.'
    }
  ];

  return (
    <header className="bg-yellow-300 border-b-4 border-black shadow-[0_4px_0_#000000] sticky top-0 z-50">
      {/* Top Banner Row */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-2">
        {/* Title Badge & Status Indicators */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-3">
          <div className="bg-red-600 text-white font-black text-sm sm:text-lg md:text-xl px-2 sm:px-3 py-0.5 sm:py-1 border-2 sm:border-3 border-black shadow-[2px_2px_0px_#000] sm:shadow-[3px_3px_0px_#000] transform -rotate-1 tracking-tight select-none">
            GRC SIMULATOR ⚡
          </div>
          <div className="hidden lg:block">
            <h1 className="font-black text-xs uppercase tracking-wider text-black">
              Policy Exception & Business Conflict Management
            </h1>
            <p className="text-[9px] font-bold text-zinc-800 uppercase tracking-widest">
              NIST SP 800-39 & ISO 27001 Interactive Simulation
            </p>
          </div>
          <div className="bg-black text-yellow-300 font-black text-[9px] sm:text-[10px] uppercase px-1.5 sm:px-2 py-0.5 sm:py-1 border border-yellow-300 shadow-[1px_1px_0px_#000] sm:shadow-[2px_2px_0px_#000] flex items-center gap-1">
            <Gauge className="w-3 h-3 text-cyan-400 shrink-0" />
            <span>APPETITE: {riskAppetite.toUpperCase()}</span>
          </div>

          {/* Module Progress Indicator */}
          {stageProgress && (
            <div className="bg-red-600 text-white font-black text-[9px] sm:text-[10px] uppercase px-2 py-0.5 sm:py-1 border border-black shadow-[1px_1px_0px_#000] sm:shadow-[2px_2px_0px_#000] flex items-center gap-1 sm:gap-1.5">
              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-yellow-300 shrink-0" />
              <span>{stageProgress.label.toUpperCase()}</span>
              <div className="flex items-center gap-1 ml-0.5">
                {Array.from({ length: stageProgress.total }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full border border-black ${
                      i + 1 <= stageProgress.current ? 'bg-yellow-300' : 'bg-red-950/80'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {onOpenKnowledgeDrawer && (
            <button
              onClick={() => {
                soundFX.playSound('CLICK');
                onOpenKnowledgeDrawer();
              }}
              className="px-2 sm:px-3 py-1 sm:py-1.5 bg-yellow-300 hover:bg-yellow-400 text-black font-black text-[10px] sm:text-xs border-2 border-black rounded flex items-center gap-1 shadow-[2px_2px_0px_#000] transition-transform active:translate-y-0.5 animate-pulse cursor-pointer"
              title="Open Quick GRC Definitions Slide-out Drawer"
            >
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black shrink-0" />
              <span>GRC DRAWER</span>
            </button>
          )}

          <button
            onClick={onToggleMute}
            className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded border-2 border-black font-black text-[10px] sm:text-xs flex items-center gap-1 shadow-[2px_2px_0px_#000] transition-transform active:translate-y-0.5 cursor-pointer ${
              isMuted ? 'bg-zinc-200 text-zinc-700' : 'bg-cyan-400 text-black'
            }`}
            title="Toggle Sound Effects"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" /> : <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />}
            <span>{isMuted ? 'MUTED' : 'AUDIO ON'}</span>
          </button>

          <button
            onClick={onRestart}
            className="px-2 sm:px-3 py-1 sm:py-1.5 bg-red-500 hover:bg-red-600 text-white rounded border-2 border-black font-black text-[10px] sm:text-xs flex items-center gap-1 shadow-[2px_2px_0px_#000] transition-transform active:translate-y-0.5 cursor-pointer"
            title="Restart Simulation"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>RESET</span>
          </button>
        </div>
      </div>

      {/* Comic Status Meters Bar */}
      <div className="bg-black text-white px-2 sm:px-4 py-1.5 sm:py-2 border-t-2 border-black">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          {metricInfo.map((m, idx) => (
            <div
              key={m.id}
              className="flex flex-col gap-0.5 sm:gap-1 relative group cursor-help"
              onMouseEnter={() => setActiveTooltip(m.id)}
              onMouseLeave={() => setActiveTooltip(null)}
              onClick={() => setActiveTooltip(activeTooltip === m.id ? null : m.id)}
            >
              <div className={`flex justify-between items-center text-[9px] sm:text-[10px] font-black uppercase ${m.labelColor}`}>
                <span className="flex items-center gap-1 truncate">
                  <span className="truncate">{m.label}</span>
                  <HelpCircle className="w-3 h-3 text-zinc-400 group-hover:text-white transition-colors shrink-0" />
                </span>
                <span className="shrink-0 ml-1">{m.score}%</span>
              </div>
              <div className="w-full bg-zinc-800 h-2.5 sm:h-3 border-1.5 sm:border-2 border-white rounded-full overflow-hidden p-0.5">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getMeterColor(m.score)}`}
                  style={{ width: `${Math.max(5, Math.min(100, m.score))}%` }}
                />
              </div>

              {/* Responsive Tooltip Card */}
              <div
                className={`absolute top-full mt-2 z-50 w-[calc(100vw-2rem)] sm:w-80 max-w-sm bg-zinc-900 border-3 ${m.borderColor} text-white p-3 sm:p-3.5 rounded-lg shadow-[6px_6px_0px_#000] text-xs transition-all pointer-events-none ${
                  idx % 2 === 1 ? 'right-0 sm:right-auto sm:left-0 lg:right-0 lg:left-auto' : 'left-0'
                } ${
                  activeTooltip === m.id
                    ? 'block opacity-100 scale-100'
                    : 'hidden group-hover:block opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100'
                }`}
              >
                {/* Header */}
                <div className="flex items-center justify-between pb-1.5 border-b border-zinc-700 mb-2">
                  <span className={`font-black text-xs uppercase ${m.labelColor}`}>{m.label}</span>
                  <span className={`text-[9px] sm:text-[10px] font-black px-1.5 py-0.5 rounded border border-black ${m.badgeBg}`}>
                    {m.score}% SCORE
                  </span>
                </div>

                {/* Definition */}
                <p className="font-semibold text-[10px] sm:text-[11px] text-zinc-300 mb-2 leading-tight">
                  {m.definition}
                </p>

                {/* Score Influence Rules */}
                <div className="space-y-1.5 text-[9px] sm:text-[10px] font-bold">
                  <div className="bg-emerald-950/80 border border-emerald-500/50 p-1.5 rounded text-emerald-300">
                    <span className="font-black text-emerald-400 block mb-0.5">🟢 INCREASES WITH (+):</span>
                    <span>{m.increases}</span>
                  </div>

                  <div className="bg-red-950/80 border border-red-500/50 p-1.5 rounded text-red-300">
                    <span className="font-black text-red-400 block mb-0.5">🔴 DECREASES WITH (-):</span>
                    <span>{m.decreases}</span>
                  </div>

                  <div className="bg-amber-950/80 border border-amber-500/50 p-1.5 rounded text-amber-300">
                    <span className="font-black text-amber-400 block mb-0.5">⚠️ THRESHOLD WARNING:</span>
                    <span>{m.warning}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Tab Strip */}
      <div className="bg-zinc-100 border-t-2 border-black overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-2 flex items-center space-x-1 py-1 min-w-max">
          {navItems.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  soundFX.playSound('PAGE_FLIP');
                  onSelectModule(item.id);
                }}
                className={`px-3 py-1 rounded text-xs font-black uppercase flex items-center gap-1.5 transition-all border-2 ${
                  isActive
                    ? 'bg-red-600 text-white border-black shadow-[2px_2px_0px_#000] -translate-y-0.5'
                    : 'bg-white text-zinc-800 border-zinc-300 hover:border-black hover:bg-yellow-100'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

