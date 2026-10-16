import React from "react";
import {
  X,
  FileText,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from "lucide-react";
import { GameState } from "../types";
import { audio } from "../audio";

interface Props {
  state: GameState;
  actNumber: number;
  onClose: () => void;
}

export function DailyStatusBrief({ state, actNumber, onClose }: Props) {
  // Determine text based on GRC maturity (complianceScore)
  let maturityLevel = "Ad Hoc / Fragmented";
  let complianceText = "";
  let riskIcon = (
    <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
  );

  if (state.complianceScore >= 80) {
    maturityLevel = "Optimized / Leading";
    complianceText =
      "Your organization is demonstrating a highly proactive approach to DORA. ICT risk management frameworks are well-integrated, and third-party vendor oversight is robust. Regulators would likely view your current posture favorably.";
    riskIcon = (
      <CheckCircle2 className="w-12 h-12 text-teal-500 mx-auto mb-4" />
    );
  } else if (state.complianceScore >= 50) {
    maturityLevel = "Defined / Maturing";
    complianceText =
      "You are making steady progress. Basic policies are in place, but enforcement and continuous monitoring still require significant attention. The foundation is solid, but a regulatory audit might still uncover operational gaps.";
  } else {
    maturityLevel = "Ad Hoc / Fragmented";
    complianceText =
      "Current maturity is alarmingly low. Risk management practices are reactive and siloed. If a supervisory authority were to audit FinBank today, you would be subject to severe penalties and formal warnings for gross negligence.";
    riskIcon = <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />;
  }

  const handleClose = () => {
    audio.playClick();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-md transition-opacity">
      <div className="bg-white border border-gray-200 rounded-xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-300">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-900 text-white shrink-0">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-teal-400" />
            <h2 className="text-lg font-heading font-extrabold tracking-widest uppercase">
              Executive Status Brief
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto flex-1 bg-[#F9FAFA] text-center">
          {riskIcon}

          <h3 className="text-sm font-bold text-teal-600 tracking-widest uppercase mb-2">
            End of Phase {actNumber} Report
          </h3>
          <h1 className="text-3xl font-heading font-bold text-gray-900 mb-6">
            GRC Maturity Assessment
          </h1>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm mb-6 text-left">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">
                  Maturity Level
                </p>
                <p className="text-lg font-bold text-gray-900">
                  {maturityLevel}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">
                  Time to Deadline
                </p>
                <p className="text-lg font-bold text-gray-900">
                  {Math.max(0, 24 - state.month + 1)} Months
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">
                  Board Confidence
                </p>
                <p className="text-lg font-bold text-gray-900">
                  {state.boardApproval}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">
                  Remaining Budget
                </p>
                <p className="text-lg font-bold text-gray-900">
                  {new Intl.NumberFormat("en-EU", {
                    style: "currency",
                    currency: "EUR",
                    maximumFractionDigits: 0,
                  }).format(state.budget)}
                </p>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-2">
                Regulatory Standing
              </p>
              <p className="text-sm text-gray-700 leading-relaxed font-medium">
                {complianceText}
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-500 italic">
            This brief is automatically generated based on internal telemetry
            and qualitative assessments of recent directives. Acknowledge to
            proceed.
          </p>
        </div>

        <div className="p-4 bg-white border-t border-gray-100 flex justify-end shrink-0">
          <button
            onClick={handleClose}
            className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm uppercase tracking-wider"
          >
            Acknowledge & Continue
          </button>
        </div>
      </div>
    </div>
  );
}
