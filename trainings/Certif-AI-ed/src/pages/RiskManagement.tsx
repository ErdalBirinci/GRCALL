import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { mockRisks } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import { Search, Plus, Filter, Info, X, Calendar, User as UserIcon, Clock, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { Risk } from '../types';

const IMPACT_LEVELS = ['Very Low', 'Low', 'Medium', 'High', 'Very High'] as const;
const LIKELIHOOD_LEVELS = ['Very High', 'High', 'Medium', 'Low', 'Very Low'] as const;

type ActionTask = {
  id: string;
  title: string;
  assignee: string;
  dueDate: string;
  status: 'Scheduled' | 'In Progress' | 'Completed';
};

export const RiskManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCell, setSelectedCell] = useState<{ impact: string, likelihood: string } | null>(null);
  const [selectedRisk, setSelectedRisk] = useState<Risk | null>(null);
  const [toast, setToast] = useState<{ id: string; message: string; type: 'success' | 'warning' } | null>(null);
  
  const showToast = (message: string, type: 'success' | 'warning') => {
    setToast({ id: Math.random().toString(), message, type });
    setTimeout(() => setToast(null), 4000);
  };
  
  const [actionTasks, setActionTasks] = useState<Record<string, ActionTask[]>>({
    'RSK-001': [
      { id: '1', title: 'Automate regular model bias tests', assignee: 'Data Science Team', dueDate: '2026-07-15', status: 'In Progress' },
      { id: '2', title: 'Add new training data', assignee: 'Data Engineer', dueDate: '2026-08-01', status: 'Scheduled' }
    ]
  });
  
  useEffect(() => {
    // Check for approaching deadlines on load
    const now = new Date();
    let nearingTask: string | null = null;
    let nearingDays = 999;
    
    Object.values(actionTasks).forEach((tasks) => {
      (tasks as ActionTask[]).forEach(task => {
        if (task.status !== 'Completed') {
          const due = new Date(task.dueDate);
          const diff = due.getTime() - now.getTime();
          const days = Math.ceil(diff / (1000 * 3600 * 24));
          if (days >= 0 && days <= 45 && days < nearingDays) { // Using 45 days just for demo purposes with mock data
            nearingTask = task.title;
            nearingDays = days;
          }
        }
      });
    });
    
    if (nearingTask) {
      setTimeout(() => {
        showToast(`Upcoming deadline (${nearingDays} days): ${nearingTask}`, 'warning');
      }, 500);
    }
  }, []); // Run on mount

  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Group risks by impact and likelihood
  const riskCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    mockRisks.forEach(risk => {
      const key = `${risk.likelihood}-${risk.impact}`;
      counts[key] = (counts[key] || 0) + 1;
    });
    return counts;
  }, []);

  const radarData = useMemo(() => {
    const impactMap: Record<string, number> = { 'Very Low': 1, 'Low': 2, 'Medium': 3, 'High': 4, 'Very High': 5 };
    const likelihoodMap: Record<string, number> = { 'Very Low': 1, 'Low': 2, 'Medium': 3, 'High': 4, 'Very High': 5 };

    const groups: Record<string, { impact: number, likelihood: number, count: number }> = {};
    mockRisks.forEach(risk => {
      if (!groups[risk.category]) groups[risk.category] = { impact: 0, likelihood: 0, count: 0 };
      groups[risk.category].impact += impactMap[risk.impact] || 0;
      groups[risk.category].likelihood += likelihoodMap[risk.likelihood] || 0;
      groups[risk.category].count += 1;
    });

    return Object.keys(groups).map(category => ({
      category,
      impact: groups[category].impact / groups[category].count,
      likelihood: groups[category].likelihood / groups[category].count,
    }));
  }, []);

  const filteredRisks = mockRisks.filter(risk => {
    const matchesSearch = risk.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          risk.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCell = selectedCell ? (risk.impact === selectedCell.impact && risk.likelihood === selectedCell.likelihood) : true;
    return matchesSearch && matchesCell;
  });

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case 'Very High': return 'danger';
      case 'High': return 'warning';
      case 'Medium': return 'info';
      default: return 'default';
    }
  };

  const getCellColor = (lIndex: number, iIndex: number) => {
    const lValue = 5 - lIndex;
    const iValue = iIndex + 1;
    const score = lValue * iValue;
    
    if (score >= 15) return 'bg-vp-red/100 hover:bg-red-600 text-white border-red-600';
    if (score >= 10) return 'bg-orange-400 hover:bg-orange-500 text-white border-orange-500';
    if (score >= 5) return 'bg-yellow-300 hover:bg-yellow-400 text-vp-dark border-yellow-400';
    return 'bg-emerald-400 hover:bg-vp-teal/100 text-white border-emerald-500';
  };

  const handleTaskStatusToggle = (riskId: string, taskId: string) => {
    setActionTasks(prev => {
      const tasks = prev[riskId] || [];
      const updatedTasks = tasks.map(t => {
        if (t.id === taskId) {
          const nextStatus = t.status === 'Scheduled' ? 'In Progress' : t.status === 'In Progress' ? 'Completed' : 'Scheduled';
          if (nextStatus === 'Completed') {
            showToast(`Task completed: ${t.title}`, 'success');
          }
          return { ...t, status: nextStatus };
        }
        return t;
      });
      return { ...prev, [riskId]: updatedTasks };
    });
  };

  const handleAddTask = (e: React.FormEvent, riskId: string) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    setActionTasks(prev => {
      const tasks = prev[riskId] || [];
      const newTask: ActionTask = {
        id: Math.random().toString(),
        title: newTaskTitle,
        assignee: 'Unassigned',
        dueDate: new Date().toISOString().split('T')[0],
        status: 'Scheduled'
      };
      return { ...prev, [riskId]: [...tasks, newTask] };
    });
    setNewTaskTitle('');
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold text-vp-dark">AI Risk Assessment (Clause 6)</h2>
          <p className="text-vp-dark/60 text-sm mt-1">Impact Assessment (AISIA) and risk management for artificial intelligence systems.</p>
        </div>
        <button className="bg-vp-teal text-vp-dark text-white px-4 py-2 rounded-md text-sm font-semibold shadow-md flex items-center gap-2 hover:bg-vp-teal/80 text-vp-dark transition">
          <Plus className="w-4 h-4" />
          Add New Risk
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1 border-vp-dark/10">
          <div className="p-4 border-b border-vp-dark/10 flex items-center gap-2 bg-vp-bg/60 rounded-t-xl">
            <h3 className="font-semibold text-vp-dark text-sm uppercase">Impact / Likelihood Matrix</h3>
            <Info className="w-4 h-4 text-slate-400" />
          </div>
          <CardContent className="p-6">
            <div className="flex">
              <div className="flex flex-col justify-end pr-4 pb-8 items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest -rotate-90 whitespace-nowrap mb-12">
                  Likelihood
                </span>
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="grid grid-cols-5 gap-1 mb-1">
                  {IMPACT_LEVELS.map((level, i) => (
                    <div key={level} className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-tight h-10 flex items-end justify-center pb-1">
                      {level.split(' ').map(w => <div key={w}>{w}</div>)}
                    </div>
                  ))}
                </div>
                <div className="grid grid-rows-5 gap-1 relative">
                  {LIKELIHOOD_LEVELS.map((likelihood, lIdx) => (
                    <div key={likelihood} className="flex gap-1 h-12">
                      <div className="absolute -left-12 w-10 text-right text-[10px] font-bold text-slate-400 uppercase flex items-center justify-end">
                        {likelihood}
                      </div>
                      {IMPACT_LEVELS.map((impact, iIdx) => {
                        const count = riskCounts[`${likelihood}-${impact}`] || 0;
                        const bgColor = getCellColor(lIdx, iIdx);
                        const isSelected = selectedCell?.impact === impact && selectedCell?.likelihood === likelihood;
                        
                        return (
                          <button
                            key={`${likelihood}-${impact}`}
                            className={`w-full h-full rounded shadow-md border transition-all relative overflow-hidden ${bgColor} ${isSelected ? 'ring-2 ring-blue-500 ring-offset-1 scale-[1.03] z-10' : 'opacity-90 hover:opacity-100'}`}
                            onClick={() => setSelectedCell(isSelected ? null : { impact, likelihood })}
                            title={`Impact: ${impact}, Likelihood: ${likelihood}`}
                          >
                            {count > 0 && (
                              <span className="absolute inset-0 flex items-center justify-center font-bold text-lg drop-shadow-md">
                                {count}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Impact
                  </span>
                </div>
              </div>
            </div>
            {selectedCell && (
              <div className="mt-6 p-3 bg-vp-teal/10 border border-blue-100 rounded-md text-sm flex justify-between items-center">
                <span className="text-blue-800 font-medium">Selected Cell: {selectedCell.likelihood} / {selectedCell.impact}</span>
                <button onClick={() => setSelectedCell(null)} className="text-vp-teal hover:text-blue-800 text-xs font-bold uppercase tracking-wider">
                  Clear
                </button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 border-vp-dark/10">
          <div className="p-4 border-b border-vp-dark/10 flex items-center gap-2 bg-vp-bg/60 rounded-t-xl">
            <h3 className="font-semibold text-vp-dark text-sm uppercase">Category Risk Analysis</h3>
            <Info className="w-4 h-4 text-slate-400" />
          </div>
          <CardContent className="p-6">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="category" />
                  <PolarRadiusAxis angle={30} domain={[0, 5]} />
                  <Radar name="Impact" dataKey="impact" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                  <Radar name="Likelihood" dataKey="likelihood" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 flex flex-col border-vp-dark/10">
          <CardContent className="p-0 flex-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-vp-dark/10 flex flex-col sm:flex-row gap-4 justify-between bg-white/60 backdrop-blur-3xl rounded-t-xl">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search Risk ID or Title..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2 w-full bg-vp-bg/60 border border-vp-dark/10 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="flex items-center justify-center gap-2 px-4 py-2 border border-vp-dark/10 rounded-md text-sm font-semibold text-vp-dark/90 shadow-md hover:bg-vp-bg/60 transition-colors">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>
            
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left">
                <thead className="text-[10px] text-slate-400 border-b border-vp-dark/10 uppercase tracking-widest bg-vp-bg/60 sticky top-0">
                  <tr>
                    <th className="px-5 py-3 font-bold">Risk ID</th>
                    <th className="px-5 py-3 font-bold">Risk Description</th>
                    <th className="px-5 py-3 font-bold text-center">Category</th>
                    <th className="px-5 py-3 font-bold text-center">Impact / Likelihood</th>
                    <th className="px-5 py-3 font-bold text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="text-xs">
                  {filteredRisks.map((risk) => (
                    <tr 
                      key={risk.id} 
                      className={`border-b border-slate-50 hover:bg-vp-teal/10/50 transition-colors cursor-pointer ${selectedRisk?.id === risk.id ? 'bg-vp-teal/10' : ''}`}
                      onClick={() => setSelectedRisk(risk)}
                    >
                      <td className="px-5 py-4 font-medium text-vp-dark whitespace-nowrap">
                        {risk.id}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-vp-dark">{risk.title}</div>
                        <div className="text-vp-dark/60 mt-1 line-clamp-1">{risk.description}</div>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <Badge variant="default">{risk.category}</Badge>
                      </td>
                      <td className="px-5 py-4 text-center space-y-1.5 flex flex-col items-center">
                        <Badge variant={getImpactBadge(risk.impact)}>{risk.impact}</Badge>
                        <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Likelihood: {risk.likelihood}</div>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <Badge variant={risk.status === 'Open' ? 'danger' : 'success'}>
                          {risk.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                  {filteredRisks.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-5 py-8 text-center text-vp-dark/60">
                        {selectedCell ? 'There are no risks in this cell.' : 'No risks found matching search criteria.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {selectedRisk && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm" onClick={() => setSelectedRisk(null)}>
          <div 
            className="w-full max-w-lg bg-white/60 backdrop-blur-3xl h-full shadow-2xl flex flex-col animate-in slide-in-from-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-vp-dark/10 flex items-start justify-between bg-vp-bg/60">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant={selectedRisk.status === 'Open' ? 'danger' : 'success'}>{selectedRisk.status}</Badge>
                  <span className="text-sm font-bold text-vp-dark/60">{selectedRisk.id}</span>
                </div>
                <h2 className="text-xl font-bold text-vp-dark">{selectedRisk.title}</h2>
                <p className="text-sm text-vp-dark/60 mt-2">{selectedRisk.description}</p>
              </div>
              <button 
                onClick={() => setSelectedRisk(null)}
                className="p-2 text-slate-400 hover:text-vp-dark/90 bg-white/60 backdrop-blur-3xl rounded-full border border-vp-dark/10 shadow-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
              <h3 className="font-bold text-vp-dark text-sm uppercase tracking-wide border-b border-vp-dark/10 pb-2 mb-4">Action Plan</h3>
              
              <div className="space-y-3 mb-6">
                {(actionTasks[selectedRisk.id] || []).length === 0 && (
                  <div className="p-4 border border-dashed border-vp-dark/10 rounded-xl text-center text-vp-dark/60 text-sm">
                    No action plan has been created for this risk yet.
                  </div>
                )}
                {(actionTasks[selectedRisk.id] || []).map(task => (
                  <div key={task.id} className={`p-4 border rounded-xl transition-colors ${task.status === 'Completed' ? 'bg-vp-bg/60 border-vp-dark/10' : 'bg-white/60 backdrop-blur-3xl border-vp-dark/10 hover:border-blue-200 hover:shadow-md'}`}>
                    <div className="flex items-start gap-3">
                      <button 
                        onClick={() => handleTaskStatusToggle(selectedRisk.id, task.id)}
                        className={`mt-0.5 flex-shrink-0 transition-colors ${task.status === 'Completed' ? 'text-emerald-500' : task.status === 'In Progress' ? 'text-blue-500' : 'text-slate-300 hover:text-blue-500'}`}
                      >
                        {task.status === 'Completed' ? <CheckCircle2 className="w-5 h-5" /> : task.status === 'In Progress' ? <Clock className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium ${task.status === 'Completed' ? 'text-vp-dark/60 line-through' : 'text-vp-dark'}`}>
                          {task.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 mt-2">
                          <div className="flex items-center gap-1.5 text-xs text-vp-dark/60">
                            <UserIcon className="w-3.5 h-3.5" />
                            {task.assignee}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-vp-dark/60">
                            <Calendar className="w-3.5 h-3.5" />
                            {task.dueDate}
                          </div>
                          <div className="bg-vp-bg/80 text-vp-dark/80 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide">
                            {task.status}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={(e) => handleAddTask(e, selectedRisk.id)} className="mt-4 p-4 bg-vp-bg/60 rounded-xl border border-vp-dark/10">
                <h4 className="text-xs font-bold text-vp-dark uppercase tracking-wide mb-3">Add New Task</h4>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Action title..."
                    className="flex-1 bg-white/60 backdrop-blur-3xl border border-vp-dark/10 rounded text-sm px-3 py-2 text-vp-dark focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  <button 
                    type="submit"
                    disabled={!newTaskTitle.trim()}
                    className="bg-vp-dark text-white text-white px-4 py-2 rounded text-sm font-semibold hover:bg-slate-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className={`flex items-start gap-3 px-4 py-3 rounded-xl shadow-lg border ${
            toast.type === 'success' 
              ? 'bg-vp-teal/10 border-emerald-200 text-emerald-800' 
              : 'bg-amber-50 border-amber-200 text-amber-800'
          }`}>
            <div className="mt-0.5 flex-shrink-0">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-500" />
              )}
            </div>
            <div>
              <p className="text-sm font-semibold">
                {toast.type === 'success' ? 'Success' : 'Warning'}
              </p>
              <p className="text-xs mt-0.5 opacity-90">{toast.message}</p>
            </div>
            <button 
              onClick={() => setToast(null)}
              className="ml-4 text-slate-400 hover:text-vp-dark/80 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

