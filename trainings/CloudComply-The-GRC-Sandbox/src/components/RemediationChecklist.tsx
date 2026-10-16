import React from 'react';
import { Task } from '../types';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  tasks: Task[];
  scenarioTitle: string | null;
}

export function RemediationChecklist({ tasks, scenarioTitle }: Props) {
  return (
    <div className="comic-panel overflow-hidden flex flex-col h-full flex-1">
      <div className="bg-yellow-100 border-b-4 border-black px-5 py-4">
        <h3 className="text-xs font-bold text-black uppercase tracking-wider mb-1">Remediation Checklist</h3>
        <p className="text-[11px] text-gray-800">{scenarioTitle || 'No active scenario'}</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {tasks.map((task, index) => (
          <motion.div 
            key={task.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-3 rounded-xl border \${task.completed ? 'comic-panel-yellow' : 'bg-white border-slate-200'} transition-colors`}
          >
            <div className="flex gap-3">
              <div className="shrink-0 mt-0.5">
                {task.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-600" />
                )}
              </div>
              <div className="flex-1">
                <h4 className={`text-sm font-bold font-display tracking-wide \${task.completed ? 'text-emerald-900 line-through opacity-70' : 'text-black'}`}>
                  {task.title}
                </h4>
                
                {task.frameworks && task.frameworks.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {task.frameworks.map((fw, i) => (
                      <span 
                        key={i} 
                        className={`inline-flex items-center text-[9px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider \${
                          task.completed 
                            ? 'bg-emerald-200 text-emerald-800' 
                            : 'bg-slate-100 text-gray-900'
                        }`}
                      >
                        {fw}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
        
        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-slate-600 p-6 text-center">
            <CheckCircle2 className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm">No pending remediation tasks.</p>
          </div>
        )}
      </div>
    </div>
  );
}
