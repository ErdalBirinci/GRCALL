import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, BarChart2, Award, Star, Lock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Metrics, LeaderboardEntry } from '../types';
import { ACHIEVEMENTS } from '../data';
import html2pdf from 'html2pdf.js';

// --- VISUAL 1: Dynamic Background ---
export function DynamicBackground({ metrics }: { metrics: Metrics }) {
  const isDanger = metrics.riskResilience < 40;
  
  useEffect(() => {
      document.body.style.backgroundColor = isDanger ? '#fee2e2' : '#fdfdfd';
      document.body.style.backgroundImage = isDanger ? 'radial-gradient(circle at 50% 0%, rgba(244, 63, 94, 0.15) 0%, transparent 60%), radial-gradient(#ef4444 1.5px, transparent 1.5px)' : 'radial-gradient(#06b6d4 1.5px, transparent 1.5px)';
  }, [isDanger]);

  return null;
}

// --- VISUAL 2 / FUNCTIONAL 2: Dashboard Chart Modal ---
export function DashboardModal({ isOpen, onClose, history, currentMetrics }: { isOpen: boolean, onClose: () => void, history: any[], currentMetrics: Metrics }) {
  if (!isOpen) return null;

  const data = history.map((h, i) => ({
    name: `Turn ${i+1}`,
    Performance: h.currentMetrics?.performance || 0,
    Risk: h.currentMetrics?.riskResilience || 0,
    Compliance: h.currentMetrics?.integrity || 0,
    Culture: h.currentMetrics?.cultureAgility || 0,
  }));
  
  if (data.length > 0) {
    data.push({
        name: 'Current',
        Performance: currentMetrics.performance,
        Risk: currentMetrics.riskResilience,
        Compliance: currentMetrics.integrity,
        Culture: currentMetrics.cultureAgility
    })
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-white backdrop-blur-md z-[60] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white w-full max-w-4xl border border-black rounded-2xl comic-shadow overflow-hidden flex flex-col text-black"
        >
          <div className="flex justify-between items-center p-5 border-b border-black bg-white">
            <h2 className="text-xl font-bold text-black flex items-center gap-2.5 font-mono tracking-wide uppercase">
              <BarChart2 className="w-5 h-5 text-cyan-400" /> Executive Metrics Dashboard
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-colors cursor-pointer text-gray-700 hover:text-black">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 h-[420px] bg-white">
             {data.length < 2 ? (
                 <div className="h-full flex items-center justify-center text-gray-700 font-mono text-base uppercase tracking-wider">No trend data recorded yet. Execute decisions to view telemetry.</div>
             ) : (
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.2} stroke="#475569" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tick={{fontFamily: 'JetBrains Mono'}} />
                        <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} tick={{fontFamily: 'JetBrains Mono'}} />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #334155', boxShadow: '0 10px 25px rgba(0,0,0,0.5)', backgroundColor: '#0f172a', color: '#f8fafc', fontFamily: 'JetBrains Mono', fontSize: '13px' }} />
                        <Legend wrapperStyle={{fontFamily: 'JetBrains Mono', fontSize: '13px', paddingTop: '10px'}} />
                        <Line type="monotone" dataKey="Performance" stroke="#38bdf8" strokeWidth={3} dot={{ r: 5, fill: '#0f172a', strokeWidth: 2 }} activeDot={{ r: 7 }} />
                        <Line type="monotone" dataKey="Risk" stroke="#f43f5e" strokeWidth={3} dot={{ r: 5, fill: '#0f172a', strokeWidth: 2 }} activeDot={{ r: 7 }} />
                        <Line type="monotone" dataKey="Compliance" stroke="#10b981" strokeWidth={3} dot={{ r: 5, fill: '#0f172a', strokeWidth: 2 }} activeDot={{ r: 7 }} />
                        <Line type="monotone" dataKey="Culture" stroke="#f59e0b" strokeWidth={3} dot={{ r: 5, fill: '#0f172a', strokeWidth: 2 }} activeDot={{ r: 7 }} />
                    </LineChart>
                </ResponsiveContainer>
             )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// --- GAMIFICATION 1: Achievements Modal ---
export function AchievementsModal({ isOpen, onClose, unlockedIds }: { isOpen: boolean, onClose: () => void, unlockedIds: string[] }) {
    if (!isOpen) return null;
    
    return (
        <AnimatePresence>
          <div className="fixed inset-0 bg-white backdrop-blur-md z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-2xl border border-black rounded-2xl comic-shadow overflow-hidden flex flex-col max-h-[80vh] text-black"
            >
              <div className="flex justify-between items-center p-5 border-b border-black bg-white">
                <h2 className="text-xl font-bold text-black flex items-center gap-2.5 font-mono uppercase tracking-wide">
                  <Trophy className="w-5 h-5 text-amber-400" /> Boardroom Trophies & Achievements
                </h2>
                <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-colors cursor-pointer text-gray-700 hover:text-black"><X className="w-5 h-5" /></button>
              </div>
              <div className="p-6 overflow-y-auto custom-scrollbar grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white">
                  {ACHIEVEMENTS.map(ach => {
                      const isUnlocked = unlockedIds.includes(ach.id);
                      return (
                          <div key={ach.id} className={`p-4 border rounded-xl transition-all ${isUnlocked ? 'bg-cyan-950/30 border-cyan-500/40 shadow-lg shadow-cyan-500/10' : 'bg-white border-black opacity-50'} flex gap-3.5 items-start`}>
                              <div className={`p-2.5 border rounded-xl ${isUnlocked ? 'bg-amber-400/20 text-amber-400 border-amber-400/40' : 'bg-white text-gray-700 border-black'}`}>
                                  {isUnlocked ? <Award className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                              </div>
                              <div>
                                  <h3 className={`font-mono text-sm font-bold uppercase tracking-wider ${isUnlocked ? 'text-black' : 'text-gray-700'}`}>{ach.title}</h3>
                                  <p className="text-xs text-black mt-1 leading-relaxed">{ach.description}</p>
                              </div>
                          </div>
                      )
                  })}
              </div>
            </motion.div>
          </div>
        </AnimatePresence>
    );
}

// --- GAMIFICATION 2: Leaderboard Modal ---
export function LeaderboardModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    const [scores, setScores] = useState<LeaderboardEntry[]>([]);
    
    useEffect(() => {
        if (isOpen) {
            const saved = localStorage.getItem('grc_leaderboard');
            if (saved) {
                setScores(JSON.parse(saved).sort((a: any, b: any) => b.points - a.points));
            }
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
          <div className="fixed inset-0 bg-white backdrop-blur-md z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-xl border border-black rounded-2xl comic-shadow overflow-hidden flex flex-col max-h-[80vh] text-black"
            >
              <div className="flex justify-between items-center p-5 border-b border-black bg-white">
                <h2 className="text-xl font-bold text-black flex items-center gap-2.5 font-mono tracking-wide uppercase">
                  <Star className="w-5 h-5 text-amber-400" /> Executive Boardroom Leaderboard
                </h2>
                <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-colors cursor-pointer text-gray-700 hover:text-black"><X className="w-5 h-5" /></button>
              </div>
              <div className="p-0 overflow-y-auto custom-scrollbar bg-white">
                  {scores.length === 0 ? (
                      <div className="p-8 text-center text-gray-700 font-mono text-sm uppercase tracking-wider">No defense scores recorded yet. Be the first to defend the board!</div>
                  ) : (
                      <table className="w-full text-left border-collapse">
                          <thead>
                              <tr className="bg-white border-b border-black">
                                  <th className="p-4 text-xs font-mono uppercase tracking-wider text-gray-700 font-bold">Rank</th>
                                  <th className="p-4 text-xs font-mono uppercase tracking-wider text-gray-700 font-bold">Executive</th>
                                  <th className="p-4 text-xs font-mono uppercase tracking-wider text-gray-700 font-bold text-right">Score</th>
                              </tr>
                          </thead>
                          <tbody>
                              {scores.map((score, i) => (
                                  <tr key={i} className="border-b border-black last:border-0 hover:bg-white transition-colors">
                                      <td className="p-4 font-mono text-cyan-400 font-bold text-base">#{i+1}</td>
                                      <td className="p-4">
                                          <div className="font-semibold text-black text-sm">{score.playerName}</div>
                                          <div className="text-xs text-gray-700 uppercase tracking-wider font-mono mt-0.5">{score.companyName} • {score.difficulty}</div>
                                      </td>
                                      <td className="p-4 text-right font-mono font-bold text-amber-400 text-xl">{score.points}</td>
                                  </tr>
                              ))}
                          </tbody>
                      </table>
                  )}
              </div>
            </motion.div>
          </div>
        </AnimatePresence>
    );
}

// --- GAMIFICATION 3: Dynamic Title Helper ---
export function getPlayerTitle(points: number) {
    if (points < 200) return "Junior Risk Analyst";
    if (points < 500) return "Risk Defense Specialist";
    if (points < 800) return "Compliance Director";
    if (points < 1200) return "Chief Risk Officer";
    return "Boardroom Defense General";
}

// --- FUNCTIONAL 4: Export PDF Helper ---
export function exportToPDF(elementId: string, filename: string) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    // Temporarily hide elements we don't want in PDF
    const noPrintElements = document.querySelectorAll('.no-print');
    noPrintElements.forEach(el => (el as HTMLElement).style.display = 'none');
    
    const opt = {
        margin:       0.5,
        filename:     filename,
        image:        { type: 'jpeg' as const, quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' as const }
    };
    
    html2pdf().set(opt).from(element).save().then(() => {
        // Restore elements
        noPrintElements.forEach(el => (el as HTMLElement).style.display = '');
    });
}
