import React from 'react';
import { Scenario, StageType } from '../types';
import { FileText, Users, CheckSquare, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  scenarios: Scenario[];
  currentIndex: number;
  stage: StageType;
}

export function ProgressSidebar({ scenarios, currentIndex, stage }: Props) {
  return (
    <div className="flex flex-col h-full font-comic-body">
      <div className="flex-grow overflow-y-auto custom-scrollbar pr-1">
        <div className="flex flex-col relative before:absolute before:inset-y-0 before:left-4 before:w-1 before:bg-black">
          {scenarios.map((scenario, idx) => {
            const isCompleted = idx < currentIndex;
            const isCurrent = idx === currentIndex;
            const isUpcoming = idx > currentIndex;

            return (
              <div key={scenario.id} className="relative z-10 flex flex-col mb-6 group">
                {/* Phase Header */}
                <div className="flex items-center gap-3">
                  <div 
                    className={`w-9 h-9 rounded-lg flex items-center justify-center font-comic text-base border-3 border-black transition-all z-10 shrink-0
                      ${isCompleted ? 'bg-[#00E5FF] text-black shadow-[3px_3px_0px_0px_#000]' : ''}
                      ${isCurrent ? 'bg-[#FFD000] text-black shadow-[4px_4px_0px_0px_#000] scale-110' : ''}
                      ${isUpcoming ? 'bg-white text-slate-400 border-dashed border-2' : ''}
                    `}
                  >
                    {isCompleted ? <Check className="w-5 h-5 stroke-[3]" /> : (idx + 1)}
                  </div>
                  <h4 className={`font-comic text-sm uppercase tracking-wider transition-all ${
                    isCurrent ? 'text-black bg-[#FFD000] px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_#000]' : isCompleted ? 'text-slate-800' : 'text-slate-400'
                  }`}>
                    CHAPTER {idx + 1}
                  </h4>
                </div>

                {/* Sub-steps */}
                {(isCurrent || isCompleted) && (
                  <div className="mt-4 flex flex-col gap-3 pl-[18px] relative">
                    <StepItem label="DOSSIER" icon={<FileText className="w-4 h-4 stroke-[2.5]" />} isActive={stage === 'document' && isCurrent} isDone={isCompleted || (isCurrent && (stage === 'committee' || stage === 'evidence' || stage === 'feedback'))} />
                    <StepItem label="COMMITTEE" icon={<Users className="w-4 h-4 stroke-[2.5]" />} isActive={stage === 'committee' && isCurrent} isDone={isCompleted || (isCurrent && (stage === 'evidence' || stage === 'feedback'))} />
                    <StepItem label="VERDICT" icon={<CheckSquare className="w-4 h-4 stroke-[2.5]" />} isActive={(stage === 'evidence' || stage === 'feedback') && isCurrent} isDone={isCompleted} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StepItem({ label, icon, isActive, isDone }: { label: string, icon: React.ReactNode, isActive: boolean, isDone: boolean }) {
  const isPending = !isActive && !isDone;
  
  return (
    <div className="flex items-center gap-3 relative group">
      {/* Horizontal connector line */}
      <div className={`absolute left-0 top-1/2 w-4 h-[3px] -z-10 bg-black`}></div>
      
      <div 
        className={`w-7 h-7 rounded-md flex items-center justify-center transition-all bg-white border-2 border-black z-10 shrink-0
          ${isDone ? 'bg-[#00E5FF] text-black shadow-[2px_2px_0px_0px_#000]' : ''}
          ${isActive ? 'bg-[#FF2E93] text-white shadow-[3px_3px_0px_0px_#000] scale-105' : ''}
          ${isPending ? 'bg-white text-slate-300 border-slate-300' : ''}
        `}
      >
        {icon}
      </div>
      <span className={`font-comic text-xs uppercase tracking-wider ${isActive ? 'text-black font-bold bg-[#FF2E93] text-white px-1.5 py-0.5 border border-black shadow-[1px_1px_0px_0px_#000]' : (isDone ? 'text-slate-700' : 'text-slate-400')}`}>
        {label}
      </span>
    </div>
  );
}
