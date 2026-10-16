import React, { useState } from 'react';
import { ShieldAlert, Flame, ArrowLeft, CheckCircle2, AlertTriangle, RefreshCcw, Award } from 'lucide-react';
import { UserProfile } from '../types';
import { soundFX } from '../utils/sound';
import confetti from 'canvas-confetti';

interface IncidentGameProps {
  user: UserProfile;
  onBack: () => void;
  onAddXp: (xp: number) => void;
}

interface IncidentStep {
  id: number;
  title: string;
  situation: string;
  options: {
    id: string;
    text: string;
    isBest: boolean;
    feedback: string;
  }[];
}

const INCIDENT_STEPS: IncidentStep[] = [
  {
    id: 1,
    title: "Step 1: The Ransomware Discovery",
    situation: "Friday, 8:15 PM. IT alerts you that encrypted files and a ransom note demanding 50 Bitcoins have appeared on SambaCorp's primary customer database server.",
    options: [
      {
        id: "a",
        text: "Immediately pay the ransom in Bitcoin using corporate funds to unlock the server quietly.",
        isBest: false,
        feedback: "Bad move! Paying cybercriminals violates security governance, encourages further attacks, and does not guarantee data recovery or prevent ANPD fines for weak security."
      },
      {
        id: "b",
        text: "Isolate the infected servers from the network immediately, preserve forensic logs, and activate the Incident Response Team.",
        isBest: true,
        feedback: "Spot on! Isolating the network prevents lateral movement while preserving critical forensic logs for the ANPD investigation."
      },
      {
        id: "c",
        text: "Turn off all office lights and pretend nothing happened until Monday morning.",
        isBest: false,
        feedback: "Catastrophic! Ignoring a ransomware attack exacerbates data exfiltration and violates LGPD security and prevention principles."
      }
    ]
  },
  {
    id: 2,
    title: "Step 2: Assessing Scope & Data Exfiltration",
    situation: "Forensics reveal attackers exfiltrated a backup archive containing 200,000 customer emails, hashed passwords, and phone numbers.",
    options: [
      {
        id: "a",
        text: "Delete the forensic logs so nobody ever finds out about the data leak.",
        isBest: false,
        feedback: "Illegal and unethical! Cover-ups lead to maximum criminal liability and severe ANPD obstruction penalties."
      },
      {
        id: "b",
        text: "Conduct a rapid Data Protection Impact & Risk Assessment to determine if the breach creates relevant risk to data subjects.",
        isBest: true,
        feedback: "Correct! Assessing risk is vital under LGPD Article 48 to determine whether mandatory external notifications are triggered."
      }
    ]
  },
  {
    id: 3,
    title: "Step 3: Notifying the ANPD",
    situation: "The risk assessment confirms customer personal data was compromised. When and how should the ANPD be notified?",
    options: [
      {
        id: "a",
        text: "Notify the ANPD within a reasonable time, providing details on nature of data, affected subjects, security measures used, and risks.",
        isBest: true,
        feedback: "Spot on! Article 48 mandates timely notification to the national authority with detailed security and risk disclosures."
      },
      {
        id: "b",
        text: "Wait 3 years and hope the ANPD forgets to check our servers.",
        isBest: false,
        feedback: "Incorrect. Delaying or failing to notify the ANPD invites maximum fines of up to 2% of gross revenue."
      }
    ]
  },
  {
    id: 4,
    title: "Step 4: Informing the Data Subjects (Titulares)",
    situation: "Should SambaCorp notify the 200,000 affected customers whose data was leaked?",
    options: [
      {
        id: "a",
        text: "Yes, notify affected individuals in a transparent manner, advising them to reset passwords and watch out for phishing.",
        isBest: true,
        feedback: "Correct! Transparency and timely citizen notification protect consumers and comply with LGPD Article 48 mandates."
      },
      {
        id: "b",
        text: "No, send them promotional discount codes instead to distract them.",
        isBest: false,
        feedback: "Unethical and illegal! Distracting consumers from a data breach rather than warning them violates consumer trust and LGPD."
      }
    ]
  },
  {
    id: 5,
    title: "Step 5: Post-Incident Remediation & DPO Report",
    situation: "The crisis is stabilizing. What is your final recommendation as DPO to the Board of Directors?",
    options: [
      {
        id: "a",
        text: "Implement zero-trust architecture, multi-factor authentication everywhere, encryption at rest, and update our RIPD (DPIA).",
        isBest: true,
        feedback: "Brilliant! Upgrading security controls and documentation ensures resilience against future incidents."
      },
      {
        id: "b",
        text: "Fire the IT intern and change nothing else.",
        isBest: false,
        feedback: "Inadequate! Blaming individuals without fixing systemic vulnerabilities leaves the company exposed to repeat breaches."
      }
    ]
  }
];

export const IncidentGame: React.FC<IncidentGameProps> = ({ user, onBack, onAddXp }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<Record<number, string>>({});
  const [showFeedback, setShowFeedback] = useState<Record<number, boolean>>({});
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const step = INCIDENT_STEPS[currentStepIndex];
  const currentChoice = selectedChoices[step.id];

  const handleSelectOption = (optionId: string, isBest: boolean) => {
    if (currentChoice) return;
    setSelectedChoices(prev => ({ ...prev, [step.id]: optionId }));
    setShowFeedback(prev => ({ ...prev, [step.id]: true }));
    if (isBest) {
      soundFX.playCorrect();
      setScore(prev => prev + 30);
    } else {
      soundFX.playIncorrect();
    }
  };

  const handleNext = () => {
    soundFX.playClick();
    if (currentStepIndex < INCIDENT_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      setIsGameOver(true);
      const earned = score + 50;
      onAddXp(earned);
      soundFX.playTriumphant();
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 bg-white hover:bg-amber-100 text-black font-black px-4 py-2 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm uppercase cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 stroke-[3]" />
          <span>Exit Crisis Sim</span>
        </button>
        <span className="text-xs bg-rose-500 font-black text-white px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] uppercase flex items-center gap-1.5 animate-pulse">
          <Flame className="w-4 h-4" /> Crisis Management Simulation
        </span>
      </div>

      {!isGameOver ? (
        <div className="bg-white border-4 border-black rounded-2xl p-6 md:p-8 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-6 relative overflow-hidden">
          
          <div className="absolute top-0 right-0 bg-rose-500 text-white font-black px-4 py-1.5 border-b-3 border-l-3 border-black rounded-bl-xl text-xs uppercase">
            Step {currentStepIndex + 1} of {INCIDENT_STEPS.length}
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-black font-mono">{step.title}</h2>
            <div className="bg-rose-50 border-3 border-black rounded-xl p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
              <p className="text-base font-bold text-gray-900 leading-relaxed">{step.situation}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-black text-black uppercase">What is your DPO decision?</h3>
            {step.options.map(opt => {
              const answered = currentChoice !== undefined;
              const isSelected = currentChoice === opt.id;
              let btnStyle = 'bg-white hover:bg-amber-50 text-black';

              if (answered) {
                if (opt.isBest) {
                  btnStyle = 'bg-emerald-200 text-black font-black border-emerald-600';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-200 text-black font-black border-rose-600';
                } else {
                  btnStyle = 'bg-gray-100 text-gray-500 opacity-60';
                }
              }

              return (
                <button
                  key={opt.id}
                  disabled={answered}
                  onClick={() => handleSelectOption(opt.id, opt.isBest)}
                  className={`w-full text-left p-4 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] font-bold text-sm md:text-base transition-all flex items-start justify-between gap-4 cursor-pointer ${btnStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 bg-black text-yellow-300 rounded-lg flex items-center justify-center text-xs shrink-0 font-black">
                      {opt.id.toUpperCase()}
                    </span>
                    <span>{opt.text}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {currentChoice && (
            <div className={`p-4 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] ${
              step.options.find(o => o.id === currentChoice)?.isBest ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
            } space-y-3`}>
              <div className="font-black uppercase text-sm">
                {step.options.find(o => o.id === currentChoice)?.isBest ? '✅ Excellent DPO Decision' : '⚠️ Risky Incident Response'}
              </div>
              <p className="text-sm font-medium">
                {step.options.find(o => o.id === currentChoice)?.feedback}
              </p>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNext}
                  className="bg-yellow-400 hover:bg-yellow-300 text-black font-black px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] uppercase text-sm cursor-pointer"
                >
                  {currentStepIndex < INCIDENT_STEPS.length - 1 ? 'Next Crisis Step' : 'Finish Crisis Simulation'}
                </button>
              </div>
            </div>
          )}

        </div>
      ) : (
        /* Crisis Complete Summary */
        <div className="bg-yellow-100 border-4 border-black rounded-2xl p-8 shadow-[6px_6px_0_0_rgba(0,0,0,1)] text-center space-y-6">
          <div className="w-20 h-20 bg-yellow-400 border-4 border-black rounded-2xl mx-auto flex items-center justify-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] rotate-[-3deg]">
            <Award className="w-10 h-10 text-black" />
          </div>
          <div>
            <h3 className="text-3xl font-black text-black font-mono uppercase mb-2">Crisis Averted!</h3>
            <p className="text-gray-700 font-medium max-w-lg mx-auto">
              Outstanding leadership, {user.name}! You navigated the Friday night ransomware crisis like a seasoned DPO, avoiding catastrophic ANPD fines and safeguarding consumer data.
            </p>
            <div className="mt-4 inline-block bg-white border-3 border-black px-6 py-2 rounded-xl font-black text-xl shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
              Crisis Score: {score} XP Earned
            </div>
          </div>

          <button
            onClick={() => { soundFX.playClick(); onBack(); }}
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-black px-8 py-3.5 rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] uppercase tracking-wide inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Return to Hub</span>
          </button>
        </div>
      )}

    </div>
  );
};
