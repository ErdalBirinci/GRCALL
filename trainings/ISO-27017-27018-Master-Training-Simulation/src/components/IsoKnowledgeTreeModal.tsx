import React, { useState } from 'react';
import { ISO_27017_CONTROLS } from '../data/iso27017Controls';
import { ISO_27018_CONTROLS } from '../data/iso27018Controls';
import { IsoControl } from '../types';
import { soundFx } from '../utils/audioSynth';

interface TreeNodeData {
  id: string;
  code: string;
  title: string;
  standard: 'ISO27017' | 'ISO27018';
  domain: string;
  requiredChapterId: number;
  icon: string;
  controlData?: IsoControl;
}

const TREE_NODES: TreeNodeData[] = [
  // ISO 27017 Nodes
  {
    id: 'tree-cld-6-3-1',
    code: 'CLD.6.3.1',
    title: 'Shared Security Responsibility Matrix',
    standard: 'ISO27017',
    domain: 'Governance & Roles',
    requiredChapterId: 1,
    icon: '⚖️',
    controlData: ISO_27017_CONTROLS.find((c) => c.code === 'CLD.6.3.1'),
  },
  {
    id: 'tree-cld-12-1-5',
    code: 'CLD.12.1.5',
    title: 'Control Plane FIDO2 Hardware MFA',
    standard: 'ISO27017',
    domain: 'Governance & Roles',
    requiredChapterId: 1,
    icon: '🔑',
    controlData: ISO_27017_CONTROLS.find((c) => c.code === 'CLD.12.1.5'),
  },
  {
    id: 'tree-cld-8-1-5',
    code: 'CLD.8.1.5',
    title: 'Asset Removal & DEK Cryptographic Erasure',
    standard: 'ISO27017',
    domain: 'Asset & Virtualization Defense',
    requiredChapterId: 2,
    icon: '🔥',
    controlData: ISO_27017_CONTROLS.find((c) => c.code === 'CLD.8.1.5'),
  },
  {
    id: 'tree-cld-9-5-1',
    code: 'CLD.9.5.1',
    title: 'Hypervisor Memory Isolation & Hardening',
    standard: 'ISO27017',
    domain: 'Asset & Virtualization Defense',
    requiredChapterId: 2,
    icon: '🛡️',
    controlData: ISO_27017_CONTROLS.find((c) => c.code === 'CLD.9.5.1'),
  },
  {
    id: 'tree-cld-13-1-4',
    code: 'CLD.13.1.4',
    title: 'Private VPC Subnet Micro-segmentation',
    standard: 'ISO27017',
    domain: 'Network Operations',
    requiredChapterId: 5,
    icon: '🕸️',
    controlData: ISO_27017_CONTROLS.find((c) => c.code === 'CLD.13.1.4'),
  },
  {
    id: 'tree-cld-9-2-1',
    code: 'CLD.9.2.1',
    title: 'IAM Access Token & User Review',
    standard: 'ISO27017',
    domain: 'Network Operations',
    requiredChapterId: 5,
    icon: '📜',
    controlData: ISO_27017_CONTROLS.find((c) => c.code === 'CLD.9.2.1'),
  },

  // ISO 27018 Nodes
  {
    id: 'tree-a-1-1',
    code: 'A.1.1',
    title: 'Consent & Customer Instruction Alignment',
    standard: 'ISO27018',
    domain: 'PII Consent & Purpose',
    requiredChapterId: 3,
    icon: '✍️',
    controlData: ISO_27018_CONTROLS.find((c) => c.code === 'A.1.1'),
  },
  {
    id: 'tree-a-2-1',
    code: 'A.2.1',
    title: 'Ban on PII Advertising & Marketing Profiling',
    standard: 'ISO27018',
    domain: 'PII Consent & Purpose',
    requiredChapterId: 3,
    icon: '🚫',
    controlData: ISO_27018_CONTROLS.find((c) => c.code === 'A.2.1'),
  },
  {
    id: 'tree-a-3-1',
    code: 'A.3.1',
    title: 'Temporary File Wiping & Data Minimization',
    standard: 'ISO27018',
    domain: 'Data Protection & Transparency',
    requiredChapterId: 4,
    icon: '🧹',
    controlData: ISO_27018_CONTROLS.find((c) => c.code === 'A.3.1'),
  },
  {
    id: 'tree-a-4-2',
    code: 'A.4.2',
    title: 'Sub-Processor Transparency & Disclosure',
    standard: 'ISO27018',
    domain: 'Data Protection & Transparency',
    requiredChapterId: 4,
    icon: '🔍',
    controlData: ISO_27018_CONTROLS.find((c) => c.code === 'A.4.2'),
  },
  {
    id: 'tree-a-5-1',
    code: 'A.5.1',
    title: 'PII Breach Notification SLA',
    standard: 'ISO27018',
    domain: 'Incident Response & Rights',
    requiredChapterId: 5,
    icon: '🚨',
    controlData: ISO_27018_CONTROLS.find((c) => c.code === 'A.5.1'),
  },
  {
    id: 'tree-a-10-1',
    code: 'A.10.1',
    title: 'Data Portability & Purge Warranties',
    standard: 'ISO27018',
    domain: 'Incident Response & Rights',
    requiredChapterId: 5,
    icon: '📦',
    controlData: ISO_27018_CONTROLS.find((c) => c.code === 'A.10.1'),
  },
  {
    id: 'tree-a-11-1',
    code: 'A.11.1',
    title: 'Datacenter Geographic Sovereignty',
    standard: 'ISO27018',
    domain: 'Incident Response & Rights',
    requiredChapterId: 5,
    icon: '🗺️',
    controlData: ISO_27018_CONTROLS.find((c) => c.code === 'A.11.1'),
  },
];

interface IsoKnowledgeTreeModalProps {
  isOpen: boolean;
  onClose: () => void;
  completedChapterIds: number[];
  currentChapterId: number;
  onOpenHandbookControl?: (code: string) => void;
}

export const IsoKnowledgeTreeModal: React.FC<IsoKnowledgeTreeModalProps> = ({
  isOpen,
  onClose,
  completedChapterIds,
  currentChapterId,
  onOpenHandbookControl,
}) => {
  const [selectedStandard, setSelectedStandard] = useState<'ALL' | 'ISO27017' | 'ISO27018'>('ALL');
  const [selectedNode, setSelectedNode] = useState<TreeNodeData | null>(null);

  if (!isOpen) return null;

  // Determine unlocked state: node is unlocked if requiredChapterId <= max completed chapter or current chapter
  const maxReachedChapter = Math.max(currentChapterId, ...completedChapterIds, 1);

  const isNodeUnlocked = (node: TreeNodeData) => {
    return node.requiredChapterId <= maxReachedChapter || completedChapterIds.includes(node.requiredChapterId);
  };

  const unlockedCount = TREE_NODES.filter(isNodeUnlocked).length;
  const progressPercent = Math.round((unlockedCount / TREE_NODES.length) * 100);

  const filteredNodes = TREE_NODES.filter((n) => {
    if (selectedStandard === 'ALL') return true;
    return n.standard === selectedStandard;
  });

  // Group nodes by domain
  const domains = Array.from(new Set(filteredNodes.map((n) => n.domain)));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto pointer-events-auto">
      {/* Backdrop */}
      <div
        onClick={() => {
          soundFx.playPop();
          onClose();
        }}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Main Container */}
      <div className="relative bg-white border-4 border-black rounded-3xl p-5 sm:p-8 max-w-5xl w-full shadow-bold-xl z-10 overflow-hidden bg-halftone animate-scale-up max-h-[92vh] flex flex-col justify-between">
        
        {/* Header Burst */}
        <div className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 border-4 border-black rounded-2xl p-4 mb-4 text-center shadow-bold-md relative shrink-0">
          <button
            onClick={() => {
              soundFx.playPop();
              onClose();
            }}
            className="absolute top-2 right-2 bg-rose-500 hover:bg-rose-600 text-white border-2 border-black h-8 w-8 rounded-lg font-bangers text-base shadow-bold-sm flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>

          <div className="inline-block bg-black text-white px-3 py-0.5 rounded-full font-bebas text-xs font-bold uppercase tracking-wider mb-1">
            🌳 VISUAL COMPLIANCE JOURNEY
          </div>

          <h2 className="font-bangers text-3xl sm:text-4xl text-black tracking-wide leading-tight uppercase">
            ISO 27017 & 27018 KNOWLEDGE TREE
          </h2>

          <p className="font-body font-bold text-xs sm:text-sm text-slate-900 mt-1 max-w-2xl mx-auto">
            Explore standard clauses unlocked through your simulation chapters! Click any node to inspect detailed audit controls and responsibilities.
          </p>

          {/* Progress Bar Header */}
          <div className="mt-3 bg-white/90 border-2 border-black rounded-xl p-2.5 shadow-bold-sm max-w-lg mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌱</span>
              <div className="text-left">
                <span className="font-bebas text-xs font-bold text-slate-700 block uppercase">
                  TREE GROWTH PROGRESS
                </span>
                <span className="font-bangers text-lg text-emerald-950 leading-none">
                  {unlockedCount} / {TREE_NODES.length} Clauses Unlocked ({progressPercent}%)
                </span>
              </div>
            </div>

            <div className="w-full sm:w-36 bg-slate-200 border border-black h-4 rounded-full overflow-hidden relative shadow-inner">
              <div
                className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-amber-100 border-3 border-black rounded-2xl p-3 mb-4 shadow-bold-sm shrink-0">
          <span className="font-bebas text-sm font-bold text-slate-900 uppercase flex items-center gap-1.5">
            <span>🎯</span> FILTER STANDARDS:
          </span>

          <div className="flex items-center gap-2">
            {(['ALL', 'ISO27017', 'ISO27018'] as const).map((std) => (
              <button
                key={std}
                onClick={() => {
                  soundFx.playPop();
                  setSelectedStandard(std);
                }}
                className={`font-bebas text-xs sm:text-sm px-3 py-1 rounded-xl border-2 border-black shadow-bold-sm transition-transform active:scale-95 cursor-pointer font-bold ${
                  selectedStandard === std
                    ? std === 'ISO27017'
                      ? 'bg-cyan-300 text-black scale-105'
                      : std === 'ISO27018'
                      ? 'bg-yellow-300 text-black scale-105'
                      : 'bg-emerald-400 text-black scale-105'
                    : 'bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {std === 'ALL' ? '🌟 All Clauses' : std === 'ISO27017' ? '⚡ ISO 27017' : '🛡️ ISO 27018'}
              </button>
            ))}
          </div>
        </div>

        {/* TREE VISUAL CONTAINER */}
        <div className="overflow-y-auto space-y-6 pr-1 flex-1 min-h-[300px]">
          {/* Tree Root Visual Header */}
          <div className="flex items-center justify-center my-2">
            <div className="bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 text-white border-3 border-black px-6 py-2.5 rounded-2xl shadow-bold-md font-bangers text-xl flex items-center gap-2 animate-pulse">
              <span>🌳</span>
              <span>ISO CLOUD SECURITY & PRIVACY ROOT SYSTEM</span>
              <span>🌳</span>
            </div>
          </div>

          {/* Tree Domains Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {domains.map((domainName) => {
              const domainNodes = filteredNodes.filter((n) => n.domain === domainName);

              return (
                <div
                  key={domainName}
                  className="bg-white border-3 border-black rounded-2xl p-4 shadow-bold-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600 transition-colors"
                >
                  {/* Domain Header Badge */}
                  <div className="border-b-2 border-black pb-2 mb-3 flex items-center justify-between">
                    <span className="font-bebas text-sm font-bold text-slate-900 bg-amber-200 border border-black px-2 py-0.5 rounded shadow-bold-sm uppercase">
                      📁 {domainName}
                    </span>
                    <span className="font-bebas text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-400 px-2 py-0.5 rounded">
                      {domainNodes.filter(isNodeUnlocked).length}/{domainNodes.length} Unlocked
                    </span>
                  </div>

                  {/* Nodes List */}
                  <div className="space-y-3 flex-1">
                    {domainNodes.map((node) => {
                      const unlocked = isNodeUnlocked(node);

                      return (
                        <div
                          key={node.id}
                          onClick={() => {
                            soundFx.playPop();
                            setSelectedNode(node);
                          }}
                          className={`p-3 rounded-xl border-3 border-black shadow-bold-sm transition-all cursor-pointer transform hover:-translate-y-0.5 ${
                            unlocked
                              ? node.standard === 'ISO27017'
                                ? 'bg-cyan-100 hover:bg-cyan-200 text-slate-950 border-black'
                                : 'bg-yellow-100 hover:bg-yellow-200 text-slate-950 border-black'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-400 border-slate-400 opacity-75'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <div className="flex items-center gap-2">
                              <span className={`text-xl ${unlocked ? 'animate-bounce' : 'filter grayscale'}`}>
                                {node.icon}
                              </span>
                              <span className="font-bebas text-sm font-bold bg-white border border-black px-1.5 py-0.2 rounded text-black">
                                {node.code}
                              </span>
                            </div>

                            <span
                              className={`font-bebas text-[11px] px-2 py-0.5 rounded border font-bold ${
                                unlocked
                                  ? 'bg-emerald-400 text-black border-black'
                                  : 'bg-slate-300 text-slate-600 border-slate-500'
                              }`}
                            >
                              {unlocked ? '🔓 UNLOCKED' : `🔒 Chapter ${node.requiredChapterId}`}
                            </span>
                          </div>

                          <h4 className="font-bangers text-base text-black leading-tight">
                            {node.title}
                          </h4>

                          {unlocked ? (
                            <p className="font-body text-[11px] font-bold text-slate-800 mt-1 line-clamp-2">
                              {node.controlData?.summary}
                            </p>
                          ) : (
                            <p className="font-body text-[11px] font-bold text-slate-500 mt-1 italic">
                              Complete Chapter {node.requiredChapterId} to unlock full clause audit breakdown.
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Connecting Root Line Decorative SVG */}
                  <div className="mt-3 border-t border-dashed border-black/30 pt-1.5 text-center">
                    <span className="font-bebas text-[11px] text-slate-500">
                      🌿 CONNECTED TO MAIN ISO CORE
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Node Detail Popup Modal / Drawer */}
        {selectedNode && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white border-4 border-black rounded-3xl p-5 sm:p-6 max-w-lg w-full shadow-bold-xl relative animate-scale-up">
              <button
                onClick={() => setSelectedNode(null)}
                className="absolute top-3 right-3 bg-rose-500 hover:bg-rose-600 text-white border-2 border-black h-8 w-8 rounded-lg font-bangers text-base shadow-bold-sm flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-3xl">{selectedNode.icon}</span>
                <div>
                  <span className="font-bebas text-xs font-bold bg-yellow-300 text-black border border-black px-2 py-0.5 rounded mr-2">
                    {selectedNode.code}
                  </span>
                  <span className="font-bebas text-xs font-bold bg-cyan-200 text-black border border-black px-2 py-0.5 rounded">
                    {selectedNode.standard}
                  </span>
                </div>
              </div>

              <h3 className="font-bangers text-2xl text-black leading-tight mb-2">
                {selectedNode.title}
              </h3>

              {isNodeUnlocked(selectedNode) ? (
                <div className="space-y-3">
                  <div className="bg-emerald-50 border-2 border-black p-3 rounded-xl">
                    <strong className="font-bebas text-xs text-emerald-900 block mb-1">
                      📋 CLAUSE SUMMARY:
                    </strong>
                    <p className="font-body text-xs font-bold text-slate-900 leading-relaxed">
                      {selectedNode.controlData?.summary}
                    </p>
                  </div>

                  <div className="bg-amber-50 border-2 border-black p-3 rounded-xl space-y-1.5 text-xs font-body">
                    <div>
                      <strong className="text-cyan-900">☁️ CSP Responsibility:</strong>
                      <p className="font-bold text-slate-800">{selectedNode.controlData?.cspResponsibility}</p>
                    </div>
                    <div>
                      <strong className="text-purple-900">👤 Customer (CSC) Responsibility:</strong>
                      <p className="font-bold text-slate-800">{selectedNode.controlData?.cscResponsibility}</p>
                    </div>
                  </div>

                  {selectedNode.controlData?.keyTakeaway && (
                    <div className="bg-yellow-200 border-2 border-black p-2.5 rounded-xl font-body text-xs font-bold text-slate-900">
                      💡 <strong>Audit Takeaway:</strong> {selectedNode.controlData.keyTakeaway}
                    </div>
                  )}

                  {onOpenHandbookControl && (
                    <button
                      onClick={() => {
                        soundFx.playPop();
                        onOpenHandbookControl(selectedNode.code);
                        setSelectedNode(null);
                        onClose();
                      }}
                      className="w-full font-bangers text-lg bg-cyan-400 hover:bg-cyan-300 text-black border-2 border-black py-2 rounded-xl shadow-bold-sm transition-transform active:scale-95 cursor-pointer mt-2"
                    >
                      📖 Open Full Control Handbook Entry
                    </button>
                  )}
                </div>
              ) : (
                <div className="bg-rose-50 border-2 border-black p-4 rounded-xl text-center space-y-2">
                  <span className="text-4xl block my-1">🔒</span>
                  <h4 className="font-bangers text-xl text-rose-900 uppercase">
                    Clause Locked!
                  </h4>
                  <p className="font-body text-xs font-bold text-slate-800">
                    This clause is unlocked when you progress to <strong>Chapter {selectedNode.requiredChapterId}</strong> in the simulation!
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="border-t-3 border-black pt-3 flex items-center justify-between shrink-0 mt-3">
          <span className="font-body text-xs font-bold text-slate-700">
            💡 Pro Tip: Complete chapters and quizzes to grow your Knowledge Tree!
          </span>
          <button
            onClick={() => {
              soundFx.playPop();
              onClose();
            }}
            className="font-bangers text-xl bg-emerald-400 hover:bg-emerald-300 text-black border-3 border-black px-6 py-2 rounded-xl shadow-bold transition-transform active:scale-95 cursor-pointer"
          >
            Back to Simulation 🚀
          </button>
        </div>
      </div>
    </div>
  );
};
