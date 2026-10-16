import React, { useState, useEffect } from 'react';
import { Mail, CheckCircle2, XCircle, ArrowRight, ArrowLeft, User, AlertOctagon, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TERMS = [
  'Confidentiality Breach',
  'Access Control Violation',
  'Social Engineering',
  'Clear Desk/Screen Violation',
  'Unacceptable Use of Assets',
  'Data Leakage',
  'Shadow IT',
  'Physical Security Violation'
];

interface Email {
  id: number;
  sender: string;
  subject: string;
  body: string;
  isCorrect: boolean;
  term?: string;
}

const ALL_EMAILS: Email[] = [
  { id: 1, sender: 'alex.dev@lumina.com', subject: 'DB Password', body: "Hey, can I share the production DB password via Slack? It's just for a minute to debug.", isCorrect: false, term: 'Access Control Violation' },
  { id: 2, sender: 'sarah.hr@lumina.com', subject: 'Found USB', body: "I found a USB drive in the lobby. I just plugged it into my laptop to see who it belongs to.", isCorrect: false, term: 'Unacceptable Use of Assets' },
  { id: 3, sender: 'mike.sales@lumina.com', subject: 'Suspicious Email', body: "I reported a suspicious invoice email to the security team using the phishing button. Just letting you know!", isCorrect: true },
  { id: 4, sender: 'jess.marketing@lumina.com', subject: 'Working from cafe', body: "I'm working from the coffee shop and left my laptop unlocked while grabbing a latte. Be back in 5!", isCorrect: false, term: 'Clear Desk/Screen Violation' },
  { id: 5, sender: 'tom.ops@lumina.com', subject: 'New AI Tool', body: "Can we use this new free AI tool for processing customer data? I already made an account and uploaded a test batch.", isCorrect: false, term: 'Shadow IT' },
  { id: 6, sender: 'finance.dept@lumina.com', subject: 'Document Disposal', body: "I securely disposed of the printed Q3 financial reports in the cross-cut shredder as per policy.", isCorrect: true },
  { id: 7, sender: 'dave.support@lumina.com', subject: 'Customer List', body: "I need to send this customer list to our external vendor. I'll just attach the CSV to an unencrypted email, okay?", isCorrect: false, term: 'Confidentiality Breach' },
  { id: 8, sender: 'linda.exec@lumina.com', subject: 'Password Expired', body: "My password expired, so I wrote the new one on a sticky note under my keyboard so I don't forget.", isCorrect: false, term: 'Access Control Violation' },
  { id: 9, sender: 'chris.it@lumina.com', subject: 'Screen Lock', body: "I always lock my screen (Win+L) before stepping away from my desk. Great habit!", isCorrect: true },
  { id: 10, sender: 'taylor.facilities@lumina.com', subject: 'Tailgating', body: "I noticed someone trying to tailgate me into the building, so I asked to see their badge. They didn't have one so I directed them to reception.", isCorrect: true }
];

interface Phase4Props {
  onComplete: () => void;
  onCorrect: () => void;
  onIncorrect: () => void;
  onLogAction?: (action: string, feedback: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export function Phase4({ onComplete, onCorrect, onIncorrect, onLogAction }: Phase4Props) {
  const [emails, setEmails] = useState<Email[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTermSelect, setShowTermSelect] = useState(false);
  const [termOptions, setTermOptions] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  useEffect(() => {
    const shuffled = [...ALL_EMAILS].sort(() => Math.random() - 0.5).slice(0, 8);
    setEmails(shuffled);
  }, []);

  const currentEmail = emails[currentIndex];

  const handleApprove = () => {
    if (!currentEmail) return;
    
    if (currentEmail.isCorrect) {
      showFeedbackMsg('success', 'APPROVED! This staff action follows ISO 27001 policy guidelines!');
      onCorrect();
      onLogAction?.(`Approved Staff Action (${currentEmail.sender})`, `Correctly approved compliant action for subject: ${currentEmail.subject}`, 'success');
      nextEmail();
    } else {
      showFeedbackMsg('error', 'POLICY DEFECT! You approved a dangerous security policy violation!');
      onIncorrect();
      onLogAction?.(`Policy Defect Approved (${currentEmail.sender})`, `Approved security policy violation! Subject: ${currentEmail.subject}`, 'error');
      nextEmail();
    }
  };

  const handleReject = () => {
    if (!currentEmail) return;
    
    if (currentEmail.isCorrect) {
      showFeedbackMsg('error', "FALSE ALARM! That was actually a valid security-conscious action.");
      onIncorrect();
      onLogAction?.(`False Alarm Audit (${currentEmail.sender})`, `Rejected a compliant security action from ${currentEmail.sender}.`, 'error');
      nextEmail();
    } else {
      generateTermOptions(currentEmail.term!);
      setShowTermSelect(true);
    }
  };

  const generateTermOptions = (correctTerm: string) => {
    const wrongTerms = TERMS.filter(t => t !== correctTerm).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [correctTerm, ...wrongTerms].sort(() => Math.random() - 0.5);
    setTermOptions(options);
  };

  const handleTermSelect = (term: string) => {
    setShowTermSelect(false);
    if (term === currentEmail.term) {
      showFeedbackMsg('success', `BAM! Correctly flagged as a ${term} violation!`);
      onCorrect();
      onLogAction?.(`Flagged Violation (${currentEmail.sender})`, `Correctly classified violation as ${term}!`, 'success');
    } else {
      showFeedbackMsg('error', `MISCLASSIFIED! This violation actually represents a ${currentEmail.term}.`);
      onIncorrect();
      onLogAction?.(`Misclassified Violation (${currentEmail.sender})`, `Categorized as ${term}, but actually represented ${currentEmail.term}.`, 'error');
    }
    nextEmail();
  };

  const nextEmail = () => {
    setTimeout(() => {
      if (currentIndex < emails.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        onComplete();
      }
    }, 1500);
  };

  const showFeedbackMsg = (type: 'success' | 'error', message: string) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 1500);
  };

  if (!currentEmail) return null;

  return (
    <div className="w-full h-full flex flex-col items-center justify-between animate-in fade-in duration-300 max-w-3xl mx-auto" role="region" aria-label="Phase 4: Policy Incident Audit">
      
      {/* Header Bar */}
      <div className="w-full mb-4 flex justify-between items-center bg-yellow-300 comic-panel p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-cyan-300 border-2 border-black rounded-xl flex items-center justify-center shrink-0">
            <Mail size={22} className="text-black" />
          </div>
          <div>
            <h3 className="font-bangers text-xl text-black">STAFF INCIDENT AUDIT QUEUE</h3>
            <p className="text-xs font-bold text-black uppercase">Incident ({currentIndex + 1} of {emails.length})</p>
          </div>
        </div>
      </div>

      {/* Main Mail Container */}
      <div className="relative w-full max-w-lg min-h-[380px] flex items-center justify-center">
        
        {feedback && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm rounded-2xl p-4">
            <div className={`p-6 rounded-2xl comic-panel flex flex-col items-center text-center max-w-sm w-full ${
              feedback.type === 'success' ? 'bg-emerald-300 text-black' : 'bg-rose-400 text-black'
            }`}>
              <div className="w-14 h-14 rounded-2xl bg-white border-2 border-black flex items-center justify-center mb-3">
                {feedback.type === 'success' ? <CheckCircle2 size={32} className="text-emerald-600" /> : <XCircle size={32} className="text-rose-600" />}
              </div>
              <h4 className="font-bangers text-2xl uppercase mb-1">
                {feedback.type === 'success' ? 'CORRECT AUDIT ACTION!' : 'POLICY AUDIT ERROR!'}
              </h4>
              <p className="text-xs font-bold leading-tight">{feedback.message}</p>
            </div>
          </div>
        )}

        <AnimatePresence mode="popLayout">
          {!showTermSelect && !feedback && (
            <motion.div 
              key={currentEmail.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full bg-white comic-panel p-6 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center gap-3 pb-3 mb-3 border-b-2 border-black">
                  <div className="w-10 h-10 bg-rose-400 border-2 border-black text-black rounded-xl flex items-center justify-center font-bold text-sm shrink-0">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="font-bangers text-lg text-black">{currentEmail.sender}</p>
                    <p className="text-xs font-bold text-slate-700">Subject: <span className="text-black">{currentEmail.subject}</span></p>
                  </div>
                </div>
                
                <div className="text-black font-bold text-sm md:text-base leading-relaxed p-4 bg-yellow-100 border-2 border-black rounded-xl">
                  "{currentEmail.body}"
                </div>
              </div>
              
              <div className="pt-4 mt-4 border-t-2 border-black flex gap-3">
                <button 
                  onClick={handleReject}
                  className="flex-1 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-bangers text-base comic-button flex items-center justify-center gap-1.5"
                >
                  <XCircle size={18} />
                  <span>REJECT & REMEDIATE</span>
                </button>
                <button 
                  onClick={handleApprove}
                  className="flex-1 py-3 bg-emerald-400 hover:bg-emerald-500 text-black rounded-xl font-bangers text-base comic-button flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 size={18} />
                  <span>APPROVE ACTION</span>
                </button>
              </div>
            </motion.div>
          )}

          {showTermSelect && !feedback && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full bg-white comic-panel p-6 flex flex-col justify-between"
            >
              <div className="text-center mb-3">
                <div className="w-12 h-12 bg-yellow-300 text-black border-2 border-black rounded-xl flex items-center justify-center mx-auto mb-2">
                  <AlertOctagon size={28} />
                </div>
                <h3 className="font-bangers text-xl text-black">CATEGORIZE POLICY VIOLATION</h3>
                <p className="text-xs font-bold text-black">Select the ISO 27000 control area violated:</p>
              </div>
              
              <div className="flex flex-col gap-2 my-2">
                {termOptions.map(term => (
                  <button
                    key={term}
                    onClick={() => handleTermSelect(term)}
                    className="p-3 bg-yellow-200 hover:bg-yellow-300 border-2 border-black rounded-xl text-left font-bangers text-base text-black comic-button"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
