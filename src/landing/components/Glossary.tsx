import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search } from 'lucide-react';

const terms = [
  { acronym: "GDPR", term: "General Data Protection Regulation", def: "A comprehensive data privacy law in the EU regulating how companies protect citizens' personal data." },
  { acronym: "ERM", term: "Enterprise Risk Management", def: "Methods and processes used by organizations to manage risks and seize opportunities related to the achievement of their objectives." },
  { acronym: "ESG", term: "Environmental, Social, and Governance", def: "A framework designed to be embedded into an organization's strategy that considers the needs and ways in which to generate value for all stakeholders." },
  { acronym: "AML", term: "Anti-Money Laundering", def: "Laws, regulations, and procedures intended to prevent criminals from disguising illegally obtained funds as legitimate income." },
  { acronym: "KYC", term: "Know Your Customer", def: "The mandatory process of identifying and verifying the client's identity when opening an account and periodically over time." },
  { acronym: "SOX", term: "Sarbanes-Oxley Act", def: "A US federal law that established sweeping auditing and financial regulations for public companies to protect shareholders and the general public from accounting errors and fraudulent practices." },
  { acronym: "CCPA", term: "California Consumer Privacy Act", def: "A state statute intended to enhance privacy rights and consumer protection for residents of California." },
  { acronym: "ISO 27001", term: "Information Security Management", def: "An international standard on how to manage information security, providing requirements for an information security management system (ISMS)." },
  { acronym: "PCI DSS", term: "Payment Card Industry Data Security Standard", def: "An information security standard for organizations that handle branded credit cards from the major card schemes." },
  { acronym: "BCP", term: "Business Continuity Planning", def: "The process of creating systems of prevention and recovery to deal with potential threats to a company." },
];

export function Glossary() {
  const [search, setSearch] = useState("");

  const filteredTerms = terms.filter(t => 
    t.term.toLowerCase().includes(search.toLowerCase()) || 
    t.acronym.toLowerCase().includes(search.toLowerCase()) ||
    t.def.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="glossary" className="flex flex-col gap-12 pt-16 pb-20">
      <div className="text-center max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          Industry Terms
        </h2>
        <p className="text-black font-bold text-xl bg-[#2dd4bf] border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Your quick reference guide for GRC acronyms and key concepts.
        </p>
      </div>

      <div className="max-w-4xl mx-auto w-full px-4">
        <div className="relative mb-10">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-black/50" />
          </div>
          <input
            type="text"
            placeholder="Search terms, acronyms, or definitions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] focus:outline-none focus:bg-[#Fdfbf7] transition-all text-lg font-bold placeholder:font-bold placeholder:text-black/40"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence>
            {filteredTerms.length > 0 ? (
              filteredTerms.map((item) => (
                <motion.div
                  key={item.acronym}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white border-4 border-black p-6 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col"
                >
                  <div className="flex flex-col mb-3 pb-3 border-b-4 border-black/10">
                    <h3 className="text-3xl font-black text-[#7c3aed] uppercase mb-1">{item.acronym}</h3>
                    <span className="text-sm font-black text-black/60 uppercase tracking-wider">{item.term}</span>
                  </div>
                  <p className="text-gray-900 font-medium leading-relaxed">
                    {item.def}
                  </p>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-2 text-center py-12 bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
              >
                <p className="text-xl font-bold text-gray-500">No matching terms found.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
