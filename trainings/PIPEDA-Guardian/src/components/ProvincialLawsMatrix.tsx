import React, { useState } from 'react';
import { soundEffects } from '../utils/soundEffects';
import { ShieldCheck, Scale, Globe, Building, AlertTriangle } from 'lucide-react';

export const ProvincialLawsMatrix: React.FC = () => {
  const [selectedJurisdiction, setSelectedJurisdiction] = useState<'all' | 'alberta' | 'bc' | 'quebec' | 'ontario'>('all');

  return (
    <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
      
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-purple-300 text-black px-2.5 py-1 rounded-lg border-2 border-black font-black text-xs uppercase">
              Jurisdictional Mapping
            </span>
            <h3 className="text-xl font-black text-black">
              PIPEDA vs Provincial Privacy Laws Matrix
            </h3>
          </div>
          <p className="text-xs font-bold text-gray-700 mt-1">
            Understanding "Substantially Similar" provincial privacy frameworks across Canadian provinces.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          {[
            { id: 'all', label: 'All Jurisdictions' },
            { id: 'alberta', label: 'Alberta PIPA' },
            { id: 'bc', label: 'BC PIPA' },
            { id: 'quebec', label: 'Quebec Law 25' },
            { id: 'ontario', label: 'Ontario PHIPA' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                soundEffects.playPop();
                setSelectedJurisdiction(tab.id as any);
              }}
              className={`px-3 py-1.5 rounded-xl border-2 border-black font-black transition-all ${
                selectedJurisdiction === tab.id
                  ? 'bg-yellow-300 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-3 border-black rounded-2xl overflow-hidden">
          <thead className="bg-yellow-300 border-b-3 border-black font-black uppercase text-black">
            <tr>
              <th className="p-3 border-r-2 border-black">Key Dimension</th>
              <th className="p-3 border-r-2 border-black">PIPEDA (Federal)</th>
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'alberta') && (
                <th className="p-3 border-r-2 border-black">Alberta PIPA</th>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'bc') && (
                <th className="p-3 border-r-2 border-black">BC PIPA</th>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'quebec') && (
                <th className="p-3 border-r-2 border-black bg-pink-100">Quebec Law 25</th>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'ontario') && (
                <th className="p-3">Ontario PHIPA</th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y-2 divide-black bg-white font-medium text-gray-900">
            <tr>
              <td className="p-3 border-r-2 border-black font-extrabold bg-gray-50">Scope & Applicability</td>
              <td className="p-3 border-r-2 border-black">Commercial activities in provinces without substantially similar laws, plus intra-provincial cross-border data.</td>
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'alberta') && (
                <td className="p-3 border-r-2 border-black">All private sector organizations in AB, including employee data.</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'bc') && (
                <td className="p-3 border-r-2 border-black">Private sector orgs & non-profits in BC, including employee data.</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'quebec') && (
                <td className="p-3 border-r-2 border-black font-bold text-purple-900">All commercial businesses operating in Quebec. Highest standards in Canada.</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'ontario') && (
                <td className="p-3">Health information custodians (hospitals, doctors, clinics) in Ontario.</td>
              )}
            </tr>

            <tr>
              <td className="p-3 border-r-2 border-black font-extrabold bg-gray-50">Max Administrative Penalties</td>
              <td className="p-3 border-r-2 border-black font-bold text-amber-800">$100,000 for specific offenses via Federal Court.</td>
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'alberta') && (
                <td className="p-3 border-r-2 border-black">$10,000 for individuals / $100,000 for corporations.</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'bc') && (
                <td className="p-3 border-r-2 border-black">$10,000 for individuals / $100,000 for corporations.</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'quebec') && (
                <td className="p-3 border-r-2 border-black font-black text-rose-700 bg-rose-50">Up to $10,000,000 or 2% of worldwide turnover (administrative penalty) / 4% global turnover for criminal penal offenses.</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'ontario') && (
                <td className="p-3 font-bold text-amber-800">$200,000 for individuals / $1,000,000 for corporations.</td>
              )}
            </tr>

            <tr>
              <td className="p-3 border-r-2 border-black font-extrabold bg-gray-50">Mandatory Breach Reporting</td>
              <td className="p-3 border-r-2 border-black">Required if breach creates a Real Risk of Significant Harm (RROSH).</td>
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'alberta') && (
                <td className="p-3 border-r-2 border-black">Mandatory to notify AB OIPC without unreasonable delay if RROSH exists.</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'bc') && (
                <td className="p-3 border-r-2 border-black">Currently voluntary (proposed statutory amendment to match AB).</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'quebec') && (
                <td className="p-3 border-r-2 border-black font-bold">Mandatory to notify CAI (Commission d'accès à l'information) & individuals for risk of serious injury.</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'ontario') && (
                <td className="p-3">Mandatory to notify IPC Ontario & affected individuals for unauthorized health record access.</td>
              )}
            </tr>

            <tr>
              <td className="p-3 border-r-2 border-black font-extrabold bg-gray-50">Privacy Impact Assessment (PIA)</td>
              <td className="p-3 border-r-2 border-black">Recommended best practice, not mandatory under PIPEDA (CPPA proposes).</td>
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'alberta') && (
                <td className="p-3 border-r-2 border-black">Recommended for high risk systems.</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'bc') && (
                <td className="p-3 border-r-2 border-black">Mandatory for public bodies.</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'quebec') && (
                <td className="p-3 border-r-2 border-black font-black text-emerald-800 bg-emerald-50">MANDATORY for all IT projects & cross-border data transfers outside Quebec.</td>
              )}
              {(selectedJurisdiction === 'all' || selectedJurisdiction === 'ontario') && (
                <td className="p-3">Mandatory for electronic health databases.</td>
              )}
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
};
