import React, { useState } from 'react';
import { ROOT_CAUSE_CASES } from '../data/rootCauseLab';
import { Zap, AlertOctagon, CheckCircle2, ArrowRight, Layers, Sliders } from 'lucide-react';
import { playSuccessChime, playErrorBuzzer, playComicPop } from '../utils/audio';
import { FishboneBuilder } from './FishboneBuilder';
import { CapaSimulatorView } from './CapaSimulatorView';

interface RootCauseLabViewProps {
  onCompleteRootCause: () => void;
  isCompleted: boolean;
}

export const RootCauseLabView: React.FC<RootCauseLabViewProps> = ({
  onCompleteRootCause,
  isCompleted,
}) => {
  const [activeTab, setActiveTab] = useState<'whys' | 'fishbone' | 'capa'>('whys');
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [currentWhyStep, setCurrentWhyStep] = useState<number>(0);
  const [whyAnswers, setWhyAnswers] = useState<Record<number, number>>({});
  const [isCaseSolved, setIsCaseSolved] = useState<boolean>(false);

  const rcCase = ROOT_CAUSE_CASES[activeCaseIdx];

  const handleSelectWhyOption = (whyIndex: number, optionIdx: number) => {
    if (isCaseSolved) return;
    setWhyAnswers((prev) => ({ ...prev, [whyIndex]: optionIdx }));
    playComicPop();

    const currentWhy = rcCase.fiveWhysSteps[whyIndex];
    const selectedOpt = currentWhy.options[optionIdx];

    if (selectedOpt.isCorrect) {
      if (whyIndex === rcCase.fiveWhysSteps.length - 1) {
        setIsCaseSolved(true);
        playSuccessChime();
        onCompleteRootCause();
      } else {
        playSuccessChime();
        setCurrentWhyStep(whyIndex + 1);
      }
    } else {
      playErrorBuzzer();
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-8">
      {/* Header Banner */}
      <div className="bg-rose-400 p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-block bg-black text-rose-300 font-mono font-black text-xs uppercase px-3 py-1 rounded-md border border-black mb-2">
              CLAUSE 10.2 ROOT CAUSE WORKSHOP • FISHBONE & 5-WHYS
            </div>
            <h2 className="text-2xl md:text-4xl font-black text-black tracking-tight leading-none uppercase">
              5-WHYS & ROOT CAUSE LAB
            </h2>
            <p className="text-sm md:text-base font-bold text-gray-900 mt-1">
              Stop band-aid fixes! Analyze 6M Fishbone factors, climb the 5-Whys ladder, and build complete CAPA plans!
            </p>
          </div>
          {isCompleted && (
            <div className="bg-amber-300 text-black p-4 rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-black text-sm flex items-center gap-2">
              <Zap className="w-6 h-6 text-black" />
              <div>
                <p className="text-xs uppercase">WORKSHOP STATUS</p>
                <p className="text-base">5-WHYS HERO!</p>
              </div>
            </div>
          )}
        </div>

        {/* View Switcher Sub-tabs */}
        <div className="flex items-center gap-2 pt-4 mt-4 border-t-2 border-black/30 overflow-x-auto">
          <button
            onClick={() => {
              playComicPop();
              setActiveTab('whys');
            }}
            className={`px-4 py-2 rounded-xl font-black text-xs uppercase border-2 border-black transition-all ${
              activeTab === 'whys'
                ? 'bg-black text-yellow-300 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]'
                : 'bg-white text-black hover:bg-rose-100'
            }`}
          >
            🪜 5-Whys Guided Cases
          </button>
          <button
            onClick={() => {
              playComicPop();
              setActiveTab('fishbone');
            }}
            className={`px-4 py-2 rounded-xl font-black text-xs uppercase border-2 border-black transition-all flex items-center gap-1.5 ${
              activeTab === 'fishbone'
                ? 'bg-black text-yellow-300 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]'
                : 'bg-white text-black hover:bg-rose-100'
            }`}
          >
            <span>🐟</span>
            <span>Ishikawa 6-M Fishbone Diagram Builder</span>
          </button>
          <button
            onClick={() => {
              playComicPop();
              setActiveTab('capa');
            }}
            className={`px-4 py-2 rounded-xl font-black text-xs uppercase border-2 border-black transition-all flex items-center gap-1.5 ${
              activeTab === 'capa'
                ? 'bg-black text-yellow-300 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]'
                : 'bg-white text-black hover:bg-rose-100'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>CAPA Action Plan Simulator</span>
          </button>
        </div>
      </div>

      {activeTab === 'fishbone' ? (
        <FishboneBuilder />
      ) : activeTab === 'capa' ? (
        <CapaSimulatorView />
      ) : (
        <>
          {/* Select Investigation Case */}
          <div className="flex items-center gap-3">
            {ROOT_CAUSE_CASES.map((c, idx) => (
              <button
                key={c.id}
                onClick={() => {
                  playComicPop();
                  setActiveCaseIdx(idx);
                  setCurrentWhyStep(0);
                  setWhyAnswers({});
                  setIsCaseSolved(false);
                }}
                className={`px-4 py-2.5 rounded-2xl font-black text-xs uppercase border-3 border-black transition-all ${
                  idx === activeCaseIdx
                    ? 'bg-amber-300 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] scale-105'
                    : 'bg-white text-gray-700 hover:bg-amber-100'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>

          {/* Incident Summary Card */}
          <div className="bg-white p-6 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <div className="flex items-center gap-2">
              <AlertOctagon className="w-6 h-6 text-rose-500" />
              <h3 className="font-black text-xl text-black uppercase">{rcCase.title}</h3>
            </div>
            <p className="text-sm md:text-base text-gray-800 font-medium leading-relaxed bg-rose-50 p-4 rounded-2xl border-2 border-black">
              🚨 <span className="font-bold text-black">INCIDENT REPORT:</span> {rcCase.incidentSummary}
            </p>

            {/* Fishbone (Ishikawa) 6M Diagram Grid */}
            <div className="space-y-3 pt-2">
              <h4 className="font-black text-sm uppercase text-black flex items-center gap-2">
                <span>🐟</span> FISHBONE (ISHIKAWA 6M) ANALYSIS GRID:
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {rcCase.fishboneCategories.map((fb, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-2xl border-2 border-black text-xs space-y-1 ${
                      fb.isRootCauseArea
                        ? 'bg-amber-300 text-black font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                        : 'bg-slate-100 text-gray-700'
                    }`}
                  >
                    <span className="font-black uppercase text-[10px] bg-black text-white px-2 py-0.5 rounded">
                      {fb.category}
                    </span>
                    <p className="leading-snug">{fb.finding}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 5-Whys Step Ladder */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
            <div className="flex items-center justify-between border-b-3 border-black pb-3">
              <h3 className="font-black text-2xl text-black uppercase flex items-center gap-2">
                <span>🪜</span> THE 5-WHYS ROOT CAUSE LADDER
              </h3>
              <span className="font-mono font-black text-xs bg-amber-300 px-3 py-1 rounded-lg border-2 border-black">
                STEP {currentWhyStep + 1} OF 5
              </span>
            </div>

            <div className="space-y-6">
              {rcCase.fiveWhysSteps.map((why, whyIdx) => {
                if (whyIdx > currentWhyStep && !whyAnswers[whyIdx]) return null;

                const selectedOptIdx = whyAnswers[whyIdx];
                const isCurrent = whyIdx === currentWhyStep;

                return (
                  <div
                    key={whyIdx}
                    className={`p-5 md:p-6 rounded-2xl border-3 border-black space-y-4 transition-all ${
                      isCurrent
                        ? 'bg-amber-100 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                        : 'bg-slate-50 border-gray-400 opacity-80'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-black text-yellow-300 font-black flex items-center justify-center text-sm border border-black">
                        {why.whyNumber}
                      </span>
                      <h4 className="font-black text-base md:text-lg text-black">
                        WHY #{why.whyNumber}: {why.question}
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      {why.options.map((opt, optIdx) => {
                        const isSelected = selectedOptIdx === optIdx;
                        let btnStyle = 'bg-white text-gray-800 border-gray-300 hover:bg-amber-200';

                        if (isSelected) {
                          if (opt.isCorrect) {
                            btnStyle = 'bg-emerald-300 text-black border-black font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]';
                          } else {
                            btnStyle = 'bg-rose-300 text-black border-black font-bold line-through';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectWhyOption(whyIdx, optIdx)}
                            disabled={!isCurrent || isCaseSolved}
                            className={`w-full text-left p-3.5 rounded-xl border-2 text-xs md:text-sm transition-all ${btnStyle}`}
                          >
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>

                    {selectedOptIdx !== undefined && (
                      <div className="bg-white border-2 border-black p-3 rounded-xl text-xs font-semibold text-gray-900 space-y-1">
                        <p className="font-black text-black text-[11px] uppercase">
                          🔍 ANALYSIS: {why.options[selectedOptIdx].explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* CAPA Action Plan upon completion */}
            {isCaseSolved && (
              <div className="bg-emerald-300 text-black p-6 rounded-3xl border-4 border-black space-y-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-8 h-8 text-black" />
                  <div>
                    <h4 className="text-xl font-black uppercase">ROOT CAUSE DISCOVERED & SOLVED!</h4>
                    <p className="text-xs font-bold text-gray-900">
                      Ref: {rcCase.correctiveActionPlan.clauseRef}
                    </p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border-3 border-black space-y-3 text-xs md:text-sm font-semibold">
                  <p>
                    <span className="font-black text-rose-600 uppercase">Immediate Correction: </span>
                    {rcCase.correctiveActionPlan.immediateCorrection}
                  </p>
                  <p>
                    <span className="font-black text-emerald-700 uppercase">Root Cause Corrective Action (CAPA): </span>
                    {rcCase.correctiveActionPlan.rootCauseCorrectiveAction}
                  </p>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
