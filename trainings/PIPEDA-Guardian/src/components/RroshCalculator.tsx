import React, { useState } from 'react';
import { RroshAssessmentState } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { Calculator, AlertTriangle, ShieldCheck, CheckCircle2, FileText, Bell, Lock } from 'lucide-react';

export const RroshCalculator: React.FC = () => {
  const [state, setState] = useState<RroshAssessmentState>({
    dataSensitivity: 'medium',
    misuseProbability: 'possible',
    affectedCount: 1500,
    dataTypes: ['names', 'emails'],
    hasEncryption: false,
    isMaliciousBreach: true
  });

  const [hasEvaluated, setHasEvaluated] = useState(false);

  const toggleDataType = (type: string) => {
    setState(prev => {
      const exists = prev.dataTypes.includes(type);
      const updated = exists ? prev.dataTypes.filter(t => t !== type) : [...prev.dataTypes, type];
      return { ...prev, dataTypes: updated };
    });
  };

  // Compute PIPEDA Section 10.1 RROSH Matrix
  const evaluateRrosh = () => {
    soundEffects.playPop();

    // Check if highly sensitive items are present
    const hasSensitiveData = state.dataTypes.some(t => 
      ['sins', 'financial', 'passwords', 'health', 'biometrics'].includes(t)
    );

    let sensitivityScore = state.dataSensitivity === 'extreme' ? 4 : state.dataSensitivity === 'high' ? 3 : state.dataSensitivity === 'medium' ? 2 : 1;
    if (hasSensitiveData) sensitivityScore = Math.max(sensitivityScore, 3);

    let probabilityScore = state.misuseProbability === 'certain' ? 4 : state.misuseProbability === 'likely' ? 3 : state.misuseProbability === 'possible' ? 2 : 1;
    if (state.isMaliciousBreach) probabilityScore += 1;
    if (state.hasEncryption) probabilityScore -= 2;

    const riskScore = sensitivityScore * Math.max(1, probabilityScore);
    const isRrosh = riskScore >= 6;

    const recommendedActions: string[] = [];
    if (isRrosh) {
      recommendedActions.push('Report to the Privacy Commissioner of Canada (OPC) as soon as feasible.');
      recommendedActions.push('Notify all affected individuals directly as soon as feasible.');
      recommendedActions.push('Notify relevant third-party organizations (e.g. credit bureaus, financial institutions) capable of mitigating harm.');
    } else {
      recommendedActions.push('No mandatory OPC or individual notifications required based on current low risk.');
    }
    recommendedActions.push('MANDATORY: Record breach details in internal 24-month breach log under PIPEDA Section 10.3.');

    setState(prev => ({
      ...prev,
      result: {
        isRrosh,
        riskScore,
        recommendedActions,
        opcReportingRequired: isRrosh,
        individualNotificationRequired: isRrosh
      }
    }));
    setHasEvaluated(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-rose-300 via-pink-200 to-rose-400 border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="bg-black text-rose-300 p-2.5 rounded-xl text-2xl font-black border-2 border-white">
            🧮
          </div>
          <div>
            <span className="bg-black text-white font-mono text-[10px] px-2 py-0.5 rounded font-black uppercase tracking-widest">
              PIPEDA SECTION 10.1 TOOL
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black leading-tight">
              Real Risk of Significant Harm (RROSH) Calculator
            </h2>
            <p className="text-xs md:text-sm font-bold text-gray-800">
              Evaluate data breach incidents against PIPEDA Section 10.1(2) statutory risk factors to determine legal reporting duties.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Input Parameters Box */}
        <div className="lg:col-span-7 bg-white border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-5">
          
          {/* Data Types Checkboxes */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-black mb-2">
              1. Types of Compromised Personal Information:
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { id: 'names', label: 'Names & Contacts', sensitive: false },
                { id: 'emails', label: 'Email Addresses', sensitive: false },
                { id: 'passwords', label: 'Passwords / Hashes', sensitive: true },
                { id: 'financial', label: 'Credit Cards / Banking', sensitive: true },
                { id: 'sins', label: 'Social Insurance Nos. (SIN)', sensitive: true },
                { id: 'health', label: 'Health / Medical Records', sensitive: true },
                { id: 'biometrics', label: 'Biometric Templates', sensitive: true },
                { id: 'purchases', label: 'Purchase Histories', sensitive: false }
              ].map(item => {
                const isChecked = state.dataTypes.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleDataType(item.id)}
                    className={`p-2 rounded-lg border-2 border-black font-bold text-left transition-all flex items-center justify-between ${
                      isChecked ? 'bg-yellow-300 text-black' : 'bg-gray-50 text-gray-700'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.sensitive && (
                      <span className="text-[10px] bg-rose-500 text-white px-1.5 py-0.2 rounded font-mono">
                        HIGH
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Misuse Probability */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-black mb-2">
              2. Probability of Information Misuse:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {(['unlikely', 'possible', 'likely', 'certain'] as const).map(prob => (
                <button
                  key={prob}
                  type="button"
                  onClick={() => setState(prev => ({ ...prev, misuseProbability: prob }))}
                  className={`p-2 rounded-lg border-2 border-black font-extrabold uppercase transition-all text-center ${
                    state.misuseProbability === prob ? 'bg-cyan-300 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-white text-gray-700'
                  }`}
                >
                  {prob}
                </button>
              ))}
            </div>
          </div>

          {/* Technical Safeguards & Attack Nature */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-200">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-black mb-1">
                Robust Encryption Applied?
              </label>
              <button
                type="button"
                onClick={() => setState(prev => ({ ...prev, hasEncryption: !prev.hasEncryption }))}
                className={`w-full p-2.5 rounded-xl border-2 border-black font-bold text-xs transition-all ${
                  state.hasEncryption ? 'bg-emerald-300 text-black' : 'bg-rose-200 text-black'
                }`}
              >
                {state.hasEncryption ? '🔒 Yes (Strong Encryption)' : '🔓 No (Plaintext / Weak)'}
              </button>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-black mb-1">
                Malicious Cyber Attack / Theft?
              </label>
              <button
                type="button"
                onClick={() => setState(prev => ({ ...prev, isMaliciousBreach: !prev.isMaliciousBreach }))}
                className={`w-full p-2.5 rounded-xl border-2 border-black font-bold text-xs transition-all ${
                  state.isMaliciousBreach ? 'bg-rose-300 text-black' : 'bg-emerald-100 text-black'
                }`}
              >
                {state.isMaliciousBreach ? '🥷 Malicious Intrusion' : '📄 Accidental Exposure'}
              </button>
            </div>
          </div>

          <button
            onClick={evaluateRrosh}
            className="w-full bg-yellow-400 hover:bg-yellow-300 text-black border-3 border-black p-3.5 rounded-xl font-black text-sm uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all"
          >
            CALCULATE PIPEDA SECTION 10.1 VERDICT
          </button>

        </div>

        {/* Assessment Results Output Box */}
        <div className="lg:col-span-5 bg-white border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          
          {!hasEvaluated ? (
            <div className="my-auto text-center p-6 space-y-3">
              <Calculator className="w-12 h-12 text-black mx-auto" />
              <h4 className="font-extrabold text-base text-black">Awaiting Incident Data</h4>
              <p className="text-xs text-gray-600">
                Configure compromised data types and attack variables on the left, then click Calculate.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* RROSH Status Badge */}
              <div className={`p-4 rounded-xl border-3 border-black text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                state.result?.isRrosh ? 'bg-rose-200' : 'bg-emerald-200'
              }`}>
                <span className="text-xs font-black uppercase tracking-widest block text-black">
                  STATUTORY PIPEDA VERDICT
                </span>
                <h3 className="text-xl font-black text-black mt-1">
                  {state.result?.isRrosh ? '🚨 RROSH TRIGGERED' : '✅ LOW RISK (NO RROSH)'}
                </h3>
              </div>

              {/* Statutory Action Checklist */}
              <div className="bg-amber-50 border-2 border-black p-4 rounded-xl space-y-2 text-xs">
                <h5 className="font-black text-black uppercase tracking-wider border-b border-black pb-1">
                  MANDATORY PIPEDA ACTIONS:
                </h5>
                <ul className="space-y-1.5 text-gray-900 font-semibold">
                  {state.result?.recommendedActions.map((action, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-black font-black">•</span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-cyan-50 border-2 border-black p-3 rounded-xl text-xs space-y-1">
                <p className="font-bold text-black">
                  <strong>Statutory Ref: </strong> PIPEDA Section 10.1 & Breach of Security Safeguards Regulations
                </p>
                <p className="text-gray-700">
                  Breach records must be retained in your 24-month log regardless of RROSH determination.
                </p>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
