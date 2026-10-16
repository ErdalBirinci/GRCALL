import React, { useState } from 'react';
import { Plus, Trash2, Printer, CheckCircle, Lightbulb, Zap } from 'lucide-react';
import { playComicPop, playSuccessChime } from '../utils/audio';

interface FishboneItem {
  id: string;
  category: 'Manpower' | 'Machine' | 'Method' | 'Material' | 'Measurement' | 'Milieu';
  text: string;
  whysCount: number;
  isRootCause: boolean;
}

const INITIAL_ITEMS: FishboneItem[] = [
  { id: 'fb_1', category: 'Manpower', text: 'Operator lacked calibration SOP training', whysCount: 3, isRootCause: false },
  { id: 'fb_2', category: 'Machine', text: 'Caliper digital display drift due to battery low voltage', whysCount: 4, isRootCause: false },
  { id: 'fb_3', category: 'Method', text: 'No mandatory pre-use zero verification step in work instruction', whysCount: 5, isRootCause: true },
  { id: 'fb_4', category: 'Material', text: 'Stainless steel batch thermal expansion not compensated', whysCount: 2, isRootCause: false },
  { id: 'fb_5', category: 'Measurement', text: 'Calibration sticker illegible & past due date by 14 days', whysCount: 5, isRootCause: true },
  { id: 'fb_6', category: 'Milieu', text: 'Ambient inspection room temperature fluctuated +8°C', whysCount: 3, isRootCause: false },
];

export const FishboneBuilder: React.FC = () => {
  const [problemStatement, setProblemStatement] = useState<string>(
    'CNC Turbine Blade Shaft Diameter Out-Of-Tolerance Defect (Non-Conformity NC-2026-88)'
  );
  const [items, setItems] = useState<FishboneItem[]>(INITIAL_ITEMS);
  const [newItemCategory, setNewItemCategory] = useState<FishboneItem['category']>('Method');
  const [newItemText, setNewItemText] = useState<string>('');
  const [selectedRootCauseId, setSelectedRootCauseId] = useState<string | null>('fb_3');

  const categories: FishboneItem['category'][] = [
    'Manpower',
    'Machine',
    'Method',
    'Material',
    'Measurement',
    'Milieu',
  ];

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    playComicPop();

    const newItem: FishboneItem = {
      id: `fb_${Date.now()}`,
      category: newItemCategory,
      text: newItemText.trim(),
      whysCount: 1,
      isRootCause: false,
    };

    setItems((prev) => [...prev, newItem]);
    setNewItemText('');
  };

  const handleDeleteItem = (id: string) => {
    playComicPop();
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleRootCause = (id: string) => {
    playSuccessChime();
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isRootCause: !item.isRootCause } : item
      )
    );
    setSelectedRootCauseId(id);
  };

  const handlePrint = () => {
    playComicPop();
    window.print();
  };

  return (
    <div className="bg-white border-4 border-black rounded-2xl p-5 md:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-3 border-black pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-rose-500 text-white font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              ISHIKAWA 6-M DIAGRAM BUILDER
            </span>
            <span className="bg-black text-yellow-300 font-mono font-black text-xs px-2.5 py-0.5 rounded border border-black">
              Clause 10.2 CAPA
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-black tracking-tight uppercase">
            VISUAL FISHBONE ROOT CAUSE DIAGRAM
          </h3>
        </div>

        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-yellow-400 hover:bg-yellow-300 rounded-xl border-3 border-black font-black text-xs text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 self-start transition-transform hover:scale-105"
        >
          <Printer className="w-4 h-4 text-black" />
          <span>Export / Print Diagram</span>
        </button>
      </div>

      {/* Problem Statement Input */}
      <div className="bg-rose-50 border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
        <label className="font-black text-xs text-rose-900 uppercase tracking-widest block mb-1">
          DEFECT / PROBLEM STATEMENT (FISH HEAD):
        </label>
        <input
          type="text"
          value={problemStatement}
          onChange={(e) => setProblemStatement(e.target.value)}
          className="w-full bg-white border-2 border-black rounded-lg px-3 py-2 font-black text-sm text-black focus:outline-none focus:ring-2 focus:ring-rose-400"
        />
      </div>

      {/* Visual Fishbone Spine Diagram Canvas */}
      <div className="bg-amber-50 border-4 border-black rounded-xl p-4 md:p-6 overflow-x-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="min-w-[700px] flex items-center relative">
          {/* Main Horizontal Spine */}
          <div className="absolute top-1/2 left-0 right-32 h-2 bg-black transform -translate-y-1/2 z-0" />
          {/* Arrow head pointing to Problem Box */}
          <div className="absolute right-32 top-1/2 transform -translate-y-1/2 -translate-x-1 border-y-8 border-y-transparent border-l-[16px] border-l-black z-10" />

          {/* Problem Box (Fish Head) */}
          <div className="ml-auto bg-rose-400 border-4 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-48 z-10 text-center">
            <span className="font-black text-[10px] text-rose-950 uppercase block">PROBLEM</span>
            <p className="font-black text-xs text-black line-clamp-3 leading-tight mt-1">
              {problemStatement}
            </p>
          </div>

          {/* 6 Category Bones Grid */}
          <div className="absolute inset-0 right-36 grid grid-cols-3 gap-6 py-2 z-10 pointer-events-none">
            {categories.map((cat, idx) => {
              const catItems = items.filter((i) => i.category === cat);
              const isTop = idx % 2 === 0;

              return (
                <div
                  key={cat}
                  className={`pointer-events-auto bg-white/90 border-2 border-black rounded-lg p-2.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between ${
                    isTop ? 'mb-auto' : 'mt-auto'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-black/30 pb-1 mb-1.5">
                    <span className="font-black text-xs uppercase text-black font-mono bg-yellow-300 px-1.5 py-0.5 rounded border border-black">
                      {cat}
                    </span>
                    <span className="text-[10px] font-bold text-gray-500">
                      {catItems.length} factors
                    </span>
                  </div>

                  <div className="space-y-1 max-h-32 overflow-y-auto">
                    {catItems.map((item) => (
                      <div
                        key={item.id}
                        className={`p-1.5 rounded border text-[11px] font-bold flex items-center justify-between gap-1 ${
                          item.isRootCause
                            ? 'bg-rose-200 border-black text-rose-950 font-black'
                            : 'bg-amber-50 border-black/40 text-black'
                        }`}
                      >
                        <span className="line-clamp-2 leading-tight">
                          {item.isRootCause && '⚡ '}
                          {item.text}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => handleToggleRootCause(item.id)}
                            className="p-0.5 hover:bg-black/10 rounded"
                            title={item.isRootCause ? 'Unmark Root Cause' : 'Mark as Primary Root Cause'}
                          >
                            <Zap className={`w-3 h-3 ${item.isRootCause ? 'text-rose-600 fill-rose-600' : 'text-gray-400'}`} />
                          </button>
                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            className="p-0.5 hover:bg-rose-200 rounded text-rose-700"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {catItems.length === 0 && (
                      <span className="text-[10px] italic text-gray-400 block text-center py-1">
                        No factors added
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add New Factor Control */}
      <form onSubmit={handleAddItem} className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col sm:flex-row gap-3">
        <select
          value={newItemCategory}
          onChange={(e) => setNewItemCategory(e.target.value as any)}
          className="bg-amber-100 border-2 border-black rounded-lg px-3 py-2 font-black text-xs text-black focus:outline-none"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c} Category
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Enter potential cause factor (e.g., Uncalibrated gauge, no SOP)..."
          value={newItemText}
          onChange={(e) => setNewItemText(e.target.value)}
          className="flex-1 bg-amber-50 border-2 border-black rounded-lg px-3 py-2 font-bold text-xs text-black focus:outline-none"
        />

        <button
          type="submit"
          className="px-4 py-2 bg-emerald-400 hover:bg-emerald-300 border-2 border-black rounded-lg font-black text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-1 transition-transform hover:scale-105"
        >
          <Plus className="w-4 h-4 text-black" />
          <span>Add Factor</span>
        </button>
      </form>
    </div>
  );
};
