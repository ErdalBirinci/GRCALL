import React, { useState } from 'react';
import { Layers, ShieldAlert, CheckCircle, Info, Sparkles, HelpCircle } from 'lucide-react';

interface Props {
  onTierAssigned?: (tier: 'T1' | 'T2' | 'T3' | 'T4') => void;
  onClose?: () => void;
}

export const TierCalculatorModal: React.FC<Props> = ({ onTierAssigned, onClose }) => {
  const [sector, setSector] = useState<'cni' | 'gov' | 'finance' | 'health' | 'commercial'>('cni');
  const [isCniAsset, setIsCniAsset] = useState<boolean>(true);
  const [disruptionImpact, setDisruptionImpact] = useState<'national' | 'regional' | 'local' | 'minimal'>('national');
  const [calculatedTier, setCalculatedTier] = useState<'T1' | 'T2' | 'T3' | 'T4'>('T1');
  const [hasCalculated, setHasCalculated] = useState(false);

  const calculateTier = () => {
    let resultTier: 'T1' | 'T2' | 'T3' | 'T4' = 'T4';

    if (isCniAsset || sector === 'cni' || disruptionImpact === 'national') {
      resultTier = 'T1';
    } else if (sector === 'gov' || sector === 'finance' || disruptionImpact === 'regional') {
      resultTier = 'T2';
    } else if (sector === 'health' || disruptionImpact === 'local') {
      resultTier = 'T3';
    } else {
      resultTier = 'T4';
    }

    setCalculatedTier(resultTier);
    setHasCalculated(true);

    if (onTierAssigned) {
      onTierAssigned(resultTier);
    }
  };

  const getTierDetails = (tier: 'T1' | 'T2' | 'T3' | 'T4') => {
    switch (tier) {
      case 'T1':
        return {
          title: 'Tier 1 — Critical National Infrastructure (CNI)',
          controlsCount: '188 Controls (Full Management & Technical Controls)',
          auditFrequency: 'Annual Independent External NESA Audit Mandatory',
          color: 'bg-rose-500 text-white',
          desc: 'Applies to entities operating critical infrastructure (Power, Energy, Water, Defense, Central Banking). High national security impact.'
        };
      case 'T2':
        return {
          title: 'Tier 2 — High Impact / Sector Critical',
          controlsCount: '~140 Controls (All High-Priority Controls)',
          auditFrequency: 'Annual Independent External Audit Mandated',
          color: 'bg-amber-400 text-black',
          desc: 'Entities with significant economic or public safety impact (Government Portals, Major Telecoms, Financial Clearing).'
        };
      case 'T3':
        return {
          title: 'Tier 3 — Moderate Impact Entity',
          controlsCount: '~90 Controls (Core Technical & Management Controls)',
          auditFrequency: 'Biennial External Audit / Annual Internal Review',
          color: 'bg-cyan-400 text-black',
          desc: 'Entities providing moderate services without direct physical CNI risks.'
        };
      default:
        return {
          title: 'Tier 4 — Baseline / Low Risk Entity',
          controlsCount: '~35 Baseline Controls',
          auditFrequency: 'Annual Self-Assessment Audit',
          color: 'bg-emerald-400 text-black',
          desc: 'Basic commercial or support entities seeking essential cybersecurity baseline compliance.'
        };
    }
  };

  const details = getTierDetails(calculatedTier);

  return (
    <div className="app-panel bg-white p-6 rounded-2xl bg-halftone-dots space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b-3 border-black pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-7 h-7 text-yellow-500" />
          <h2 className="font-app-header text-2xl text-black">
            INTERACTIVE NESA TIER CALCULATOR (T1 - T4)
          </h2>
        </div>
        <span className="bg-yellow-400 border-2 border-black font-app-header px-3 py-0.5 rounded text-xs shadow">
          OFFICIAL NESATOOL
        </span>
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sector Selection */}
        <div className="app-panel bg-yellow-50 p-4 rounded-xl border-2 border-black space-y-2">
          <label className="font-app-header text-lg text-black block">
            1. Sector Classification:
          </label>
          <select
            value={sector}
            onChange={(e) => setSector(e.target.value as any)}
            className="w-full font-sans-ui p-2.5 rounded-lg border-2 border-black bg-white font-semibold text-sm shadow"
          >
            <option value="cni">Energy, Water, Power, Defense (CNI)</option>
            <option value="gov">Federal / Local Government Entity</option>
            <option value="finance">Banking & Financial Services</option>
            <option value="health">Healthcare & Critical Public Hospitals</option>
            <option value="commercial">Commercial / Educational Services</option>
          </select>
        </div>

        {/* CNI Status Toggle */}
        <div className="app-panel bg-cyan-50 p-4 rounded-xl border-2 border-black space-y-2">
          <label className="font-app-header text-lg text-black block">
            2. Operates Critical Infrastructure (CNI)?
          </label>
          <div className="flex gap-3 pt-1">
            <button
              onClick={() => setIsCniAsset(true)}
              className={`flex-1 py-2 rounded-lg font-app-header text-base border-2 border-black shadow transition ${
                isCniAsset ? 'bg-rose-500 text-white' : 'bg-white text-black'
              }`}
            >
              YES (CNI Asset)
            </button>
            <button
              onClick={() => setIsCniAsset(false)}
              className={`flex-1 py-2 rounded-lg font-app-header text-base border-2 border-black shadow transition ${
                !isCniAsset ? 'bg-emerald-400 text-black' : 'bg-white text-black'
              }`}
            >
              NO (Standard Asset)
            </button>
          </div>
        </div>

        {/* Impact Severity */}
        <div className="app-panel bg-emerald-50 p-4 rounded-xl border-2 border-black space-y-2 md:col-span-2">
          <label className="font-app-header text-lg text-black block">
            3. National Service Disruption Impact:
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              { id: 'national', label: 'CRITICAL NATIONAL', sub: 'UAE Threat Level' },
              { id: 'regional', label: 'SIGNIFICANT', sub: 'Emirate-Wide' },
              { id: 'local', label: 'MODERATE', sub: 'Local Services' },
              { id: 'minimal', label: 'MINIMAL', sub: 'Internal Only' },
            ].map((imp) => (
              <button
                key={imp.id}
                onClick={() => setDisruptionImpact(imp.id as any)}
                className={`p-2.5 rounded-lg border-2 border-black text-center font-sans-ui text-xs font-bold shadow transition ${
                  disruptionImpact === imp.id
                    ? 'bg-black text-yellow-300 scale-105'
                    : 'bg-white text-black hover:bg-gray-100'
                }`}
              >
                <div>{imp.label}</div>
                <div className="text-[10px] opacity-80">{imp.sub}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Calculate Button */}
      <div className="flex justify-center pt-2">
        <button
          onClick={calculateTier}
          className="app-btn bg-yellow-400 hover:bg-yellow-300 text-black px-10 py-3 rounded-xl text-xl font-bold flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <Sparkles className="w-6 h-6 fill-black" />
          CALCULATE NESA TIER
        </button>
      </div>

      {/* Calculated Result Card */}
      {hasCalculated && (
        <div className="app-panel bg-white p-6 rounded-2xl border-3 border-black space-y-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] app-pop">
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <span className={`font-app-header px-4 py-1.5 rounded-lg text-lg border-2 border-black shadow ${details.color}`}>
              {calculatedTier} CALCULATED
            </span>
            <div className="flex items-center gap-1 text-emerald-600 font-bold text-sm font-sans-ui">
              <CheckCircle className="w-5 h-5" />
              Badge Awarded: Tier Specialist!
            </div>
          </div>

          <h3 className="font-app-header text-2xl text-black">{details.title}</h3>
          <p className="font-sans-ui text-gray-800 text-sm font-semibold leading-relaxed">
            {details.desc}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            <div className="bg-amber-50 p-3 rounded-xl border-2 border-amber-300 font-sans-ui text-xs">
              <span className="font-bold block text-black">Mandatory Controls:</span>
              <span className="text-amber-900 font-semibold">{details.controlsCount}</span>
            </div>
            <div className="bg-cyan-50 p-3 rounded-xl border-2 border-cyan-300 font-sans-ui text-xs">
              <span className="font-bold block text-black">Audit Requirement:</span>
              <span className="text-cyan-900 font-semibold">{details.auditFrequency}</span>
            </div>
          </div>

          {onClose && (
            <div className="flex justify-end pt-3">
              <button
                onClick={onClose}
                className="app-btn bg-black text-yellow-300 px-6 py-2 rounded-xl text-base"
              >
                Apply Tier & Continue
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
