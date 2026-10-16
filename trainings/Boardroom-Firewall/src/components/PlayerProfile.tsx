import { useGame } from '../context/GameContext';
import { BADGES, getCurrentRank, getNextRank, CAREER_SKILLS, CAREER_RANKS } from '../utils/storage';
import { Shield, AlertTriangle, Briefcase, Siren, Award, Star, X, DollarSign, Search, Check, Lock } from 'lucide-react';
import { CismDomain } from '../types';
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const iconMap: Record<string, React.ElementType> = {
  Shield, AlertTriangle, Briefcase, Siren, Award, Star, DollarSign, Search
};

export function PlayerProfile() {
  const { state, dispatch } = useGame();
  const { stats } = state;
  const [activeTab, setActiveTab] = useState<'overview' | 'skills'>('overview');

  const currentRank = getCurrentRank(stats.totalXP);
  const nextRank = getNextRank(stats.totalXP);
  
  const xpProgress = nextRank 
    ? ((stats.totalXP - currentRank.minXP) / (nextRank.minXP - currentRank.minXP)) * 100
    : 100;

  const spentXP = stats.unlockedSkills.reduce((sum, skillId) => {
    const skill = CAREER_SKILLS.find(s => s.id === skillId);
    return sum + (skill?.costXP || 0);
  }, 0);
  
  const availableXP = stats.totalXP - spentXP;

  const getPercentage = (correct: number, total: number) => {
    if (total === 0) return 0;
    return Math.round((correct / total) * 100);
  };

  const radarData = [
    { subject: 'Governance', A: getPercentage(stats.domainStats[CismDomain.Governance]?.correct || 0, stats.domainStats[CismDomain.Governance]?.total || 0), fullMark: 100 },
    { subject: 'Risk Management', A: getPercentage(stats.domainStats[CismDomain.RiskManagement]?.correct || 0, stats.domainStats[CismDomain.RiskManagement]?.total || 0), fullMark: 100 },
    { subject: 'Program Mgt', A: getPercentage(stats.domainStats[CismDomain.ProgramManagement]?.correct || 0, stats.domainStats[CismDomain.ProgramManagement]?.total || 0), fullMark: 100 },
    { subject: 'Incident Mgt', A: getPercentage(stats.domainStats[CismDomain.IncidentManagement]?.correct || 0, stats.domainStats[CismDomain.IncidentManagement]?.total || 0), fullMark: 100 },
  ];

  const renderDomainStat = (domain: CismDomain, color: string) => {
    const stat = stats.domainStats[domain] || { correct: 0, total: 0 };
    const pct = getPercentage(stat.correct, stat.total);
    
    let feedback = 'NEEDS WORK';
    if (pct >= 80) feedback = 'EXCELLENT!';
    else if (pct >= 60) feedback = 'GOOD';

    return (
      <div className="bg-white border-2 border-black p-3.5 rounded-xl shadow-[2px_2px_0px_0px_#000]">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs font-black font-bangers text-black uppercase tracking-wider">{domain.replace('Information Security ', '').replace('Information ', '')}</span>
          <span className={`text-sm font-black font-bangers ${color}`}>{pct}%</span>
        </div>
        <div className="w-full bg-stone-200 border border-black h-3 rounded-md overflow-hidden mb-1.5 p-0.5">
          <div className={`h-full rounded-sm ${color.replace('text-', 'bg-')}`} style={{ width: `${pct}%` }}></div>
        </div>
        <div className="text-[11px] text-black font-bold font-neue flex justify-between uppercase">
          <span>{stat.correct} / {stat.total} Correct</span>
          <span className="font-bangers font-black">{feedback}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col space-y-6 font-neue">
      <div className="bg-white border-4 border-black rounded-2xl p-6 relative shadow-[8px_8px_0px_0px_#000] bg-halftone">
        <button 
          onClick={() => dispatch({ type: 'TOGGLE_PROFILE' })}
          className="absolute top-4 right-4 text-black hover:text-stone-600 bg-yellow-300 border-2 border-black rounded-lg p-1 shadow-[2px_2px_0px_0px_#000] transition-transform hover:scale-110 cursor-pointer"
        >
          <X size={24} className="stroke-[3]" />
        </button>
        <h2 className="text-3xl font-black font-bangers mb-6 text-black border-b-3 border-black pb-3 tracking-wide">CISO HERO CAREER PROFILE</h2>
        
        <div className="flex border-b-3 border-black mb-8 space-x-4">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`pb-3 text-base font-black font-bangers tracking-wider uppercase transition-all relative ${activeTab === 'overview' ? 'text-black bg-yellow-300 px-3 py-1 rounded-t-lg border-t-2 border-x-2 border-black' : 'text-stone-500 hover:text-black'}`}
          >
            HERO OVERVIEW
          </button>
          <button 
            onClick={() => setActiveTab('skills')}
            className={`pb-3 text-base font-black font-bangers tracking-wider uppercase transition-all relative ${activeTab === 'skills' ? 'text-black bg-cyan-300 px-3 py-1 rounded-t-lg border-t-2 border-x-2 border-black' : 'text-stone-500 hover:text-black'}`}
          >
            CAREER SKILL TREE
          </button>
        </div>

        {activeTab === 'overview' ? (
          <>
            {/* Career Rank Section */}
        <div className="bg-cyan-300 border-3 border-black rounded-2xl p-6 mb-8 text-black relative overflow-hidden shadow-[6px_6px_0px_0px_#000]">
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between mb-4">
            <div>
              <div className="text-xs font-black font-bangers text-black tracking-wider uppercase mb-0.5">CURRENT HERO RANK</div>
              <div className="text-3xl font-black font-bangers tracking-wide text-black mb-1">{currentRank.title}</div>
              <div className="text-sm font-black font-bangers bg-yellow-300 px-2 py-0.5 border border-black rounded inline-block shadow-[1px_1px_0px_0px_#000]">LEVEL {currentRank.level}</div>
            </div>
            <div className="text-right mt-4 md:mt-0">
              <div className="text-xs font-black font-bangers text-black tracking-wider uppercase mb-0.5">TOTAL EXPERIENCE</div>
              <div className="text-3xl font-black font-bangers text-black">{stats.totalXP.toLocaleString()} <span className="text-sm">XP</span></div>
            </div>
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-between text-xs font-black font-bangers text-black tracking-wider uppercase mb-1">
              <span>{currentRank.minXP.toLocaleString()} XP</span>
              <span>{nextRank ? `${nextRank.minXP.toLocaleString()} XP (NEXT RANK: ${nextRank.title.toUpperCase()})` : 'MAX RANK REACHED!'}</span>
            </div>
            <div className="w-full bg-white border-2 border-black h-4 rounded-lg overflow-hidden p-0.5">
              <div className="h-full bg-yellow-300 rounded-md" style={{ width: `${Math.min(100, Math.max(0, xpProgress))}%` }}></div>
            </div>
          </div>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-6 mb-8 shadow-[4px_4px_0px_0px_#000] overflow-x-auto">
           <h3 className="text-base font-black font-bangers text-black uppercase mb-6 tracking-wider">CERTIFICATION MILESTONES</h3>
           <div className="flex items-center min-w-[700px] relative py-2">
             {CAREER_RANKS.map((rank, index) => {
               const isReached = stats.totalXP >= rank.minXP;
               const isCurrent = currentRank.level === rank.level;
               
               let progressWidth = 0;
               if (!isReached && currentRank.level === rank.level - 1) {
                 const prevRank = CAREER_RANKS[index - 1];
                 if (prevRank) {
                   const totalReq = rank.minXP - prevRank.minXP;
                   const currentEarned = stats.totalXP - prevRank.minXP;
                   progressWidth = Math.max(0, Math.min(100, (currentEarned / totalReq) * 100));
                 }
               }

               return (
                 <div key={rank.level} className="flex-1 relative flex flex-col items-center group">
                    {index > 0 && (
                      <div className="absolute top-4 left-[-50%] right-[50%] h-2 z-0 bg-stone-200 border-y border-black">
                        <div 
                          className={`h-full transition-all duration-1000 ${isReached ? 'bg-emerald-400' : 'bg-yellow-300'}`} 
                          style={{ width: isReached ? '100%' : `${progressWidth}%` }}
                        />
                      </div>
                    )}
                    <div className={`relative z-10 w-10 h-10 rounded-xl border-3 border-black flex items-center justify-center mb-3 transition-transform hover:scale-110 shadow-[2px_2px_0px_0px_#000] ${isCurrent ? 'bg-yellow-300 text-black' : isReached ? 'bg-emerald-400 text-black' : 'bg-stone-200 text-stone-400'}`}>
                       {isReached ? <Check className="w-5 h-5 stroke-[3]" /> : <Lock className="w-5 h-5 stroke-[2.5]" />}
                       
                       <div className="absolute bottom-full mb-2 bg-black text-yellow-300 text-xs font-black font-bangers px-2 py-1 rounded-lg border border-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-wider z-20 shadow-[2px_2px_0px_0px_#000]">
                         {isReached ? 'UNLOCKED' : isCurrent ? 'IN PROGRESS' : 'LOCKED'}
                       </div>
                    </div>
                    <div className="text-center px-2">
                       <div className={`text-xs font-black font-bangers leading-tight mb-0.5 ${isCurrent ? 'text-rose-600' : isReached ? 'text-black' : 'text-stone-400'}`}>{rank.title}</div>
                       <div className={`text-xs font-bangers font-black uppercase ${isCurrent ? 'text-black' : 'text-stone-400'}`}>{rank.minXP.toLocaleString()} XP</div>
                    </div>
                 </div>
               )
             })}
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-yellow-300 border-3 border-black p-6 rounded-2xl text-center shadow-[4px_4px_0px_0px_#000]">
            <div className="text-xs font-black font-bangers tracking-wider uppercase text-black mb-1">TOTAL DAYS SURVIVED</div>
            <div className="text-4xl font-black font-bangers text-black">{stats.totalDaysSurvived}</div>
          </div>
          <div className="bg-rose-400 border-3 border-black p-6 rounded-2xl text-center shadow-[4px_4px_0px_0px_#000]">
            <div className="text-xs font-black font-bangers tracking-wider uppercase text-black mb-1">HIGHEST SCORE</div>
            <div className="text-4xl font-black font-bangers text-black">{stats.highestScore}</div>
          </div>
        </div>

        <h3 className="text-base font-black font-bangers text-black uppercase mb-4 tracking-wider">STRATEGY ROADMAP</h3>
        <div className="flex flex-col gap-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6 bg-white border-3 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000]">
            <div className="flex-1 min-w-[300px] h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#000" strokeWidth={1.5} />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#000', fontSize: 12, fontWeight: 900 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#000', fontSize: 10 }} />
                  <Radar name="Proficiency" dataKey="A" stroke="#000" strokeWidth={3} fill="#fde047" fillOpacity={0.7} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '2px solid #000', fontSize: '12px', fontWeight: 'bold' }} 
                    formatter={(value: number) => [`${value}%`, 'Score']}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {renderDomainStat(CismDomain.Governance, 'text-black')}
              {renderDomainStat(CismDomain.RiskManagement, 'text-rose-600')}
              {renderDomainStat(CismDomain.ProgramManagement, 'text-purple-600')}
              {renderDomainStat(CismDomain.IncidentManagement, 'text-blue-600')}
            </div>
          </div>

          {stats.historicalPerformance && stats.historicalPerformance.length > 0 && (
            <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000]">
              <h4 className="text-sm font-black font-bangers text-black uppercase tracking-wider mb-6 text-center">MASTERY GROWTH TRAJECTORY</h4>
              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats.historicalPerformance} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                    <XAxis dataKey="runIndex" tick={{ fill: '#000', fontSize: 10, fontWeight: 800 }} />
                    <YAxis domain={[0, 100]} tick={{ fill: '#000', fontSize: 10, fontWeight: 800 }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '2px solid #000', fontSize: '12px', fontWeight: 'bold' }} 
                      formatter={(value: number) => [`${value}%`, 'Score']}
                      labelFormatter={(label: number) => `Run #${label}`}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', fontWeight: 'bold', paddingTop: '10px' }} />
                    <Line type="monotone" dataKey="gov" name="Governance" stroke="#000" strokeWidth={3} />
                    <Line type="monotone" dataKey="risk" name="Risk" stroke="#f43f5e" strokeWidth={3} />
                    <Line type="monotone" dataKey="prog" name="Program" stroke="#a855f7" strokeWidth={3} />
                    <Line type="monotone" dataKey="inc" name="Incident" stroke="#06b6d4" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>

        <h3 className="text-base font-black font-bangers text-black uppercase mb-4 tracking-wider">CAREER BADGES</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BADGES.map(badge => {
            const isUnlocked = stats.unlockedBadges.includes(badge.id);
            const IconComponent = iconMap[badge.icon] || Award;
            return (
              <div key={badge.id} className={`flex items-start space-x-3.5 p-4 rounded-2xl border-3 border-black transition-transform hover:scale-102 ${isUnlocked ? 'bg-yellow-300 shadow-[3px_3px_0px_0px_#000]' : 'bg-stone-200 opacity-60 grayscale shadow-none'}`}>
                <div className={`p-2.5 rounded-xl border-2 border-black ${isUnlocked ? 'bg-white text-black' : 'bg-stone-300 text-stone-500'}`}>
                  <IconComponent size={24} className="stroke-[2.5]" />
                </div>
                <div>
                  <div className="font-black font-bangers text-base text-black">{badge.name.toUpperCase()}</div>
                  <div className="text-xs font-bold text-black font-neue mt-0.5">{badge.description}</div>
                </div>
              </div>
            );
          })}
        </div>
      </>
    ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6 font-neue"
          >
            <div className="flex items-center justify-between bg-yellow-300 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000]">
              <div>
                <h3 className="text-black font-black font-bangers text-xl tracking-wide">AVAILABLE HERO XP</h3>
                <p className="text-black text-xs font-bold font-neue">Spend XP to unlock specialized CISM sub-domain masteries!</p>
              </div>
              <div className="text-3xl font-black font-bangers text-black bg-white px-4 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">{availableXP.toLocaleString()} <span className="text-sm">XP</span></div>
            </div>

            <div className="relative w-full h-[650px] bg-white border-4 border-black rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_#000] bg-halftone">
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {CAREER_SKILLS.map(skill => {
                  if (!skill.prerequisites || skill.prerequisites.length === 0) return null;
                  return skill.prerequisites.map(preReqId => {
                    const parent = CAREER_SKILLS.find(s => s.id === preReqId);
                    if (!parent) return null;
                    
                    const isUnlocked = stats.unlockedSkills.includes(skill.id);
                    
                    return (
                      <line 
                        key={`${parent.id}-${skill.id}`}
                        x1={`${parent.x}%`} 
                        y1={`${parent.y}%`} 
                        x2={`${skill.x}%`} 
                        y2={`${skill.y}%`} 
                        stroke="#000" 
                        strokeWidth={5} 
                        strokeDasharray={isUnlocked ? "0" : "6 6"}
                      />
                    );
                  });
                })}
              </svg>

              {CAREER_SKILLS.map(skill => {
                const isUnlocked = stats.unlockedSkills.includes(skill.id);
                const hasPrereq = skill.prerequisites?.every(req => stats.unlockedSkills.includes(req)) ?? true;
                const canAfford = availableXP >= skill.costXP;
                const canUnlock = hasPrereq && canAfford && !isUnlocked;
                const IconComponent = iconMap[skill.icon] || Award;
                
                return (
                  <div 
                    key={skill.id} 
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group"
                    style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
                  >
                    <button
                      onClick={() => canUnlock && dispatch({ type: 'UNLOCK_SKILL', payload: skill.id })}
                      disabled={!canUnlock && !isUnlocked}
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center border-3 border-black shadow-[3px_3px_0px_0px_#000] transition-transform z-10 relative cursor-pointer
                        ${isUnlocked 
                          ? 'bg-emerald-400 text-black' 
                          : hasPrereq && canAfford 
                            ? 'bg-yellow-300 text-black hover:scale-110' 
                            : 'bg-stone-200 text-stone-500 cursor-not-allowed opacity-80'}`}
                    >
                      <IconComponent size={28} className="stroke-[2.5]" />
                      {(!hasPrereq || (!canAfford && !isUnlocked)) && <Lock className="absolute -top-2 -right-2 w-6 h-6 bg-rose-400 text-black rounded-full p-1 border-2 border-black shadow-[1px_1px_0px_0px_#000]" />}
                      {isUnlocked && <Check className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-400 text-black rounded-full p-1 border-2 border-black shadow-[1px_1px_0px_0px_#000]" />}
                    </button>
                    
                    <div className="mt-3 w-40 bg-white border-2 border-black rounded-xl p-2.5 text-center shadow-[2px_2px_0px_0px_#000] relative z-20">
                      <div className="text-xs font-black font-bangers mb-0.5 leading-tight text-black">
                        {skill.name.toUpperCase()}
                      </div>
                      {!isUnlocked ? (
                        <div className={`text-xs font-black font-bangers ${canAfford ? 'text-rose-600' : 'text-stone-400'}`}>
                          {skill.costXP.toLocaleString()} XP
                        </div>
                      ) : (
                        <div className="text-xs font-black font-bangers text-emerald-600 uppercase tracking-wider">UNLOCKED</div>
                      )}
                      
                      <div className="hidden group-hover:block absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-60 bg-yellow-300 border-2 border-black text-black p-3 rounded-xl text-xs z-30 shadow-[4px_4px_0px_0px_#000] pointer-events-none font-neue">
                        <div className="font-extrabold mb-1.5 text-black leading-relaxed">{skill.description}</div>
                        {!hasPrereq && (
                          <div className="pt-2 mt-2 border-t border-black text-rose-600 font-black text-xs uppercase tracking-wider flex items-center gap-1.5 font-bangers">
                            <Lock className="w-3.5 h-3.5" />
                            REQUIRES: {skill.prerequisites?.map(p => CAREER_SKILLS.find(s => s.id === p)?.name).join(', ')}
                          </div>
                        )}
                        {hasPrereq && !canAfford && !isUnlocked && (
                          <div className="pt-2 mt-2 border-t border-black text-rose-600 font-black text-xs uppercase tracking-wider font-bangers">
                            NOT ENOUGH XP
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
