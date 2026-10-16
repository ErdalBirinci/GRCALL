import React, { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line
} from 'recharts';
import { DecisionHistoryItem, GameMetrics } from '../types';
import { PieChart as PieIcon, BarChart3, LineChart as LineIcon, ShieldAlert, Award, Compass, Sparkles, HelpCircle } from 'lucide-react';

interface ApproachAnalyticsProps {
  history: DecisionHistoryItem[];
  metrics: GameMetrics;
}

const APPROACH_LABELS: Record<string, { name: string; tag: string; color: string; hoverBg: string; description: string }> = {
  diplomatic: {
    name: 'Diplomatic Negotiator',
    tag: 'Consensus Builder',
    color: '#3b82f6', // Blue
    hoverBg: 'bg-blue-50 border-blue-400',
    description: 'Focuses on stakeholder alignment, compensating control tradeoffs, and executive compromise.'
  },
  strict: {
    name: 'Authoritarian Guardrail',
    tag: 'Strict Compliance Hardliner',
    color: '#ef4444', // Red
    hoverBg: 'bg-red-50 border-red-400',
    description: 'Enforces absolute policy rules, zero-exception gates, and strict risk reduction at all costs.'
  },
  capitulating: {
    name: 'Rubber Stamp Capitulator',
    tag: 'Path of Least Resistance',
    color: '#f59e0b', // Amber
    hoverBg: 'bg-amber-50 border-amber-400',
    description: 'Grants unvetted business waivers or concessions to preserve deals while creating residual risk.'
  },
  innovative: {
    name: 'Agile Control Innovator',
    tag: 'Modern GRC Architect',
    color: '#10b981', // Emerald
    hoverBg: 'bg-emerald-50 border-emerald-400',
    description: 'Leverages automated telemetry, cloud key vaults (BYOK), and continuous CI/CD audit verification.'
  }
};

export const ApproachAnalytics: React.FC<ApproachAnalyticsProps> = ({ history, metrics }) => {
  const [activeTab, setActiveTab] = useState<'distribution' | 'pillarImpact' | 'trajectory'>('distribution');

  // If user hasn't made decisions yet in the scenario, provide sample/template notice or fallback visualization
  const hasHistory = history.length > 0;

  // 1. Calculate Distribution Data for Pie Chart
  const approachCounts: Record<string, number> = {
    diplomatic: 0,
    strict: 0,
    capitulating: 0,
    innovative: 0
  };

  // Cumulative impacts per approach
  const approachImpacts: Record<string, { business: number; security: number; audit: number; trust: number; count: number }> = {
    diplomatic: { business: 0, security: 0, audit: 0, trust: 0, count: 0 },
    strict: { business: 0, security: 0, audit: 0, trust: 0, count: 0 },
    capitulating: { business: 0, security: 0, audit: 0, trust: 0, count: 0 },
    innovative: { business: 0, security: 0, audit: 0, trust: 0, count: 0 }
  };

  history.forEach((item) => {
    const type = item.approachType || 'diplomatic';
    if (approachCounts[type] !== undefined) {
      approachCounts[type] += 1;
    } else {
      approachCounts[type] = 1;
    }

    if (!approachImpacts[type]) {
      approachImpacts[type] = { business: 0, security: 0, audit: 0, trust: 0, count: 0 };
    }
    approachImpacts[type].business += item.impact.businessScore;
    approachImpacts[type].security += item.impact.securityScore;
    approachImpacts[type].audit += item.impact.auditScore;
    approachImpacts[type].trust += item.impact.trustScore;
    approachImpacts[type].count += 1;
  });

  const pieData = Object.keys(APPROACH_LABELS).map((key) => {
    const count = approachCounts[key] || 0;
    return {
      id: key,
      name: APPROACH_LABELS[key].name,
      value: count,
      percentage: hasHistory ? Math.round((count / history.length) * 100) : 0,
      color: APPROACH_LABELS[key].color
    };
  });

  // 2. Bar Chart Data: Aggregate Metric Impact by Approach
  const barImpactData = Object.keys(APPROACH_LABELS).map((key) => {
    const data = approachImpacts[key];
    return {
      approach: APPROACH_LABELS[key].name.split(' ')[0], // Short name
      fullName: APPROACH_LABELS[key].name,
      Business: data.business,
      Security: data.security,
      Audit: data.audit,
      Trust: data.trust
    };
  });

  // 3. Trajectory / Step-by-Step Evolution Line Chart Data
  let runningBusiness = 50;
  let runningSecurity = 50;
  let runningAudit = 50;
  let runningTrust = 50;

  const trajectoryData = [
    { step: 'Start', stepLabel: 'Initial Base', Business: 50, Security: 50, Audit: 50, Trust: 50 }
  ];

  history.forEach((item, index) => {
    runningBusiness = Math.max(0, Math.min(100, runningBusiness + item.impact.businessScore));
    runningSecurity = Math.max(0, Math.min(100, runningSecurity + item.impact.securityScore));
    runningAudit = Math.max(0, Math.min(100, runningAudit + item.impact.auditScore));
    runningTrust = Math.max(0, Math.min(100, runningTrust + item.impact.trustScore));

    trajectoryData.push({
      step: `Step ${index + 1}`,
      stepLabel: `${APPROACH_LABELS[item.approachType]?.name || 'Choice'}`,
      Business: runningBusiness,
      Security: runningSecurity,
      Audit: runningAudit,
      Trust: runningTrust
    });
  });

  // 4. Radar Chart Data for Final Persona Score Balance
  const radarData = [
    { subject: 'Business Enablement', score: metrics.businessScore, fullMark: 100 },
    { subject: 'Security Posture', score: metrics.securityScore, fullMark: 100 },
    { subject: 'Audit Rigor', score: metrics.auditScore, fullMark: 100 },
    { subject: 'Board Trust', score: metrics.trustScore, fullMark: 100 }
  ];

  // Dominant approach calculation
  const dominantApproachKey = Object.keys(approachCounts).reduce((a, b) =>
    approachCounts[a] > approachCounts[b] ? a : b
  );
  const dominantApproach = APPROACH_LABELS[dominantApproachKey] || APPROACH_LABELS.diplomatic;

  return (
    <div className="bg-white border-4 border-black p-5 md:p-6 shadow-[6px_6px_0px_#000] mb-8 select-none">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-black mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-black text-yellow-300 font-black text-[10px] px-2.5 py-0.5 uppercase tracking-wider mb-1">
            <Compass className="w-3.5 h-3.5" />
            <span>RECHARTS DECISION HISTORY ANALYTICS</span>
          </div>
          <h3 className="font-black text-xl md:text-2xl text-black uppercase tracking-tight">
            APPROACH TYPE & OUTCOME BREAKDOWN
          </h3>
          <p className="text-xs font-semibold text-zinc-600 mt-0.5">
            Analyze how your decision style (Negotiator, Authoritarian, Capitulator, Innovator) shaped performance.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1 bg-zinc-100 p-1 border-2 border-black self-start md:self-auto">
          <button
            onClick={() => setActiveTab('distribution')}
            className={`px-3 py-1.5 text-xs font-black uppercase flex items-center gap-1.5 transition-all ${
              activeTab === 'distribution'
                ? 'bg-yellow-300 text-black border-2 border-black shadow-[2px_2px_0px_#000]'
                : 'text-zinc-700 hover:text-black'
            }`}
          >
            <PieIcon className="w-3.5 h-3.5" />
            <span>Distribution</span>
          </button>
          <button
            onClick={() => setActiveTab('pillarImpact')}
            className={`px-3 py-1.5 text-xs font-black uppercase flex items-center gap-1.5 transition-all ${
              activeTab === 'pillarImpact'
                ? 'bg-yellow-300 text-black border-2 border-black shadow-[2px_2px_0px_#000]'
                : 'text-zinc-700 hover:text-black'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Pillar Impact</span>
          </button>
          <button
            onClick={() => setActiveTab('trajectory')}
            className={`px-3 py-1.5 text-xs font-black uppercase flex items-center gap-1.5 transition-all ${
              activeTab === 'trajectory'
                ? 'bg-yellow-300 text-black border-2 border-black shadow-[2px_2px_0px_#000]'
                : 'text-zinc-700 hover:text-black'
            }`}
          >
            <LineIcon className="w-3.5 h-3.5" />
            <span>Trajectory</span>
          </button>
        </div>
      </div>

      {!hasHistory ? (
        <div className="bg-yellow-50 border-2 border-dashed border-black p-6 text-center my-4">
          <HelpCircle className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
          <h4 className="font-black text-sm uppercase text-black">NO DECISION LOGS YET</h4>
          <p className="text-xs font-semibold text-zinc-700 max-w-md mx-auto mt-1">
            Complete scenario stages in Module 1-5 to populate your personalized decision breakdown charts. Below is a preview of the analytics engine.
          </p>
        </div>
      ) : (
        /* Dominant Persona Banner */
        <div className="bg-zinc-900 text-white p-4 border-3 border-black shadow-[4px_4px_0px_#000] mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded border-2 border-white flex items-center justify-center font-black text-xl shadow-[2px_2px_0px_#fff]"
              style={{ backgroundColor: dominantApproach.color }}
            >
              🎯
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-yellow-400 tracking-wider block">
                PRIMARY DECISION BEHAVIOR PROFILE
              </span>
              <h4 className="font-black text-lg text-white uppercase">{dominantApproach.name}</h4>
            </div>
          </div>
          <div className="text-right font-bold text-xs text-zinc-300 max-w-md">
            <span>{dominantApproach.description}</span>
          </div>
        </div>
      )}

      {/* Tab Content 1: Approach Distribution (Pie & Radar) */}
      {activeTab === 'distribution' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Pie Chart */}
          <div className="md:col-span-7 bg-zinc-50 border-2 border-black p-4 h-[320px] flex flex-col justify-center">
            <h4 className="font-black text-xs uppercase text-zinc-800 mb-2 text-center">
              DECISION APPROACH FREQUENCY SHARE
            </h4>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, percentage }) => `${name.split(' ')[0]}: ${percentage}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#000" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: any, name: any) => [`${value} Decisions`, 'Count']}
                  contentStyle={{ backgroundColor: '#fff', border: '2px solid #000', fontWeight: 'bold', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Radar Chart Balance */}
          <div className="md:col-span-5 bg-zinc-50 border-2 border-black p-4 h-[320px] flex flex-col justify-center">
            <h4 className="font-black text-xs uppercase text-zinc-800 mb-2 text-center">
              GRC 4-PILLAR EQUILIBRIUM RADAR
            </h4>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart cx="50%" cy="50%" outerRadius={70} data={radarData}>
                <PolarGrid stroke="#d4d4d8" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#000', fontSize: 10, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="Score" dataKey="score" stroke="#000" fill="#facc15" fillOpacity={0.7} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Tab Content 2: Pillar Impact Bar Chart */}
      {activeTab === 'pillarImpact' && (
        <div className="bg-zinc-50 border-2 border-black p-4 h-[340px]">
          <h4 className="font-black text-xs uppercase text-zinc-800 mb-2 text-center">
            CUMULATIVE METRIC IMPACT BY APPROACH TYPE
          </h4>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barImpactData} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
              <XAxis dataKey="approach" tick={{ fill: '#000', fontSize: 11, fontWeight: 'bold' }} />
              <YAxis tick={{ fill: '#000', fontSize: 10, fontWeight: 'bold' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '2px solid #000', fontWeight: 'bold', fontSize: '12px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', fontWeight: 'bold', paddingTop: '10px' }} />
              <Bar dataKey="Business" fill="#eab308" stroke="#000" strokeWidth={1.5} />
              <Bar dataKey="Security" fill="#0891b2" stroke="#000" strokeWidth={1.5} />
              <Bar dataKey="Audit" fill="#059669" stroke="#000" strokeWidth={1.5} />
              <Bar dataKey="Trust" fill="#9333ea" stroke="#000" strokeWidth={1.5} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Tab Content 3: Outcome Trajectory Line Chart */}
      {activeTab === 'trajectory' && (
        <div className="bg-zinc-50 border-2 border-black p-4 h-[340px]">
          <h4 className="font-black text-xs uppercase text-zinc-800 mb-2 text-center">
            STEP-BY-STEP SIMULATION SCORE EVOLUTION
          </h4>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={trajectoryData} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
              <XAxis dataKey="step" tick={{ fill: '#000', fontSize: 10, fontWeight: 'bold' }} />
              <YAxis domain={[0, 100]} tick={{ fill: '#000', fontSize: 10, fontWeight: 'bold' }} />
              <Tooltip
                formatter={(value: any, name: any) => [`${value}%`, name]}
                labelFormatter={(label, items) => {
                  if (items && items[0]) {
                    return `${label}: ${items[0].payload.stepLabel}`;
                  }
                  return label;
                }}
                contentStyle={{ backgroundColor: '#fff', border: '2px solid #000', fontWeight: 'bold', fontSize: '12px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', fontWeight: 'bold', paddingTop: '10px' }} />
              <Line type="monotone" dataKey="Business" stroke="#eab308" strokeWidth={3} dot={{ r: 4, stroke: '#000' }} />
              <Line type="monotone" dataKey="Security" stroke="#0891b2" strokeWidth={3} dot={{ r: 4, stroke: '#000' }} />
              <Line type="monotone" dataKey="Audit" stroke="#059669" strokeWidth={3} dot={{ r: 4, stroke: '#000' }} />
              <Line type="monotone" dataKey="Trust" stroke="#9333ea" strokeWidth={3} dot={{ r: 4, stroke: '#000' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Approach Type Legend Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-4 border-t-2 border-black">
        {Object.keys(APPROACH_LABELS).map((key) => {
          const config = APPROACH_LABELS[key];
          const count = approachCounts[key] || 0;

          return (
            <div
              key={key}
              className={`p-3 border-2 border-black rounded transition-all ${config.hoverBg}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="w-3 h-3 border border-black rounded-full" style={{ backgroundColor: config.color }} />
                <span className="font-black text-xs bg-black text-white px-1.5 py-0.5 rounded">
                  {count} {count === 1 ? 'Choice' : 'Choices'}
                </span>
              </div>
              <h5 className="font-black text-xs uppercase text-black">{config.name}</h5>
              <p className="text-[10px] font-bold text-zinc-600 mt-1 line-clamp-2">{config.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
