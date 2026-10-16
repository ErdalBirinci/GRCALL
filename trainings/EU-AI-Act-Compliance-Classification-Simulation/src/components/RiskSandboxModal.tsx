import React, { useState } from 'react';
import { X, ShieldAlert, Sparkles, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { RiskTier } from '../types';

interface RiskSandboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RiskSandboxModal: React.FC<RiskSandboxModalProps> = ({ isOpen, onClose }) => {
  const [useCaseText, setUseCaseText] = useState<string>('');
  const [resultTier, setResultTier] = useState<{
    tier: RiskTier;
    title: string;
    description: string;
    articles: string;
    color: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleClassify = (e: React.FormEvent) => {
    e.preventDefault();
    const text = useCaseText.toLowerCase();

    if (
      text.includes('subliminal') ||
      text.includes('social credit') ||
      text.includes('manipulat') ||
      text.includes('biometric categorization sensitive')
    ) {
      setResultTier({
        tier: 'unacceptable',
        title: 'Prohibited Risk (Unacceptable)',
        description: 'This system deploys banned practices under Article 5. It is strictly illegal to place on the EU market.',
        articles: 'Article 5 (Prohibited AI Practices)',
        color: 'bg-red-200 text-red-900 border-red-600',
      });
    } else if (
      text.includes('cv') ||
      text.includes('hire') ||
      text.includes('recruit') ||
      text.includes('credit') ||
      text.includes('loan') ||
      text.includes('medical') ||
      text.includes('biometric') ||
      text.includes('police') ||
      text.includes('court') ||
      text.includes('school') ||
      text.includes('exam')
    ) {
      setResultTier({
        tier: 'high',
        title: 'High-Risk AI System',
        description: 'This system falls under Annex III (Employment, Credit, Critical Infrastructure, Law Enforcement). Mandatory conformity assessment, data governance, and human oversight required.',
        articles: 'Article 6 & Annex III',
        color: 'bg-amber-200 text-amber-900 border-amber-600',
      });
    } else if (
      text.includes('chat') ||
      text.includes('bot') ||
      text.includes('deepfake') ||
      text.includes('image') ||
      text.includes('audio') ||
      text.includes('synthetic')
    ) {
      setResultTier({
        tier: 'transparency',
        title: 'Specific Transparency Risk',
        description: 'Users must be explicitly informed that they are interacting with an AI or viewing synthetic media (Article 52/50).',
        articles: 'Article 52 (Transparency Obligations)',
        color: 'bg-cyan-200 text-cyan-900 border-cyan-600',
      });
    } else {
      setResultTier({
        tier: 'minimal',
        title: 'Minimal or No Risk',
        description: 'Standard AI application (e.g. spam filter, inventory video game NPC). No mandatory EU AI Act obligations, though voluntary codes of conduct are encouraged.',
        articles: 'Article 95 (Voluntary Codes of Conduct)',
        color: 'bg-emerald-200 text-emerald-900 border-emerald-600',
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-2xl w-full shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="bg-yellow-300 border-b-4 border-black px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-300 p-2 rounded-lg">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-wider font-mono">
                AI Risk Tier Classifier Sandbox
              </h2>
              <p className="text-xs font-bold text-slate-800">
                Test any custom AI feature against EU AI Act Annexes
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-white hover:bg-red-200 border-2 border-black p-2 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <form onSubmit={handleClassify} className="space-y-4">
            <div className="bg-white border-3 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                Describe your proposed AI system use case:
              </label>
              <textarea
                rows={3}
                placeholder="e.g. AI-powered recruitment tool that scans applicant resumes and facial expressions..."
                value={useCaseText}
                onChange={(e) => setUseCaseText(e.target.value)}
                className="w-full bg-slate-100 border-2 border-black rounded-xl p-3 text-xs font-bold focus:outline-none focus:bg-white resize-none"
              />
              <button
                type="submit"
                className="mt-3 bg-black text-yellow-300 hover:bg-yellow-400 hover:text-black border-2 border-black px-6 py-2.5 rounded-xl font-black uppercase text-xs shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-2"
              >
                <ShieldAlert className="w-4 h-4" /> Analyze Risk Tier
              </button>
            </div>
          </form>

          {resultTier && (
            <div className={`border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${resultTier.color} animate-fade-in`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-black uppercase bg-black text-white px-2.5 py-1 rounded">
                  {resultTier.articles}
                </span>
                <span className="font-mono text-xs font-black uppercase">
                  Classification Result
                </span>
              </div>
              <h3 className="text-xl font-black mb-2 font-mono">
                {resultTier.title}
              </h3>
              <p className="text-xs md:text-sm font-bold leading-relaxed">
                {resultTier.description}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-100 border-t-3 border-black px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 hover:bg-yellow-400 hover:text-black border-3 border-black px-6 py-2.5 rounded-xl font-black uppercase text-xs shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] transition-all"
          >
            Close Sandbox
          </button>
        </div>
      </div>
    </div>
  );
};
