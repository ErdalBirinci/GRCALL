import React, { useState } from 'react';
import { Calculator, ShieldAlert, CheckCircle2, FileText, AlertTriangle, ArrowRight, Building, Users, Lock, Globe } from 'lucide-react';
import { soundFx } from '../utils/audio';

export const TransferCalculator: React.FC = () => {
  const [isCiio, setIsCiio] = useState<boolean>(false);
  const [userVolume, setUserVolume] = useState<'low' | 'medium' | 'high'>('low'); // <100k, 100k-1M, >1M
  const [sensitiveVolume, setSensitiveVolume] = useState<'none' | 'low' | 'high'>('none'); // none, <10k, >=10k
  const [hasSeparateConsent, setHasSeparateConsent] = useState<boolean>(true);
  const [hasPiPia, setHasPiPia] = useState<boolean>(true);

  // Calculate required route under PIPL Art 38 & 40
  const getRecommendation = () => {
    if (!hasSeparateConsent) {
      return {
        status: 'BLOCKED',
        title: 'ILLEGAL TRANSFER - MISSING SEPARATE CONSENT',
        color: 'bg-red-500 text-white',
        borderColor: 'border-red-700',
        article: 'Article 39',
        description: 'Under PIPL Article 39, transferring ANY personal information overseas WITHOUT obtaining explicit "Separate Consent" is illegal under Chinese law, regardless of technical safeguards.',
        actions: [
          'Halt all outbound data transfer immediately.',
          'Implement standalone, unbundled "Separate Outbound Consent" modals informing users of recipient name, contact, purpose, and rights channels.',
        ],
      };
    }

    if (!hasPiPia) {
      return {
        status: 'WARNING',
        title: 'MANDATORY PIPIA RISK ASSESSMENT MISSING',
        color: 'bg-amber-400 text-slate-900',
        borderColor: 'border-amber-600',
        article: 'Article 55',
        description: 'Under PIPL Article 55, conducting a formal Personal Information Protection Impact Assessment (PIPIA) is a mandatory prerequisite prior to transferring personal data overseas.',
        actions: [
          'Complete a formal PIPIA document analyzing risk to individuals.',
          'Retain the PIPIA audit report for at least 3 years.',
        ],
      };
    }

    // Threshold calculation under CAC Outbound Data Transfer Security Assessment Measures
    const requiresCacAssessment =
      isCiio ||
      userVolume === 'high' || // > 1 Million individuals
      sensitiveVolume === 'high'; // >= 10,000 sensitive individuals exported

    if (requiresCacAssessment) {
      return {
        status: 'CAC_ASSESSMENT',
        title: 'MANDATORY CAC SECURITY ASSESSMENT & LOCALIZATION',
        color: 'bg-purple-600 text-white',
        borderColor: 'border-purple-800',
        article: 'Article 40',
        description: 'Your processing triggers CAC High-Risk thresholds! You MUST store primary personal information within Mainland China and apply for a formal CAC Security Assessment before exporting any data.',
        actions: [
          'Store all primary databases inside Mainland China servers (Data Localization).',
          'Conduct mandatory PIPIA under Article 55.',
          'Submit formal application to the Cyberspace Administration of China (CAC) for Security Assessment.',
          'Obtain formal written approval from CAC before opening outbound data pipelines.',
        ],
      };
    }

    return {
      status: 'CAC_SCC',
      title: 'CAC STANDARD CONTRACT (SCC) FILING OR CERTIFICATION',
      color: 'bg-emerald-600 text-white',
      borderColor: 'border-emerald-800',
      article: 'Article 38(2)',
      description: 'Your volume is below high-risk thresholds. You may transfer data overseas by executing the official CAC Standard Contract (China SCC) or obtaining Personal Information Protection Certification.',
      actions: [
        'Execute the official CAC Standard Contract with overseas recipient without modifying core terms.',
        'Conduct mandatory PIPIA under Article 55.',
        'File the executed SCC contract and PIPIA report with the local provincial CAC authority within 10 working days of contract execution.',
      ],
    };
  };

  const rec = getRecommendation();

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Title */}
      <div className="bg-white border-3 border-black rounded-2xl p-6 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-purple-600 border-2 border-black flex items-center justify-center text-white shrink-0 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <Calculator className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="bg-purple-100 text-purple-900 font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              INTERACTIVE LEGAL WIZARD
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
              Cross-Border Data Transfer Route Calculator
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-0.5">
              Determine the exact statutory mechanism required under PIPL Articles 38, 39, and 40.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Wizard Controls */}
        <div className="lg:col-span-7 bg-amber-50/70 border-3 border-black rounded-2xl p-5 sm:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-5">
          {/* 1. CIIO Status */}
          <div className="bg-white border-2 border-black p-4 rounded-xl">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isCiio}
                onChange={(e) => {
                  soundFx.playPageTurn();
                  setIsCiio(e.target.checked);
                }}
                className="w-5 h-5 accent-purple-600 border-2 border-black rounded mt-0.5"
              />
              <div>
                <div className="font-black text-sm text-slate-900 flex items-center gap-2">
                  <Building className="w-4 h-4 text-purple-600" />
                  <span>Critical Information Infrastructure Operator (CIIO)?</span>
                </div>
                <p className="text-xs text-slate-600 font-semibold mt-0.5">
                  Check if your company operates in telecom, energy, finance, transport, healthcare, or public services designated as critical infrastructure in China.
                </p>
              </div>
            </label>
          </div>

          {/* 2. Cumulative Personal Data Volume */}
          <div className="bg-white border-2 border-black p-4 rounded-xl">
            <div className="font-black text-sm text-slate-900 flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-blue-600" />
              <span>Total Volume of Chinese Individuals Handled:</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'low', label: '< 100,000 Users' },
                { id: 'medium', label: '100,000 – 1M Users' },
                { id: 'high', label: '> 1,000,000 Users', highlight: true },
              ].map((vol) => (
                <button
                  key={vol.id}
                  onClick={() => {
                    soundFx.playPageTurn();
                    setUserVolume(vol.id as 'low' | 'medium' | 'high');
                  }}
                  className={`p-2.5 rounded-lg border-2 border-black font-black text-xs transition-all ${
                    userVolume === vol.id
                      ? 'bg-purple-600 text-white shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                      : 'bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {vol.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Sensitive Personal Data Volume */}
          <div className="bg-white border-2 border-black p-4 rounded-xl">
            <div className="font-black text-sm text-slate-900 flex items-center gap-2 mb-2">
              <Lock className="w-4 h-4 text-red-600" />
              <span>Exported Sensitive Personal Data Volume (GPS, Biometrics, Health):</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'none', label: 'None' },
                { id: 'low', label: '< 10,000 Individuals' },
                { id: 'high', label: '≥ 10,000 Individuals', highlight: true },
              ].map((vol) => (
                <button
                  key={vol.id}
                  onClick={() => {
                    soundFx.playPageTurn();
                    setSensitiveVolume(vol.id as 'none' | 'low' | 'high');
                  }}
                  className={`p-2.5 rounded-lg border-2 border-black font-black text-xs transition-all ${
                    sensitiveVolume === vol.id
                      ? 'bg-purple-600 text-white shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                      : 'bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {vol.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Pre-requisite Checks */}
          <div className="bg-white border-2 border-black p-4 rounded-xl space-y-3">
            <div className="font-black text-xs uppercase text-slate-800 tracking-wider">
              PREREQUISITE STATUTORY CONDITIONS:
            </div>

            <label className="flex items-center justify-between cursor-pointer p-2 rounded-lg bg-slate-50 border border-slate-300">
              <span className="font-bold text-xs text-slate-800">Obtained Unbundled Separate Consent (Art. 39)?</span>
              <input
                type="checkbox"
                checked={hasSeparateConsent}
                onChange={(e) => setHasSeparateConsent(e.target.checked)}
                className="w-5 h-5 accent-emerald-600 border-2 border-black rounded"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer p-2 rounded-lg bg-slate-50 border border-slate-300">
              <span className="font-bold text-xs text-slate-800">Conducted Mandatory PIPIA Assessment (Art. 55)?</span>
              <input
                type="checkbox"
                checked={hasPiPia}
                onChange={(e) => setHasPiPia(e.target.checked)}
                className="w-5 h-5 accent-emerald-600 border-2 border-black rounded"
              />
            </label>
          </div>
        </div>

        {/* Legal Route Output Card */}
        <div className="lg:col-span-5 flex flex-col">
          <div className={`bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex-1 flex flex-col justify-between`}>
            <div>
              <div className="flex items-center justify-between border-b-2 border-black/20 pb-3 mb-4">
                <span className="font-black text-xs uppercase tracking-wider text-slate-700">
                  STATUTORY DIAGNOSTIC
                </span>
                <span className={`px-2.5 py-0.5 rounded font-black text-xs border border-black uppercase ${rec.color}`}>
                  {rec.status}
                </span>
              </div>

              <h2 className="text-lg font-black text-slate-900 leading-tight mb-2">
                {rec.title}
              </h2>

              <p className="text-xs font-semibold text-slate-700 leading-relaxed mb-4">
                {rec.description}
              </p>

              {/* Action Steps */}
              <div className="space-y-2 bg-amber-50/80 border-2 border-black p-4 rounded-xl">
                <span className="font-black text-xs uppercase text-slate-900 block mb-2">
                  📋 REQUIRED COMPLIANCE ACTION STEPS:
                </span>
                {rec.actions.map((act, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs font-bold text-slate-800">
                    <span className="w-4 h-4 rounded-full bg-black text-amber-300 text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{act}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t-2 border-black flex items-center justify-between text-xs font-black text-slate-700">
              <span>LEGAL STATUTE: {rec.article}</span>
              <span className="text-purple-700">CAC REGULATIONS 2022/2024</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
