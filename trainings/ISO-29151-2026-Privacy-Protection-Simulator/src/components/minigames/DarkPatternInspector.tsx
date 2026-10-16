import React, { useState } from 'react';
import { soundManager } from '../../utils/audioUtils';

interface DarkPatternItem {
  id: string;
  title: string;
  flawText: string;
  fixedText: string;
  clause: string;
  isFixed: boolean;
}

export const DarkPatternInspector: React.FC<{ onComplete: (score: number) => void }> = ({ onComplete }) => {
  const [patterns, setPatterns] = useState<DarkPatternItem[]>([
    {
      id: 'p1',
      title: 'Pre-Ticked Marketing Consent',
      flawText: '[✓] I agree to receive promotional emails, SMS, and partner data sharing.',
      fixedText: '[ ] I agree to receive optional promotional updates (Unbundled Opt-In).',
      clause: 'ISO 29151 Clause 6.1 (Freely given unbundled consent)',
      isFixed: false,
    },
    {
      id: 'p2',
      title: 'Hidden Opt-Out in Micro-Font',
      flawText: 'By registering, you hereby irrevocably consent to location tracking unless you mail a handwritten letter within 24 hours.',
      fixedText: 'Location tracking is optional and can be toggled on/off in account settings at any time.',
      clause: 'ISO 29151 Clause 9.1 (Openness & Prominent Notice)',
      isFixed: false,
    },
    {
      id: 'p3',
      title: 'Double Negative Confusion',
      flawText: 'Uncheck if you DO NOT wish to NOT receive promotional call updates.',
      fixedText: 'Check if you would like to receive telephone updates.',
      clause: 'ISO 29151 Clause 6.1 (Clear & Understandable Language)',
      isFixed: false,
    },
    {
      id: 'p4',
      title: 'Forced Data Bundling',
      flawText: 'Mandatory field: Upload social media password to create basic account.',
      fixedText: 'Social media link is optional; basic email & password creates account.',
      clause: 'ISO 29151 Clause 7.1 (Data Minimization)',
      isFixed: false,
    },
  ]);

  const [finished, setFinished] = useState(false);

  const handleFixPattern = (id: string) => {
    soundManager.playPop();
    setPatterns(prev => prev.map(p => p.id === id ? { ...p, isFixed: true } : p));
  };

  const fixedCount = patterns.filter(p => p.isFixed).length;

  const handleComplete = () => {
    soundManager.playSuccess();
    setFinished(true);
  };

  return (
    <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="bg-orange-300 text-black text-xs font-black px-2.5 py-1 rounded border border-black uppercase">
            ISO 29151 Minigame 2
          </span>
          <h3 className="text-xl font-black mt-1 text-black">Dark Pattern Eradicator</h3>
        </div>
        <span className="text-sm font-black bg-purple-100 text-purple-900 px-3 py-1 rounded-full border border-black">
          Fixed: {fixedCount} / {patterns.length}
        </span>
      </div>

      <p className="text-sm font-bold text-gray-700 mb-6">
        Dr. Shadowbyte inserted 4 deceptive dark patterns into Nova Corp’s signup form! Click on each highlighted flaw to transform it into an ISO 29151 compliant control:
      </p>

      {/* Mock Signup Form Box */}
      <div className="bg-gray-100 border-3 border-black rounded-xl p-5 mb-6 space-y-4">
        <h4 className="font-black text-center text-lg text-black border-b border-gray-300 pb-2">
          NOVA CORP SIGNUP FORM (AUDIT MODE)
        </h4>

        {patterns.map((p) => (
          <div
            key={p.id}
            onClick={() => !p.isFixed && handleFixPattern(p.id)}
            className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
              p.isFixed
                ? 'bg-emerald-100 border-emerald-600 shadow-none'
                : 'bg-red-100 hover:bg-red-200 border-red-500 shadow-[3px_3px_0px_0px_#000] animate-pulse'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className={`text-xs font-black px-2 py-0.5 rounded border border-black ${p.isFixed ? 'bg-emerald-400 text-black' : 'bg-red-500 text-white'}`}>
                  {p.isFixed ? '✓ ISO 29151 COMPLIANT' : '⚠ DARK PATTERN FLAW'}
                </span>
                <h5 className="font-black text-sm text-black mt-1">{p.title}</h5>
                <p className="text-sm font-bold mt-1 text-gray-900">
                  {p.isFixed ? p.fixedText : p.flawText}
                </p>
                <p className="text-[11px] font-bold text-gray-600 mt-2">Ref: {p.clause}</p>
              </div>
              <button
                disabled={p.isFixed}
                className={`text-xs font-black px-3 py-1.5 rounded-lg border border-black shadow-[2px_2px_0px_0px_#000] ${
                  p.isFixed ? 'bg-gray-300 text-gray-600' : 'bg-yellow-400 hover:bg-yellow-500 text-black'
                }`}
              >
                {p.isFixed ? 'RESOLVED' : 'CLICK TO FIX'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {fixedCount === patterns.length && !finished && (
        <button
          onClick={handleComplete}
          className="w-full py-3.5 bg-emerald-400 hover:bg-emerald-500 text-black font-black text-base rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] cursor-pointer"
        >
          COMPLETE DARK PATTERN AUDIT →
        </button>
      )}

      {finished && (
        <div className="bg-emerald-100 border-3 border-black p-4 rounded-xl flex items-center justify-between gap-4">
          <div>
            <p className="font-black text-lg text-black">Form Successfully Sanitized! (Score: 100%)</p>
            <p className="text-xs font-bold text-gray-700">All deceptive controls transformed into unbundled, transparent choices.</p>
          </div>
          <button
            onClick={() => onComplete(100)}
            className="bg-black text-white hover:bg-gray-800 font-black px-6 py-3 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#FFE600] cursor-pointer"
          >
            CONTINUE CHAPTER →
          </button>
        </div>
      )}
    </div>
  );
};
