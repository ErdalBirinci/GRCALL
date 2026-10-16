import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, ArrowRight, RotateCcw } from 'lucide-react';
import { playComicSound } from '../utils/audio';

interface VendorTemplate {
  id: string;
  name: string;
  category: string;
  riskProfile: 'Critical' | 'High' | 'Medium';
  description: string;
  defaultQuestions: {
    question: string;
    claimedAnswer: string;
    evidence: string;
    hasHiddenRisk: boolean;
    riskDetail: string;
  }[];
}

const SANDBOX_VENDORS: VendorTemplate[] = [
  {
    id: 'v1',
    name: 'OmniAI Enterprise Engine',
    category: 'Generative AI & LLM SaaS',
    riskProfile: 'Critical',
    description: 'Processes employee emails & financial reports for automated workflow summaries.',
    defaultQuestions: [
      {
        question: 'Is training on customer data strictly disabled for foundational AI models?',
        claimedAnswer: 'Yes (Opt-Out Website Setting)',
        evidence: 'Terms of Service Section 4.2: Customer data used for model improvement unless opt-out form submitted.',
        hasHiddenRisk: true,
        riskDetail: 'Opt-out default means enterprise data is actively harvested for AI training until manual opt-out form is processed!',
      },
      {
        question: 'Are tenant vectors and LLM embeddings isolated per client in vector DBs?',
        claimedAnswer: 'Yes (Shared Pinecone Index)',
        evidence: 'Vector DB Config: Metadata filter on client_id. No encryption-at-rest key separation per client.',
        hasHiddenRisk: true,
        riskDetail: 'Metadata filter alone is vulnerable to vector prompt injection / privilege escalation bypasses!',
      },
    ],
  },
  {
    id: 'v2',
    name: 'MedSync Cloud API',
    category: 'Healthcare & PHI Integration',
    riskProfile: 'Critical',
    description: 'Transfers patient records & EHR data between hospital systems and mobile apps.',
    defaultQuestions: [
      {
        question: 'Is a formal HIPAA Business Associate Agreement (BAA) executed for all subservice hosts?',
        claimedAnswer: 'Yes',
        evidence: 'AWS BAA executed. 4th-party SMS notification vendor (Twilio) BAA pending.',
        hasHiddenRisk: true,
        riskDetail: 'Unexecuted BAA with 4th-party SMS gateway violates HIPAA Security Rule!',
      },
    ],
  },
  {
    id: 'v3',
    name: 'PayFlow Global Gateway',
    category: 'FinTech Payment Processor',
    riskProfile: 'High',
    description: 'Handles credit card tokenization & recurring billing.',
    defaultQuestions: [
      {
        question: 'Is PCI-DSS Level 1 AoC (Attestation of Compliance) delivered annually?',
        claimedAnswer: 'Yes',
        evidence: 'PCI AoC Report Date: June 2024. Scope includes primary payment vault.',
        hasHiddenRisk: false,
        riskDetail: 'Valid PCI-DSS Level 1 AoC confirmed.',
      },
    ],
  },
];

interface SandboxModeProps {
  audioEnabled: boolean;
  onExitSandbox: () => void;
}

export const SandboxMode: React.FC<SandboxModeProps> = ({ audioEnabled, onExitSandbox }) => {
  const [selectedVendor, setSelectedVendor] = useState<VendorTemplate>(SANDBOX_VENDORS[0]);
  const [auditedQuestions, setAuditedQuestions] = useState<Record<number, boolean>>({});
  const [sandboxScore, setSandboxScore] = useState<number>(75);

  const handleAuditQuestion = (index: number, flaggedRisk: boolean) => {
    playComicSound('pop', audioEnabled);
    const q = selectedVendor.defaultQuestions[index];
    setAuditedQuestions({ ...auditedQuestions, [index]: true });

    if (flaggedRisk === q.hasHiddenRisk) {
      playComicSound('success', audioEnabled);
      setSandboxScore((prev) => Math.min(100, prev + 10));
    } else {
      playComicSound('alarm', audioEnabled);
      setSandboxScore((prev) => Math.max(0, prev - 15));
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Sandbox Header */}
      <div className="bg-purple-600 border-4 border-black text-white rounded-2xl p-6 shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 bg-yellow-400 text-black font-mono font-black text-xs uppercase rounded border border-black inline-block mb-1">
            LAB & SANDBOX MODE
          </span>
          <h2 className="text-2xl font-black uppercase tracking-tight text-yellow-300">
            Interactive Vendor Evaluation Lab
          </h2>
          <p className="text-xs font-bold text-purple-100 mt-1">
            Test custom software vendor archetypes and practice audit cross-examination!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-black/40 p-3 rounded-xl border border-yellow-300 text-center font-mono">
            <div className="text-[10px] text-yellow-300 uppercase font-black">Audit Precision</div>
            <div className="text-xl font-black text-white">{sandboxScore}%</div>
          </div>

          <button
            onClick={() => {
              playComicSound('click', audioEnabled);
              onExitSandbox();
            }}
            className="px-4 py-2 bg-yellow-400 text-black font-black text-xs uppercase rounded-xl border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-yellow-300"
          >
            Return to Narrative
          </button>
        </div>
      </div>

      {/* Vendor Selector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SANDBOX_VENDORS.map((v) => {
          const isSelected = v.id === selectedVendor.id;

          return (
            <div
              key={v.id}
              onClick={() => {
                playComicSound('click', audioEnabled);
                setSelectedVendor(v);
                setAuditedQuestions({});
              }}
              className={`p-4 rounded-xl border-3 border-black cursor-pointer transition-all ${
                isSelected
                  ? 'bg-yellow-300 shadow-[4px_4px_0_0_rgba(0,0,0,1)] ring-2 ring-black'
                  : 'bg-white hover:bg-yellow-100 shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono font-black uppercase bg-black text-white px-1.5 py-0.2 rounded">
                  {v.category}
                </span>
                <span className="text-[10px] font-mono font-black uppercase bg-rose-500 text-white px-1.5 py-0.2 rounded">
                  {v.riskProfile}
                </span>
              </div>
              <h3 className="font-black text-sm uppercase text-black mt-1">{v.name}</h3>
              <p className="text-xs text-zinc-700 font-bold mt-1">{v.description}</p>
            </div>
          );
        })}
      </div>

      {/* Active Vendor Audit Workstation */}
      <div className="bg-white rounded-2xl border-4 border-black p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
        <div className="border-b-2 border-black/10 pb-2">
          <h3 className="font-black text-base uppercase text-black">
            Auditing Vendor: {selectedVendor.name}
          </h3>
          <p className="text-xs text-zinc-600 font-bold">
            Examine questionnaire claims against operational evidence files:
          </p>
        </div>

        <div className="space-y-4">
          {selectedVendor.defaultQuestions.map((q, idx) => {
            const isAudited = auditedQuestions[idx];

            return (
              <div key={idx} className="bg-amber-50 p-4 rounded-xl border-3 border-black space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-black text-xs uppercase bg-black text-yellow-300 px-2 py-0.5 rounded">
                    Question #{idx + 1}
                  </span>
                  <span className="text-xs font-black uppercase bg-emerald-400 text-black px-2 py-0.5 rounded border border-black">
                    Claim: {q.claimedAnswer}
                  </span>
                </div>

                <h4 className="font-black text-sm text-black">"{q.question}"</h4>

                <div className="bg-zinc-900 text-yellow-300 font-mono text-xs p-3 rounded-lg border-2 border-black">
                  <span className="text-zinc-500 text-[10px] uppercase block font-bold">Evidence Artifact:</span>
                  {q.evidence}
                </div>

                {isAudited ? (
                  <div className={`p-3 rounded-lg border-2 border-black text-xs font-bold ${
                    q.hasHiddenRisk ? 'bg-rose-100 text-rose-950 border-rose-600' : 'bg-emerald-100 text-emerald-950 border-emerald-600'
                  }`}>
                    <strong>Audit Finding:</strong> {q.riskDetail}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => handleAuditQuestion(idx, true)}
                      className="px-3 py-2 bg-rose-500 text-white font-black text-xs uppercase rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-rose-600"
                    >
                      🚨 Flag Hidden Risk Discrepancy
                    </button>
                    <button
                      onClick={() => handleAuditQuestion(idx, false)}
                      className="px-3 py-2 bg-emerald-500 text-white font-black text-xs uppercase rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-emerald-600"
                    >
                      ✓ Approve Control
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
