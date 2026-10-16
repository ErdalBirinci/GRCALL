import React, { useState } from 'react';
import { GameMetrics, DecisionHistoryItem, Achievement, ModuleId } from '../types';
import { soundFX } from '../utils/soundEffects';
import { Award, ShieldCheck, CheckCircle, Lock, Star, Sparkles, Filter, Search, Share2, ArrowRight, Zap, Target, BookOpen } from 'lucide-react';

interface AchievementsProps {
  metrics: GameMetrics;
  history: DecisionHistoryItem[];
  onNavigate?: (mod: ModuleId) => void;
}

export const Achievements: React.FC<AchievementsProps> = ({ metrics, history, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);
  const [selectedBadgeModal, setSelectedBadgeModal] = useState<Achievement | null>(null);

  // Helper calculations from history
  const diplomaticChoicesCount = history.filter((h) => h.approachType === 'diplomatic').length;
  const innovativeChoicesCount = history.filter((h) => h.approachType === 'innovative').length;
  const strictChoicesCount = history.filter((h) => h.approachType === 'strict').length;
  const avgScore = Math.round(
    (metrics.businessScore + metrics.securityScore + metrics.auditScore + metrics.trustScore) / 4
  );

  // Dynamic Badge Definitions & Threshold Evaluators
  const allAchievements: Achievement[] = [
    {
      id: 'ach-risk-negotiator',
      title: 'Risk Negotiator',
      subtitle: 'Pragmatic Revenue & Risk Harmonizer',
      description: 'Maintained both Business Enablement (≥65%) and Security Posture (≥65%) simultaneously without capitulating.',
      iconName: '🤝',
      category: 'Risk Management',
      rarity: 'Rare',
      thresholdRequirement: {
        businessScore: 65,
        securityScore: 65,
      },
      unlocked: metrics.businessScore >= 65 && metrics.securityScore >= 65,
    },
    {
      id: 'ach-policy-architect',
      title: 'Policy Architect',
      subtitle: 'Formal Exception Framework Builder',
      description: 'Engineered robust exception policy mechanisms backed by NIST SP 800-39 & ISO 27001 compensating control standards (Security ≥75% & Audit ≥70%).',
      iconName: '📐',
      category: 'Policy & Compliance',
      rarity: 'Epic',
      thresholdRequirement: {
        securityScore: 75,
        auditScore: 70,
      },
      unlocked: metrics.securityScore >= 75 && metrics.auditScore >= 70,
    },
    {
      id: 'ach-auditors-darling',
      title: "Auditor's Darling",
      subtitle: 'Zero-Finding Audit Trail Rigor',
      description: 'Achieved top-tier audit trail completeness (Audit Score ≥80%) with full timestamped decision logging.',
      iconName: '📋',
      category: 'Audit & Control',
      rarity: 'Rare',
      thresholdRequirement: {
        auditScore: 80,
      },
      unlocked: metrics.auditScore >= 80,
    },
    {
      id: 'ach-dealmaker',
      title: 'The $12M Dealmaker',
      subtitle: 'Commercial Enterprise Enabler',
      description: 'Unlocked high-value enterprise revenue (Business Enablement ≥75%) while navigating strict tenant isolation demands.',
      iconName: '💼',
      category: 'Risk Management',
      rarity: 'Common',
      thresholdRequirement: {
        businessScore: 75,
      },
      unlocked: metrics.businessScore >= 75,
    },
    {
      id: 'ach-csuite-whisperer',
      title: 'C-Suite Trusted Advisor',
      subtitle: 'Executive Board Mandate Champion',
      description: 'Earned unanimous board member trust (Executive Trust ≥80%) during high-pressure emergency exception sign-offs.',
      iconName: '👑',
      category: 'Executive Leadership',
      rarity: 'Epic',
      thresholdRequirement: {
        trustScore: 80,
      },
      unlocked: metrics.trustScore >= 80,
    },
    {
      id: 'ach-control-ninja',
      title: 'Compensating Control Ninja',
      subtitle: 'Layered Defense Specialist',
      description: 'Designed multi-layered preventative and detective controls that lowered inherent critical risk to acceptable levels (Security ≥80%).',
      iconName: '🛡️',
      category: 'Audit & Control',
      rarity: 'Rare',
      thresholdRequirement: {
        securityScore: 80,
      },
      unlocked: metrics.securityScore >= 80,
    },
    {
      id: 'ach-grc-titan',
      title: 'Master GRC Value Architect',
      subtitle: 'Rank-S Supreme Governance Master',
      description: 'Achieved stellar overall performance across all four GRC pillars (Average Metric Score ≥75%).',
      iconName: '🏆',
      category: 'Executive Leadership',
      rarity: 'Legendary',
      thresholdRequirement: {
        minAvgScore: 75,
      },
      unlocked: avgScore >= 75,
    },
    {
      id: 'ach-diplomatic-trailblazer',
      title: 'Diplomatic Trailblazer',
      subtitle: 'Consensus-Building Diplomat',
      description: 'Leveraged diplomatic stakeholder negotiation strategies in 3 or more scenario decisions.',
      iconName: '🕊️',
      category: 'Specialist',
      rarity: 'Common',
      thresholdRequirement: {
        customCondition: 'Make 3+ Diplomatic Choices',
      },
      unlocked: diplomaticChoicesCount >= 3,
    },
    {
      id: 'ach-innovative-pioneer',
      title: 'Agile Controls Pioneer',
      subtitle: 'Modern Security Innovator',
      description: 'Deployed innovative controls (e.g. automated CI/CD gating, key management) in 2 or more scenario stages.',
      iconName: '⚡',
      category: 'Specialist',
      rarity: 'Rare',
      thresholdRequirement: {
        customCondition: 'Make 2+ Innovative Choices',
      },
      unlocked: innovativeChoicesCount >= 2,
    },
    {
      id: 'ach-zero-finding-defender',
      title: 'Zero-Finding Defender',
      subtitle: 'Unshakeable ISO Surveillance Guardian',
      description: 'Maintained extreme Audit Trail Rigor (≥90%) and Executive Trust (≥70%) through complex surveillance audits.',
      iconName: '⚔️',
      category: 'Policy & Compliance',
      rarity: 'Legendary',
      thresholdRequirement: {
        auditScore: 90,
        trustScore: 70,
      },
      unlocked: metrics.auditScore >= 90 && metrics.trustScore >= 70,
    }
  ];

  // Filtering
  const categories = ['All', 'Risk Management', 'Policy & Compliance', 'Audit & Control', 'Executive Leadership', 'Specialist'];

  const filteredAchievements = allAchievements.filter((ach) => {
    const matchesCategory = selectedCategory === 'All' || ach.category === selectedCategory;
    const matchesSearch =
      ach.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ach.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (ach.subtitle && ach.subtitle.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const unlockedCount = allAchievements.filter((a) => a.unlocked).length;
  const unlockPercentage = Math.round((unlockedCount / allAchievements.length) * 100);

  // Requirement Progress calculation helper
  const getRequirementProgress = (ach: Achievement) => {
    const req = ach.thresholdRequirement;
    const items: { label: string; current: number; target: number; met: boolean }[] = [];

    if (req.businessScore !== undefined) {
      items.push({
        label: 'Business Enablement',
        current: metrics.businessScore,
        target: req.businessScore,
        met: metrics.businessScore >= req.businessScore,
      });
    }
    if (req.securityScore !== undefined) {
      items.push({
        label: 'Security Posture',
        current: metrics.securityScore,
        target: req.securityScore,
        met: metrics.securityScore >= req.securityScore,
      });
    }
    if (req.auditScore !== undefined) {
      items.push({
        label: 'Audit Rigor',
        current: metrics.auditScore,
        target: req.auditScore,
        met: metrics.auditScore >= req.auditScore,
      });
    }
    if (req.trustScore !== undefined) {
      items.push({
        label: 'Board Trust',
        current: metrics.trustScore,
        target: req.trustScore,
        met: metrics.trustScore >= req.trustScore,
      });
    }
    if (req.minAvgScore !== undefined) {
      items.push({
        label: 'Overall Average',
        current: avgScore,
        target: req.minAvgScore,
        met: avgScore >= req.minAvgScore,
      });
    }
    if (req.customCondition) {
      const isMet = ach.unlocked;
      items.push({
        label: req.customCondition,
        current: isMet ? 1 : 0,
        target: 1,
        met: isMet,
      });
    }
    return items;
  };

  const getRarityBadgeStyle = (rarity: Achievement['rarity']) => {
    switch (rarity) {
      case 'Legendary':
        return 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-black border-black font-black animate-pulse';
      case 'Epic':
        return 'bg-purple-600 text-white border-black font-black';
      case 'Rare':
        return 'bg-cyan-400 text-black border-black font-black';
      default:
        return 'bg-zinc-200 text-zinc-800 border-black font-bold';
    }
  };

  const handleShareMastery = () => {
    soundFX.playSound('CLICK');
    const unlockedTitles = allAchievements.filter((a) => a.unlocked).map((a) => a.title).join(', ');
    const text = `🏆 GRC Mastery Badge Progress: ${unlockedCount}/${allAchievements.length} Unlocked (${unlockPercentage}%)\n` +
      `Scores -> Business: ${metrics.businessScore}% | Security: ${metrics.securityScore}% | Audit: ${metrics.auditScore}% | Trust: ${metrics.trustScore}%\n` +
      `Badges: ${unlockedTitles || 'In Progress'}\n` +
      `Simulated on NIST SP 800-39 & ISO 27001 GRC Simulator.`;

    navigator.clipboard.writeText(text);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 select-none pb-20">
      {/* Banner Card */}
      <div className="bg-yellow-300 border-4 border-black p-6 shadow-[8px_8px_0px_#000] mb-8 text-left relative overflow-hidden bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:12px_12px]">
        <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-black text-yellow-300 font-black text-xs px-3 py-1 uppercase tracking-widest border border-yellow-300 mb-2">
              <Award className="w-4 h-4 text-yellow-400" />
              <span>GRC MASTERY BADGES & RECOGNITION</span>
            </div>
            <h2 className="font-black text-3xl md:text-4xl text-black uppercase tracking-tight">
              HALL OF GOVERNANCE ACHIEVEMENTS
            </h2>
            <p className="font-bold text-xs md:text-sm text-zinc-800 max-w-2xl mt-1">
              Unlock specialized GRC badges by balancing business revenue demands, security controls, audit logs, and executive trust.
            </p>
          </div>

          <button
            onClick={handleShareMastery}
            className="bg-black hover:bg-zinc-800 text-yellow-300 font-black text-xs uppercase px-4 py-3 border-2 border-yellow-300 shadow-[3px_3px_0px_#000] active:translate-y-0.5 transition-transform flex items-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            <span>{copiedNotification ? 'COPIED TO CLIPBOARD!' : 'SHARE MASTERY CARD'}</span>
          </button>
        </div>

        {/* Global Progress Gauge */}
        <div className="mt-6 pt-4 border-t-2 border-black/30 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div>
            <div className="flex justify-between text-xs font-black uppercase text-black mb-1">
              <span>Overall Badges Progress</span>
              <span>{unlockedCount} / {allAchievements.length} ({unlockPercentage}%)</span>
            </div>
            <div className="w-full bg-black/10 h-4 border-2 border-black rounded-full overflow-hidden p-0.5">
              <div
                className="h-full bg-emerald-400 rounded-full transition-all duration-700 border border-black"
                style={{ width: `${unlockPercentage}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/80 border-2 border-black p-2.5 shadow-[2px_2px_0px_#000]">
            <Sparkles className="w-6 h-6 text-purple-600 flex-shrink-0 animate-bounce" />
            <div className="text-xs">
              <span className="font-black block uppercase text-zinc-800">Legendary Badges</span>
              <span className="font-bold text-zinc-600">
                {allAchievements.filter((a) => a.rarity === 'Legendary' && a.unlocked).length} of{' '}
                {allAchievements.filter((a) => a.rarity === 'Legendary').length} Unlocked
              </span>
            </div>
          </div>

          {onNavigate && (
            <div className="flex justify-end">
              <button
                onClick={() => {
                  soundFX.playSound('CLICK');
                  onNavigate('reportCard');
                }}
                className="bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase px-4 py-2.5 border-2 border-black shadow-[2px_2px_0px_#000] active:translate-y-0.5 transition-transform flex items-center gap-2"
              >
                <span>VIEW FINAL REPORT CARD</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border-3 border-black p-4 shadow-[4px_4px_0px_#000] mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
          <Filter className="w-4 h-4 text-black mr-1 flex-shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                soundFX.playSound('PAGE_FLIP');
                setSelectedCategory(cat);
              }}
              className={`px-3 py-1.5 rounded text-xs font-black uppercase whitespace-nowrap border-2 transition-all ${
                selectedCategory === cat
                  ? 'bg-red-600 text-white border-black shadow-[2px_2px_0px_#000] -translate-y-0.5'
                  : 'bg-zinc-100 text-zinc-700 border-zinc-300 hover:border-black hover:bg-yellow-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Box */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search badges..."
            className="w-full pl-9 pr-3 py-1.5 border-2 border-black rounded text-xs font-bold text-black focus:bg-yellow-50 focus:outline-none"
          />
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAchievements.map((ach) => {
          const reqs = getRequirementProgress(ach);

          return (
            <div
              key={ach.id}
              onClick={() => {
                soundFX.playSound('CLICK');
                setSelectedBadgeModal(ach);
              }}
              className={`border-4 border-black p-5 relative cursor-pointer transition-all hover:-translate-y-1 ${
                ach.unlocked
                  ? 'bg-gradient-to-b from-yellow-50 to-white shadow-[6px_6px_0px_#000]'
                  : 'bg-zinc-100/90 text-zinc-400 shadow-[3px_3px_0px_#000] opacity-80 hover:opacity-100'
              }`}
            >
              {/* Badge Header Row */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-lg border-2 border-black flex items-center justify-center text-2xl shadow-[2px_2px_0px_#000] ${
                      ach.unlocked ? 'bg-yellow-300' : 'bg-zinc-200 grayscale'
                    }`}
                  >
                    {ach.iconName}
                  </div>
                  <div>
                    <span
                      className={`text-[9px] uppercase tracking-wider px-1.5 py-0.5 border inline-block mb-1 ${getRarityBadgeStyle(
                        ach.rarity
                      )}`}
                    >
                      {ach.rarity}
                    </span>
                    <h3 className="font-black text-sm uppercase text-black line-clamp-1">{ach.title}</h3>
                  </div>
                </div>

                {ach.unlocked ? (
                  <div className="bg-emerald-400 text-black p-1 rounded border-2 border-black shadow-[2px_2px_0px_#000]" title="Unlocked">
                    <CheckCircle className="w-5 h-5 text-black" />
                  </div>
                ) : (
                  <div className="bg-zinc-300 text-zinc-700 p-1 rounded border-2 border-black shadow-[1px_1px_0px_#000]" title="Locked">
                    <Lock className="w-5 h-5 text-zinc-600" />
                  </div>
                )}
              </div>

              {/* Subtitle */}
              {ach.subtitle && (
                <p className="font-extrabold text-[11px] text-zinc-700 uppercase tracking-tight mb-2">
                  {ach.subtitle}
                </p>
              )}

              {/* Description */}
              <p className="text-xs font-semibold text-zinc-700 mb-4 line-clamp-3">
                {ach.description}
              </p>

              {/* Threshold Requirement Progress Bar list */}
              <div className="pt-3 border-t-2 border-black/20 space-y-2">
                <span className="text-[10px] font-black uppercase text-zinc-500 block">
                  Threshold Requirements:
                </span>
                {reqs.map((r, idx) => (
                  <div key={idx} className="text-[11px]">
                    <div className="flex justify-between items-center font-bold text-zinc-800 mb-0.5">
                      <span>{r.label}</span>
                      <span className={r.met ? 'text-emerald-700 font-black' : 'text-zinc-600'}>
                        {r.target === 1 ? (r.met ? 'COMPLETED' : 'PENDING') : `${r.current}% / ${r.target}%`}
                      </span>
                    </div>
                    {r.target > 1 && (
                      <div className="w-full bg-zinc-200 h-2 border border-black rounded-full overflow-hidden">
                        <div
                          className={`h-full ${r.met ? 'bg-emerald-400' : 'bg-amber-400'}`}
                          style={{ width: `${Math.min(100, Math.max(5, (r.current / r.target) * 100))}%` }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Unlocked Stamp Overlay */}
              {ach.unlocked && (
                <div className="mt-3 text-right">
                  <span className="bg-emerald-100 text-emerald-800 font-black text-[10px] uppercase px-2 py-0.5 border border-emerald-600 rounded">
                    ✓ BADGE UNLOCKED
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredAchievements.length === 0 && (
        <div className="bg-white border-3 border-black p-8 text-center shadow-[4px_4px_0px_#000]">
          <p className="font-black text-sm uppercase text-zinc-600">No achievements found matching your criteria.</p>
        </div>
      )}

      {/* Badge Modal Detail */}
      {selectedBadgeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-yellow-300 border-4 border-black p-6 max-w-md w-full shadow-[10px_10px_0px_#000] relative">
            <button
              onClick={() => setSelectedBadgeModal(null)}
              className="absolute top-3 right-3 bg-red-600 text-white font-black px-2 py-0.5 border-2 border-black text-xs hover:bg-red-700"
            >
              ✕ CLOSE
            </button>

            <div className="text-center mb-4">
              <div className="w-16 h-16 mx-auto bg-white border-3 border-black rounded-xl flex items-center justify-center text-3xl shadow-[3px_3px_0px_#000] mb-2">
                {selectedBadgeModal.iconName}
              </div>
              <span className={`text-[10px] uppercase px-2 py-0.5 border inline-block mb-1 ${getRarityBadgeStyle(selectedBadgeModal.rarity)}`}>
                {selectedBadgeModal.rarity} • {selectedBadgeModal.category}
              </span>
              <h3 className="font-black text-xl uppercase text-black">{selectedBadgeModal.title}</h3>
              {selectedBadgeModal.subtitle && (
                <p className="font-extrabold text-xs text-zinc-800 uppercase mt-0.5">
                  {selectedBadgeModal.subtitle}
                </p>
              )}
            </div>

            <div className="bg-white border-2 border-black p-4 mb-4 text-xs font-semibold text-zinc-800">
              <p className="mb-2">{selectedBadgeModal.description}</p>
              <div className="pt-2 border-t border-zinc-300 font-bold text-zinc-600 text-[11px]">
                <span>Status: </span>
                <span className={selectedBadgeModal.unlocked ? 'text-emerald-600 font-black' : 'text-red-600 font-black'}>
                  {selectedBadgeModal.unlocked ? 'UNLOCKED & DATED' : 'LOCKED - CRITERIA NOT MET YET'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSelectedBadgeModal(null)}
              className="w-full bg-black text-white font-black text-xs uppercase py-2.5 border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-zinc-800"
            >
              GOT IT
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
