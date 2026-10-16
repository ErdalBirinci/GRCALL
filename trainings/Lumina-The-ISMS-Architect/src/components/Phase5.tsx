import React, { useState, useEffect } from 'react';
import { FileText, CheckCircle2, XCircle, User, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuditQuestion {
  id: number;
  question: string;
  template: string[];
  correctAnswers: string[];
  wordPool: string[];
}

const AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: 1,
    question: "How does the organization handle changes to the environment or new evolving threats?",
    template: ["We rely on", "BLANK", "to dynamically update our", "BLANK", "and ensure", "BLANK", "over time."],
    correctAnswers: ["Continuous Improvement", "Risk Assessment", "Digital Resilience"],
    wordPool: ["Continuous Improvement", "Risk Assessment", "Digital Resilience", "Firewalls", "Static Policies", "Compliance Checklists"]
  },
  {
    id: 2,
    question: "How do you address the risks introduced by external software vendors and APIs?",
    template: ["We evaluate the", "BLANK", "to maintain control over the", "BLANK", "and prevent", "BLANK", "."],
    correctAnswers: ["Organizational Context", "Supply Chain Integration", "Data Leakage"],
    wordPool: ["Organizational Context", "Supply Chain Integration", "Data Leakage", "Office Supplies", "Shadow IT", "Marketing Analytics"]
  },
  {
    id: 3,
    question: "What is your approach to granting employee access to sensitive data structures?",
    template: ["We enforce a", "BLANK", "posture using strict", "BLANK", "to prevent any", "BLANK", "."],
    correctAnswers: ["Zero-Trust Architecture", "Access Controls", "Confidentiality Breach"],
    wordPool: ["Zero-Trust Architecture", "Access Controls", "Confidentiality Breach", "Trust Everyone", "Open Network", "Physical Security"]
  },
  {
    id: 4,
    question: "How do you ensure the ISMS aligns with the company's business goals and objectives?",
    template: ["Through active", "BLANK", ", we ensure the ISMS supports the", "BLANK", "and manages", "BLANK", "effectively."],
    correctAnswers: ["Top Management Commitment", "Organizational Context", "Dynamic Risk Appetite"],
    wordPool: ["Top Management Commitment", "Organizational Context", "Dynamic Risk Appetite", "IT Department", "Siloed Functions", "Zero-Day Threats"]
  },
  {
    id: 5,
    question: "What happens when an employee identifies a potential phishing email in their inbox?",
    template: ["They demonstrate", "BLANK", "by reporting the", "BLANK", ", allowing for", "BLANK", "."],
    correctAnswers: ["Awareness and Competence", "Social Engineering", "Incident Response"],
    wordPool: ["Awareness and Competence", "Social Engineering", "Incident Response", "Ignorance", "Shadow IT", "Data Scraping"]
  }
];

interface Phase5Props {
  onComplete: () => void;
  onCorrect: () => void;
  onIncorrect: () => void;
  onLogAction?: (action: string, feedback: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export function Phase5({ onComplete, onCorrect, onIncorrect, onLogAction }: Phase5Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filledBlanks, setFilledBlanks] = useState<(string | null)[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const currentQ = AUDIT_QUESTIONS[currentIndex];

  useEffect(() => {
    if (currentQ) {
      const blanksCount = currentQ.template.filter(t => t === 'BLANK').length;
      setFilledBlanks(new Array(blanksCount).fill(null));
      setAvailableWords([...currentQ.wordPool].sort(() => Math.random() - 0.5));
    }
  }, [currentIndex, currentQ]);

  if (!currentQ) return null;

  const handleWordClick = (word: string) => {
    if (feedback) return;

    const firstEmptyIndex = filledBlanks.findIndex(b => b === null);
    if (firstEmptyIndex !== -1) {
      const newFilled = [...filledBlanks];
      newFilled[firstEmptyIndex] = word;
      setFilledBlanks(newFilled);
      setAvailableWords(prev => prev.filter(w => w !== word));
    }
  };

  const handleBlankClick = (index: number) => {
    if (feedback) return;

    const word = filledBlanks[index];
    if (word) {
      const newFilled = [...filledBlanks];
      newFilled[index] = null;
      setFilledBlanks(newFilled);
      setAvailableWords(prev => [...prev, word]);
    }
  };

  const handleSubmit = () => {
    if (filledBlanks.some(b => b === null)) {
      setFeedback({ type: 'error', message: 'Fill all blanks before submitting your statement!' });
      setTimeout(() => setFeedback(null), 2000);
      return;
    }

    const isCorrect = filledBlanks.every((word, idx) => word === currentQ.correctAnswers[idx]);
    
    if (isCorrect) {
      setFeedback({ type: 'success', message: 'KAPOW! The Lead Auditor accepted your compliant ISMS response!' });
      onCorrect();
      onLogAction?.(`Auditor Trial #${currentIndex + 1} Passed`, `Auditor accepted response statement with terms: ${filledBlanks.join(', ')}.`, 'success');
      setTimeout(() => {
        setFeedback(null);
        if (currentIndex < AUDIT_QUESTIONS.length - 1) {
          setCurrentIndex(currentIndex + 1);
        } else {
          onComplete();
        }
      }, 2000);
    } else {
      setFeedback({ type: 'error', message: 'AUDIT FINDING RAISED! Terminology does not match ISO 27000 standards.' });
      onIncorrect();
      onLogAction?.(`Audit Finding Raised`, `Auditor rejected terminology in trial #${currentIndex + 1}.`, 'error');
      setTimeout(() => setFeedback(null), 2000);
    }
  };

  return (
    <div className="w-full h-full flex flex-col animate-in fade-in duration-300 max-w-4xl mx-auto" role="region" aria-label="Phase 5: Auditor Trial">
      
      {/* Header */}
      <div className="w-full mb-4 flex justify-between items-center bg-yellow-300 comic-panel p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-500 text-yellow-300 rounded-xl border-2 border-black flex items-center justify-center shrink-0">
            <User size={22} className="text-yellow-300" />
          </div>
          <div>
            <h3 className="font-bangers text-xl text-black">EXTERNAL AUDITOR TRIAL</h3>
            <p className="text-xs font-bold text-black uppercase">Auditor Inquiry ({currentIndex + 1} of {AUDIT_QUESTIONS.length})</p>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 bg-white comic-panel flex flex-col relative overflow-hidden">
        
        {feedback && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-30 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`p-6 rounded-2xl comic-panel flex flex-col items-center text-center max-w-sm w-full ${
                feedback.type === 'success' ? 'bg-emerald-300 text-black' : 'bg-rose-400 text-black'
              }`}
            >
              <div className="w-14 h-14 rounded-2xl bg-white border-2 border-black flex items-center justify-center mb-3">
                {feedback.type === 'success' ? <CheckCircle2 size={32} className="text-emerald-600" /> : <XCircle size={32} className="text-rose-600" />}
              </div>
              <h4 className="font-bangers text-2xl uppercase mb-1">
                {feedback.type === 'success' ? 'EVIDENCE VERIFIED!' : 'AUDIT FINDING RAISED!'}
              </h4>
              <p className="text-xs font-bold leading-tight">{feedback.message}</p>
            </motion.div>
          </div>
        )}

        {/* Auditor Question Speech Bubble */}
        <div className="bg-cyan-200 border-b-4 border-black p-6">
          <div className="flex items-center gap-2 text-black font-bangers text-sm mb-1 uppercase">
            <HelpCircle size={18} />
            <span>EXTERNAL AUDITOR ASKS:</span>
          </div>
          <p className="font-bold text-base md:text-lg text-black leading-relaxed">
            "{currentQ.question}"
          </p>
        </div>

        {/* Response Builder */}
        <div className="p-6 flex-1 flex flex-col justify-between overflow-y-auto">
          <div>
            <h4 className="font-bangers text-base text-black uppercase tracking-wider mb-3">BUILD COMPLIANT ISMS RESPONSE STATEMENT:</h4>
            
            <div className="flex flex-wrap items-center gap-2 text-sm md:text-base text-black font-bold leading-loose p-5 bg-yellow-100 border-2 border-black rounded-2xl">
              {(() => {
                let blankIndex = 0;
                return currentQ.template.map((part, i) => {
                  if (part === 'BLANK') {
                    const currentBlankIndex = blankIndex;
                    const word = filledBlanks[currentBlankIndex];
                    blankIndex++;
                    
                    return (
                      <button
                        key={i}
                        onClick={() => handleBlankClick(currentBlankIndex)}
                        className={`inline-flex items-center justify-center px-3 py-1 rounded-xl border-2 border-black font-bangers text-base transition-all ${
                          word 
                            ? 'bg-rose-500 text-white shadow-[2px_2px_0px_0px_#000]' 
                            : 'bg-white text-black border-dashed hover:bg-yellow-200 min-w-[120px]'
                        }`}
                      >
                        {word || 'SELECT TERM'}
                      </button>
                    );
                  } else {
                    return <span key={i}>{part}</span>;
                  }
                });
              })()}
            </div>
          </div>

          {/* Term Pool */}
          <div className="pt-4 mt-4 border-t-2 border-black">
            <h4 className="font-bangers text-base text-black uppercase tracking-wider mb-2">ISMS TERMINOLOGY CHIPS:</h4>
            <div className="flex flex-wrap gap-2 mb-4">
              <AnimatePresence>
                {availableWords.map(word => (
                  <motion.button
                    key={word}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={() => handleWordClick(word)}
                    className="bg-yellow-300 hover:bg-yellow-400 border-2 border-black text-black font-bangers text-base px-3.5 py-1.5 rounded-xl comic-button"
                  >
                    {word}
                  </motion.button>
                ))}
              </AnimatePresence>
              {availableWords.length === 0 && (
                <div className="text-black font-bold italic text-xs py-1">All available terms assigned!</div>
              )}
            </div>

            <button
              onClick={handleSubmit}
              disabled={filledBlanks.some(b => b === null) || !!feedback}
              className={`w-full py-3 rounded-xl font-bangers text-lg flex items-center justify-center gap-2 comic-button ${
                filledBlanks.some(b => b === null)
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed border-2 border-black'
                  : 'bg-emerald-400 hover:bg-emerald-500 text-black'
              }`}
            >
              <span>SUBMIT AUDIT STATEMENT</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
