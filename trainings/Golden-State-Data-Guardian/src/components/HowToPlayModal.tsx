import React from 'react';
import { X, HelpCircle, Shield, Users, DollarSign, Calendar } from 'lucide-react';

interface HowToPlayModalProps {
  onClose: () => void;
}

export function HowToPlayModal({ onClose }: HowToPlayModalProps) {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white border-4 border-black shadow-[12px_12px_0_0_#000] max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden relative">
        <div className="p-5 border-b-3 border-black flex justify-between items-center bg-[#FFDE59]">
          <h2 className="text-3xl font-comic text-black flex items-center gap-2 uppercase tracking-wide drop-shadow-[1.5px_1.5px_0_#FFF]">
            <HelpCircle className="w-8 h-8 text-black stroke-[2.5]" />
            HOW TO PLAY!
          </h2>
          <button 
            onClick={onClose} 
            className="bg-[#FF5757] hover:bg-[#ff4242] text-white border-2 border-black p-1.5 shadow-[2px_2px_0_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 cursor-pointer transition-all"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto font-sans font-bold text-black space-y-6 bg-comic-dots">
          <section className="bg-white border-3 border-black p-4 shadow-[4px_4px_0_0_#000] -rotate-1">
            <h3 className="text-2xl font-comic text-black mb-2 uppercase tracking-wide border-b-2 border-black pb-1">
              WELCOME, DATA PROTECTION HERO! 🦸‍♂️
            </h3>
            <p className="leading-relaxed text-sm">
              In <strong>Golden State Data Guardian</strong>, you play as the Data Protection Officer (DPO) of a growing tech company based in California. Your goal is to navigate the complex waters of the California Consumer Privacy Act (CCPA) for 30 in-game days without bankrupting the company, losing consumer trust, or being shut down by the Attorney General for non-compliance.
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-comic text-black mb-3 uppercase tracking-wide bg-[#FFDE59] inline-block px-3 py-1 border-2 border-black shadow-[2px_2px_0_0_#000]">
              GAME MECHANICS
            </h3>
            <p className="mb-4 text-sm leading-relaxed">
              Every day, you will receive emails in your <strong>Inbox</strong> from consumers, employees, or third parties regarding data privacy. 
              You must select a response to each event. Every decision you make will impact four key metrics:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#FFF9E6] p-4 border-2 border-black shadow-[3px_3px_0_0_#000]">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-6 h-6 text-black stroke-[2.5]" />
                  <span className="font-comic text-xl text-black uppercase">COMPLIANCE SCORE</span>
                </div>
                <p className="text-xs">Reflects how well you follow CCPA laws. If it hits 0%, the Attorney General shuts you down. Game Over!</p>
              </div>
              <div className="bg-[#FFF9E6] p-4 border-2 border-black shadow-[3px_3px_0_0_#000]">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-6 h-6 text-black stroke-[2.5]" />
                  <span className="font-comic text-xl text-black uppercase">CONSUMER TRUST</span>
                </div>
                <p className="text-xs">Represents public perception. Selling data indiscriminately hurts trust. If it hits 0%, a boycott destroys the company!</p>
              </div>
              <div className="bg-[#FFF9E6] p-4 border-2 border-black shadow-[3px_3px_0_0_#000]">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-6 h-6 text-black stroke-[2.5]" />
                  <span className="font-comic text-xl text-black uppercase">BUDGET</span>
                </div>
                <p className="text-xs">Implementing strict compliance measures or paying fines costs money. If it reaches $0, the company goes bankrupt!</p>
              </div>
              <div className="bg-[#FFF9E6] p-4 border-2 border-black shadow-[3px_3px_0_0_#000]">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-6 h-6 text-black stroke-[2.5]" />
                  <span className="font-comic text-xl text-black uppercase">IN-GAME DAYS</span>
                </div>
                <p className="text-xs">Survive for 30 days to win! Different choices take different amounts of time to implement.</p>
              </div>
            </div>
          </section>

          <section className="bg-[#38BDF8] border-3 border-black p-4 shadow-[4px_4px_0_0_#000] rotate-1">
            <h3 className="text-2xl font-comic text-black mb-2 uppercase tracking-wide border-b-2 border-black pb-1">
              TIPS FOR SUCCESS 💡
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs leading-relaxed">
              <li>Use the <strong>CCPA Cheat Sheet</strong> on the right side of the screen to reference real legal guidelines.</li>
              <li>Sometimes the most legally compliant choice is very expensive. Balance budget against compliance and trust!</li>
              <li>Ignoring requests or choosing non-compliant shortcuts will result in massive fines and loss of trust.</li>
              <li>Not every scenario requires a strict "delete everything" approach; some requests have legal exemptions under CCPA.</li>
            </ul>
          </section>
        </div>
        <div className="p-4 border-t-3 border-black bg-[#FFDE59] flex justify-end">
          <button 
            onClick={onClose}
            className="bg-[#00E676] hover:bg-[#00c868] text-black border-3 border-black px-8 py-2.5 font-comic text-xl shadow-[4px_4px_0_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_0_#000] transition-all cursor-pointer uppercase"
          >
            UNDERSTOOD, LET'S PLAY! ⚡
          </button>
        </div>
      </div>
    </div>
  );
}
