import React, { useState } from 'react';
import { ISO_27017_CONTROLS } from '../data/iso27017Controls';
import { ISO_27018_CONTROLS } from '../data/iso27018Controls';
import { IsoControl, StandardType } from '../types';
import { soundFx } from '../utils/audioSynth';

interface StandardHandbookProps {
  onClose: () => void;
  initialControlCode?: string;
  dailyMissionControlCode?: string;
  isDailyMissionCompleted?: boolean;
  onClaimDailyMissionXp?: () => void;
}

export const StandardHandbook: React.FC<StandardHandbookProps> = ({
  onClose,
  initialControlCode,
  dailyMissionControlCode,
  isDailyMissionCompleted,
  onClaimDailyMissionXp,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialControlCode || '');
  const [selectedStandard, setSelectedStandard] = useState<StandardType | 'ALL'>('ALL');
  const [activeTab, setActiveTab] = useState<'explorer' | 'flashcards'>('explorer');
  const allControls: IsoControl[] = [...ISO_27017_CONTROLS, ...ISO_27018_CONTROLS];
  const [selectedControl, setSelectedControl] = useState<IsoControl | null>(() => {
    if (initialControlCode) {
      return allControls.find((c) => c.code.toLowerCase() === initialControlCode.toLowerCase()) || null;
    }
    return null;
  });

  // Flashcards mode state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filteredControls = allControls.filter((c) => {
    const matchesStandard =
      selectedStandard === 'ALL' || c.standard === selectedStandard;
    const matchesSearch =
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesStandard && matchesSearch;
  });

  const currentFlashcard = filteredControls[flashcardIndex] || filteredControls[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-bold-xl overflow-hidden">
        {/* Handbook Header */}
        <div className="bg-amber-400 border-b-4 border-black p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📖</span>
            <div>
              <h2 className="font-bangers text-2xl md:text-3xl text-black tracking-wide uppercase">
                ISO 27017 & 27018 Standards Handbook
              </h2>
              <p className="font-body font-bold text-xs text-slate-800">
                Official Reference Index, Guidance, and Flashcards
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Explorer vs Flashcards Tab */}
            <div className="bg-white border-2 border-black rounded-lg p-1 flex items-center shadow-bold-sm">
              <button
                onClick={() => {
                  soundFx.playPop();
                  setActiveTab('explorer');
                }}
                className={`font-bebas text-sm px-3 py-1 rounded-md ${
                  activeTab === 'explorer'
                    ? 'bg-cyan-400 text-black font-bold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                🔍 Control Explorer
              </button>
              <button
                onClick={() => {
                  soundFx.playPop();
                  setActiveTab('flashcards');
                  setFlashcardIndex(0);
                  setIsFlipped(false);
                }}
                className={`font-bebas text-sm px-3 py-1 rounded-md ${
                  activeTab === 'flashcards'
                    ? 'bg-rose-400 text-white font-bold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                🎴 Flashcards
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={() => {
                soundFx.playPop();
                onClose();
              }}
              className="bg-rose-500 hover:bg-rose-600 text-white border-2 border-black h-9 w-9 rounded-lg font-bangers text-lg shadow-bold-sm flex items-center justify-center"
              title="Close Handbook"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-yellow-200 border-b-3 border-black p-3 flex flex-wrap items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[220px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search clause code, title, tag (e.g., A.2.1, CLD.9.5.1, encryption)..."
              className="w-full font-body text-xs font-bold pl-8 pr-3 py-2 rounded-lg border-2 border-black bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <span className="absolute left-2.5 top-2.5 text-xs text-slate-500">
              🔍
            </span>
          </div>

          {/* Standard Filter Buttons */}
          <div className="flex items-center gap-1.5">
            {(['ALL', 'ISO27017', 'ISO27018'] as const).map((std) => (
              <button
                key={std}
                onClick={() => {
                  soundFx.playPop();
                  setSelectedStandard(std);
                }}
                className={`font-bebas text-xs px-3 py-1.5 rounded-md border-2 border-black font-bold transition-all ${
                  selectedStandard === std
                    ? 'bg-black text-white shadow-bold-sm'
                    : 'bg-white text-black hover:bg-yellow-100'
                }`}
              >
                {std === 'ALL'
                  ? 'All Standards'
                  : std === 'ISO27017'
                  ? 'ISO 27017 (Cloud)'
                  : 'ISO 27018 (PII)'}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="p-4 md:p-6 overflow-y-auto flex-1">
          {activeTab === 'explorer' ? (
            /* CONTROL EXPLORER GRID */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredControls.map((control) => (
                <div
                  key={control.code}
                  onClick={() => {
                    soundFx.playPop();
                    setSelectedControl(control);
                  }}
                  className="bg-white border-3 border-black rounded-xl p-4 shadow-bold-sm hover:shadow-bold cursor-pointer transition-all hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-bangers text-lg text-rose-600">
                        {control.code}
                      </span>
                      <span
                        className={`font-bebas text-xs px-2 py-0.5 rounded border border-black font-bold ${
                          control.standard === 'ISO27017'
                            ? 'bg-cyan-300 text-black'
                            : 'bg-emerald-300 text-black'
                        }`}
                      >
                        {control.standard}
                      </span>
                    </div>

                    <h4 className="font-body font-bold text-sm text-slate-900 mb-1 leading-tight">
                      {control.title}
                    </h4>
                    <p className="font-body text-xs text-slate-600 line-clamp-2 mb-3">
                      {control.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1 border-t border-slate-200 pt-2">
                    {control.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-body text-[10px] bg-amber-100 text-slate-800 border border-slate-400 px-1.5 py-0.5 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* FLASHCARDS STUDY MODE */
            <div className="flex flex-col items-center justify-center max-w-xl mx-auto my-4">
              {currentFlashcard ? (
                <div className="w-full">
                  <div className="flex items-center justify-between mb-3 font-bangers text-lg text-slate-700">
                    <span>
                      Card {flashcardIndex + 1} of {filteredControls.length}
                    </span>
                    <span>Standard: {currentFlashcard.standard}</span>
                  </div>

                  {/* Flashcard container */}
                  <div
                    onClick={() => {
                      soundFx.playPop();
                      setIsFlipped(!isFlipped);
                    }}
                    className={`min-h-[280px] border-4 border-black rounded-2xl p-6 shadow-bold-lg cursor-pointer transition-all duration-300 transform flex flex-col justify-between ${
                      isFlipped
                        ? 'bg-cyan-100 border-cyan-700'
                        : 'bg-white hover:bg-yellow-50'
                    }`}
                  >
                    {!isFlipped ? (
                      /* FRONT OF CARD */
                      <div className="flex flex-col items-center text-center justify-center my-auto">
                        <span className="font-bangers text-3xl text-rose-600 mb-2">
                          {currentFlashcard.code}
                        </span>
                        <h3 className="font-body font-bold text-xl text-slate-900 mb-3">
                          {currentFlashcard.title}
                        </h3>
                        <p className="font-body text-sm text-slate-600 italic">
                          "{currentFlashcard.summary}"
                        </p>
                        <span className="mt-6 font-bebas text-xs bg-yellow-300 border border-black px-3 py-1 rounded font-bold animate-pulse">
                          👉 Click Card to Flip for Guidance & Responsibilities
                        </span>
                      </div>
                    ) : (
                      /* BACK OF CARD */
                      <div className="space-y-3 font-body text-xs text-slate-900">
                        <div className="bg-white border-2 border-black p-2.5 rounded-lg shadow-bold-sm">
                          <span className="font-bold text-rose-600 block">
                            🔹 CSP Responsibility:
                          </span>
                          {currentFlashcard.cspResponsibility}
                        </div>

                        <div className="bg-white border-2 border-black p-2.5 rounded-lg shadow-bold-sm">
                          <span className="font-bold text-cyan-700 block">
                            🔹 CSC Responsibility:
                          </span>
                          {currentFlashcard.cscResponsibility}
                        </div>

                        <div className="bg-yellow-200 border-2 border-black p-2 rounded-lg text-[11px] font-bold">
                          💡 Key Takeaway: {currentFlashcard.keyTakeaway}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Flashcards Navigation */}
                  <div className="flex items-center justify-between mt-6">
                    <button
                      disabled={flashcardIndex === 0}
                      onClick={() => {
                        soundFx.playPop();
                        setFlashcardIndex((prev) => Math.max(0, prev - 1));
                        setIsFlipped(false);
                      }}
                      className="font-bebas text-lg px-4 py-2 bg-white border-2 border-black rounded-lg shadow-bold-sm disabled:opacity-40"
                    >
                      ⬅️ Previous
                    </button>
                    <button
                      onClick={() => {
                        soundFx.playPop();
                        setIsFlipped(!isFlipped);
                      }}
                      className="font-bangers text-base px-4 py-2 bg-yellow-300 border-2 border-black rounded-lg shadow-bold-sm"
                    >
                      🔄 Flip Card
                    </button>
                    <button
                      disabled={flashcardIndex === filteredControls.length - 1}
                      onClick={() => {
                        soundFx.playPop();
                        setFlashcardIndex((prev) =>
                          Math.min(filteredControls.length - 1, prev + 1)
                        );
                        setIsFlipped(false);
                      }}
                      className="font-bebas text-lg px-4 py-2 bg-white border-2 border-black rounded-lg shadow-bold-sm disabled:opacity-40"
                    >
                      Next ➡️
                    </button>
                  </div>
                </div>
              ) : (
                <p className="font-body font-bold text-slate-600">
                  No controls match your filter query.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Control Detail Modal */}
      {selectedControl && (
        <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-white border-4 border-black rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-bold-xl relative">
            <button
              onClick={() => setSelectedControl(null)}
              className="absolute top-4 right-4 bg-rose-500 text-white border-2 border-black h-8 w-8 rounded font-bangers text-lg shadow-bold-sm flex items-center justify-center"
            >
              ✕
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="font-bangers text-2xl text-rose-600">
                {selectedControl.code}
              </span>
              <span className="font-bebas text-sm bg-cyan-300 border border-black px-2 py-0.5 rounded font-bold">
                {selectedControl.standard}
              </span>
              {dailyMissionControlCode && selectedControl.code.toLowerCase() === dailyMissionControlCode.toLowerCase() && (
                <span className="font-bebas text-xs bg-yellow-300 text-black border border-black px-2.5 py-0.5 rounded font-bold shadow-bold-sm animate-pulse">
                  🎯 TODAY'S DAILY MISSION TARGET
                </span>
              )}
            </div>

            {dailyMissionControlCode && selectedControl.code.toLowerCase() === dailyMissionControlCode.toLowerCase() && (
              <div className="bg-gradient-to-r from-yellow-300 to-amber-200 border-2 border-black p-3 rounded-xl mb-4 shadow-bold-sm flex flex-col sm:flex-row items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-body font-bold text-slate-900">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <span className="font-bebas text-sm text-black block leading-none">
                      DAILY RESEARCH MISSION CLAUSE
                    </span>
                    <span>
                      {isDailyMissionCompleted ? '✅ Mission already completed today!' : 'Complete your research to earn +150 Bonus XP!'}
                    </span>
                  </div>
                </div>

                {!isDailyMissionCompleted && onClaimDailyMissionXp && (
                  <button
                    onClick={() => {
                      soundFx.playFanfare();
                      onClaimDailyMissionXp();
                    }}
                    className="font-bangers text-base bg-amber-400 hover:bg-amber-300 text-black border-2 border-black px-4 py-1.5 rounded-xl shadow-bold-sm cursor-pointer whitespace-nowrap active:scale-95 transition-transform"
                  >
                    CLAIM +150 BONUS XP ⭐
                  </button>
                )}
              </div>
            )}

            <h3 className="font-bangers text-xl text-black mb-3">
              {selectedControl.title}
            </h3>

            <div className="space-y-4 font-body text-xs text-slate-800">
              <div className="bg-amber-50 border-2 border-black p-3 rounded-lg">
                <h4 className="font-bold text-slate-900 mb-1">📋 Summary:</h4>
                <p>{selectedControl.summary}</p>
              </div>

              <div className="bg-cyan-50 border-2 border-black p-3 rounded-lg">
                <h4 className="font-bold text-cyan-900 mb-1">
                  🔍 Detailed Guidance:
                </h4>
                <p className="whitespace-pre-line leading-relaxed">
                  {selectedControl.detailedGuidance}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-50 border-2 border-black p-3 rounded-lg">
                  <h4 className="font-bold text-rose-700 mb-1">
                    🏢 CSP Responsibility:
                  </h4>
                  <p>{selectedControl.cspResponsibility}</p>
                </div>
                <div className="bg-slate-50 border-2 border-black p-3 rounded-lg">
                  <h4 className="font-bold text-emerald-700 mb-1">
                    👤 CSC Customer Responsibility:
                  </h4>
                  <p>{selectedControl.cscResponsibility}</p>
                </div>
              </div>

              <div className="bg-rose-50 border-2 border-black p-3 rounded-lg">
                <h4 className="font-bold text-rose-900 mb-1">
                  🚨 Real-World Scenario:
                </h4>
                <p className="italic">{selectedControl.realWorldScenario}</p>
              </div>

              <div className="bg-yellow-200 border-2 border-black p-3 rounded-lg font-bold text-black">
                💡 Key Takeaway: {selectedControl.keyTakeaway}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
