import React, { useState } from 'react';
import { soundManager } from '../../utils/audioUtils';

export const PiaWorkbench: React.FC<{ onComplete: (score: number) => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [piaData, setPiaData] = useState({
    scope: 'Facial Biometric Employee Kiosk in Headquarters Lobby',
    categories: ['Biometric Face Vector Encodings', 'Employee Badge ID', 'Timestamp Logs'],
    risks: ['Unauthorized biometric template theft', 'Function creep for workplace surveillance'],
    controls: ['Local HSM encryption of face vectors', 'Zero cloud vector storage', 'Annual consent opt-in'],
    verdict: 'Approved with Conditions',
  });

  const [finished, setFinished] = useState(false);

  const handleNextStep = () => {
    soundManager.playPop();
    if (step < 5) {
      setStep(step + 1);
    } else {
      soundManager.playSuccess();
      setFinished(true);
    }
  };

  return (
    <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="bg-purple-300 text-black text-xs font-black px-2.5 py-1 rounded border border-black uppercase">
            ISO 29151 Minigame 5
          </span>
          <h3 className="text-xl font-black mt-1 text-black">Privacy Impact Assessment (PIA) Workbench</h3>
        </div>
        <span className="text-sm font-black text-purple-800">PIA Stage {step} / 5</span>
      </div>

      <div className="w-full bg-gray-200 h-3 rounded-full border border-black mb-6 overflow-hidden">
        <div className="bg-purple-600 h-full transition-all" style={{ width: `${(step / 5) * 100}%` }}></div>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div className="bg-purple-50 p-4 rounded-xl border-2 border-black">
            <h4 className="font-black text-base text-black">STAGE 1: System Scope & Necessity Assessment</h4>
            <p className="text-sm font-bold text-gray-700 mt-1">
              Evaluating proposed Biometric Facial Recognition Employee Lobby Kiosk. Is processing proportional to the stated business objective?
            </p>
          </div>
          <div className="p-4 bg-gray-50 border border-black rounded-lg">
            <p className="font-black text-sm text-black">Target System: {piaData.scope}</p>
            <p className="text-xs font-bold text-gray-600 mt-1">ISO 29151 Clause 11.1 Requirement: Verify necessity, legal basis, and proportionality before collecting high-risk biometrics.</p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="bg-purple-50 p-4 rounded-xl border-2 border-black">
            <h4 className="font-black text-base text-black">STAGE 2: PII Data Mapping & Flow Analysis</h4>
            <p className="text-sm font-bold text-gray-700 mt-1">
              Map all PII categories collected, stored, and transferred by the biometric kiosk.
            </p>
          </div>
          <ul className="space-y-2">
            {piaData.categories.map((c, i) => (
              <li key={i} className="bg-white p-3 border border-black rounded-lg text-sm font-black text-black shadow-[2px_2px_0px_0px_#000]">
                ✓ Category {i + 1}: {c}
              </li>
            ))}
          </ul>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="bg-purple-50 p-4 rounded-xl border-2 border-black">
            <h4 className="font-black text-base text-black">STAGE 3: Privacy Risk Identification</h4>
            <p className="text-sm font-bold text-gray-700 mt-1">
              Identify potential privacy threats to PII principals under ISO 29151 risk frameworks:
            </p>
          </div>
          <ul className="space-y-2">
            {piaData.risks.map((r, i) => (
              <li key={i} className="bg-red-50 p-3 border border-red-500 rounded-lg text-sm font-black text-red-900">
                ⚠ Identified Threat {i + 1}: {r}
              </li>
            ))}
          </ul>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <div className="bg-purple-50 p-4 rounded-xl border-2 border-black">
            <h4 className="font-black text-base text-black">STAGE 4: Risk Mitigation & Technical Controls Selection</h4>
            <p className="text-sm font-bold text-gray-700 mt-1">
              Select technical and organizational safeguards to lower privacy risk to an acceptable level:
            </p>
          </div>
          <ul className="space-y-2">
            {piaData.controls.map((ctl, i) => (
              <li key={i} className="bg-emerald-50 p-3 border border-emerald-500 rounded-lg text-sm font-black text-emerald-900">
                🛡 Control {i + 1}: {ctl}
              </li>
            ))}
          </ul>
        </div>
      )}

      {step === 5 && (
        <div className="space-y-4">
          <div className="bg-purple-50 p-4 rounded-xl border-2 border-black text-center">
            <h4 className="font-black text-lg text-black">STAGE 5: DPO Final Approval Sign-Off</h4>
            <span className="inline-block mt-2 bg-emerald-400 text-black font-black text-sm px-4 py-1 rounded-full border border-black">
              VERDICT: {piaData.verdict}
            </span>
            <p className="text-xs font-bold text-gray-700 mt-3">
              The PIA report is signed, documented in the ROPA, and scheduled for annual re-assessment under Clause 11.1.
            </p>
          </div>
        </div>
      )}

      <div className="mt-6">
        {!finished ? (
          <button
            onClick={handleNextStep}
            className="w-full py-3.5 bg-purple-500 hover:bg-purple-600 text-white font-black text-base rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] cursor-pointer"
          >
            {step < 5 ? `ADVANCE TO PIA STAGE ${step + 1} →` : 'SIGN OFF PIA REPORT'}
          </button>
        ) : (
          <div className="bg-yellow-100 p-4 rounded-xl border-3 border-black flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-black text-lg text-black">PIA Completed! Score: 100%</p>
              <p className="text-xs font-bold text-gray-700">Privacy by Design embedded prior to biometric kiosk deployment.</p>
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
    </div>
  );
};
