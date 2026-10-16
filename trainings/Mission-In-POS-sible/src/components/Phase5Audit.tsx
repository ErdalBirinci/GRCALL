import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardCheck, CheckCircle2, AlertCircle, ChevronRight } from 'lucide-react';
import { useToast } from '../lib/ToastContext';
import { SAQType, filterRequirements } from '../lib/pciDb';
import { GameState } from '../App';

interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  req: string;
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: "I see you review logs. How often must critical security logs be reviewed according to Requirement 10?",
    options: [
      "Weekly, during the security team sync.",
      "Monthly, as part of the compliance review.",
      "Daily.",
      "Only when an alert is triggered."
    ],
    correctIndex: 2,
    req: 'Req 10.4.1',
    explanation: 'PCI DSS requires daily review of all security events, logs of all system components that store, process, or transmit CHD and/or SAD, critical system components, and servers performing security functions.'
  },
  {
    id: 'q2',
    text: "For general user accounts, what is the minimum password length mandated by PCI DSS v4.0?",
    options: [
      "7 characters.",
      "8 characters.",
      "12 characters (or equivalent strength).",
      "15 characters."
    ],
    correctIndex: 2,
    req: 'Req 8.3.6',
    explanation: 'PCI DSS v4.0 increased the minimum password length requirement from 8 to 12 characters.'
  },
  {
    id: 'q3',
    text: "How often are you required to run internal and external network vulnerability scans?",
    options: [
      "At least quarterly, and after any significant change in the network.",
      "Annually, before the QSA audit.",
      "Monthly.",
      "Only after a breach has occurred."
    ],
    correctIndex: 0,
    req: 'Req 11.3',
    explanation: 'Vulnerability scans must be performed at least quarterly and after any significant changes to the environment.'
  },
  {
    id: 'q4',
    text: "Regarding vendor-supplied default passwords, when must they be changed?",
    options: [
      "During the next scheduled maintenance window.",
      "Before installing a system on the network.",
      "Only if the system is public-facing.",
      "Within 30 days of installation."
    ],
    correctIndex: 1,
    req: 'Req 2.1',
    explanation: 'Always change vendor-supplied defaults and remove unnecessary default accounts BEFORE installing a system on the network.'
  },
  {
    id: 'q5',
    text: "What is the requirement regarding the storage of Sensitive Authentication Data (SAD) like CVV or PIN blocks?",
    options: [
      "It must be encrypted using AES-256.",
      "It must be hashed using SHA-256.",
      "It can be stored in plaintext if the database is isolated.",
      "It must NEVER be stored after authorization, even if encrypted."
    ],
    correctIndex: 3,
    req: 'Req 3.2',
    explanation: 'SAD (Full track data, CAV2/CVC2/CVV2/CID, PINs/PIN blocks) must never be stored after authorization.'
  },
  {
    id: 'q6',
    text: "How frequently must you review firewall and router rule sets?",
    options: [
      "At least every six months.",
      "Annually.",
      "Every 90 days.",
      "Monthly."
    ],
    correctIndex: 0,
    req: 'Req 1.1.7',
    explanation: 'Requirement 1.1.7 mandates that firewall and router rule sets are reviewed at least every six months.'
  },
  {
    id: 'q7',
    text: "What protection is required for public-facing web applications?",
    options: [
      "Only a network firewall is needed.",
      "Continually evaluating vulnerabilities or using an automated technical solution like a Web Application Firewall (WAF).",
      "Manual code review every two years.",
      "Restricting access via VPN."
    ],
    correctIndex: 1,
    req: 'Req 6.4',
    explanation: 'Public-facing web applications must be protected against known attacks, either via continual vulnerability assessment or an automated technical solution (like a WAF) that detects and prevents web-based attacks.'
  },
  {
    id: 'q8',
    text: "What is the definition of the Cardholder Data Environment (CDE)?",
    options: [
      "The entire corporate network.",
      "Only the database that stores PAN.",
      "The people, processes, and technologies that store, process, or transmit cardholder data or SAD, including connected system components.",
      "Only the public-facing web servers."
    ],
    correctIndex: 2,
    req: 'CDE Scope',
    explanation: 'The CDE encompasses all elements that interact with or are connected to the systems handling cardholder data.'
  }
];

export function Phase5Audit({ gameState, onComplete }: { gameState: GameState, onComplete: (score: number) => void }) {
  const saqType = gameState.saqType!;
  const activeQuestions = React.useMemo(() => filterRequirements(saqType, QUESTIONS, 'questions'), [saqType]);

  const [introStep, setIntroStep] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [auditLog, setAuditLog] = useState<{ q: number, correct: boolean }[]>([]);
  const { addToast } = useToast();

  const currentQuestion = activeQuestions[currentQuestionIndex];

  const introMessages = [
    "Hello there. I'm Sarah Jenkins, your Lead QSA Auditor for this assessment.",
    `I see you're aiming for SAQ ${saqType} compliance. That tells me a lot about your environment.`,
    `Reviewing your financials... you have $${gameState.budget.toLocaleString()} remaining. ${gameState.budget > 100000 ? 'Quite frugal. I hope you didn\'t cut corners on security.' : 'You spent heavily to secure the perimeter. Let\'s see if it paid off.'}`,
    `Your preliminary compliance score is sitting at ${gameState.complianceScore} points. Not bad for the implementation phase.`,
    "Now, the true test. I'm going to ask you a series of questions. Your answers will determine if you truly understand PCI DSS v4.0."
  ];

  const advanceIntro = () => {
    if (introStep < introMessages.length - 1) {
      setIntroStep(prev => prev + 1);
    } else {
      setShowQuiz(true);
    }
  };

  const handleSelect = (index: number) => {
    if (hasAnswered) return;
    setSelectedOption(index);
    setHasAnswered(true);

    const isCorrect = index === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore(prev => prev + 5);
      addToast("Correct! Answer meets requirements.");
    }
    setAuditLog(prev => [...prev, { q: currentQuestionIndex + 1, correct: isCorrect }]);
  };

  const handleNext = () => {
    if (currentQuestionIndex < activeQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_#000] text-center">
        <div className="w-24 h-24 bg-green-400 border-4 border-black text-black rounded-full flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#000]">
          <ClipboardCheck size={48} strokeWidth={3} />
        </div>
        <h2 className="text-5xl font-black text-black mb-4 uppercase tracking-widest">Audit Complete!</h2>
        <p className="text-slate-600 font-bold mb-12 max-w-lg text-xl">
          You've navigated the complexities of PCI DSS v4.0. The QSA has concluded their interview.
        </p>

        <div className="flex items-center gap-8 mb-16">
          <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-[4px_4px_0px_0px_#000] border-4 border-black">
            <span className="text-lg font-bold text-slate-500 uppercase tracking-wider mb-2">Interview Score</span>
            <span className="text-5xl font-black text-cyan-500">{score} / {activeQuestions.length * 5}</span>
          </div>
          <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-[4px_4px_0px_0px_#000] border-4 border-black">
            <span className="text-lg font-bold text-slate-500 uppercase tracking-wider mb-2">Correct Answers</span>
            <span className="text-5xl font-black text-green-500">{auditLog.filter(l => l.correct).length} / {activeQuestions.length}</span>
          </div>
        </div>

        <button 
          onClick={() => onComplete(score)} 
          className="px-10 py-5 bg-yellow-400 hover:bg-yellow-300 text-black border-4 border-black rounded-xl font-black shadow-[6px_6px_0px_0px_#000] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all uppercase tracking-widest text-2xl"
        >
          View Final Report
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden bg-white border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_#000]">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b-4 border-black flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 bg-pink-300 border-4 border-black rounded-full shadow-[4px_4px_0px_0px_#000] flex items-center justify-center overflow-hidden text-3xl">
              👩‍💼
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 border-4 border-black rounded-full shadow-[2px_2px_0px_0px_#000]"></div>
          </div>
          <div>
            <h3 className="font-black text-2xl text-black leading-tight uppercase tracking-wider">Sarah Jenkins</h3>
            <p className="text-sm font-bold text-pink-600 uppercase tracking-widest mt-1">Lead QSA Auditor</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-slate-100 p-3 rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_#000]">
          {activeQuestions.map((_, idx) => (
            <div 
              key={idx} 
              className={`w-4 h-4 rounded-full border-2 border-black transition-colors ${
                idx < currentQuestionIndex ? 'bg-green-400' : 
                idx === currentQuestionIndex ? 'bg-cyan-400' : 
                'bg-white'
              }`}
            />
          ))}
          <span className="ml-3 text-lg font-black text-black">Q{currentQuestionIndex + 1}/{activeQuestions.length}</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 flex flex-col items-center justify-center max-w-4xl mx-auto w-full pb-20">
        {!showQuiz ? (
          <AnimatePresence mode="wait">
            <motion.div 
              key={introStep}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex flex-col items-center text-center gap-8 max-w-2xl"
            >
              <div className="relative bg-white p-8 rounded-3xl shadow-[8px_8px_0px_0px_#000] border-4 border-black">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-white border-t-4 border-l-4 border-black transform rotate-45"></div>
                <p className="text-2xl font-bold text-black leading-relaxed italic">
                  "{introMessages[introStep]}"
                </p>
              </div>
              <button 
                onClick={advanceIntro}
                className="px-10 py-4 bg-cyan-400 text-black border-4 border-black rounded-xl font-black shadow-[6px_6px_0px_0px_#000] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all uppercase tracking-widest flex items-center gap-3 text-xl"
              >
                {introStep < introMessages.length - 1 ? 'Continue' : 'Start Audit'} <ChevronRight size={24} strokeWidth={3} />
              </button>
            </motion.div>
          </AnimatePresence>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full flex flex-col gap-8"
          >
            {/* Dialogue Bubble */}
            <div className="relative bg-white p-8 rounded-3xl rounded-tl-none shadow-[6px_6px_0px_0px_#000] border-4 border-black ml-4 mt-6">
              <div className="absolute -top-[4px] -left-6 w-6 h-6 bg-white border-l-4 border-t-4 border-black transform -skew-x-[30deg]"></div>
              <p className="text-2xl font-bold text-black leading-relaxed">
                "{currentQuestion.text}"
              </p>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-4">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                
                let btnClass = "bg-white border-black text-black hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_0px_#000]";
                let icon = <div className="w-8 h-8 rounded-full border-4 border-black shrink-0" />;

                if (hasAnswered) {
                  if (isCorrect) {
                    btnClass = "bg-green-400 border-black text-black shadow-[4px_4px_0px_0px_#000]";
                    icon = <CheckCircle2 className="text-black shrink-0" size={32} strokeWidth={3} />;
                  } else if (isSelected) {
                    btnClass = "bg-rose-400 border-black text-black shadow-[4px_4px_0px_0px_#000]";
                    icon = <AlertCircle className="text-black shrink-0" size={32} strokeWidth={3} />;
                  } else {
                    btnClass = "bg-slate-200 border-black text-slate-500 opacity-60";
                  }
                } else if (isSelected) {
                  btnClass = "bg-cyan-400 border-black text-black shadow-[4px_4px_0px_0px_#000]";
                  icon = <div className="w-8 h-8 rounded-full border-4 border-black bg-black shrink-0 flex items-center justify-center"><div className="w-3 h-3 bg-white rounded-full"/></div>;
                }

                return (
                  <button 
                    key={idx}
                    disabled={hasAnswered}
                    onClick={() => handleSelect(idx)}
                    className={`flex items-center gap-4 p-5 rounded-2xl border-4 text-left font-bold transition-all text-xl ${btnClass}`}
                  >
                    {icon}
                    <span className="flex-1 leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Feedback & Next Button */}
            <AnimatePresence>
              {hasAnswered && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-black p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-[8px_8px_0px_0px_#000] border-4 border-black mt-4"
                >
                  <div className="flex-1 text-white">
                    <div className="flex items-center gap-4 mb-3 relative">
                      {selectedOption === currentQuestion.correctIndex && (
                         <div className="absolute -top-12 -left-4 text-4xl font-black text-yellow-400 rotate-[-15deg] drop-shadow-[0_4px_4px_rgba(0,0,0,1)] tracking-widest" style={{ WebkitTextStroke: '2px black' }}>
                           BAM!
                         </div>
                      )}
                      {selectedOption !== currentQuestion.correctIndex && (
                         <div className="absolute -top-12 -left-4 text-4xl font-black text-rose-500 rotate-[-15deg] drop-shadow-[0_4px_4px_rgba(0,0,0,1)] tracking-widest" style={{ WebkitTextStroke: '2px black' }}>
                           POW!
                         </div>
                      )}
                      <span className={`text-xl font-black uppercase tracking-wider ${selectedOption === currentQuestion.correctIndex ? 'text-green-400' : 'text-rose-500'} ml-16`}>
                        {selectedOption === currentQuestion.correctIndex ? 'Correct' : 'Corrective Action Plan Required'}
                      </span>
                      <span className="px-3 py-1 bg-white rounded-lg text-sm font-black text-black border-2 border-black uppercase shadow-[2px_2px_0px_0px_#000]">{currentQuestion.req}</span>
                    </div>
                    <p className="text-lg font-bold text-slate-300 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>

                  <button 
                    onClick={handleNext}
                    className="shrink-0 flex items-center justify-center gap-3 px-8 py-4 bg-yellow-400 text-black border-4 border-black rounded-xl font-black transition-transform active:shadow-none active:translate-y-1 active:translate-x-1 shadow-[4px_4px_0px_0px_#000] text-xl uppercase tracking-wider"
                  >
                    Next Question <ChevronRight size={24} strokeWidth={3} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </AnimatePresence>
        )}
      </div>
    </div>
  );
}
