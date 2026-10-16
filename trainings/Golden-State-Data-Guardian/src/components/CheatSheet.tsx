import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Info } from 'lucide-react';

const cheatSheetData = [
  {
    id: 'rtk',
    title: 'Right to Know',
    content: 'Consumers have the right to request that a business disclose the categories and specific pieces of personal information it has collected about them over the past 12 months. You must verify their identity first.'
  },
  {
    id: 'rtd',
    title: 'Right to Delete',
    content: 'Consumers can request the deletion of their personal information. Businesses must comply within 45 days, subject to certain exceptions (like completing a transaction or complying with a legal obligation).'
  },
  {
    id: 'rto',
    title: 'Right to Opt-Out (Do Not Sell)',
    content: 'If a business sells personal information, it must provide a clear and conspicuous "Do Not Sell My Personal Information" link on its homepage allowing consumers to opt-out of the sale.'
  },
  {
    id: 'nd',
    title: 'Non-Discrimination',
    content: 'Businesses cannot discriminate against consumers who exercise their CCPA rights. This means you cannot deny goods/services, charge different prices, or provide a different quality of service.'
  }
];

export function CheatSheet() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <aside id="tour-cheatsheet" className="w-80 bg-[#FFF9E6] border-l-4 border-black flex flex-col shrink-0 z-10 shadow-[-4px_0_0_0_#000]">
      <div className="p-3 bg-[#FF5757] border-b-3 border-black flex items-center justify-between">
        <h2 className="text-xl uppercase font-comic tracking-wider text-white drop-shadow-[1.5px_1.5px_0_#000]">
          📖 CCPA FIELD MANUAL
        </h2>
        <span className="text-xs font-comic font-black bg-[#FFDE59] text-black px-2 py-0.5 border border-black shadow-[1px_1px_0_0_#000] -rotate-2">
          LAWS
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {cheatSheetData.map((item) => {
          const isOpen = openSection === item.id;
          return (
            <div 
              key={item.id} 
              className={`border-2 border-black transition-all ${
                isOpen 
                  ? 'bg-[#FFDE59] shadow-[4px_4px_0_0_#000] -rotate-1' 
                  : 'bg-white shadow-[2px_2px_0_0_#000] hover:-translate-y-0.5'
              }`}
            >
              <button
                onClick={() => toggleSection(item.id)}
                className={`w-full flex justify-between items-center p-3 text-sm font-comic font-black tracking-wide cursor-pointer text-left ${
                  isOpen ? 'text-black' : 'text-slate-900 hover:text-black'
                }`}
              >
                <span className="uppercase">{item.title}</span>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-black stroke-[3]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-black stroke-[3]" />
                )}
              </button>
              {isOpen && (
                <div className="p-3 text-xs text-black bg-white leading-relaxed border-t-2 border-black font-sans font-bold">
                  {item.content}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="p-3 border-t-3 border-black bg-[#FFDE59]">
        <div className="bg-[#38BDF8] p-3 border-2 border-black text-xs font-sans font-bold text-black leading-relaxed shadow-[3px_3px_0_0_#000] -rotate-1">
          <strong className="font-comic text-sm uppercase block border-b border-black pb-0.5 mb-1">PRO DPO TIP:</strong>
          Reference these guidelines to make compliant decisions and avoid heavy fines!
        </div>
      </div>
    </aside>
  );
}
