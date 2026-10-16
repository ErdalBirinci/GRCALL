import React, { useState } from 'react';
import { HERO_ARCHIVE_DATA } from '../data/heroArchiveData';
import { HeroArchiveItem, IsoProTip } from '../types';
import { HeroAvatar, CHARACTERS_INFO } from './HeroAvatar';
import { BookOpen, Search, Sparkles, AlertTriangle, ArrowRight, CheckCircle2, ShieldCheck, Layers, Copy, Check } from 'lucide-react';

export const HeroArchiveViewer: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<HeroArchiveItem>(HERO_ARCHIVE_DATA[0]);
  const [copiedFormula, setCopiedFormula] = useState<string | null>(null);

  const categories = ['All', 'Governance', 'Planning', 'Support', 'Operations', 'Assurance'];

  const filteredItems = HERO_ARCHIVE_DATA.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery =
      searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.clauseRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.keyTakeaways.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.isoProTips.some((p) => p.tip.toLowerCase().includes(searchQuery.toLowerCase()) || p.trapToAvoid.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesQuery;
  });

  const handleCopyFormula = (formula: string) => {
    navigator.clipboard.writeText(formula);
    setCopiedFormula(formula);
    setTimeout(() => setCopiedFormula(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Archive Header Banner */}
      <div className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 border-4 border-black rounded-2xl p-6 shadow-pop relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-400 p-3.5 rounded-2xl border-2 border-white shadow-[2px_2px_0px_0px_#000] shrink-0">
              <BookOpen className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-black text-yellow-400 border border-black text-[10px] font-black px-2 py-0.5 rounded uppercase">
                  Service Hero Vault
                </span>
                <span className="text-xs font-black text-black/70">ISO 20000-1 Quick Reference</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-black leading-tight">
                Service Hero Knowledge Archive
              </h2>
              <p className="text-xs md:text-sm font-bold text-black/80 mt-1">
                Essential ISO takeaways, interactive process diagrams, and auditor pro-tips collected across the simulation.
              </p>
            </div>
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-5 h-5 absolute left-3 top-3 text-black" />
            <input
              type="text"
              placeholder="Search archive, tips, or diagrams..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border-3 border-black rounded-xl text-xs md:text-sm font-bold text-black placeholder-gray-500 shadow-pop-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-4 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl border-2 font-black text-xs whitespace-nowrap transition-all shadow-[2px_2px_0px_0px_#000] ${
                selectedCategory === cat
                  ? 'bg-black text-yellow-400 border-black scale-105'
                  : 'bg-white text-black border-black hover:bg-yellow-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Archive Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Archive Topic Selector Cards */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="font-black text-xs uppercase tracking-wider text-black flex items-center gap-2">
            <Layers className="w-4 h-4 text-black" />
            <span>Archive Modules ({filteredItems.length})</span>
          </h3>

          <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
            {filteredItems.length === 0 ? (
              <div className="bg-white border-3 border-black p-4 rounded-xl text-center text-xs font-bold text-gray-500">
                No archive topics match your search criteria.
              </div>
            ) : (
              filteredItems.map((item) => {
                const isActive = item.id === activeItem.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveItem(item)}
                    className={`w-full text-left p-3.5 rounded-xl border-3 transition-all flex flex-col justify-between gap-2 shadow-pop-sm ${
                      isActive
                        ? 'bg-yellow-300 border-black ring-2 ring-black scale-[1.02]'
                        : 'bg-white hover:bg-yellow-50 border-black hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black px-2 py-0.5 rounded bg-black text-yellow-400 border border-black uppercase">
                        {item.clauseRef}
                      </span>
                      <span className="text-[10px] font-bold text-gray-600 bg-gray-100 border border-gray-300 px-2 py-0.5 rounded-md">
                        {item.category}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-xs md:text-sm text-black leading-snug">
                      {item.title}
                    </h4>

                    <div className="flex items-center justify-between text-[11px] font-bold text-gray-700 pt-1 border-t border-gray-200">
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-600" />
                        {item.isoProTips.length} Pro-Tips
                      </span>
                      <span className="text-black font-black flex items-center gap-1">
                        View <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Detailed Hero Archive Record */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-pop bg-dots space-y-6">
            {/* Title & Clause Badge */}
            <div className="border-b-3 border-black pb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-yellow-400 border-2 border-black font-black text-xs px-2.5 py-0.5 rounded-md text-black uppercase shadow-[2px_2px_0px_0px_#000]">
                    {activeItem.clauseRef}
                  </span>
                  <span className="bg-slate-900 text-white border border-black text-xs font-black px-2.5 py-0.5 rounded-md uppercase">
                    {activeItem.category}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-black">{activeItem.title}</h3>
              </div>

              {/* Formula Button */}
              <button
                onClick={() => handleCopyFormula(activeItem.quickReferenceFormula)}
                className="bg-cyan-100 hover:bg-cyan-200 text-cyan-900 font-extrabold text-xs border-2 border-black px-3 py-2 rounded-xl shadow-pop-sm transition-transform active:translate-y-0.5 flex items-center gap-1.5 shrink-0"
              >
                {copiedFormula === activeItem.quickReferenceFormula ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Copied Formula!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-cyan-800" />
                    <span>Copy Quick Formula</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Reference Formula Box */}
            <div className="bg-slate-900 border-3 border-black p-4 rounded-xl text-yellow-300 shadow-pop-sm">
              <span className="text-[10px] font-black uppercase text-slate-400 block mb-1">
                ⚡ Quick Reference Formula / Core Rule:
              </span>
              <p className="font-mono text-xs md:text-sm font-bold leading-relaxed">
                {activeItem.quickReferenceFormula}
              </p>
            </div>

            {/* Key Takeaways Section */}
            <div className="bg-emerald-50 border-3 border-black p-5 rounded-2xl shadow-pop-sm space-y-3">
              <h4 className="font-black text-sm text-black uppercase flex items-center gap-2 border-b-2 border-black pb-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                <span>Executive Key Takeaways</span>
              </h4>
              <ul className="space-y-2">
                {activeItem.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm font-bold text-gray-900 bg-white p-3 rounded-xl border-2 border-black">
                    <span className="bg-emerald-400 border border-black text-black font-black text-xs w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Summary Process Diagram Visualizer */}
            <div className="bg-slate-900 border-3 border-black p-5 rounded-2xl shadow-pop-sm text-white space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                <h4 className="font-black text-xs md:text-sm text-yellow-400 uppercase tracking-wide flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-yellow-400" />
                  <span>Summary Diagram: {activeItem.diagramTitle}</span>
                </h4>
                <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                  {activeItem.diagramType}
                </span>
              </div>

              {/* Diagram Node Flow Box */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {activeItem.diagramNodes.map((node, index) => (
                  <div
                    key={node.id}
                    className="bg-slate-800 border-2 border-slate-700 p-3.5 rounded-xl relative hover:border-yellow-400 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-black text-cyan-400 uppercase">
                        Step 0{index + 1}
                      </span>
                      {node.type && (
                        <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-yellow-300">
                          {node.type}
                        </span>
                      )}
                    </div>
                    <div className="font-black text-xs md:text-sm text-white">{node.label}</div>
                    {node.subtext && (
                      <div className="text-[11px] font-medium text-slate-300 mt-0.5">{node.subtext}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* ISO Pro-Tips & Non-Conformity Traps */}
            <div className="space-y-3 pt-2">
              <h4 className="font-black text-sm text-black uppercase flex items-center gap-2 border-b-2 border-black pb-2">
                <Sparkles className="w-5 h-5 text-amber-600" />
                <span>Service Hero 'ISO Pro-Tips' & Auditor Traps</span>
              </h4>

              <div className="grid grid-cols-1 gap-4">
                {activeItem.isoProTips.map((proTip: IsoProTip, idx: number) => {
                  const character = CHARACTERS_INFO[proTip.hero];
                  return (
                    <div
                      key={idx}
                      className="bg-amber-50 border-3 border-black p-4 rounded-2xl shadow-pop-sm flex flex-col md:flex-row items-start gap-4"
                    >
                      <div className="flex items-center md:flex-col shrink-0 gap-2">
                        <HeroAvatar characterId={proTip.hero} size="md" />
                        <div>
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded border border-black block text-center ${character.badgeBg}`}>
                            {character.name}
                          </span>
                          <span className="text-[9px] font-bold text-gray-600 block text-center mt-0.5">
                            {character.role}
                          </span>
                        </div>
                      </div>

                      <div className="flex-1 space-y-2 w-full">
                        <div className="bg-white border-2 border-black p-3 rounded-xl">
                          <span className="text-[10px] font-black text-amber-800 uppercase block mb-1">
                            💡 HERO AUDIT TIP:
                          </span>
                          <p className="text-xs md:text-sm font-bold text-black leading-relaxed">
                            "{proTip.tip}"
                          </p>
                        </div>

                        <div className="bg-red-100 border-2 border-red-600 p-2.5 rounded-xl text-red-950 text-xs font-bold flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                          <span>
                            <strong>Non-Conformity Trap:</strong> {proTip.trapToAvoid}
                          </span>
                        </div>
                      </div>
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
