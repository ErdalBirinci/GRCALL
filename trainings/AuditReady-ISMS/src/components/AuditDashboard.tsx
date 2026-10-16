import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, BarChartIcon, Activity, Calendar, AlertTriangle, AlertCircle, Target, Briefcase, ClipboardList, ListChecks, StickyNote, TrendingDown, CheckSquare, TrendingUp, ShieldAlert, ArrowRight } from 'lucide-react';

export function AuditDashboard({ branding }: { branding?: any }) {
  const [activeTab, setActiveTab] = useState('overview');

  const progressPercent = 78;
  const risksCount = 12;
  const pendingCapaCount = 5;
  const soaCount = 82;

  return (
    <div className="flex flex-col h-full bg-cyan-100 relative border-4 border-black rounded-xl shadow-[8px_8px_0_#000] overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border-b-4 border-black bg-blue-500 shrink-0 gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5 text-white">
            <div className="w-10 h-10 rounded-lg bg-yellow-400 border-2 border-black flex items-center justify-center comic-burst -rotate-6 shadow-[2px_2px_0_#000]">
              <ShieldCheck className="w-6 h-6 text-black stroke-[3px]" />
            </div>
            <h2 className="text-3xl font-display font-bold tracking-widest text-white drop-shadow-[2px_2px_0_#000]" style={{textShadow: "2px 2px 0px #000"}}>Audit Dashboard!</h2>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 bg-white border-2 border-black p-1.5 rounded-lg shadow-[2px_2px_0_#000] comic-panel-tilt-right">
          {[
            { id: 'overview', icon: BarChartIcon, label: 'Overview' },
            { id: 'activity', icon: Activity, label: 'Activity' },
            { id: 'alerts', icon: AlertCircle, label: 'Alerts', badge: true }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-sm font-display tracking-widest uppercase font-bold rounded border-2 transition-all flex items-center gap-1.5 ${
                activeTab === tab.id 
                  ? 'bg-yellow-300 border-black text-black shadow-[2px_2px_0_#000] -translate-y-0.5' 
                  : 'bg-white border-transparent text-slate-600 hover:border-slate-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {tab.badge && <span className="ml-1 w-2.5 h-2.5 bg-red-500 border border-black rounded-full animate-pulse" />}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        {activeTab === 'overview' && (
          <div className="space-y-8 max-w-5xl mx-auto">
            
            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="bg-white border-4 border-black rounded-xl p-5 shadow-[4px_4px_0_#000] comic-panel-tilt-left">
                <div className="flex items-center justify-between mb-2">
                  <div className="bg-yellow-300 border-2 border-black px-2 py-1 shadow-[2px_2px_0px_#000] text-black font-bold text-[11px] uppercase tracking-wider -rotate-2 inline-block">Active Risks</div>
                  <div className="p-1.5 bg-red-400 text-black border-2 border-black rounded-lg"><AlertTriangle className="w-5 h-5 stroke-[3px]" /></div>
                </div>
                <div className="text-5xl font-display font-black text-black">{risksCount}</div>
                <div className="flex items-center gap-1 mt-2 text-xs font-bold text-red-600">
                  <TrendingUp className="w-4 h-4 stroke-[3px]" />
                  <span>CRITICAL!</span>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }} className="bg-white border-4 border-black rounded-xl p-5 shadow-[4px_4px_0_#000] comic-panel-tilt-right">
                <div className="flex items-center justify-between mb-2">
                  <div className="bg-emerald-300 border-2 border-black px-2 py-1 shadow-[2px_2px_0px_#000] text-black font-bold text-[11px] uppercase tracking-wider rotate-2 inline-block">Pending CAPAs</div>
                  <div className="p-1.5 bg-emerald-400 text-black border-2 border-black rounded-lg"><CheckSquare className="w-5 h-5 stroke-[3px]" /></div>
                </div>
                <div className="text-5xl font-display font-black text-black">{pendingCapaCount}</div>
                <div className="flex items-center gap-1 mt-2 text-xs font-bold text-emerald-700">
                  <TrendingDown className="w-4 h-4 stroke-[3px]" />
                  <span>Getting better</span>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.2 }} className="bg-white border-4 border-black rounded-xl p-5 shadow-[4px_4px_0_#000] comic-panel-tilt-left">
                <div className="flex items-center justify-between mb-2">
                  <div className="bg-blue-300 border-2 border-black px-2 py-1 shadow-[2px_2px_0px_#000] text-black font-bold text-[11px] uppercase tracking-wider -rotate-2 inline-block">Total Controls</div>
                  <div className="p-1.5 bg-blue-400 text-black border-2 border-black rounded-lg"><ListChecks className="w-5 h-5 stroke-[3px]" /></div>
                </div>
                <div className="text-5xl font-display font-black text-black">{soaCount} <span className="text-xl text-slate-500 font-medium drop-shadow-none">/ 93</span></div>
                <div className="flex items-center gap-1 mt-2 text-xs font-bold text-blue-700">
                  <Activity className="w-4 h-4 stroke-[3px]" />
                  <span>In progress</span>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.3 }} className="bg-white border-4 border-black rounded-xl p-5 shadow-[4px_4px_0_#000] comic-panel-tilt-right">
                <div className="flex items-center justify-between mb-2">
                  <div className="bg-purple-300 border-2 border-black px-2 py-1 shadow-[2px_2px_0px_#000] text-black font-bold text-[11px] uppercase tracking-wider rotate-2 inline-block">Score</div>
                  <div className="p-1.5 bg-purple-400 text-black border-2 border-black rounded-lg"><Target className="w-5 h-5 stroke-[3px]" /></div>
                </div>
                <div className="text-5xl font-display font-black text-black">{progressPercent}%</div>
                <div className="flex items-center gap-1 mt-2 text-xs font-bold text-purple-700">
                  <TrendingUp className="w-4 h-4 stroke-[3px]" />
                  <span>Nearing completion!</span>
                </div>
              </motion.div>
            </div>

            {/* Main Readiness Panel */}
            <div className="mx-auto w-full bg-yellow-300 border-4 border-black rounded-xl p-8 shadow-[8px_8px_0_#000] mb-8 text-center relative overflow-hidden comic-panel-tilt-left">
              <div className="inline-block bg-white border-4 border-black px-6 py-2 mb-8 comic-panel-tilt-right shadow-[4px_4px_0_#ef4444] rotate-3">
                <h3 className="text-3xl font-display font-bold text-black uppercase tracking-widest">ISMS Audit Readiness!</h3>
              </div>
              
              <div className="relative flex items-center justify-center mx-auto w-48 h-48 mb-6 shrink-0 bg-white border-4 border-black rounded-full shadow-[inset_4px_4px_0_#000]">
                <svg className="absolute inset-0 w-full h-full transform -rotate-90 p-2" viewBox="0 0 160 160">
                   <circle cx="80" cy="80" r="70" stroke="#f1f5f9" strokeWidth="12" fill="transparent" />
                   <circle cx="80" cy="80" r="70" stroke="#3b82f6" strokeWidth="12" fill="transparent" strokeDasharray="440" strokeDashoffset={440 - (440 * progressPercent) / 100} className="transition-all duration-1000 ease-out" strokeLinecap="round" />
                </svg>
                <div className="text-6xl font-display font-black text-black tracking-tighter relative z-10 drop-shadow-[2px_2px_0_#fbbf24]">{progressPercent}%</div>
              </div>
              
              <div className="bg-white border-2 border-black inline-block px-4 py-2 rounded-xl comic-speech mb-6 comic-panel-tilt-right shadow-[4px_4px_0_#000]">
                <p className="text-lg font-bold text-black">
                  POW! We are <span className="text-blue-600">{progressPercent}%</span> ready for the audit!
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 border-t-4 border-black pt-6 bg-white rounded-xl p-4 shadow-[4px_4px_0_#000]">
                <div className="text-center">
                  <div className="text-4xl font-display font-black text-black">12</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Policies</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-display font-black text-black">4</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Risks</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-display font-black text-black">82</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Controls</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-display font-black text-black">5</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">CAPAs</div>
                </div>
              </div>
            </div>

            {/* Action Items */}
            <div className="bg-orange-50 border-4 border-black rounded-xl p-6 shadow-[8px_8px_0_#000] comic-panel-tilt-right comic-speed-lines">
              <h3 className="text-2xl font-display font-bold text-black uppercase tracking-widest mb-6 bg-yellow-300 inline-block px-4 py-1 border-2 border-black shadow-[2px_2px_0_#000] -rotate-2">Next Actions!</h3>
              
              <div className="space-y-4">
                {[
                  { title: 'Review Access Control Policy', urgency: 'High', color: 'bg-red-300' },
                  { title: 'Complete Vendor Risk Assessment', urgency: 'Medium', color: 'bg-yellow-300' },
                  { title: 'Update Incident Response Plan', urgency: 'Medium', color: 'bg-yellow-300' },
                  { title: 'Schedule Annual Awareness Training', urgency: 'Low', color: 'bg-emerald-300' }
                ].map((action, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-xl shadow-[4px_4px_0_#000] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_#000] transition-all cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 border-2 border-black rounded-lg ${action.color} shadow-[2px_2px_0_#000] comic-panel-tilt-left`}>
                        <ArrowRight className="w-5 h-5 text-black stroke-[3px]" />
                      </div>
                      <span className="font-bold text-black text-lg">{action.title}</span>
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest border-2 border-black px-2 py-1 bg-white shadow-[2px_2px_0_#000]">{action.urgency}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {activeTab !== 'overview' && (
          <div className="flex items-center justify-center h-64 bg-slate-100 border-4 border-black border-dashed rounded-xl comic-halftone">
            <div className="text-center bg-white p-6 border-4 border-black rounded-xl shadow-[8px_8px_0_#000] comic-speech comic-panel-tilt-right">
              <h3 className="text-2xl font-display font-bold mb-2 uppercase">BAM! Tab Under Construction</h3>
              <p className="font-bold text-slate-600">This area is being drawn by our artists.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
