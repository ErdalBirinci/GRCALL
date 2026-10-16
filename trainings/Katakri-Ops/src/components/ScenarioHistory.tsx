import React from 'react';
import { motion } from 'framer-motion';
import { Scenario } from '../types';
import { clsx } from 'clsx';
import { CheckCircle2, XCircle } from 'lucide-react';

interface ScenarioHistoryProps {
  scenarios: Scenario[];
  failedScenarios: Set<string>;
}

export function ScenarioHistory({ scenarios, failedScenarios }: ScenarioHistoryProps) {
  return (
    <div className="mt-8 mb-8 text-left w-full border-t-4 border-dashed border-[#1a1a1a] pt-6">
      <h3 className="text-xl font-black uppercase text-[#1a1a1a] mb-4">Scenario History Log</h3>
      
      <div className="flex overflow-x-auto gap-4 pb-6 pt-4 px-2 snap-x" style={{ scrollbarWidth: 'thin' }}>
        {scenarios.map((scenario, index) => {
          const failed = failedScenarios.has(scenario.id);
          return (
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="shrink-0 w-64 bg-[#fdf6e3] border-4 border-[#1a1a1a] p-4 shadow-[4px_4px_0px_#1a1a1a] snap-center flex flex-col relative"
            >
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-[#ffde03] border-4 border-[#1a1a1a] flex items-center justify-center font-black text-sm rotate-[-10deg]">
                #{index + 1}
              </div>
              
              <div className="flex-1 mt-2">
                <span className="text-[10px] font-black uppercase text-gray-500 line-clamp-1">{scenario.chapter}</span>
                <h4 className="font-black text-sm uppercase leading-tight mt-1 mb-3 line-clamp-2">{scenario.title}</h4>
              </div>
              
              {!failed && (
                <motion.div 
                  initial={{ scale: 4, opacity: 0, rotate: 30 }}
                  animate={{ scale: 1, opacity: 1, rotate: -10 }}
                  transition={{ delay: index * 0.1 + 0.4, type: "spring", stiffness: 300, damping: 15 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
                >
                  <div className="border-4 border-[#ff4757] text-[#ff4757] text-2xl font-black uppercase px-2 py-1 bg-white/50 backdrop-blur-[1px] transform shadow-[2px_2px_0px_#ff4757] rotate-[-5deg]">
                    VERIFIED
                  </div>
                </motion.div>
              )}
              
              <div className={clsx(
                "mt-auto p-2 border-4 border-[#1a1a1a] flex items-center gap-2",
                failed ? "bg-[#ff4757] text-white" : "bg-[#7bed9f] text-[#1a1a1a]"
              )}>
                {failed ? (
                  <XCircle className="w-5 h-5 shrink-0" strokeWidth={3} />
                ) : (
                  <CheckCircle2 className="w-5 h-5 shrink-0" strokeWidth={3} />
                )}
                <span className="font-black uppercase text-[10px] leading-none">
                  {failed ? "Required Retry" : "Caught Instantly"}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
