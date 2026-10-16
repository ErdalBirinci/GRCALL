import React, { useState } from 'react';
import { StoryPanel } from '../StoryPanel';
import { CheckCircle, ShieldCheck, AlertCircle, RefreshCw } from 'lucide-react';

export const PseudonymizationLab: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('Kim Min-jun');
  const [residentId, setResidentId] = useState('850101-1234567');
  const [phone, setPhone] = useState('010-1234-5678');
  const [card, setCard] = useState('4532-****-****-1234');
  const [pseudonymized, setPseudonymized] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handlePseudonymize = () => {
    setName('K. M. J. (Pseudonym)');
    setResidentId('850101-******* (Masked & Separated)');
    setPhone('010-****-5678 (Masked)');
    setCard('Tokenized_Token_Hash_9981');
    setPseudonymized(true);
    setCompleted(true);
    onComplete();
  };

  const handleReset = () => {
    setName('Kim Min-jun');
    setResidentId('850101-1234567');
    setPhone('010-1234-5678');
    setCard('4532-1234-5678-1234');
    setPseudonymized(false);
    setCompleted(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <StoryPanel title="Lab 1: Data 3 Acts Pseudonymization Sandbox (가명정보 처리 실습)" soundEffect="*LAB-SECURE*">
        <div className="space-y-4 text-zinc-800 dark:text-zinc-200">
          <p className="text-sm leading-relaxed">
            Under South Korea's amended <strong>Data 3 Acts (Personal Information Protection Act, Network Act, Credit Information Act)</strong>, organizations can process <strong>Pseudonymized Data (가명정보)</strong> for statistical, scientific research, and public interest archiving without consent—provided that direct identifiers are safely removed, masked, or stored separately with cryptographic keys.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Raw Input Data Card */}
            <div className="bg-rose-50 dark:bg-rose-950/40 border-2 border-zinc-900 dark:border-rose-800 rounded-xl p-4 shadow-[4px_4px_0px_#18181b]">
              <h4 className="font-black text-rose-700 dark:text-rose-400 flex items-center gap-2 mb-3">
                <AlertCircle className="w-5 h-5" /> Raw Identifiable Record (식별 가능한 원본 데이터)
              </h4>
              <div className="space-y-2 text-xs font-mono">
                <div className="bg-white dark:bg-zinc-900 p-2 rounded border border-zinc-300 dark:border-zinc-700">
                  <strong>Name:</strong> {pseudonymized ? '🔒 Hidden (Separated)' : name}
                </div>
                <div className="bg-white dark:bg-zinc-900 p-2 rounded border border-zinc-300 dark:border-zinc-700">
                  <strong>Resident ID (주민번호):</strong> {residentId}
                </div>
                <div className="bg-white dark:bg-zinc-900 p-2 rounded border border-zinc-300 dark:border-zinc-700">
                  <strong>Phone:</strong> {phone}
                </div>
                <div className="bg-white dark:bg-zinc-900 p-2 rounded border border-zinc-300 dark:border-zinc-700">
                  <strong>Credit Card:</strong> {card}
                </div>
              </div>
            </div>

            {/* Pseudonymization Controls & Result */}
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border-2 border-zinc-900 dark:border-emerald-800 rounded-xl p-4 shadow-[4px_4px_0px_#18181b] flex flex-col justify-between">
              <div>
                <h4 className="font-black text-emerald-700 dark:text-emerald-400 flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-5 h-5" /> Pseudonymization Processor (가명처리 프로세스)
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-4">
                  Apply KISA-compliant masking algorithms and separate the linkage key into a secure HSM vault to protect data subject privacy while enabling AI analytics.
                </p>
                {completed && (
                  <div className="bg-emerald-200 dark:bg-emerald-900/60 p-3 rounded-lg border border-emerald-700 text-xs font-bold text-emerald-900 dark:text-emerald-200 mb-4 flex items-center gap-2 animate-pulse">
                    <CheckCircle className="w-4 h-4 text-emerald-600" /> Pseudonymization Successful! Linkage key stored in isolated Vault.
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                {!completed ? (
                  <button
                    onClick={handlePseudonymize}
                    className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-zinc-900 font-black rounded-lg border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] transition-all text-sm uppercase tracking-wide flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" /> Execute Pseudonymization
                  </button>
                ) : (
                  <button
                    onClick={handleReset}
                    className="w-full py-3 bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 text-zinc-900 dark:text-zinc-100 font-black rounded-lg border-2 border-zinc-900 dark:border-zinc-100 shadow-[3px_3px_0px_#18181b] transition-all text-sm uppercase tracking-wide flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" /> Reset Sample
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </StoryPanel>
    </div>
  );
};
