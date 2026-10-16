import React, { useState } from 'react';
import { CourseData, ModuleData, SavedMission } from '../types';
import { Shield, Lock, FileKey, Target, ShieldCheck, Star, Award, Users, Download, GraduationCap, Bookmark, Play } from 'lucide-react';
import { CharacterOverlay } from './CharacterOverlay';
import { SecurityRadar } from './SecurityRadar';
import { SecurityBriefing } from './SecurityBriefing';
import { GlobalLeaderboard } from './GlobalLeaderboard';
import { SecurityLibrary } from './SecurityLibrary';
import { AgentDossiers } from './AgentDossiers';
import { UserProfile } from './UserProfile';
import { PerformanceOverview } from './PerformanceOverview';
import { jsPDF } from "jspdf";
import { CyberNews } from './CyberNews';

interface DashboardProps {
  data: CourseData;
  progress: Record<string, boolean>; // module id -> boolean
  score: number;
  maxScore: number;
  moduleStats: Record<string, { correct: number, total: number }>;
  expertMode: boolean;
  unlockedSecrets: Record<string, boolean>;
  savedMissions?: SavedMission[];
  onToggleExpertMode: () => void;
  onSelectModule: (moduleId: string) => void;
  onResumeMission?: (moduleId: string, panelIndex: number) => void;
  onOpenRecap: () => void;
  onOpenArchive: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ data, progress, score, maxScore, moduleStats, expertMode, unlockedSecrets, savedMissions = [], onToggleExpertMode, onSelectModule, onResumeMission, onOpenRecap, onOpenArchive }) => {
  const [showCharacters, setShowCharacters] = useState(false);
  
  const getIcon = (index: number) => {
    switch (index) {
      case 0: return <Shield size={48} className="mb-4" />;
      case 1: return <Target size={48} className="mb-4" />;
      case 2: return <Lock size={48} className="mb-4" />;
      case 3: return <FileKey size={48} className="mb-4" />;
      case 4: return <Award size={48} className="mb-4 text-[#FFB900]" />;
      case 5: return <GraduationCap size={48} className="mb-4 text-white" />;
      default: return <Shield size={48} className="mb-4" />;
    }
  };

  const allModulesCompleted = data.modules.every(mod => progress[mod.id]);

  const getRank = (currentScore: number, max: number) => {
    if (max === 0) return { title: 'Cadet', color: 'text-gray-600', badgeColor: 'bg-gray-100 text-gray-600 border-gray-400' };
    const percentage = currentScore / max;
    if (percentage >= 0.95) return { title: 'Chief Security Officer', color: 'text-[#F25022]', badgeColor: 'bg-[#F25022] text-white border-black' };
    if (percentage >= 0.8) return { title: 'Senior Security Analyst', color: 'text-[#7FBA00]', badgeColor: 'bg-[#7FBA00] text-black border-black' };
    if (percentage >= 0.5) return { title: 'Field Agent', color: 'text-[#00A4EF]', badgeColor: 'bg-[#00A4EF] text-white border-black' };
    return { title: 'Cadet', color: 'text-gray-600', badgeColor: 'bg-gray-100 text-gray-600 border-gray-400' };
  };
  const currentRank = getRank(score, maxScore);

  const generateCertificate = () => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    // Add border
    doc.setLineWidth(5);
    doc.setDrawColor(0, 0, 0);
    doc.rect(10, 10, 277, 190);
    
    // Add inner border
    doc.setLineWidth(1);
    doc.rect(14, 14, 269, 182);

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(40);
    doc.setTextColor(0, 164, 239); // #00A4EF
    doc.text("SECURITY HERO", 148.5, 60, { align: "center" });

    // Subtitle
    doc.setFontSize(20);
    doc.setTextColor(0, 0, 0);
    doc.text("CERTIFICATE OF COMPLETION", 148.5, 80, { align: "center" });

    // Body
    doc.setFont("helvetica", "normal");
    doc.setFontSize(16);
    doc.text("This certifies that you have successfully completed the", 148.5, 110, { align: "center" });
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.text("M365 SECURITY SIMULATOR", 148.5, 130, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);
    doc.text("Demonstrating outstanding knowledge in Identity, Phishing, Data Protection, and RBAC.", 148.5, 150, { align: "center" });

    // Footer / Score
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(`Final Score: ${score} / ${maxScore}`, 148.5, 175, { align: "center" });

    // Date
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    const date = new Date().toLocaleDateString();
    doc.text(`Date: ${date}`, 148.5, 185, { align: "center" });

    doc.save("Security-Hero-Certificate.pdf");
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 md:p-8 flex flex-col gap-4">
      <CyberNews />
      <header className="flex justify-between items-center bg-white border-[4px] border-black p-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-4">
          <div className="bg-[#00A4EF] border-[3px] border-black p-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-white font-black italic md:text-xl">
            M365 SECURITY SIMULATOR
          </div>
          <div className="flex flex-col hidden md:flex">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Operation Status</span>
            <span className="font-mono font-bold uppercase">Defend the tenant</span>
          </div>
        </div>
        <div className="flex gap-4 md:gap-6 items-center">
          <button
            onClick={onToggleExpertMode}
            className={`hidden md:block font-black px-4 py-2 border-[3px] border-black uppercase text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-colors ${expertMode ? 'bg-purple-600 text-white hover:bg-purple-700' : 'bg-gray-200 text-black hover:bg-gray-300'}`}
          >
            {expertMode ? 'Expert Insights: ON' : 'Expert Insights: OFF'}
          </button>
          <button
            onClick={onOpenArchive}
            className="hidden md:block bg-[#F25022] text-white font-black px-4 py-2 border-[3px] border-black uppercase text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#D83B01] transition-colors"
          >
            Comic Archive
          </button>
          <button
            onClick={() => setShowCharacters(true)}
            className="hidden md:flex items-center gap-2 bg-[#FFB900] text-black font-black px-4 py-2 border-[3px] border-black uppercase text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-400 transition-colors"
          >
            <Users size={18} /> Roster
          </button>
          <button
            onClick={onOpenRecap}
            className="hidden md:block bg-black text-white font-black px-4 py-2 border-[3px] border-black uppercase text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-800 transition-colors"
          >
            Quick Recap
          </button>
          <div className="flex flex-col items-end mr-4 pr-4 border-r-2 border-gray-300 hidden sm:flex">
            <span className="text-[10px] font-bold uppercase text-gray-500">Agent Rank</span>
            <div className={`font-black uppercase text-sm md:text-base ${currentRank.color}`}>{currentRank.title}</div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold uppercase text-gray-500">Total Score</span>
            <div className="font-mono font-black text-xl">{score} / {maxScore}</div>
          </div>
        </div>
      </header>

      <SecurityBriefing />

      {savedMissions.length > 0 && (
        <section className="bg-white border-[4px] border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 border-b-2 border-black pb-2 mb-4">
            <Bookmark size={20} />
            <h2 className="font-black uppercase italic">Saved Missions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedMissions.map((mission) => (
              <div key={mission.id} className="border-[3px] border-black p-3 bg-gray-50 flex flex-col justify-between hover:bg-blue-50 transition-colors shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1">
                <div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase">{new Date(mission.date).toLocaleDateString()}</div>
                  <div className="font-black uppercase text-sm mb-1 line-clamp-1">{mission.moduleTitle}</div>
                  <div className="text-xs font-bold text-blue-700 italic line-clamp-1">Checkpoint: {mission.panelTitle}</div>
                </div>
                <button
                  onClick={() => onResumeMission && onResumeMission(mission.moduleId, mission.panelIndex)}
                  className="mt-3 flex justify-center items-center gap-1 bg-black text-white font-black px-4 py-2 uppercase text-xs hover:bg-gray-800 transition-colors border-2 border-black"
                >
                  <Play size={14} /> Resume Mission
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <SecurityRadar data={data} progress={progress} />
      
      <PerformanceOverview data={data} moduleStats={moduleStats} />

      <main className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {data.modules.map((mod, index) => {
          const isCompleted = progress[mod.id];
          const isLocked = index > 0 && !progress[data.modules[index - 1].id];
          
          const stats = moduleStats[mod.id];
          const percentage = stats && stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
          const needsPractice = stats && stats.total > 0 && percentage < 70;

          return (
            <div 
              key={mod.id}
              className={`bg-white border-[4px] border-black p-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col transition-transform ${isLocked ? 'opacity-70 grayscale' : 'hover:-translate-y-1'} ${needsPractice ? 'ring-4 ring-red-500 ring-offset-2' : ''}`}
            >
              <div className={`p-6 border-[3px] border-black flex-grow flex flex-col items-center text-center ${mod.color} ${isLocked ? 'bg-gray-200' : 'text-white'}`}>
                {getIcon(index)}
                <h2 className="text-2xl font-black uppercase mb-4 italic leading-tight">{mod.title}</h2>
                <p className="font-bold text-sm mb-6 flex-grow">{mod.description}</p>
              </div>
              
              {stats && stats.total > 0 && (
                <div className="mt-3 border-[3px] border-black p-2 bg-gray-50 flex flex-col gap-1">
                  <div className="flex justify-between items-center text-xs font-black uppercase">
                    <span>Agent Status: {percentage}% Mastery</span>
                    {needsPractice && <span className="text-red-600 font-black flex items-center gap-1"><Target size={12}/> Needs Practice</span>}
                  </div>
                  <div className="w-full h-3 bg-gray-300 border-2 border-black">
                    <div className={`h-full ${needsPractice ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${percentage}%` }}></div>
                  </div>
                </div>
              )}
                
              <div className="mt-3">
                {isCompleted ? (
                  <button
                    onClick={() => onSelectModule(mod.id)}
                    className={`font-black px-6 py-2 border-[3px] border-black uppercase w-full text-center hover:opacity-90 ${needsPractice ? 'bg-red-500 text-white' : 'bg-black text-white'}`}
                  >
                    {needsPractice ? 'REPLAY EPISODE' : 'EPISODE CLEARED (REPLAY)'}
                  </button>
                ) : isLocked ? (
                  <div className="bg-gray-200 text-gray-500 font-black px-6 py-2 border-[3px] border-black uppercase w-full text-center">
                    LOCKED
                  </div>
                ) : (
                  <button
                    onClick={() => onSelectModule(mod.id)}
                    className="comic-border-btn bg-[#FFB900] text-black px-6 py-3 font-black uppercase w-full hover:bg-yellow-400 text-sm"
                  >
                    START EPISODE
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </main>

      <UserProfile 
        progress={progress} 
        score={score} 
        maxScore={maxScore} 
        rank={currentRank}
        allModulesCompleted={allModulesCompleted}
        onGenerateCertificate={generateCertificate}
      />

      <GlobalLeaderboard userScore={score} />
      
      <SecurityLibrary unlockedSecrets={unlockedSecrets} />

      <AgentDossiers progress={progress} />

      <footer className="mt-4 flex gap-4">
        <div className="flex-1 bg-white border-[3px] border-black p-2 flex items-center gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="bg-black text-white px-2 py-1 text-[10px] font-bold uppercase">System Log</div>
          <marquee className="text-xs font-mono font-bold uppercase tracking-tighter">
            Attack Simulation Training detected 15 successful phishing hits last week • Conditional Access Policy 'Block Legacy Auth' is currently active • Secure Score increased by 15 points after implementing MFA for all global admins • New threat actor 'Vibrant Volt' targeting M365 tenants spotted in the wild •
          </marquee>
        </div>
      </footer>

      <CharacterOverlay 
        isOpen={showCharacters} 
        onClose={() => setShowCharacters(false)} 
      />
    </div>
  );
};

