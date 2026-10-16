import React, { useState, useEffect } from "react";
import { useGameContext } from "../GameContext";
import {
  Shield,
  Award,
  AlertOctagon,
  FileCheck,
  Target,
  Activity,
  ShieldAlert,
  BarChart,
  Printer,
  ShieldCheck,
  Clock,
  Users
} from "lucide-react";
import AuditReportGenerator from "./AuditReportGenerator";
import { clearSavedState } from "../hooks/useGameStateSave";
import { useBadges, BADGE_DEFINITIONS } from "../hooks/useBadges";

const IconMap: Record<string, React.ElementType> = {
  Award, ShieldCheck, Target, Clock, Users, Shield
};

export default function FinalReportCard() {
  const { gameState } = useGameContext();
  const { score, companyName, playerName } = gameState;
  const [showReport, setShowReport] = useState(false);
  const { evaluateEndGameBadges, newlyUnlocked } = useBadges();

  useEffect(() => {
    evaluateEndGameBadges(gameState);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Determine Rank based on score
  let rank = "";
  let rankColor = "";
  let certStatus = "";
  let certColor = "";
  let description = "";

  if (score.points <= 300) {
    rank = "Compliance Hazard";
    rankColor = "text-rose-500";
    certStatus = "CERTIFICATION DENIED - CRITICAL RISK";
    certColor = "text-rose-500 bg-rose-500/10 border-rose-500/30";
    description =
      "You failed to spot major risks and likely exposed the organization to massive vulnerabilities. Your auditing license is under review.";
  } else if (score.points <= 600) {
    rank = "Junior Observer";
    rankColor = "text-amber-500";
    certStatus = "CERTIFICATION DEFERRED - MORE EVIDENCE NEEDED";
    certColor = "text-amber-500 bg-amber-500/10 border-amber-500/30";
    description =
      "You found the obvious issues but missed the complex ones. You need more experience before leading an audit of this magnitude.";
  } else if (score.points <= 850) {
    rank = "Competent Auditor";
    rankColor = "text-blue-500";
    certStatus = "CERTIFICATION GRANTED - WITH OBSERVATIONS";
    certColor = "text-blue-400 bg-blue-500/10 border-blue-500/30";
    description =
      "Solid performance. You correctly identified key non-conformities and mapped them well. Standard ISO 27001 certification recommended.";
  } else {
    rank = "Master of GRC / Elite Lead Auditor";
    rankColor = "text-emerald-500";
    certStatus = "CERTIFICATION GRANTED - IMMACULATE ISMS";
    certColor = "text-emerald-400 bg-emerald-500/10 border-emerald-500/30";
    description =
      "Flawless execution. You navigated complex scenarios, avoided false positives, and delivered a masterclass in auditing.";
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-yellow-400/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-4xl bg-white comic-border comic-shadow flex flex-col my-8 font-comic overflow-hidden transform rotate-1">
        {/* Header */}
        <div className="bg-cyan-400 px-8 py-6 border-b-[3px] border-black flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white p-2 comic-border shadow-[2px_2px_0_0_#000]">
              <Shield className="w-10 h-10 text-black" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-black tracking-widest uppercase">
                Post-Audit Evaluation
              </h2>
              <p className="text-lg font-bold text-black uppercase tracking-widest mt-1 bg-white inline-block px-2 border-2 border-black">
                Lead Auditor: {playerName}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-black uppercase tracking-widest mb-1 bg-yellow-400 px-2 border-2 border-black inline-block">
              Target Entity
            </div>
            <div className="text-2xl font-bold text-black uppercase">
              {companyName}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-10 flex flex-col gap-10 bg-white" style={{ backgroundImage: 'radial-gradient(circle, #e5e7eb 2px, transparent 2px)', backgroundSize: '16px 16px' }}>
          {/* Certification Status Box */}
          <div
            className={`p-6 comic-border comic-shadow-sm flex flex-col items-center justify-center text-center ${certColor}`}
          >
            <Award className="w-16 h-16 mb-4 text-black bg-white rounded-full p-2 border-2 border-black" />
            <h3 className="text-3xl font-comic font-bold tracking-widest uppercase mb-2 text-black bg-white inline-block px-2 border-2 border-black">
              {certStatus}
            </h3>
            <p className="font-comic text-xl text-black bg-white p-2 border-2 border-black inline-block mt-2">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 font-comic">
            {/* Scoring breakdown */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-black uppercase tracking-widest flex items-center gap-2 bg-yellow-400 inline-block px-3 py-1 comic-border">
                <BarChart className="w-6 h-6" /> Performance Metrics
              </h4>

              <div className="bg-white comic-border p-6 space-y-6 comic-shadow-sm">
                <div className="flex justify-between items-end border-b-[3px] border-black pb-4">
                  <span className="text-black font-bold uppercase text-lg">
                    Total Audit Points
                  </span>
                  <span className={`text-5xl font-bold ${rankColor} bg-yellow-100 px-2 comic-border`}>
                    {score.points}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-cyan-100 comic-border p-3">
                    <div className="text-black font-bold text-3xl mb-1">
                      {score.conformities}
                    </div>
                    <div className="text-xs text-black uppercase font-bold">
                      Conformities
                    </div>
                  </div>
                  <div className="bg-yellow-100 comic-border p-3">
                    <div className="text-black font-bold text-3xl mb-1">
                      {score.minorNCs}
                    </div>
                    <div className="text-xs text-black uppercase font-bold">
                      Minor NCs
                    </div>
                  </div>
                  <div className="bg-red-100 comic-border p-3">
                    <div className="text-black font-bold text-3xl mb-1">
                      {score.majorNCs}
                    </div>
                    <div className="text-xs text-black uppercase font-bold">
                      Major NCs
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Classification */}
            <div className="space-y-6 font-comic">
              <h4 className="text-xl font-bold text-black uppercase tracking-widest flex items-center gap-2 bg-yellow-400 inline-block px-3 py-1 comic-border">
                <Activity className="w-6 h-6" /> Auditor Classification
              </h4>

              <div className="bg-white comic-border p-6 h-[calc(100%-3rem)] flex flex-col justify-center items-center text-center comic-shadow-sm">
                <div className="bg-yellow-50 p-4 rounded-full comic-border mb-4">
                  <Target className={`w-16 h-16 ${rankColor}`} />
                </div>
                <div className="text-sm text-black uppercase font-bold tracking-widest mb-2 bg-yellow-400 px-2 border-2 border-black">
                  Assigned Rank
                </div>
                <div className={`text-4xl font-bold ${rankColor} bg-white px-2 border-2 border-black`}>
                  {rank}
                </div>
              </div>
            </div>
          </div>

          {/* Newly Unlocked Badges */}
          {newlyUnlocked.length > 0 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 font-comic">
              <h4 className="text-xl font-bold text-black uppercase tracking-widest flex items-center gap-2 mb-4 bg-yellow-400 inline-block px-3 py-1 comic-border">
                <Award className="w-6 h-6" /> Newly Unlocked Achievements
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {newlyUnlocked.map(badgeId => {
                  const badgeDef = BADGE_DEFINITIONS.find(b => b.id === badgeId);
                  if (!badgeDef) return null;
                  const IconComponent = IconMap[badgeDef.icon] || Shield;
                  return (
                    <div key={badgeId} className="bg-yellow-100 comic-border p-4 flex items-center gap-4 comic-shadow-sm">
                      <div className="bg-white p-3 comic-border rounded-full text-yellow-500">
                        <IconComponent className="w-8 h-8 text-black" />
                      </div>
                      <div>
                        <div className="font-bold text-black text-xl uppercase">{badgeDef.name}</div>
                        <div className="text-sm text-black mt-1 font-bold">{badgeDef.description}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Missed Opportunities / Summary */}
          <div className="font-comic">
            <h4 className="text-xl font-bold text-black uppercase tracking-widest flex items-center gap-2 mb-4 bg-yellow-400 inline-block px-3 py-1 comic-border">
              <ShieldAlert className="w-6 h-6" /> Debrief & Missed Opportunities
            </h4>
            <div className="bg-white comic-border p-6 text-black text-xl leading-relaxed space-y-4 comic-shadow-sm">
              <p className="bg-cyan-100 p-2 comic-border">
                {score.points < 850
                  ? "During the audit, several critical pieces of evidence were either missed entirely, skipped without deep analysis, or incorrectly mapped to the standard. False positives waste organizational time, while false negatives expose them to real-world breaches."
                  : "Your deep analysis of the organization's ISMS left no stone unturned. You mapped evidence to ISO 27001 clauses perfectly."}
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  A truly elite auditor relies on precise clause mapping (e.g.,
                  A.5.15 for Access Control, A.8.24 for Cryptography).
                </li>
                <li>
                  Time management is key. Wasting time on conforming documents
                  means less time to interview key personnel.
                </li>
                <li>
                  Shadow IT, unrestricted physical access, and lack of
                  management review are instant Major NCs.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-cyan-400 px-8 py-6 border-t-[3px] border-black flex justify-center gap-6 relative z-10">
          <button
            onClick={() => setShowReport(true)}
            className="comic-button bg-white text-black font-comic font-bold py-4 px-8 tracking-widest uppercase text-xl flex items-center gap-2"
          >
            <Printer className="w-6 h-6" /> Generate Formal Report
          </button>
          <button
            onClick={() => {
              clearSavedState();
              window.location.reload();
            }}
            className="comic-button bg-red-500 text-white font-comic font-bold py-4 px-8 tracking-widest uppercase text-xl"
          >
            Initialize New Audit
          </button>
        </div>
      </div>
      {showReport && (
        <AuditReportGenerator onClose={() => setShowReport(false)} />
      )}
    </div>
  );
}
