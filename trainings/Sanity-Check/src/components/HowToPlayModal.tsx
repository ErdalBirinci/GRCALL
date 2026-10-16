import React from "react";
import { X, Shield, Users, Server, Briefcase, FileText } from "lucide-react";

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HowToPlayModal({ isOpen, onClose }: HowToPlayModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#f8fafc] border-[6px] border-[#000] rounded-none w-full max-w-3xl shadow-[12px_12px_0_0_#000] my-8 relative flex flex-col">
        <div className="sticky top-0 bg-[#fde047] border-b-[6px] border-[#000] p-6 flex justify-between items-center z-10">
          <h2 className="text-4xl font-[Bangers] text-black flex items-center gap-2 uppercase tracking-wide text-shadow-[2px_2px_0_#fff]">
            <Shield className="w-8 h-8 text-blue-600 drop-shadow-[2px_2px_0_#fff]" />
            How to Play: Sanity Check
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-black bg-white border-[3px] border-black shadow-[2px_2px_0_0_#000] active:translate-y-1 active:shadow-none hover:bg-slate-200 transition-all"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        <div className="p-6 space-y-8 text-black font-sans font-bold text-lg">
          <section className="bg-white p-6 border-[4px] border-black shadow-[6px_6px_0_0_#000]">
            <h3 className="text-2xl font-[Bangers] text-black mb-3 uppercase tracking-wide">Objective</h3>
            <p className="leading-relaxed">
              You are the Chief Information Security Officer (CISO) of Atlas, a global tech company.
              Your goal is to maintain compliance, manage risk, and keep your reputation high across three main regions (US, EU, APAC), while dealing with employee burnout, budget constraints, and random cyber events.
              Survive 12 quarters (3 years) to win the game!
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-6">
            <section className="bg-emerald-50 p-6 border-[4px] border-black shadow-[6px_6px_0_0_#000]">
              <h3 className="font-[Bangers] text-2xl text-black mb-4 flex items-center gap-2 uppercase tracking-wide">
                <Briefcase className="w-6 h-6 text-emerald-600" />
                Resources
              </h3>
              <ul className="space-y-4 text-sm font-sans font-bold">
                <li><strong className="text-emerald-700 bg-white px-1 border-2 border-emerald-700">Budget:</strong> Used to purchase upgrades, tech stack items, and special projects. Earned each turn based on performance.</li>
                <li><strong className="text-blue-700 bg-white px-1 border-2 border-blue-700">Manpower:</strong> Used to deploy controls and manage projects. Regenerates each turn.</li>
                <li><strong className="text-purple-700 bg-white px-1 border-2 border-purple-700">Reputation:</strong> Your standing with the board and public. If it drops too low, it's game over!</li>
              </ul>
            </section>

            <section className="bg-rose-50 p-6 border-[4px] border-black shadow-[6px_6px_0_0_#000]">
              <h3 className="font-[Bangers] text-2xl text-black mb-4 flex items-center gap-2 uppercase tracking-wide">
                <Users className="w-6 h-6 text-rose-600" />
                Sanity & Burnout
              </h3>
              <ul className="space-y-4 text-sm font-sans font-bold">
                <li><strong className="text-rose-700 bg-white px-1 border-2 border-rose-700">Sanity:</strong> Represents your mental health. Making stressful decisions or overworking lowers sanity.</li>
                <li><strong className="text-amber-700 bg-white px-1 border-2 border-amber-700">Medical Leave:</strong> If sanity drops to 0, you'll be forced on medical leave, suffering massive compliance penalties while you recover.</li>
                <li><strong className="text-blue-700 bg-white px-1 border-2 border-blue-700">PTO:</strong> Take Paid Time Off to recover sanity, but beware of missing important events while away.</li>
              </ul>
            </section>
          </div>

          <section className="bg-blue-50 p-6 border-[4px] border-black shadow-[6px_6px_0_0_#000]">
            <h3 className="text-2xl font-[Bangers] text-black mb-6 uppercase tracking-wide">Core Mechanics</h3>
            <div className="space-y-6 text-sm">
              <div className="flex gap-4">
                <div className="bg-blue-500 p-2 border-2 border-black shrink-0 h-fit text-white shadow-[2px_2px_0_0_#000]">
                  <Shield className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="font-[Bangers] text-xl text-black mb-1 uppercase tracking-wide">Upgrades & Compliance</h4>
                  <p className="font-sans font-bold text-black/80">Invest in policies, training, and audits for each region (US, EU, APAC). Each region has a Compliance Score. Keeping these scores high mitigates risks and pleases the board.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-indigo-500 p-2 border-2 border-black shrink-0 h-fit text-white shadow-[2px_2px_0_0_#000]">
                  <Server className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="font-[Bangers] text-xl text-black mb-1 uppercase tracking-wide">Tech Stack</h4>
                  <p className="font-sans font-bold text-black/80">Deploy security solutions (like EDR, IAM, SIEM). These give passive bonuses and unlock special options when dealing with security events.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-amber-400 p-2 border-2 border-black shrink-0 h-fit text-black shadow-[2px_2px_0_0_#000]">
                  <FileText className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="font-[Bangers] text-xl text-black mb-1 uppercase tracking-wide">Events & Decisions</h4>
                  <p className="font-sans font-bold text-black/80">Every turn, you may face random events, audits, or crises. Choose your response carefully. Some options cost resources, some hurt your sanity, and others require specific Tech Stack items to unlock.</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="p-6 border-t-[6px] border-[#000] bg-[#f1f5f9] flex justify-end">
          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-500 text-white font-[Bangers] text-2xl uppercase tracking-wide py-2 px-8 border-[3px] border-black shadow-[4px_4px_0_0_#000] active:translate-y-1 active:shadow-none transition-all"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
}
