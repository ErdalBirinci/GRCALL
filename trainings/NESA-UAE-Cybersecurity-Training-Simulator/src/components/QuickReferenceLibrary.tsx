import React, { useState } from 'react';
import { NESA_CONTROLS_DATABASE } from '../data/nesaControlsData';
import { GLOSSARY_DATABASE, EXAM_FLASHCARDS_DATABASE, DOMAIN_OVERVIEWS, GlossaryTerm, ExamFlashcard } from '../data/quickReferenceData';
import { NesaControl } from '../types';
import { Search, BookOpen, Layers, ShieldCheck, FileText, HelpCircle, Sparkles, CheckCircle2, ChevronRight, Zap, ArrowRight, Lightbulb, X, Copy, Check } from 'lucide-react';

interface Props {
  onNavigateTab?: (tab: string) => void;
}

export const QuickReferenceLibrary: React.FC<Props> = ({ onNavigateTab }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'controls' | 'glossary' | 'flashcards' | 'tiers'>('controls');
  const [selectedControl, setSelectedControl] = useState<NesaControl | null>(null);
  const [flippedFlashcards, setFlippedFlashcards] = useState<Record<string, boolean>>({});
  const [copiedTerm, setCopiedTerm] = useState<string | null>(null);

  // Filter controls
  const filteredControls = NESA_CONTROLS_DATABASE.filter((c) => {
    const term = searchTerm.toLowerCase();
    return (
      c.id.toLowerCase().includes(term) ||
      c.title.toLowerCase().includes(term) ||
      c.category.toLowerCase().includes(term) ||
      c.description.toLowerCase().includes(term) ||
      c.domain.toLowerCase().includes(term) ||
      c.evidenceRequired.toLowerCase().includes(term)
    );
  });

  // Filter glossary
  const filteredGlossary = GLOSSARY_DATABASE.filter((g) => {
    const term = searchTerm.toLowerCase();
    return (
      g.acronym.toLowerCase().includes(term) ||
      g.fullName.toLowerCase().includes(term) ||
      g.definition.toLowerCase().includes(term) ||
      g.category.toLowerCase().includes(term)
    );
  });

  // Filter flashcards
  const filteredFlashcards = EXAM_FLASHCARDS_DATABASE.filter((f) => {
    const term = searchTerm.toLowerCase();
    return (
      f.question.toLowerCase().includes(term) ||
      f.answer.toLowerCase().includes(term) ||
      f.category.toLowerCase().includes(term) ||
      f.keyTakeaway.toLowerCase().includes(term)
    );
  });

  const toggleFlashcard = (id: string) => {
    setFlippedFlashcards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTerm(label);
    setTimeout(() => setCopiedTerm(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Search Header */}
      <div className="app-panel bg-gradient-to-r from-yellow-300 via-amber-200 to-cyan-300 p-6 rounded-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-halftone-dots space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-black text-yellow-300 rounded-2xl border-2 border-yellow-400 flex items-center justify-center shadow">
              <BookOpen className="w-7 h-7 text-yellow-300" />
            </div>
            <div>
              <h2 className="font-app-header text-2xl sm:text-3xl text-black">
                NESA QUICK REFERENCE & STUDY LIBRARY
              </h2>
              <p className="font-sans-ui text-xs font-bold text-gray-800">
                Searchable dictionary of UAE IAS controls, acronyms, and exam takeaways for fast fact-checking.
              </p>
            </div>
          </div>

          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab('final_exam')}
              className="app-btn bg-emerald-400 hover:bg-emerald-300 text-black px-4 py-2 rounded-xl font-app-header text-sm flex items-center gap-1.5 shadow"
            >
              Ready to Test? Go to Final Exam 🎓 <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Global Search Bar */}
        <div className="relative max-w-3xl mx-auto">
          <Search className="w-6 h-6 text-black absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Search by ID (e.g., M1.1, T2.1), acronym (MFA, DMZ, CISO), or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full font-sans-ui pl-12 pr-10 py-3 rounded-2xl border-3 border-black bg-white font-bold text-base shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-3.5 text-black hover:text-rose-600 font-bold text-sm"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Library Navigation Sub-Tabs */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          <button
            onClick={() => setActiveSubTab('controls')}
            className={`app-btn px-4 py-2 rounded-xl font-app-header text-xs sm:text-sm flex items-center gap-1.5 ${
              activeSubTab === 'controls'
                ? 'bg-black text-yellow-300 border-2 border-yellow-400 scale-105 shadow'
                : 'bg-white text-black border-2 border-black hover:bg-yellow-100'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Controls Dictionary ({filteredControls.length})
          </button>

          <button
            onClick={() => setActiveSubTab('glossary')}
            className={`app-btn px-4 py-2 rounded-xl font-app-header text-xs sm:text-sm flex items-center gap-1.5 ${
              activeSubTab === 'glossary'
                ? 'bg-black text-yellow-300 border-2 border-yellow-400 scale-105 shadow'
                : 'bg-white text-black border-2 border-black hover:bg-yellow-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Acronym Glossary ({filteredGlossary.length})
          </button>

          <button
            onClick={() => setActiveSubTab('flashcards')}
            className={`app-btn px-4 py-2 rounded-xl font-app-header text-xs sm:text-sm flex items-center gap-1.5 ${
              activeSubTab === 'flashcards'
                ? 'bg-black text-yellow-300 border-2 border-yellow-400 scale-105 shadow'
                : 'bg-white text-black border-2 border-black hover:bg-yellow-100'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            Exam Flashcards ({filteredFlashcards.length})
          </button>

          <button
            onClick={() => setActiveSubTab('tiers')}
            className={`app-btn px-4 py-2 rounded-xl font-app-header text-xs sm:text-sm flex items-center gap-1.5 ${
              activeSubTab === 'tiers'
                ? 'bg-black text-yellow-300 border-2 border-yellow-400 scale-105 shadow'
                : 'bg-white text-black border-2 border-black hover:bg-yellow-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            NESA Tiers Matrix
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: CONTROLS DICTIONARY */}
      {activeSubTab === 'controls' && (
        <div className="app-panel bg-white p-6 rounded-2xl border-3 border-black space-y-4">
          <div className="flex items-center justify-between border-b-2 border-black pb-2">
            <h3 className="font-app-header text-xl text-black flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-blue-600" />
              NESA IAS CONTROLS ENCYCLOPEDIA
            </h3>
            <span className="font-app-header text-xs bg-yellow-300 px-3 py-1 rounded border border-black">
              Showing {filteredControls.length} Controls
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredControls.map((c) => (
              <div
                key={c.id}
                onClick={() => setSelectedControl(c)}
                className="app-panel app-panel-hover p-4 rounded-xl bg-white border-3 border-black cursor-pointer space-y-3 flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-black text-yellow-300 font-app-header px-2.5 py-0.5 rounded text-sm">
                      {c.id}
                    </span>
                    <span
                      className={`font-app-header text-xs px-2 py-0.5 rounded border border-black ${
                        c.domain === 'Management' ? 'bg-amber-300 text-black' : 'bg-emerald-300 text-black'
                      }`}
                    >
                      {c.domain} Domain
                    </span>
                  </div>

                  <h4 className="font-app-header text-lg text-black leading-snug">{c.title}</h4>
                  <p className="font-sans-ui text-xs text-gray-700 line-clamp-3 mt-1 leading-relaxed">
                    {c.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-black/20 flex items-center justify-between text-[11px] font-sans-ui font-bold">
                  <span className="text-gray-600">Category: {c.category}</span>
                  <span className="text-blue-700 underline flex items-center gap-0.5">
                    View Fact Sheet <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: ACRONYM GLOSSARY */}
      {activeSubTab === 'glossary' && (
        <div className="app-panel bg-white p-6 rounded-2xl border-3 border-black space-y-4">
          <div className="flex items-center justify-between border-b-2 border-black pb-2">
            <h3 className="font-app-header text-xl text-black flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-purple-600" />
              UAE CYBERSECURITY ACRONYM & GLOSSARY DICTIONARY
            </h3>
            <span className="font-app-header text-xs bg-purple-200 px-3 py-1 rounded border border-black">
              {filteredGlossary.length} Terms
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGlossary.map((item) => (
              <div
                key={item.acronym}
                className="app-panel p-4 rounded-xl bg-amber-50 border-3 border-black space-y-2 relative shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="bg-black text-yellow-300 font-app-header px-2.5 py-0.5 rounded text-lg mr-2 inline-block">
                      {item.acronym}
                    </span>
                    <span className="font-app-header text-base text-black">{item.fullName}</span>
                  </div>

                  <button
                    onClick={() => handleCopyText(`${item.acronym}: ${item.fullName} - ${item.definition}`, item.acronym)}
                    className="app-btn bg-white hover:bg-yellow-200 text-black p-1.5 rounded-lg border border-black text-xs flex items-center gap-1 shrink-0"
                    title="Copy Definition"
                  >
                    {copiedTerm === item.acronym ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <p className="font-sans-ui text-xs text-gray-800 font-medium leading-relaxed bg-white p-3 rounded-lg border border-black/20">
                  {item.definition}
                </p>

                <div className="flex justify-between items-center text-[10px] font-sans-ui font-bold text-gray-600 pt-1">
                  <span className="bg-purple-200 px-2 py-0.5 rounded border border-black text-black">
                    {item.category}
                  </span>
                  <span>{item.nesaReference}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: EXAM FLASHCARDS */}
      {activeSubTab === 'flashcards' && (
        <div className="app-panel bg-white p-6 rounded-2xl border-3 border-black space-y-4">
          <div className="flex items-center justify-between border-b-2 border-black pb-2">
            <h3 className="font-app-header text-xl text-black flex items-center gap-2">
              <Lightbulb className="w-6 h-6 text-yellow-500" />
              INTERACTIVE EXAM STUDY FLASHCARDS
            </h3>
            <span className="font-app-header text-xs bg-yellow-300 px-3 py-1 rounded border border-black">
              Click Card to Flip & Reveal Answer
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFlashcards.map((card) => {
              const isFlipped = !!flippedFlashcards[card.id];

              return (
                <div
                  key={card.id}
                  onClick={() => toggleFlashcard(card.id)}
                  className={`app-panel p-5 rounded-2xl border-3 border-black cursor-pointer transition-all duration-300 min-h-[180px] flex flex-col justify-between shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] ${
                    isFlipped ? 'bg-cyan-100 border-cyan-800' : 'bg-yellow-50 hover:bg-yellow-100'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-black text-yellow-300 font-app-header text-xs px-2 py-0.5 rounded">
                        {card.category}
                      </span>
                      <span className="font-app-header text-xs text-gray-700 bg-white px-2 py-0.5 rounded border border-black">
                        {isFlipped ? 'ANSWER REVEALED 💡' : 'CLICK TO FLIP 🔄'}
                      </span>
                    </div>

                    {!isFlipped ? (
                      <div className="space-y-2">
                        <h4 className="font-app-header text-lg text-black leading-snug">
                          {card.question}
                        </h4>
                        <p className="font-sans-ui text-xs text-gray-500 italic">
                          Tap card to test your knowledge...
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2 app-pop">
                        <div className="font-sans-ui text-sm font-bold text-gray-900 leading-snug bg-white p-3 rounded-xl border border-black">
                          {card.answer}
                        </div>
                        <div className="bg-amber-200 p-2 rounded-lg border border-black text-xs font-sans-ui font-semibold text-black flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                          Key Exam Takeaway: {card.keyTakeaway}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="text-[10px] font-sans-ui font-bold text-gray-600 text-right pt-2">
                    Card ID: #{card.id}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: NESA TIERS CHEAT SHEET */}
      {activeSubTab === 'tiers' && (
        <div className="app-panel bg-white p-6 rounded-2xl border-3 border-black space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-2">
            <h3 className="font-app-header text-xl text-black flex items-center gap-2">
              <Layers className="w-6 h-6 text-cyan-600" />
              NESA COMPLIANCE TIERS MATRIX & CRITICALITY
            </h3>
            <span className="font-app-header text-xs bg-cyan-200 px-3 py-1 rounded border border-black">
              Tier 1 (Highest) to Tier 4 (Baseline)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* TIER 1 */}
            <div className="app-panel bg-rose-100 p-4 rounded-xl border-3 border-black space-y-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-rose-500 text-white font-app-header px-3 py-1 rounded-lg border border-black text-center text-lg">
                TIER 1 (CNI CRITICAL)
              </div>
              <p className="font-sans-ui text-xs font-semibold text-gray-800">
                Entities operating core power, oil & gas, financial, healthcare, and water utility networks.
              </p>
              <div className="bg-white p-3 rounded-lg border border-black text-xs space-y-1 font-sans-ui font-bold text-gray-900">
                <div>• Mandatory 100% IAS Control Scope</div>
                <div>• 24/7 SOC Monitoring</div>
                <div>• Strict SCADA / OT Isolation</div>
                <div>• Annual Independent External Audit</div>
              </div>
            </div>

            {/* TIER 2 */}
            <div className="app-panel bg-amber-100 p-4 rounded-xl border-3 border-black space-y-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-amber-400 text-black font-app-header px-3 py-1 rounded-lg border border-black text-center text-lg">
                TIER 2 (HIGH IMPACT)
              </div>
              <p className="font-sans-ui text-xs font-semibold text-gray-800">
                Government ministries, major transport, telecommunications, and public sector infrastructure.
              </p>
              <div className="bg-white p-3 rounded-lg border border-black text-xs space-y-1 font-sans-ui font-bold text-gray-900">
                <div>• Full Management & Technical Controls</div>
                <div>• Mandatory MFA & PAM Solutions</div>
                <div>• Quarterly Vulnerability Scans</div>
                <div>• Annual NESA Self-Assessment</div>
              </div>
            </div>

            {/* TIER 3 */}
            <div className="app-panel bg-cyan-100 p-4 rounded-xl border-3 border-black space-y-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-cyan-400 text-black font-app-header px-3 py-1 rounded-lg border border-black text-center text-lg">
                TIER 3 (MEDIUM IMPACT)
              </div>
              <p className="font-sans-ui text-xs font-semibold text-gray-800">
                Municipalities, secondary public services, and connected contractors.
              </p>
              <div className="bg-white p-3 rounded-lg border border-black text-xs space-y-1 font-sans-ui font-bold text-gray-900">
                <div>• Baseline Governance & Access Controls</div>
                <div>• Annual Risk Assessment & RTP</div>
                <div>• Employee Security Awareness</div>
                <div>• Incident Response Playbook</div>
              </div>
            </div>

            {/* TIER 4 */}
            <div className="app-panel bg-emerald-100 p-4 rounded-xl border-3 border-black space-y-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-emerald-400 text-black font-app-header px-3 py-1 rounded-lg border border-black text-center text-lg">
                TIER 4 (BASELINE)
              </div>
              <p className="font-sans-ui text-xs font-semibold text-gray-800">
                Non-critical commercial partners and small administrative entities.
              </p>
              <div className="bg-white p-3 rounded-lg border border-black text-xs space-y-1 font-sans-ui font-bold text-gray-900">
                <div>• Essential Access Control (Password/MFA)</div>
                <div>• Antivirus & Patch Management</div>
                <div>• Basic Backup Retention</div>
                <div>• NDA & Acceptable Use Policies</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Control Detail Modal */}
      {selectedControl && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="app-panel bg-white p-6 rounded-2xl border-3 border-black max-w-2xl w-full space-y-4 max-h-[90vh] overflow-y-auto app-pop shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between border-b-3 border-black pb-3">
              <div className="flex items-center gap-2">
                <span className="bg-black text-yellow-300 font-app-header px-3 py-1 rounded text-xl">
                  {selectedControl.id}
                </span>
                <h3 className="font-app-header text-2xl text-black">
                  {selectedControl.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedControl(null)}
                className="app-btn bg-rose-500 text-white p-1 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <p className="font-sans-ui text-sm text-gray-800 font-semibold leading-relaxed">
              {selectedControl.description}
            </p>

            <div className="bg-yellow-50 p-4 rounded-xl border-2 border-black space-y-2">
              <h4 className="font-app-header text-base text-black flex items-center gap-1.5">
                <ShieldCheck className="w-5 h-5 text-amber-600" />
                MANDATORY IMPLEMENTATION REQUIREMENTS:
              </h4>
              <ul className="list-disc list-inside space-y-1 font-sans-ui text-xs text-gray-800 font-semibold">
                {selectedControl.keyRequirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
            </div>

            <div className="bg-cyan-50 p-4 rounded-xl border-2 border-black space-y-1">
              <h4 className="font-app-header text-base text-black flex items-center gap-1.5">
                <FileText className="w-5 h-5 text-cyan-700" />
                REQUIRED AUDIT EVIDENCE ARTIFACT:
              </h4>
              <p className="font-sans-ui text-xs text-cyan-950 font-semibold">
                {selectedControl.evidenceRequired}
              </p>
            </div>

            <div className="bg-purple-50 p-4 rounded-xl border-2 border-black space-y-1">
              <h4 className="font-app-header text-base text-black flex items-center gap-1.5">
                <HelpCircle className="w-5 h-5 text-purple-700" />
                EXAM FACT CHECK & AUDITOR TIP:
              </h4>
              <p className="font-sans-ui text-xs text-purple-950 font-semibold">
                {selectedControl.auditCheckTip}
              </p>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-black/20">
              <button
                onClick={() => handleCopyText(`${selectedControl.id}: ${selectedControl.title} - ${selectedControl.description}`, selectedControl.id)}
                className="app-btn bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1"
              >
                {copiedTerm === selectedControl.id ? (
                  <Check className="w-4 h-4 text-emerald-700" />
                ) : (
                  <Copy className="w-4 h-4" />)}
                Copy Fact Sheet
              </button>

              <button
                onClick={() => setSelectedControl(null)}
                className="app-btn bg-black text-yellow-300 px-6 py-2 rounded-xl text-sm font-bold"
              >
                Close Fact Sheet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
