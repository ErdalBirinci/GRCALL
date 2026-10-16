import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { CheckSquare, Square, Upload, FileText, ChevronDown, ChevronUp, CheckCircle2, Clock, Circle } from 'lucide-react';
import { ISOModuleData } from '../data/isoModulesData';

import { TaskStatus } from '../types';

interface StandardModuleProps {
  data: ISOModuleData;
  taskState: Record<string, TaskStatus>;
  onTaskStatusChange: (id: string, status: TaskStatus) => void;
}

export const StandardModule = ({ data, taskState, onTaskStatusChange }: StandardModuleProps) => {
  const [expandedClauses, setExpandedClauses] = useState<Record<string, boolean>>({});

  const toggleClause = (id: string) => {
    setExpandedClauses(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };
  
  const updateTaskStatus = (id: string, status: TaskStatus) => {
    onTaskStatusChange(id, status);
  };

  const getTaskStatus = (id: string, initialComplete: boolean): TaskStatus => {
    return taskState[id] !== undefined ? taskState[id] : (initialComplete ? 'implemented' : 'not-started');
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#facc15] border-[3px] border-[#0f172a] shadow-[5px_5px_0px_#0f172a] p-5 rounded-2xl flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold font-heading uppercase text-white bg-[#ef4444] border border-[#0f172a] px-2 py-0.5 rounded">
            ISO 42001 CHAPTER
          </span>
          <h2 className="text-2xl font-bold font-heading text-[#0f172a] mt-1 uppercase">{data.title}</h2>
          <p className="text-[#0f172a] text-xs font-semibold mt-1">{data.description}</p>
        </div>
      </div>

      <div className="space-y-4">
        {data.subclauses.map((subclause) => {
          const isExpanded = expandedClauses[subclause.id] !== false; // Default expanded
          const totalTasks = subclause.tasks.length;
          const completedTasks = subclause.tasks.filter(t => getTaskStatus(t.id, t.completed) === 'implemented').length;
          const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

          return (
            <div key={subclause.id} className="bg-white border-[3px] border-[#0f172a] shadow-[5px_5px_0px_#0f172a] rounded-2xl overflow-hidden">
              <div 
                className="bg-[#fffdf0] px-6 py-4 flex items-center justify-between cursor-pointer border-b-[3px] border-[#0f172a] hover:bg-[#fef08a] transition-all"
                onClick={() => toggleClause(subclause.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#f97316] text-white border-[2px] border-[#0f172a] rounded-xl flex items-center justify-center font-bold font-heading text-sm shadow-[2px_2px_0px_#0f172a]">
                    {subclause.id}
                  </div>
                  <div>
                    <h3 className="font-bold font-heading text-[#0f172a] text-base uppercase">{subclause.title}</h3>
                    <p className="text-xs text-[#0f172a]/80 font-medium max-w-2xl mt-0.5 line-clamp-1">{subclause.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-3 hidden sm:flex">
                    <span className="text-xs font-bold font-heading text-[#0f172a] uppercase">{progress}% COMPLETED</span>
                    <div className="w-28 h-3 bg-slate-200 border border-[#0f172a] rounded-full overflow-hidden p-0.5">
                      <div 
                        className="h-full bg-[#06b6d4] rounded-full transition-all duration-500" 
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-[#0f172a] stroke-[3]" /> : <ChevronDown className="w-5 h-5 text-[#0f172a] stroke-[3]" />}
                </div>
              </div>

              {isExpanded && (
                <div className="p-5 bg-white space-y-3">
                  {subclause.tasks.map(task => {
                    const status = getTaskStatus(task.id, task.completed);
                    
                    return (
                      <div key={task.id} className={`flex items-start justify-between p-4 rounded-xl border-[2.5px] border-[#0f172a] transition-all ${status === 'implemented' ? 'bg-[#f0fdf4] shadow-[3px_3px_0px_#16a34a]' : status === 'in-progress' ? 'bg-[#f0f9ff] shadow-[3px_3px_0px_#0284c7]' : 'bg-[#fffdf0] shadow-[3px_3px_0px_#0f172a]'}`}>
                        <div className="flex items-start gap-3 flex-1">
                          <div className="mt-0.5 flex-shrink-0">
                            {status === 'implemented' ? (
                              <CheckCircle2 className="w-5 h-5 text-[#16a34a]" />
                            ) : status === 'in-progress' ? (
                              <Clock className="w-5 h-5 text-[#0284c7]" />
                            ) : (
                              <Circle className="w-5 h-5 text-slate-400" />
                            )}
                          </div>
                          <div className="flex flex-col">
                            <span className={`text-sm font-bold text-[#0f172a] ${status === 'implemented' ? 'line-through opacity-70' : ''}`}>
                              {task.text}
                            </span>
                            {task.evidence && (
                              <div className="flex items-center gap-1 mt-1.5 cursor-pointer w-max bg-white border border-[#0f172a] px-2 py-0.5 rounded shadow-[1px_1px_0px_#0f172a]">
                                <FileText className="w-3.5 h-3.5 text-[#06b6d4]" />
                                <span className="text-[10px] uppercase font-bold font-heading text-[#0f172a]">{task.evidence}</span>
                              </div>
                            )}
                            <div className="flex items-center gap-2 mt-3 mb-1">
                              <button 
                                onClick={() => updateTaskStatus(task.id, 'not-started')} 
                                className={`px-2.5 py-1 text-[11px] font-bold font-heading uppercase rounded-lg border-[2px] border-[#0f172a] transition-all cursor-pointer ${status === 'not-started' ? 'bg-[#ef4444] text-white shadow-[2px_2px_0px_#0f172a]' : 'bg-white text-[#0f172a] hover:bg-slate-100'}`}
                              >
                                Not Started
                              </button>
                              <button 
                                onClick={() => updateTaskStatus(task.id, 'in-progress')} 
                                className={`px-2.5 py-1 text-[11px] font-bold font-heading uppercase rounded-lg border-[2px] border-[#0f172a] transition-all cursor-pointer ${status === 'in-progress' ? 'bg-[#3b82f6] text-white shadow-[2px_2px_0px_#0f172a]' : 'bg-white text-[#0f172a] hover:bg-slate-100'}`}
                              >
                                In Progress
                              </button>
                              <button 
                                onClick={() => updateTaskStatus(task.id, 'implemented')} 
                                className={`px-2.5 py-1 text-[11px] font-bold font-heading uppercase rounded-lg border-[2px] border-[#0f172a] transition-all cursor-pointer ${status === 'implemented' ? 'bg-[#22c55e] text-white shadow-[2px_2px_0px_#0f172a]' : 'bg-white text-[#0f172a] hover:bg-slate-100'}`}
                              >
                                Implemented
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="flex-shrink-0 ml-4 hidden sm:block">
                          <button className="comic-btn-secondary text-[11px] py-1.5 px-3 flex items-center gap-1.5">
                            <Upload className="w-3.5 h-3.5" />
                            UPLOAD EVIDENCE
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

