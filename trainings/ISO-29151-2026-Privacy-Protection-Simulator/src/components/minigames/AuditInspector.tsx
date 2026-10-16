import React, { useState } from 'react';
import { soundManager } from '../../utils/audioUtils';

interface AuditFinding {
  id: string;
  findingText: string;
  clause: string;
  correctNcType: 'major' | 'minor' | 'compliant';
  correctCap: string;
  explanation: string;
}

const FINDINGS: AuditFinding[] = [
  {
    id: 'f1',
    findingText: 'Production customer PII database stored in plaintext with zero encryption at rest.',
    clause: 'ISO 29151 Clause 13.1 Cryptography',
    correctNcType: 'major',
    correctCap: 'Deploy AES-256 transparent database encryption with KMS key rotation within 7 days.',
    explanation: 'Absence of encryption on production PII database is a Major Non-Conformity.',
  },
  {
    id: 'f2',
    findingText: 'Privacy policy document was missing the DPO email address contact field on page 2.',
    clause: 'ISO 29151 Clause 9.1 Openness',
    correctNcType: 'minor',
    correctCap: 'Update privacy policy web footer with dedicated DPO contact inbox within 14 days.',
    explanation: 'Minor oversight in privacy notice contact fields constitute a Minor Non-Conformity.',
  },
  {
    id: 'f3',
    findingText: 'Register of Processing Activities (ROPA) reviewed and updated last month with full PII mappings.',
    clause: 'ISO 29151 Clause 5.0 Governance',
    correctNcType: 'compliant',
    correctCap: 'Maintain current annual ROPA review schedule.',
    explanation: 'Up-to-date ROPA demonstrates full ISO 29151 compliance.',
  },
  {
    id: 'f4',
    findingText: 'Third-party marketing cloud vendor processing customer emails without a signed Data Processing Agreement (DPA).',
    clause: 'ISO 29151 Clause 15.1 Vendor Governance',
    correctNcType: 'major',
    correctCap: 'Suspend vendor API data feed immediately until binding DPA with audit rights is executed.',
    explanation: 'Uncontracted sub-processor handling PII is a Major Non-Conformity.',
  },
];

export const AuditInspector: React.FC<{ onComplete: (score: number) => void }> = ({ onComplete }) => {
  const [ncChoices, setNcChoices] = useState<Record<string, 'major' | 'minor' | 'compliant'>>({});
  const [capChoices, setCapChoices] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleNcSelect = (id: string, type: 'major' | 'minor' | 'compliant') => {
    if (submitted) return;
    soundManager.playPop();
    setNcChoices(prev => ({ ...prev, [id]: type }));
  };

  const handleCapSelect = (id: string, capText: string) => {
    if (submitted) return;
    soundManager.playPop();
    setCapChoices(prev => ({ ...prev, [id]: capText }));
  };

  const handleSubmit = () => {
    soundManager.playSwoosh();
    let points = 0;
    FINDINGS.forEach(f => {
      if (ncChoices[f.id] === f.correctNcType) points += 50;
      if (capChoices[f.id] === f.correctCap) points += 50;
    });
    const finalScore = Math.round(points / FINDINGS.length);
    setScore(finalScore);
    setSubmitted(true);
    if (finalScore >= 75) soundManager.playSuccess();
    else soundManager.playAlert();
  };

  return (
    <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="bg-emerald-300 text-black text-xs font-black px-2.5 py-1 rounded border border-black uppercase">
            ISO 29151 Minigame 6
          </span>
          <h3 className="text-xl font-black mt-1 text-black">Lead Auditor Non-Conformity Inspector</h3>
        </div>
      </div>

      <p className="text-sm font-bold text-gray-700 mb-6">
        Classify Auditor Chief Thorne’s findings into Major NC, Minor NC, or Compliant, and assign the correct Corrective Action Plan (CAP):
      </p>

      <div className="space-y-4">
        {FINDINGS.map((f) => {
          const nc = ncChoices[f.id];
          const cap = capChoices[f.id];
          const isNcOk = submitted && nc === f.correctNcType;
          const isCapOk = submitted && cap === f.correctCap;

          return (
            <div
              key={f.id}
              className={`p-4 rounded-xl border-2 transition-all ${
                submitted && isNcOk && isCapOk
                  ? 'bg-emerald-50 border-emerald-500'
                  : submitted
                  ? 'bg-red-50 border-red-500'
                  : 'bg-yellow-50/40 border-black'
              }`}
            >
              <h5 className="font-black text-base text-black">{f.findingText}</h5>
              <p className="text-xs font-bold text-purple-800 mt-0.5">Clause Ref: {f.clause}</p>

              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* NC Type Select */}
                <div>
                  <label className="text-[11px] font-black uppercase text-gray-700 block mb-1">Audit Finding Classification</label>
                  <div className="flex gap-2">
                    {[
                      { key: 'major', label: 'Major NC', color: 'bg-red-400' },
                      { key: 'minor', label: 'Minor NC', color: 'bg-yellow-400' },
                      { key: 'compliant', label: 'Compliant', color: 'bg-emerald-400' },
                    ].map((btn) => (
                      <button
                        key={btn.key}
                        disabled={submitted}
                        onClick={() => handleNcSelect(f.id, btn.key as any)}
                        className={`flex-1 py-1.5 text-xs font-black rounded-lg border border-black shadow-[2px_2px_0px_0px_#000] ${
                          nc === btn.key ? `${btn.color} text-black scale-105` : 'bg-white text-gray-700'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* CAP Selection */}
                <div>
                  <label className="text-[11px] font-black uppercase text-gray-700 block mb-1">Corrective Action Plan (CAP)</label>
                  <select
                    disabled={submitted}
                    value={cap || ''}
                    onChange={(e) => handleCapSelect(f.id, e.target.value)}
                    className="w-full text-xs font-black bg-white border border-black p-2 rounded-lg shadow-[2px_2px_0px_0px_#000]"
                  >
                    <option value="">-- Select CAP Solution --</option>
                    <option value="Deploy AES-256 transparent database encryption with KMS key rotation within 7 days.">
                      Deploy AES-256 DB Encryption within 7 days
                    </option>
                    <option value="Update privacy policy web footer with dedicated DPO contact inbox within 14 days.">
                      Update privacy policy with DPO contact
                    </option>
                    <option value="Maintain current annual ROPA review schedule.">
                      Maintain current annual ROPA review schedule
                    </option>
                    <option value="Suspend vendor API data feed immediately until binding DPA with audit rights is executed.">
                      Suspend vendor feed & execute mandatory DPA
                    </option>
                  </select>
                </div>
              </div>

              {submitted && (
                <div className="mt-3 pt-2 border-t border-gray-200 text-xs font-bold text-gray-800">
                  <span className="font-black text-black">Auditor Note: </span>{f.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            className="w-full py-3.5 bg-emerald-400 hover:bg-emerald-500 text-black font-black text-base rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] cursor-pointer"
          >
            SUBMIT AUDIT CAP REPORT
          </button>
        ) : (
          <div className="bg-yellow-100 p-4 rounded-xl border-3 border-black flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-black text-lg text-black">Audit Inspection Score: {score}%</p>
              <p className="text-xs font-bold text-gray-700">Non-conformities remediated under ISO 29151 Lead Audit rules.</p>
            </div>
            <button
              onClick={() => onComplete(score)}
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
