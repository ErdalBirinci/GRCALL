import React from 'react';
import { Award, ShieldCheck, Target, Lock, FileKey, GraduationCap, Star, User, Activity, Download } from 'lucide-react';

interface UserProfileProps {
  progress: Record<string, boolean>;
  score: number;
  maxScore: number;
  rank: { title: string; color: string; badgeColor: string };
  allModulesCompleted: boolean;
  onGenerateCertificate: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ progress, score, maxScore, rank, allModulesCompleted, onGenerateCertificate }) => {
  const tracks = [
    { id: 'identity', name: 'Identity Architect', icon: <ShieldCheck size={32} />, earned: progress['module-1'], desc: 'Identity & Access Mgt', color: 'text-[#00A4EF]' },
    { id: 'threat', name: 'Threat Hunter', icon: <Target size={32} />, earned: progress['module-2'], desc: 'Threat Protection', color: 'text-[#FFB900]' },
    { id: 'data', name: 'Data Guardian', icon: <Lock size={32} />, earned: progress['module-3'], desc: 'Information Protection', color: 'text-[#F25022]' },
    { id: 'compliance', name: 'Compliance Pro', icon: <FileKey size={32} />, earned: progress['module-4'], desc: 'Compliance & Risk', color: 'text-[#7FBA00]' },
    { id: 'defender', name: 'Defender Expert', icon: <Activity size={32} />, earned: progress['module-5'], desc: 'Security Operations', color: 'text-purple-600' },
    { id: 'certified', name: 'M365 Master', icon: <GraduationCap size={32} />, earned: progress['module-6'], desc: 'Final Certification', color: 'text-black' },
    { id: 'flawless', name: 'Flawless Execution', icon: <Star size={32} className="fill-current" />, earned: Object.keys(progress).length >= 6 && score === maxScore && maxScore > 0, desc: '100% Accuracy', color: 'text-[#FFB900]' },
  ];

  return (
    <section className="mt-4 bg-white border-[4px] border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex justify-between items-center border-b-2 border-black pb-2 mb-4">
        <h2 className="font-black uppercase italic flex items-center gap-2">
          <User size={20} /> User Profile & Credentials
        </h2>
        <div className="flex gap-4 items-center">
          {allModulesCompleted && (
            <button
              onClick={onGenerateCertificate}
              className="hidden md:flex items-center gap-2 bg-[#7FBA00] text-white font-black px-4 py-1.5 border-[3px] border-black uppercase text-xs md:text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-green-600 transition-colors"
            >
              <Download size={16} /> Get Certificate
            </button>
          )}
          <div className={`px-3 py-1 font-black text-sm uppercase border-2 ${rank.badgeColor}`}>
            Rank: {rank.title}
          </div>
        </div>
      </div>
      
      <div className="mb-4">
        <h3 className="font-black uppercase text-sm mb-2">Earned Track Specializations</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {tracks.map(track => (
            <div key={track.id} className={`border-[3px] border-black p-3 flex flex-col items-center text-center transition-all ${track.earned ? 'bg-gray-50 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1' : 'bg-gray-200 opacity-50 grayscale'}`}>
              <div className={`mb-2 ${track.earned ? track.color : 'text-gray-500'}`}>
                {track.icon}
              </div>
              <div className="font-black uppercase text-[10px] md:text-xs leading-tight mb-1">{track.name}</div>
              <div className="text-[9px] font-bold text-gray-500 uppercase">{track.desc}</div>
            </div>
          ))}
        </div>
      </div>
      
      {allModulesCompleted && (
        <div className="md:hidden mt-4 pt-4 border-t-2 border-gray-200 flex justify-center">
          <button
            onClick={onGenerateCertificate}
            className="flex items-center gap-2 bg-[#7FBA00] text-white font-black px-4 py-2 border-[3px] border-black uppercase text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-green-600 transition-colors w-full justify-center"
          >
            <Download size={16} /> Get Certificate
          </button>
        </div>
      )}
    </section>
  );
};
