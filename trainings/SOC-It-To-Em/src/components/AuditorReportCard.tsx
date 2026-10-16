import React from 'react';
import { GameState } from '../types';
import { Award, ShieldCheck, AlertOctagon, Flame } from 'lucide-react';

export default function AuditorReportCard({ gameState }: { gameState: GameState }) {
  const isUnqualified = gameState.compliance >= 80 && gameState.engineering > 20;
  const isQualified = gameState.compliance >= 50 && gameState.compliance < 80 && gameState.engineering > 20;
  const isAdverse = gameState.compliance < 50 && gameState.engineering > 20;
  const isMutiny = gameState.engineering <= 20;

  let opinion = "";
  let opinionText = "";
  let stampText = "";
  let stampBg = "bg-rose-500 text-white border-black";

  if (isMutiny) {
    opinion = "UNQUALIFIED OPINION (WITH GOING CONCERN)";
    opinionText = "In our opinion, the controls stated in the description were suitably designed and operated effectively. However, due to significant personnel attrition in the engineering department (Bandwidth: " + gameState.engineering + "%), there is substantial doubt about the entity's ability to maintain these controls going forward.";
    stampText = "CRITICAL MUTINY!";
    stampBg = "bg-rose-600 text-yellow-300 border-black";
  } else if (isUnqualified) {
    opinion = "UNQUALIFIED OPINION";
    opinionText = "In our opinion, the controls stated in the description were suitably designed to provide reasonable assurance that the service organization's principal system objectives were achieved and operated effectively throughout the period.";
    stampText = "AUDIT PASSED!";
    stampBg = "bg-emerald-400 text-black border-black";
  } else if (isQualified) {
    opinion = "QUALIFIED OPINION";
    opinionText = "In our opinion, except for the matter(s) described in the 'Basis for Qualified Opinion' paragraph, the controls stated in the description were suitably designed and operated effectively. Management's compliance rating stands at " + gameState.compliance + "%, indicating material deviations in control operation.";
    stampText = "QUALIFIED!";
    stampBg = "bg-yellow-300 text-black border-black";
  } else {
    opinion = "ADVERSE OPINION";
    opinionText = "In our opinion, because of the significance of the matter(s) described in the 'Basis for Adverse Opinion' paragraph, the controls stated in the description were not suitably designed and did not operate effectively to provide reasonable assurance. Compliance rating is critically low at " + gameState.compliance + "%.";
    stampText = "AUDIT FAILED!";
    stampBg = "bg-rose-500 text-white border-black";
  }

  return (
    <div className="bg-white text-black p-6 md:p-8 font-comic border-4 border-black max-w-3xl mx-auto my-6 relative overflow-hidden shadow-[10px_10px_0_0_#000]">
      
      {/* Comic Header Band */}
      <div className="bg-yellow-400 border-b-4 border-black p-4 -mx-6 -mt-6 md:-mx-8 md:-mt-8 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="bg-black text-yellow-300 font-heading text-xs px-2 py-0.5 uppercase tracking-widest border border-yellow-400 inline-block mb-1">
            FINAL ISSUE • VERDICT PAGE
          </span>
          <h1 className="text-xl md:text-2xl font-heading tracking-wider uppercase text-black">
            INDEPENDENT SERVICE AUDITOR'S REPORT
          </h1>
        </div>
        <div className={`px-4 py-2 border-3 font-heading text-lg md:text-xl uppercase tracking-wider transform rotate-3 shadow-[3px_3px_0_0_#000] ${stampBg}`}>
          {stampText}
        </div>
      </div>

      <div className="space-y-4 text-sm md:text-base leading-relaxed text-slate-900">
        <section className="bg-yellow-50 border-2 border-black p-4 shadow-[3px_3px_0_0_#000]">
          <h2 className="font-heading text-sm text-black uppercase tracking-wider mb-1 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-black" />
            Scope of Examination
          </h2>
          <p className="font-comic font-medium">
            We have examined CloudSync's description of its SaaS platform system and the suitability of the design and operating effectiveness of controls to meet the applicable trust services criteria over the period.
          </p>
        </section>

        <section className="bg-cyan-50 border-2 border-black p-4 shadow-[3px_3px_0_0_#000]">
          <h2 className="font-heading text-sm text-black uppercase tracking-wider mb-1">
            Management & Auditor Roles
          </h2>
          <p className="font-comic font-medium">
            CloudSync management is responsible for preparing assertions and maintaining controls. Our responsibility is to express an official opinion on the fairness and operational effectiveness of these controls.
          </p>
        </section>

        <section className="bg-white border-3 border-black p-4 shadow-[4px_4px_0_0_#000]">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-black text-white font-heading text-xs px-2 py-0.5 uppercase">
              OFFICIAL OPINION VERDICT
            </span>
            <span className="font-heading text-xs text-rose-600 font-bold uppercase">{opinion}</span>
          </div>
          <p className="font-comic font-bold text-base bg-amber-100 border-l-4 border-yellow-500 p-3 leading-relaxed">
            "{opinionText}"
          </p>
        </section>
      </div>

      {/* Signature & Metrics Footer */}
      <div className="mt-8 pt-4 border-t-3 border-black flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="font-marker text-2xl text-slate-900 mb-1 transform -rotate-2">Sarah Jenkins, CPA</div>
          <div className="text-xs font-heading text-black uppercase">BIG 4 AUDIT PARTNERS LLP</div>
          <div className="text-xs font-mono text-slate-600">SAN FRANCISCO, CA</div>
        </div>

        <div className="text-left md:text-right bg-yellow-300 p-3 border-2 border-black shadow-[3px_3px_0_0_#000] w-full md:w-auto">
          <div className="text-xs font-heading text-black uppercase border-b-2 border-black pb-1 mb-2">FINAL STATS SUMMARY</div>
          <div className="text-xs font-mono font-bold text-black mb-1">COMPLIANCE: <span className="bg-white px-1 border border-black">{gameState.compliance}%</span></div>
          <div className="text-xs font-mono font-bold text-black mb-1">ENGINEERING: <span className="bg-white px-1 border border-black">{gameState.engineering}%</span></div>
          <div className="text-xs font-mono font-bold text-black">BUDGET: <span className="bg-white px-1 border border-black">${gameState.budget.toLocaleString()}</span></div>
        </div>
      </div>
    </div>
  );
}
