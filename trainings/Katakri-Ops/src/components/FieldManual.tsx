import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X, ChevronRight, ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import { FacilityMap } from './FacilityMap';
import { GlossaryPanel } from './GlossaryPanel';

interface ManualEntry {
  title: string;
  content: React.ReactNode;
}

const TERM_TO_INDEX: Record<string, number> = {
  "subdivision t": 1,
  "subdivision f": 1,
  "subdivision i": 1,
  "level ii": 2,
  "level iii": 2,
  "level iv": 2,
  "secret": 2,
  "confidential": 2,
  "restricted": 2,
  "administrative area": 3,
  "secured area": 3,
  "technically secured area": 3,
  "technically secured": 3,
  "need-to-know": 4,
  "defence-in-depth": 4,
  "least privilege": 4
};

export function FieldManual({ currentChapter }: { currentChapter?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [highlightedTerm, setHighlightedTerm] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const entryRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      setIsOpen(true);
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.term) {
        const term = customEvent.detail.term.toLowerCase();
        const index = TERM_TO_INDEX[term];
        if (index !== undefined) {
          setExpandedIndex(index);
          setHighlightedTerm(term);
          
          // Wait for animation to expand, then scroll
          setTimeout(() => {
            if (entryRefs.current[index] && scrollContainerRef.current) {
              entryRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 300);
          
          // Clear highlight after a few seconds
          setTimeout(() => setHighlightedTerm(null), 3000);
        }
      }
    };
    
    window.addEventListener('open-field-manual', handleOpen);
    return () => window.removeEventListener('open-field-manual', handleOpen);
  }, []);

  const entries: ManualEntry[] = [
    {
      title: 'Facility Map',
      content: <FacilityMap currentChapter={currentChapter} />,
    },
    {
      title: 'Katakri Glossary',
      content: <GlossaryPanel />,
    },
    {
      title: 'Subdivisions',
      content: (
        <div className="space-y-2 text-sm font-bold">
          <p className={clsx("transition-colors duration-500", highlightedTerm === 'subdivision t' && "bg-yellow-200")}><span className="text-[#00a8ff]">Subdivision T (Security Management):</span> Administrative and personnel security.</p>
          <p className={clsx("transition-colors duration-500", highlightedTerm === 'subdivision f' && "bg-yellow-200")}><span className="text-[#ff4757]">Subdivision F (Physical Security):</span> Physical environment and handling rules.</p>
          <p className={clsx("transition-colors duration-500", highlightedTerm === 'subdivision i' && "bg-yellow-200")}><span className="text-[#7bed9f]">Subdivision I (Information Assurance):</span> Electronic processing, networks, crypto.</p>
        </div>
      ),
    },
    {
      title: 'Classification Levels',
      content: (
        <div className="space-y-2 text-sm font-bold">
          <p className={clsx("transition-colors duration-500", (highlightedTerm === 'level ii' || highlightedTerm === 'secret') && "bg-yellow-200")}><span className="bg-[#ff4757] text-white px-1">Level II:</span> SECRET (SALAINEN)</p>
          <p className={clsx("transition-colors duration-500", (highlightedTerm === 'level iii' || highlightedTerm === 'confidential') && "bg-yellow-200")}><span className="bg-[#ffa502] text-white px-1">Level III:</span> CONFIDENTIAL (LUOTTAMUKSELLINEN)</p>
          <p className={clsx("transition-colors duration-500", (highlightedTerm === 'level iv' || highlightedTerm === 'restricted') && "bg-yellow-200")}><span className="bg-[#00a8ff] text-white px-1">Level IV:</span> RESTRICTED (KÄYTTÖ RAJOITETTU)</p>
        </div>
      ),
    },
    {
      title: 'Security Areas',
      content: (
        <div className="space-y-2 text-sm font-bold leading-tight">
          <p className={clsx("transition-colors duration-500", highlightedTerm === 'administrative area' && "bg-yellow-200")}><span className="bg-[#1a1a1a] text-white px-1">Administrative Area:</span> Visibly defined boundary, access controlled. May temporarily store Level IV.</p>
          <p className={clsx("transition-colors duration-500", highlightedTerm === 'secured area' && "bg-yellow-200")}><span className="bg-[#1a1a1a] text-white px-1">Secured Area:</span> Fortified boundaries, strict access control, unescorted visitors prohibited. Stores Level III+.</p>
          <p className={clsx("transition-colors duration-500", (highlightedTerm === 'technically secured' || highlightedTerm === 'technically secured area') && "bg-yellow-200")}><span className="bg-[#1a1a1a] text-white px-1">Technically Secured:</span> Protected against audio eavesdropping (TEMPEST) for verbal discussions of SECRET.</p>
        </div>
      ),
    },
    {
      title: 'Core Principles',
      content: (
        <div className="space-y-2 text-sm font-bold leading-tight">
          <p className={clsx("transition-colors duration-500", highlightedTerm === 'need-to-know' && "bg-yellow-200")}><span className="text-[#00a8ff]">Need-to-Know:</span> Access granted solely because an individual requires it to perform their official duties, NOT just based on clearance.</p>
          <p className={clsx("transition-colors duration-500", highlightedTerm === 'defence-in-depth' && "bg-yellow-200")}><span className="text-[#ff4757]">Defence-in-Depth:</span> Combining multiple independent security measures (structural, technical, administrative) to protect an asset.</p>
          <p className={clsx("transition-colors duration-500", highlightedTerm === 'least privilege' && "bg-yellow-200")}><span className="text-[#7bed9f]">Least Privilege:</span> Granting the minimum system rights or access necessary to perform a task.</p>
        </div>
      ),
    }
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 bg-[#ffde03] p-4 border-4 border-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a] flex items-center justify-center hover:bg-[#ffde03]/80 active:translate-y-1 active:shadow-[0px_0px_0px_#1a1a1a] transition-all z-40 group cursor-pointer"
        aria-label="Open Field Manual"
      >
        <BookOpen className="w-8 h-8 text-[#1a1a1a] group-hover:scale-110 transition-transform" strokeWidth={3} />
        <span className="hidden md:inline-block ml-3 font-black uppercase text-xl text-[#1a1a1a]">Field Manual</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#1a1a1a] z-50 cursor-pointer"
            />
            <motion.div
              initial={{ x: '100%', skewX: 5 }}
              animate={{ x: 0, skewX: 0 }}
              exit={{ x: '110%', skewX: -5 }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#fdf6e3] border-l-[8px] border-[#1a1a1a] shadow-[-16px_0px_0px_rgba(0,0,0,0.1)] z-50 flex flex-col"
            >
              <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '10px 10px'}}></div>
              
              <div className="bg-[#1a1a1a] text-white p-6 flex items-center justify-between relative z-10 shrink-0">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-8 h-8 text-[#ffde03]" strokeWidth={2.5} />
                  <h2 className="text-2xl font-black uppercase tracking-widest text-[#ffde03]">Field Manual</h2>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="bg-white text-[#1a1a1a] p-2 border-2 border-[#1a1a1a] hover:bg-[#ff4757] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-6 h-6" strokeWidth={3} />
                </button>
              </div>

              <div ref={scrollContainerRef} className="p-6 flex-1 overflow-y-auto relative z-10 space-y-4">
                {entries.map((entry, idx) => (
                  <div 
                    key={idx} 
                    ref={el => { entryRefs.current[idx] = el; }}
                    className="bg-white border-4 border-[#1a1a1a] shadow-[4px_4px_0px_#1a1a1a]"
                  >
                    <button
                      onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                      className="w-full flex items-center justify-between p-4 bg-[#f1f2f6] hover:bg-[#ffde03] transition-colors cursor-pointer text-left"
                    >
                      <span className="font-black uppercase text-lg">{entry.title}</span>
                      {expandedIndex === idx ? <ChevronDown strokeWidth={3} /> : <ChevronRight strokeWidth={3} />}
                    </button>
                    <AnimatePresence>
                      {expandedIndex === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 border-t-4 border-[#1a1a1a] bg-white">
                            {entry.content}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
