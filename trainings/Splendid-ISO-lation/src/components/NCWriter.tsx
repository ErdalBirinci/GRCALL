import React, { useState, useMemo } from "react";
import { useGameContext } from "../GameContext";
import SpeechBubble from "./SpeechBubble";
import {
  CheckCircle,
  AlertTriangle,
  Search,
  X,
  FileText,
  Target,
  ShieldAlert,
  Info,
} from "lucide-react";
import { playSound } from "../utils/audio";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

const CLAUSES = [
  { id: "4.1", title: "Understanding the organization and its context", description: "The organization shall determine external and internal issues that are relevant to its purpose and that affect its ability to achieve the intended outcome(s) of its information security management system." },
  {
    id: "5.1",
    title: "Leadership and commitment / Information security policies",
    description: "Management shall establish an information security policy that is appropriate to the purpose of the organization and includes objectives.",
  },
  { id: "5.9", title: "Inventory of information and other associated assets", description: "Information and other associated assets, including owners, shall be identified and an inventory of these assets shall be drawn up and maintained." },
  {
    id: "5.10",
    title: "Acceptable use of information and other associated assets",
    description: "Rules for the acceptable use and procedures for handling information and other associated assets shall be identified, documented and implemented.",
  },
  { id: "5.15", title: "Access control", description: "Rules to control physical and logical access to information and other associated assets shall be established and implemented based on business and information security requirements." },
  {
    id: "5.24",
    title: "Information security incident management planning and preparation",
    description: "Responsibilities and procedures shall be established to ensure a quick, effective, and orderly response to information security incidents."
  },
  { id: "6.2", title: "Terms and conditions of employment", description: "The contractual agreements with employees and contractors shall state their and the organization’s responsibilities for information security." },
  {
    id: "6.3",
    title: "Information security awareness, education and training",
    description: "All employees of the organization and relevant contractors shall receive appropriate awareness education and training and regular updates in organizational policies and procedures."
  },
  { id: "7.1", title: "Physical security perimeters", description: "Security perimeters shall be defined and used to protect areas that contain information and other associated assets." },
  { id: "7.4", title: "Physical security monitoring", description: "Premises shall be continuously monitored for unauthorized physical access." },
  { id: "8.1", title: "User endpoint devices", description: "Information stored on, processed by or routed via user endpoint devices shall be protected." },
  { id: "8.9", title: "Configuration management", description: "Configurations, including security configurations, of hardware, software, services and networks shall be established, documented, implemented, monitored and reviewed." },
  { id: "8.12", title: "Data leakage prevention", description: "Data leakage prevention measures shall be applied to systems, networks and any other devices that process, store or transmit sensitive information." },
  { id: "8.19", title: "Installation of software on operational systems", description: "Procedures shall be implemented to securely manage software installation on operational systems." },
  { id: "8.20", title: "Networks security", description: "Networks and network devices shall be secured, managed and controlled to protect information in systems and applications." },
  { id: "8.24", title: "Use of cryptography", description: "Rules for the effective use of cryptography, including cryptographic key management, shall be defined and implemented." },
  { id: "5.2", title: "Information security roles and responsibilities", description: "All information security responsibilities shall be defined and allocated." },
  { id: "5.3", title: "Segregation of duties", description: "Conflicting duties and areas of responsibility shall be segregated to reduce opportunities for unauthorized or unintentional modification or misuse of the organization's assets." },
  { id: "6.1", title: "Screening", description: "Background verification checks on all candidates for employment shall be carried out in accordance with relevant laws, regulations and ethics." },
  { id: "7.2", title: "Physical entry", description: "Secure areas shall be protected by appropriate entry controls and access points." },
  { id: "8.2", title: "Privileged access rights", description: "The allocation and use of privileged access rights shall be restricted and controlled." },
];

interface NCWriterProps {
  onClose: () => void;
}

export default function NCWriter({ onClose }: NCWriterProps) {
  const {
    gameState,
    recordFinding,
    updateScorePoints,
    addNote,
    addTimeMinutes,
    addRecordedFinding,
    updatePatience,
  } = useGameContext();
  const [selectedEvidenceId, setSelectedEvidenceId] = useState("");
  const [severity, setSeverity] = useState<
    "conformity" | "minorNC" | "majorNC" | ""
  >("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClause, setSelectedClause] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const filteredClauses = useMemo(() => {
    return CLAUSES.filter(
      (c) =>
        c.id.includes(searchQuery) ||
        c.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery]);

  const handleSubmit = () => {
    if (!selectedEvidenceId || !severity || !selectedClause) {
      setFeedback({
        type: "error",
        message: "Please select Evidence, Severity, and a Clause.",
      });
      return;
    }

    const evidence = gameState.collectedEvidence.find(
      (e) => e.id === selectedEvidenceId,
    );
    if (!evidence) return;

    // Simulate time taken to write and deliberate over the finding
    addTimeMinutes(15);

    // If evidence has no correct answers mapped, just accept it (for custom evidence)
    if (!evidence.correctSeverity || !evidence.correctClause) {
      playSound("success");
      setFeedback({ type: "success", message: "Finding recorded. (+20 pts)" });
      recordFinding(severity as any, 20);
      addNote(
        `Logged finding: ${evidence.title} -> ${severity} against Clause ${selectedClause}`,
      );
      addRecordedFinding({
        evidenceId: evidence.id,
        evidenceTitle: evidence.title,
        severity: severity as any,
        clause: selectedClause,
        isCorrect: true,
        feedbackMessage: "Finding recorded manually.",
      });
      return;
    }

    const isSeverityCorrect = evidence.correctSeverity === severity;
    const isClauseCorrect = evidence.correctClause === selectedClause;

    if (isSeverityCorrect && isClauseCorrect) {
      playSound("success");
      const msgText = `Excellent! You accurately classified the finding as a ${severity === "conformity" ? "Conformity" : severity === "minorNC" ? "Minor NC" : "Major NC"} against Clause ${selectedClause}. (+50 pts)`;
      setFeedback({ type: "success", message: msgText });
      recordFinding(severity as any, 50);
      addNote(
        `Successfully logged finding for evidence: ${evidence.title} (${severity}, Clause ${selectedClause})`,
      );
      addRecordedFinding({
        evidenceId: evidence.id,
        evidenceTitle: evidence.title,
        severity: severity as any,
        clause: selectedClause,
        isCorrect: true,
        feedbackMessage: msgText,
      });
    } else {
      playSound("error");
      let msg = "Incorrect Analysis.";
      let pointPenalty = 0;

      if (!isSeverityCorrect && !isClauseCorrect) {
        msg = `Both Severity and Clause are incorrect. You incorrectly penalized the auditee or missed a critical issue. Expected: ${evidence.correctSeverity} against Clause ${evidence.correctClause}. (-30 pts)`;
        pointPenalty = -30;
      } else if (!isSeverityCorrect) {
        msg = `Incorrect severity. You selected ${severity}, but the correct assessment is ${evidence.correctSeverity}. False positives waste time! (-15 pts, -15% Patience)`;
        pointPenalty = -15;
        updatePatience(-15);
      } else if (!isClauseCorrect) {
        msg = `Incorrect clause mapping. You selected ${selectedClause}, but it should map to ${evidence.correctClause}. Bad mapping leads to rejected audits. (-15 pts, -10% Patience)`;
        pointPenalty = -15;
        updatePatience(-10);
      }

      setFeedback({ type: "error", message: msg });
      updateScorePoints(pointPenalty);
      addNote(
        `Failed to log accurate finding for evidence: ${evidence.title}. Penalty applied.`,
      );
      addRecordedFinding({
        evidenceId: evidence.id,
        evidenceTitle: evidence.title,
        severity: severity as any,
        clause: selectedClause,
        isCorrect: false,
        feedbackMessage: msg,
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-yellow-400/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-5xl bg-white comic-border comic-shadow flex flex-col h-[85vh] overflow-hidden transform rotate-1">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b-[3px] border-black bg-cyan-400">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white comic-border shadow-[2px_2px_0_0_#000]">
              <FileText className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-3xl font-comic text-black uppercase tracking-widest">
                Non-Conformity (NC) Writer
              </h2>
              <p className="text-sm font-comic text-black uppercase tracking-widest bg-white inline-block px-2 border-2 border-black">
                Formalize your findings against the ISO 27001 standard.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-black hover:text-red-600 transition-colors bg-white comic-border p-1 shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Left Column: Form */}
          <div className="w-1/2 border-r-[3px] border-black p-6 overflow-y-auto flex flex-col gap-8 bg-white" style={{ backgroundImage: 'radial-gradient(circle, #e5e7eb 2px, transparent 2px)', backgroundSize: '16px 16px' }}>
            {/* Step 1: Evidence */}
            <div>
              <h3 className="text-lg font-comic text-black uppercase tracking-widest mb-3 flex items-center gap-2 bg-yellow-400 inline-block px-3 py-1 comic-border">
                <Target className="w-5 h-5" /> Step 1: Select Evidence
              </h3>
              {gameState.collectedEvidence.length === 0 ? (
                <div className="p-4 bg-white comic-border comic-shadow-sm text-black font-comic text-lg">
                  Your evidence bag is empty. Collect evidence during the audit
                  before writing findings.
                </div>
              ) : (
                <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                  {gameState.collectedEvidence.map((ev) => (
                    <button
                      key={ev.id}
                      onClick={() => setSelectedEvidenceId(ev.id)}
                      className={`w-full text-left p-3 comic-border comic-shadow-sm transition-all font-comic ${
                        selectedEvidenceId === ev.id
                          ? "bg-cyan-400 text-black translate-x-1"
                          : "bg-white text-black hover:bg-yellow-100"
                      }`}
                    >
                      <div className="font-bold text-xl">{ev.title}</div>
                      <div className="text-sm opacity-80 mt-1">
                        {ev.description}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Step 2: Severity */}
            <div>
              <h3 className="text-lg font-comic text-black uppercase tracking-widest mb-3 flex items-center gap-2 bg-yellow-400 inline-block px-3 py-1 comic-border">
                <ShieldAlert className="w-5 h-5" /> Step 2: Determine Severity
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setSeverity("conformity")}
                  className={`p-3 comic-border comic-shadow-sm font-comic text-lg transition-all ${
                    severity === "conformity"
                      ? "bg-cyan-400 text-black translate-y-1 shadow-none"
                      : "bg-white text-black hover:bg-cyan-100"
                  }`}
                >
                  Observation / Conformity
                </button>
                <button
                  onClick={() => setSeverity("minorNC")}
                  className={`p-3 comic-border comic-shadow-sm font-comic text-lg transition-all ${
                    severity === "minorNC"
                      ? "bg-yellow-400 text-black translate-y-1 shadow-none"
                      : "bg-white text-black hover:bg-yellow-100"
                  }`}
                >
                  Minor NC
                </button>
                <button
                  onClick={() => setSeverity("majorNC")}
                  className={`p-3 comic-border comic-shadow-sm font-comic text-lg transition-all ${
                    severity === "majorNC"
                      ? "bg-red-500 text-white translate-y-1 shadow-none"
                      : "bg-white text-black hover:bg-red-100"
                  }`}
                >
                  Major NC
                </button>
              </div>
            </div>

            {/* Step 3: Clause */}
            <div className="flex-1 flex flex-col min-h-0">
              <h3 className="text-lg font-comic text-black uppercase tracking-widest mb-3 flex items-center gap-2 bg-yellow-400 inline-block px-3 py-1 comic-border">
                <Search className="w-5 h-5" /> Step 3: Map to Clause
              </h3>
              <div className="relative mb-3">
                <Search className="absolute left-3 top-3 w-5 h-5 text-black" />
                <input
                  type="text"
                  placeholder="Search ISO 27001 clauses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white comic-border pl-10 pr-4 py-2 font-comic text-lg text-black focus:outline-none focus:ring-4 focus:ring-cyan-400 transition-colors comic-shadow-inner"
                />
              </div>
              <div className="flex-1 overflow-y-auto space-y-2 pr-2 comic-border bg-white p-3 min-h-[150px] comic-shadow-inner">
                <TooltipProvider delayDuration={300}>
                  {filteredClauses.map((clause) => (
                    <Tooltip key={clause.id}>
                      <TooltipTrigger asChild>
                        <button
                          onClick={() => setSelectedClause(clause.id)}
                          className={`w-full text-left px-3 py-2 comic-border font-comic transition-colors flex gap-3 items-start ${
                            selectedClause === clause.id
                              ? "bg-cyan-400 text-black comic-shadow-sm"
                              : "text-black hover:bg-yellow-100 bg-white"
                          }`}
                        >
                          <span className="font-bold text-xl shrink-0 border-r-2 border-black pr-2">
                            {clause.id}
                          </span>
                          <span className="text-lg">{clause.title}</span>
                          {clause.description && (
                            <Info className={`w-5 h-5 ml-auto shrink-0 ${selectedClause === clause.id ? "text-white" : "text-black"}`} />
                          )}
                        </button>
                      </TooltipTrigger>
                      {clause.description && (
                        <TooltipContent side="right" className="max-w-xs z-[100] p-4 comic-border bg-white text-black shadow-[4px_4px_0_0_#000] font-comic text-lg">
                          <p><span className="font-bold bg-yellow-400 px-1 border-2 border-black block mb-2 w-max">Clause {clause.id}</span>{clause.description}</p>
                        </TooltipContent>
                      )}
                    </Tooltip>
                  ))}
                </TooltipProvider>
                {filteredClauses.length === 0 && (
                  <div className="text-black font-comic text-center py-4 text-lg">
                    No matching clauses found.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Submission & Feedback */}
          <div className="w-1/2 p-8 flex flex-col bg-cyan-100">
            <div className="bg-white comic-border comic-shadow p-6 mb-8 flex-1">
              <h4 className="text-black font-comic text-xl uppercase tracking-widest mb-4 border-b-2 border-black pb-2">
                Draft Finding Summary
              </h4>

              <div className="space-y-4 font-comic">
                <div>
                  <span className="text-black text-sm uppercase font-bold block mb-1">
                    Selected Evidence
                  </span>
                  <div className="text-black text-xl bg-yellow-50 p-2 comic-border">
                    {gameState.collectedEvidence.find(
                      (e) => e.id === selectedEvidenceId,
                    )?.title || (
                      <span className="text-stone-400 italic font-sans text-sm">
                        None selected
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <span className="text-black text-sm uppercase font-bold block mb-1">
                    Severity Assessment
                  </span>
                  <div className="text-black text-xl bg-yellow-50 p-2 comic-border capitalize">
                    {severity ? (
                      severity.replace("NC", " Non-Conformity")
                    ) : (
                      <span className="text-stone-400 italic font-sans text-sm">
                        None selected
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <span className="text-black text-sm uppercase font-bold block mb-1">
                    Standard Clause
                  </span>
                  <div className="text-black text-xl bg-yellow-50 p-2 comic-border">
                    {selectedClause ? (
                      `Clause ${selectedClause} - ${CLAUSES.find((c) => c.id === selectedClause)?.title}`
                    ) : (
                      <span className="text-stone-400 italic font-sans text-sm">
                        None selected
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {feedback && (
              <div className="mb-6">
                <SpeechBubble
                  text={
                    <div className="flex items-start gap-3">
                      {feedback.type === "success" ? (
                        <CheckCircle className="w-8 h-8 text-black shrink-0 bg-white rounded-full" />
                      ) : (
                        <AlertTriangle className="w-8 h-8 text-yellow-300 shrink-0" />
                      )}
                      <p className={`text-xl leading-relaxed ${feedback.type === "error" ? "text-red-600" : "text-black"}`}>
                        {feedback.message}
                      </p>
                    </div>
                  }
                  direction="left"
                  speakerName={feedback.type === "success" ? "System - Success" : "System - Error"}
                  className={feedback.type === "success" ? "" : "border-red-500"}
                />
              </div>
            )}

            <div className="flex gap-4 mt-auto">
              <button
                onClick={handleSubmit}
                disabled={
                  !!feedback ||
                  !selectedEvidenceId ||
                  !severity ||
                  !selectedClause
                }
                className="flex-1 comic-button bg-cyan-400 hover:bg-cyan-300 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-[4px_4px_0_0_#000] text-black font-comic text-2xl uppercase tracking-widest py-4 transition-all"
              >
                Submit Formal Finding
              </button>
              {feedback && (
                <button
                  onClick={onClose}
                  className="px-6 comic-button bg-white hover:bg-gray-100 text-black font-comic text-2xl uppercase tracking-widest py-4 transition-all"
                >
                  Close Writer
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
