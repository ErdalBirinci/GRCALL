import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, X, ShieldAlert, Clock, Activity, DollarSign, Database, Zap } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HowToPlayModal({ isOpen, onClose }: HowToPlayModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-sans">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotate: 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="bg-yellow-300 border-4 border-black shadow-[10px_10px_0px_#000] max-w-2xl w-full flex flex-col max-h-[90vh] text-black"
          >
            {/* Modal Header Bar */}
            <div className="bg-yellow-400 border-b-4 border-black p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black text-yellow-300 border-2 border-black flex items-center justify-center shrink-0">
                  <Info className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-comic text-3xl font-black uppercase tracking-tight text-black leading-none">COMMAND MANUAL</h2>
                  <span className="font-comic text-xs font-bold text-red-600 bg-white px-2 py-0.5 border border-black uppercase tracking-widest inline-block mt-0.5">
                    CRISIS PROTOCOL FIELD GUIDE
                  </span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white border-2 border-black shadow-[3px_3px_0px_#000] font-bold text-xl transition-transform active:translate-x-0.5 active:translate-y-0.5"
              >
                <X className="w-6 h-6 stroke-[3]" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6 text-black bg-white">
              
              <section className="bg-cyan-100 border-3 border-black p-4 shadow-[4px_4px_0px_#000]">
                <h3 className="font-comic text-2xl font-bold uppercase text-black mb-1 border-b-2 border-black pb-1">
                  🎯 MISSION OBJECTIVE
                </h3>
                <p className="font-sans font-bold text-slate-900 text-sm md:text-base leading-relaxed">
                  You are the Incident Commander responding to a severe cybersecurity breach! Your goal is to guide your organization through the crisis, making critical choices to restore systems, manage public trust, and minimize overall damage before time runs out.
                </p>
              </section>

              <section className="bg-yellow-100 border-3 border-black p-4 shadow-[4px_4px_0px_#000]">
                <h3 className="font-comic text-2xl font-bold uppercase text-black mb-3 border-b-2 border-black pb-1">
                  ⚡ KEY METRICS
                </h3>
                <div className="space-y-3 font-sans text-sm">
                  <div className="flex gap-3 bg-white border-2 border-black p-2.5 shadow-[2px_2px_0px_#000]">
                    <div className="mt-0.5 bg-black text-yellow-300 p-1 border border-black"><Clock className="w-5 h-5" /></div>
                    <div>
                      <strong className="font-comic text-lg text-black block leading-none">RTO COUNTDOWN (RECOVERY TIME OBJECTIVE)</strong>
                      <p className="font-bold text-slate-800 text-xs">Hours remaining before business extinction. Reaching 0 hours causes catastrophic failure!</p>
                    </div>
                  </div>
                  <div className="flex gap-3 bg-white border-2 border-black p-2.5 shadow-[2px_2px_0px_#000]">
                    <div className="mt-0.5 bg-black text-cyan-300 p-1 border border-black"><Activity className="w-5 h-5" /></div>
                    <div>
                      <strong className="font-comic text-lg text-black block leading-none">REPUTATION SCORE</strong>
                      <p className="font-bold text-slate-800 text-xs">Public & stakeholder trust (starts at 100%). Low trust leads to SEC audits & shareholder revolts.</p>
                    </div>
                  </div>
                  <div className="flex gap-3 bg-white border-2 border-black p-2.5 shadow-[2px_2px_0px_#000]">
                    <div className="mt-0.5 bg-black text-orange-400 p-1 border border-black"><DollarSign className="w-5 h-5" /></div>
                    <div>
                      <strong className="font-comic text-lg text-black block leading-none">FINANCIAL LOSS</strong>
                      <p className="font-bold text-slate-800 text-xs">Total monetary cost from ransom demands, downtime, and forensic recovery services.</p>
                    </div>
                  </div>
                  <div className="flex gap-3 bg-white border-2 border-black p-2.5 shadow-[2px_2px_0px_#000]">
                    <div className="mt-0.5 bg-black text-purple-400 p-1 border border-black"><Database className="w-5 h-5" /></div>
                    <div>
                      <strong className="font-comic text-lg text-black block leading-none">RPO DRIFT (DATA LOSS)</strong>
                      <p className="font-bold text-slate-800 text-xs">Hours of lost customer data. Older backup restorations increase this value!</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-emerald-100 border-3 border-black p-4 shadow-[4px_4px_0px_#000]">
                <h3 className="font-comic text-2xl font-bold uppercase text-black mb-2 border-b-2 border-black pb-1">
                  🕹️ COMMAND PROTOCOL
                </h3>
                <ol className="list-decimal list-inside space-y-1.5 font-sans font-bold text-sm text-slate-900">
                  <li><strong>Read Situation Logs:</strong> Inspect incoming telemetry reports in the comic terminal.</li>
                  <li><strong>Execute Countermeasures:</strong> Choose between tactical decisions with strategic trade-offs.</li>
                  <li><strong>Survive Crisis Injections:</strong> Sudden random emergencies require instant commander intervention!</li>
                  <li><strong>Post-Incident Audit:</strong> Review your final executive evaluation report at the conclusion.</li>
                </ol>
              </section>

              <div className="bg-red-400 border-3 border-black p-4 flex gap-3 text-black shadow-[4px_4px_0px_#000] transform -rotate-1">
                <ShieldAlert className="w-8 h-8 text-black shrink-0" />
                <p className="font-sans font-bold text-xs md:text-sm">
                  <strong>COMMANDER WARNING:</strong> Higher difficulty levels start with tighter RTO clocks, damaged reputation buffers, and amplified financial consequences!
                </p>
              </div>

            </div>

            <div className="p-4 border-t-4 border-black bg-yellow-300">
              <button 
                onClick={onClose}
                className="comic-button w-full bg-black hover:bg-slate-900 text-yellow-300 font-comic text-2xl uppercase tracking-wider py-3 px-4 border-3 border-black shadow-[4px_4px_0px_#000]"
              >
                ACKNOWLEDGE & RETURN!
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

