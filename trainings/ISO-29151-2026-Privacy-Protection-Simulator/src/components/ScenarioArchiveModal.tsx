import React, { useState, useEffect } from 'react';
import {
  X,
  GitBranch,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Play,
  RotateCcw,
  Search,
  BookOpen,
  Zap,
  Award,
} from 'lucide-react';
import { SCENARIO_ARCHIVE, ScenarioArchiveEntry, ScenarioChoiceBranch } from '../data/scenarioArchiveData';
import { CharacterAvatar } from './CharacterAvatar';
import { soundManager } from '../utils/audioUtils';

interface ScenarioArchiveModalProps {
  onClose: () => void;
  onJumpToStep?: (chapterNumber: number, stepId: string) => void;
}

export const ScenarioArchiveModal: React.FC<ScenarioArchiveModalProps> = ({
  onClose,
  onJumpToStep,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(SCENARIO_ARCHIVE[0].id);
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [selectedChapterFilter, setSelectedChapterFilter] = useState<number>(0); // 0 = All
  const [searchQuery, setSearchQuery] = useState('');

  // Track explored choice branches in localStorage
  const [exploredChoiceIds, setExploredChoiceIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('iso29151_explored_choice_ids');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('iso29151_explored_choice_ids', JSON.stringify(exploredChoiceIds));
  }, [exploredChoiceIds]);

  const selectedScenario =
    SCENARIO_ARCHIVE.find((s) => s.id === selectedScenarioId) || SCENARIO_ARCHIVE[0];

  const totalPossibleBranches = SCENARIO_ARCHIVE.reduce((acc, s) => acc + s.choices.length, 0);
  const totalExploredBranches = exploredChoiceIds.length;

  const filteredScenarios = SCENARIO_ARCHIVE.filter((s) => {
    const matchesChapter = selectedChapterFilter === 0 || s.chapterNumber === selectedChapterFilter;
    const matchesSearch =
      s.scenarioTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.isoClause.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.backgroundStory.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesChapter && matchesSearch;
  });

  const handleSimulateChoice = (choice: ScenarioChoiceBranch) => {
    soundManager.playPop();
    if (choice.isCompliant) {
      soundManager.playSuccess();
    } else {
      soundManager.playAlert();
    }

    setSelectedBranchId(choice.id);

    if (!exploredChoiceIds.includes(choice.id)) {
      setExploredChoiceIds((prev) => [...prev, choice.id]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-5xl w-full max-h-[92vh] flex flex-col shadow-[12px_12px_0px_0px_#9333EA] overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-purple-900 text-yellow-300 p-4 sm:p-5 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-300 text-black p-2.5 rounded-2xl border-2 border-black -skew-x-6 shadow-[2px_2px_0px_0px_#000]">
              <GitBranch className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-yellow-300 text-black font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                  DECISION TREE ARCHIVE
                </span>
                <span className="bg-cyan-300 text-black font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                  {totalExploredBranches} / {totalPossibleBranches} OUTCOMES EXPLORED
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-yellow-300 mt-0.5">
                SCENARIO DECISION ARCHIVE
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-white hover:bg-gray-100 p-2 rounded-full border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-transform hover:scale-105"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Exploration Progress Meter Bar */}
        <div className="bg-purple-100 border-b-3 border-black px-5 py-2 flex items-center justify-between gap-4 text-xs font-black">
          <div className="flex items-center gap-2 text-purple-950">
            <Sparkles className="w-4 h-4 text-purple-900" />
            <span>
              Exploration Mastery: {Math.round((totalExploredBranches / totalPossibleBranches) * 100)}%
            </span>
          </div>

          <div className="w-48 h-3.5 bg-white border-2 border-black rounded-full overflow-hidden p-0.5 shadow-[1px_1px_0px_0px_#000]">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 via-cyan-400 to-purple-600 rounded-full transition-all duration-300"
              style={{ width: `${(totalExploredBranches / totalPossibleBranches) * 100}%` }}
            />
          </div>
        </div>

        {/* Content Body */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          {/* Scenario Sidebar List */}
          <div className="w-full md:w-80 bg-amber-50/80 border-b-4 md:border-b-0 md:border-r-4 border-black p-4 overflow-x-auto md:overflow-y-auto space-y-3 flex md:flex-col gap-2 md:gap-0 flex-shrink-0">
            {/* Search and Filter bar */}
            <div className="space-y-2 w-full">
              <div className="bg-white border-2 border-black rounded-xl p-2 flex items-center gap-2 shadow-[2px_2px_0px_0px_#000]">
                <Search className="w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter scenarios..."
                  className="text-xs font-black text-black bg-transparent border-none focus:outline-none w-full"
                />
              </div>

              {/* Chapter filter tabs */}
              <div className="flex items-center gap-1 overflow-x-auto pb-1">
                <button
                  onClick={() => {
                    soundManager.playPop();
                    setSelectedChapterFilter(0);
                  }}
                  className={`px-2 py-0.5 rounded text-[10px] font-black border border-black cursor-pointer ${
                    selectedChapterFilter === 0
                      ? 'bg-purple-900 text-yellow-300'
                      : 'bg-white text-black'
                  }`}
                >
                  All
                </button>
                {[1, 2, 3, 4, 5, 6].map((ch) => (
                  <button
                    key={ch}
                    onClick={() => {
                      soundManager.playPop();
                      setSelectedChapterFilter(ch);
                    }}
                    className={`px-2 py-0.5 rounded text-[10px] font-black border border-black cursor-pointer ${
                      selectedChapterFilter === ch
                        ? 'bg-purple-900 text-yellow-300'
                        : 'bg-white text-black'
                    }`}
                  >
                    Ch{ch}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-[11px] font-black uppercase tracking-wider text-purple-900 hidden md:block mt-1">
              Select Scenario Dilemma
            </p>

            {filteredScenarios.map((sc) => {
              const isSelected = selectedScenarioId === sc.id;
              const exploredCount = sc.choices.filter((c) => exploredChoiceIds.includes(c.id)).length;
              const isFullyExplored = exploredCount === sc.choices.length;

              return (
                <button
                  key={sc.id}
                  onClick={() => {
                    soundManager.playPop();
                    setSelectedScenarioId(sc.id);
                    setSelectedBranchId(null);
                  }}
                  className={`w-full text-left p-3 rounded-2xl border-3 border-black transition-all cursor-pointer flex flex-col gap-1.5 flex-shrink-0 ${
                    isSelected
                      ? 'bg-yellow-300 shadow-[4px_4px_0px_0px_#000] scale-[1.02] ring-2 ring-black'
                      : isFullyExplored
                      ? 'bg-emerald-100 text-black shadow-[2px_2px_0px_0px_#000]'
                      : 'bg-white hover:bg-yellow-100 text-black shadow-[2px_2px_0px_0px_#000]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 w-full">
                    <span className="text-[10px] font-black uppercase bg-purple-900 text-yellow-300 px-1.5 py-0.2 rounded border border-black truncate">
                      Ch {sc.chapterNumber} • {sc.isoClause}
                    </span>
                    <span className="text-[10px] font-black bg-white px-1.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                      {exploredCount}/{sc.choices.length} Paths
                    </span>
                  </div>

                  <h3 className="text-xs font-black text-black leading-snug line-clamp-2">
                    {sc.scenarioTitle}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Scenario Details & Interactive Outcome Simulator */}
          <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-5 bg-white">
            {/* Header / Meta */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black/20 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-yellow-300 text-black font-black text-[10px] px-2.5 py-0.5 rounded border border-black uppercase tracking-wider">
                    {selectedScenario.chapterTitle}
                  </span>
                  <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2.5 py-0.5 rounded border border-black uppercase">
                    {selectedScenario.contextTag}
                  </span>
                </div>
                <h3 className="text-xl font-black text-black mt-1.5">{selectedScenario.scenarioTitle}</h3>
              </div>

              {onJumpToStep && (
                <button
                  onClick={() => {
                    soundManager.playPop();
                    onJumpToStep(selectedScenario.chapterNumber, selectedScenario.stepId);
                    onClose();
                  }}
                  className="bg-cyan-300 hover:bg-cyan-400 text-black font-black text-xs px-3.5 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-105"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>PLAY LIVE STEP IN COMIC</span>
                </button>
              )}
            </div>

            {/* Background Story Setup */}
            <div className="bg-amber-50 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] space-y-1.5">
              <span className="text-[10px] font-black uppercase text-amber-950 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-purple-900" />
                SCENARIO BACKGROUND & SITUATION
              </span>
              <p className="text-xs font-extrabold text-black leading-relaxed">
                {selectedScenario.backgroundStory}
              </p>
            </div>

            {/* Dilemma Question Box */}
            <div className="bg-purple-900 text-yellow-300 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] space-y-1">
              <span className="text-[10px] font-black uppercase text-yellow-400 flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5" />
                DECISION DILEMMA
              </span>
              <p className="text-sm font-black text-yellow-300 leading-snug">
                "{selectedScenario.dilemmaQuestion}"
              </p>
            </div>

            {/* Choice Decision Branches */}
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1.5">
                <GitBranch className="w-4 h-4 text-purple-900" />
                <span>EXPLORE ALTERNATIVE BRANCHES ({selectedScenario.choices.length} OPTIONS)</span>
              </h4>

              <div className="grid grid-cols-1 gap-3">
                {selectedScenario.choices.map((choice, index) => {
                  const isExplored = exploredChoiceIds.includes(choice.id);
                  const isSelectedBranch = selectedBranchId === choice.id;

                  return (
                    <div
                      key={choice.id}
                      className={`border-3 border-black rounded-2xl p-4 transition-all shadow-[4px_4px_0px_0px_#000] space-y-3 ${
                        choice.isCompliant
                          ? 'bg-emerald-50 border-emerald-950'
                          : 'bg-rose-50 border-rose-950'
                      }`}
                    >
                      {/* Branch Top Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-black px-2 py-0.5 rounded border border-black uppercase ${
                              choice.isCompliant
                                ? 'bg-emerald-400 text-black'
                                : 'bg-rose-400 text-black'
                            }`}
                          >
                            {choice.isCompliant ? '✓ ISO COMPLIANT PATH' : '⚠ NON-CONFORMITY RISK'}
                          </span>

                          <span className="bg-white text-black font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                            {choice.clauseReference}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {isExplored && (
                            <span className="bg-yellow-300 text-black font-black text-[10px] px-2 py-0.5 rounded border border-black flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-black" />
                              EXPLORED
                            </span>
                          )}

                          <button
                            onClick={() => handleSimulateChoice(choice)}
                            className={`px-3 py-1.5 rounded-xl border-2 border-black font-black text-xs shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 cursor-pointer transition-transform hover:scale-105 ${
                              isSelectedBranch
                                ? 'bg-purple-900 text-yellow-300'
                                : 'bg-yellow-300 hover:bg-yellow-400 text-black'
                            }`}
                          >
                            <Zap className="w-3.5 h-3.5 fill-current" />
                            <span>{isSelectedBranch ? 'VIEWING OUTCOME' : 'SIMULATE PATH'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Choice Title & Label */}
                      <div>
                        <h5 className="text-xs font-black text-black">
                          Option {String.fromCharCode(65 + index)}: {choice.label}
                        </h5>
                        <p className="text-[11px] font-bold text-gray-700 mt-0.5">
                          {choice.summaryTitle}
                        </p>
                      </div>

                      {/* Revealed Outcome Simulation Details */}
                      {(isSelectedBranch || isExplored) && (
                        <div className="bg-white p-3.5 rounded-xl border-2 border-black space-y-3 animate-in fade-in duration-200">
                          {/* ISO 29151 Explanation */}
                          <div className="space-y-1">
                            <span className="text-[10px] font-black uppercase text-purple-900 flex items-center gap-1">
                              <Award className="w-3.5 h-3.5" />
                              ISO 29151 COMPLIANCE EXPLANATION
                            </span>
                            <p className="text-xs font-extrabold text-black leading-relaxed">
                              {choice.explanation}
                            </p>
                          </div>

                          {/* Real World Risk & Governance */}
                          <div
                            className={`p-2.5 rounded-lg border-2 border-black text-xs font-black ${
                              choice.isCompliant
                                ? 'bg-emerald-100 text-emerald-950'
                                : 'bg-rose-100 text-rose-950'
                            }`}
                          >
                            ⚖ Real World Risk Impact: {choice.realWorldRisk}
                          </div>

                          {/* Simulated Character Reaction Dialogue Bubble */}
                          {choice.reactionDialogue && choice.reactionDialogue.length > 0 && (
                            <div className="bg-amber-100 p-3 rounded-xl border-2 border-black space-y-2">
                              <span className="text-[10px] font-black uppercase text-amber-950 block">
                                💬 COMIC REACTION OUTCOME:
                              </span>
                              {choice.reactionDialogue.map((diag) => (
                                <div key={diag.id} className="flex items-start gap-2.5">
                                  <div className="flex-shrink-0">
                                    <CharacterAvatar
                                      character={diag.character}
                                      emotion={diag.emotion}
                                      size="sm"
                                    />
                                  </div>
                                  <div className="bg-white p-2.5 rounded-xl border-2 border-black text-xs font-extrabold text-black shadow-[2px_2px_0px_0px_#000] flex-1">
                                    "{diag.text}"
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
