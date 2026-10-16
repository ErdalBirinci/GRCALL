import React, { useState } from 'react';
import { COMIC_PRESETS, ComicPreset } from '../data/comicPresets';
import { ComicPanelData, ClauseNumber, Character } from '../types';
import { CHARACTERS } from '../data/charactersAndBadges';
import { CharacterAvatar } from './CharacterAvatar';
import {
  Sparkles,
  Plus,
  Trash2,
  Printer,
  Bookmark,
  Volume2,
  Shuffle,
  Zap,
  LayoutGrid,
  FileText,
  CheckCircle,
  Wrench,
  HelpCircle,
} from 'lucide-react';
import { playComicPop, playSuccessChime, playZapSound } from '../utils/audio';

interface SavedComic {
  id: string;
  title: string;
  clauseRef: string;
  layout: '2-panel' | '3-panel' | '4-panel' | 'hero-splash';
  panels: ComicPanelData[];
  createdAt: string;
}

export const ComicGeneratorView: React.FC = () => {
  const [selectedClause, setSelectedClause] = useState<ClauseNumber | 'All'>('All');
  const [stripTitle, setStripTitle] = useState<string>('Clause 7: Calibration Control Challenge');
  const [clauseRef, setClauseRef] = useState<string>('Clause 7.1.5');
  const [layout, setLayout] = useState<'2-panel' | '3-panel' | '4-panel' | 'hero-splash'>('3-panel');

  // Active strip panels
  const [panels, setPanels] = useState<ComicPanelData[]>(() => COMIC_PRESETS[3].panels);
  
  // Saved user comics library in local state
  const [savedComics, setSavedComics] = useState<SavedComic[]>([]);
  const [activeTab, setActiveTab] = useState<'editor' | 'library'>('editor');

  // AI Scenario Generator modal state
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [aiClause, setAiClause] = useState<ClauseNumber>('7');
  const [aiIndustry, setAiIndustry] = useState<string>('Precision Machining');
  const [aiTone, setAiTone] = useState<'humorous' | 'strict_audit' | 'educational'>('educational');

  // Sound effect triggers for panel SFX
  const triggerSfx = (sfx?: string) => {
    if (!sfx) return;
    if (sfx.includes('ZAP') || sfx.includes('5-WHYS') || sfx.includes('KABOOM')) {
      playZapSound();
    } else if (sfx.includes('PASSED') || sfx.includes('APPROVED') || sfx.includes('VERIFIED')) {
      playSuccessChime();
    } else {
      playComicPop();
    }
  };

  // Load preset strip
  const handleLoadPreset = (preset: ComicPreset) => {
    playComicPop();
    setStripTitle(preset.title);
    setClauseRef(preset.clauseRef);
    setLayout(preset.layout);
    setPanels(JSON.parse(JSON.stringify(preset.panels)));
  };

  // Handle panel text or field edits
  const handleUpdatePanel = (index: number, updated: ComicPanelData) => {
    setPanels((prev) => {
      const copy = [...prev];
      copy[index] = updated;
      return copy;
    });
  };

  // Add panel
  const handleAddPanel = () => {
    if (panels.length >= 6) return;
    playComicPop();
    const newPanel: ComicPanelData = {
      id: `custom_${Date.now()}_${panels.length + 1}`,
      title: `PANEL ${panels.length + 1}: AUDIT ACTION`,
      bgStyle: 'cyan',
      clauseHighlight: `ISO 9001:2015 ${clauseRef}`,
      dialogues: [
        {
          characterId: 'nova',
          text: 'Inspect the evidence and verify conformity against documented procedures!',
          soundEffect: 'CHECK!',
        },
        {
          characterId: 'maya',
          text: 'Verified! All calibration logs are up to date in the QMS register.',
        },
      ],
      keyTakeaway: 'Always verify documented evidence during QMS audits.',
    };
    setPanels((prev) => [...prev, newPanel]);
  };

  // Remove panel
  const handleRemovePanel = (index: number) => {
    if (panels.length <= 1) return;
    playComicPop();
    setPanels((prev) => prev.filter((_, idx) => idx !== index));
  };

  // Save current strip to library
  const handleSaveToLibrary = () => {
    playSuccessChime();
    const newComic: SavedComic = {
      id: `comic_${Date.now()}`,
      title: stripTitle || 'ISO 9001 Comic Strip',
      clauseRef,
      layout,
      panels: JSON.parse(JSON.stringify(panels)),
      createdAt: new Date().toLocaleDateString(),
    };
    setSavedComics((prev) => [newComic, ...prev]);
    alert('Comic Strip saved to your local studio library!');
  };

  // Print comic strip
  const handlePrintComic = () => {
    window.print();
  };

  // Smart Generator - Generate Custom ISO Scenario
  const handleGenerateAiScenario = () => {
    playZapSound();
    setIsAiModalOpen(false);

    const generatedPanels: ComicPanelData[] = [
      {
        id: `gen_1`,
        title: `PANEL 1: INCIDENT AT ${aiIndustry.toUpperCase()}`,
        bgStyle: 'rose',
        clauseHighlight: `ISO 9001:2015 Clause ${aiClause} Audit Observation`,
        dialogues: [
          {
            characterId: 'nova',
            text: `Hold on! We found an unverified process step regarding Clause ${aiClause} in the ${aiIndustry} facility!`,
            soundEffect: 'AUDIT ALERT!',
          },
          {
            characterId: 'victor',
            text: `We were rushing to ship the batch! Can't we sign off on Clause ${aiClause} requirements later?`,
          },
        ],
        keyTakeaway: `Clause ${aiClause} mandates strict compliance before product release to ensure customer satisfaction.`,
      },
      {
        id: `gen_2`,
        title: `PANEL 2: EVIDENCE INSPECTION`,
        bgStyle: 'slate',
        clauseHighlight: `Clause ${aiClause} Documented Information`,
        dialogues: [
          {
            characterId: 'sarah',
            text: 'Let us inspect the documented records and risk assessments for this operation.',
            soundEffect: 'INSPECT!',
          },
          {
            characterId: 'maya',
            text: 'Here are the verified inspection logs and FMEA risk mitigation forms!',
          },
        ],
        keyTakeaway: 'Documented evidence must be retained to demonstrate QMS process effectiveness.',
      },
      {
        id: `gen_3`,
        title: `PANEL 3: CONFORMITY RESTORED`,
        bgStyle: 'emerald',
        clauseHighlight: `Clause ${aiClause} Conformity Verified`,
        dialogues: [
          {
            characterId: 'nova',
            text: 'Corrective action implemented! Product meets all customer and regulatory requirements!',
            soundEffect: 'PASSED!',
          },
        ],
        keyTakeaway: `Robust implementation of Clause ${aiClause} protects quality and prevents non-conformities.`,
      },
    ];

    setStripTitle(`Clause ${aiClause}: ${aiIndustry} ISO Challenge`);
    setClauseRef(`Clause ${aiClause}`);
    setLayout('3-panel');
    setPanels(generatedPanels);
  };

  // Filtered presets by selected clause
  const filteredPresets = COMIC_PRESETS.filter(
    (p) => selectedClause === 'All' || p.clause === selectedClause
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-8 print:p-0">
      {/* Header Banner */}
      <div className="bg-yellow-400 p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] print:hidden space-y-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="inline-block bg-black text-amber-300 font-mono font-black text-xs uppercase px-3 py-1 rounded-md border border-black mb-2">
              STUDIO CREATIVE UTILITY • ISO 9001 COMIC BUILDER
            </div>
            <h2 className="text-2xl md:text-4xl font-black text-black tracking-tight uppercase leading-none">
              DYNAMIC COMIC GENERATOR
            </h2>
            <p className="text-sm md:text-base font-bold text-gray-900 mt-1">
              Create, edit, and render high-contrast ISO 9001 comic strips with customizable characters, speech bubbles, backgrounds, and sound effects!
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setIsAiModalOpen(true)}
              className="px-4 py-2.5 bg-rose-400 hover:bg-rose-300 text-black font-black text-xs uppercase rounded-2xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105 flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Smart ISO Scenario</span>
            </button>

            <button
              onClick={handleSaveToLibrary}
              className="px-4 py-2.5 bg-cyan-300 hover:bg-cyan-200 text-black font-black text-xs uppercase rounded-2xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105 flex items-center gap-1.5"
            >
              <Bookmark className="w-4 h-4 text-black" />
              <span>Save Strip</span>
            </button>

            <button
              onClick={handlePrintComic}
              className="px-4 py-2.5 bg-black text-yellow-300 font-black text-xs uppercase rounded-2xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] transition-transform hover:scale-105 flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Export PDF</span>
            </button>
          </div>
        </div>

        {/* View Mode Tabs: Studio Editor vs Saved Library */}
        <div className="flex items-center gap-2 pt-2 border-t-2 border-black">
          <button
            onClick={() => setActiveTab('editor')}
            className={`px-4 py-1.5 rounded-xl font-black text-xs uppercase border-2 border-black transition-all ${
              activeTab === 'editor'
                ? 'bg-black text-yellow-300 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]'
                : 'bg-white text-gray-800 hover:bg-amber-100'
            }`}
          >
            🎨 Comic Studio Editor
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`px-4 py-1.5 rounded-xl font-black text-xs uppercase border-2 border-black transition-all ${
              activeTab === 'library'
                ? 'bg-black text-yellow-300 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]'
                : 'bg-white text-gray-800 hover:bg-amber-100'
            }`}
          >
            📚 Studio Library ({savedComics.length})
          </button>
        </div>
      </div>

      {activeTab === 'library' ? (
        /* Saved Comics Library */
        <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <h3 className="font-black text-xl text-black uppercase flex items-center gap-2">
            <span>📚</span> SAVED ISO COMIC STRIPS GALLERY
          </h3>
          {savedComics.length === 0 ? (
            <div className="text-center py-12 text-gray-600 font-bold space-y-2">
              <p className="text-lg">No saved comic strips in your studio library yet!</p>
              <p className="text-xs">
                Build a comic in the Studio Editor and click <span className="underline font-black">Save Strip</span> to store it here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {savedComics.map((comic) => (
                <div
                  key={comic.id}
                  className="bg-amber-50 p-5 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3"
                >
                  <div className="flex items-center justify-between border-b-2 border-black pb-2">
                    <div>
                      <h4 className="font-black text-base text-black uppercase">{comic.title}</h4>
                      <span className="font-mono text-[10px] bg-black text-yellow-300 font-bold px-2 py-0.5 rounded">
                        {comic.clauseRef}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-600">{comic.createdAt}</span>
                  </div>

                  <p className="text-xs font-semibold text-gray-800">
                    {comic.panels.length} Comic Panels • Layout: {comic.layout}
                  </p>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => {
                        setStripTitle(comic.title);
                        setClauseRef(comic.clauseRef);
                        setLayout(comic.layout);
                        setPanels(comic.panels);
                        setActiveTab('editor');
                        playComicPop();
                      }}
                      className="px-3 py-1.5 bg-amber-400 text-black font-black text-xs uppercase rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:scale-105"
                    >
                      Load in Editor
                    </button>
                    <button
                      onClick={() => {
                        setSavedComics((prev) => prev.filter((c) => c.id !== comic.id));
                        playComicPop();
                      }}
                      className="px-3 py-1.5 bg-rose-400 text-black font-black text-xs uppercase rounded-xl border-2 border-black hover:bg-rose-500"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Comic Studio Editor */
        <div className="space-y-8">
          {/* Preset Selector Bar */}
          <div className="bg-white p-5 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4 print:hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b-2 border-black pb-3">
              <h3 className="font-black text-sm uppercase text-black flex items-center gap-2">
                <span>⚡</span> LOAD ISO 9001 CLAUSE PRESETS:
              </h3>

              {/* Clause Filter Buttons */}
              <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
                {['All', '4', '5', '6', '7', '8', '9', '10'].map((cl) => (
                  <button
                    key={cl}
                    onClick={() => {
                      setSelectedClause(cl as ClauseNumber | 'All');
                      playComicPop();
                    }}
                    className={`px-2.5 py-1 rounded-lg font-black text-xs transition-all ${
                      selectedClause === cl
                        ? 'bg-black text-amber-300 border border-black'
                        : 'bg-slate-100 text-gray-700 hover:bg-slate-200'
                    }`}
                  >
                    {cl === 'All' ? 'All Clauses' : `Clause ${cl}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Presets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {filteredPresets.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleLoadPreset(preset)}
                  className="p-3 bg-amber-50 hover:bg-amber-200 rounded-2xl border-2 border-black text-left transition-all hover:scale-102 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] bg-black text-yellow-300 font-bold px-1.5 py-0.5 rounded">
                      {preset.clauseRef}
                    </span>
                    <span className="text-[10px] font-bold text-gray-600 uppercase">
                      {preset.layout}
                    </span>
                  </div>
                  <p className="font-black text-xs text-black leading-snug">{preset.title}</p>
                  <p className="text-[10px] text-gray-700 line-clamp-2">{preset.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Configuration Toolbar */}
          <div className="bg-white p-6 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] print:hidden space-y-4">
            <h3 className="font-black text-sm uppercase text-black flex items-center gap-2">
              <span>🛠️</span> STRIP SETTINGS & LAYOUT CONTROL:
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-black uppercase text-black mb-1">
                  Comic Strip Title:
                </label>
                <input
                  type="text"
                  value={stripTitle}
                  onChange={(e) => setStripTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-amber-50 rounded-xl border-2 border-black font-bold text-xs md:text-sm text-black focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-black mb-1">
                  Clause Reference:
                </label>
                <input
                  type="text"
                  value={clauseRef}
                  onChange={(e) => setClauseRef(e.target.value)}
                  className="w-full px-3 py-2 bg-amber-50 rounded-xl border-2 border-black font-bold text-xs md:text-sm text-black focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-black mb-1">
                  Strip Format:
                </label>
                <select
                  value={layout}
                  onChange={(e) => setLayout(e.target.value as any)}
                  className="w-full px-3 py-2 bg-amber-50 rounded-xl border-2 border-black font-bold text-xs md:text-sm text-black focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <option value="2-panel">🎬 2-Panel Quick Strip</option>
                  <option value="3-panel">📜 3-Panel Classic Storyboard</option>
                  <option value="4-panel">📐 4-Panel Audit Grid</option>
                  <option value="hero-splash">💥 1-Panel Hero Splash</option>
                </select>
              </div>
            </div>
          </div>

          {/* Visual Comic Strip Canvas (RENDERED STRIP) */}
          <div className="bg-amber-300 p-6 md:p-8 rounded-3xl border-8 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] space-y-6 print:bg-white print:border-4 print:shadow-none print:p-4">
            {/* Comic Banner Header */}
            <div className="bg-black text-amber-300 p-4 rounded-2xl border-3 border-black flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <div className="inline-block bg-yellow-400 text-black font-black text-[10px] uppercase px-2 py-0.5 rounded border border-black mb-1">
                  OFFICIAL TITAN DYNAMICS QMS COMIC STRIP
                </div>
                <h3 className="text-xl md:text-2xl font-black uppercase text-white tracking-tight">
                  {stripTitle}
                </h3>
              </div>
              <span className="font-mono text-xs bg-amber-400 text-black font-black px-3 py-1 rounded-xl border-2 border-black">
                REF: {clauseRef}
              </span>
            </div>

            {/* Rendered Panels Grid */}
            <div
              className={`grid gap-6 ${
                layout === 'hero-splash'
                  ? 'grid-cols-1'
                  : layout === '2-panel'
                  ? 'grid-cols-1 md:grid-cols-2'
                  : layout === '4-panel'
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-3'
              }`}
            >
              {panels.map((panel, pIdx) => {
                const bgStyles = {
                  yellow: 'bg-amber-200 border-black',
                  cyan: 'bg-cyan-200 border-black',
                  rose: 'bg-rose-200 border-black',
                  slate: 'bg-slate-200 border-black',
                  emerald: 'bg-emerald-200 border-black',
                }[panel.bgStyle || 'yellow'];

                return (
                  <div
                    key={panel.id || pIdx}
                    className={`relative p-5 rounded-2xl border-4 ${bgStyles} shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4 flex flex-col justify-between`}
                  >
                    {/* Panel Header */}
                    <div className="flex items-center justify-between border-b-2 border-black pb-2">
                      <span className="font-mono text-xs font-black bg-black text-yellow-300 px-2 py-0.5 rounded border border-black">
                        {panel.title || `PANEL ${pIdx + 1}`}
                      </span>

                      {/* Remove panel button (hidden in print) */}
                      <button
                        onClick={() => handleRemovePanel(pIdx)}
                        className="p-1 bg-rose-400 hover:bg-rose-500 rounded border border-black text-black print:hidden"
                        title="Remove panel"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Dialogues */}
                    <div className="space-y-4 flex-1">
                      {panel.dialogues.map((dlg, dIdx) => {
                        const isRight = dIdx % 2 === 1;
                        return (
                          <div
                            key={dIdx}
                            className={`flex flex-col sm:flex-row items-start gap-3 ${
                              isRight ? 'sm:flex-row-reverse' : ''
                            }`}
                          >
                            <CharacterAvatar characterId={dlg.characterId} size="md" showLabel />

                            <div className="relative flex-1 w-full">
                              {/* Action Tag SFX */}
                              {dlg.soundEffect && (
                                <button
                                  onClick={() => triggerSfx(dlg.soundEffect)}
                                  className={`absolute -top-3.5 ${
                                    isRight ? '-left-2 rotate-[-6deg]' : '-right-2 rotate-[6deg]'
                                  } z-10 bg-rose-500 text-yellow-300 font-black text-[10px] uppercase px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform`}
                                >
                                  💥 {dlg.soundEffect}
                                </button>
                              )}

                              <div className="relative p-3.5 rounded-2xl border-3 border-black bg-white text-black font-medium text-xs md:text-sm leading-relaxed shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                                <p>{dlg.text}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Clause Highlight & Takeaway */}
                    <div className="space-y-2 pt-2 border-t-2 border-black/40">
                      {panel.clauseHighlight && (
                        <div className="bg-black text-yellow-300 font-mono text-[10px] font-bold p-2 rounded-lg border border-black">
                          ⚡ {panel.clauseHighlight}
                        </div>
                      )}
                      {panel.keyTakeaway && (
                        <div className="bg-white/90 p-2.5 rounded-xl border-2 border-black text-[11px] font-bold text-black">
                          💡 <span className="underline">Lesson:</span> {panel.keyTakeaway}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add Panel Control */}
            <div className="flex justify-center print:hidden">
              <button
                onClick={handleAddPanel}
                className="px-6 py-2.5 bg-black text-yellow-300 font-black text-xs uppercase rounded-2xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] hover:scale-105 transition-transform flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add Panel to Strip</span>
              </button>
            </div>
          </div>

          {/* Interactive Panel Editor Form Controls */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6 print:hidden">
            <h3 className="font-black text-lg text-black uppercase flex items-center gap-2">
              <span>✏️</span> EDIT DIALOGUE & PANEL CONTENT
            </h3>

            <div className="space-y-6">
              {panels.map((panel, pIdx) => (
                <div
                  key={panel.id || pIdx}
                  className="bg-amber-50 p-5 rounded-2xl border-3 border-black space-y-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="flex items-center justify-between border-b-2 border-black pb-2">
                    <h4 className="font-black text-sm text-black uppercase">
                      Panel {pIdx + 1} Settings
                    </h4>
                    <select
                      value={panel.bgStyle || 'yellow'}
                      onChange={(e) =>
                        handleUpdatePanel(pIdx, {
                          ...panel,
                          bgStyle: e.target.value as any,
                        })
                      }
                      className="px-2 py-1 bg-white rounded-lg border border-black font-bold text-xs text-black"
                    >
                      <option value="yellow">Amber Shop Floor</option>
                      <option value="cyan">Cyan Boardroom</option>
                      <option value="rose">Rose Receiving</option>
                      <option value="slate">Slate Lab</option>
                      <option value="emerald">Emerald Audit</option>
                    </select>
                  </div>

                  {/* Panel Title & Highlight */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-black">
                        Panel Header:
                      </label>
                      <input
                        type="text"
                        value={panel.title || ''}
                        onChange={(e) =>
                          handleUpdatePanel(pIdx, { ...panel, title: e.target.value })
                        }
                        className="w-full px-2.5 py-1 bg-white rounded-lg border border-black font-bold text-xs text-black"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase text-black">
                        Clause Highlight Banner:
                      </label>
                      <input
                        type="text"
                        value={panel.clauseHighlight || ''}
                        onChange={(e) =>
                          handleUpdatePanel(pIdx, { ...panel, clauseHighlight: e.target.value })
                        }
                        className="w-full px-2.5 py-1 bg-white rounded-lg border border-black font-bold text-xs text-black"
                      />
                    </div>
                  </div>

                  {/* Dialogues List */}
                  <div className="space-y-3 pt-2">
                    {panel.dialogues.map((dlg, dIdx) => (
                      <div
                        key={dIdx}
                        className="bg-white p-3 rounded-xl border-2 border-black space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded">
                              Speaker {dIdx + 1}
                            </span>
                            <select
                              value={dlg.characterId}
                              onChange={(e) => {
                                const newDialogues = [...panel.dialogues];
                                newDialogues[dIdx] = {
                                  ...newDialogues[dIdx],
                                  characterId: e.target.value,
                                };
                                handleUpdatePanel(pIdx, { ...panel, dialogues: newDialogues });
                              }}
                              className="px-2 py-1 bg-amber-50 rounded border border-black font-bold text-xs text-black"
                            >
                              {Object.values(CHARACTERS).map((c) => (
                                <option key={c.id} value={c.id}>
                                  {c.name} ({c.role.split(' ')[0]})
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Sound effect tag */}
                          <div className="flex items-center gap-1">
                            <label className="text-[10px] font-black uppercase text-gray-700">
                              SFX:
                            </label>
                            <input
                              type="text"
                              value={dlg.soundEffect || ''}
                              onChange={(e) => {
                                const newDialogues = [...panel.dialogues];
                                newDialogues[dIdx] = {
                                  ...newDialogues[dIdx],
                                  soundEffect: e.target.value,
                                };
                                handleUpdatePanel(pIdx, { ...panel, dialogues: newDialogues });
                              }}
                              placeholder="e.g. POW!"
                              className="w-24 px-2 py-0.5 bg-rose-50 rounded border border-black font-black text-xs text-black"
                            />
                          </div>
                        </div>

                        {/* Text Content */}
                        <textarea
                          rows={2}
                          value={dlg.text}
                          onChange={(e) => {
                            const newDialogues = [...panel.dialogues];
                            newDialogues[dIdx] = {
                              ...newDialogues[dIdx],
                              text: e.target.value,
                            };
                            handleUpdatePanel(pIdx, { ...panel, dialogues: newDialogues });
                          }}
                          className="w-full px-3 py-1.5 bg-amber-50 rounded-lg border border-black font-medium text-xs text-black focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Lesson Takeaway */}
                  <div>
                    <label className="block text-[10px] font-black uppercase text-black mb-1">
                      Comic Lesson / Takeaway:
                    </label>
                    <input
                      type="text"
                      value={panel.keyTakeaway || ''}
                      onChange={(e) =>
                        handleUpdatePanel(pIdx, { ...panel, keyTakeaway: e.target.value })
                      }
                      className="w-full px-3 py-1.5 bg-white rounded-lg border border-black font-bold text-xs text-black"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AI ISO Scenario Generator Modal */}
      {isAiModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-yellow-400 w-full max-w-lg rounded-3xl border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] p-6 space-y-5">
            <div className="flex items-center justify-between border-b-3 border-black pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-black" />
                <h3 className="font-black text-xl text-black uppercase">
                  SMART ISO SCENARIO GENERATOR
                </h3>
              </div>
              <button
                onClick={() => setIsAiModalOpen(false)}
                className="px-2 py-1 bg-black text-yellow-300 font-bold rounded-lg border border-black"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-black uppercase text-black mb-1">
                  Target ISO 9001 Clause:
                </label>
                <select
                  value={aiClause}
                  onChange={(e) => setAiClause(e.target.value as ClauseNumber)}
                  className="w-full px-3 py-2 bg-white rounded-xl border-2 border-black font-bold text-sm text-black"
                >
                  <option value="4">Clause 4: Context of Organization</option>
                  <option value="5">Clause 5: Leadership & Policy</option>
                  <option value="6">Clause 6: Planning & Risk</option>
                  <option value="7">Clause 7: Support & Calibration</option>
                  <option value="8">Clause 8: Operational Control & Design</option>
                  <option value="9">Clause 9: Performance & Internal Audit</option>
                  <option value="10">Clause 10: Improvement & CAPA</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-black mb-1">
                  Industry / Department Setting:
                </label>
                <select
                  value={aiIndustry}
                  onChange={(e) => setAiIndustry(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-xl border-2 border-black font-bold text-sm text-black"
                >
                  <option value="Precision Machining">Precision Machining & Aerospace</option>
                  <option value="Medical Device Cleanroom">Medical Device Cleanroom</option>
                  <option value="Automotive Assembly">Automotive Assembly Line</option>
                  <option value="Chemical & Materials Processing">Chemical & Materials Processing</option>
                  <option value="Electronics Hardware R&D">Electronics Hardware R&D</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-black mb-1">
                  Scenario Tone:
                </label>
                <select
                  value={aiTone}
                  onChange={(e) => setAiTone(e.target.value as any)}
                  className="w-full px-3 py-2 bg-white rounded-xl border-2 border-black font-bold text-sm text-black"
                >
                  <option value="educational">Educational & Action-Oriented</option>
                  <option value="humorous">Humorous Shop-Floor Drama</option>
                  <option value="strict_audit">Strict ISO Lead Audit Inspection</option>
                </select>
              </div>

              <button
                onClick={handleGenerateAiScenario}
                className="w-full py-3 bg-black text-yellow-300 font-black text-xs uppercase tracking-wider rounded-2xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Dynamic ISO Comic Strip</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
