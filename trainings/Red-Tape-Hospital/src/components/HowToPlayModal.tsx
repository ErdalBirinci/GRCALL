import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, Shield, Activity, Banknote, Zap } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HowToPlayModal({ isOpen, onClose }: HowToPlayModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-comic">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-2xl border-4 border-black comic-shadow-lg overflow-hidden flex flex-col max-h-[85vh] z-10"
        >
          {/* Modal Comic Header */}
          <div className="p-5 border-b-4 border-black bg-[#FFDE59] flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FF007A] border-2 border-black flex items-center justify-center text-white comic-shadow-sm -rotate-3">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading text-black uppercase leading-none drop-shadow-[1px_1px_0px_#FFF]">
                  HOW TO SURVIVE
                </h2>
                <div className="text-xs font-bold font-marker text-slate-800 tracking-wider uppercase mt-1">
                  Red Tape Hospital Field Manual
                </div>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 bg-white text-black hover:bg-[#FF007A] hover:text-white border-2 border-black rounded-lg transition-all comic-shadow-sm"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="p-6 overflow-y-auto flex-1 bg-white space-y-6">
            <section className="bg-[#FFF9E6] border-3 border-black p-4 rounded-xl comic-shadow-sm">
              <h3 className="text-lg font-heading text-black flex items-center gap-2 mb-2 uppercase">
                <Zap className="w-5 h-5 text-[#FF007A] fill-[#FF007A]" />
                THE MISSION OBJECTIVE
              </h3>
              <p className="text-slate-800 text-sm font-bold leading-relaxed">
                Welcome to St. Jude Memorial Hospital! As the newly appointed HIPAA Auditor, your job is to review daily incidents, examine evidence logs, and make tough calls to keep the hospital compliant. 
                Strict compliance costs money and pisses off the medical staff. Balance all three metrics to survive!
              </p>
            </section>

            <section className="grid sm:grid-cols-3 gap-3">
              <div className="bg-[#E6FFFA] p-3.5 rounded-xl border-3 border-black comic-shadow-sm">
                <div className="flex items-center gap-2 mb-1.5">
                  <Shield className="w-4 h-4 text-emerald-600 fill-emerald-600/30" />
                  <span className="font-heading text-base text-black uppercase">COMPLIANCE</span>
                </div>
                <p className="text-xs text-slate-800 font-bold leading-relaxed">
                  If this hits 0%, you are fired for gross negligence and federal auditors seize the hospital!
                </p>
              </div>

              <div className="bg-[#FFF2C2] p-3.5 rounded-xl border-3 border-black comic-shadow-sm">
                <div className="flex items-center gap-2 mb-1.5">
                  <Banknote className="w-4 h-4 text-amber-600" />
                  <span className="font-heading text-base text-black uppercase">BUDGET</span>
                </div>
                <p className="text-xs text-slate-800 font-bold leading-relaxed">
                  Security software and legal actions cost big bucks. Don't bankrupt the facility!
                </p>
              </div>

              <div className="bg-[#E0F2FE] p-3.5 rounded-xl border-3 border-black comic-shadow-sm">
                <div className="flex items-center gap-2 mb-1.5">
                  <Activity className="w-4 h-4 text-sky-600" />
                  <span className="font-heading text-base text-black uppercase">MORALE</span>
                </div>
                <p className="text-xs text-slate-800 font-bold leading-relaxed">
                  Overly draconian rules infuriate doctors and nurses. Zero morale causes a staff walkout!
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-heading text-black uppercase border-b-2 border-black pb-1">STEP-BY-STEP PLAYBOOK</h3>
              <ol className="space-y-3">
                <li className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border-2 border-black">
                  <div className="w-7 h-7 rounded-lg bg-[#FFDE59] border-2 border-black font-heading text-black text-base flex items-center justify-center shrink-0">1</div>
                  <div>
                    <h4 className="font-heading text-base text-black uppercase">Read the Incident Panel</h4>
                    <p className="text-xs font-bold text-slate-700 mt-0.5">Every day brings a new scenario node on the left panel. Read the context carefully.</p>
                  </div>
                </li>

                <li className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border-2 border-black">
                  <div className="w-7 h-7 rounded-lg bg-[#00F0FF] border-2 border-black font-heading text-black text-base flex items-center justify-center shrink-0">2</div>
                  <div>
                    <h4 className="font-heading text-base text-black uppercase">Inspect the Evidence File</h4>
                    <p className="text-xs font-bold text-slate-700 mt-0.5">Examine the exhibit on the right panel. Emails, server logs, and policy memos contain crucial hints!</p>
                  </div>
                </li>

                <li className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border-2 border-black">
                  <div className="w-7 h-7 rounded-lg bg-[#FF007A] text-white border-2 border-black font-heading text-base flex items-center justify-center shrink-0">3</div>
                  <div>
                    <h4 className="font-heading text-base text-black uppercase">Choose Your Action</h4>
                    <p className="text-xs font-bold text-slate-700 mt-0.5">Select a course of action. Use "Consult Legal" if you need to preview metric impacts!</p>
                  </div>
                </li>

                <li className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border-2 border-black">
                  <div className="w-7 h-7 rounded-lg bg-[#00FF66] border-2 border-black font-heading text-black text-base flex items-center justify-center shrink-0">4</div>
                  <div>
                    <h4 className="font-heading text-base text-black uppercase">Unlock All Trophies</h4>
                    <p className="text-xs font-bold text-slate-700 mt-0.5">Explore branching story choices to unlock all 8 unique story endings and achievements!</p>
                  </div>
                </li>
              </ol>
            </section>
            
            <div className="bg-[#FFDE59] border-3 border-black rounded-xl p-3.5 flex items-start gap-3 comic-shadow-sm">
               <div className="text-2xl shrink-0">💡</div>
               <div>
                  <h4 className="font-heading text-base text-black uppercase">PRO AUDITOR TIP</h4>
                  <p className="text-xs font-bold text-black leading-relaxed">Sometimes the "strictest" option is far too expensive or will provoke a staff riot. Survival means making pragmatic compromises!</p>
               </div>
            </div>
          </div>
          
          <div className="p-4 border-t-4 border-black bg-[#FFF9E6]">
             <button 
                onClick={onClose}
                className="w-full bg-[#00FF66] hover:bg-[#00E65C] text-black font-heading text-xl uppercase tracking-wider py-3 px-4 rounded-xl border-3 border-black comic-shadow transition-all active:translate-x-0.5 active:translate-y-0.5"
             >
                START AUDITING NOW!
             </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
