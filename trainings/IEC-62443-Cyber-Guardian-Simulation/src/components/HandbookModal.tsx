import React, { useState } from 'react';
import { GLOSSARY, FOUNDATIONAL_REQUIREMENTS, SECURITY_LEVELS } from '../data/iecCoreData';
import { soundFx } from '../utils/soundEffects';
import { X, Search, BookOpen, FileText, Grid, Shield, Award } from 'lucide-react';

export const HandbookModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'glossary' | 'parts' | 'frs' | 'sls'>('glossary');

  if (!isOpen) return null;

  const filteredGlossary = GLOSSARY.filter(item =>
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.acronym && item.acronym.toLowerCase().includes(searchTerm.toLowerCase())) ||
    item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const iecParts = [
    { part: '1-1', title: 'IEC 62443-1-1: Terminology, Concepts & Models', desc: 'Establishes fundamental IACS terms, asset owner responsibilities, and the shift from Purdue hierarchy to Zone/Conduit concepts.' },
    { part: '2-1', title: 'IEC 62443-2-1: Establishing an IACS Security Program', desc: 'Defines the Cybersecurity Management System (CSMS) requirements for Asset Owners.' },
    { part: '2-3', title: 'IEC 62443-2-3: Patch Management in the IACS Environment', desc: 'Outlines OT vulnerability management, patch testing in non-production testbeds (FAT/SAT), and scheduling maintenance windows.' },
    { part: '2-4', title: 'IEC 62443-2-4: Security Requirements for IACS Service Providers', desc: 'Mandates cybersecurity practices for System Integrators and vendor contractors.' },
    { part: '3-1', title: 'IEC 62443-3-1: Security Technologies for IACS', desc: 'Evaluates technical security controls (DPI Firewalls, Unidirectional Data Diodes, Jump Hosts, OT IDS).' },
    { part: '3-2', title: 'IEC 62443-3-2: Security Risk Assessment & Target SLs', desc: 'Methodology for partitioning assets into Zones & Conduits and calculating Target Security Levels (SL-T 1 to 4).' },
    { part: '3-3', title: 'IEC 62443-3-3: System Security Requirements & Security Levels', desc: 'Defines technical system security requirements across the 7 Foundational Requirements (FR1 to FR7).' },
    { part: '4-1', title: 'IEC 62443-4-1: Secure Product Development Lifecycle Requirements', desc: 'Mandates SDLC requirements for component suppliers (threat modeling, static code analysis, SBOM, vulnerability disclosure).' },
    { part: '4-2', title: 'IEC 62443-4-2: Technical Security Requirements for IACS Components', desc: 'Technical security specifications for Software (SW), Embedded Devices (ED), Network Devices (ND), and Host Devices (HDR).' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-yellow-50 border-4 border-black rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-[12px_12px_0px_#000] overflow-hidden">
        {/* Header */}
        <div className="bg-yellow-400 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-black" />
            <h2 className="font-black text-lg md:text-xl text-black uppercase italic">
              IEC 62443 REFERENCE HANDBOOK
            </h2>
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-1.5 bg-black text-yellow-400 rounded-lg border-2 border-black hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b-4 border-black bg-white overflow-x-auto">
          <button
            onClick={() => { soundFx.playClick(); setActiveTab('glossary'); }}
            className={`px-4 py-2.5 font-black text-xs uppercase border-r-2 border-black transition-all whitespace-nowrap ${
              activeTab === 'glossary' ? 'bg-black text-yellow-400' : 'bg-white text-black hover:bg-yellow-100'
            }`}
          >
            📖 GLOSSARY ({GLOSSARY.length})
          </button>
          <button
            onClick={() => { soundFx.playClick(); setActiveTab('parts'); }}
            className={`px-4 py-2.5 font-black text-xs uppercase border-r-2 border-black transition-all whitespace-nowrap ${
              activeTab === 'parts' ? 'bg-black text-yellow-400' : 'bg-white text-black hover:bg-yellow-100'
            }`}
          >
            📋 ALL 9 IEC PARTS
          </button>
          <button
            onClick={() => { soundFx.playClick(); setActiveTab('frs'); }}
            className={`px-4 py-2.5 font-black text-xs uppercase border-r-2 border-black transition-all whitespace-nowrap ${
              activeTab === 'frs' ? 'bg-black text-yellow-400' : 'bg-white text-black hover:bg-yellow-100'
            }`}
          >
            🛡️ 7 FOUNDATIONAL REQS
          </button>
          <button
            onClick={() => { soundFx.playClick(); setActiveTab('sls'); }}
            className={`px-4 py-2.5 font-black text-xs uppercase transition-all whitespace-nowrap ${
              activeTab === 'sls' ? 'bg-black text-yellow-400' : 'bg-white text-black hover:bg-yellow-100'
            }`}
          >
            🎯 SECURITY LEVELS (SL 1-4)
          </button>
        </div>

        {/* Content Area */}
        <div className="p-5 overflow-y-auto flex-1">
          {activeTab === 'glossary' && (
            <div>
              {/* Search input */}
              <div className="relative mb-4">
                <Search className="w-5 h-5 text-black absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search IEC 62443 glossary terms..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white border-3 border-black rounded-xl pl-10 pr-4 py-2.5 text-sm font-bold text-black focus:outline-none shadow-[3px_3px_0px_#000]"
                />
              </div>

              <div className="space-y-3">
                {filteredGlossary.map((item, idx) => (
                  <div key={idx} className="bg-white border-2 border-black p-3.5 rounded-lg shadow-[3px_3px_0px_#000]">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-base text-black">{item.term}</span>
                        {item.acronym && (
                          <span className="text-xs font-extrabold bg-yellow-200 border border-black px-1.5 py-0.5 rounded text-black">
                            {item.acronym}
                          </span>
                        )}
                      </div>
                      <span className="bg-black text-yellow-300 font-mono text-[10px] px-2 py-0.5 rounded font-extrabold">
                        IEC 62443-{item.iecPart}
                      </span>
                    </div>

                    <p className="text-xs font-medium text-slate-800 mb-2">{item.definition}</p>
                    <div className="bg-yellow-50 border border-black p-2 rounded text-[11px] font-serif italic text-slate-900">
                      "Example: {item.example}"
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'parts' && (
            <div className="space-y-3">
              {iecParts.map((p) => (
                <div key={p.part} className="bg-white border-3 border-black p-4 rounded-lg shadow-[3px_3px_0px_#000]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-black text-yellow-400 font-black text-xs px-2.5 py-1 rounded">PART {p.part}</span>
                    <h4 className="font-black text-sm text-black">{p.title}</h4>
                  </div>
                  <p className="text-xs font-medium text-slate-800">{p.desc}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'frs' && (
            <div className="space-y-4">
              {FOUNDATIONAL_REQUIREMENTS.map((fr) => (
                <div key={fr.id} className="bg-white border-3 border-black p-4 rounded-lg shadow-[3px_3px_0px_#000]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-black text-yellow-400 font-black text-xs px-2.5 py-1 rounded">{fr.id}</span>
                    <h4 className="font-black text-base text-black">{fr.name}</h4>
                  </div>
                  <p className="text-xs font-medium text-slate-800 mb-3">{fr.description}</p>
                  <div className="bg-yellow-50 border border-black p-3 rounded">
                    <span className="text-[11px] font-black uppercase text-black block mb-1">KEY TECHNICAL CONTROLS:</span>
                    <ul className="list-disc list-inside text-xs font-semibold text-slate-800 space-y-0.5">
                      {fr.keyControls.map((ctrl, i) => (
                        <li key={i}>{ctrl}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'sls' && (
            <div className="space-y-4">
              {SECURITY_LEVELS.map((sl) => (
                <div key={sl.level} className="bg-white border-3 border-black p-4 rounded-lg shadow-[3px_3px_0px_#000]">
                  <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-2">
                    <span className="bg-purple-300 text-purple-950 font-black text-sm px-3 py-1 border border-black rounded">
                      {sl.level}
                    </span>
                    <span className="text-xs font-extrabold text-slate-700">{sl.name}</span>
                  </div>
                  <p className="text-xs font-bold text-slate-900 mb-1">Vector: {sl.vector}</p>
                  <p className="text-xs font-medium text-slate-800 mb-2">Capability: {sl.capability}</p>
                  <div className="bg-yellow-100 border border-black p-2 rounded text-xs font-serif italic text-black">
                    Scenario: {sl.example}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
