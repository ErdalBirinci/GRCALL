import { X, BookOpen, Map, Target, TrendingUp, ShieldAlert, Zap } from 'lucide-react';
import * as motion from 'motion/react-client';

interface Props {
  onClose: () => void;
}

export default function HowToPlayModal({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-comic">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-xs"
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-4xl bg-yellow-100 border-4 border-black rounded-3xl shadow-[10px_10px_0px_0px_#000] overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-4 border-black bg-yellow-400">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-300 border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_#000]">
              <BookOpen className="w-7 h-7 text-black" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-widest text-black font-bangers bg-white px-2 py-0.5 rounded border border-black inline-block shadow-[2px_2px_0_0_#000]">
                HERO FIELD MANUAL
              </div>
              <h2 className="text-3xl font-black text-black tracking-tight font-bangers uppercase">HOW TO PLAY</h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-500 border-3 border-black text-white hover:bg-red-600 transition-colors shadow-[3px_3px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-yellow-50 custom-scrollbar">
          <div className="max-w-3xl mx-auto space-y-6">
            
            <section className="bg-white p-6 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-purple-300 border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_0px_#000]">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-black font-bangers uppercase">1. MISSION OBJECTIVE</h3>
              </div>
              <p className="text-slate-900 font-bold leading-relaxed ml-1">
                Step into the boots of a Global Chief Information Security Officer (CISO)! Defend your organization against cyber threats by applying <strong>Zero Trust</strong> principles. Keep risk minimal and neutralize incident strikes!
              </p>
            </section>

            <section className="bg-white p-6 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-300 border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_0px_#000]">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-black font-bangers uppercase">2. PLAYING A SCENARIO</h3>
              </div>
              <div className="space-y-3">
                <p className="text-slate-900 font-bold leading-relaxed">
                  Select an active module to trigger a comic scenario battle:
                </p>
                <ul className="list-disc pl-5 text-slate-900 font-bold space-y-1.5">
                  <li><strong>Incident Briefing:</strong> Read incoming threat intelligence to spot attack vectors.</li>
                  <li><strong>Strategic Choices:</strong> Choose actions aligning with Zero Trust (MFA, least privilege, micro-segmentation).</li>
                  <li><strong>Risk Score:</strong> Bad choices raise risk score! Hitting 100% means mission failed!</li>
                  <li><strong>Difficulty:</strong> Higher difficulty offers bigger XP rewards for master heroes!</li>
                </ul>
              </div>
            </section>

            <section className="bg-white p-6 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-orange-300 border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_0px_#000]">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-black font-bangers uppercase">3. PROGRESSION & REWARDS</h3>
              </div>
              <div className="space-y-3">
                <ul className="list-disc pl-5 text-slate-900 font-bold space-y-1.5">
                  <li><strong>Earn XP:</strong> Victory grants Experience Points (XP) based on efficiency and risk level.</li>
                  <li><strong>Ranks:</strong> Climb from <em>Intern</em> to <em>Cyber God</em>!</li>
                  <li><strong>Daily Streaks:</strong> Complete daily challenges to gain bonus XP multipliers.</li>
                  <li><strong>Unlock Quests:</strong> Clearing initial missions unlocks ISO 27001 and NIS2 gap analysis battles.</li>
                </ul>
              </div>
            </section>

            <section className="bg-white p-6 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-300 border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_0px_#000]">
                  <Map className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-black font-bangers uppercase">4. COMMAND CENTER TOOLS</h3>
              </div>
              <div className="space-y-3">
                <ul className="list-disc pl-5 text-slate-900 font-bold space-y-1.5">
                  <li><strong>Career Path & Skill Tree:</strong> Track mastered cybersecurity skills and career progression.</li>
                  <li><strong>Threat Map:</strong> Monitor active global cyber attacks in real time.</li>
                  <li><strong>Knowledge Archive:</strong> Search Zero Trust definitions and frameworks anytime from the header menu!</li>
                </ul>
              </div>
            </section>
            
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-5 border-t-4 border-black bg-yellow-400 flex justify-end">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-emerald-400 text-black font-black font-bangers text-lg uppercase rounded-2xl border-3 border-black hover:bg-emerald-300 transition-colors shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
          >
            GOT IT, LET'S PLAY!
          </button>
        </div>
      </motion.div>
    </div>
  );
}
