import React, { useState } from 'react';
import { Target, CheckCircle2, AlertOctagon, Award, RefreshCw, HelpCircle } from 'lucide-react';

interface ThreatItem {
  id: number;
  threatTitle: string;
  threatDescription: string;
  correctControlId: string;
  correctTreatment: 'mitigate' | 'transfer' | 'avoid' | 'accept';
  explanation: string;
}

const THREATS: ThreatItem[] = [
  {
    id: 1,
    threatTitle: 'Unencrypted Citizen PII in Cloud Database',
    threatDescription: 'Database containing 500k Emirates ID records accessible over cleartext HTTP without encryption at rest.',
    correctControlId: 'T1.1 & T5.1',
    correctTreatment: 'mitigate',
    explanation: 'NESA mandates TLS 1.3 in transit and AES-256 encryption at rest for citizen PII data.'
  },
  {
    id: 2,
    threatTitle: 'Legacy SCADA Workstation Running Unsupported OS',
    threatDescription: 'Industrial control PC running Windows XP directly connected to the main corporate LAN.',
    correctControlId: 'T5.1 & T4.1',
    correctTreatment: 'mitigate',
    explanation: 'Legacy unsupported systems must be strictly isolated via OT micro-segmentation and air-gapped jump hosts.'
  },
  {
    id: 3,
    threatTitle: 'Single-Factor VPN Password Access for Contractors',
    threatDescription: 'Third-party maintenance vendor logs into CNI VPN using static passwords without MFA.',
    correctControlId: 'T2.1 MFA',
    correctTreatment: 'mitigate',
    explanation: 'MFA is mandatory for all remote and vendor connections under NESA Technical Control T2.1.'
  },
  {
    id: 4,
    threatTitle: 'Absence of Air-Gapped Immutable Backups',
    threatDescription: 'Backup storage is permanently mapped as a network drive reachable by ransomware binaries.',
    correctControlId: 'T8.1 Backups',
    correctTreatment: 'mitigate',
    explanation: 'NESA T8.1 requires write-once WORM immutable air-gapped backup vaults.'
  }
];

interface Props {
  onGameComplete?: (score: number) => void;
}

export const RiskMatrixMiniGame: React.FC<Props> = ({ onGameComplete }) => {
  const [userSelections, setUserSelections] = useState<
    Record<number, { controlId: string; treatment: string }>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelectControl = (threatId: number, controlId: string) => {
    setUserSelections((prev) => ({
      ...prev,
      [threatId]: {
        controlId,
        treatment: prev[threatId]?.treatment || 'mitigate',
      },
    }));
  };

  const handleSelectTreatment = (threatId: number, treatment: string) => {
    setUserSelections((prev) => ({
      ...prev,
      [threatId]: {
        controlId: prev[threatId]?.controlId || 'T1.1 & T5.1',
        treatment,
      },
    }));
  };

  const calculateScore = () => {
    let correctCount = 0;
    THREATS.forEach((t) => {
      const sel = userSelections[t.id];
      if (
        sel &&
        sel.controlId === t.correctControlId &&
        sel.treatment === t.correctTreatment
      ) {
        correctCount += 1;
      }
    });
    return Math.round((correctCount / THREATS.length) * 100);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const score = calculateScore();
    if (onGameComplete) {
      onGameComplete(score);
    }
  };

  return (
    <div className="app-panel bg-white p-6 rounded-2xl bg-halftone-dots space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b-3 border-black pb-3">
        <div className="flex items-center gap-2">
          <Target className="w-7 h-7 text-purple-600" />
          <h2 className="font-app-header text-2xl text-black">
            MINI-GAME: NESA RISK TREATMENT PLAN (RTP) BUILDER (M2.2)
          </h2>
        </div>
        <span className="bg-purple-400 text-black border-2 border-black font-app-header px-3 py-1 rounded text-xs shadow">
          INTERACTIVE SIMULATOR
        </span>
      </div>

      <p className="font-sans-ui text-sm font-semibold text-gray-700 bg-purple-50 p-3 rounded-xl border-2 border-purple-200">
        🎯 <strong>Mission Objective:</strong> Match each critical CNI threat with its mandatory NESA IAS Control and assign the correct Risk Treatment Action.
      </p>

      {/* Threats List */}
      <div className="space-y-4">
        {THREATS.map((threat) => {
          const userSel = userSelections[threat.id] || {
            controlId: 'T1.1 & T5.1',
            treatment: 'mitigate',
          };
          const isCorrect =
            submitted &&
            userSel.controlId === threat.correctControlId &&
            userSel.treatment === threat.correctTreatment;

          return (
            <div
              key={threat.id}
              className={`app-panel p-5 rounded-xl space-y-3 transition ${
                submitted
                  ? isCorrect
                    ? 'bg-emerald-50 border-emerald-600'
                    : 'bg-rose-50 border-rose-600'
                  : 'bg-white border-black'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="bg-black text-yellow-300 font-app-header px-2.5 py-0.5 rounded text-sm">
                    THREAT #{threat.id}
                  </span>
                  <h4 className="font-app-header text-lg text-black">
                    {threat.threatTitle}
                  </h4>
                </div>
                {submitted && (
                  <span
                    className={`font-app-header px-3 py-0.5 rounded border text-xs ${
                      isCorrect ? 'bg-emerald-400 text-black' : 'bg-rose-500 text-white'
                    }`}
                  >
                    {isCorrect ? '✓ CORRECT MATCH' : '❌ INCORRECT'}
                  </span>
                )}
              </div>

              <p className="font-sans-ui text-xs text-gray-700 font-medium">
                {threat.threatDescription}
              </p>

              {/* Controls & Action Selectors */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {/* Control Selection */}
                <div>
                  <label className="font-app-header text-xs text-black block mb-1">
                    Select NESA IAS Control:
                  </label>
                  <select
                    disabled={submitted}
                    value={userSel.controlId}
                    onChange={(e) => handleSelectControl(threat.id, e.target.value)}
                    className="w-full font-sans-ui p-2 text-xs font-bold rounded-lg border-2 border-black bg-white"
                  >
                    <option value="T1.1 & T5.1">T1.1 Asset CMDB & T5.1 Network Security</option>
                    <option value="T5.1 & T4.1">T5.1 OT Isolation & T4.1 Patching</option>
                    <option value="T2.1 MFA">T2.1 Multi-Factor Authentication</option>
                    <option value="T8.1 Backups">T8.1 Air-Gapped Immutable Vaults</option>
                  </select>
                </div>

                {/* Treatment Strategy */}
                <div>
                  <label className="font-app-header text-xs text-black block mb-1">
                    Risk Treatment Strategy (M2.2):
                  </label>
                  <select
                    disabled={submitted}
                    value={userSel.treatment}
                    onChange={(e) => handleSelectTreatment(threat.id, e.target.value)}
                    className="w-full font-sans-ui p-2 text-xs font-bold rounded-lg border-2 border-black bg-white"
                  >
                    <option value="mitigate">Mitigate (Implement Security Controls)</option>
                    <option value="transfer">Transfer (Buy Cyber Insurance)</option>
                    <option value="avoid">Avoid (Decommission Service)</option>
                    <option value="accept">Accept (Executive Sign-Off)</option>
                  </select>
                </div>
              </div>

              {submitted && (
                <div className="bg-white p-3 rounded-lg border border-black/30 font-sans-ui text-xs text-gray-800">
                  <span className="font-bold text-purple-900 block">NESA Guidance:</span>
                  {threat.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit / Results */}
      {!submitted ? (
        <div className="flex justify-end pt-2">
          <button
            onClick={handleSubmit}
            className="app-btn bg-purple-500 hover:bg-purple-400 text-white px-8 py-3 rounded-xl text-lg font-bold shadow"
          >
            VALIDATE RISK TREATMENT PLAN
          </button>
        </div>
      ) : (
        <div className="app-panel bg-yellow-100 p-5 rounded-xl border-3 border-black text-center space-y-3 app-pop">
          <Award className="w-10 h-10 text-yellow-600 mx-auto" />
          <h3 className="font-app-header text-2xl text-black">
            RTP EVALUATION SCORE: {calculateScore()}%
          </h3>
          <p className="font-sans-ui text-sm text-black font-semibold">
            {calculateScore() >= 75
              ? "🎉 Excellent Risk Management! Badge 'Risk Treatment Expert' Unlocked!"
              : "Review the guidance notes above to perfect your NESA Risk Treatment Strategy."}
          </p>
        </div>
      )}
    </div>
  );
};
