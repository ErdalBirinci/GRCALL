import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Key, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { MODULE3_NODES, MODULE3_ISSUES } from '../data/tprmScenarios';
import { DialogueLine } from '../types';
import { ComicPanel } from './ComicPanel';
import { playComicSound } from '../utils/audio';

interface CloudResidencyInspectorProps {
  m3ChosenOptions: Record<string, string>;
  onSelectOption: (issueId: string, optionId: string, secDelta: number, velDelta: number) => void;
  onCompleteModule: () => void;
  audioEnabled: boolean;
}

export const CloudResidencyInspector: React.FC<CloudResidencyInspectorProps> = ({
  m3ChosenOptions,
  onSelectOption,
  onCompleteModule,
  audioEnabled,
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(MODULE3_NODES[0].id);
  const [activeIssueId, setActiveIssueId] = useState<string>(MODULE3_ISSUES[0].id);

  const selectedNode = MODULE3_NODES.find((n) => n.id === selectedNodeId) || MODULE3_NODES[0];
  const activeIssue = MODULE3_ISSUES.find((i) => i.id === activeIssueId) || MODULE3_ISSUES[0];

  const completedIssuesCount = Object.keys(m3ChosenOptions).length;
  const totalIssuesCount = MODULE3_ISSUES.length;

  const handleOptionChoice = (issueId: string, optionId: string, secDelta: number, velDelta: number) => {
    if (m3ChosenOptions[issueId]) return;
    playComicSound('pop', audioEnabled);
    onSelectOption(issueId, optionId, secDelta, velDelta);

    // Auto-advance to next issue
    const nextIssue = MODULE3_ISSUES.find((i) => i.id !== issueId && !m3ChosenOptions[i.id]);
    if (nextIssue) {
      setActiveIssueId(nextIssue.id);
    }
  };

  const currentChosenOptionId = m3ChosenOptions[activeIssue.id];
  const currentChosenOption = activeIssue.options.find((o) => o.id === currentChosenOptionId);

  const getIntroDialogue = (): DialogueLine => {
    if (completedIssuesCount >= totalIssuesCount) {
      return {
        characterId: 'elena',
        text: "Exceptional architecture governance! You secured Customer-Managed Keys (BYOK) and pinned data residency within EU borders under GDPR. Let's head to Module 4: NIST Risk Scoring!",
        expression: 'confident',
        soundFx: 'success',
        badgeText: 'CLOUD & CRYPTO SHIELD SEALED!',
      };
    }
    return {
      characterId: 'arthur',
      text: "Alex! Our cloud topology operates globally for high availability. We encrypt everything with AWS KMS and mirror backups automatically. Surely our default multi-tenant setup is fine for your team?",
      expression: 'neutral',
      soundFx: 'page',
      badgeText: 'MODULE 03: CLOUD & CRYPTO GOVERNANCE',
    };
  };

  return (
    <div className="space-y-6">
      
      {/* Intro Panel */}
      <ComicPanel dialogue={getIntroDialogue()} title="Module 3: Cloud Architecture, Key Governance & GDPR Data Residency">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border-2 border-black">
          <div className="flex items-center gap-2">
            <span className="font-black text-xs uppercase bg-black text-yellow-300 px-2 py-1 rounded">
              Architectural Decisions: {completedIssuesCount} / {totalIssuesCount}
            </span>
            <span className="text-xs font-bold text-zinc-600">
              Inspect cloud nodes below, then reconfigure key governance & residency rules!
            </span>
          </div>

          {completedIssuesCount >= totalIssuesCount && (
            <button
              onClick={() => {
                playComicSound('fanfare', audioEnabled);
                onCompleteModule();
              }}
              className="px-4 py-2 bg-emerald-500 text-white font-black text-xs uppercase rounded-lg border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-emerald-600 flex items-center gap-2 animate-bounce"
            >
              <span>Proceed to Module 4: NIST SP 800-161 Risk Scoring</span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </ComicPanel>

      {/* Interactive Cloud Infrastructure Topology Map */}
      <div className="bg-zinc-900 rounded-2xl border-4 border-black p-5 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
        <div className="flex items-center justify-between text-yellow-400 border-b border-zinc-700 pb-2">
          <h3 className="font-black text-xs uppercase tracking-wider flex items-center gap-2">
            ☁️ AuraCloud Infrastructure Data Flow Map
          </h3>
          <span className="text-[10px] font-mono bg-zinc-800 text-yellow-300 px-2 py-0.5 rounded border border-zinc-600">
            CLICK NODE TO INSPECT RISKS
          </span>
        </div>

        {/* Node Topology Diagram */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {MODULE3_NODES.map((node) => {
            const isSelected = node.id === selectedNodeId;
            const hasRisk = !!node.riskFlag;

            return (
              <div
                key={node.id}
                onClick={() => {
                  playComicSound('click', audioEnabled);
                  setSelectedNodeId(node.id);
                }}
                className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between h-32 relative ${
                  isSelected
                    ? 'bg-yellow-400 border-black text-black shadow-[3px_3px_0_0_rgba(255,255,255,1)] scale-105'
                    : 'bg-zinc-800 border-zinc-600 text-white hover:border-yellow-400'
                }`}
              >
                {hasRisk && (
                  <span className="absolute -top-2 -right-2 bg-rose-600 text-white p-1 rounded-full border border-black animate-pulse">
                    ⚠️
                  </span>
                )}

                <div>
                  <div className="text-[10px] font-mono uppercase font-black opacity-80 mb-1">
                    {node.type}
                  </div>
                  <div className="text-xs font-black uppercase leading-tight">
                    {node.name}
                  </div>
                </div>

                <div className="text-[10px] font-mono bg-black/20 p-1 rounded mt-2">
                  📍 {node.region}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Node Details Box */}
        <div className="bg-zinc-800 rounded-xl border-2 border-yellow-400 p-4 text-white text-xs space-y-2">
          <div className="flex items-center justify-between border-b border-zinc-700 pb-2">
            <span className="font-black uppercase text-yellow-300 text-sm">
              Node: {selectedNode.name} ({selectedNode.type})
            </span>
            <span className="font-mono text-zinc-400 text-[10px]">
              Jurisdiction: {selectedNode.jurisdiction}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div>
              <p className="font-bold text-zinc-300 mb-1">Description:</p>
              <p className="text-zinc-200">{selectedNode.description}</p>
            </div>
            <div>
              <p className="font-bold text-zinc-300 mb-1">Encryption & Security Status:</p>
              <p className="text-emerald-400 font-mono font-bold">{selectedNode.encryptionStatus}</p>
            </div>
          </div>

          {selectedNode.riskFlag && (
            <div className="bg-rose-950/80 border border-rose-500 text-rose-200 p-2.5 rounded font-bold text-xs mt-2 flex items-center gap-2">
              <ShieldAlert size={18} className="text-rose-500 shrink-0" />
              <span>{selectedNode.riskFlag}</span>
            </div>
          )}
        </div>
      </div>

      {/* Governance Issues & Decision Matrix */}
      <div className="space-y-4">
        {/* Issue Selector Tabs */}
        <div className="flex gap-2">
          {MODULE3_ISSUES.map((issue, idx) => {
            const isActive = issue.id === activeIssueId;
            const isResolved = !!m3ChosenOptions[issue.id];

            return (
              <button
                key={issue.id}
                onClick={() => {
                  playComicSound('click', audioEnabled);
                  setActiveIssueId(issue.id);
                }}
                className={`px-4 py-2.5 rounded-xl border-3 border-black text-xs font-black uppercase flex items-center gap-2 transition-all ${
                  isActive
                    ? 'bg-yellow-300 text-black shadow-[4px_4px_0_0_rgba(0,0,0,1)]'
                    : 'bg-white text-black hover:bg-yellow-100 shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                }`}
              >
                <span>ISSUE 0{idx + 1}</span>
                {isResolved && <CheckCircle2 size={16} className="text-emerald-600" />}
              </button>
            );
          })}
        </div>

        {/* Active Issue Card */}
        <div className="bg-white rounded-2xl border-4 border-black p-5 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
          <div className="bg-yellow-100 p-4 rounded-xl border-3 border-black space-y-2">
            <span className="px-2.5 py-1 bg-black text-yellow-300 font-mono font-black text-xs uppercase rounded">
              {activeIssue.category} Control Governance
            </span>
            <h3 className="text-base sm:text-lg font-black text-black uppercase">
              {activeIssue.title}
            </h3>
            <p className="text-xs font-bold text-zinc-800 leading-relaxed">
              {activeIssue.description}
            </p>
          </div>

          {/* Option Selector Cards */}
          <div className="grid grid-cols-1 gap-3">
            {activeIssue.options.map((option) => {
              const isSelected = currentChosenOptionId === option.id;

              return (
                <div
                  key={option.id}
                  onClick={() =>
                    handleOptionChoice(
                      activeIssue.id,
                      option.id,
                      option.securityImpact,
                      option.velocityImpact
                    )
                  }
                  className={`p-4 rounded-xl border-3 border-black cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-yellow-300 shadow-[4px_4px_0_0_rgba(0,0,0,1)] ring-2 ring-black'
                      : 'bg-zinc-50 hover:bg-yellow-100 shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-black text-sm uppercase text-black flex items-center gap-2">
                      <Key size={18} className="text-yellow-600" />
                      {option.title}
                    </h4>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-black uppercase border border-black ${
                      option.securityImpact > 0 ? 'bg-emerald-400 text-black' : 'bg-rose-400 text-black'
                    }`}>
                      {option.securityImpact > 0 ? `+${option.securityImpact}% SECURITY` : `${option.securityImpact}% SECURITY`}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-zinc-800 mb-3">
                    {option.description}
                  </p>

                  <div className="bg-white p-2.5 rounded-lg border-2 border-black text-xs font-bold text-blue-900">
                    <strong>Regulatory Outcome:</strong> {option.complianceOutcome}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Character Reaction Feedback if selected */}
          {currentChosenOption && currentChosenOption.feedbackDialogue.map((dlg, idx) => (
            <ComicPanel key={idx} dialogue={dlg} />
          ))}

        </div>

      </div>

    </div>
  );
};
