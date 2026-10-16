import React, { useState } from 'react';
import { Target, CheckCircle, Flame, Trophy, X } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface EvidenceGameModalProps {
  onAddScore: (points: number) => void;
  onClose: () => void;
}

interface EvidenceQuestion {
  id: string;
  logSnippet: string;
  correctIsmId: string;
  options: { id: string; label: string }[];
  explanation: string;
}

const GAME_QUESTIONS: EvidenceQuestion[] = [
  {
    id: 'g1',
    logSnippet: `Set-ExecutionPolicy Restricted -Scope LocalMachine
BlockUnsignedExecutables: ENABLED
AllowedAppPaths: C:\\Program Files\\ApprovedGovApp\\*`,
    correctIsmId: 'ISM-1493',
    options: [
      { id: 'ISM-1493', label: 'ISM-1493: Application Control Executable Whitelisting' },
      { id: 'ISM-0580', label: 'ISM-0580: Multi-Factor Authentication Enforcement' },
      { id: 'ISM-1511', label: 'ISM-1511: Backup Restoration Testing' }
    ],
    explanation: 'Application Execution Policy restricting unapproved paths maps directly to ISM-1493 (Application Control).'
  },
  {
    id: 'g2',
    logSnippet: `[EVENT LOG 4625] Failed Logon Attempt
User: adm_jdoe | AuthMethod: Password
REJECTED: MFA Hardware Token Required for Account Type: DomainAdmin`,
    correctIsmId: 'ISM-0580',
    options: [
      { id: 'ISM-1681', label: 'ISM-1681: Patch Operating Systems' },
      { id: 'ISM-0580', label: 'ISM-0580: Multi-Factor Authentication for Privileged Access' },
      { id: 'ISM-1522', label: 'ISM-1522: Office Macro Block' }
    ],
    explanation: 'Blocking single-factor logins for domain admins satisfies ISM-0580 (Mandatory MFA for Privileged Access).'
  },
  {
    id: 'g3',
    logSnippet: `HKLM\\Software\\Policies\\Microsoft\\Office\\16.0\\excel\\security\\defaultvba = 4
BlockMacrosFromInternet: 1`,
    correctIsmId: 'ISM-1522',
    options: [
      { id: 'ISM-1522', label: 'ISM-1522: Configure Microsoft Office Macro Settings' },
      { id: 'ISM-1493', label: 'ISM-1493: Application Control' },
      { id: 'ISM-0580', label: 'ISM-0580: MFA Enforce' }
    ],
    explanation: 'Registry key enforcing defaultvba=4 (Disable macros with notification) implements ISM-1522.'
  }
];

export const EvidenceGameModal: React.FC<EvidenceGameModalProps> = ({ onAddScore, onClose }) => {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);

  const currentQ = GAME_QUESTIONS[questionIdx];

  const handleSelectOption = (optId: string) => {
    if (answered) return;
    setSelectedOption(optId);
    setAnswered(true);

    if (optId === currentQ.correctIsmId) {
      soundFx.playSuccess();
      const newStreak = streak + 1;
      const points = 100 * newStreak;
      setStreak(newStreak);
      setScore(prev => prev + points);
      onAddScore(points);
    } else {
      soundFx.playError();
      setStreak(0);
    }
  };

  const handleNext = () => {
    soundFx.playClick();
    setSelectedOption(null);
    setAnswered(false);
    setQuestionIdx((prev) => (prev + 1) % GAME_QUESTIONS.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white comic-border-lg rounded-3xl max-w-xl w-full p-6 relative shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-200 mb-4">
          <div className="flex items-center gap-2">
            <Target className="w-6 h-6 text-amber-500" />
            <h3 className="font-black text-slate-900 text-lg">Rapid Audit Evidence Matcher</h3>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between bg-slate-900 text-white p-3 rounded-2xl mb-4 comic-border">
          <div className="flex items-center gap-1.5 text-amber-400 font-black text-xs">
            <Flame className="w-4 h-4 text-rose-500 animate-bounce" />
            <span>Streak: {streak}x</span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-black text-sm">
            <Trophy className="w-4 h-4" />
            <span>Score: {score} XP</span>
          </div>
        </div>

        {/* Log Snippet Card */}
        <div className="bg-slate-950 text-emerald-400 font-mono text-xs p-4 rounded-2xl border-2 border-slate-900 shadow-inner mb-4 overflow-x-auto">
          <div className="text-[10px] uppercase font-bold text-slate-500 mb-2">// RAW AUDIT EVIDENCE LOG EXPORT</div>
          <pre className="whitespace-pre-wrap leading-relaxed">{currentQ.logSnippet}</pre>
        </div>

        {/* Question Prompt */}
        <p className="text-xs font-black text-slate-900 uppercase tracking-wide mb-3">
          Which ISM Technical Control ID applies to this log snippet?
        </p>

        {/* Options */}
        <div className="space-y-2 mb-4">
          {currentQ.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            const isCorrect = opt.id === currentQ.correctIsmId;

            let btnStyle = 'bg-white hover:bg-amber-50 border-slate-900 text-slate-900';
            if (answered) {
              if (isCorrect) btnStyle = 'bg-emerald-400 border-slate-900 text-slate-950 font-black';
              else if (isSelected) btnStyle = 'bg-rose-400 border-slate-900 text-slate-950 font-black';
            }

            return (
              <button
                key={opt.id}
                disabled={answered}
                onClick={() => handleSelectOption(opt.id)}
                className={`w-full p-3 rounded-xl border-2 text-xs text-left font-bold transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
              >
                <span>{opt.label}</span>
                {answered && isCorrect && <CheckCircle className="w-4 h-4 text-slate-950 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {answered && (
          <div className="p-3 bg-amber-50 border-2 border-slate-900 rounded-xl text-xs text-slate-900 font-medium mb-4">
            💡 {currentQ.explanation}
          </div>
        )}

        {/* Next Question */}
        {answered && (
          <button
            onClick={handleNext}
            className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] cursor-pointer"
          >
            Next Evidence Sample 🚀
          </button>
        )}
      </div>
    </div>
  );
};
