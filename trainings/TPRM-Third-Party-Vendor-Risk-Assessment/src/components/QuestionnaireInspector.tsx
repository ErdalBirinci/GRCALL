import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, AlertTriangle, CheckCircle, FileText, Search, ArrowRight, Eye, AlertOctagon } from 'lucide-react';
import { MODULE1_ITEMS } from '../data/tprmScenarios';
import { QuestionnaireItem, DialogueLine } from '../types';
import { ComicPanel } from './ComicPanel';
import { playComicSound } from '../utils/audio';

interface QuestionnaireInspectorProps {
  auditedItems: Record<string, { userFlagged: boolean; chosenAction?: string }>;
  onAuditItem: (itemId: string, userFlagged: boolean, chosenAction: 'Approve' | 'Require CAPA' | 'Reject Control', secDelta: number, velDelta: number) => void;
  onCompleteModule: () => void;
  audioEnabled: boolean;
}

export const QuestionnaireInspector: React.FC<QuestionnaireInspectorProps> = ({
  auditedItems,
  onAuditItem,
  onCompleteModule,
  audioEnabled,
}) => {
  const [selectedItemId, setSelectedItemId] = useState<string>(MODULE1_ITEMS[0].id);
  const [filterDomain, setFilterDomain] = useState<string>('ALL');
  const [showEvidence, setShowEvidence] = useState<boolean>(true);

  const currentItem = MODULE1_ITEMS.find((item) => item.id === selectedItemId) || MODULE1_ITEMS[0];
  const auditState = auditedItems[currentItem.id] || { userFlagged: false };

  const totalCount = MODULE1_ITEMS.length;
  const completedCount = Object.keys(auditedItems).length;

  const handleAction = (action: 'Approve' | 'Require CAPA' | 'Reject Control') => {
    let secDelta = 0;
    let velDelta = 0;

    const isCorrectDiscrepancyHandling =
      (currentItem.isDiscrepancy && (action === 'Require CAPA' || action === 'Reject Control')) ||
      (!currentItem.isDiscrepancy && action === 'Approve');

    if (isCorrectDiscrepancyHandling) {
      playComicSound('success', audioEnabled);
      secDelta = currentItem.securityImpact;
      velDelta = currentItem.velocityImpact;
    } else {
      playComicSound('alarm', audioEnabled);
      secDelta = -15;
      velDelta = action === 'Approve' ? 10 : -10;
    }

    onAuditItem(currentItem.id, currentItem.isDiscrepancy, action, secDelta, velDelta);

    // Auto navigate to next uncompleted item
    const nextUncompleted = MODULE1_ITEMS.find((item) => item.id !== currentItem.id && !auditedItems[item.id]);
    if (nextUncompleted) {
      setSelectedItemId(nextUncompleted.id);
      setShowEvidence(true);
    }
  };

  const getIntroDialogue = (): DialogueLine => {
    if (completedCount === totalCount) {
      return {
        characterId: 'elena',
        text: "Outstanding detective work on the questionnaire, Alex! You exposed critical discrepancies behind their '100% Yes' claims. Let's move to Module 2: SOC 2 Detective!",
        expression: 'confident',
        soundFx: 'success',
        badgeText: 'AUDIT TRAP PASSED!',
      };
    }
    return {
      characterId: 'marcus',
      text: "Alex! AuraCloud's CEO just sent over their SIG questionnaire. Every single box is marked 'YES'! Procurement wants to sign today. Cross-examine their claims against the attached exhibit files before we sign!",
      expression: 'suspicious',
      soundFx: 'objection',
      badgeText: 'MODULE 01: THE SIG AUDIT TRAP',
    };
  };

  const filteredItems = MODULE1_ITEMS.filter(
    (item) => filterDomain === 'ALL' || item.domain === filterDomain
  );

  return (
    <div className="space-y-6">
      
      {/* Intro Panel */}
      <ComicPanel dialogue={getIntroDialogue()} title="Module 1: SIG / CAIQ Security Questionnaire Cross-Examination">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border-2 border-black">
          <div className="flex items-center gap-2">
            <span className="font-black text-xs uppercase bg-black text-yellow-300 px-2 py-1 rounded">
              Audited: {completedCount} / {totalCount} Items
            </span>
            <span className="text-xs font-bold text-zinc-600">
              Cross-examine questionnaires against real evidence artifacts!
            </span>
          </div>

          {completedCount === totalCount && (
            <button
              onClick={() => {
                playComicSound('fanfare', audioEnabled);
                onCompleteModule();
              }}
              className="px-4 py-2 bg-emerald-500 text-white font-black text-xs uppercase rounded-lg border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-emerald-600 flex items-center gap-2 animate-bounce"
            >
              <span>Proceed to Module 2: SOC 2 Detective</span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </ComicPanel>

      {/* Main Split Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Item Selector Navigation */}
        <div className="lg:col-span-4 bg-white rounded-2xl border-4 border-black p-4 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-3">
          
          <div className="flex items-center justify-between border-b-2 border-black/10 pb-2">
            <h3 className="font-black text-xs uppercase text-black flex items-center gap-1.5">
              <FileText size={16} className="text-yellow-600" />
              SIG Questionnaire Register
            </h3>
            <span className="text-[10px] font-mono font-bold bg-yellow-300 text-black px-1.5 py-0.5 rounded border border-black">
              200 QUESTIONS
            </span>
          </div>

          {/* Domain Filters */}
          <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
            {['ALL', 'Access Control', 'Incident Response', 'SDLC Security', 'Third-Party Risk'].map((dom) => (
              <button
                key={dom}
                onClick={() => setFilterDomain(dom)}
                className={`px-2 py-1 rounded border-2 border-black text-[10px] font-black uppercase whitespace-nowrap ${
                  filterDomain === dom ? 'bg-black text-yellow-300' : 'bg-zinc-100 text-black hover:bg-yellow-100'
                }`}
              >
                {dom}
              </button>
            ))}
          </div>

          {/* Item List */}
          <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
            {filteredItems.map((item) => {
              const isSelected = item.id === selectedItemId;
              const isAudited = !!auditedItems[item.id];
              const result = auditedItems[item.id];

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    playComicSound('click', audioEnabled);
                    setSelectedItemId(item.id);
                    setShowEvidence(true);
                  }}
                  className={`p-3 rounded-xl border-2 border-black cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-yellow-300 shadow-[4px_4px_0_0_rgba(0,0,0,1)] translate-x-1'
                      : 'bg-zinc-50 hover:bg-yellow-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono font-black uppercase bg-black text-white px-1.5 py-0.2 rounded">
                      {item.domain}
                    </span>
                    {isAudited ? (
                      <span className={`text-[10px] font-black uppercase px-1.5 py-0.2 rounded border border-black ${
                        result.chosenAction === 'Approve' ? 'bg-emerald-400 text-black' : 'bg-rose-400 text-black'
                      }`}>
                        {result.chosenAction}
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-1 rounded border border-amber-300">
                        PENDING
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-black line-clamp-2">
                    {item.question}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right Column: Deep Cross-Examination View */}
        <div className="lg:col-span-8 bg-white rounded-2xl border-4 border-black p-5 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
          
          {/* Active Question Header */}
          <div className="bg-yellow-100 p-4 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-black text-yellow-300 font-mono font-black text-xs uppercase rounded border border-black">
                {currentItem.domain} Control Audit
              </span>
              <span className="px-2 py-0.5 bg-emerald-500 text-white font-black text-xs uppercase rounded border border-black shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
                Claimed Answer: YES ✓
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-black text-black leading-snug uppercase">
              "{currentItem.question}"
            </h2>

            <div className="bg-white p-2.5 rounded-lg border-2 border-black text-xs font-bold text-zinc-800">
              <span className="font-black text-black uppercase">Vendor Note:</span> "{currentItem.vendorNote}"
            </div>
          </div>

          {/* Evidence Attachment Inspector */}
          <div className="bg-amber-50 rounded-xl border-3 border-black p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] space-y-3">
            <div className="flex items-center justify-between border-b-2 border-black/10 pb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-black text-yellow-400 rounded-lg border border-black flex items-center justify-center font-black">
                  📎
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase text-black">
                    {currentItem.attachedEvidenceTitle}
                  </h4>
                  <span className="text-[10px] font-bold text-zinc-500">Submitted Operational Evidence File</span>
                </div>
              </div>
              <button
                onClick={() => setShowEvidence(!showEvidence)}
                className="px-2.5 py-1 bg-white border-2 border-black rounded font-black text-xs uppercase flex items-center gap-1 hover:bg-yellow-200"
              >
                <Eye size={14} />
                <span>{showEvidence ? "Hide Evidence" : "Inspect Evidence"}</span>
              </button>
            </div>

            {showEvidence && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-zinc-900 text-yellow-300 font-mono text-xs p-3.5 rounded-lg border-2 border-black overflow-x-auto leading-relaxed shadow-[inner_0_2px_4px_rgba(0,0,0,0.5)]"
              >
                <div className="text-zinc-500 text-[10px] uppercase font-bold border-b border-zinc-700 pb-1 mb-2">
                  --- RAW EVIDENCE FILE CONTENT ---
                </div>
                {currentItem.attachedEvidenceContent}
              </motion.div>
            )}
          </div>

          {/* Audit Action Decision Buttons */}
          <div className="bg-white p-4 rounded-xl border-3 border-black space-y-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
            <h4 className="text-xs font-black uppercase text-black flex items-center gap-1.5">
              <AlertOctagon size={16} className="text-rose-600" />
              Cross-Examination Finding & Audit Action Decision
            </h4>

            {auditState.chosenAction && (
              <div className={`p-3 rounded-lg border-2 border-black text-xs font-bold ${
                currentItem.isDiscrepancy ? 'bg-rose-100 text-rose-950 border-rose-600' : 'bg-emerald-100 text-emerald-950 border-emerald-600'
              }`}>
                <div className="font-black uppercase mb-1 flex items-center gap-1">
                  {currentItem.isDiscrepancy ? <AlertTriangle size={16} className="text-rose-600" /> : <CheckCircle size={16} className="text-emerald-600" />}
                  Audit Outcome Analysis:
                </div>
                {currentItem.discrepancyExplanation}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              <button
                onClick={() => handleAction('Approve')}
                className={`p-3 rounded-xl border-3 border-black text-xs font-black uppercase transition-all shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex flex-col items-center gap-1 ${
                  auditState.chosenAction === 'Approve' ? 'bg-emerald-400 text-black ring-2 ring-black' : 'bg-white hover:bg-emerald-100'
                }`}
              >
                <span className="text-base">✓</span>
                <span>Approve Control</span>
                <span className="text-[10px] font-mono font-normal opacity-80">(Valid Evidence)</span>
              </button>

              <button
                onClick={() => handleAction('Require CAPA')}
                className={`p-3 rounded-xl border-3 border-black text-xs font-black uppercase transition-all shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex flex-col items-center gap-1 ${
                  auditState.chosenAction === 'Require CAPA' ? 'bg-amber-400 text-black ring-2 ring-black' : 'bg-white hover:bg-amber-100'
                }`}
              >
                <span className="text-base">⚠️</span>
                <span>Require CAPA</span>
                <span className="text-[10px] font-mono font-normal opacity-80">(Mandatory Remediation)</span>
              </button>

              <button
                onClick={() => handleAction('Reject Control')}
                className={`p-3 rounded-xl border-3 border-black text-xs font-black uppercase transition-all shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex flex-col items-center gap-1 ${
                  auditState.chosenAction === 'Reject Control' ? 'bg-rose-500 text-white ring-2 ring-black' : 'bg-white hover:bg-rose-100 text-black'
                }`}
              >
                <span className="text-base">🛑</span>
                <span>Reject Control</span>
                <span className="text-[10px] font-mono font-normal opacity-80">(Severe Discrepancy)</span>
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
