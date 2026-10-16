import React, { useState, useEffect } from "react";
import { AlertTriangle, ShieldAlert } from "lucide-react";
import { useGameContext } from "../GameContext";
import { playSound } from "../utils/audio";
import SpeechBubble from "./SpeechBubble";

interface EventOption {
  text: string;
  action: "none" | "conformity" | "minorNC" | "majorNC";
}

interface Event {
  id: string;
  title: string;
  description: string;
  options: EventOption[];
  correctAction: string;
  correctClause?: string;
  feedback: string;
}

interface RandomEventTriggerProps {
  event: Event;
  onComplete: () => void;
}

export default function RandomEventTrigger({
  event,
  onComplete,
}: RandomEventTriggerProps) {
  const { addEvidence, addNote } = useGameContext();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  useEffect(() => {
    playSound("alert");
  }, [event.id]);

  const handleAction = (option: EventOption) => {
    setSelectedAction(option.action);

    // Add to evidence bag instead of directly scoring
    addEvidence({
      title: `Incident: ${event.title}`,
      description: event.description,
      type: "observation",
      sourceId: event.id,
      correctClause: event.correctClause,
      correctSeverity: event.correctAction as any,
    });

    addNote(`Witnessed Incident: ${event.title}. Added to Evidence Bag.`);
    setFeedback(
      event.feedback +
        " (Added to Evidence Bag. Use the NC Writer to formally file this finding.)",
    );
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-yellow-400/80 backdrop-blur-sm p-4 ${event.correctAction === "majorNC" ? "animate-shake" : ""}`}
    >
      <div className="w-full max-w-2xl bg-white comic-border comic-shadow overflow-hidden font-sans relative transform -rotate-1">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <ShieldAlert className="w-64 h-64 text-red-600" />
        </div>

        {/* Header */}
        <div className="bg-red-500 border-b-[3px] border-black px-6 py-4 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white comic-border shadow-[2px_2px_0_0_#000] animate-pulse">
              <ShieldAlert className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-2xl font-comic text-white uppercase tracking-widest">
                Security Incident Detected
              </h2>
            </div>
          </div>
          <span className="text-sm font-comic font-bold text-black bg-yellow-400 px-3 py-1 comic-border shadow-[2px_2px_0_0_#000]">
            LIVE EVENT
          </span>
        </div>

        {/* Content */}
        <div className="p-8 relative z-10 bg-white" style={{ backgroundImage: 'radial-gradient(circle, #fecaca 2px, transparent 2px)', backgroundSize: '16px 16px' }}>
          <h3 className="text-4xl font-comic text-black mb-4 tracking-widest uppercase bg-white inline-block px-2 comic-border shadow-[2px_2px_0_0_#000]">{event.title}</h3>

          <div className="bg-yellow-100 comic-border p-6 mb-8 comic-shadow-sm">
            <p className="text-black font-comic text-xl leading-relaxed whitespace-pre-wrap">
              {event.description}
            </p>
          </div>

          {!feedback ? (
            <div className="space-y-4">
              <p className="text-sm font-comic font-bold text-black uppercase tracking-widest mb-2 flex items-center gap-2 bg-white inline-block px-2 comic-border shadow-[2px_2px_0_0_#000]">
                <span className="w-3 h-3 bg-red-500 comic-border animate-pulse inline-block"></span>
                Awaiting Auditor Response
              </p>
              {event.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAction(opt)}
                  className="w-full text-left p-4 bg-white comic-border comic-shadow-sm hover:bg-cyan-100 hover:translate-x-1 hover:-translate-y-1 transition-transform text-black flex items-center gap-4 group"
                >
                  <div className="w-8 h-8 comic-border bg-yellow-400 flex items-center justify-center group-hover:bg-white transition-colors shrink-0">
                    <span className="text-sm font-comic font-bold text-black">
                      {idx + 1}
                    </span>
                  </div>
                  <span className="text-xl font-comic leading-snug">{opt.text}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="mb-6">
              <SpeechBubble
                text={
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3 bg-white inline-flex px-3 py-1 comic-border shadow-[2px_2px_0_0_#000] w-max">
                      <AlertTriangle className="w-6 h-6 text-yellow-500" />
                      <h4 className="text-2xl font-comic text-black uppercase tracking-widest">
                        Action Recorded
                      </h4>
                    </div>
                    <p className="text-black font-comic text-xl leading-relaxed">
                      {feedback}
                    </p>
                  </div>
                }
                direction="left"
                speakerName="System"
              />
              <div className="mt-6">
                <button
                  onClick={onComplete}
                  className="w-full py-4 comic-button bg-red-500 hover:bg-red-400 text-white font-comic text-2xl uppercase tracking-widest"
                >
                  Resume Operations
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
