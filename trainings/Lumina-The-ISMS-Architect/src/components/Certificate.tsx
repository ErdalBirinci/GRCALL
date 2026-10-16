import React from 'react';
import { Award, Printer, ShieldCheck, CheckCircle2, Zap, Trophy, Star } from 'lucide-react';
import { ACHIEVEMENTS } from '../utils/achievements';

interface CertificateProps {
  score: number;
  morale: number;
  badges?: string[];
}

export function Certificate({ score, morale, badges = [] }: CertificateProps) {
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  
  let grade = 'NOVICE GUARDIAN';
  if (score > 800 && morale > 80) grade = 'MASTER ISMS SUPERHERO';
  else if (score > 500 && morale > 50) grade = 'SENIOR COMPLIANCE DEFENDER';
  else grade = 'CERTIFIED ISMS SPECIALIST';

  const earnedBadges = ACHIEVEMENTS.filter(a => badges.includes(a.id));

  return (
    <div className="w-full h-full flex flex-col items-center justify-center animate-in fade-in duration-300 p-2 md:p-6 overflow-y-auto">
      
      <div className="certificate-container bg-white comic-panel p-8 md:p-12 max-w-3xl w-full text-center relative mt-2">
        <div className="w-20 h-20 bg-rose-500 border-4 border-black text-yellow-300 rounded-2xl flex items-center justify-center mx-auto mb-4 -rotate-6 shadow-[4px_4px_0px_0px_#000]">
          <Trophy size={48} className="fill-yellow-300" />
        </div>
        
        <span className="font-bangers text-sm bg-yellow-300 border-2 border-black px-4 py-1 rounded shadow-[2px_2px_0px_0px_#000] inline-block mb-3 uppercase">
          OFFICIAL HERO ACCREDITATION
        </span>

        <h1 className="font-bangers text-3xl md:text-5xl text-black mb-1 tracking-wider uppercase">ISO/IEC 27001 CERTIFIED HERO!</h1>
        <p className="font-bold text-xs md:text-sm text-black mb-6 uppercase tracking-wide">Information Security Management System Master Architect</p>
        
        <p className="text-sm font-bold text-black leading-relaxed max-w-lg mx-auto mb-6">
          This document officially certifies that the bearer has defeated all cyber threats, aligned corporate stakeholders, and established a fully compliant ISO/IEC 27001 ISMS!
        </p>
        
        <div className="bg-yellow-100 border-4 border-black rounded-2xl p-5 max-w-md mx-auto mb-6 shadow-[4px_4px_0px_0px_#000]">
          <p className="font-bangers text-xs text-black uppercase tracking-wider mb-1">HERO CLASSIFICATION</p>
          <p className="font-bangers text-2xl text-rose-600 mb-2">{grade}</p>
          <div className="flex justify-center gap-6 font-bangers text-base text-black border-t-2 border-black pt-2">
            <p>SCORE: <span className="text-rose-600">{score.toLocaleString()} PTS</span></p>
            <p>TEAM MORALE: <span className="text-rose-600">{morale}%</span></p>
          </div>
        </div>

        {earnedBadges.length > 0 && (
          <div className="mb-8">
            <p className="font-bangers text-sm text-black uppercase tracking-wider mb-2">HERO MEDALS UNLOCKED</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {earnedBadges.map(badge => (
                <div key={badge.id} className="bg-cyan-300 border-2 border-black text-black px-3 py-1 rounded-xl font-bangers text-sm flex items-center gap-1.5 shadow-[2px_2px_0px_0px_#000]">
                  <Star size={16} className="fill-black" />
                  <span>{badge.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="flex justify-between items-end mt-8 border-t-4 border-black pt-6 px-4 md:px-8">
          <div className="text-center">
            <p className="font-marker text-base text-black mb-1">Lumina Governance Board</p>
            <div className="h-1 w-32 bg-black mx-auto"></div>
            <p className="font-bangers text-xs text-black mt-1">AUTHORIZED SEAL</p>
          </div>
          <div className="text-center">
            <p className="font-marker text-base text-black mb-1">{date}</p>
            <div className="h-1 w-32 bg-black mx-auto"></div>
            <p className="font-bangers text-xs text-black mt-1">ACCREDITATION DATE</p>
          </div>
        </div>
      </div>
      
      <button 
        onClick={() => window.print()}
        className="mt-6 mb-6 bg-rose-500 hover:bg-rose-600 text-white font-bangers text-xl px-6 py-3 rounded-xl comic-button flex items-center gap-2 print-hidden"
      >
        <Printer size={20} /> PRINT OFFICIAL HERO CERTIFICATE
      </button>

    </div>
  );
}
