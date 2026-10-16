import React, { useState } from 'react';
import { Network, CheckCircle2, ShieldCheck, AlertTriangle, RefreshCw, Zap } from 'lucide-react';

interface NetworkNode {
  id: string;
  name: string;
  correctZone: 'dmz' | 'corp' | 'scada' | 'guest';
  description: string;
}

const NODES: NetworkNode[] = [
  { id: 'waf', name: 'Web Application Firewall (WAF)', correctZone: 'dmz', description: 'Filters incoming HTTPS traffic for public citizen portals.' },
  { id: 'pub_web', name: 'Public Customer Web Portal', correctZone: 'dmz', description: 'External facing server hosted in DMZ.' },
  { id: 'corp_ad', name: 'Corporate Active Directory (AD)', correctZone: 'corp', description: 'Internal employee authentication server.' },
  { id: 'jump_mfa', name: 'MFA Bastion / Jump Host', correctZone: 'corp', description: 'Monitored jump server required for admin SCADA access.' },
  { id: 'scada_plc', name: 'Power Grid SCADA Controller', correctZone: 'scada', description: 'Critical Operational Technology (OT) physical grid sensor.' },
  { id: 'guest_wifi', name: 'Visitor Guest Wi-Fi AP', correctZone: 'guest', description: 'Unauthenticated visitor internet access point.' },
];

interface Props {
  onGameComplete?: (score: number) => void;
}

export const NetworkTopologyMiniGame: React.FC<Props> = ({ onGameComplete }) => {
  const [placements, setPlacements] = useState<Record<string, 'dmz' | 'corp' | 'scada' | 'guest'>>({
    waf: 'dmz',
    pub_web: 'dmz',
    corp_ad: 'corp',
    jump_mfa: 'corp',
    scada_plc: 'scada',
    guest_wifi: 'guest',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleZoneChange = (nodeId: string, zone: 'dmz' | 'corp' | 'scada' | 'guest') => {
    setPlacements((prev) => ({ ...prev, [nodeId]: zone }));
  };

  const calculateScore = () => {
    let correct = 0;
    NODES.forEach((n) => {
      if (placements[n.id] === n.correctZone) correct += 1;
    });
    return Math.round((correct / NODES.length) * 100);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const score = calculateScore();
    if (onGameComplete) onGameComplete(score);
  };

  return (
    <div className="app-panel bg-white p-6 rounded-2xl bg-halftone-dots space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b-3 border-black pb-3">
        <div className="flex items-center gap-2">
          <Network className="w-7 h-7 text-indigo-600" />
          <h2 className="font-app-header text-2xl text-black">
            MINI-GAME: NESA NETWORK TOPOLOGY SEGMENTER (T5.1)
          </h2>
        </div>
        <span className="bg-indigo-400 text-black border-2 border-black font-app-header px-3 py-1 rounded text-xs shadow">
          FIREWALL TACTICIAN
        </span>
      </div>

      <p className="font-sans-ui text-sm font-semibold text-gray-700 bg-indigo-50 p-3 rounded-xl border-2 border-indigo-200">
        🛡️ <strong>Topology Directive:</strong> NESA T5.1 mandates zero flat networks. Place each asset in its designated network zone to prevent lateral ransomware movement.
      </p>

      {/* Network Nodes Setup Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {NODES.map((node) => {
          const currentZone = placements[node.id];
          const isCorrect = submitted && currentZone === node.correctZone;

          return (
            <div
              key={node.id}
              className={`app-panel p-4 rounded-xl space-y-2 font-sans-ui transition ${
                submitted
                  ? isCorrect
                    ? 'bg-emerald-50 border-emerald-600'
                    : 'bg-rose-50 border-rose-600'
                  : 'bg-white border-black'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-app-header text-base text-black">{node.name}</span>
                {submitted && (
                  <span
                    className={`font-app-header text-xs px-2 py-0.5 rounded border ${
                      isCorrect ? 'bg-emerald-400 text-black' : 'bg-rose-500 text-white'
                    }`}
                  >
                    {isCorrect ? '✓ VALIDATED' : '❌ INCORRECT ZONE'}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 font-medium">{node.description}</p>

              <div>
                <label className="font-app-header text-xs text-black block mb-1">
                  Assign Network Zone (NESA T5.1):
                </label>
                <select
                  disabled={submitted}
                  value={currentZone}
                  onChange={(e) => handleZoneChange(node.id, e.target.value as any)}
                  className="w-full font-sans-ui p-2 text-xs font-bold rounded-lg border-2 border-black bg-white"
                >
                  <option value="dmz">Zone A: Perimeter DMZ Subnet</option>
                  <option value="corp">Zone B: Internal Corporate IT Subnet</option>
                  <option value="scada">Zone C: Isolated SCADA OT Air-Gapped Subnet</option>
                  <option value="guest">Zone D: Isolated Guest Wireless Network</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>

      {/* Validation Controls */}
      {!submitted ? (
        <div className="flex justify-end pt-2">
          <button
            onClick={handleSubmit}
            className="app-btn bg-indigo-500 hover:bg-indigo-400 text-white px-8 py-3 rounded-xl text-lg font-bold shadow"
          >
            VALIDATE NETWORK SEGMENTATION
          </button>
        </div>
      ) : (
        <div className="app-panel bg-yellow-100 p-5 rounded-xl border-3 border-black text-center space-y-3 app-pop">
          <Zap className="w-10 h-10 text-yellow-600 mx-auto fill-yellow-400" />
          <h3 className="font-app-header text-2xl text-black">
            TOPOLOGY ACCURACY: {calculateScore()}%
          </h3>
          <p className="font-sans-ui text-sm text-black font-semibold">
            {calculateScore() >= 80
              ? "🎉 Network Fortified! Badge 'Topology Tactician' Unlocked!"
              : "Ensure SCADA OT assets are isolated in Zone C and WAF portals remain in Zone A."}
          </p>
        </div>
      )}
    </div>
  );
};
