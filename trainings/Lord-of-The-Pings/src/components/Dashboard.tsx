import { AlertCircle, Lock, ChevronRight, Activity, Globe, FileWarning, ShieldAlert, CheckCircle, Trophy, Medal, Flame, Calendar, Zap, Star } from 'lucide-react';
import { getRankForXP, getNextRank, RANKS } from '../data/achievements';
import ThreatMap from './ThreatMap';
import Achievements from './Achievements';
import SkillTree from './SkillTree';
import KnowledgeBase from './KnowledgeBase';
import CareerPath from './CareerPath';
import XPProgressChart from './XPProgressChart';
import { getDailyChallenge, getTodayStr } from '../utils/dailyChallenge';

interface Props {
  onSelectModule: (moduleId: string) => void;
  unlockedModules: string[];
  completedModules: string[];
  totalXP: number;
  earnedBadges: string[];
  dailyCompletedOn: string | null;
  streakCount: number;
}

export default function Dashboard({ onSelectModule, unlockedModules, completedModules, totalXP, earnedBadges, dailyCompletedOn, streakCount }: Props) {
  const currentRank = getRankForXP(totalXP);
  const nextRank = getNextRank(totalXP);
  const progressPercent = nextRank 
    ? Math.min(100, Math.max(0, ((totalXP - currentRank.minXP) / (nextRank.minXP - currentRank.minXP)) * 100))
    : 100;

  const isUnlocked = (id: string) => unlockedModules.includes(id);
  const isCompleted = (id: string) => completedModules.includes(id);

  const isModuleUnlocked = (id: string) => {
    if (id === 'm365') return true;
    if (id === 'iso27001') return unlockedModules.includes('iso_27001');
    if (id === 'nis2') return unlockedModules.includes('nis2_gap');
    return false;
  };

  const isModuleCompleted = (id: string) => {
    if (id === 'm365') return completedModules.includes('midnight_leak');
    if (id === 'iso27001') return completedModules.includes('iso_27001');
    if (id === 'nis2') return completedModules.includes('nis2_gap');
    return false;
  };

  const getModuleStyle = (id: string) => {
    if (isModuleCompleted(id)) return "bg-white border-4 border-black rounded-2xl p-6 cursor-pointer hover:bg-emerald-50 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#000] transition-all group flex flex-col relative overflow-hidden shadow-[5px_5px_0px_0px_#000]";
    if (isModuleUnlocked(id)) return "bg-white border-4 border-black rounded-2xl p-6 cursor-pointer hover:bg-yellow-100 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#000] transition-all group flex flex-col relative overflow-hidden shadow-[5px_5px_0px_0px_#000]";
    return "bg-slate-100 border-4 border-black/40 rounded-2xl p-6 opacity-60 grayscale cursor-not-allowed flex flex-col relative overflow-hidden shadow-[3px_3px_0px_0px_#000]";
  };

  const dailyChallenge = getDailyChallenge();
  const isDailyComplete = dailyCompletedOn === getTodayStr();

  return (
    <div className="max-w-7xl mx-auto w-full p-6 md:p-10 min-h-full flex flex-col font-comic antialiased bg-transparent relative z-10">
      
      <div>
        {/* Top Header / Profile Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 bg-yellow-300 border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0px_0px_#000]">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-cyan-400 border-3 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0px_0px_#000] shrink-0 relative">
             <Zap className="w-8 h-8 text-black fill-yellow-300" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-black tracking-tight font-bangers uppercase">INTELLIGENCE DASHBOARD</h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="bg-black text-yellow-300 px-2 py-0.5 rounded text-xs font-black font-bangers uppercase tracking-wider">LORD OF THE PINGS</span>
              <span className="bg-red-500 text-white border border-black px-2 py-0.5 rounded text-xs font-black font-bangers flex items-center gap-1 shadow-[2px_2px_0_0_#000]">
                <Flame className="w-3.5 h-3.5 fill-yellow-300" /> {streakCount > 0 ? `${streakCount} DAY STREAK!` : 'NO STREAK YET'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3 w-full md:w-auto">
          <div className="flex gap-3">
            <div className="bg-white px-4 py-2.5 rounded-xl flex items-center gap-3 border-3 border-black shadow-[3px_3px_0px_0px_#000]">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-black font-black font-bangers">TOTAL XP</span>
                <span className="text-2xl font-black text-black font-bangers">{totalXP.toLocaleString()}</span>
              </div>
            </div>
            <div className="bg-purple-300 px-4 py-2.5 rounded-xl flex items-center gap-2 border-3 border-black shadow-[3px_3px_0px_0px_#000] min-w-[140px]">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-black font-black font-bangers">HERO RANK</span>
                <span className="text-base font-black uppercase text-black font-bangers">
                  {currentRank.title}
                </span>
              </div>
            </div>
          </div>
          
          {nextRank && (
            <div className="w-full max-w-[250px] flex flex-col gap-1">
               <div className="flex justify-between text-[11px] font-black text-black uppercase font-bangers">
                 <span>{currentRank.title}</span>
                 <span>NEXT: {nextRank.title}</span>
               </div>
               <div className="w-full h-3 bg-white rounded-lg border-2 border-black overflow-hidden p-0.5 shadow-[2px_2px_0px_0px_#000]">
                 <div className="h-full bg-cyan-400 border-r-2 border-black transition-all duration-1000 ease-out" style={{ width: `${progressPercent}%` }}></div>
               </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 flex flex-col">
          {/* Daily Challenge Banner */}
          <div className="mb-6 bg-orange-400 border-4 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_#000]">
            <div className="bg-white rounded-xl border-3 border-black p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[3px_3px_0px_0px_#000]">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000] ${isDailyComplete ? 'bg-slate-200 text-slate-500' : 'bg-yellow-300 text-black'}`}>
                   {isDailyComplete ? <CheckCircle className="w-6 h-6" /> : <Calendar className="w-6 h-6" />}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-black text-black uppercase font-bangers text-lg tracking-wide">DAILY QUEST: {dailyChallenge.title}</h3>
                    {!isDailyComplete && (
                      <span className="bg-yellow-300 border border-black text-black text-xs font-black px-2 py-0.5 rounded font-bangers flex items-center gap-1 shadow-[2px_2px_0_0_#000]">
                        <Zap className="w-3.5 h-3.5 fill-orange-500" /> +{dailyChallenge.xp} XP
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-800 font-bold mt-1">
                    {isDailyComplete 
                      ? "You've conquered today's daily mission! Return tomorrow for your next reward!" 
                      : `Master the ${dailyChallenge.module} module today for extra hero points!`}
                  </p>
                </div>
              </div>
              <button
                onClick={() => !isDailyComplete && isModuleUnlocked(dailyChallenge.moduleId) && onSelectModule(dailyChallenge.moduleId)}
                disabled={isDailyComplete || !isModuleUnlocked(dailyChallenge.moduleId)}
                className={`w-full sm:w-auto shrink-0 px-5 py-2.5 rounded-xl font-black text-sm font-bangers uppercase tracking-wider transition-all border-2 border-black shadow-[3px_3px_0px_0px_#000] ${
                  isDailyComplete 
                    ? 'bg-slate-200 text-slate-400 border-slate-400 shadow-none cursor-not-allowed'
                    : 'bg-emerald-400 hover:bg-emerald-300 text-black active:translate-x-0.5 active:translate-y-0.5'
                }`}
              >
                {isDailyComplete ? 'COMPLETED!' : 'ACCEPT QUEST!'}
              </button>
            </div>
          </div>

          <div className="mb-4 flex justify-between items-end">
            <div className="text-xs font-black uppercase tracking-widest text-black font-bangers bg-yellow-300 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#000]">
              ⚡ ACTIVE INTELLIGENCE MODULES
            </div>
          </div>
          
          {/* Scenarios Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Module: M365 */}
            <div 
              onClick={() => isModuleUnlocked('m365') && onSelectModule('m365')}
              className={getModuleStyle('m365')}
            >
              <div className="absolute top-6 right-6 z-10 flex gap-2">
                 {isModuleCompleted('m365') && (
                   <div className="bg-emerald-400 border-2 border-black px-2.5 py-1 rounded-lg text-xs font-black uppercase text-black font-bangers shadow-[2px_2px_0px_0px_#000] flex items-center gap-1">
                     <CheckCircle className="w-3.5 h-3.5" /> SECURED!
                   </div>
                 )}
              </div>

              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="flex items-center gap-2.5 text-black">
                  <span className={`w-3 h-3 rounded-full border border-black ${isModuleCompleted('m365') ? 'bg-emerald-400' : 'bg-red-500 animate-ping'}`}></span>
                  <h3 className="text-xl font-black uppercase font-bangers tracking-wide">M365 SECURITY</h3>
                </div>
                {!isModuleCompleted('m365') && (
                  <div className="w-10 h-10 rounded-xl border-2 border-black bg-red-400 flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000]">
                    <AlertCircle className="w-6 h-6 text-black" />
                  </div>
                )}
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                <span className={`px-2.5 py-1 text-xs font-black font-bangers uppercase rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1 ${isModuleCompleted('m365') ? 'bg-emerald-300 text-black' : 'bg-red-400 text-black'}`}>
                  {isModuleCompleted('m365') ? <CheckCircle className="w-3.5 h-3.5" /> : <Activity className="w-3.5 h-3.5" />} {isModuleCompleted('m365') ? 'DEFENDED' : 'CRITICAL THREATS'}
                </span>
                <span className="px-2.5 py-1 bg-cyan-300 text-black text-xs font-black font-bangers uppercase rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">10 SCENARIOS</span>
              </div>

              <div className="text-slate-900 text-xs flex-grow mb-6 leading-relaxed space-y-2 relative z-10 font-bold">
                <p>
                  <strong className="text-black font-black uppercase font-bangers text-sm">INTEL BRIEF:</strong> Defend against advanced persistent threats targeting your Microsoft 365 tenant. Identity hijacking, ransomware, and rogue OAuth apps!
                </p>
                <p>
                  <strong className="text-black font-black uppercase font-bangers text-sm">OBJECTIVE:</strong> Utilize Azure AD, Purview, and Defender telemetry to thwart attacks in real-time.
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t-2 border-black mt-auto relative z-10">
                <span className="text-black font-black text-xs uppercase font-bangers bg-yellow-300 px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">CLOUD SECURITY</span>
                <span className={`text-black text-xs font-black font-bangers flex items-center shrink-0 gap-1 uppercase px-4 py-2 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] transition-all ${isModuleCompleted('m365') ? 'bg-emerald-400 hover:bg-emerald-300' : 'bg-yellow-400 hover:bg-yellow-300'}`}>
                  {isModuleCompleted('m365') ? 'REVIEW LOG' : 'START MISSION'} <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            {/* Module: ISO 27001 */}
            <div 
              onClick={() => isModuleUnlocked('iso27001') && onSelectModule('iso27001')}
              className={getModuleStyle('iso27001')}
            >
              <div className="absolute top-6 right-6 z-10 flex gap-2">
                {!isModuleUnlocked('iso27001') && (
                  <div className="bg-slate-200 border-2 border-black px-2.5 py-1 rounded-lg text-xs font-black uppercase text-black font-bangers shadow-[2px_2px_0px_0px_#000] flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" /> LOCKED
                  </div>
                )}
                 {isModuleCompleted('iso27001') && (
                   <div className="bg-emerald-400 border-2 border-black px-2.5 py-1 rounded-lg text-xs font-black uppercase text-black font-bangers shadow-[2px_2px_0px_0px_#000] flex items-center gap-1">
                     <CheckCircle className="w-3.5 h-3.5" /> COMPLETED!
                   </div>
                 )}
              </div>
              
              <div className="flex items-center gap-2.5 text-black mb-4 relative z-10">
                 <span className={`w-3 h-3 rounded-full border border-black ${isModuleCompleted('iso27001') ? 'bg-emerald-400' : isModuleUnlocked('iso27001') ? 'bg-orange-400 animate-ping' : 'bg-slate-400'}`}></span>
                 <h3 className="text-xl font-black uppercase font-bangers tracking-wide">ISO 27001 SERIES</h3>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                <span className={`px-2.5 py-1 text-xs font-black font-bangers uppercase rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] ${isModuleCompleted('iso27001') ? 'bg-emerald-300 text-black' : isModuleUnlocked('iso27001') ? 'bg-orange-300 text-black' : 'bg-slate-200 text-slate-600'}`}>
                  {isModuleCompleted('iso27001') ? 'PASSED' : isModuleUnlocked('iso27001') ? 'AUDIT ACTIVE' : 'COMPLIANCE'}
                </span>
                <span className="px-2.5 py-1 bg-purple-300 text-black text-xs font-black font-bangers uppercase rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">10 SCENARIOS</span>
              </div>

              <div className="text-slate-900 text-xs flex-grow mb-6 leading-relaxed space-y-2 relative z-10 font-bold">
                <p>
                  <strong className="text-black font-black uppercase font-bangers text-sm">INTEL BRIEF:</strong> Defend your ISMS certification! External auditors identified high risk findings in asset management and access controls.
                </p>
                <p>
                  <strong className="text-black font-black uppercase font-bangers text-sm">OBJECTIVE:</strong> Evaluate auditor findings and generate strategic CAPA action plans.
                </p>
              </div>
              
              <div className="flex items-center justify-between text-xs pt-4 border-t-2 border-black mt-auto relative z-10">
                 <span className="text-black font-black text-xs uppercase font-bangers bg-yellow-300 px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">FRAMEWORK ISMS</span>
                 {isModuleUnlocked('iso27001') && (
                   <span className={`shrink-0 text-black text-xs font-black font-bangers flex items-center gap-1 uppercase px-4 py-2 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] transition-all ${isModuleCompleted('iso27001') ? 'bg-emerald-400 hover:bg-emerald-300' : 'bg-yellow-400 hover:bg-yellow-300'}`}>
                     {isModuleCompleted('iso27001') ? 'REVIEW FINAL' : 'START AUDIT'} <ChevronRight className="w-4 h-4" />
                   </span>
                 )}
              </div>
            </div>

            {/* Module: NIS2 */}
            <div 
              onClick={() => isModuleUnlocked('nis2') && onSelectModule('nis2')}
              className={getModuleStyle('nis2')}
            >
              <div className="absolute top-6 right-6 z-10 flex gap-2">
                {!isModuleUnlocked('nis2') && (
                  <div className="bg-slate-200 border-2 border-black px-2.5 py-1 rounded-lg text-xs font-black uppercase text-black font-bangers shadow-[2px_2px_0px_0px_#000] flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" /> LOCKED
                  </div>
                )}
                {isModuleCompleted('nis2') && (
                   <div className="bg-emerald-400 border-2 border-black px-2.5 py-1 rounded-lg text-xs font-black uppercase text-black font-bangers shadow-[2px_2px_0px_0px_#000] flex items-center gap-1">
                     <CheckCircle className="w-3.5 h-3.5" /> COMPLETED!
                   </div>
                 )}
              </div>
              <div className="flex items-center gap-2.5 text-black mb-4 relative z-10">
                 <span className={`w-3 h-3 rounded-full border border-black ${isModuleCompleted('nis2') ? 'bg-emerald-400' : isModuleUnlocked('nis2') ? 'bg-cyan-400 animate-ping' : 'bg-slate-400'}`}></span>
                 <h3 className="text-xl font-black uppercase font-bangers tracking-wide">NIS2 GAP ANALYSIS</h3>
              </div>

              <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                <span className={`px-2.5 py-1 text-xs font-black font-bangers uppercase rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] ${isModuleCompleted('nis2') ? 'bg-emerald-300 text-black' : isModuleUnlocked('nis2') ? 'bg-cyan-300 text-black' : 'bg-slate-200 text-slate-600'}`}>
                  {isModuleCompleted('nis2') ? 'COMPLIANT' : isModuleUnlocked('nis2') ? 'ANALYSIS REQUIRED' : 'REGULATORY'}
                </span>
                <span className="px-2.5 py-1 bg-orange-300 text-black text-xs font-black font-bangers uppercase rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">5 SCENARIOS</span>
              </div>

              <div className="text-slate-900 text-xs flex-grow mb-6 leading-relaxed space-y-2 relative z-10 font-bold">
                <p>
                  <strong className="text-black font-black uppercase font-bangers text-sm">INTEL BRIEF:</strong> The EU NIS2 directive mandates strict incident reporting and supply chain security for essential entities.
                </p>
                <p>
                  <strong className="text-black font-black uppercase font-bangers text-sm">OBJECTIVE:</strong> Perform a gap analysis and construct an early warning defense mechanism.
                </p>
              </div>
              <div className="flex items-center justify-between text-xs pt-4 border-t-2 border-black mt-auto relative z-10">
                 <span className="text-black font-black text-xs uppercase font-bangers bg-yellow-300 px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">EU DIRECTIVE</span>
                 {isModuleUnlocked('nis2') && (
                   <span className={`shrink-0 text-black text-xs font-black font-bangers flex items-center gap-1 uppercase px-4 py-2 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] transition-all ${isModuleCompleted('nis2') ? 'bg-emerald-400 hover:bg-emerald-300' : 'bg-yellow-400 hover:bg-yellow-300'}`}>
                     {isModuleCompleted('nis2') ? 'VIEW REPORT' : 'START GAP BATTLE'} <ChevronRight className="w-4 h-4" />
                   </span>
                 )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col">
            <div className="mb-3 flex justify-between items-end">
              <div className="text-xs font-black uppercase tracking-widest text-black font-bangers bg-purple-300 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#000]">
                ⚡ SECURITY SKILL TREE
              </div>
            </div>
            <div className="flex-none">
              <SkillTree unlockedModules={unlockedModules} completedModules={completedModules} />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="mb-3 flex justify-between items-end">
              <div className="text-xs font-black uppercase tracking-widest text-black font-bangers bg-orange-300 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#000]">
                🏆 TROPHIES & BADGES
              </div>
            </div>
            <div className="flex-none">
              <Achievements earnedBadges={earnedBadges} />
            </div>
          </div>

          <div className="flex flex-col flex-1">
            <div className="mb-3 flex justify-between items-end">
              <div className="text-xs font-black uppercase tracking-widest text-black font-bangers bg-cyan-300 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#000]">
                🌐 NETWORK INTEL MAP
              </div>
            </div>
            <div className="flex-1 min-h-[280px]">
              <ThreatMap />
            </div>
          </div>

          <div className="flex flex-col flex-1">
            <div className="mb-3 flex justify-between items-end">
              <div className="text-xs font-black uppercase tracking-widest text-black font-bangers bg-emerald-300 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#000]">
                📚 ZERO TRUST ARCHIVE
              </div>
            </div>
            <div className="flex-1">
              <KnowledgeBase />
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-8 mb-4 flex justify-between items-end">
        <div className="text-xs font-black uppercase tracking-widest text-black font-bangers bg-yellow-300 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#000]">
          🎯 CAREER PATH ROADMAP
        </div>
      </div>
      
      <div className="mb-8">
        <CareerPath completedModules={completedModules} />
      </div>

      <div className="mb-10">
        <XPProgressChart currentXP={totalXP} />
      </div>

      <div className="mt-4 mb-4 flex justify-between items-end">
        <div className="text-xs font-black uppercase tracking-widest text-black font-bangers bg-yellow-300 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#000]">
          🥇 HERO RANK PROGRESSION
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 pb-10">
        {RANKS.map((rank, index) => {
          const isAchieved = totalXP >= rank.minXP;
          return (
            <div key={rank.title} className={`flex flex-col items-center p-4 rounded-2xl border-3 border-black transition-all ${isAchieved ? 'bg-yellow-300 shadow-[4px_4px_0px_0px_#000]' : 'bg-slate-100 opacity-60 grayscale shadow-[2px_2px_0px_0px_#000]'}`}>
              <div className={`w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center mb-2 shadow-[2px_2px_0px_0px_#000] ${isAchieved ? 'bg-cyan-300 text-black' : 'bg-slate-200 text-slate-500'}`}>
                {index === RANKS.length - 1 ? <Trophy className="w-6 h-6 text-black fill-yellow-400" /> : <Medal className="w-6 h-6 text-black" />}
              </div>
              <div className={`text-xs font-black uppercase text-center font-bangers text-black`}>
                {rank.title}
              </div>
              <div className="text-[10px] font-black text-black mt-0.5 uppercase tracking-wide">
                {rank.minXP.toLocaleString()} XP
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}

