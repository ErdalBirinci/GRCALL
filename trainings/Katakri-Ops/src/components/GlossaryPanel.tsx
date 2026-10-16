import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { BookOpen } from 'lucide-react';

const glossaryTerms = [
  { term: "Administrative Area", definition: "Visibly defined boundary, access controlled. May temporarily store Level IV." },
  { term: "CONFIDENTIAL", definition: "Level III security classification. Unauthorized disclosure could cause damage to national security." },
  { term: "Defence-in-Depth", definition: "Combining multiple independent security measures (structural, technical, administrative) to protect an asset." },
  { term: "Least Privilege", definition: "Granting the minimum system rights or access necessary to perform a task." },
  { term: "Level II", definition: "SECRET (SALAINEN). High classification requiring strict handling and secured storage." },
  { term: "Level III", definition: "CONFIDENTIAL (LUOTTAMUKSELLINEN). Medium-high classification." },
  { term: "Level IV", definition: "RESTRICTED (KÄYTTÖ RAJOITETTU). Lower classification level, can be stored in Administrative Areas." },
  { term: "Need-to-Know", definition: "Access granted solely because an individual requires it to perform their official duties, NOT just based on clearance." },
  { term: "RESTRICTED", definition: "Level IV security classification. Unauthorized disclosure could be disadvantageous." },
  { term: "SECRET", definition: "Level II security classification. Unauthorized disclosure could cause serious damage to national security." },
  { term: "Secured Area", definition: "Fortified boundaries, strict access control, unescorted visitors prohibited. Stores Level III+." },
  { term: "Subdivision F", definition: "Physical Security. Rules governing the physical environment, building structures, and document handling." },
  { term: "Subdivision I", definition: "Information Assurance. Rules covering electronic data processing, networks, and cryptography." },
  { term: "Subdivision T", definition: "Security Management. Rules regarding administrative policies, personnel security, and leadership." },
  { term: "Technically Secured Area", definition: "Protected against audio eavesdropping (TEMPEST) for verbal discussions of SECRET material." }
];

export function GlossaryPanel() {
  const [activeTerm, setActiveTerm] = useState<string | null>(null);

  return (
    <div className="relative">
      <div className="flex flex-wrap gap-2">
        {glossaryTerms.map((item, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTerm(item.term)}
            className="bg-[#1a1a1a] text-white px-2 py-1 text-xs font-black uppercase hover:bg-[#ffde03] hover:text-[#1a1a1a] transition-colors border-2 border-[#1a1a1a] shadow-[2px_2px_0px_#1a1a1a] active:translate-y-0.5 active:shadow-[0px_0px_0px_#1a1a1a] cursor-pointer"
            aria-expanded={activeTerm === item.term}
            aria-controls="glossary-popup"
          >
            {item.term}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeTerm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            id="glossary-popup"
            role="dialog"
            aria-label="Glossary Definition"
            className="absolute top-0 left-0 w-full mt-2 z-20"
          >
            <div className="bg-white border-4 border-[#1a1a1a] p-4 shadow-[8px_8px_0px_#1a1a1a] relative">
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#00a8ff] border-2 border-[#1a1a1a] rotate-12"></div>
              <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-[#ff4757] border-2 border-[#1a1a1a] -rotate-12"></div>
              
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-black text-xl uppercase text-[#1a1a1a] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#ffde03]" strokeWidth={3} />
                  {activeTerm}
                </h4>
                <button
                  onClick={() => setActiveTerm(null)}
                  className="bg-[#1a1a1a] text-white px-2 py-1 text-xs font-bold uppercase hover:bg-[#ff4757] transition-colors"
                  aria-label="Close definition"
                >
                  Close
                </button>
              </div>
              <p className="font-bold text-gray-700 leading-snug">
                {glossaryTerms.find(t => t.term === activeTerm)?.definition}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
