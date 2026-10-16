import React, { useState } from 'react';
import { soundManager } from '../../utils/audioUtils';

interface RoleSetting {
  role: string;
  description: string;
  access: 'none' | 'masked' | 'full';
  mfa: boolean;
  encryption: boolean;
  correctAccess: 'none' | 'masked' | 'full';
  correctMfa: boolean;
  correctEncryption: boolean;
  reason: string;
}

export const AccessControlMatrix: React.FC<{ onComplete: (score: number) => void }> = ({ onComplete }) => {
  const [matrix, setMatrix] = useState<Record<string, RoleSetting>>({
    intern: {
      role: 'Junior Marketing Intern',
      description: 'Generates social media post graphics.',
      access: 'full', // wrong default
      mfa: false,
      encryption: false,
      correctAccess: 'none',
      correctMfa: true,
      correctEncryption: true,
      reason: 'Interns do not require access to raw production PII (Least Privilege).',
    },
    hr: {
      role: 'HR Specialist',
      description: 'Manages employee payroll and health insurance.',
      access: 'none', // wrong default
      mfa: false,
      encryption: false,
      correctAccess: 'full',
      correctMfa: true,
      correctEncryption: true,
      reason: 'HR requires access to employee PII protected by mandatory MFA and AES-256 encryption.',
    },
    vendor: {
      role: 'External Analytics Vendor',
      description: 'Performs website traffic usage analysis.',
      access: 'full', // wrong default
      mfa: false,
      encryption: false,
      correctAccess: 'masked',
      correctMfa: true,
      correctEncryption: true,
      reason: 'Vendors should only see pseudonymized/masked PII with strict contractual DPAs.',
    },
    dba: {
      role: 'Database Administrator (DBA)',
      description: 'Maintains database servers and database infrastructure.',
      access: 'full',
      mfa: false, // wrong default
      encryption: false,
      correctAccess: 'full',
      correctMfa: true,
      correctEncryption: true,
      reason: 'Privileged DBA access mandates Multi-Factor Authentication (MFA) and audit logging.',
    },
  });

  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const updateRole = (key: string, field: 'access' | 'mfa' | 'encryption', val: any) => {
    if (submitted) return;
    soundManager.playPop();
    setMatrix(prev => ({
      ...prev,
      [key]: { ...prev[key], [field]: val },
    }));
  };

  const handleSubmit = () => {
    soundManager.playSwoosh();
    let totalPoints = 0;
    const keys = Object.keys(matrix);
    keys.forEach(k => {
      const item = matrix[k];
      if (item.access === item.correctAccess) totalPoints++;
      if (item.mfa === item.correctMfa) totalPoints++;
      if (item.encryption === item.correctEncryption) totalPoints++;
    });

    const maxPoints = keys.length * 3;
    const finalScore = Math.round((totalPoints / maxPoints) * 100);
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
            ISO 29151 Minigame 4
          </span>
          <h3 className="text-xl font-black mt-1 text-black">RBAC & Cryptographic Security Builder</h3>
        </div>
      </div>

      <p className="text-sm font-bold text-gray-700 mb-6">
        Configure Role-Based Access Control (RBAC), MFA, and Encryption settings under Clauses 12.1 & 13.1:
      </p>

      <div className="space-y-4">
        {(Object.entries(matrix) as [string, RoleSetting][]).map(([key, item]) => {
          const isAccessOk = submitted && item.access === item.correctAccess;
          const isMfaOk = submitted && item.mfa === item.correctMfa;
          const isEncOk = submitted && item.encryption === item.correctEncryption;

          return (
            <div
              key={key}
              className={`p-4 rounded-xl border-2 transition-all ${
                submitted && isAccessOk && isMfaOk && isEncOk
                  ? 'bg-emerald-50 border-emerald-500'
                  : submitted
                  ? 'bg-red-50 border-red-500'
                  : 'bg-emerald-50/40 border-black'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h5 className="font-black text-base text-black">{item.role}</h5>
                  <p className="text-xs font-bold text-gray-600">{item.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Access Level Selector */}
                  <div>
                    <label className="text-[11px] font-black uppercase text-gray-700 block mb-1">Access Level</label>
                    <select
                      disabled={submitted}
                      value={item.access}
                      onChange={(e) => updateRole(key, 'access', e.target.value)}
                      className="w-full text-xs font-black bg-white border border-black p-2 rounded-lg shadow-[2px_2px_0px_0px_#000]"
                    >
                      <option value="none">No PII Access</option>
                      <option value="masked">Masked / Pseudonymized</option>
                      <option value="full">Full Read/Write PII</option>
                    </select>
                  </div>

                  {/* MFA Toggle */}
                  <div>
                    <label className="text-[11px] font-black uppercase text-gray-700 block mb-1">MFA Enforcement</label>
                    <button
                      disabled={submitted}
                      onClick={() => updateRole(key, 'mfa', !item.mfa)}
                      className={`w-full text-xs font-black p-2 rounded-lg border border-black shadow-[2px_2px_0px_0px_#000] ${
                        item.mfa ? 'bg-purple-400 text-black' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {item.mfa ? '✓ MFA ENABLED' : '✗ MFA DISABLED'}
                    </button>
                  </div>

                  {/* Encryption Toggle */}
                  <div>
                    <label className="text-[11px] font-black uppercase text-gray-700 block mb-1">AES-256 Encryption</label>
                    <button
                      disabled={submitted}
                      onClick={() => updateRole(key, 'encryption', !item.encryption)}
                      className={`w-full text-xs font-black p-2 rounded-lg border border-black shadow-[2px_2px_0px_0px_#000] ${
                        item.encryption ? 'bg-cyan-400 text-black' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {item.encryption ? '✓ ENCRYPTED' : '✗ UNENCRYPTED'}
                    </button>
                  </div>
                </div>
              </div>

              {submitted && (
                <div className="mt-3 pt-2 border-t border-gray-200 text-xs font-bold text-gray-800">
                  <span className="font-black text-black">Guideline: </span>{item.reason}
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
            APPLY ACCESS CONTROL POLICY
          </button>
        ) : (
          <div className="bg-yellow-100 p-4 rounded-xl border-3 border-black flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-black text-lg text-black">Security Matrix Score: {score}%</p>
              <p className="text-xs font-bold text-gray-700">RBAC and encryption controls configured to ISO 29151 standards.</p>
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
