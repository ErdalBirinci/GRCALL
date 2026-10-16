import React, { useState, useEffect } from 'react';
import { ModuleScenario, GameState, EvidenceDocument, FindingSeverity } from '../types';
import { CharacterDialogue } from './CharacterDialogue';
import { ComicPanel } from './ComicPanel';
import { ActionBurstOverlay } from './ActionBurstOverlay';
import { ShieldAlert, CheckCircle, Search, FileText, ChevronRight, ArrowLeft, Timer, Flame } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface ScenarioScreenProps {
  scenario: ModuleScenario;
  gameState: GameState;
  onInspectEvidence: (evidence: EvidenceDocument) => void;
  onSelectEvidence: (evidenceId: string) => void;
  onSelectDefense: (defenseId: string) => void;
  onNextPhase: () => void;
  onGoHome: () => void;
}

export const ScenarioScreen: React.FC<ScenarioScreenProps> = ({
  scenario,
  gameState,
  onInspectEvidence,
  onSelectEvidence,
  onSelectDefense,
  onNextPhase,
  onGoHome,
}) => {
  const currentStep = scenario.steps[gameState.currentStepIndex] || scenario.steps[0];
  const { phase, selectedEvidenceId, selectedDefenseId } = gameState;

  // Pressure Timer State
  const [timeLeft, setTimeLeft] = useState(45);
  const [burstText, setBurstText] = useState<string | null>(null);
  const [burstType, setBurstType] = useState<'objection' | 'victory' | 'alarm' | 'neutral'>('objection');

  // Timer Effect
  useEffect(() => {
    if (!gameState.pressureModeEnabled) return;
    if (phase === 'ruling') return;

    setTimeLeft(45);
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          soundFx.playAlarm();
          setBurstText("TIME'S UP! AUDITOR SKEPTICAL!");
          setBurstType('alarm');
          return 0;
        }
        if (prev <= 10) soundFx.playTick();
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState.currentStepIndex, phase, gameState.pressureModeEnabled]);

  // Phase transition burst triggers
  useEffect(() => {
    if (phase === 'auditor_objection') {
      setBurstText('OBJECTION!');
      setBurstType('objection');
    } else if (phase === 'ruling') {
      const objection = selectedEvidenceId ? currentStep.objections[selectedEvidenceId] : null;
      const defense = objection?.defenseOptions.find((d) => d.id === selectedDefenseId);
      if (defense?.finding === 'CONFORMITY') {
        setBurstText('FULL CONFORMITY!');
        setBurstType('victory');
      } else {
        setBurstText('FINDING ISSUED!');
        setBurstType('alarm');
      }
    }
  }, [phase]);

  // Selected Evidence Document
  const selectedEvidence = currentStep.evidenceOptions.find((e) => e.id === selectedEvidenceId) || null;

  // Current Objection
  const currentObjection = selectedEvidenceId ? currentStep.objections[selectedEvidenceId] : null;

  // Selected Defense Option
  const selectedDefense = currentObjection?.defenseOptions.find((d) => d.id === selectedDefenseId) || null;

  // Auditor Tension Calculation
  const tension = Math.max(0, Math.min(100, 100 - gameState.credibilityMeter));

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-6">
      <ActionBurstOverlay text={burstText} type={burstType} onComplete={() => setBurstText(null)} />

      {/* Module Title Ribbon */}
      <div className="bg-yellow-300 border-4 border-slate-950 p-4 rounded-2xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-slate-700 block">
            {scenario.framework} • {scenario.clause}
          </span>
          <h2 className="text-xl md:text-2xl font-black uppercase text-slate-950">{scenario.title}</h2>
          <p className="text-xs font-bold text-slate-800">{scenario.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Vance Tension Meter */}
          <div className="bg-slate-950 text-white px-3 py-1 rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center gap-1.5 text-xs font-black">
            <Flame className={`w-4 h-4 ${tension > 50 ? 'text-rose-500 animate-pulse' : 'text-amber-400'}`} />
            <span>TENSION: {tension}%</span>
          </div>

          {/* Pressure Timer Badge */}
          {gameState.pressureModeEnabled && phase !== 'ruling' && (
            <div
              className={`px-3 py-1 font-black text-xs uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center gap-1 ${
                timeLeft <= 10 ? 'bg-rose-500 text-white animate-bounce' : 'bg-yellow-400 text-slate-950'
              }`}
            >
              <Timer className="w-4 h-4" />
              <span>TIMER: {timeLeft}S</span>
            </div>
          )}

          <span className="px-3 py-1 bg-white font-black text-xs uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            EST. {scenario.estimatedTime}
          </span>
          <span className={`px-3 py-1 font-black text-xs uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] ${scenario.badgeColor}`}>
            {scenario.difficulty}
          </span>
        </div>
      </div>

      {/* Main Comic Dialogue Cell */}
      <ComicPanel accentColor="bg-white" badge={`PHASE: ${phase.toUpperCase().replace('_', ' ')}`}>
        {/* Phase 1 & 2: Auditor Interrogation & Evidence Selection */}
        {(phase === 'interrogation' || phase === 'evidence_select') && (
          <div className="space-y-6">
            <CharacterDialogue
              characterId="vance"
              expression={currentStep.auditorExpression}
              statement={currentStep.auditorStatement}
              actionCallout="EVIDENCE DEMAND"
              calloutBg="bg-rose-500 text-white"
              mentorTip={currentStep.mentorTip}
            />

            {/* Evidence Selection Options */}
            <div className="pt-4 border-t-3 border-slate-950 space-y-3">
              <h3 className="text-sm font-black uppercase text-slate-950 flex items-center gap-2">
                <FileText className="w-5 h-5 text-rose-600" />
                <span>SELECT EVIDENCE TO SUBMIT TO AUDITOR VANCE:</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentStep.evidenceOptions.map((evidence) => {
                  const isSelected = selectedEvidenceId === evidence.id;
                  return (
                    <div
                      key={evidence.id}
                      className={`relative rounded-2xl border-3 border-slate-950 p-3.5 sm:p-4 transition-all shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between ${
                        isSelected ? 'bg-yellow-200 border-yellow-900 ring-2 ring-yellow-500 scale-[1.02]' : 'bg-slate-50 hover:bg-yellow-100'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] font-black uppercase text-slate-500 block mb-1">
                          ARTIFACT TYPE: {evidence.type.toUpperCase()}
                        </span>
                        <h4 className="text-sm font-black text-slate-950 uppercase leading-snug mb-2">
                          {evidence.title}
                        </h4>
                        <p className="text-xs font-bold text-slate-700 line-clamp-3 mb-3">{evidence.description}</p>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-slate-300 mt-2">
                        {/* Inspect Button */}
                        <button
                          onClick={() => {
                            onInspectEvidence(evidence);
                            soundFx.playPop();
                          }}
                          className="flex-1 py-1.5 px-2 bg-cyan-300 text-slate-950 font-black text-xs uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-cyan-400 flex items-center justify-center gap-1"
                        >
                          <Search className="w-3.5 h-3.5" />
                          <span>INSPECT</span>
                        </button>

                        {/* Submit Button */}
                        <button
                          onClick={() => {
                            onSelectEvidence(evidence.id);
                            soundFx.playPop();
                          }}
                          className={`flex-1 py-1.5 px-2 font-black text-xs uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-colors ${
                            isSelected ? 'bg-rose-500 text-white' : 'bg-emerald-400 text-slate-950 hover:bg-emerald-500'
                          }`}
                        >
                          {isSelected ? 'SELECTED ✅' : 'SUBMIT 📜'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Confirm Submission Action Button */}
              {selectedEvidenceId && (
                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => {
                      onNextPhase();
                      soundFx.playObjection();
                    }}
                    className="w-full sm:w-auto px-6 py-3 bg-rose-500 text-white font-black text-xs sm:text-sm uppercase rounded-xl border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:bg-rose-600 transition-all flex items-center justify-center gap-2 animate-bounce"
                  >
                    <span>PRESENT EVIDENCE & FACE AUDITOR VANCE</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Phase 3 & 4: Auditor Objection & Verbal Defense Strategy */}
        {(phase === 'auditor_objection' || phase === 'defense_select') && currentObjection && (
          <div className="space-y-6">
            {/* Auditor Objection Speech */}
            <CharacterDialogue
              characterId="vance"
              expression={currentObjection.auditorExpression}
              statement={currentObjection.objectionText}
              actionCallout="AUDITOR OBJECTION!"
              calloutBg="bg-rose-600 text-white"
              isObjection={true}
            />

            {/* Defense Strategy Options */}
            <div className="pt-4 border-t-3 border-slate-950 space-y-3">
              <h3 className="text-sm font-black uppercase text-slate-950 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-purple-600" />
                <span>SELECT YOUR VERBAL DEFENSE STRATEGY:</span>
              </h3>

              <div className="space-y-3">
                {currentObjection.defenseOptions.map((defense) => {
                  const isSelected = selectedDefenseId === defense.id;
                  return (
                    <div
                      key={defense.id}
                      onClick={() => {
                        onSelectDefense(defense.id);
                        soundFx.playPop();
                      }}
                      className={`p-4 rounded-2xl border-3 border-slate-950 cursor-pointer transition-all shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] ${
                        isSelected ? 'bg-purple-200 border-purple-900 ring-2 ring-purple-600 scale-[1.01]' : 'bg-white hover:bg-purple-50'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-2">
                        <span className="px-2.5 py-0.5 bg-purple-400 text-slate-950 font-black text-[10px] sm:text-xs uppercase rounded border border-slate-950 self-start">
                          STRATEGY: {defense.strategy.replace('_', ' ').toUpperCase()}
                        </span>
                        <h4 className="text-xs sm:text-sm font-black text-slate-950 uppercase">{defense.title}</h4>
                      </div>

                      <p className="text-xs font-bold text-slate-800 leading-relaxed font-mono bg-purple-50 p-3 rounded-xl border border-purple-200">
                        "{defense.dialogue}"
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Confirm Defense Action */}
              {selectedDefenseId && (
                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => {
                      onNextPhase();
                      if (selectedDefense?.finding === 'CONFORMITY') {
                        soundFx.playVictory();
                      } else {
                        soundFx.playAlarm();
                      }
                    }}
                    className="w-full sm:w-auto px-6 py-3 bg-purple-600 text-white font-black text-xs sm:text-sm uppercase rounded-xl border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:bg-purple-700 transition-all flex items-center justify-center gap-2"
                  >
                    <span>DELIVER DEFENSE & AWAIT RULING</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Phase 5: Auditor Ruling & Feedback */}
        {phase === 'ruling' && selectedDefense && (
          <div className="space-y-6">
            {/* Auditor Final Response */}
            <CharacterDialogue
              characterId="vance"
              expression={selectedDefense.finding === 'CONFORMITY' ? 'impressed' : 'angry'}
              statement={selectedDefense.auditorResponse}
              actionCallout={
                selectedDefense.finding === 'CONFORMITY'
                  ? 'FULL CONFORMITY GRANTED!'
                  : selectedDefense.finding === 'MINOR_NC'
                  ? 'MINOR NON-CONFORMITY ISSUED!'
                  : 'MAJOR NON-CONFORMITY ISSUED!'
              }
              calloutBg={
                selectedDefense.finding === 'CONFORMITY'
                  ? 'bg-emerald-400 text-slate-950'
                  : selectedDefense.finding === 'MINOR_NC'
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-rose-600 text-white'
              }
            />

            {/* Score Delta Badge */}
            <div className="bg-slate-950 p-5 rounded-2xl border-3 border-slate-950 text-white shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs font-black uppercase text-amber-300 tracking-wider">AUDIT OUTCOME IMPACT</span>
                <h4 className="text-xl font-black uppercase">{selectedDefense.finding.replace('_', ' ')}</h4>
                <p className="text-xs font-bold text-slate-300 mt-1">{selectedDefense.feedback}</p>
              </div>

              <div className="flex items-center gap-4 text-center">
                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 min-w-[90px]">
                  <span className="text-[10px] font-black uppercase text-slate-400 block">SCORE IMPACT</span>
                  <span className={`text-xl font-black ${selectedDefense.scoreChange >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {selectedDefense.scoreChange > 0 ? `+${selectedDefense.scoreChange}` : selectedDefense.scoreChange}
                  </span>
                </div>

                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 min-w-[90px]">
                  <span className="text-[10px] font-black uppercase text-slate-400 block">TRUST IMPACT</span>
                  <span className={`text-xl font-black ${selectedDefense.credibilityChange >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {selectedDefense.credibilityChange > 0 ? `+${selectedDefense.credibilityChange}` : selectedDefense.credibilityChange}%
                  </span>
                </div>
              </div>
            </div>

            {/* Mitigation & Real-Life GRC Takeaways */}
            <div className="bg-blue-50 p-4 rounded-2xl border-3 border-blue-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] space-y-2">
              <h4 className="text-xs font-black uppercase text-blue-900">💡 REAL-WORLD GRC LESSONS & MITIGATION TIPS:</h4>
              <ul className="list-disc list-inside space-y-1 text-xs font-bold text-blue-950">
                {selectedDefense.mitigationTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            {/* Next Module Action Button */}
            <div className="pt-4 flex flex-col sm:flex-row justify-between items-center gap-3">
              <button
                onClick={() => {
                  onGoHome();
                  soundFx.playPop();
                }}
                className="w-full sm:w-auto px-5 py-2.5 bg-slate-200 text-slate-950 font-black text-xs uppercase rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-slate-300 transition-colors text-center"
              >
                RETURN TO HUB
              </button>

              <button
                onClick={() => {
                  onNextPhase();
                  soundFx.playPop();
                }}
                className="w-full sm:w-auto px-6 py-3 bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm uppercase rounded-xl border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:bg-emerald-500 transition-all flex items-center justify-center gap-2"
              >
                <span>PROCEED TO NEXT AUDIT SCENARIO</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </ComicPanel>
    </div>
  );
};
