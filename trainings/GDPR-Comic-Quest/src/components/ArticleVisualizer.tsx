import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Clock, UserCheck, Database, FileText, Send } from 'lucide-react';

const STAGES = [
  { id: 'request', title: 'Request Submitted', desc: 'User exercises their GDPR right (e.g., Right to Erasure or Access).', icon: FileText, color: 'text-blue-600' },
  { id: 'verify', title: 'Verify Identity', desc: 'Controller must verify the identity of the data subject.', icon: UserCheck, color: 'text-purple-600' },
  { id: 'gather', title: 'Gather Data', desc: 'Locating all relevant personal data across systems and backups.', icon: Database, color: 'text-yellow-600' },
  { id: 'action', title: 'Take Action', desc: 'Fulfilling the request (Rectification, Erasure, Export, etc.).', icon: CheckCircle, color: 'text-green-600' },
  { id: 'response', title: 'Send Response', desc: 'Notifying the user within the strict 30-day legal window.', icon: Send, color: 'text-[#FF6600]' },
];

export const ArticleVisualizer: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <div className="bg-white comic-border p-6 mt-6 overflow-hidden">
      <h3 className="impact-text text-xl md:text-2xl mb-4 text-black border-b-4 border-black pb-2">INTERACTIVE VISUALIZER: Data Subject Rights Lifecycle (Articles 15-22)</h3>
      
      <div className="flex flex-col gap-8">
        {/* Visual Flowchart */}
        <div className="w-full relative flex items-center justify-between mt-4">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeStage;
              const isPast = idx < activeStage;
              
              return (
                <React.Fragment key={stage.id}>
                  <button 
                    onClick={() => setActiveStage(idx)}
                    className="relative z-10 flex flex-col items-center gap-2 group focus:outline-none"
                    aria-label={`Select stage ${idx + 1}: ${stage.title}`}
                  >
                    <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center border-4 border-black transition-all duration-300 ${isActive ? 'bg-[#FFF100] scale-110 shadow-[4px_4px_0_0_#FF6600]' : isPast ? 'bg-gray-200' : 'bg-white hover:scale-105'}`}>
                        <Icon size={28} className={`${isActive ? stage.color : isPast ? 'text-gray-500' : 'text-black'}`} />
                    </div>
                    <span className={`font-black text-xs md:text-sm text-center max-w-[80px] leading-tight transition-colors ${isActive ? 'text-[#FF6600]' : 'text-black'}`}>{stage.title}</span>
                  </button>
                  
                  {idx < STAGES.length - 1 && (
                    <div className="flex-1 h-2 bg-gray-200 relative mx-1 md:mx-2 rounded">
                       <motion.div 
                          className="absolute top-0 left-0 h-full bg-black rounded"
                          initial={{ width: '0%' }}
                          animate={{ width: isPast ? '100%' : '0%' }}
                          transition={{ duration: 0.4 }}
                       />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
        </div>

        {/* Stage Details */}
        <div className="w-full bg-[#FFFBEB] border-4 border-black p-6 min-h-[160px] flex flex-col justify-center relative shadow-[4px_4px_0_0_#000]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-black text-white rounded-full w-8 h-8 flex items-center justify-center font-black">
                  {activeStage + 1}
                </div>
                <h4 className="impact-text text-2xl text-[#FF6600]">{STAGES[activeStage].title}</h4>
              </div>
              <p className="font-sans font-bold text-gray-800 text-lg leading-relaxed">{STAGES[activeStage].desc}</p>
            </motion.div>
          </AnimatePresence>
          {activeStage === STAGES.length - 1 && (
            <motion.div 
              className="absolute top-4 right-4 text-red-600 bg-red-100 p-2 rounded-full border-2 border-red-600"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
                <Clock size={28} />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
