import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sliders,
  X,
  ShieldCheck,
  ShieldAlert,
  Shield,
  Activity,
  AlertTriangle,
  Zap,
  Play,
  RotateCcw,
  BarChart2,
  CheckCircle2,
  Lock,
  Eye,
  FileSpreadsheet,
  Cpu,
  Sparkles,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import { soundManager } from '../utils/audioUtils';
import { RichComicText } from './RichComicText';

interface PolicyControl {
  id: string;
  clause: string;
  title: string;
  description: string;
  riskReduction: number; // e.g. 15%
  fineReduction: number; // e.g. $2,000,000
  leakReduction: number; // e.g. 18%
  trustGain: number; // e.g. +15 pts
  latencyCostMs: number; // e.g. 2ms
  enabledByDefault: boolean;
}

const SANDBOX_CONTROLS: PolicyControl[] = [
  {
    id: 'c-6-2',
    clause: 'Clause 6.2',
    title: 'Unbundled Explicit Consent',
    description: 'Requires separate, non-pre-ticked consent toggles for marketing, tracking, and profiling.',
    riskReduction: 15,
    fineReduction: 2500000,
    leakReduction: 10,
    trustGain: 20,
    latencyCostMs: 0,
    enabledByDefault: true,
  },
  {
    id: 'c-7-1',
    clause: 'Clause 7.1',
    title: 'Data Minimization & Retention Limits',
    description: 'Auto-purges inactive PII after 90 days and strips unnecessary user fields.',
    riskReduction: 18,
    fineReduction: 3000000,
    leakReduction: 25,
    trustGain: 15,
    latencyCostMs: 1,
    enabledByDefault: true,
  },
  {
    id: 'c-8-2',
    clause: 'Clause 8.2',
    title: 'Indirect Identifier Pseudonymization',
    description: 'Hashes IP logs, device fingerprints, and location breadcrumbs at ingestion.',
    riskReduction: 14,
    fineReduction: 2000000,
    leakReduction: 20,
    trustGain: 12,
    latencyCostMs: 2,
    enabledByDefault: false,
  },
  {
    id: 'c-9-1',
    clause: 'Clause 9.1',
    title: 'Admin Access Control & Log Redaction',
    description: 'Limits employee database views via RBAC and redacts passwords/PII in log streams.',
    riskReduction: 16,
    fineReduction: 2200000,
    leakReduction: 22,
    trustGain: 18,
    latencyCostMs: 1,
    enabledByDefault: true,
  },
  {
    id: 'c-10-1',
    clause: 'Clause 10.1',
    title: 'Strong Cryptography At Rest & In Transit',
    description: 'AES-256 field-level encryption for sensitive PII databases and enforced TLS 1.3.',
    riskReduction: 20,
    fineReduction: 3500000,
    leakReduction: 30,
    trustGain: 22,
    latencyCostMs: 5,
    enabledByDefault: true,
  },
  {
    id: 'c-15-1',
    clause: 'Clause 15.1',
    title: 'Vendor Data Processing Agreements',
    description: 'Enforces strict contractual audit clauses and API token scopes on 3rd-party SaaS.',
    riskReduction: 10,
    fineReduction: 1500000,
    leakReduction: 12,
    trustGain: 8,
    latencyCostMs: 0,
    enabledByDefault: false,
  },
  {
    id: 'c-16-1',
    clause: 'Clause 16.1',
    title: 'Automated Incident Containment & 72h Alert',
    description: 'Triggers instant firewall isolation and automated DPO notification upon breach detection.',
    riskReduction: 12,
    fineReduction: 2000000,
    leakReduction: 15,
    trustGain: 10,
    latencyCostMs: 1,
    enabledByDefault: false,
  },
];

interface PolicySandboxModalProps {
  onClose: () => void;
}

export const PolicySandboxModal: React.FC<PolicySandboxModalProps> = ({ onClose }) => {
  // State for active control toggles
  const [activeControlIds, setActiveControlIds] = useState<string[]>(
    SANDBOX_CONTROLS.filter((c) => c.enabledByDefault).map((c) => c.id)
  );

  // Attack simulation state
  const [isSimulatingAttack, setIsSimulatingAttack] = useState<boolean>(false);
  const [attackLogs, setAttackLogs] = useState<string[]>([]);
  const [attackResult, setAttackResult] = useState<{
    success: boolean;
    title: string;
    description: string;
  } | null>(null);

  const toggleControl = (id: string) => {
    soundManager.playPop();
    setActiveControlIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setAttackResult(null);
  };

  const setPreset = (presetType: 'fortified' | 'startup' | 'gdpr') => {
    soundManager.playSwoosh();
    setAttackResult(null);
    if (presetType === 'fortified') {
      setActiveControlIds(SANDBOX_CONTROLS.map((c) => c.id));
    } else if (presetType === 'startup') {
      setActiveControlIds(['c-10-1']); // Only basic encryption
    } else if (presetType === 'gdpr') {
      setActiveControlIds(['c-6-2', 'c-7-1', 'c-9-1', 'c-10-1']);
    }
  };

  // Calculate real-time dynamic system metrics
  const maxPossibleFine = 16800000;
  const baseRisk = 100;
  const baseLeakage = 95;
  const baseTrust = 10;
  const baseLatency = 3;

  const totalRiskReduction = activeControlIds.reduce((sum, id) => {
    const ctrl = SANDBOX_CONTROLS.find((c) => c.id === id);
    return sum + (ctrl ? ctrl.riskReduction : 0);
  }, 0);

  const totalFineReduction = activeControlIds.reduce((sum, id) => {
    const ctrl = SANDBOX_CONTROLS.find((c) => c.id === id);
    return sum + (ctrl ? ctrl.fineReduction : 0);
  }, 0);

  const totalLeakReduction = activeControlIds.reduce((sum, id) => {
    const ctrl = SANDBOX_CONTROLS.find((c) => c.id === id);
    return sum + (ctrl ? ctrl.leakReduction : 0);
  }, 0);

  const totalTrustGain = activeControlIds.reduce((sum, id) => {
    const ctrl = SANDBOX_CONTROLS.find((c) => c.id === id);
    return sum + (ctrl ? ctrl.trustGain : 0);
  }, 0);

  const totalLatencyMs = activeControlIds.reduce((sum, id) => {
    const ctrl = SANDBOX_CONTROLS.find((c) => c.id === id);
    return sum + (ctrl ? ctrl.latencyCostMs : 0);
  }, baseLatency);

  const currentRiskScore = Math.max(5, baseRisk - totalRiskReduction);
  const currentFineRisk = Math.max(0, maxPossibleFine - totalFineReduction);
  const currentLeakExposure = Math.max(2, baseLeakage - totalLeakReduction);
  const currentTrustIndex = Math.min(100, baseTrust + totalTrustGain);

  // Recharts metric dataset
  const chartData = [
    { metric: 'Privacy Risk', score: currentRiskScore, fill: currentRiskScore > 50 ? '#EF4444' : '#10B981' },
    { metric: 'PII Leak Exposure', score: currentLeakExposure, fill: currentLeakExposure > 50 ? '#F59E0B' : '#06B6D4' },
    { metric: 'User Trust Index', score: currentTrustIndex, fill: '#8B5CF6' },
  ];

  const radarData = [
    { subject: 'Consent Integrity', value: activeControlIds.includes('c-6-2') ? 100 : 20 },
    { subject: 'Minimization', value: activeControlIds.includes('c-7-1') ? 100 : 30 },
    { subject: 'Pseudonymization', value: activeControlIds.includes('c-8-2') ? 100 : 15 },
    { subject: 'Access Controls', value: activeControlIds.includes('c-9-1') ? 100 : 25 },
    { subject: 'Cryptography', value: activeControlIds.includes('c-10-1') ? 100 : 10 },
    { subject: 'Incident Alerts', value: activeControlIds.includes('c-16-1') ? 100 : 20 },
  ];

  // Run attack simulation stress test
  const handleRunSimulation = () => {
    soundManager.playSwoosh();
    setIsSimulatingAttack(true);
    setAttackLogs([]);
    setAttackResult(null);

    const logsList = [
      '⚡ [INIT] Triggering Simulated Rogue Vendor API Sync & Malicious SQL Injection attack...',
      '🔍 [SCAN] Probing database server for plaintext PII fields and session tokens...',
      '🛡️ [CHECK] Verifying active ISO 29151 controls on ingress API gateways...',
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step < logsList.length) {
        setAttackLogs((prev) => [...prev, logsList[step]]);
        step++;
      } else {
        clearInterval(interval);
        setIsSimulatingAttack(false);

        // Calculate attack outcome based on active controls
        const hasCrypto = activeControlIds.includes('c-10-1');
        const hasMinimization = activeControlIds.includes('c-7-1');
        const hasIncidentAlerts = activeControlIds.includes('c-16-1');
        const hasLogScrubbing = activeControlIds.includes('c-9-1');

        if (hasCrypto && hasLogScrubbing && (hasMinimization || hasIncidentAlerts)) {
          soundManager.playSuccess();
          setAttackResult({
            success: true,
            title: 'ATTACK CONTAINED: 0 PII LEAKED! 🎉',
            description:
              'Strong cryptography (Clause 10.1) rendering raw data unreadable combined with log scrubbing (Clause 9.1) thwarted the attack! Regulatory fine exposure prevented.',
          });
        } else {
          soundManager.playPop();
          setAttackResult({
            success: false,
            title: 'CRITICAL DATA BREACH DETECTED! 🚨',
            description:
              'Attackers extracted unencrypted session logs and PII records! Enable Cryptography (10.1), Minimization (7.1), and Access Control (9.1) to defend your system.',
          });
        }
      }
    }, 600);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="policy-sandbox-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          key="policy-sandbox-card"
          initial={{ scale: 0.9, y: 35, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white border-4 border-black rounded-3xl shadow-[14px_14px_0px_0px_#06B6D4] max-w-5xl w-full overflow-hidden flex flex-col my-auto max-h-[92vh]"
        >
          {/* Header */}
          <div className="bg-cyan-400 p-4 sm:p-5 border-b-4 border-black flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-black text-cyan-300 p-2.5 rounded-2xl border-2 border-black -skew-x-6 shadow-[3px_3px_0px_0px_#000]">
                <Sliders className="w-7 h-7 text-cyan-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-black text-white font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                    ISO 29151 SIMULATION ENGINE
                  </span>
                  <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                    INTERACTIVE POLICY SANDBOX
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-black mt-0.5">
                  Real-time Control Impact Simulator
                </h2>
              </div>
            </div>

            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="bg-white hover:bg-gray-100 p-2 rounded-2xl border-3 border-black text-black cursor-pointer shadow-[3px_3px_0px_0px_#000] self-end sm:self-auto"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Preset Buttons Bar */}
          <div className="p-3 bg-cyan-50 border-b-3 border-black flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-black text-black uppercase mr-1">Presets:</span>
              <button
                onClick={() => setPreset('fortified')}
                className="text-xs font-black bg-emerald-400 hover:bg-emerald-500 text-black px-3 py-1 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Max ISO 29151</span>
              </button>
              <button
                onClick={() => setPreset('gdpr')}
                className="text-xs font-black bg-yellow-300 hover:bg-yellow-400 text-black px-3 py-1 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>GDPR Baseline</span>
              </button>
              <button
                onClick={() => setPreset('startup')}
                className="text-xs font-black bg-rose-400 hover:bg-rose-500 text-black px-3 py-1 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Yolo Startup (High Risk)</span>
              </button>
            </div>

            <div className="text-xs font-black text-gray-700 bg-white px-3 py-1 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
              Active Controls: <span className="text-purple-900 font-extrabold">{activeControlIds.length} / {SANDBOX_CONTROLS.length}</span>
            </div>
          </div>

          {/* Main Grid: Controls Toggles Left + Realtime Impact Charts Right */}
          <div className="p-4 sm:p-6 bg-slate-50 overflow-y-auto space-y-6 flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: ISO 29151 Policy Toggles (7 cols) */}
              <div className="lg:col-span-7 space-y-3">
                <h3 className="text-sm font-black uppercase text-black flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-cyan-600" />
                  <span>Toggle ISO 29151 Security & Privacy Controls</span>
                </h3>

                <div className="space-y-2.5">
                  {SANDBOX_CONTROLS.map((ctrl) => {
                    const isEnabled = activeControlIds.includes(ctrl.id);

                    return (
                      <div
                        key={ctrl.id}
                        onClick={() => toggleControl(ctrl.id)}
                        className={`border-3 border-black rounded-2xl p-3.5 cursor-pointer transition-all shadow-[3px_3px_0px_0px_#000] ${
                          isEnabled
                            ? 'bg-white border-black ring-2 ring-cyan-400'
                            : 'bg-gray-100/80 border-gray-400 opacity-75'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="bg-black text-cyan-300 font-black text-[10px] px-2 py-0.5 rounded border border-black">
                              {ctrl.clause}
                            </span>
                            <h4 className="text-xs sm:text-sm font-black text-black">
                              {ctrl.title}
                            </h4>
                          </div>

                          {/* Toggle Switch Pill */}
                          <button
                            type="button"
                            className={`w-12 h-6 rounded-full border-2 border-black p-0.5 transition-colors cursor-pointer flex items-center ${
                              isEnabled ? 'bg-cyan-400 justify-end' : 'bg-gray-300 justify-start'
                            }`}
                          >
                            <motion.div
                              layout
                              className="w-4 h-4 rounded-full bg-black shadow-[1px_1px_0px_0px_#fff]"
                            />
                          </button>
                        </div>

                        <p className="text-[11px] font-bold text-gray-700 mt-1 leading-snug">
                          {ctrl.description}
                        </p>

                        <div className="mt-2 pt-2 border-t border-black/10 flex flex-wrap items-center gap-3 text-[10px] font-black text-gray-800">
                          <span className="text-emerald-700">🛡️ -{ctrl.riskReduction}% Risk</span>
                          <span className="text-cyan-700">🔒 -{ctrl.leakReduction}% Leakage</span>
                          <span className="text-purple-800">💎 +{ctrl.trustGain} Trust</span>
                          <span className="text-gray-500">⚡ +{ctrl.latencyCostMs}ms Latency</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Real-time System Impact Visualizer (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-sm font-black uppercase text-black flex items-center gap-1.5">
                  <BarChart2 className="w-4 h-4 text-purple-900" />
                  <span>Simulated System Health & Metrics</span>
                </h3>

                {/* Stat Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-purple-900 text-yellow-300 border-3 border-black p-3 rounded-2xl shadow-[3px_3px_0px_0px_#000] space-y-1">
                    <span className="text-[10px] font-black uppercase text-yellow-200 block">
                      Fine Risk Exposure
                    </span>
                    <p className="text-lg font-black text-yellow-300">
                      ${currentFineRisk.toLocaleString()}
                    </p>
                    <p className="text-[9px] font-bold text-white">
                      {currentFineRisk === 0 ? '✓ ZERO Regulatory Fine Exposure' : 'Potential GDPR/CCPA Sanction'}
                    </p>
                  </div>

                  <div className="bg-white border-3 border-black p-3 rounded-2xl shadow-[3px_3px_0px_0px_#000] space-y-1">
                    <span className="text-[10px] font-black uppercase text-gray-600 block">
                      System Latency Overhead
                    </span>
                    <p className="text-lg font-black text-black">
                      +{totalLatencyMs} ms
                    </p>
                    <p className="text-[9px] font-bold text-gray-500">
                      Minimal Crypto & Check Cost
                    </p>
                  </div>
                </div>

                {/* Recharts Bar Chart */}
                <div className="bg-white border-3 border-black p-3.5 rounded-2xl shadow-[3px_3px_0px_0px_#000] space-y-2">
                  <h4 className="text-xs font-black text-black uppercase">
                    Core Metrics Breakdown
                  </h4>
                  <div className="h-44 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis dataKey="metric" tick={{ fontSize: 10, fontWeight: 'bold' }} />
                        <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#000',
                            borderColor: '#000',
                            borderRadius: '12px',
                            color: '#FFE600',
                            fontWeight: 'bold',
                            fontSize: '11px',
                          }}
                        />
                        <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} stroke="#000" strokeWidth={2} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Recharts Radar Chart */}
                <div className="bg-white border-3 border-black p-3.5 rounded-2xl shadow-[3px_3px_0px_0px_#000] space-y-2">
                  <h4 className="text-xs font-black text-black uppercase">
                    ISO 29151 Defense Radar
                  </h4>
                  <div className="h-44 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                        <PolarGrid stroke="#cbd5e1" />
                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fontWeight: 'bold' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                        <Radar
                          name="Control Coverage"
                          dataKey="value"
                          stroke="#8B5CF6"
                          fill="#8B5CF6"
                          fillOpacity={0.6}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Attack Stress-test Action */}
                <div className="bg-amber-100 border-3 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_#000] space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-black text-black uppercase">
                        Stress-Test System Resilience
                      </h4>
                      <p className="text-[10px] font-bold text-gray-700">
                        Simulate a malicious database attack & audit sweep
                      </p>
                    </div>

                    <button
                      onClick={handleRunSimulation}
                      disabled={isSimulatingAttack}
                      className="bg-black hover:bg-gray-800 text-yellow-300 font-black text-xs px-3.5 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#FF3366] flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Zap className="w-4 h-4 text-yellow-300 animate-bounce" />
                      <span>{isSimulatingAttack ? 'TESTING...' : 'RUN ATTACK TEST'}</span>
                    </button>
                  </div>

                  {/* Terminal Attack Log Output */}
                  {attackLogs.length > 0 && (
                    <div className="bg-black text-emerald-400 p-2.5 rounded-xl border-2 border-black font-mono text-[10px] space-y-1">
                      {attackLogs.map((log, idx) => (
                        <p key={idx}>{log}</p>
                      ))}
                    </div>
                  )}

                  {/* Attack Result Banner */}
                  {attackResult && (
                    <div
                      className={`p-3 rounded-xl border-2 border-black text-xs font-black space-y-1 shadow-[2px_2px_0px_0px_#000] ${
                        attackResult.success
                          ? 'bg-emerald-300 text-black'
                          : 'bg-rose-400 text-black'
                      }`}
                    >
                      <p className="uppercase font-black text-sm">{attackResult.title}</p>
                      <p className="text-[11px] font-bold">{attackResult.description}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-white border-t-4 border-black flex items-center justify-between">
            <span className="text-xs font-black text-gray-700 flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-cyan-600" />
              Experiment freely to understand how ISO 29151 controls mitigate financial & technical risks!
            </span>

            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="bg-black hover:bg-gray-800 text-white font-black text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#06B6D4] cursor-pointer"
            >
              EXIT SANDBOX
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
