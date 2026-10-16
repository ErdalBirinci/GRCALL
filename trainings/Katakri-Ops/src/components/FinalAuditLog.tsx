import React from 'react';
import { motion } from 'framer-motion';
import { Scenario } from '../types';
import { X, ClipboardCheck, Clock, Target, BarChart2, Printer } from 'lucide-react';
import { clsx } from 'clsx';

interface FinalAuditLogProps {
  diplomaticCount: number;
  aggressiveCount: number;
  scenarios: Scenario[];
  failedScenarios: Set<string>;
  totalTimeSpent: number; // in seconds
  onClose: () => void;
}

export function FinalAuditLog({ scenarios, failedScenarios, totalTimeSpent, onClose, diplomaticCount, aggressiveCount }: FinalAuditLogProps) {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}m ${s}s`;
  };

  const avgTime = scenarios.length > 0 ? totalTimeSpent / scenarios.length : 0;

  let profile = "By-The-Book Bureaucrat";
  let profileDesc = "You follow the rules, no matter what.";
  let badgeColor = "bg-[#1a1a1a]";

  if (aggressiveCount > diplomaticCount * 2) {
    profile = "Iron-Fisted Inquisitor";
    profileDesc = "Aggressive, unyielding, and terrifying to facility managers.";
    badgeColor = "bg-[#ff4757]";
  } else if (diplomaticCount > aggressiveCount * 2) {
    profile = "The Velvet Glove";
    profileDesc = "Smooth, persuasive, and cooperative. You catch flies with honey.";
    badgeColor = "bg-[#00a8ff]";
  } else if (diplomaticCount > 0 && aggressiveCount > 0) {
    profile = "The Chameleon";
    profileDesc = "Adaptable and balanced. You know when to push and when to listen.";
    badgeColor = "bg-[#7bed9f]";
  }


  // Breakdown by chapter
  const breakdown = scenarios.reduce((acc, scenario) => {
    let category = "Unknown";
    if (scenario.chapter.includes('Subdivision T')) category = "Security Management";
    if (scenario.chapter.includes('Subdivision F')) category = "Physical Security";
    if (scenario.chapter.includes('Subdivision I')) category = "Information Assurance";

    if (!acc[category]) {
      acc[category] = { total: 0, passed: 0 };
    }
    acc[category].total += 1;
    if (!failedScenarios.has(scenario.id)) {
      acc[category].passed += 1;
    }
    return acc;
  }, {} as Record<string, { total: number, passed: number }>);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#1a1a1a]/90 backdrop-blur-sm overflow-y-auto"
    >
      <motion.div 
        initial={{ y: 50, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 50, scale: 0.95 }}
        className="w-full max-w-4xl bg-white border-[8px] border-[#1a1a1a] p-6 md:p-10 shadow-[16px_16px_0px_#1a1a1a] relative my-auto mt-8 mb-8"
      >
        <button 
          onClick={onClose}
          className="absolute -top-6 -right-6 md:-right-6 md:-top-6 bg-[#ff4757] text-white p-3 border-4 border-[#1a1a1a] hover:bg-[#ff4757]/80 transition-colors shadow-[6px_6px_0px_#1a1a1a] z-50 cursor-pointer"
        >
          <X className="w-8 h-8" strokeWidth={3} />
        </button>

        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#ffde03] border-[6px] border-[#1a1a1a] px-8 py-3 z-20 shadow-[8px_8px_0px_#1a1a1a] flex items-center gap-3">
          <ClipboardCheck className="w-8 h-8 text-[#1a1a1a]" strokeWidth={3} />
          <span className="font-black uppercase text-3xl tracking-tight text-[#1a1a1a]">Official Debriefing</span>
        </div>

        <div className="mt-8 space-y-8">
          <p className="text-xl font-bold text-gray-700 text-center leading-relaxed max-w-2xl mx-auto">
            This dossier contains the final analytical breakdown of your performance during the Katakri 2020 simulation.
          </p>

          
          <div className="bg-white border-4 border-[#1a1a1a] p-6 shadow-[4px_4px_0px_#1a1a1a] flex flex-col md:flex-row items-center gap-6">
            <div className={clsx("w-24 h-24 border-4 border-[#1a1a1a] shrink-0 rotate-3 shadow-[4px_4px_0px_#1a1a1a] flex items-center justify-center text-white", badgeColor)}>
              <ClipboardCheck className="w-12 h-12" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-sm font-black uppercase text-gray-500 mb-1">Assessed Auditor Profile</h3>
              <div className="text-3xl font-black text-[#1a1a1a] uppercase leading-tight mb-2">{profile}</div>
              <p className="text-lg font-bold text-gray-700">{profileDesc}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#fdf6e3] border-4 border-[#1a1a1a] p-6 shadow-[4px_4px_0px_#1a1a1a] flex flex-col items-center justify-center text-center">
              <Clock className="w-12 h-12 mb-2 text-[#00a8ff]" strokeWidth={2.5} />
              <h3 className="text-sm font-black uppercase text-gray-500 mb-1">Total Operation Time</h3>
              <div className="text-4xl font-black text-[#1a1a1a]">{formatTime(totalTimeSpent)}</div>
            </div>
            
            <div className="bg-[#fdf6e3] border-4 border-[#1a1a1a] p-6 shadow-[4px_4px_0px_#1a1a1a] flex flex-col items-center justify-center text-center">
              <Target className="w-12 h-12 mb-2 text-[#ff4757]" strokeWidth={2.5} />
              <h3 className="text-sm font-black uppercase text-gray-500 mb-1">Avg. Response Time</h3>
              <div className="text-4xl font-black text-[#1a1a1a]">{formatTime(avgTime)} / scenario</div>
            </div>
          </div>

          <div className="bg-white border-4 border-[#1a1a1a] p-6 shadow-[4px_4px_0px_#1a1a1a]">
            <h3 className="text-2xl font-black uppercase text-[#1a1a1a] mb-6 flex items-center gap-2 border-b-4 border-[#1a1a1a] pb-4">
              <BarChart2 className="w-8 h-8" strokeWidth={3} /> Principles Mastery
            </h3>
            
            <div className="space-y-6">
              {Object.entries(breakdown).map(([category, stats]) => {
                const percentage = Math.round((stats.passed / stats.total) * 100);
                return (
                  <div key={category} className="flex flex-col gap-2">
                    <div className="flex justify-between items-end">
                      <span className="font-black uppercase text-lg text-[#1a1a1a]">{category}</span>
                      <span className="font-bold text-gray-600">{stats.passed} / {stats.total} Caught Instantly</span>
                    </div>
                    <div className="w-full h-6 border-2 border-[#1a1a1a] bg-gray-200 relative overflow-hidden">
                      <div 
                        className={clsx(
                          "absolute top-0 left-0 h-full border-r-2 border-[#1a1a1a]",
                          percentage >= 80 ? "bg-[#7bed9f]" : percentage >= 50 ? "bg-[#ffde03]" : "bg-[#ff4757]"
                        )}
                        style={{ width: `${percentage}%` }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center mix-blend-difference text-white font-black text-sm">
                        {percentage}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
</div>
<div className="flex justify-center mt-8">
            <button
              onClick={() => window.print()}
              className="bg-[#1a1a1a] text-white px-8 py-4 uppercase font-black text-xl flex items-center gap-3 hover:bg-[#ffde03] hover:text-[#1a1a1a] transition-colors shadow-[6px_6px_0px_#1a1a1a] active:translate-y-2 active:shadow-[0px_0px_0px_#1a1a1a] cursor-pointer"
            >
              <Printer className="w-6 h-6" strokeWidth={3} />
              Print Official Report
            </button>
          </div>

          </div>
      </motion.div>
    </motion.div>
  );
}
