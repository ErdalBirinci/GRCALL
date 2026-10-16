import React, { useEffect } from "react";
import { useGameContext } from "../GameContext";
import { FileText, Printer, ChevronLeft } from "lucide-react";

interface AuditReportGeneratorProps {
  onClose: () => void;
}

export default function AuditReportGenerator({
  onClose,
}: AuditReportGeneratorProps) {
  const { gameState } = useGameContext();
  const { score, companyName, playerName, recordedFindings } = gameState;

  let certStatus = "";
  if (score.points <= 300) {
    certStatus = "CERTIFICATION DENIED";
  } else if (score.points <= 600) {
    certStatus = "CERTIFICATION DEFERRED";
  } else if (score.points <= 850) {
    certStatus = "CERTIFICATION GRANTED - WITH OBSERVATIONS";
  } else {
    certStatus = "CERTIFICATION GRANTED - IMMACULATE ISMS";
  }

  const handlePrint = () => {
    window.print();
  };

  const getSeverityLabel = (sev: string) => {
    switch (sev) {
      case "conformity":
        return "Conformity (Observation)";
      case "minorNC":
        return "Minor Non-Conformity";
      case "majorNC":
        return "Major Non-Conformity";
      default:
        return sev;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-stone-100 overflow-y-auto print:bg-white text-stone-900 font-sans">
      {/* Non-Printable Header */}
      <div className="print:hidden bg-[#FAF9F6] border-b border-stone-200 text-stone-600 p-4 flex justify-between items-center sticky top-0 shadow-sm z-10">
        <button
          onClick={onClose}
          className="flex items-center gap-2 hover:text-stone-900 transition-colors font-bold"
        >
          <ChevronLeft className="w-5 h-5" /> Back to Summary
        </button>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded-lg font-bold transition-all shadow-sm"
        >
          <Printer className="w-5 h-5" /> Print / Save as PDF
        </button>
      </div>

      {/* Printable Report Page */}
      <div className="max-w-4xl mx-auto my-8 p-12 bg-white shadow-xl print:shadow-none print:m-0 print:p-0 printable-report border border-stone-200">
        {/* Cover Page */}
        <div className="border-b-4 border-teal-800 pb-8 mb-12">
          <div className="flex justify-between items-start mb-16">
            <div>
              <h1 className="text-4xl font-extrabold text-stone-900 tracking-tight">
                ISO/IEC 27001:2022
              </h1>
              <h2 className="text-2xl font-bold text-stone-500 mt-2">
                Audit Report
              </h2>
            </div>
            <div className="text-right">
              <div className="font-bold text-teal-800 text-xl flex items-center gap-2 justify-end">
                <FileText className="w-6 h-6" /> CertiGuard Auditing Ltd.
              </div>
              <div className="text-stone-400 text-sm mt-1 uppercase tracking-widest font-bold">
                Official Certification Body
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <p className="font-bold text-stone-400 uppercase tracking-wider mb-1">
                Target Organization
              </p>
              <p className="text-lg font-bold text-stone-800">{companyName}</p>
            </div>
            <div>
              <p className="font-bold text-stone-400 uppercase tracking-wider mb-1">
                Lead Auditor
              </p>
              <p className="text-lg font-bold text-stone-800">{playerName}</p>
            </div>
            <div>
              <p className="font-bold text-stone-400 uppercase tracking-wider mb-1">
                Date of Audit
              </p>
              <p className="text-lg font-bold text-stone-800">
                {new Date().toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="font-bold text-stone-400 uppercase tracking-wider mb-1">
                Audit Score
              </p>
              <p className="text-lg font-bold text-stone-800">
                {score.points} Points
              </p>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-teal-900 mb-4 border-b-2 border-teal-50 pb-2">
            1. Executive Summary
          </h3>
          <p className="text-stone-600 leading-relaxed mb-6">
            This report details the findings of the ISO/IEC 27001:2022
            Information Security Management System (ISMS) audit conducted for{" "}
            {companyName}. The audit evaluated the organization's compliance
            with standard requirements, assessing security controls, policies,
            and practices.
          </p>

          <div className="bg-[#FAF9F6] p-6 rounded-lg border border-stone-200">
            <h4 className="font-bold text-stone-800 mb-2 uppercase tracking-widest text-xs text-stone-500">
              Certification Recommendation
            </h4>
            <p className="text-lg font-bold text-teal-700">{certStatus}</p>
          </div>
        </div>

        {/* Detailed Findings */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-teal-900 mb-4 border-b-2 border-teal-50 pb-2">
            2. Detailed Breakdown of Findings
          </h3>
          <p className="text-stone-600 leading-relaxed mb-6">
            The following non-conformities (NCs) and observations were recorded
            during the audit. It is management's responsibility to address these
            findings.
          </p>

          {recordedFindings.length === 0 ? (
            <p className="text-stone-400 italic">
              No formal findings were recorded by the auditor.
            </p>
          ) : (
            <div className="space-y-6">
              {recordedFindings.map((finding, index) => (
                <div
                  key={finding.id}
                  className={`p-5 border-l-4 rounded-r-lg border-y border-r border-stone-100 shadow-sm ${finding.isCorrect ? "border-l-teal-500 bg-teal-50/30" : "border-l-rose-500 bg-rose-50/30"}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-stone-800 text-lg">
                      Finding #{index + 1}: {finding.evidenceTitle}
                    </h4>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        finding.severity === "majorNC"
                          ? "bg-rose-100 text-rose-800"
                          : finding.severity === "minorNC"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-stone-100 text-stone-800 border border-stone-200"
                      }`}
                    >
                      {getSeverityLabel(finding.severity)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                    <div>
                      <span className="text-stone-400 font-bold uppercase text-xs">
                        Mapped Clause
                      </span>
                      <p className="font-bold text-stone-700 font-mono">
                        {finding.clause}
                      </p>
                    </div>
                    <div>
                      <span className="text-stone-400 font-bold uppercase text-xs">
                        Auditor Accuracy
                      </span>
                      <p
                        className={`font-bold ${finding.isCorrect ? "text-teal-600" : "text-rose-600"}`}
                      >
                        {finding.isCorrect
                          ? "Accurate Assessment"
                          : "Flawed Assessment"}
                      </p>
                    </div>
                  </div>

                  <div className="text-sm text-stone-600 bg-white p-3 rounded border border-stone-200 shadow-inner">
                    <span className="font-bold text-stone-400 uppercase text-xs block mb-1">
                      Debrief Note
                    </span>
                    {finding.feedbackMessage}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-stone-200 text-center text-stone-400 text-sm font-mono">
          <p>
            This document is highly confidential and intended solely for the
            management of {companyName}.
          </p>
          <p>Generated by Splendid ISO-lation</p>
        </div>
      </div>
    </div>
  );
}
