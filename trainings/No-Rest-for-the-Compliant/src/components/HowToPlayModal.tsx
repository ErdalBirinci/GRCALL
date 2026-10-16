import React from 'react';
import { X, Shield, Activity, DollarSign, Clock, BookOpen, AlertTriangle, Zap, CheckCircle2 } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4 font-comic">
      <div className="bg-[#FFFDF6] border-4 border-black rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-[10px_10px_0px_0px_#000] relative">
        
        {/* Comic Header Bar */}
        <div className="flex items-center justify-between p-5 border-b-4 border-black bg-yellow-400 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-black text-yellow-400 border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0px_0px_#fff]">
              <BookOpen className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-xs font-bangers tracking-widest text-black bg-white px-2 py-0.5 border-2 border-black rounded uppercase">SPECIAL ISSUE #0</span>
              <h2 className="text-2xl font-bangers tracking-wider text-black leading-none mt-1">HOW TO PLAY: NO REST FOR THE COMPLIANT</h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-red-500 hover:bg-red-600 text-white font-bold border-3 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        {/* Comic Content */}
        <div className="p-6 overflow-y-auto flex-1 text-black space-y-6 bg-halftone-dots">
          
          {/* Mission Panel */}
          <div className="bg-white border-3 border-black p-5 rounded-xl shadow-[5px_5px_0px_0px_#000] relative">
            <div className="absolute -top-3 left-4 bg-black text-white font-bangers text-sm px-3 py-0.5 border border-black rounded transform -rotate-1">
              CHAPTER I: THE MISSION
            </div>
            <div className="mt-2 flex items-start gap-3">
              <Shield className="w-8 h-8 text-cyan-600 shrink-0 mt-1 stroke-[2.5]" />
              <p className="leading-relaxed font-bold text-base text-stone-800">
                You are the Lead IT Auditor. Your objective is to navigate through critical audit phases, balance risk, maintain strict regulatory compliance, and deliver the final report before time runs out!
              </p>
            </div>
          </div>

          {/* Metrics Panels Grid */}
          <div>
            <div className="font-bangers text-xl text-black uppercase tracking-wide mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500 fill-yellow-400 stroke-[2.5]" /> 
              VITAL METERS & DANGER ZONES
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-red-100 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000] relative">
                <div className="flex items-center gap-2 font-bangers text-lg text-red-700 mb-1">
                  <Shield className="w-5 h-5 text-red-600 stroke-[2.5]" /> RISK LEVEL
                </div>
                <p className="text-sm font-bold text-stone-800">Keep this LOW! If Risk hits 100%, a catastrophic security breach occurs. GAME OVER!</p>
              </div>

              <div className="bg-teal-100 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000]">
                <div className="flex items-center gap-2 font-bangers text-lg text-teal-800 mb-1">
                  <Activity className="w-5 h-5 text-teal-700 stroke-[2.5]" /> COMPLIANCE
                </div>
                <p className="text-sm font-bold text-stone-800">Keep this HIGH! If Compliance hits 0%, regulatory sanctions close down the firm. GAME OVER!</p>
              </div>

              <div className="bg-yellow-100 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000]">
                <div className="flex items-center gap-2 font-bangers text-lg text-yellow-800 mb-1">
                  <DollarSign className="w-5 h-5 text-yellow-700 stroke-[2.5]" /> AUDIT BUDGET
                </div>
                <p className="text-sm font-bold text-stone-800">Auditing costs real money. Every action drains funds. If Budget reaches $0, funding is cut. GAME OVER!</p>
              </div>

              <div className="bg-blue-100 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000]">
                <div className="flex items-center gap-2 font-bangers text-lg text-blue-800 mb-1">
                  <Clock className="w-5 h-5 text-blue-700 stroke-[2.5]" /> TIME DEADLINE
                </div>
                <p className="text-sm font-bold text-stone-800">You have a strict calendar limit. Decisions cost time. Reaching 0 days before the report means failure!</p>
              </div>
            </div>
          </div>

          {/* Gameplay Rules */}
          <div className="bg-white border-3 border-black p-5 rounded-xl shadow-[5px_5px_0px_0px_#000]">
            <div className="font-bangers text-xl text-black uppercase tracking-wide mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 stroke-[2.5]" /> AUDIT RULES OF ENGAGEMENT
            </div>
            <ul className="space-y-3 font-bold text-sm text-stone-800">
              <li className="flex items-start gap-2">
                <span className="bg-yellow-400 text-black border-2 border-black font-bangers px-2 rounded shrink-0">1</span>
                <span><strong>Tactical Decisions:</strong> Every audit node presents multiple choices. Each option shows its impact on Time, Risk, Budget, and Compliance.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-purple-300 text-black border-2 border-black font-bangers px-2 rounded shrink-0">2</span>
                <span><strong>Evidence Gathering:</strong> Certain choices reward you with verified Evidence (e.g., "Network Logs", "BCP Plan"). Later options stay LOCKED without required evidence!</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-red-400 text-black border-2 border-black font-bangers px-2 rounded shrink-0">3</span>
                <span><strong>Unforeseen Incidents:</strong> Security breaches and emergency audits trigger random pop-up alerts requiring immediate response!</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-cyan-300 text-black border-2 border-black font-bangers px-2 rounded shrink-0">4</span>
                <span><strong>CISA Glossary:</strong> Click the Glossary button anytime to look up official CISA terms & acronyms (BCP, RPO, IAM, etc.).</span>
              </li>
            </ul>
          </div>

          {/* Pro Tip Box */}
          <div className="bg-yellow-300 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000] relative transform rotate-0.5">
            <div className="font-bangers text-lg text-black uppercase flex items-center gap-2 mb-1">
              <AlertTriangle className="w-5 h-5 text-black stroke-[2.5]" /> CHIEF AUDITOR'S PRO TIP!
            </div>
            <p className="text-sm font-bold text-black leading-snug">
              Don't just pick the cheapest or fastest option! Skipping evidence gathering early on will leave you vulnerable during high-stakes disaster recovery audits later!
            </p>
          </div>

        </div>
        
        {/* Footer */}
        <div className="p-4 border-t-4 border-black bg-white shrink-0 flex justify-end">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-yellow-400 hover:bg-yellow-300 text-black font-bangers text-xl tracking-wider uppercase border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
          >
            I'm Ready to Audit! →
          </button>
        </div>
      </div>
    </div>
  );
};

