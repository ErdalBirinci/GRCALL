import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { motion } from 'motion/react';
import { Award, ShieldCheck, RefreshCcw, Map, CheckCircle2, CircleDashed, Trophy, Clock, Download, Share2 } from 'lucide-react';
import { nis2Modules } from '../data/nis2Data';

interface DashboardProps {
  userName: string;
  userRole: string;
  quizAnswers: Record<string, string>;
  completedSteps: Record<string, boolean>;
  moduleTimes: Record<number, number>;
  onRestart: () => void;
}

export function Dashboard({ userName, userRole, quizAnswers, completedSteps, moduleTimes, onRestart }: DashboardProps) {
  // Calculate performance metrics
  let totalScore = 0;
  let maxScore = 0;
  
  const totalTimeSeconds = Object.values(moduleTimes).reduce((acc, curr) => acc + curr, 0);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };
  
  const domainPerformance = nis2Modules.slice(0, nis2Modules.length - 1).map((module) => {
    let moduleScore = 0;
    let moduleMax = 0;
    
    module.steps.forEach(step => {
      if (step.type === 'quiz' && step.options) {
        moduleMax += 10;
        maxScore += 10;
        const answer = quizAnswers[step.id];
        const correctOption = step.options.find(o => o.isCorrect);
        if (answer && correctOption && answer === correctOption.text) {
          moduleScore += 10;
          totalScore += 10;
        }
      }
    });

    return {
      domain: module.title.split('.')[1].trim(), // e.g., "Scope & Applicability"
      score: moduleMax > 0 ? Math.round((moduleScore / moduleMax) * 100) : 100,
      fullMark: 100,
    };
  });

  const overallPercentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 100;

  return (
    <div className="flex-1 overflow-y-auto print:overflow-visible print:bg-white print:p-0 p-6 md:p-12 bg-[#FAF5F0] text-[#333333] font-sans relative w-full">
      <div className="max-w-5xl mx-auto space-y-12 print:hidden relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="mx-auto w-[4.5rem] h-[4.5rem] bg-white rounded-full flex items-center justify-center mb-8 shadow-[0_8px_20px_-8px_rgba(72,206,190,0.4)] border border-[#F2EDE8]">
            <Award className="w-10 h-10 text-[#50CFC5]" />
          </div>
          <h1 className="text-[2.25rem] md:text-[2.75rem] font-bold text-[#333333] mb-4 tracking-tight">Excellent Work, {userName}!</h1>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto mb-2">
            As a <span className="font-bold text-[#333333]">{userRole}</span>, here is your detailed performance analysis and compliance readiness report.
          </p>
        </motion.div>

        {/* Score Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-[2rem] border border-[#EFEFEF] flex flex-col items-center justify-center text-center shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden group"
          >
            <div className="text-xs font-bold text-[#999999] uppercase tracking-widest mb-3 relative z-10">Overall Readiness Score</div>
            <div className="text-[4rem] font-bold text-[#333333] flex items-baseline gap-2 relative z-10 group-hover:scale-105 transition-transform duration-500">
              {overallPercentage}<span className="text-3xl text-[#999999]">%</span>
            </div>
            <div className="mt-4 text-[#555555] relative z-10">
              {overallPercentage >= 80 ? "Great job! Your organization has a solid understanding of the principles." : "There are several control areas requiring further development."}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-[2rem] border border-[#EFEFEF] flex flex-col items-center justify-center text-center shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden group"
          >
             <div className="text-xs font-bold text-[#999999] uppercase tracking-widest mb-3 relative z-10">Steps Completed</div>
             <div className="text-5xl font-bold text-[#50CFC5] flex items-center gap-3 relative z-10 group-hover:scale-105 transition-transform duration-500">
               <ShieldCheck className="w-10 h-10" />
               {Object.keys(completedSteps).length}
             </div>
             <div className="mt-4 text-[#555555] relative z-10">All critical stages of the simulation were finalized.</div>
          </motion.div>
        </div>

        {/* Badges Section */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.25 }}
        >
          <h3 className="text-2xl font-medium font-display text-white mb-6 flex items-center gap-3">
            <Award className="w-6 h-6 text-cyan-400" />
            Earned Badges
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
             {domainPerformance.map((item, idx) => {
               const moduleInfo = nis2Modules[idx];
               const badge = moduleInfo?.badge || { name: "Achiever", color: "text-zinc-400", bg: "bg-zinc-900/20 border-zinc-500/30", iconStyle: "" };
               const earned = item.score >= 0; // Granted as long as they complete the module

               return (
                 <div key={idx} className={`p-5 rounded-3xl border flex flex-col items-center justify-center text-center gap-3 transition-transform hover:-translate-y-1 ${earned ? badge.bg : "bg-white/5 border-white/5 opacity-50 grayscale"}`}>
                   <div className={`w-14 h-14 rounded-full flex items-center justify-center bg-black shadow-lg border border-white/10 ${earned ? badge.color + " " + badge.iconStyle : "text-zinc-600 shadow-none"}`}>
                     <Award className="w-7 h-7" />
                   </div>
                   <div className={`text-sm font-medium font-display leading-tight ${earned ? "text-zinc-200" : "text-zinc-500"}`}>
                     {badge.name}
                   </div>
                   <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">
                     Module {idx + 1}
                   </div>
                 </div>
               )
             })}
          </div>
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 rounded-[2rem] border border-[#EFEFEF] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] relative"
          >
            <h3 className="text-xl font-bold text-[#333333] mb-6 text-center relative z-10">Domain Maturity (Radar)</h3>
            <div className="h-[300px] relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={domainPerformance}>
                  <PolarGrid stroke="#EFEFEF" />
                  <PolarAngleAxis dataKey="domain" tick={{ fill: '#777777', fontSize: 12, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#BBBBBB' }} axisLine={false} />
                  <Radar name="Score" dataKey="score" stroke="#50CFC5" strokeWidth={2} fill="#50CFC5" fillOpacity={0.2} />
                  <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #EFEFEF', color: '#333333', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-8 rounded-[2rem] border border-[#EFEFEF] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] relative"
          >
            <h3 className="text-xl font-bold text-[#333333] mb-6 text-center relative z-10">Domain Maturity (Bar)</h3>
            <div className="h-[300px] relative z-10 text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={domainPerformance} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#EFEFEF" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: '#999999' }} axisLine={{ stroke: '#EFEFEF' }} tickLine={false} />
                  <YAxis dataKey="domain" type="category" tick={{ fill: '#777777', fontSize: 10, fontWeight: 600 }} width={120} axisLine={{ stroke: '#EFEFEF' }} tickLine={false} />
                  <Tooltip 
                    cursor={{ fill: '#FAF5F0' }}
                    contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #EFEFEF', color: '#333333', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} 
                  />
                  <Bar dataKey="score" fill="#50CFC5" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

        </div>

        {/* Roadmap Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-white p-8 md:p-12 rounded-[2rem] border border-[#EFEFEF] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] relative"
        >
          <div className="flex items-center gap-4 mb-10 relative z-10">
            <div className="w-14 h-14 rounded-full bg-[#FAF5F0] border border-[#EFEFEF] text-[#50CFC5] flex items-center justify-center">
              <Map className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#333333]">Compliance Roadmap</h3>
              <p className="text-[#666666] mt-1">Recommended trajectory based on your simulation profile.</p>
            </div>
          </div>

          <div className="relative z-10 antialiased">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#EFEFEF] -translate-x-1/2" />
            <div className="space-y-12">
              {[
                { title: "Scoping & Analysis", desc: "Identify critical services and map applicability boundaries.", idx: 0 },
                { title: "Board Approval", desc: "Ensure management assumes direct accountability & budget.", idx: 1 },
                { title: "Risk Safeguards", desc: "Deploy proportionate technical measures (MFA, Backups).", idx: 2 },
                { title: "Response Protocol", desc: "Establish sharp 24/72-hour threat reporting pipelines.", idx: 3 },
                { title: "Continuous Audit", desc: "Enforce ongoing supply chain checks & cyber hygiene.", idx: 4 }
              ].map((step, i) => {
                const score = domainPerformance[step.idx]?.score || 0;
                const isCompleted = score >= 80;
                const isInProgress = score > 0 && score < 80;
                
                return (
                  <div key={i} className={`relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-16 md:odd:flex-row-reverse group`}>
                    <div className="flex-1 w-full md:text-right pl-16 md:pl-0">
                       <h4 className={`text-lg font-bold ${isCompleted ? 'text-[#333333]' : isInProgress ? 'text-[#50CFC5]' : 'text-[#999999]'}`}>{step.title}</h4>
                       <p className="text-[15px] text-[#777777] mt-1.5 leading-relaxed">{step.desc}</p>
                    </div>
                    
                    <div className="absolute left-8 md:left-1/2 top-0 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-10 h-10 rounded-full bg-white border-4 border-[#FAF5F0] flex items-center justify-center shrink-0 shadow-sm z-10 transition-transform group-hover:scale-110">
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6 text-[#50CFC5]" />
                      ) : isInProgress ? (
                        <CircleDashed className="w-5 h-5 text-[#50CFC5] animate-[spin_4s_linear_infinite]" />
                      ) : (
                        <div className="w-3 h-3 rounded-full bg-[#E5E5E5]" />
                      )}
                    </div>

                    <div className="flex-1 w-full pl-16 md:pl-0">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-widest ${
                        isCompleted ? 'bg-[#50CFC5]/10 text-[#2A756D]' : 
                        isInProgress ? 'bg-amber-100 text-amber-700' : 
                        'bg-[#F2EDE8] text-[#999999]'
                      }`}>
                        {isCompleted ? "Verified" : isInProgress ? "Focus Area" : "Pending"}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Global Leaderboard Section */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.55 }}
           className="bg-white p-8 md:p-12 rounded-[2rem] border border-[#EFEFEF] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] relative"
        >
          <div className="flex items-center gap-4 mb-8 relative z-10">
            <div className="w-14 h-14 rounded-full bg-[#FAF5F0] border border-[#EFEFEF] text-[#50CFC5] flex items-center justify-center">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#333333]">Global Leaderboard</h3>
              <p className="text-[#666666] mt-1">Your standing among industry peers.</p>
            </div>
          </div>
          
          <div className="overflow-x-auto relative z-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EFEFEF] text-[11px] font-bold text-[#999999] uppercase tracking-widest">
                  <th className="pb-4 pl-4">Rank</th>
                  <th className="pb-4">Participant</th>
                  <th className="pb-4 text-center">Score</th>
                  <th className="pb-4 pr-4 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEFEF]">
                {[
                  { role: userRole, name: userName, score: overallPercentage, time: totalTimeSeconds, isCurrentUser: true },
                  { role: "CISO", name: "Anonymous Peer", score: 95, time: 210, isCurrentUser: false },
                  { role: "IT Director", name: "Anonymous Peer", score: 88, time: 245, isCurrentUser: false },
                  { role: "Risk Manager", name: "Anonymous Peer", score: 82, time: 190, isCurrentUser: false },
                  { role: "Compliance Officer", name: "Anonymous Peer", score: 75, time: 320, isCurrentUser: false },
                ].sort((a, b) => b.score !== a.score ? b.score - a.score : a.time - b.time).map((entry, idx) => (
                  <tr key={idx} className={`transition-colors hover:bg-[#FAF5F0]/50 ${entry.isCurrentUser ? 'bg-[#50CFC5]/5' : ''}`}>
                    <td className="py-5 pl-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${idx === 0 ? 'bg-amber-100/50 text-amber-600 border border-amber-200' : idx === 1 ? 'bg-zinc-100 text-[#777777] border border-[#E5E5E5]' : idx === 2 ? 'bg-orange-50 text-orange-600 border border-orange-200' : 'bg-white text-[#BBBBBB] border border-[#EFEFEF]'}`}>
                        {idx + 1}
                      </div>
                    </td>
                    <td className="py-5">
                      <div className="flex flex-col">
                        <span className={`font-bold ${entry.isCurrentUser ? 'text-[#333333]' : 'text-[#333333]'}`}>{entry.name} {entry.isCurrentUser && "(You)"}</span>
                        <span className="text-xs font-semibold text-[#888888] mt-0.5">{entry.role}</span>
                      </div>
                    </td>
                    <td className="py-5 text-center">
                      <span className={`inline-flex items-center justify-center px-3 py-1 rounded-lg text-xs font-bold ${entry.score >= 80 ? 'bg-[#E8F8F5] text-[#2A756D]' : entry.score >= 50 ? 'bg-[#50CFC5]/10 text-[#50CFC5]' : 'bg-rose-50 text-rose-600'}`}>
                        {entry.score}%
                      </span>
                    </td>
                    <td className="py-5 pr-4 text-right">
                      <div className="flex items-center justify-end gap-2 text-sm text-[#777777] font-semibold">
                        <Clock className="w-4 h-4 opacity-50" />
                        {formatTime(entry.time)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mt-12 print:hidden"
        >
          <button 
             onClick={() => window.print()}
             className="flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-[#FAF5F0] border border-[#EFEFEF] text-[#333333] rounded-xl font-bold shadow-sm transition-transform hover:-translate-y-0.5 uppercase tracking-widest text-[13px]"
          >
            <Download className="w-4 h-4" />
            Download Cert
          </button>
          <button 
             onClick={() => {
               const text = `I just proved my cybersecurity readiness on NIS2 Meet You as a ${userRole} with a ${overallPercentage}% score! See if your organization meets the rigorous new EU standards.`;
               const url = "https://www.linkedin.com/feed/?shareActive=true&text=" + encodeURIComponent(text);
               window.open(url, '_blank', 'noopener,noreferrer');
             }}
             className="flex items-center justify-center gap-2 px-8 py-4 bg-[#0A66C2] hover:bg-[#004182] text-white rounded-xl font-bold shadow-md shadow-blue-500/20 transition-transform hover:-translate-y-0.5 uppercase tracking-widest text-[13px]"
          >
            <Share2 className="w-4 h-4" />
            Share on LinkedIn
          </button>
          <button 
             onClick={onRestart}
             className="flex items-center justify-center gap-2 px-8 py-4 bg-[#333333] hover:bg-[#111111] text-white rounded-xl font-bold shadow-md shadow-black/10 transition-transform hover:-translate-y-0.5 uppercase tracking-widest text-[13px]"
          >
            <RefreshCcw className="w-4 h-4" />
            Restart NIS2 Meet You
          </button>
        </motion.div>

        {/* Print-Only Certificate */}
        <div className="hidden print:flex flex-col items-center justify-center w-full min-h-screen text-center p-12 bg-white text-zinc-900 border-[16px] border-cyan-800 box-border absolute top-0 left-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
          <div className="w-24 h-24 bg-cyan-100 text-cyan-700 rounded-2xl flex items-center justify-center mb-8 mx-auto shadow-sm">
            <Award className="w-12 h-12" />
          </div>
          <h1 className="text-5xl font-display font-bold uppercase tracking-widest text-zinc-900 mb-2">Certificate of Readiness</h1>
          <p className="text-xl text-zinc-500 mb-12 uppercase tracking-widest font-semibold">NIS2 Meet You</p>
          
          <p className="text-2xl font-medium text-zinc-600 mb-4">This certifies that</p>
          <h2 className="text-4xl font-display font-bold text-cyan-800 mb-4">{userName}</h2>
          <p className="text-xl text-zinc-600 mb-12 italic border-b border-zinc-200 pb-8 inline-block px-12">({userRole})</p>
          
          <p className="text-2xl text-zinc-700 leading-relaxed max-w-3xl mx-auto mb-16 font-light">
            has successfully demonstrated professional understanding of the European Union's 
            NIS2 Directive, risk management frameworks, and incident response protocols, completing the executive simulation with an overall proficiency rating of <strong className="font-bold text-black">{overallPercentage}%</strong>.
          </p>

          <div className="flex justify-around w-full max-w-4xl border-t-2 border-zinc-200 pt-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold font-mono text-zinc-900 mb-1">{formatTime(totalTimeSeconds)}</div>
              <div className="text-sm font-semibold uppercase tracking-widest text-zinc-500">Completion Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-mono text-cyan-700 mb-1">{overallPercentage}%</div>
              <div className="text-sm font-semibold uppercase tracking-widest text-zinc-500">Overall Score</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-mono text-zinc-900 mb-1">{new Date().toLocaleDateString('en-US')}</div>
              <div className="text-sm font-semibold uppercase tracking-widest text-zinc-500">Date of Award</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
