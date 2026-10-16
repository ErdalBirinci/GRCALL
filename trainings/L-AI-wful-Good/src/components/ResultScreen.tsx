import React, { useEffect, useState, useRef, useMemo } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Flag, AlertOctagon, Award, Wallet, Shield, Trophy, Heart, Trophy as TrophyIcon } from 'lucide-react';
import { Metrics, HistoryRecord, User, LeaderboardEntry } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { playSound } from '../audio';

interface ResultScreenProps {
  metrics: Metrics;
  history: HistoryRecord[];
  user: User | null;
  onRestart: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ metrics, history, user, onRestart }) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [activeLeaderboardTab, setActiveLeaderboardTab] = useState<string>(user?.difficulty || 'moderate');
  const hasSavedRef = useRef(false);
  const isWin = metrics.compliance >= 60 && metrics.budget > 0 && metrics.reputation > 20;

  const finalScore = (metrics.compliance * 10) + (metrics.budget * 5) + (metrics.reputation * 10) + (metrics.score || 0);

  const getInitialMetricsConfig = (diff?: string): Metrics => {
    switch(diff) {
      case 'easy': return { compliance: 70, budget: 150, reputation: 90, score: 0 };
      case 'hard': return { compliance: 40, budget: 70, reputation: 70, score: 0 };
      case 'moderate':
      default: return { compliance: 50, budget: 100, reputation: 80, score: 0 };
    }
  };

  const chartData = useMemo(() => {
    const startM = getInitialMetricsConfig(user?.difficulty);
    const data = [{
      name: 'Start',
      compliance: startM.compliance,
      budget: startM.budget,
      reputation: startM.reputation,
    }];

    let currentMetrics = { ...startM };

    history.forEach((record, index) => {
      currentMetrics = {
        ...currentMetrics,
        compliance: Math.max(0, Math.min(100, currentMetrics.compliance + (record.effect.compliance || 0))),
        budget: Math.max(0, currentMetrics.budget + (record.effect.budget || 0)),
        reputation: Math.max(0, Math.min(100, currentMetrics.reputation + (record.effect.reputation || 0))),
      };
      data.push({
        name: `S${index + 1}`,
        compliance: currentMetrics.compliance,
        budget: currentMetrics.budget,
        reputation: currentMetrics.reputation,
      });
    });

    return data;
  }, [history, user]);

  useEffect(() => {
    if (hasSavedRef.current) return;
    hasSavedRef.current = true;

    const stored = localStorage.getItem('euAiActLeaderboard');
    let entries: LeaderboardEntry[] = stored ? JSON.parse(stored) : [
      { id: '1', name: 'Elena Rossi', role: 'Head of Compliance', score: 2500, date: new Date().toISOString(), difficulty: 'hard' },
      { id: '2', name: 'Marcus Chen', role: 'DPO', score: 2150, date: new Date().toISOString(), difficulty: 'moderate' },
      { id: '3', name: 'Sarah Jenkins', role: 'Legal Counsel', score: 1800, date: new Date().toISOString(), difficulty: 'easy' },
      { id: '4', name: 'Thomas Mueller', role: 'AI Engineer', score: 1900, date: new Date().toISOString(), difficulty: 'moderate' },
      { id: '5', name: 'David Smith', role: 'Product Manager', score: 1400, date: new Date().toISOString(), difficulty: 'easy' },
    ];

    let currentEntryId = '';

    if (user) {
      currentEntryId = Date.now().toString();
      const newEntry: LeaderboardEntry = {
        id: currentEntryId,
        name: `${user.firstName} ${user.lastName}`,
        role: user.role,
        score: finalScore,
        date: new Date().toISOString(),
        difficulty: user.difficulty,
      };
      
      entries.push(newEntry);
    }

    entries.sort((a, b) => b.score - a.score);
    // Keep all entries in state, filter when rendering
    setLeaderboard(entries);
    localStorage.setItem('euAiActLeaderboard', JSON.stringify(entries));
  }, [user, finalScore]);

  const achievements = [
    {
      id: 'expert',
      title: 'Ethical Architect',
      description: 'Kept the compliance score at 90% or above.',
      icon: <Award className="w-6 h-6 text-yellow-500" />,
      unlocked: metrics.compliance >= 90
    },
    {
      id: 'budget',
      title: 'Budget Master',
      description: 'Protected the budget by avoiding unnecessary expenses (> 70K€).',
      icon: <Wallet className="w-6 h-6 text-emerald-500" />,
      unlocked: metrics.budget >= 70
    },
    {
      id: 'reputation',
      title: 'Public Darling',
      description: 'Kept the company reputation at 90% or above.',
      icon: <Shield className="w-6 h-6 text-blue-500" />,
      unlocked: metrics.reputation >= 90
    },
    {
      id: 'flawless',
      title: 'Perfect Run',
      description: 'Made the best decisions in all scenarios.',
      icon: <Trophy className="w-6 h-6 text-purple-500" />,
      unlocked: history.length > 0 && history.filter(h => h.isCorrect !== undefined).every(h => h.isCorrect)
    },
    {
      id: 'survivor',
      title: 'Survivor',
      description: 'Barely saved the system by leaving a small margin.',
      icon: <Heart className="w-6 h-6 text-rose-500" />,
      unlocked: metrics.compliance <= 40 && metrics.compliance > 0 && metrics.budget <= 30 && metrics.budget > 0
    }
  ];

  const unlockedAchievements = achievements.filter(a => a.unlocked);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white border-4 border-black rounded-3xl shadow-[12px_12px_0px_0px_#000] max-w-3xl w-full mx-auto overflow-hidden text-center flex flex-col mb-12 font-comic-body text-black"
    >
      <div className={`p-8 sm:p-10 flex flex-col items-center border-b-4 border-black ${isWin ? 'bg-[#FFD000]' : 'bg-[#FF2E93] text-white'}`}>
        <div className={`p-5 rounded-2xl mb-4 border-4 border-black shadow-[4px_4px_0px_0px_#000] transform -rotate-3 ${isWin ? 'bg-[#00E5FF] text-black' : 'bg-white text-[#FF2E93]'}`}>
          {isWin ? (
             <ShieldCheck className="w-16 h-16 stroke-[2.5]" />
          ) : (
             <AlertOctagon className="w-16 h-16 stroke-[2.5]" />
          )}
        </div>
        <h2 className="font-comic text-4xl sm:text-5xl font-black uppercase tracking-wide mb-3 drop-shadow-[2px_2px_0px_#000]">
          {isWin 
            ? metrics.compliance >= 90 && metrics.budget >= 80 ? "FLAWLESS HEROIC TRIUMPH!" 
            : metrics.compliance >= 60 && metrics.budget <= 30 ? "COSTLY COMPLIANCE VICTORY!" 
            : metrics.reputation >= 90 ? "PUBLIC TRUST SECURED!" 
            : "COMPLIANCE ACHIEVED!"
            : metrics.compliance <= 0 ? "CRITICAL COMPLIANCE FAILURE!"
            : metrics.budget <= 0 ? "BANKRUPTED BY FINES!"
            : metrics.reputation <= 0 ? "PUBLIC BACKLASH DISASTER!"
            : "SYSTEM CRASHED!"}
        </h2>
        <p className="text-base sm:text-lg font-bold max-w-lg mx-auto leading-relaxed border-2 border-black p-4 bg-white text-black shadow-[3px_3px_0px_0px_#000]">
          {isWin 
            ? metrics.compliance >= 90 && metrics.budget >= 80 ? "You flawlessly navigated the EU AI Act! High compliance and budget saved. An absolute triumph." 
            : metrics.compliance >= 60 && metrics.budget <= 30 ? "You reached compliance, but the costs were staggering. Next time, try to find a more efficient path." 
            : metrics.reputation >= 90 ? "Your transparency won the public's trust, though the journey was tough. Good job overall!" 
            : "Congratulations! You managed the process in compliance with EU AI Act rules by protecting your company from market risks. You are ready for market entry."
            : metrics.compliance <= 0 ? "Your disregard for regulatory requirements has led to critical non-compliance. The system is banned."
            : metrics.budget <= 0 ? "The soaring costs of compliance efforts and fines have completely drained your budget."
            : metrics.reputation <= 0 ? "The public lost all trust in your AI system. The PR disaster forced a shutdown."
            : "Your company received heavy fines or went bankrupt due to EU AI Act violations. Review the risk categories and sanctions."}
        </p>
      </div>

      <div className="p-6 sm:p-10 bg-[#FFFDF5]">
        <div className="mb-8 bg-[#00E5FF] border-3 border-black p-5 rounded-2xl flex justify-between items-center w-full max-w-sm mx-auto shadow-[4px_4px_0px_0px_#000] transform rotate-1">
          <div className="text-left">
            <div className="font-comic text-sm text-black uppercase tracking-wider">HERO SCORE</div>
            <div className="font-comic text-lg font-bold text-black mt-0.5">{user ? `${user.firstName} ${user.lastName}` : 'Player One'}</div>
          </div>
          <div className="font-comic text-5xl font-extrabold text-black tracking-tight">
            {finalScore}
            <span className="text-lg text-black ml-1 uppercase">XP</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <ResultStat label="Compliance" value={metrics.compliance} success={metrics.compliance >= 60} suffix="%" />
          <ResultStat label="Budget" value={metrics.budget} success={metrics.budget > 0} suffix="K€" />
          <ResultStat label="Reputation" value={metrics.reputation} success={metrics.reputation > 20} />
        </div>

        {chartData.length > 1 && (
          <div className="mb-10 text-left">
            <h3 className="font-comic text-xl text-black mb-3 uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-black stroke-[2.5]" /> PERFORMANCE PROGRESS TIMELINE
            </h3>
            <div className="bg-white border-3 border-black rounded-2xl p-4 sm:p-6 h-64 sm:h-72 shadow-[5px_5px_0px_0px_#000]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                  <CartesianGrid stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" stroke="#000" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#000" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#FFD000', borderColor: '#000', borderWidth: '2px', borderRadius: '0.5rem', color: '#000', fontWeight: 'bold' }}
                    itemStyle={{ fontSize: '13px', fontWeight: 'bold' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', fontWeight: 'bold', paddingTop: '10px' }} />
                  <Line type="monotone" dataKey="compliance" stroke="#00E5FF" strokeWidth={3} name="Compliance" dot={{ r: 4, fill: '#00E5FF', stroke: '#000', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="budget" stroke="#FF2E93" strokeWidth={3} name="Budget" dot={{ r: 4, fill: '#FF2E93', stroke: '#000', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="reputation" stroke="#FFD000" strokeWidth={3} name="Reputation" dot={{ r: 4, fill: '#FFD000', stroke: '#000', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {leaderboard.length > 0 && (
          <div className="mb-10 text-left">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-3">
              <h3 className="font-comic text-xl text-black uppercase tracking-wider flex items-center gap-2">
                <TrophyIcon className="w-5 h-5 text-[#FF2E93] stroke-[2.5]" /> HALL OF HEROES (LEADERBOARD)
              </h3>
              <div className="flex gap-2">
                {['easy', 'moderate', 'hard'].map(diff => (
                  <button
                    key={diff}
                    onClick={() => setActiveLeaderboardTab(diff)}
                    className={`font-comic text-xs uppercase px-3 py-1 border-2 border-black transition-all ${activeLeaderboardTab === diff ? 'bg-[#FFD000] text-black shadow-[2px_2px_0px_0px_#000]' : 'bg-white text-black hover:bg-slate-100'}`}
                  >
                    {diff === 'easy' ? 'Easy' : diff === 'moderate' ? 'Medium' : 'Hard'}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-white border-3 border-black rounded-2xl overflow-hidden divide-y-2 divide-black shadow-[5px_5px_0px_0px_#000]">
              {leaderboard.filter(e => (e.difficulty || 'moderate') === activeLeaderboardTab).slice(0, 5).map((entry, idx) => (
                <div 
                  key={entry.id} 
                  className={`flex justify-between items-center p-3 sm:p-4 font-bold ${entry.score === finalScore ? 'bg-[#FFD000]' : 'hover:bg-slate-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 border-2 border-black bg-white rounded-lg flex items-center justify-center font-comic text-lg shadow-[2px_2px_0px_0px_#000]">
                      #{idx + 1}
                    </div>
                    <div>
                      <div className="font-comic text-base text-black uppercase">{entry.name}</div>
                      <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">{entry.role}</div>
                    </div>
                  </div>
                  <div className="font-comic text-xl text-black">
                    {entry.score} <span className="text-xs">XP</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {unlockedAchievements.length > 0 && (
          <div className="mb-10 text-left">
            <h3 className="font-comic text-xl text-black mb-3 uppercase tracking-wider flex items-center gap-2">
              <Award className="w-5 h-5 text-[#FF2E93] stroke-[2.5]" /> HERO BADGES UNLOCKED
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {unlockedAchievements.map((achievement, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.1 }}
                  key={achievement.id}
                  className="bg-white border-3 border-black rounded-2xl p-4 flex gap-3 items-center shadow-[4px_4px_0px_0px_#000]"
                >
                  <div className="bg-[#FFD000] border-2 border-black p-3 rounded-xl flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000]">
                    {React.cloneElement(achievement.icon as React.ReactElement, { className: 'w-6 h-6 stroke-[2.5]' })}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-comic text-lg text-black uppercase">
                      {achievement.title}
                    </span>
                    <span className="text-xs font-bold text-slate-700 leading-snug">{achievement.description}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button
            onClick={() => {
              playSound.select();
              alert("Your EU AI Act Compliance Certificate is ready for sharing!");
            }}
            className="w-full sm:flex-1 py-3.5 bg-white border-3 border-black hover:bg-[#FFD000] text-black font-comic text-xl uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
          >
            <TrophyIcon className="w-5 h-5 text-black stroke-[2.5]" />
            CLAIM CERTIFICATE
          </button>
          <button
            onClick={onRestart}
            className="w-full sm:flex-1 py-3.5 bg-[#FFD000] hover:bg-[#FFE033] border-3 border-black text-black font-comic text-xl uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
          >
            <Flag className="w-5 h-5 text-black stroke-[2.5]" />
            NEW MISSION
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ResultStat = ({ label, value, success, suffix = '' }: { label: string, value: number, success: boolean, suffix?: string }) => (
  <div className={`flex flex-col items-center border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] ${success ? 'bg-[#00E5FF]' : 'bg-[#FF2E93] text-white'}`}>
    <div className="font-comic text-4xl font-extrabold mb-1 tracking-tight">
      {value}<span className="text-xl ml-0.5">{suffix}</span>
    </div>
    <div className="font-comic text-sm uppercase tracking-wider">{label}</div>
  </div>
);
