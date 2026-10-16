import React from 'react';
import { CourseData } from '../types';
import { ShieldCheck, Target, Lock, FileKey, CheckCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface QuickRecapProps {
  data: CourseData;
  progress: Record<string, boolean>;
  score: number;
  maxScore: number;
  onBack: () => void;
}

export const QuickRecap: React.FC<QuickRecapProps> = ({ data, progress, score, maxScore, onBack }) => {
  const completedModules = data.modules.filter(m => progress[m.id]);

  const getModuleIcon = (index: number) => {
    switch (index) {
      case 0: return <ShieldCheck size={24} />;
      case 1: return <Target size={24} />;
      case 2: return <Lock size={24} />;
      case 3: return <FileKey size={24} />;
      case 4: return <ShieldCheck size={24} className="text-yellow-500" />;
      default: return <ShieldCheck size={24} />;
    }
  };

  const getModuleConcepts = (moduleId: string) => {
    switch (moduleId) {
      case 'module-1':
        return ['Zero Trust', 'Multi-Factor Authentication (MFA)', 'Conditional Access', 'Credential Stuffing'];
      case 'module-2':
        return ['Phishing', 'Business Email Compromise (BEC)', 'Safe Links & Attachments', 'Attack Simulation'];
      case 'module-3':
        return ['Data Loss Prevention (DLP)', 'Sensitivity Labels', 'Insider Risk Management', 'Ransomware Protection'];
      case 'module-4':
        return ['Role-Based Access Control (RBAC)', 'Privileged Identity Management (PIM)', 'Unified Audit Logs', 'Secure Score'];
      case 'module-5':
        return ['Threat Correlation', 'Incident Response under Pressure', 'Rapid Triage'];
      default:
        return [];
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-5xl mx-auto p-4 md:p-8 flex flex-col gap-6"
    >
      <header className="flex justify-between items-center bg-white border-[4px] border-black p-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="border-[3px] border-black bg-white px-3 py-2 hover:bg-gray-100 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="bg-[#00A4EF] border-[3px] border-black p-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-white font-black italic md:text-xl uppercase">
            Quick Recap & Debrief
          </div>
        </div>
        <div className="flex gap-6 items-center">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold uppercase text-gray-500">Overall Accuracy</span>
            <div className="font-mono font-black text-xl">
              {maxScore > 0 ? Math.round((score / maxScore) * 100) : 0}%
            </div>
          </div>
        </div>
      </header>

      {completedModules.length === 0 ? (
        <div className="bg-white border-[4px] border-black p-8 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-2xl font-black uppercase italic mb-2 text-gray-500">No Intel Available</h2>
          <p className="font-bold">Complete at least one episode to unlock the quick recap.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {completedModules.map((mod, index) => {
            const originalIndex = data.modules.findIndex(m => m.id === mod.id);
            const concepts = getModuleConcepts(mod.id);

            return (
              <div key={mod.id} className="bg-white border-[4px] border-black p-0 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col">
                <div className={`${mod.color} text-white border-b-[4px] border-black p-4 flex items-center gap-3`}>
                  {getModuleIcon(originalIndex)}
                  <h2 className="text-xl font-black uppercase italic leading-tight">{mod.title}</h2>
                </div>
                <div className="p-4 flex flex-col flex-grow bg-[radial-gradient(#ccc_1px,transparent_0)] bg-[length:12px_12px] bg-gray-50">
                  <div className="bg-white border-[3px] border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-grow">
                    <h3 className="font-black uppercase text-sm border-b-2 border-black pb-1 mb-3">Key Concepts Mastered</h3>
                    <ul className="space-y-2">
                      {concepts.map((concept, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm font-bold">
                          <CheckCircle size={16} className="text-[#7FBA00] shrink-0 mt-0.5" />
                          <span>{concept}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
};
