import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight, RotateCcw, Award, ShieldCheck, BarChart3 } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface GapAnalysisViewProps {
  onBack: () => void;
}

interface Question {
  id: string;
  category: string;
  question: string;
  options: { label: string; score: number; feedback: string }[];
}

const gapQuestions: Question[] = [
  {
    id: 'g1',
    category: 'Organizational Governance',
    question: 'How does your organization integrate social responsibility into strategic decision-making and board oversight?',
    options: [
      { label: 'Ad-hoc or profit-first focus with no formal ESG oversight.', score: 1, feedback: 'High Governance Risk: Lacks top-level accountability and ethical integration.' },
      { label: 'Basic compliance with minimum legal regulations.', score: 3, feedback: 'Moderate Risk: Compliant with law but lacks proactive social leadership.' },
      { label: 'Board-level ESG committee, whistleblower protections, and ethical incentive structures.', score: 5, feedback: 'Exemplary Governance: Fully aligned with ISO 26001 Clause 6.2.' }
    ]
  },
  {
    id: 'g2',
    category: 'Human Rights',
    question: 'What due diligence processes exist to identify and prevent human rights impacts across your tier-1 and tier-2 supply chains?',
    options: [
      { label: 'No visibility beyond direct tier-1 suppliers.', score: 1, feedback: 'High Vulnerability: High exposure to hidden labor abuses and complicity.' },
      { label: 'Annual supplier self-assessment questionnaires.', score: 3, feedback: 'Moderate: Useful baseline, but lacks independent verification.' },
      { label: 'Rigorous third-party audits, grievance mechanisms, and active remediation support.', score: 5, feedback: 'World-Class: Fulfills ISO 26001 Clause 6.3 human rights due diligence.' }
    ]
  },
  {
    id: 'g3',
    category: 'Labor Practices',
    question: 'How are working hours, fair remuneration (living wages), and occupational health and safety managed?',
    options: [
      { label: 'Focus strictly on statutory minimum wage and standard safety checklists.', score: 2, feedback: 'Basic: Meets minimum legal thresholds but may lag behind best practices.' },
      { label: 'Comprehensive health & safety committees, living wage reviews, and ergonomic monitoring.', score: 5, feedback: 'Exemplary: Prioritizes workforce dignity and well-being (ISO 26001 Clause 6.4).' }
    ]
  },
  {
    id: 'g4',
    category: 'The Environment',
    question: 'What is your organizational approach to climate mitigation, pollution prevention, and lifecycle assessment?',
    options: [
      { label: 'End-of-pipe waste treatment with no carbon reduction roadmap.', score: 1, feedback: 'High Environmental Risk: Vulnerable to regulatory penalties and resource shocks.' },
      { label: 'ISO 14001 certification and periodic energy audits.', score: 3, feedback: 'Good: Strong baseline environmental management.' },
      { label: 'Circular economy design, net-zero roadmap, lifecycle assessments, and biodiversity protection.', score: 5, feedback: 'Exemplary Environmental Stewardship (ISO 26001 Clause 6.5).' }
    ]
  },
  {
    id: 'g5',
    category: 'Fair Operating Practices',
    question: 'How do you prevent corruption, anti-competitive behavior, and ensure responsible political involvement?',
    options: [
      { label: 'No formal anti-corruption training or gift policies.', score: 1, feedback: 'Critical Risk: Severe liability under global anti-bribery statutes.' },
      { label: 'Standard employee handbook code of conduct.', score: 3, feedback: 'Moderate: Basic policies in place.' },
      { label: 'Robust anti-corruption controls, transparent political contributions, and fair competition oversight.', score: 5, feedback: 'Exemplary Fair Operating Practice (ISO 26001 Clause 6.6).' }
    ]
  },
  {
    id: 'g6',
    category: 'Consumer Issues',
    question: 'How do you handle product safety, transparent marketing, and consumer data privacy?',
    options: [
      { label: 'Reactive customer service after defects or data breaches occur.', score: 1, feedback: 'High Liability: Inadequate consumer protection and privacy safeguards.' },
      { label: 'Standard warranty and privacy policy terms.', score: 3, feedback: 'Adequate: Meets standard commercial norms.' },
      { label: 'Proactive safety testing, transparent labeling, strict opt-in privacy, and responsive dispute resolution.', score: 5, feedback: 'Exemplary Consumer Protection (ISO 26001 Clause 6.7).' }
    ]
  },
  {
    id: 'g7',
    category: 'Community Involvement',
    question: 'How does your organization engage local communities and contribute to social development?',
    options: [
      { label: 'Minimal engagement unless legally mandated or facing protests.', score: 1, feedback: 'Risk of Social License Loss: Vulnerable to community friction.' },
      { label: 'Corporate philanthropy and charitable donations.', score: 3, feedback: 'Good: Positive community contributions.' },
      { label: 'Free, Prior, and Informed Consent (FPIC), participatory development, and long-term capacity building.', score: 5, feedback: 'Exemplary Community Stewardship (ISO 26001 Clause 6.8).' }
    ]
  }
];

export const GapAnalysisView: React.FC<GapAnalysisViewProps> = ({ onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQ = gapQuestions[currentIndex];

  const handleSelect = (score: number, idx: number) => {
    soundFx.playClick();
    setSelectedOpt(idx);
  };

  const handleNext = () => {
    if (selectedOpt === null) return;
    const score = currentQ.options[selectedOpt].score;
    const updated = { ...answers, [currentQ.id]: score };
    setAnswers(updated);
    setSelectedOpt(null);

    if (currentIndex < gapQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsCompleted(true);
      soundFx.playSuccess();
    }
  };

  const totalScore = (Object.values(answers) as number[]).reduce((a, b) => a + b, 0);
  const maxScore = gapQuestions.length * 5;
  const percentage = Math.round((totalScore / maxScore) * 100);

  const getMaturityLevel = (pct: number) => {
    if (pct >= 85) return { title: 'Level 4: ISO 26001 Exemplary Leader', color: 'bg-emerald-200 text-emerald-900 border-emerald-600', desc: 'Your organization demonstrates world-class social responsibility and robust ethical governance.' };
    if (pct >= 65) return { title: 'Level 3: Operational Integration', color: 'bg-blue-200 text-blue-900 border-blue-600', desc: 'Strong foundation with good policies, though minor supply chain blind spots remain.' };
    if (pct >= 40) return { title: 'Level 2: Reactive Compliance', color: 'bg-yellow-200 text-yellow-900 border-yellow-600', desc: 'Meets basic legal norms but vulnerable to systemic ethical and environmental risks.' };
    return { title: 'Level 1: High Risk & Non-Compliant', color: 'bg-red-200 text-red-900 border-red-600', desc: 'Significant gaps in governance, human rights, and environmental controls require immediate remediation.' };
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Top Header */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div>
          <span className="bg-yellow-300 border-2 border-black px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            ISO 26001 Diagnostic Tool
          </span>
          <h1 className="text-3xl font-black text-gray-900 mt-2">Enterprise Social Responsibility Gap Audit</h1>
          <p className="text-gray-600 font-medium text-sm">Evaluate your organization’s maturity across the 7 core ISO 26001 subjects.</p>
        </div>
        <button
          onClick={onBack}
          className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 font-black text-black border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
        >
          Back to Dashboard
        </button>
      </div>

      {!isCompleted ? (
        <div className="bg-white p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex justify-between items-center">
            <span className="font-black text-xs bg-purple-200 border-2 border-black px-3 py-1 rounded-full">
              Question {currentIndex + 1} of {gapQuestions.length}
            </span>
            <span className="font-black text-xs text-gray-500 uppercase tracking-wider">
              {currentQ.category}
            </span>
          </div>

          <h2 className="text-2xl font-black text-gray-900 leading-snug">{currentQ.question}</h2>

          <div className="space-y-4 pt-2">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              return (
                <div
                  key={idx}
                  onClick={() => handleSelect(opt.score, idx)}
                  className={`p-5 rounded-2xl border-3 border-black cursor-pointer transition-all duration-200 flex items-start space-x-4 ${
                    isSelected
                      ? 'bg-yellow-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] translate-x-1'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className={`w-7 h-7 rounded-full border-2 border-black flex items-center justify-center font-black text-xs shrink-0 ${isSelected ? 'bg-black text-white' : 'bg-white'}`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-gray-900 text-base">{opt.label}</p>
                    <p className="text-xs font-semibold text-gray-600">{opt.feedback}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end pt-4">
            <button
              disabled={selectedOpt === null}
              onClick={handleNext}
              className={`flex items-center space-x-2 px-8 py-3.5 font-black text-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer ${
                selectedOpt === null ? 'bg-gray-200 opacity-50 cursor-not-allowed' : 'bg-emerald-400 hover:bg-emerald-300'
              }`}
            >
              <span>{currentIndex < gapQuestions.length - 1 ? 'Next Question' : 'View Audit Results'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 md:p-12 rounded-3xl border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] space-y-8">
          <div className="text-center space-y-3">
            <div className="inline-block bg-emerald-300 border-2 border-black p-4 rounded-full">
              <BarChart3 className="w-10 h-10 text-black" />
            </div>
            <h2 className="text-3xl font-black text-gray-900">Gap Analysis Completed!</h2>
            <p className="text-gray-600 font-bold">Your Organization’s ISO 26001 Maturity Score: <span className="text-2xl text-black font-black">{percentage}%</span></p>
          </div>

          <div className={`p-6 rounded-2xl border-3 border-black ${getMaturityLevel(percentage).color} space-y-2 text-center`}>
            <h3 className="text-xl font-black">{getMaturityLevel(percentage).title}</h3>
            <p className="font-medium text-sm">{getMaturityLevel(percentage).desc}</p>
          </div>

          <div className="space-y-4">
            <h4 className="font-black text-lg text-gray-900">Subject Breakdown Summary</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {gapQuestions.map((q) => {
                const score = answers[q.id] || 0;
                const scorePct = Math.round((score / 5) * 100);
                return (
                  <div key={q.id} className="p-4 bg-gray-50 border-2 border-black rounded-2xl space-y-2">
                    <div className="flex justify-between items-center text-xs font-black">
                      <span>{q.category}</span>
                      <span className={`px-2 py-0.5 rounded-full border border-black ${scorePct >= 80 ? 'bg-emerald-200' : scorePct >= 60 ? 'bg-yellow-200' : 'bg-red-200'}`}>
                        {score} / 5 ({scorePct}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 h-3 rounded-full border border-black overflow-hidden">
                      <div className={`h-full ${scorePct >= 80 ? 'bg-emerald-400' : scorePct >= 60 ? 'bg-yellow-400' : 'bg-red-400'}`} style={{ width: `${scorePct}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center space-x-4 pt-4">
            <button
              onClick={() => {
                setCurrentIndex(0);
                setAnswers({});
                setSelectedOpt(null);
                setIsCompleted(false);
              }}
              className="flex items-center space-x-2 px-6 py-3 bg-yellow-300 hover:bg-yellow-200 font-black text-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Retake Audit</span>
            </button>
            <button
              onClick={onBack}
              className="flex items-center space-x-2 px-8 py-3 bg-emerald-400 hover:bg-emerald-300 font-black text-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
            >
              <span>Return to Dashboard</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
