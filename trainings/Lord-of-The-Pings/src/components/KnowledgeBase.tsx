import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import * as motion from 'motion/react-client';

const CONCEPTS = [
  {
    id: 'least_privilege',
    title: 'Least Privilege',
    summary: 'Granting users and processes only the bare minimum permissions necessary to perform their required tasks, reducing the potential blast radius of a breach.'
  },
  {
    id: 'micro_segmentation',
    title: 'Micro-segmentation',
    summary: 'Dividing the network into smaller, isolated segments to restrict lateral movement of attackers if one segment is compromised.'
  },
  {
    id: 'assume_breach',
    title: 'Assume Breach',
    summary: 'Operating under the assumption that the network has already been compromised. This drives continuous monitoring, verification, and defense-in-depth.'
  },
  {
    id: 'continuous_verification',
    title: 'Continuous Verification',
    summary: 'Never trusting any connection by default. Always verifying identity, device health, and context for every single access request, continuously.'
  }
];

export default function KnowledgeBase() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <div className="bg-emerald-100 border-4 border-black rounded-2xl p-5 flex flex-col h-full shadow-[4px_4px_0px_0px_#000] relative overflow-hidden font-comic">
        <div className="flex items-center justify-between mb-3 shrink-0">
          <h3 className="text-sm font-black text-black uppercase font-bangers tracking-wider flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-black" />
            ZERO TRUST ARCHIVE
          </h3>
        </div>
        
        <div className="flex flex-col gap-2 overflow-y-auto pr-1">
          {CONCEPTS.map((concept) => (
            <div key={concept.id} className="border-2 border-black rounded-xl overflow-hidden bg-white shadow-[2px_2px_0px_0px_#000] shrink-0">
              <button 
                onClick={() => toggleExpand(concept.id)}
                className="w-full flex items-center justify-between p-3 text-left focus:outline-none bg-yellow-200"
              >
                <span className="font-black text-black font-bangers text-sm tracking-wide uppercase">{concept.title}</span>
                {expandedId === concept.id ? (
                  <ChevronUp className="w-4 h-4 text-black stroke-[3]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-black stroke-[3]" />
                )}
              </button>
              {expandedId === concept.id && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="p-3 text-xs text-slate-900 font-bold leading-relaxed border-t-2 border-black bg-white"
                >
                  {concept.summary}
                </motion.div>
              )}
            </div>
          ))}
        </div>
    </div>
  );
}
