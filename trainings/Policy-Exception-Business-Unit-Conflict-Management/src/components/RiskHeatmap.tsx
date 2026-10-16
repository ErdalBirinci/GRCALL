import React, { useState } from 'react';
import { RiskAppetiteProfile } from '../types';
import { Flame, ShieldAlert, Database, Bot, Users, Server, GitBranch, Key, Info, Zap, AlertTriangle, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';
import { soundFX } from '../utils/soundEffects';

export interface HotspotItem {
  id: string;
  name: string;
  category: 'Infrastructure & Storage' | 'AI & Emerging Tech' | 'Identity & Third-Party' | 'DevOps & Pipeline';
  icon: React.ReactNode;
  baselineRisk: number; // 0 - 100
  affectedByControls: string[]; // matching control IDs
  affectedByTreatment: string[];
  description: string;
  accumulationFactors: string[];
  recommendedControls: string[];
  nistReference: string;
}

interface RiskHeatmapProps {
  scenarioTitle: string;
  revenueAtRisk: number;
  threatSeverity: number;
  riskTreatment: 'mitigate' | 'accept' | 'avoid' | 'transfer';
  selectedControls: string[];
  riskAppetite: RiskAppetiteProfile;
}

export const HOTSPOTS_CATALOG: HotspotItem[] = [
  {
    id: 'hs-ai-llm',
    name: 'Generative AI & LLM Pipelines',
    category: 'AI & Emerging Tech',
    icon: <Bot className="w-4 h-4 text-cyan-400" />,
    baselineRisk: 85,
    affectedByControls: ['ctrl-ai-guardrails', 'ctrl-canary-siem'],
    affectedByTreatment: ['accept', 'mitigate'],
    description: 'LLM prompt injection, API token leakage, shadow AI tool adoption, and unvetted training data ingestion.',
    accumulationFactors: [
      'Rapid R&D deployment without input sanitization or output validation filters',
      'Hardcoded API credentials stored in client-side codebases',
      'Unrestricted data ingestion exposing sensitive customer PII to model context windows'
    ],
    recommendedControls: [
      'Real-time LLM input/output guardrail proxies',
      'Automated canary tripwires & SIEM anomaly detection'
    ],
    nistReference: 'NIST AI Risk Management Framework (AI RMF 1.0) & OWASP Top 10 for LLM'
  },
  {
    id: 'hs-cloud-storage',
    name: 'Cloud Storage & Data Lakes',
    category: 'Infrastructure & Storage',
    icon: <Database className="w-4 h-4 text-yellow-400" />,
    baselineRisk: 75,
    affectedByControls: ['ctrl-net-seg', 'ctrl-byok'],
    affectedByTreatment: ['accept', 'mitigate'],
    description: 'Unencrypted S3/GCS buckets, public read permissions, missing lifecycle key rotation, and tenant data spill risks.',
    accumulationFactors: [
      'Over-privileged IAM roles granted to background services',
      'Lack of Customer-Managed Encryption Keys (CMEK/BYOK)',
      'Shadow data stores created during quick feature spikes'
    ],
    recommendedControls: [
      'Bring Your Own Key (BYOK) envelope encryption',
      'Zero-Trust Network Segmentation & VPC Private Links'
    ],
    nistReference: 'NIST SP 800-144 Guidelines on Security & Privacy in Public Cloud Computing'
  },
  {
    id: 'hs-contractors',
    name: 'Contractors & Vendor Access',
    category: 'Identity & Third-Party',
    icon: <Users className="w-4 h-4 text-purple-400" />,
    baselineRisk: 70,
    affectedByControls: ['ctrl-contractor-mfa', 'ctrl-net-seg'],
    affectedByTreatment: ['accept', 'transfer'],
    description: 'Unmonitored third-party accounts, stale VPN credentials, supply chain dependencies, and missing session recording.',
    accumulationFactors: [
      'Permanent non-expiring contractor accounts',
      'Shared service account credentials without hardware MFA gating',
      'Inadequate vendor SOC 2 Type II assessment reviews'
    ],
    recommendedControls: [
      'Hardware-bound FIDO2 MFA & just-in-time PAM elevation',
      'Micro-segmented network boundaries for external partners'
    ],
    nistReference: 'NIST SP 800-161 Cybersecurity Supply Chain Risk Management (C-SCRM)'
  },
  {
    id: 'hs-cicd',
    name: 'CI/CD Pipelines & Source Control',
    category: 'DevOps & Pipeline',
    icon: <GitBranch className="w-4 h-4 text-emerald-400" />,
    baselineRisk: 65,
    affectedByControls: ['ctrl-sast-gate', 'ctrl-canary-siem'],
    affectedByTreatment: ['accept', 'mitigate'],
    description: 'Typosquatted npm/PyPI dependencies, unvetted build actions, skipped SAST/DAST checks, and plain-text build secrets.',
    accumulationFactors: [
      'Bypassing automated pull request review gates for release speed',
      'Unsigned container images deployed directly to production Kubernetes clusters',
      'Compromised developer personal access tokens (PATs)'
    ],
    recommendedControls: [
      'Mandatory SAST/DAST CI/CD blocking gates',
      'eBPF kernel monitoring & build container tripwires'
    ],
    nistReference: 'NIST SP 800-218 Secure Software Development Framework (SSDF)'
  },
  {
    id: 'hs-legacy',
    name: 'Legacy ERP & Monolith Core',
    category: 'Infrastructure & Storage',
    icon: <Server className="w-4 h-4 text-red-400" />,
    baselineRisk: 80,
    affectedByControls: ['ctrl-net-seg', 'ctrl-byok'],
    affectedByTreatment: ['accept', 'avoid'],
    description: 'Unpatched OS dependencies, monolithic architecture, missing audit log streams, and legacy protocols.',
    accumulationFactors: [
      'End-of-life operating systems unable to run modern security agents',
      'Monolithic code structure where single flaw exposes entire database',
      'Lack of granular API telemetry for legacy database queries'
    ],
    recommendedControls: [
      'Network isolation wrappers & API gateway proxies',
      'SIEM log forwarding via sidecar collectors'
    ],
    nistReference: 'NIST SP 800-53 Rev. 5 SA-22 Architecture & Design Principles'
  },
  {
    id: 'hs-privileged-keys',
    name: 'Privileged Admin Keys & IAM',
    category: 'Identity & Third-Party',
    icon: <Key className="w-4 h-4 text-amber-400" />,
    baselineRisk: 90,
    affectedByControls: ['ctrl-contractor-mfa', 'ctrl-canary-siem'],
    affectedByTreatment: ['accept', 'transfer'],
    description: 'Root cloud account usage, long-lived access keys, missing session timeouts, and weak MFA enforcement.',
    accumulationFactors: [
      'Hardcoded root API keys in environment configuration scripts',
      'Lack of automated credential rotation schedules',
      'Widespread wildcard (*) IAM permission policies'
    ],
    recommendedControls: [
      'Time-bound ephemeral credential brokers',
      'Automated tripwires alerting on root account logins'
    ],
    nistReference: 'NIST SP 800-63B Digital Identity Guidelines: Authentication & Lifecycle'
  }
];

export const RiskHeatmap: React.FC<RiskHeatmapProps> = ({
  scenarioTitle,
  revenueAtRisk,
  threatSeverity,
  riskTreatment,
  selectedControls,
  riskAppetite
}) => {
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotItem | null>(HOTSPOTS_CATALOG[0]);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  // Compute calculated risk for each hotspot based on sandbox parameters
  const calculateHotspotRisk = (hotspot: HotspotItem) => {
    let risk = hotspot.baselineRisk * (threatSeverity / 70);

    // Apply Appetite modifier
    if (riskAppetite === 'aggressive') risk *= 1.25;
    if (riskAppetite === 'conservative') risk *= 0.85;

    // Apply Treatment modifier
    if (riskTreatment === 'avoid') {
      risk *= 0.1; // Virtually eliminated
    } else if (riskTreatment === 'accept') {
      risk *= 1.3; // Escalates residual exposure
    } else if (riskTreatment === 'transfer') {
      risk *= 0.7; // Transfers financial impact
    }

    // Apply Controls mitigation
    let controlMitigation = 0;
    hotspot.affectedByControls.forEach((ctrlId) => {
      if (selectedControls.includes(ctrlId)) {
        controlMitigation += 25;
      }
    });

    // Also factor total number of active controls
    controlMitigation += selectedControls.length * 5;

    risk = Math.max(10, Math.min(100, Math.round(risk - controlMitigation)));
    return risk;
  };

  const getRiskLevelBadge = (score: number) => {
    if (score >= 75) {
      return { label: 'CRITICAL HOTSPOT', color: 'bg-red-600 text-white border-black', heatBg: 'bg-red-500/20 border-red-600', text: 'text-red-600' };
    }
    if (score >= 50) {
      return { label: 'HIGH EXPOSURE', color: 'bg-amber-500 text-black border-black', heatBg: 'bg-amber-500/20 border-amber-600', text: 'text-amber-600' };
    }
    if (score >= 30) {
      return { label: 'MODERATE RISK', color: 'bg-yellow-400 text-black border-black', heatBg: 'bg-yellow-400/20 border-yellow-500', text: 'text-yellow-600' };
    }
    return { label: 'MITIGATED / CONTROLLED', color: 'bg-emerald-500 text-white border-black', heatBg: 'bg-emerald-500/20 border-emerald-600', text: 'text-emerald-600' };
  };

  const filteredHotspots = HOTSPOTS_CATALOG.filter((h) => {
    if (filterCategory === 'all') return true;
    return h.category === filterCategory;
  });

  return (
    <div className="bg-zinc-950 border-4 border-black p-5 shadow-[8px_8px_0px_#000] text-white my-6">
      {/* Top Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-zinc-800 mb-5">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-red-600 text-yellow-300 border-2 border-black shadow-[2px_2px_0px_#000]">
            <Flame className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-base uppercase text-yellow-300 tracking-tight">
                DYNAMIC ENTERPRISE RISK HEATMAP
              </h3>
              <span className="bg-cyan-400 text-black text-[10px] font-black px-2 py-0.5 border border-black uppercase">
                EDUCATIONAL GRC HOTSPOTS
              </span>
            </div>
            <p className="text-xs font-semibold text-zinc-400">
              Visualizes where technical & operational risk accumulates based on current Sandbox parameters.
            </p>
          </div>
        </div>

        {/* Categories Filter Tabs */}
        <div className="flex flex-wrap gap-1 text-[10px] font-black uppercase">
          {[
            { id: 'all', label: 'ALL HOTSPOTS' },
            { id: 'Infrastructure & Storage', label: 'INFRA & CLOUD' },
            { id: 'AI & Emerging Tech', label: 'AI & LLM' },
            { id: 'Identity & Third-Party', label: 'IAM & VENDORS' },
            { id: 'DevOps & Pipeline', label: 'DEVOPS / CI-CD' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                soundFX.playSound('CLICK');
                setFilterCategory(tab.id);
              }}
              className={`px-2.5 py-1 border border-black shadow-[1px_1px_0px_#000] transition-colors ${
                filterCategory === tab.id
                  ? 'bg-yellow-300 text-black font-extrabold'
                  : 'bg-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Heatmap Grid & Inspection Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Visual Hotspot Heat Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredHotspots.map((hotspot) => {
            const riskScore = calculateHotspotRisk(hotspot);
            const badge = getRiskLevelBadge(riskScore);
            const isSelected = selectedHotspot?.id === hotspot.id;

            return (
              <div
                key={hotspot.id}
                onClick={() => {
                  soundFX.playSound('CLICK');
                  setSelectedHotspot(hotspot);
                }}
                className={`p-3.5 border-3 border-black cursor-pointer transition-all relative shadow-[4px_4px_0px_#000] ${
                  badge.heatBg
                } ${
                  isSelected
                    ? 'ring-2 ring-yellow-300 bg-zinc-900 border-yellow-300'
                    : 'bg-zinc-900/90 hover:bg-zinc-800'
                }`}
              >
                {/* Hotspot Header */}
                <div className="flex items-center justify-between gap-1 mb-2">
                  <div className="flex items-center gap-1.5 font-black text-xs text-white">
                    {hotspot.icon}
                    <span className="truncate">{hotspot.name}</span>
                  </div>
                  <span className={`text-[9px] font-black px-1.5 py-0.5 rounded border ${badge.color}`}>
                    {riskScore}% RISK
                  </span>
                </div>

                {/* Meter Bar */}
                <div className="w-full bg-zinc-950 h-2.5 border border-zinc-700 rounded-full overflow-hidden p-0.5 mb-2">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      riskScore >= 75
                        ? 'bg-red-500'
                        : riskScore >= 50
                        ? 'bg-amber-400'
                        : riskScore >= 30
                        ? 'bg-yellow-300'
                        : 'bg-emerald-400'
                    }`}
                    style={{ width: `${riskScore}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-[10px] text-zinc-400 font-bold">
                  <span>{hotspot.category}</span>
                  <span className="text-yellow-300 flex items-center gap-0.5">
                    <span>VIEW DETAILS</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Educational Hotspot Inspector */}
        <div className="lg:col-span-5 bg-zinc-900 border-3 border-black p-4 shadow-[4px_4px_0px_#000] flex flex-col justify-between">
          {selectedHotspot ? (
            <div className="space-y-3.5">
              {/* Header */}
              <div className="pb-2 border-b border-zinc-800">
                <div className="flex items-center justify-between text-[10px] font-black uppercase text-zinc-400 mb-1">
                  <span>GRC HOTSPOT DRILLDOWN</span>
                  <span className="text-cyan-400">{selectedHotspot.category}</span>
                </div>
                <h4 className="font-black text-sm text-yellow-300 flex items-center gap-2">
                  {selectedHotspot.icon}
                  <span>{selectedHotspot.name}</span>
                </h4>
              </div>

              {/* Dynamic Heat Status */}
              {(() => {
                const currentScore = calculateHotspotRisk(selectedHotspot);
                const badge = getRiskLevelBadge(currentScore);
                return (
                  <div className="bg-zinc-950 p-2.5 border border-zinc-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase text-zinc-400 block">CURRENT RESIDUAL RISK EXPOSURE:</span>
                      <span className={`text-base font-black ${badge.text}`}>
                        {currentScore}% — {badge.label}
                      </span>
                    </div>
                    <Flame className={`w-6 h-6 ${badge.text}`} />
                  </div>
                );
              })()}

              {/* Overview Description */}
              <p className="text-xs font-semibold text-zinc-300 leading-relaxed bg-zinc-950/60 p-2.5 border border-zinc-800">
                {selectedHotspot.description}
              </p>

              {/* Educational Breakdown: Why Risk Accumulates Here */}
              <div>
                <h5 className="font-black text-xs uppercase text-red-400 mb-1.5 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>WHY RISK ACCUMULATES HERE:</span>
                </h5>
                <ul className="space-y-1 text-[11px] font-semibold text-zinc-300 pl-2">
                  {selectedHotspot.accumulationFactors.map((factor, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Controls to Mitigate */}
              <div>
                <h5 className="font-black text-xs uppercase text-emerald-400 mb-1.5 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>RECOMMENDED COMPENSATING CONTROLS:</span>
                </h5>
                <div className="space-y-1">
                  {selectedHotspot.recommendedControls.map((ctrl, i) => (
                    <div key={i} className="bg-emerald-950/50 border border-emerald-600/40 p-1.5 text-[10px] font-bold text-emerald-200 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{ctrl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* NIST / ISO Framework Standard Reference */}
              <div className="bg-zinc-950 p-2 border border-zinc-800 text-[10px] font-extrabold text-cyan-300 flex items-center gap-2">
                <Info className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Standard: {selectedHotspot.nistReference}</span>
              </div>
            </div>
          ) : (
            <div className="text-center text-zinc-500 py-12 italic text-xs">
              Select any hotspot on the left grid to view GRC risk accumulation breakdown.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
