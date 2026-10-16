import React, { useState } from 'react';
import { Shield, ShieldAlert, ArrowRight, Zap, Flame, Skull, CheckCircle2, AlertOctagon, Database, CreditCard, Server, Laptop, Users, Lock, ShieldCheck, AlertTriangle, Activity, Radar as RadarIcon, Grid } from 'lucide-react';
import { motion } from 'motion/react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface ThreatScenario {
  id: number;
  threat: string;
  asset: string;
  assetKey: string;
  vulnerability: string;
  impact: string;
  correctTreatment: 'Mitigate' | 'Avoid' | 'Transfer' | 'Accept';
  explanation: string;
}

const SCENARIOS: ThreatScenario[] = [
  {
    id: 1,
    threat: "Ransomware Malware Attack",
    asset: "Production Customer Database",
    assetKey: "db",
    vulnerability: "Unpatched Legacy Server Endpoint",
    impact: "High (Complete operational outage)",
    correctTreatment: "Mitigate",
    explanation: "Mitigate by applying critical security patches, enabling immutable backups, and enforcing endpoint protection."
  },
  {
    id: 2,
    threat: "Unencrypted Legacy Payment Portal",
    asset: "Credit Card Processing Service",
    assetKey: "payment",
    vulnerability: "Non-compliant API Architecture",
    impact: "Extreme (Regulatory fine & data loss)",
    correctTreatment: "Avoid",
    explanation: "Avoid risk by shutting down the unencrypted legacy portal and migrating users to a compliant modern portal."
  },
  {
    id: 3,
    threat: "Data Center Fire Outage",
    asset: "Physical Server Hardware",
    assetKey: "datacenter",
    vulnerability: "Single Geographic Location",
    impact: "High (Physical hardware destruction)",
    correctTreatment: "Transfer",
    explanation: "Transfer risk by purchasing comprehensive cyber/property insurance and using multi-region cloud backup SLAs."
  },
  {
    id: 4,
    threat: "Low-impact Test Server Downtime",
    asset: "Internal Dev Sandbox",
    assetKey: "sandbox",
    vulnerability: "No High Availability Setup",
    impact: "Low (Minimal impact on non-prod dev)",
    correctTreatment: "Accept",
    explanation: "Accept risk because the cost of multi-region redundant setup exceeds the value of non-critical test data."
  }
];

const MAP_ASSETS = [
  { id: 'db', name: 'Customer DB', icon: Database, category: 'Data', baseRisk: 90, postRisk: 20 },
  { id: 'payment', name: 'Payment API', icon: CreditCard, category: 'Service', baseRisk: 95, postRisk: 10 },
  { id: 'datacenter', name: 'Data Center', icon: Server, category: 'Hardware', baseRisk: 85, postRisk: 25 },
  { id: 'sandbox', name: 'Dev Sandbox', icon: Laptop, category: 'Environment', baseRisk: 45, postRisk: 40 },
  { id: 'workstations', name: 'Staff Laptops', icon: Users, category: 'Endpoints', baseRisk: 65, postRisk: 30 },
  { id: 'hr', name: 'HR Vault', icon: Lock, category: 'Privacy', baseRisk: 75, postRisk: 25 },
];

interface Phase3Props {
  onComplete: () => void;
  onCorrect: () => void;
  onIncorrect: () => void;
  onLogAction?: (action: string, feedback: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export function Phase3({ onComplete, onCorrect, onIncorrect, onLogAction }: Phase3Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedTreatment, setSelectedTreatment] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);
  const [treatedAssets, setTreatedAssets] = useState<Record<string, { treatment: string; isCorrect: boolean }>>({});
  const [viewMode, setViewMode] = useState<'grid' | 'radar'>('radar');

  const scenario = SCENARIOS[currentIndex];

  const handleTreatment = (treatment: 'Mitigate' | 'Avoid' | 'Transfer' | 'Accept') => {
    if (feedback) return;

    setSelectedTreatment(treatment);
    const isCorrect = treatment === scenario.correctTreatment;
    
    // Track asset treatment status in Threat Map
    setTreatedAssets(prev => ({
      ...prev,
      [scenario.assetKey]: { treatment, isCorrect }
    }));

    if (isCorrect) {
      setFeedback({ isCorrect: true, text: `KAPOW! Correct! ${scenario.explanation}` });
      onCorrect();
      onLogAction?.(`Threat Treatment: ${scenario.threat}`, `Applied ${treatment.toUpperCase()} strategy successfully. ${scenario.explanation}`, 'success');
    } else {
      setFeedback({ isCorrect: false, text: `BOOM! Incorrect action. Recommended strategy is ${scenario.correctTreatment}. ${scenario.explanation}` });
      onIncorrect();
      onLogAction?.(`Threat Strategy Error: ${scenario.threat}`, `Selected ${treatment.toUpperCase()}. Correct strategy: ${scenario.correctTreatment}.`, 'error');
    }
  };

  const nextScenario = () => {
    setFeedback(null);
    setSelectedTreatment(null);
    if (currentIndex < SCENARIOS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete();
    }
  };

  // Calculate dynamic radar chart data
  const radarData = MAP_ASSETS.map(asset => {
    const status = treatedAssets[asset.id];
    let currentRisk = asset.baseRisk;

    if (status) {
      if (status.isCorrect) {
        currentRisk = asset.postRisk;
      } else {
        currentRisk = Math.min(100, asset.baseRisk + 10);
      }
    } else if (scenario.assetKey === asset.id) {
      currentRisk = Math.min(100, asset.baseRisk + 10);
    }

    return {
      assetName: asset.name,
      InitialRisk: asset.baseRisk,
      CurrentRisk: currentRisk,
    };
  });

  const totalInitialRisk = MAP_ASSETS.reduce((sum, a) => sum + a.baseRisk, 0);
  const totalCurrentRisk = radarData.reduce((sum, a) => sum + a.CurrentRisk, 0);
  const riskReductionPct = Math.round(((totalInitialRisk - totalCurrentRisk) / totalInitialRisk) * 100);

  return (
    <div className="w-full h-full flex flex-col justify-between max-w-4xl mx-auto animate-in fade-in duration-300" role="region" aria-label="Phase 3: Threat Treatment">
      
      {/* Header Info */}
      <div className="mb-3 bg-yellow-300 comic-panel p-3.5 flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-500 text-yellow-300 rounded-xl border-2 border-black flex items-center justify-center shrink-0 font-bangers text-xl">
            <Skull size={24} />
          </div>
          <div>
            <h3 className="font-bangers text-xl text-black">THREAT ASSAULT ENCOUNTER #{currentIndex + 1} OF {SCENARIOS.length}</h3>
            <p className="text-xs font-bold text-black uppercase">ISO 27005 Threat Risk Treatment</p>
          </div>
        </div>

        <div className="bg-white border-2 border-black px-3 py-1 rounded font-bangers text-sm shadow-[2px_2px_0px_0px_#000]">
          TARGET ASSET: {scenario.asset}
        </div>
      </div>

      {/* Visual Threat Map / Risk Radar Section */}
      <div className="bg-slate-900 border-4 border-black rounded-2xl p-3 md:p-4 mb-4 shadow-[4px_4px_0px_0px_#000] relative overflow-hidden">
        {/* Background Radar / Grid lines */}
        <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 relative z-10 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <Activity size={18} className="text-cyan-400 animate-pulse" />
            <h4 className="font-bangers text-base md:text-lg text-yellow-300 uppercase tracking-wider">
              ASSET RISK RADAR & THREAT MAP
            </h4>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bangers text-xs text-cyan-300 bg-slate-800 px-2 py-0.5 rounded border border-slate-700 hidden sm:inline-block">
              RISK REDUCTION: <span className="text-yellow-300 font-extrabold">{riskReductionPct}%</span>
            </span>

            {/* View Toggle Buttons */}
            <div className="flex items-center bg-slate-800 border border-black rounded-lg p-0.5">
              <button
                onClick={() => setViewMode('radar')}
                className={`font-bangers text-xs px-2.5 py-1 rounded-md flex items-center gap-1 transition-all ${
                  viewMode === 'radar'
                    ? 'bg-cyan-400 text-black font-extrabold shadow-[1px_1px_0px_0px_#000]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <RadarIcon size={14} />
                <span>RISK RADAR</span>
              </button>

              <button
                onClick={() => setViewMode('grid')}
                className={`font-bangers text-xs px-2.5 py-1 rounded-md flex items-center gap-1 transition-all ${
                  viewMode === 'grid'
                    ? 'bg-cyan-400 text-black font-extrabold shadow-[1px_1px_0px_0px_#000]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Grid size={14} />
                <span>ASSET GRID</span>
              </button>
            </div>
          </div>
        </div>

        {/* VIEW 1: RECHARTS DYNAMIC RISK RADAR */}
        {viewMode === 'radar' ? (
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="w-full md:w-3/5 h-60 md:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                  <PolarGrid stroke="#334155" strokeDasharray="3 3" />
                  <PolarAngleAxis dataKey="assetName" tick={{ fill: '#fbdf4b', fontSize: 11, fontFamily: 'Bangers' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                  
                  <Radar
                    name="Initial Inherent Risk"
                    dataKey="InitialRisk"
                    stroke="#f43f5e"
                    fill="#f43f5e"
                    fillOpacity={0.25}
                    strokeDasharray="4 4"
                  />
                  <Radar
                    name="Current Residual Risk"
                    dataKey="CurrentRisk"
                    stroke="#22d3ee"
                    fill="#22d3ee"
                    fillOpacity={0.65}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#22d3ee', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                    labelStyle={{ fontFamily: 'Bangers', color: '#facc15', fontSize: '14px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'Bangers', paddingTop: '6px' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="w-full md:w-2/5 bg-slate-800/90 border border-slate-700 p-3.5 rounded-xl space-y-2.5">
              <h5 className="font-bangers text-sm text-cyan-300 uppercase border-b border-slate-700 pb-1 flex items-center gap-1.5">
                <ShieldCheck size={16} /> RADAR RISK DIAGNOSTICS
              </h5>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center bg-slate-900/60 p-2 rounded border border-slate-700">
                  <span className="text-slate-300 font-bold">TOTAL SYSTEM RISK:</span>
                  <span className="font-bangers text-base text-rose-400">{totalCurrentRisk} / {totalInitialRisk} PTS</span>
                </div>

                <div className="flex justify-between items-center bg-slate-900/60 p-2 rounded border border-slate-700">
                  <span className="text-slate-300 font-bold">CURRENT TARGET:</span>
                  <span className="font-bangers text-xs text-yellow-300 uppercase">{scenario.asset}</span>
                </div>

                <div className="flex justify-between items-center bg-slate-900/60 p-2 rounded border border-slate-700">
                  <span className="text-slate-300 font-bold">TREATED ASSETS:</span>
                  <span className="font-bangers text-xs text-cyan-300">
                    {Object.keys(treatedAssets).length} OF {MAP_ASSETS.length} SECURED
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* VIEW 2: ASSET GRID */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 relative z-10">
            {MAP_ASSETS.map((asset) => {
              const Icon = asset.icon;
              const isTargeted = scenario.assetKey === asset.id;
              const status = treatedAssets[asset.id];
              const isTreated = !!status;
              const isCorrectTreatment = status?.isCorrect;

              let cardBg = 'bg-slate-800 border-slate-700 text-slate-400';
              let badgeText = 'MONITORING';
              let badgeColor = 'bg-slate-700 text-slate-300';

              if (isTreated) {
                if (isCorrectTreatment) {
                  cardBg = 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.3)]';
                  badgeText = `${status.treatment.toUpperCase()}ED`;
                  badgeColor = 'bg-cyan-400 text-black font-extrabold';
                } else {
                  cardBg = 'bg-amber-950/80 border-amber-500 text-amber-300';
                  badgeText = 'DEFECTIVE';
                  badgeColor = 'bg-amber-500 text-black font-extrabold';
                }
              } else if (isTargeted) {
                cardBg = 'bg-rose-950/90 border-rose-500 text-rose-300 shadow-[0_0_16px_rgba(244,63,94,0.5)] animate-pulse';
                badgeText = 'UNDER ATTACK';
                badgeColor = 'bg-rose-500 text-white font-extrabold animate-bounce';
              }

              return (
                <motion.div
                  key={asset.id}
                  whileHover={{ scale: 1.03 }}
                  className={`p-2.5 rounded-xl border-2 flex flex-col items-center text-center transition-all relative ${cardBg}`}
                >
                  <div className="absolute top-1.5 right-1.5">
                    {isTreated ? (
                      isCorrectTreatment ? (
                        <ShieldCheck size={14} className="text-cyan-400" />
                      ) : (
                        <AlertTriangle size={14} className="text-amber-400" />
                      )
                    ) : isTargeted ? (
                      <Flame size={14} className="text-rose-500 animate-bounce" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-slate-600" />
                    )}
                  </div>

                  <div className={`p-2 rounded-lg mb-1.5 ${
                    isTreated
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                      : isTargeted
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/50'
                      : 'bg-slate-700/50 text-slate-400'
                  }`}>
                    <Icon size={20} />
                  </div>

                  <span className="font-bangers text-xs text-white uppercase tracking-tight mb-0.5 line-clamp-1">
                    {asset.name}
                  </span>

                  <span className={`text-[9px] font-bangers px-1.5 py-0.5 rounded border border-black uppercase mt-1 ${badgeColor}`}>
                    {badgeText}
                  </span>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Threat Encounter Panel */}
      <div className="bg-white comic-panel p-5 mb-3 relative overflow-hidden">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
          <div className="bg-rose-100 comic-panel-sm p-3">
            <p className="text-[10px] font-bangers uppercase text-rose-800">CYBER THREAT VECTOR</p>
            <p className="font-extrabold text-sm text-black">{scenario.threat}</p>
          </div>

          <div className="bg-cyan-100 comic-panel-sm p-3">
            <p className="text-[10px] font-bangers uppercase text-cyan-800">TARGETED ASSET</p>
            <p className="font-extrabold text-sm text-black">{scenario.asset}</p>
          </div>

          <div className="bg-amber-100 comic-panel-sm p-3">
            <p className="text-[10px] font-bangers uppercase text-amber-800">VULNERABILITY EXPOSED</p>
            <p className="font-extrabold text-sm text-black">{scenario.vulnerability}</p>
          </div>
        </div>

        {/* Action Choice Buttons */}
        <p className="font-bangers text-lg text-black uppercase mb-3 text-center">SELECT YOUR ISO 27005 RISK TREATMENT ACTION:</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { key: 'Mitigate', title: 'SHIELD / MITIGATE', desc: 'Apply technical security controls', color: 'bg-cyan-300' },
            { key: 'Avoid', title: 'ANNIHILATE / AVOID', desc: 'Eliminate risk activity completely', color: 'bg-rose-400' },
            { key: 'Transfer', title: 'DIVERT / TRANSFER', desc: 'Share risk with insurance/SLA vendor', color: 'bg-amber-300' },
            { key: 'Accept', title: 'ACCEPT RISK', desc: 'Tolerate low operational impact', color: 'bg-emerald-300' }
          ].map((btn) => (
            <button
              key={btn.key}
              onClick={() => handleTreatment(btn.key as any)}
              disabled={!!feedback}
              className={`${btn.color} p-4 rounded-xl comic-button text-center flex flex-col justify-between items-center h-28 ${
                selectedTreatment === btn.key ? 'ring-4 ring-black scale-105' : ''
              }`}
            >
              <span className="font-bangers text-base text-black tracking-wide">{btn.title}</span>
              <span className="text-[10px] font-bold text-black leading-tight">{btn.desc}</span>
            </button>
          ))}
        </div>

      </div>

      {/* Action Result Feedback */}
      {feedback && (
        <div className={`p-4 rounded-xl comic-panel animate-in zoom-in-95 ${
          feedback.isCorrect ? 'bg-emerald-300 text-black' : 'bg-rose-400 text-black'
        }`}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {feedback.isCorrect ? <CheckCircle2 size={32} /> : <AlertOctagon size={32} />}
              <div>
                <h4 className="font-bangers text-xl uppercase tracking-wider">{feedback.isCorrect ? 'SUCCESSFUL SHIELD DEFENSE!' : 'RISK CONTROL FAILURE!'}</h4>
                <p className="text-xs font-bold leading-tight">{feedback.text}</p>
              </div>
            </div>

            <button
              onClick={nextScenario}
              className="bg-yellow-300 hover:bg-yellow-400 text-black font-bangers text-lg px-6 py-2 rounded-xl comic-button flex items-center gap-2 shrink-0"
            >
              <span>CONTINUE</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}


