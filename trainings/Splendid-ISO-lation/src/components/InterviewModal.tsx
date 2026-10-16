import React, { useState } from "react";
import { useGameContext } from "../GameContext";
import SpeechBubble from "./SpeechBubble";
import {
  Users,
  User,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  Fingerprint,
} from "lucide-react";
import { playSound } from "../utils/audio";

interface Option {
  text: string;
  nextId?: string;
  action?: "conformity" | "minorNC" | "majorNC";
}

interface Node {
  text: string;
  options: Option[];
}

interface Interview {
  id: string;
  employeeName: string;
  role: string;
  nodes: Record<string, Node>;
}

interface InterviewModalProps {
  interview: Interview;
  onComplete: () => void;
}

export default function InterviewModal({
  interview,
  onComplete,
}: InterviewModalProps) {
  const { gameState, addEvidence, addNote, updatePatience, addTimeMinutes } = useGameContext();
  const [currentNodeId, setCurrentNodeId] = useState("start");
  const [history, setHistory] = useState<
    { id: string; type: "q" | "a"; text: string }[]
  >([]);
  const [finished, setFinished] = useState(false);
  const [forceClosed, setForceClosed] = useState(false);

  const currentNode = interview.nodes[currentNodeId];

  const handleOptionClick = (option: Option) => {
    playSound("blip");
    const newHistory = [
      ...history,
      { id: Date.now().toString(), type: "q" as const, text: option.text },
    ];

    if (option.action) {
      addEvidence({
        title: `Interview snippet: ${interview.employeeName} (${interview.role})`,
        description: `Conducted interview regarding their processes. Noted potential issues.`,
        type: "interview",
        sourceId: interview.id,
        correctClause: (interview as any).correctClause,
        correctSeverity: (interview as any).correctSeverity,
      });
      addNote(
        `Concluded interview with ${interview.employeeName}. Added to Evidence Bag.`,
      );
      setFinished(true);
      return;
    }

    // Asking questions consumes a bit of patience and time
    updatePatience(-5);
    addTimeMinutes(5);

    if (gameState.auditeePatience - 5 <= 0) {
      setHistory([
        ...newHistory,
        {
          id: Date.now().toString() + "1",
          type: "a" as const,
          text: "I'm sorry, I have no more time for these questions. Please leave.",
        },
      ]);
      setForceClosed(true);
      setFinished(true);
      addNote(
        `Interview with ${interview.employeeName} terminated early due to zero patience.`,
      );
      return;
    }

    if (option.nextId) {
      setHistory(newHistory);
      setCurrentNodeId(option.nextId);
    } else {
      setFinished(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-yellow-400/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl bg-white comic-border comic-shadow flex flex-col h-[85vh] font-sans relative overflow-hidden transform rotate-1">
        <div className="absolute top-0 left-0 p-8 opacity-10 pointer-events-none">
          <Fingerprint className="w-64 h-64 text-red-600" />
        </div>

        {/* Header */}
        <div className="flex justify-between items-center px-8 py-5 border-b-[3px] border-black bg-cyan-400 relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white comic-border shadow-[2px_2px_0_0_#000] animate-pulse">
              <Users className="w-6 h-6 text-black" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-3xl font-comic text-black tracking-widest uppercase">
                  {interview.employeeName}
                </h2>
                <span className="px-2 py-0.5 bg-yellow-400 text-black text-xs font-bold uppercase tracking-widest comic-border shadow-[2px_2px_0_0_#000]">
                  Target Secured
                </span>
              </div>
              <p className="text-sm font-comic text-black uppercase tracking-widest bg-white inline-block px-2 border-2 border-black">
                {interview.role}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-comic text-black uppercase tracking-widest mb-1 bg-white px-2 border-2 border-black">
              Session ID
            </div>
            <div className="text-black font-bold text-xl font-comic">
              INT-{Math.floor(Math.random() * 10000)}
            </div>
          </div>
        </div>

        {/* Chat History */}
        <div className="flex-1 p-8 overflow-y-auto bg-white space-y-8 relative z-10" style={{ backgroundImage: 'radial-gradient(circle, #e5e7eb 2px, transparent 2px)', backgroundSize: '16px 16px' }}>
          {history.map((entry, idx) => (
            <SpeechBubble
              key={idx}
              text={entry.text}
              direction={entry.type === "q" ? "right" : "left"}
              speakerName={entry.type === "q" ? "You" : interview.employeeName}
            />
          ))}

          {/* Current Node */}
          {!finished && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <SpeechBubble
                text={currentNode.text}
                direction="left"
                speakerName={interview.employeeName}
              />
            </div>
          )}

          {finished && !forceClosed && (
            <div className="flex justify-center p-12 animate-in zoom-in duration-500">
              <div className="text-center bg-cyan-400 comic-border comic-shadow-sm p-8">
                <CheckCircle className="w-16 h-16 text-black mx-auto mb-6 bg-white rounded-full p-2 border-2 border-black shadow-[2px_2px_0_0_#000]" />
                <h3 className="text-4xl font-comic text-black mb-3 tracking-widest uppercase">
                  Interrogation Complete
                </h3>
                <p className="text-black font-bold text-lg font-comic bg-white px-2 border-2 border-black inline-block">
                  Target statements captured and logged to Evidence Bag.
                </p>
              </div>
            </div>
          )}

          {finished && forceClosed && (
            <div className="flex justify-center p-12 animate-in zoom-in duration-500">
              <div className="text-center bg-red-500 comic-border comic-shadow-sm p-8">
                <AlertTriangle className="w-16 h-16 text-black mx-auto mb-6 bg-white rounded-full p-2 border-2 border-black shadow-[2px_2px_0_0_#000]" />
                <h3 className="text-4xl font-comic text-black mb-3 tracking-widest uppercase">
                  Interview Terminated
                </h3>
                <p className="text-black font-bold text-lg font-comic bg-white px-2 border-2 border-black inline-block">
                  Target ran out of patience. You have been locked out of
                  further evidence.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Options */}
        <div className="p-8 bg-white border-t-[3px] border-black relative z-10 comic-shadow-sm">
          {!finished ? (
            <div className="space-y-4">
              <p className="text-sm font-comic text-black uppercase tracking-widest mb-3 flex items-center gap-2 bg-yellow-400 inline-block px-3 py-1 comic-border">
                <span className="w-3 h-3 bg-red-500 comic-border animate-pulse inline-block"></span>
                Select Inquiry Vector
              </p>
              <div className="grid gap-4">
                {currentNode.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(option)}
                    className="w-full text-left p-5 bg-white comic-border comic-shadow-sm hover:bg-cyan-100 hover:translate-x-1 hover:-translate-y-1 transition-transform text-black flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 comic-border flex items-center justify-center shrink-0 bg-yellow-400 group-hover:bg-white transition-colors">
                        <span className="text-sm font-comic text-black">
                          {idx + 1}
                        </span>
                      </div>
                      <span className="text-xl font-comic leading-snug">
                        {option.text}
                      </span>
                    </div>
                    {option.action ? (
                      <AlertTriangle
                        className={`w-6 h-6 shrink-0 ${option.action === "conformity" ? "text-cyan-500" : "text-red-500"}`}
                      />
                    ) : (
                      <ChevronRight className="w-6 h-6 text-black shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              onClick={onComplete}
              className="w-full py-5 comic-button bg-red-500 text-white font-comic text-2xl uppercase tracking-widest"
            >
              Terminate Session
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
