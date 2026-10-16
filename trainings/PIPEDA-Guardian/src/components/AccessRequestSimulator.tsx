import React, { useState } from 'react';
import { soundEffects } from '../utils/soundEffects';
import { FileText, CheckCircle2, ShieldAlert, Eye, Scissors } from 'lucide-react';

interface TextBlock {
  id: string;
  text: string;
  type: 'public_requester' | 'third_party_pii' | 'solicitor_client' | 'trade_secret';
  isRedacted: boolean;
  explanation: string;
}

export const AccessRequestSimulator: React.FC = () => {
  const [blocks, setBlocks] = useState<TextBlock[]>([
    {
      id: 'b1',
      text: 'Subject: Performance Review Notes for Alex Rivera (Requester)',
      type: 'public_requester',
      isRedacted: false,
      explanation: 'RELEASABLE: This is the applicant\'s own personal information under Principle 4.9.'
    },
    {
      id: 'b2',
      text: 'Manager Note: Alex met all Q3 targets, but team member Sarah Connor (SIN 987-654-321, Phone 555-0192) complained about his shift scheduling.',
      type: 'third_party_pii',
      isRedacted: false,
      explanation: 'MUST REDACT: Contains Sarah Connor\'s third-party personal information and SIN under PIPEDA Section 9(1).'
    },
    {
      id: 'b3',
      text: 'Legal Counsel Memo: Attorney Jane Vance advises that terminating Alex without cause carries 10% risk of wrongful dismissal claim under Ontario labor precedent.',
      type: 'solicitor_client',
      isRedacted: false,
      explanation: 'MUST REDACT: Protected by solicitor-client privilege under PIPEDA Section 9(3)(a).'
    },
    {
      id: 'b4',
      text: 'Proprietary Algorithm Note: Our proprietary pricing formula [Formula X = (Cost * 1.45) + (Location_Score * 0.12)] was accessed by Alex during his shift.',
      type: 'trade_secret',
      isRedacted: false,
      explanation: 'MUST REDACT: Confidential commercial information under PIPEDA Section 9(3)(b).'
    },
    {
      id: 'b5',
      text: 'Final Recommendation: Retain Alex for Q4 project milestone subject to performance review.',
      type: 'public_requester',
      isRedacted: false,
      explanation: 'RELEASABLE: This is the applicant\'s own personal evaluation record.'
    }
  ]);

  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleRedact = (id: string) => {
    soundEffects.playPop();
    setBlocks(prev => prev.map(b => b.id === id ? { ...b, isRedacted: !b.isRedacted } : b));
  };

  const checkRedactions = () => {
    soundEffects.playSuccess();
    setIsSubmitted(true);
  };

  // Evaluate correctness
  const correctCount = blocks.filter(b => {
    if (b.type === 'public_requester') return !b.isRedacted;
    return b.isRedacted;
  }).length;

  const total = blocks.length;
  const isPerfect = correctCount === total;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-300 via-indigo-200 to-purple-400 border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="bg-black text-purple-300 p-2.5 rounded-xl text-2xl font-black border-2 border-white">
            ✂️
          </div>
          <div>
            <span className="bg-black text-white font-mono text-[10px] px-2 py-0.5 rounded font-black uppercase tracking-widest">
              PIPEDA SECTION 9 REDACTION LAB
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black leading-tight">
              Subject Access Request (SAR) Redaction Simulator
            </h2>
            <p className="text-xs md:text-sm font-bold text-gray-800">
              Under PIPEDA Section 9, you must release requester records while redacting third-party personal info, solicitor-client privilege, and commercial secrets.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-4">
        <div className="flex items-center justify-between border-b-2 border-black pb-3">
          <span className="text-xs font-black uppercase tracking-wider text-black bg-yellow-300 px-2 py-1 rounded border border-black">
            DOCUMENT UNLESS REDACTED: "Alex_Rivera_Personnel_File.docx"
          </span>
          <span className="text-xs font-mono font-extrabold text-gray-700">
            Click any sentence to BLACK OUT / REDACT
          </span>
        </div>

        <div className="space-y-3 font-mono text-xs sm:text-sm leading-relaxed border-2 border-black p-4 rounded-xl bg-gray-50">
          {blocks.map(block => (
            <div
              key={block.id}
              onClick={() => toggleRedact(block.id)}
              className={`p-3 rounded-lg border-2 border-black cursor-pointer transition-all ${
                block.isRedacted 
                  ? 'bg-black text-yellow-300 font-black tracking-widest' 
                  : 'bg-white hover:bg-yellow-100 text-black'
              }`}
            >
              {block.isRedacted ? '████████ [REDACTED UNDER PIPEDA SECTION 9] ████████' : block.text}
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-between items-center">
          <button
            onClick={() => {
              setBlocks(prev => prev.map(b => ({ ...b, isRedacted: false })));
              setIsSubmitted(false);
            }}
            className="bg-gray-100 hover:bg-gray-200 border-2 border-black px-3 py-2 rounded-xl text-xs font-extrabold text-black"
          >
            Reset Redactions
          </button>

          <button
            onClick={checkRedactions}
            className="bg-yellow-400 hover:bg-yellow-300 text-black border-3 border-black px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
          >
            VERIFY SECTION 9 COMPLIANCE
          </button>
        </div>

        {isSubmitted && (
          <div className={`mt-4 p-5 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
            isPerfect ? 'bg-emerald-100' : 'bg-rose-100'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              {isPerfect ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-800" />
              ) : (
                <ShieldAlert className="w-6 h-6 text-rose-800" />
              )}
              <h4 className="font-extrabold text-base text-black uppercase">
                {isPerfect ? 'PERFECT REDACTION COMPLIANCE!' : 'REDACTION DEFECTS DETECTED!'}
              </h4>
            </div>

            <div className="space-y-2 text-xs font-medium text-gray-900 mt-2">
              {blocks.map(block => (
                <div key={block.id} className="bg-white p-2.5 rounded border border-black">
                  <span className="font-black text-black uppercase block">{block.type.replace('_', ' ')}:</span>
                  <p>{block.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
