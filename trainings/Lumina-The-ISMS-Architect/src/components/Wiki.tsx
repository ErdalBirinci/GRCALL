import React, { useState } from 'react';
import { BookOpen, X, Search, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ISO27000_DB = [
  { term: "Access Control", definition: "Means to ensure that access to assets is authorized and restricted based on business and security requirements." },
  { term: "Availability", definition: "Property of being accessible and usable on demand by an authorized entity." },
  { term: "Confidentiality", definition: "Property that information is not made available or disclosed to unauthorized individuals, entities, or processes." },
  { term: "Continuous Improvement", definition: "Recurring activity to enhance performance within the ISMS." },
  { term: "Integrity", definition: "Property of accuracy and completeness." },
  { term: "Information Security Management System (ISMS)", definition: "Consists of the policies, procedures, guidelines, and associated resources collectively managed to protect information assets." },
  { term: "Risk Assessment", definition: "Overall process of risk identification, risk analysis and risk evaluation." },
  { term: "Risk Treatment", definition: "Process to modify risk through mitigation, transfer, avoidance, or acceptance." },
  { term: "Social Engineering", definition: "Psychological manipulation of people into divulging confidential information." },
  { term: "Shadow IT", definition: "IT systems built or used within an organization without explicit IT governance approval." },
  { term: "Data Leakage", definition: "Unauthorized export or transfer of sensitive data to external entities." },
  { term: "Zero-Trust Architecture", definition: "A security framework requiring strict identity verification for every person and device." },
  { term: "Digital Resilience", definition: "The capacity to withstand, adapt to, and rapidly recover from operational disruptions." },
  { term: "Supply Chain Integration", definition: "Linking operational governance and controls across third-party vendors." },
  { term: "Organizational Context", definition: "Internal and external factors affecting an organization's security objectives." },
  { term: "Top Management Commitment", definition: "Demonstrable leadership and governance support from executive leadership." },
  { term: "Incident Response", definition: "The structured process of detecting, mitigating, and recovering from security incidents." },
  { term: "Privacy Enhancing Technologies", definition: "Technologies embodying data protection principles by minimizing personal data processing." },
  { term: "Security Orchestration", definition: "Integrating security and operational tools to automate compliance workflows." },
  { term: "Cryptographic Agility", definition: "The ability of an enterprise architecture to switch algorithms without operational failure." }
];

export function Wiki() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);

  const filtered = ISO27000_DB.filter(item => 
    item.term.toLowerCase().includes(search.toLowerCase()) || 
    item.definition.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-rose-500 text-yellow-300 rounded-2xl border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000] hover:scale-110 active:scale-95 transition-all z-40 print-hidden"
        aria-label="Open Hero's ISMS Manual"
        title="Open Hero's ISMS Manual"
      >
        <BookOpen size={26} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25 }}
            className="fixed top-0 right-0 w-full sm:w-[420px] h-full bg-yellow-300 border-l-4 border-black shadow-[-8px_0px_0px_0px_rgba(0,0,0,0.4)] z-50 flex flex-col print-hidden"
          >
            {/* Drawer Header */}
            <div className="p-4 bg-rose-500 border-b-4 border-black text-black flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-300 text-black border-2 border-black rounded-xl flex items-center justify-center">
                  <Zap size={22} className="fill-black" />
                </div>
                <div>
                  <h2 className="font-bangers text-2xl text-white drop-shadow-[2px_2px_0px_#000]">HERO'S ISMS MANUAL</h2>
                  <p className="text-xs font-bold text-yellow-200 uppercase">ISO 27000 Standards Codex</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="bg-yellow-300 hover:bg-yellow-400 text-black border-2 border-black p-1.5 rounded-xl comic-button"
              >
                <X size={20} />
              </button>
            </div>

            {/* Search Input */}
            <div className="p-4 border-b-4 border-black bg-cyan-200">
              <div className="relative">
                <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black" />
                <input 
                  type="text" 
                  placeholder="Search ISO terms or definitions..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-black font-bold text-xs text-black bg-white focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </div>

            {/* Term List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {filtered.length > 0 ? (
                filtered.map(item => (
                  <div key={item.term} className="comic-panel-sm bg-white overflow-hidden">
                    <button
                      onClick={() => setExpandedTerm(expandedTerm === item.term ? null : item.term)}
                      className="w-full text-left px-4 py-3 flex justify-between items-center hover:bg-yellow-100 transition-colors"
                    >
                      <span className="font-bangers text-base text-black pr-2">{item.term}</span>
                      <div className="text-black">
                        {expandedTerm === item.term ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </div>
                    </button>
                    <AnimatePresence>
                      {expandedTerm === item.term && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden bg-yellow-50 border-t-2 border-black"
                        >
                          <div className="px-4 py-3 text-xs font-bold text-black leading-relaxed">
                            {item.definition}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-black font-bangers text-lg">
                  <p>NO MATCHING TERMS FOUND FOR "{search}"</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
