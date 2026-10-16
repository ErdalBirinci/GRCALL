import React, { useState } from 'react';
import { soundManager } from '../../utils/audioUtils';

interface PiiItem {
  id: string;
  name: string;
  category: 'direct' | 'indirect' | 'sensitive' | 'non_pii';
  explanation: string;
}

const ITEMS: PiiItem[] = [
  { id: '1', name: 'Social Security Number (SSN)', category: 'direct', explanation: 'Direct identifier uniquely linking to an individual.' },
  { id: '2', name: 'Biometric Fingerprint Scan', category: 'sensitive', explanation: 'Sensitive/Special Category biometric data requiring heightened safeguards.' },
  { id: '3', name: 'IP Address & Device Cookie ID', category: 'indirect', explanation: 'Indirect identifier that can link to a user when combined with ISP logs.' },
  { id: '4', name: 'Public Corporate Tax ID', category: 'non_pii', explanation: 'Public business corporate information; not personal data.' },
  { id: '5', name: 'Medical Health Record & Diagnosis', category: 'sensitive', explanation: 'Special category sensitive health data under privacy laws.' },
  { id: '6', name: 'Workplace Department Zip Code', category: 'indirect', explanation: 'Indirect demographic data that can contribute to re-identification.' },
  { id: '7', name: 'Anonymized Aggregate Average Temperature', category: 'non_pii', explanation: 'Aggregated statistical non-identifiable data.' },
  { id: '8', name: 'Personal Email Address (john.doe@gmail.com)', category: 'direct', explanation: 'Direct contact identifier.' },
];

interface Props {
  onComplete: (score: number) => void;
}

export const PiiClassifier: React.FC<Props> = ({ onComplete }) => {
  const [userCategories, setUserCategories] = useState<Record<string, 'direct' | 'indirect' | 'sensitive' | 'non_pii'>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelectCategory = (itemId: string, category: 'direct' | 'indirect' | 'sensitive' | 'non_pii') => {
    if (submitted) return;
    soundManager.playPop();
    setUserCategories(prev => ({ ...prev, [itemId]: category }));
  };

  const handleSubmit = () => {
    soundManager.playSwoosh();
    let correctCount = 0;
    ITEMS.forEach(item => {
      if (userCategories[item.id] === item.category) {
        correctCount++;
      }
    });
    const calculatedScore = Math.round((correctCount / ITEMS.length) * 100);
    setScore(calculatedScore);
    setSubmitted(true);
    if (calculatedScore >= 75) {
      soundManager.playSuccess();
    } else {
      soundManager.playAlert();
    }
  };

  const handleFinish = () => {
    onComplete(score);
  };

  return (
    <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="bg-yellow-300 text-black text-xs font-black px-2.5 py-1 rounded border border-black uppercase">
            ISO 29151 Minigame 1
          </span>
          <h3 className="text-xl font-black mt-1 text-black">PII Classification Detective</h3>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-gray-500">Progress</span>
          <p className="text-lg font-black text-purple-700">{Object.keys(userCategories).length} / {ITEMS.length}</p>
        </div>
      </div>

      <p className="text-sm font-bold text-gray-700 mb-6">
        Classify each data element into its correct category under ISO 29151 definitions:
      </p>

      <div className="space-y-4">
        {ITEMS.map((item) => {
          const selected = userCategories[item.id];
          const isCorrect = submitted && selected === item.category;
          const isWrong = submitted && selected !== item.category;

          return (
            <div
              key={item.id}
              className={`p-4 rounded-xl border-2 transition-all ${
                submitted
                  ? isCorrect
                    ? 'bg-emerald-50 border-emerald-500'
                    : 'bg-red-50 border-red-500'
                  : 'bg-yellow-50/50 border-black'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <span className="font-black text-black text-base">{item.name}</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { key: 'direct', label: 'Direct PII', color: 'bg-blue-100 text-blue-800' },
                    { key: 'indirect', label: 'Indirect PII', color: 'bg-purple-100 text-purple-800' },
                    { key: 'sensitive', label: 'Sensitive PII', color: 'bg-rose-100 text-rose-800' },
                    { key: 'non_pii', label: 'Non-PII', color: 'bg-gray-100 text-gray-800' },
                  ].map((cat) => (
                    <button
                      key={cat.key}
                      disabled={submitted}
                      onClick={() => handleSelectCategory(item.id, cat.key as any)}
                      className={`text-xs font-black px-3 py-2 rounded-lg border border-black transition-all shadow-[2px_2px_0px_0px_#000] ${
                        selected === cat.key
                          ? 'bg-yellow-400 text-black ring-2 ring-black scale-105'
                          : 'bg-white hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {submitted && (
                <div className="mt-3 pt-2 border-t border-gray-200 text-xs font-bold">
                  {isCorrect ? (
                    <span className="text-emerald-700 font-black">✓ Correct! {item.explanation}</span>
                  ) : (
                    <span className="text-red-700 font-black">
                      ✗ Should be <span className="uppercase">{item.category}</span>. {item.explanation}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between">
        {!submitted ? (
          <button
            disabled={Object.keys(userCategories).length < ITEMS.length}
            onClick={handleSubmit}
            className={`w-full py-3.5 rounded-xl font-black text-base border-3 border-black shadow-[4px_4px_0px_0px_#000] transition-all ${
              Object.keys(userCategories).length === ITEMS.length
                ? 'bg-emerald-400 hover:bg-emerald-500 text-black cursor-pointer'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            VERIFY CLASSIFICATION
          </button>
        ) : (
          <div className="w-full bg-yellow-100 p-4 rounded-xl border-3 border-black flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-black text-lg text-black">Accuracy Score: {score}%</p>
              <p className="text-xs font-bold text-gray-700">
                {score >= 75 ? 'Outstanding detective work! You passed ISO 29151 Classification.' : 'Good effort! Review the explanations and proceed.'}
              </p>
            </div>
            <button
              onClick={handleFinish}
              className="bg-black text-white hover:bg-gray-800 font-black px-6 py-3 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#FFE600] cursor-pointer"
            >
              CONTINUE CHAPTER →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
