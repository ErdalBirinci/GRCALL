import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowRight, Eye, CheckCircle, Tag } from 'lucide-react';
import { MODULE2_SOC2 } from '../data/tprmScenarios';
import { DialogueLine } from '../types';
import { ComicPanel } from './ComicPanel';
import { playComicSound } from '../utils/audio';

interface Soc2DetectiveProps {
  foundFindings: string[];
  m2Decisions: Record<string, string>;
  onDetectFinding: (findingId: string, findingType: string, secDelta: number, velDelta: number) => void;
  onCompleteModule: () => void;
  audioEnabled: boolean;
}

export const Soc2Detective: React.FC<Soc2DetectiveProps> = ({
  foundFindings,
  m2Decisions,
  onDetectFinding,
  onCompleteModule,
  audioEnabled,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(MODULE2_SOC2[0].id);
  const [selectedTextFinding, setSelectedTextFinding] = useState<string | null>(null);

  const activeSection = MODULE2_SOC2.find((s) => s.id === activeSectionId) || MODULE2_SOC2[0];

  const totalFindingsCount = MODULE2_SOC2.reduce((acc, sec) => acc + sec.highlightableFindings.length, 0);
  const detectedCount = foundFindings.length;

  const handleTagFinding = (findingId: string, findingType: string, secDelta: number, velDelta: number) => {
    if (foundFindings.includes(findingId)) return;
    playComicSound('objection', audioEnabled);
    onDetectFinding(findingId, findingType, secDelta, velDelta);
    setSelectedTextFinding(null);
  };

  const getIntroDialogue = (): DialogueLine => {
    if (detectedCount >= totalFindingsCount) {
      return {
        characterId: 'sarah',
        text: "Brilliant detective analysis! You caught every single anomaly—the qualified opinion, the 11-month test period gap, and the carved-out 4th-party AI subprocessor. Exceptional audit precision!",
        expression: 'confident',
        soundFx: 'success',
        badgeText: 'SOC 2 DETECTIVE MASTER!',
      };
    }
    return {
      characterId: 'elena',
      text: "Alex! AuraCloud handed over Grant Thornton's 100-page SOC 2 Type II report, claiming it proves 'flawless enterprise security'. Grab your detective highlighter tool—scan each section and tag hidden audit exceptions, testing window gaps, and unmanaged fourth-party subservice risks!",
      expression: 'suspicious',
      soundFx: 'pop',
      badgeText: 'MODULE 02: SOC 2 REPORT DETECTIVE',
    };
  };

  return (
    <div className="space-y-6">
      
      {/* Intro Panel */}
      <ComicPanel dialogue={getIntroDialogue()} title="Module 2: SOC 2 Type II Report Detective Scanner">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border-2 border-black">
          <div className="flex items-center gap-2">
            <span className="font-black text-xs uppercase bg-black text-yellow-300 px-2 py-1 rounded">
              Detected Anomalies: {detectedCount} / {totalFindingsCount}
            </span>
            <span className="text-xs font-bold text-zinc-600">
              Click suspicious yellow-highlighted report text to inspect & tag audit exceptions!
            </span>
          </div>

          {detectedCount >= 3 && (
            <button
              onClick={() => {
                playComicSound('fanfare', audioEnabled);
                onCompleteModule();
              }}
              className="px-4 py-2 bg-emerald-500 text-white font-black text-xs uppercase rounded-lg border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-emerald-600 flex items-center gap-2 animate-bounce"
            >
              <span>Proceed to Module 3: Cloud & Key Security</span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </ComicPanel>

      {/* Section Tab Bar */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {MODULE2_SOC2.map((section, idx) => {
          const isActive = section.id === activeSectionId;
          const sectionDetectedCount = section.highlightableFindings.filter((f) => foundFindings.includes(f.id)).length;
          const sectionTotalCount = section.highlightableFindings.length;

          return (
            <button
              key={section.id}
              onClick={() => {
                playComicSound('click', audioEnabled);
                setActiveSectionId(section.id);
                setSelectedTextFinding(null);
              }}
              className={`px-4 py-2.5 rounded-xl border-3 border-black text-xs font-black uppercase whitespace-nowrap transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-yellow-300 text-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] translate-y-0.5'
                  : 'bg-white text-black hover:bg-yellow-100 shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
              }`}
            >
              <span className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center font-mono text-[10px]">
                0{idx + 1}
              </span>
              <span>{section.title.split(':')[0]}</span>
              {sectionDetectedCount > 0 && (
                <span className="bg-rose-500 text-white px-1.5 py-0.2 rounded-full font-mono text-[10px]">
                  {sectionDetectedCount}/{sectionTotalCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Audit Document Viewer Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Simulated Official SOC 2 Document Page */}
        <div className="lg:col-span-8 bg-amber-50 rounded-2xl border-4 border-black p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
          
          <div className="bg-white p-4 rounded-xl border-2 border-black flex items-center justify-between shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <div>
              <div className="text-xs font-black uppercase text-black">{activeSection.title}</div>
              <div className="text-[10px] font-bold text-zinc-500">{activeSection.subtitle}</div>
            </div>
            <div className="px-2.5 py-1 bg-yellow-400 text-black border border-black rounded text-[10px] font-mono font-black uppercase">
              CONFIDENTIAL AUDIT REPORT
            </div>
          </div>

          {/* Render Document Text with Interactive Highlight Badges */}
          <div className="bg-white p-6 rounded-xl border-3 border-black font-mono text-xs leading-relaxed text-zinc-900 whitespace-pre-wrap space-y-4 shadow-[inner_0_2px_4px_rgba(0,0,0,0.05)]">
            {activeSection.highlightableFindings.map((finding) => {
              const isFound = foundFindings.includes(finding.id);
              const isSelected = selectedTextFinding === finding.id;

              return (
                <div
                  key={finding.id}
                  onClick={() => {
                    playComicSound('pop', audioEnabled);
                    setSelectedTextFinding(finding.id);
                  }}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all my-2 ${
                    isFound
                      ? 'bg-rose-100 border-rose-600 text-rose-950 shadow-[2px_2px_0_0_rgba(225,29,72,1)]'
                      : isSelected
                      ? 'bg-yellow-300 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] ring-2 ring-black'
                      : 'bg-yellow-100/80 border-dashed border-yellow-600 hover:bg-yellow-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-sans font-black text-[10px] uppercase bg-black text-white px-2 py-0.5 rounded">
                      {isFound ? `DETECTED: ${finding.findingType}` : '🔍 CLICK TO AUDIT TEXT'}
                    </span>
                    <span className={`font-sans font-black text-[10px] uppercase px-2 py-0.5 rounded border border-black ${
                      finding.severity === 'Critical' ? 'bg-rose-500 text-white' : 'bg-amber-400 text-black'
                    }`}>
                      {finding.severity} Severity
                    </span>
                  </div>

                  <div className="font-mono text-xs font-bold leading-normal">
                    "{finding.text}"
                  </div>
                </div>
              );
            })}

            {/* Static Section Text Context */}
            <div className="text-zinc-700 font-sans text-xs pt-3 border-t-2 border-zinc-200">
              {activeSection.content}
            </div>
          </div>

        </div>

        {/* Right Column: Detective Inspection & Tagging Console */}
        <div className="lg:col-span-4 bg-white rounded-2xl border-4 border-black p-5 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
          
          <div className="border-b-2 border-black/10 pb-2">
            <h3 className="font-black text-xs uppercase text-black flex items-center gap-1.5">
              <Tag size={16} className="text-rose-600" />
              Detective Inspector Panel
            </h3>
            <p className="text-[10px] font-bold text-zinc-500">
              Categorize and tag findings to verify security impact!
            </p>
          </div>

          {selectedTextFinding ? (
            (() => {
              const finding = activeSection.highlightableFindings.find((f) => f.id === selectedTextFinding)!;
              const isAlreadyTagged = foundFindings.includes(finding.id);

              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-yellow-100 rounded-xl border-3 border-black p-4 space-y-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 bg-black text-yellow-300 font-mono font-black text-[10px] uppercase rounded">
                      {finding.severity} RISK EXPOSURE
                    </span>
                    <span className="text-xs font-bold text-black font-mono">ID: {finding.id}</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border-2 border-black text-xs font-mono font-bold text-black">
                    "{finding.text}"
                  </div>

                  {isAlreadyTagged ? (
                    <div className="bg-emerald-100 p-3 rounded-lg border-2 border-emerald-600 text-xs font-bold text-emerald-950 space-y-1">
                      <div className="font-black uppercase flex items-center gap-1">
                        <CheckCircle size={16} className="text-emerald-600" />
                        TAGGED AS: {finding.findingType}
                      </div>
                      <p>{finding.explanation}</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-xs font-black uppercase text-black">Select Finding Classification Tag:</p>
                      <div className="grid grid-cols-1 gap-2">
                        {[
                          'Qualified Opinion',
                          'Testing Window Gap',
                          'Unmanaged Subservice',
                          'Missing CUEC',
                        ].map((tag) => (
                          <button
                            key={tag}
                            onClick={() =>
                              handleTagFinding(
                                finding.id,
                                tag,
                                tag === finding.findingType ? finding.securityImpact : -10,
                                tag === finding.findingType ? finding.velocityImpact : -5
                              )
                            }
                            className="p-2.5 bg-white border-2 border-black hover:bg-yellow-300 rounded-lg text-xs font-black uppercase text-left transition-all shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex items-center justify-between"
                          >
                            <span>🏷️ {tag}</span>
                            <span className="text-[10px] font-mono text-zinc-500 font-normal">Apply Tag</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })()
          ) : (
            <div className="bg-zinc-50 border-2 border-dashed border-zinc-400 p-6 rounded-xl text-center text-xs font-bold text-zinc-500 space-y-2">
              <Eye size={32} className="mx-auto text-zinc-400" />
              <p className="font-black uppercase text-black">No text element selected</p>
              <p>Click on highlighted report text boxes on the left to analyze and classify the audit finding!</p>
            </div>
          )}

          {/* Found Anomalies Tracker List */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-black uppercase text-black">Tag Log ({detectedCount}/{totalFindingsCount}):</h4>
            <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
              {MODULE2_SOC2.flatMap((s) => s.highlightableFindings)
                .filter((f) => foundFindings.includes(f.id))
                .map((f) => (
                  <div key={f.id} className="p-2 bg-emerald-100 border border-emerald-600 rounded-lg text-[10px] font-bold text-emerald-950 flex items-center justify-between">
                    <span className="font-black uppercase">✓ {f.findingType}</span>
                    <span className="font-mono text-zinc-600">{f.severity}</span>
                  </div>
                ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
