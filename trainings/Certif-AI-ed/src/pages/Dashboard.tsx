import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { MaturityRoadmap } from '../components/MaturityRoadmap';
import { ReadinessGauge } from '../components/ReadinessGauge';
import { mockDashboardStats, mockComplianceTrend, mockRisks } from '../data/mockData';
import { ShieldAlert, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { Star } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Badge } from '../components/ui/Badge';
import { TaskStatus, GameState } from '../types';
import { isoModules } from '../data/isoModulesData';
import { motion } from 'motion/react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316'];

interface DashboardProps {
  taskState?: Record<string, TaskStatus>;
  gameState?: GameState;
  onGameAction?: (actionType: 'request_budget' | 'team_event') => void;
}

export const Dashboard = ({ taskState = {}, gameState, onGameAction }: DashboardProps) => {
  const { totalTasks, completedTasks, compliancePercentage } = useMemo(() => {
    let total = 0;
    let completed = 0;
    Object.values(isoModules).forEach(module => {
      module.subclauses.forEach(subclause => {
        subclause.tasks.forEach(task => {
          total++;
          const status = taskState[task.id] !== undefined ? taskState[task.id] : (task.completed ? 'implemented' : 'not-started');
          if (status === 'implemented') {
            completed++;
          }
        });
      });
    });
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { totalTasks: total, completedTasks: completed, compliancePercentage: percentage };
  }, [taskState]);

  const categoryDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    mockRisks.forEach(risk => {
      counts[risk.category] = (counts[risk.category] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={itemVariants} className="bg-[#facc15] border-[3px] border-[#0f172a] shadow-[5px_5px_0px_#0f172a] p-5 rounded-2xl flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold font-heading uppercase text-white bg-[#ef4444] border border-[#0f172a] px-2 py-0.5 rounded">
            COMMAND CENTER
          </span>
          <h2 className="text-2xl font-bold font-heading text-[#0f172a] mt-1 uppercase">AIMS DASHBOARD</h2>
          <p className="text-[#0f172a] text-xs font-semibold mt-0.5">Real-time status of ISO 42001 Artificial Intelligence Management System.</p>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          <MaturityRoadmap percentage={compliancePercentage} />
        </motion.div>
        <motion.div variants={itemVariants} className="lg:col-span-1 h-full">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>ISO 42001 Readiness Status</CardTitle>
            </CardHeader>
            <CardContent>
              <ReadinessGauge percentage={compliancePercentage} />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <motion.div variants={itemVariants}>
          <div className="bg-white border-[3px] border-[#0f172a] shadow-[4px_4px_0px_#0f172a] p-5 rounded-2xl flex items-center gap-4 hover:bg-[#fffdf0] transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#06b6d4] border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a] flex items-center justify-center text-white">
              <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-[10px] font-bold font-heading text-[#0f172a] uppercase tracking-wider">COMPLIANCE SCORE</p>
              <h3 className="text-3xl font-bold font-heading text-[#0f172a] mt-0.5">{compliancePercentage}%</h3>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="bg-white border-[3px] border-[#0f172a] shadow-[4px_4px_0px_#0f172a] p-5 rounded-2xl flex items-center gap-4 hover:bg-[#fffdf0] transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#ef4444] border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a] flex items-center justify-center text-white">
              <ShieldAlert className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-[10px] font-bold font-heading text-[#0f172a] uppercase tracking-wider">OPEN RISKS</p>
              <h3 className="text-3xl font-bold font-heading text-[#ef4444] mt-0.5">{mockDashboardStats.openRisks}</h3>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="bg-white border-[3px] border-[#0f172a] shadow-[4px_4px_0px_#0f172a] p-5 rounded-2xl flex items-center gap-4 hover:bg-[#fffdf0] transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#f97316] border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a] flex items-center justify-center text-white">
              <Clock className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-[10px] font-bold font-heading text-[#0f172a] uppercase tracking-wider">PENDING TASKS</p>
              <h3 className="text-3xl font-bold font-heading text-[#0f172a] mt-0.5">{totalTasks - completedTasks}</h3>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="bg-white border-[3px] border-[#0f172a] shadow-[4px_4px_0px_#0f172a] p-5 rounded-2xl flex items-center gap-4 hover:bg-[#fffdf0] transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#22c55e] border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a] flex items-center justify-center text-white">
              <AlertCircle className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-[10px] font-bold font-heading text-[#0f172a] uppercase tracking-wider">IMPLEMENTED CONTROLS</p>
              <h3 className="text-3xl font-bold font-heading text-[#0f172a] mt-0.5">
                {completedTasks} <span className="text-sm text-slate-500 font-sans">/ {totalTasks}</span>
              </h3>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Management Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row gap-3">
            <button 
              onClick={() => onGameAction && onGameAction('request_budget')}
              className="flex-1 bg-[#22c55e] hover:bg-[#16a34a] text-white border-[2.5px] border-[#0f172a] font-bold font-heading py-3 px-6 rounded-xl transition-all shadow-[3px_3px_0px_#0f172a] flex items-center justify-between cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
            >
              <span className="uppercase text-sm tracking-wide">Request Budget Increase</span>
              <span className="text-xs bg-white text-[#0f172a] border border-[#0f172a] px-2 py-0.5 rounded-md font-heading">+ $50,000</span>
            </button>
            <button 
              onClick={() => onGameAction && onGameAction('team_event')}
              disabled={gameState ? gameState.budget < 5000 : false}
              className="flex-1 bg-[#f97316] hover:bg-[#ea580c] text-white border-[2.5px] border-[#0f172a] font-bold font-heading py-3 px-6 rounded-xl transition-all shadow-[3px_3px_0px_#0f172a] flex items-center justify-between disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
            >
              <span className="uppercase text-sm tracking-wide">Organize Team Event</span>
              <span className="text-xs bg-white text-[#0f172a] border border-[#0f172a] px-2 py-0.5 rounded-md font-heading">- $5,000 / + 20% Morale</span>
            </button>
          </CardContent>
        </Card>
      </motion.div>

      {gameState && gameState.achievements.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Unlocked Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {gameState.achievements.map((ach, idx) => (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: idx * 0.1 }}
                    key={idx} 
                    className="flex items-center gap-2 bg-[#facc15] border-[2px] border-[#0f172a] px-4 py-2 rounded-xl text-[#0f172a] text-xs font-bold font-heading uppercase shadow-[2px_2px_0px_#0f172a]"
                  >
                    <Star className="w-4 h-4 fill-[#0f172a] text-[#0f172a]" />
                    {ach}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Compliance Trend (6 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockComplianceTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.6}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" />
                    <XAxis dataKey="month" stroke="#0f172a" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#0f172a" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip wrapperClassName="rounded-xl border-[2px] border-[#0f172a] shadow-[3px_3px_0px_#0f172a]" />
                    <Area type="monotone" dataKey="score" stroke="#0f172a" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-1">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Risk Category Distribution</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="h-[300px] w-full flex flex-col items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryDistribution}
                      cx="50%"
                      cy="45%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                      dataKey="value"
                      stroke="#0f172a"
                      strokeWidth={2}
                    >
                      {categoryDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => [`${value} Risks`, 'Amount']}
                      contentStyle={{ borderRadius: '12px', border: '2px solid #0f172a', boxShadow: '3px 3px 0px #0f172a', fontWeight: 'bold' }}
                    />
                    <Legend 
                      layout="horizontal" 
                      verticalAlign="bottom" 
                      align="center"
                      iconType="circle"
                      wrapperStyle={{ fontSize: '11px', fontWeight: 700, color: '#0f172a' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>High Priority AI Risks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockRisks.filter(r => r.impact === 'Very High' || r.impact === 'High').slice(0, 4).map((risk, index) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    key={risk.id} 
                    className="flex flex-col gap-2 p-4 rounded-xl border-[2.5px] border-[#0f172a] bg-[#fffdf0] hover:bg-[#fef08a] transition-all cursor-default shadow-[3px_3px_0px_#0f172a]"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <Badge variant={risk.impact === 'Very High' ? 'danger' : 'warning'}>
                        {risk.impact}
                      </Badge>
                      <span className="text-[10px] text-[#0f172a] font-bold font-heading">{risk.id}</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold font-heading text-[#0f172a] line-clamp-2" title={risk.title}>{risk.title}</h4>
                      <p className="text-xs text-[#0f172a]/80 mt-1 line-clamp-2 font-medium" title={risk.description}>{risk.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-3">
                      <span className="text-[10px] text-[#0f172a] font-bold uppercase tracking-wide px-2 py-0.5 bg-white rounded border border-[#0f172a] shadow-[1px_1px_0px_#0f172a]">{risk.category}</span>
                      <span className={`text-[10px] font-bold uppercase font-heading ${risk.status === 'Open' ? 'text-[#ef4444]' : 'text-[#3b82f6]'}`}>{risk.status}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Event History Log</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-[320px] overflow-y-auto pr-2">
                {gameState?.eventHistory && gameState.eventHistory.length > 0 ? (
                  gameState.eventHistory.map((historyItem, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex flex-col gap-1 p-4 rounded-xl border-[2.5px] border-[#0f172a] bg-white shadow-[3px_3px_0px_#0f172a]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold font-heading text-[#0f172a] bg-[#facc15] border border-[#0f172a] px-2 py-0.5 rounded-md shadow-[1px_1px_0px_#0f172a] uppercase">DAY {historyItem.day}</span>
                        <h4 className="text-sm font-bold font-heading text-[#0f172a] uppercase">{historyItem.eventTitle}</h4>
                      </div>
                      <p className="text-xs text-[#0f172a] mt-1 font-medium">
                        <span className="font-bold font-heading uppercase text-[#06b6d4]">DECISION:</span> {historyItem.chosenOption}
                      </p>
                      <div className="flex gap-3 mt-2 text-xs font-bold font-heading">
                        {historyItem.xpEffect !== 0 && (
                          <span className={historyItem.xpEffect > 0 ? "text-[#06b6d4] bg-[#06b6d4]/10 border border-[#0f172a] px-1.5 py-0.5 rounded" : "text-[#ef4444] bg-[#ef4444]/10 border border-[#0f172a] px-1.5 py-0.5 rounded"}>
                            {historyItem.xpEffect > 0 ? '+' : ''}{historyItem.xpEffect} XP
                          </span>
                        )}
                        {historyItem.budgetEffect !== 0 && (
                          <span className={historyItem.budgetEffect > 0 ? "text-[#16a34a] bg-[#16a34a]/10 border border-[#0f172a] px-1.5 py-0.5 rounded" : "text-[#ef4444] bg-[#ef4444]/10 border border-[#0f172a] px-1.5 py-0.5 rounded"}>
                            {historyItem.budgetEffect > 0 ? '+' : ''}${Math.abs(historyItem.budgetEffect).toLocaleString()}
                          </span>
                        )}
                        {historyItem.moraleEffect !== 0 && (
                          <span className={historyItem.moraleEffect > 0 ? "text-[#a855f7] bg-[#a855f7]/10 border border-[#0f172a] px-1.5 py-0.5 rounded" : "text-[#f97316] bg-[#f97316]/10 border border-[#0f172a] px-1.5 py-0.5 rounded"}>
                            {historyItem.moraleEffect > 0 ? '+' : ''}{historyItem.moraleEffect}% MORALE
                          </span>
                        )}
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-8 text-[#0f172a]/60 text-xs font-bold font-heading uppercase italic">
                    NO INCIDENT RECORDS YET. KEEP MANAGING YOUR AIMS TO SEE HISTORY HERE!
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
};

