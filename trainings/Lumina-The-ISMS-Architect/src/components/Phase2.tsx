import React, { useState, useEffect } from 'react';
import { User, CheckCircle2, AlertTriangle, ArrowRight, MessageSquare, Briefcase, Zap, Flame } from 'lucide-react';

interface Option {
  text: string;
  isCorrect: boolean;
  isJargon: boolean;
  feedback: string;
}

interface DialogueNode {
  id: string;
  character: string;
  role: string;
  avatarBg: string;
  avatarText: string;
  text: string;
  options: Option[];
}

const ALL_DIALOGUES: DialogueNode[] = [
  {
    id: 'marketing',
    character: 'Sarah Lin',
    role: 'Marketing Director',
    avatarBg: 'bg-rose-400',
    avatarText: 'text-black',
    text: "We need to launch this new generative AI campaign fast! Security can't slow us down. What's the real business value of this ISMS framework?",
    options: [
      {
        text: "It establishes 'Continuous Threat Exposure Management' across all edge nodes to prevent zero-day lateral movement.",
        isCorrect: false,
        isJargon: true,
        feedback: "KAPOW! Too much technical jargon! Sarah looks confused. Governance requires clear business communication."
      },
      {
        text: "The ISMS provides a framework to manage information risks systematically, building customer trust while enabling secure innovation.",
        isCorrect: true,
        isJargon: false,
        feedback: "BAM! Perfect answer! You explained security using clear business value, aligning with ISO 27001 leadership context."
      },
      {
        text: "It's a mandatory compliance checklist we have to do so we don't get fined by the regulators.",
        isCorrect: false,
        isJargon: false,
        feedback: "OUCH! An ISMS is about continuous improvement and risk management, not just a compliance checklist."
      }
    ]
  },
  {
    id: 'devops',
    character: 'David Vance',
    role: 'Lead DevOps Architect',
    avatarBg: 'bg-cyan-300',
    avatarText: 'text-black',
    text: "I've automated our entire CI/CD pipeline using infrastructure-as-code. We don't need written policy documents, the code is the policy. Why ISO 27001?",
    options: [
      {
        text: "Because Top Management needs assurance. Automation is great, but we need governance, leadership commitment, and defined objectives.",
        isCorrect: true,
        isJargon: false,
        feedback: "BOOM! Excellent! ISO 27001 emphasizes Top Management commitment and governance, which pure code cannot provide on its own."
      },
      {
        text: "We need to integrate SAST and DAST into the pipeline to prevent XSS and SQLi vulnerabilities.",
        isCorrect: false,
        isJargon: true,
        feedback: "ZAP! That's a technical detail, not the governance reason behind ISO 27000. Keep it strategic!"
      },
      {
        text: "Because the auditors need to read documents, not code.",
        isCorrect: false,
        isJargon: false,
        feedback: "NOPE! While auditors do need evidence, ISO 27000 isn't just about satisfying auditors—it's about managing risk."
      }
    ]
  },
  {
    id: 'hr',
    character: 'Priya Sharma',
    role: 'VP of Human Capital',
    avatarBg: 'bg-emerald-300',
    avatarText: 'text-black',
    text: "Employees complain about mandatory long security training sessions. How do we fix this culture issue without failing compliance?",
    options: [
      {
        text: "We implement a Zero-Trust Architecture with biometric MFA so we don't have to rely on user behavior.",
        isCorrect: false,
        isJargon: true,
        feedback: "WHAM! Zero-Trust is good, but ISO 27000 requires awareness and competence. You can't tech your way out of culture."
      },
      {
        text: "Just make the training mandatory and penalize those who don't complete it.",
        isCorrect: false,
        isJargon: false,
        feedback: "CRASH! Punitive measures don't build a positive security culture. ISO 27000 encourages continuous awareness."
      },
      {
        text: "We should focus on 'Awareness and Competence' through continuous, relevant micro-learning that fits their daily workflow.",
        isCorrect: true,
        isJargon: false,
        feedback: "SPOT ON! ISO 27001 Clause 7.3 focuses on true competence and awareness rather than ticking a box."
      }
    ]
  },
  {
    id: 'cfo',
    character: 'Michael Sterling',
    role: 'Chief Financial Officer',
    avatarBg: 'bg-amber-300',
    avatarText: 'text-black',
    text: "I see the budget request for continuous monitoring. Can't we just buy a high-end firewall and consider the project completed?",
    options: [
      {
        text: "An ISMS requires 'Continuous Improvement'. Risks evolve, so our management system must constantly evaluate and adapt.",
        isCorrect: true,
        isJargon: false,
        feedback: "BINGO! Continuous improvement (Clause 10) is at the core of an ISO 27001 ISMS."
      },
      {
        text: "A firewall only provides perimeter defense. We need an XDR platform with behavioral analytics to detect anomalous payloads.",
        isCorrect: false,
        isJargon: true,
        feedback: "BLAST! Too technical for the CFO! Focus on governance principles rather than security acronyms."
      },
      {
        text: "Yes, actually a next-gen firewall is enough for certification.",
        isCorrect: false,
        isJargon: false,
        feedback: "WRONG! Technology alone does not constitute an ISMS or fulfill ISO 27001 requirements."
      }
    ]
  }
];

interface Phase2Props {
  onComplete: () => void;
  onCorrect: () => void;
  onJargon: () => void;
  onIncorrect: () => void;
  onLogAction?: (action: string, feedback: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export function Phase2({ onComplete, onCorrect, onJargon, onIncorrect, onLogAction }: Phase2Props) {
  const [activeDialogues, setActiveDialogues] = useState<DialogueNode[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  useEffect(() => {
    const shuffled = [...ALL_DIALOGUES].sort(() => 0.5 - Math.random());
    setActiveDialogues(shuffled.slice(0, 4));
  }, []);
  
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  if (activeDialogues.length === 0) return null;
  const currentDialogue = activeDialogues[currentIndex];

  const handleSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedOption(index);
    setShowFeedback(true);
    
    const option = currentDialogue.options[index];
    if (option.isCorrect) {
      onCorrect();
      onLogAction?.(`Aligned with ${currentDialogue.character}`, option.feedback, 'success');
    } else if (option.isJargon) {
      onJargon();
      onLogAction?.(`Jargon Warning (${currentDialogue.character})`, option.feedback, 'warning');
    } else {
      onIncorrect();
      onLogAction?.(`Misaligned Response (${currentDialogue.character})`, option.feedback, 'error');
    }
  };

  const nextDialogue = () => {
    if (currentIndex < activeDialogues.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      onComplete();
    }
  };

  return (
    <div className="w-full h-full flex flex-col animate-in fade-in duration-300 max-w-4xl mx-auto" role="region" aria-label="Phase 2: Stakeholder Alignment">
      
      {/* Main Dialogue Panel */}
      <div className="flex-1 bg-white comic-panel flex flex-col justify-between p-4 md:p-6 overflow-y-auto">
        
        {/* Character Card + Speech Bubble */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 mb-4">
          <div className="flex flex-col items-center shrink-0">
            <div className={`w-20 h-20 rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_#000] flex items-center justify-center ${currentDialogue.avatarBg} ${currentDialogue.avatarText}`}>
              <User size={40} className="text-black" />
            </div>
            <div className="text-center mt-2 bg-yellow-300 border-2 border-black px-2 py-0.5 rounded shadow-[2px_2px_0px_0px_#000]">
              <h3 className="font-bangers text-base text-black">{currentDialogue.character}</h3>
              <p className="text-[10px] font-bold text-black uppercase">{currentDialogue.role}</p>
            </div>
          </div>

          <div className="flex-1 speech-bubble p-4 md:p-6 my-2">
            <span className="font-bangers text-xs bg-yellow-300 border border-black px-2 py-0.5 rounded uppercase mb-2 inline-block">
              EXECUTIVE QUESTION #{currentIndex + 1}
            </span>
            <p className="font-bold text-sm md:text-base text-black leading-relaxed">
              "{currentDialogue.text}"
            </p>
          </div>
        </div>

        {/* Response Options */}
        <div className="flex flex-col gap-2.5 my-2" role="group" aria-label="Response Options">
          {currentDialogue.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            let buttonStyle = "bg-white border-2 border-black text-black hover:bg-yellow-200 comic-button";
            
            if (showFeedback) {
              if (isSelected) {
                buttonStyle = option.isCorrect 
                  ? "bg-emerald-300 border-black text-black shadow-[4px_4px_0px_0px_#000]" 
                  : option.isJargon 
                  ? "bg-amber-300 border-black text-black shadow-[4px_4px_0px_0px_#000]"
                  : "bg-rose-400 border-black text-black shadow-[4px_4px_0px_0px_#000]";
              } else if (option.isCorrect) {
                buttonStyle = "bg-emerald-200 border-black text-black opacity-80";
              } else {
                buttonStyle = "bg-slate-100 border-black text-black opacity-40";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={showFeedback}
                aria-pressed={isSelected}
                className={`p-3 md:p-4 rounded-xl text-left font-bold transition-all text-xs md:text-sm flex items-center justify-between ${buttonStyle}`}
              >
                <span className="flex-1 pr-3">{option.text}</span>
                {showFeedback && isSelected && option.isCorrect && <CheckCircle2 className="text-black shrink-0" size={20} />}
                {showFeedback && isSelected && !option.isCorrect && <AlertTriangle className="text-rose-600 shrink-0" size={20} />}
              </button>
            );
          })}
        </div>

        {/* Feedback Banner */}
        {showFeedback && (
          <div role="alert" aria-live="assertive" className={`mt-3 p-4 rounded-xl comic-panel-sm animate-in fade-in ${
            currentDialogue.options[selectedOption!].isCorrect 
              ? 'bg-emerald-300' 
              : currentDialogue.options[selectedOption!].isJargon 
                ? 'bg-amber-300'
                : 'bg-rose-400'
          }`}>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div className="flex-1">
                <h4 className="font-bangers text-lg text-black uppercase tracking-wide">
                  {currentDialogue.options[selectedOption!].isCorrect ? 'SUPERHERO ALIGNMENT!' : 'COMMUNICATION MISTAKE!'}
                </h4>
                <p className="text-xs font-bold text-black leading-tight">
                  {currentDialogue.options[selectedOption!].feedback}
                </p>
              </div>
              <button 
                onClick={nextDialogue}
                className="bg-yellow-300 hover:bg-yellow-400 text-black font-bangers text-base px-4 py-2 rounded-xl comic-button flex items-center gap-2 shrink-0"
              >
                <span>{currentIndex < activeDialogues.length - 1 ? 'NEXT STAKEHOLDER' : 'FINISH ACT 2'}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
