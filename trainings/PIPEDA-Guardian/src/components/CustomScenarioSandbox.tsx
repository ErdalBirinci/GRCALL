import React, { useState } from 'react';
import { soundEffects } from '../utils/soundEffects';
import { Sparkles, ShieldCheck, AlertTriangle, Scale, CheckCircle2, RefreshCw } from 'lucide-react';

interface ScenarioParams {
  dataType: string;
  purpose: string;
  consentType: string;
  vendorType: string;
}

export const CustomScenarioSandbox: React.FC = () => {
  const [params, setParams] = useState<ScenarioParams>({
    dataType: 'Biometric Fingerprints',
    purpose: 'Employee Workplace Clock-In',
    consentType: 'Pre-Checked Box in Employee Onboarding',
    vendorType: 'US-Based Unencrypted Cloud Processing'
  });

  const [evaluation, setEvaluation] = useState<{
    status: 'compliant' | 'violation' | 'high_risk';
    title: string;
    score: number;
    principlesInvolved: string[];
    opcAnalysis: string;
    remedialSteps: string[];
  } | null>(null);

  const handleEvaluate = () => {
    soundEffects.playPop();

    let score = 100;
    const principlesInvolved: string[] = [];
    const remedialSteps: string[] = [];
    let status: 'compliant' | 'violation' | 'high_risk' = 'compliant';

    // Consent Check
    if (params.consentType.includes('Pre-Checked') || params.consentType.includes('Silent') || params.consentType.includes('fine print')) {
      score -= 35;
      principlesInvolved.push('Principle 4.3 (Consent)');
      remedialSteps.push('Replace pre-checked consent with explicit, unbundled express opt-in mechanisms.');
    }

    // Sensitive Data Check
    if (params.dataType.includes('Biometric') || params.dataType.includes('SIN') || params.dataType.includes('Health')) {
      if (!params.consentType.includes('Express Opt-In')) {
        score -= 30;
        principlesInvolved.push('Principle 4.3 (Consent - Sensitive Data Rule)');
        remedialSteps.push('Sensitive data requires explicit express opt-in consent prior to collection.');
      }
    }

    // Vendor Check
    if (params.vendorType.includes('Unencrypted')) {
      score -= 25;
      principlesInvolved.push('Principle 4.7 (Safeguards) & Principle 4.1 (Accountability)');
      remedialSteps.push('Enforce mandatory end-to-end encryption in transit and at rest with all vendors.');
    }

    if (params.purpose.includes('Monitoring') || params.purpose.includes('AI Model')) {
      if (params.consentType.includes('fine print') || params.consentType.includes('Pre-Checked')) {
        score -= 20;
        principlesInvolved.push('Principle 4.2 (Identifying Purposes)');
        remedialSteps.push('Explicitly inform individuals of algorithmic or monitoring purposes before collecting data.');
      }
    }

    if (score < 50) {
      status = 'violation';
    } else if (score < 80) {
      status = 'high_risk';
    } else {
      status = 'compliant';
    }

    setEvaluation({
      status,
      title: status === 'violation' 
        ? 'CRITICAL PIPEDA STATUTORY VIOLATION' 
        : status === 'high_risk' 
        ? 'HIGH REGULATORY RISK DETECTED' 
        : 'PIPEDA COMPLIANT ARCHITECTURE',
      score: Math.max(0, score),
      principlesInvolved: principlesInvolved.length > 0 ? principlesInvolved : ['Principle 4.1 (Accountability)'],
      opcAnalysis: status === 'violation'
        ? `Collecting ${params.dataType} for ${params.purpose} using ${params.consentType} violates fundamental PIPEDA consent and limiting collection standards. The OPC would issue a formal adverse case finding and order immediate cessation.`
        : status === 'high_risk'
        ? `While ${params.purpose} can be lawful, using ${params.vendorType} introduces compliance vulnerabilities under Principle 4.7 Safeguards.`
        : `Your proposed architecture properly aligns with PIPEDA Schedule 1 principles, express consent rules, and accountability safeguards.`,
      remedialSteps: remedialSteps.length > 0 ? remedialSteps : ['Maintain annual privacy impact assessment (PIA) reviews.']
    });
  };

  return (
    <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
      
      {/* Title */}
      <div className="border-b-3 border-black pb-4">
        <div className="flex items-center gap-2">
          <span className="bg-yellow-300 text-black px-2.5 py-1 rounded-lg border-2 border-black font-black text-xs uppercase">
            Interactive Scenario Engine
          </span>
          <h3 className="text-xl font-black text-black">
            CPO Custom Practice Scenario Sandbox
          </h3>
        </div>
        <p className="text-xs font-bold text-gray-700 mt-1">
          Configure custom corporate practices to generate instant simulated OPC legal evaluations.
        </p>
      </div>

      {/* Control Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-bold">
        
        <div className="space-y-1">
          <label className="text-black uppercase tracking-wider text-[11px]">1. Data Collected</label>
          <select
            value={params.dataType}
            onChange={e => setParams({ ...params, dataType: e.target.value })}
            className="w-full p-2.5 bg-amber-50 border-2 border-black rounded-xl text-black font-extrabold cursor-pointer"
          >
            <option value="Biometric Fingerprints">Biometric Facial / Fingerprints</option>
            <option value="Social Insurance Number (SIN)">Social Insurance Number (SIN)</option>
            <option value="Real-time GPS Location">Real-time Smartphone GPS</option>
            <option value="Customer Purchase History">Customer Purchase History</option>
            <option value="Employee Keystrokes & Webcam">Employee Keystrokes & Webcam</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-black uppercase tracking-wider text-[11px]">2. Identified Purpose</label>
          <select
            value={params.purpose}
            onChange={e => setParams({ ...params, purpose: e.target.value })}
            className="w-full p-2.5 bg-amber-50 border-2 border-black rounded-xl text-black font-extrabold cursor-pointer"
          >
            <option value="Employee Workplace Clock-In">Workplace Attendance Verification</option>
            <option value="AI Model Training & Profiling">AI Model Training & Profiling</option>
            <option value="Targeted Ad Retargeting">Third-Party Targeted Ad Retargeting</option>
            <option value="Fraud & Identity Verification">Fraud & Identity Verification</option>
            <option value="Product Delivery Shipping">Product Shipping Delivery</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-black uppercase tracking-wider text-[11px]">3. Consent Mechanism</label>
          <select
            value={params.consentType}
            onChange={e => setParams({ ...params, consentType: e.target.value })}
            className="w-full p-2.5 bg-amber-50 border-2 border-black rounded-xl text-black font-extrabold cursor-pointer"
          >
            <option value="Pre-Checked Box in Employee Onboarding">Pre-Checked Consent Checkbox</option>
            <option value="Explicit Standalone Express Opt-In">Explicit Standalone Express Opt-In</option>
            <option value="Buried in 50-page Terms & Conditions">Buried in 50-page T&C Fine Print</option>
            <option value="Silent Background Collection">Silent Background Tracking</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-black uppercase tracking-wider text-[11px]">4. Vendor Architecture</label>
          <select
            value={params.vendorType}
            onChange={e => setParams({ ...params, vendorType: e.target.value })}
            className="w-full p-2.5 bg-amber-50 border-2 border-black rounded-xl text-black font-extrabold cursor-pointer"
          >
            <option value="US-Based Unencrypted Cloud Processing">US Cloud (Unencrypted)</option>
            <option value="Canadian Encrypted Server with DPA">Canadian Server with Signed DPA</option>
            <option value="Offshore Vendor without DPA">Offshore Vendor without DPA</option>
          </select>
        </div>

      </div>

      <div className="flex justify-center pt-2">
        <button
          onClick={handleEvaluate}
          className="flex items-center gap-2 bg-yellow-300 hover:bg-yellow-400 text-black border-3 border-black px-6 py-3 rounded-2xl font-black text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all"
        >
          <Sparkles className="w-5 h-5 text-black" />
          <span>Run Simulated OPC Audit Evaluation</span>
        </button>
      </div>

      {/* Evaluation Results */}
      {evaluation && (
        <div className={`p-5 rounded-2xl border-3 border-black space-y-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
          evaluation.status === 'violation' 
            ? 'bg-rose-100 text-rose-950' 
            : evaluation.status === 'high_risk' 
            ? 'bg-amber-100 text-amber-950' 
            : 'bg-emerald-100 text-emerald-950'
        }`}>
          
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black/20 pb-3">
            <div className="flex items-center gap-2">
              <span className={`p-2 rounded-xl border-2 border-black font-black text-xl ${
                evaluation.status === 'violation' ? 'bg-rose-500 text-white' : evaluation.status === 'high_risk' ? 'bg-amber-400 text-black' : 'bg-emerald-400 text-black'
              }`}>
                {evaluation.status === 'violation' ? '🚨' : evaluation.status === 'high_risk' ? '⚠️' : '✅'}
              </span>
              <div>
                <h4 className="font-extrabold text-sm uppercase tracking-wider">{evaluation.title}</h4>
                <p className="text-xs font-bold">Compliance Score: {evaluation.score} / 100</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {evaluation.principlesInvolved.map((pr, idx) => (
                <span key={idx} className="bg-white border border-black px-2 py-0.5 rounded text-[10px] font-black uppercase text-black">
                  {pr}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs font-medium leading-relaxed">{evaluation.opcAnalysis}</p>

          <div className="bg-white/80 p-3 rounded-xl border border-black/30 space-y-1">
            <strong className="block text-black font-black text-xs uppercase">Required Corrective Action Steps:</strong>
            <ul className="list-disc list-inside text-xs font-semibold text-gray-800 space-y-1">
              {evaluation.remedialSteps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

    </div>
  );
};
