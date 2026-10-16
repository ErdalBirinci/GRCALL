import React from "react";
import { HelpCircle, X, Search, FileText, CheckCircle2 } from "lucide-react";

interface HowToPlayModalProps {
  onClose: () => void;
}

export default function HowToPlayModal({ onClose }: HowToPlayModalProps) {
  return (
    <div className="fixed inset-0 bg-yellow-400/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white comic-border comic-shadow max-w-2xl w-full max-h-[90vh] overflow-y-auto transform -rotate-1 font-comic relative">
        <div className="p-6 border-b-[3px] border-black flex justify-between items-center bg-cyan-400 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white comic-border shadow-[2px_2px_0_0_#000]">
              <HelpCircle className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-black uppercase tracking-widest">How to Play</h2>
              <p className="text-sm font-bold text-black uppercase tracking-widest bg-white inline-block px-2 border-2 border-black">Splendid ISO-lation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-black bg-white comic-border shadow-[2px_2px_0_0_#000] hover:bg-red-400 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 space-y-8 bg-white" style={{ backgroundImage: 'radial-gradient(circle, #e5e7eb 2px, transparent 2px)', backgroundSize: '16px 16px' }}>
          <section className="bg-white p-6 comic-border comic-shadow-sm">
            <h3 className="text-2xl font-bold text-black mb-3 flex items-center gap-2 uppercase tracking-widest">
              <span className="bg-yellow-400 p-1 comic-border shadow-[2px_2px_0_0_#000]">
                <Search className="w-6 h-6 text-black" />
              </span>
              1. Inspect & Gather Evidence
            </h3>
            <p className="text-xl text-black leading-relaxed mb-4">
              Your goal is to conduct an ISO 27001 audit. During the game, you'll review documents and interview staff. Read carefully to spot potential security issues or compliance gaps (Non-Conformities). When you find something suspicious, collect it as evidence.
            </p>
            <div className="bg-cyan-100 p-4 comic-border text-lg text-black">
              <span className="font-bold uppercase bg-white px-1 border-2 border-black">Tip:</span> Not everything is a finding. Sometimes things are compliant. Use your judgment!
            </div>
          </section>

          <section className="bg-white p-6 comic-border comic-shadow-sm">
            <h3 className="text-2xl font-bold text-black mb-3 flex items-center gap-2 uppercase tracking-widest">
              <span className="bg-yellow-400 p-1 comic-border shadow-[2px_2px_0_0_#000]">
                <FileText className="w-6 h-6 text-black" />
              </span>
              2. Draft Non-Conformities
            </h3>
            <p className="text-xl text-black leading-relaxed mb-4">
              When you have enough evidence, go to the <strong>NC Writer</strong>. You need to formally write down the Non-Conformity by specifying:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xl text-black">
              <li><strong>The exact ISO 27001 Clause</strong> that was violated.</li>
              <li><strong>The requirement</strong> of that clause.</li>
              <li><strong>The evidence</strong> you found that proves the violation.</li>
            </ul>
            <p className="text-xl text-black leading-relaxed mt-4 bg-red-100 p-2 comic-border">
              Incorrectly drafted NCs will decrease your auditee patience. Be accurate!
            </p>
          </section>

          <section className="bg-white p-6 comic-border comic-shadow-sm">
            <h3 className="text-2xl font-bold text-black mb-3 flex items-center gap-2 uppercase tracking-widest">
              <span className="bg-yellow-400 p-1 comic-border shadow-[2px_2px_0_0_#000]">
                <CheckCircle2 className="w-6 h-6 text-black" />
              </span>
              3. Manage Time & Patience
            </h3>
            <p className="text-xl text-black leading-relaxed mb-4">
              Every action takes time. You have a strict deadline to complete the audit. Keep an eye on the clock.
              Additionally, making mistakes or pushing auditees too hard will decrease their patience. Low patience leads to terminated interviews.
            </p>
          </section>
        </div>

        <div className="p-6 border-t-[3px] border-black bg-yellow-400 flex justify-end sticky bottom-0 z-10">
          <button
            onClick={onClose}
            className="px-8 py-4 comic-button bg-red-500 text-white font-bold text-2xl uppercase tracking-widest"
          >
            Got it, let's audit!
          </button>
        </div>
      </div>
    </div>
  );
}
