import React, { useState } from 'react';
import { ArrowLeft, ShieldAlert, Radio, CheckCircle2, AlertTriangle, RefreshCcw, Send } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface VsocSimulatorProps {
  onBack: () => void;
  onAddXp: (amount: number) => void;
}

interface Incident {
  id: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium';
  ecu: string;
  description: string;
  cve: string;
  status: 'Open' | 'Mitigating' | 'Resolved';
}

export const VsocSimulatorTool: React.FC<VsocSimulatorProps> = ({ onBack, onAddXp }) => {
  const [incidents, setIncidents] = useState<Incident[]>([
    {
      id: 'INC-101',
      title: 'Abnormal CAN Bus Replay Attack Detected',
      severity: 'Critical',
      ecu: 'Powertrain Gateway ECU',
      description: 'Multiple spoofed diagnostic session request frames received on CAN ID 0x7DF without challenge-response authentication.',
      cve: 'CVE-2026-4891',
      status: 'Open'
    },
    {
      id: 'INC-102',
      title: 'TLS Certificate Validation Bypass in Infotainment',
      severity: 'High',
      ecu: 'IVI Telematics Unit',
      description: 'Insecure certificate pinning allows interception of cloud diagnostic payloads over public Wi-Fi hotspots.',
      cve: 'CVE-2026-8821',
      status: 'Open'
    },
    {
      id: 'INC-103',
      title: 'Bluetooth Low Energy Brute-Force Pairing Attempt',
      severity: 'Medium',
      ecu: 'Passive Keyless Entry (PKE)',
      description: 'High frequency pairing request collisions detected at VIN rear antenna sensor.',
      cve: 'CVE-2026-1140',
      status: 'Open'
    }
  ]);

  const [selectedIncId, setSelectedIncId] = useState<string>('INC-101');
  const [actionLog, setActionLog] = useState<string[]>([]);

  const selectedIncident = incidents.find(i => i.id === selectedIncId) || incidents[0];

  const handleDeployPatch = (actionName: string) => {
    soundFX.playSuccess();
    setActionLog(prev => [`[VSOC ACTION] Deployed countermeasures for ${selectedIncident.id}: ${actionName}`, ...prev]);
    setIncidents(prev => prev.map(inc => inc.id === selectedIncident.id ? { ...inc, status: 'Resolved' } : inc));
    onAddXp(100);
  };

  const handleReset = () => {
    soundFX.playClick();
    setIncidents([
      {
        id: 'INC-101',
        title: 'Abnormal CAN Bus Replay Attack Detected',
        severity: 'Critical',
        ecu: 'Powertrain Gateway ECU',
        description: 'Multiple spoofed diagnostic session request frames received on CAN ID 0x7DF without challenge-response authentication.',
        cve: 'CVE-2026-4891',
        status: 'Open'
      },
      {
        id: 'INC-102',
        title: 'TLS Certificate Validation Bypass in Infotainment',
        severity: 'High',
        ecu: 'IVI Telematics Unit',
        description: 'Insecure certificate pinning allows interception of cloud diagnostic payloads over public Wi-Fi hotspots.',
        cve: 'CVE-2026-8821',
        status: 'Open'
      },
      {
        id: 'INC-103',
        title: 'Bluetooth Low Energy Brute-Force Pairing Attempt',
        severity: 'Medium',
        ecu: 'Passive Keyless Entry (PKE)',
        description: 'High frequency pairing request collisions detected at VIN rear antenna sensor.',
        cve: 'CVE-2026-1140',
        status: 'Open'
      }
    ]);
    setActionLog([]);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>
        <div className="flex items-center gap-2 bg-yellow-300 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] font-black text-slate-900">
          <Radio className="w-5 h-5 animate-pulse text-rose-600" />
          <span>VSOC Live Incident & OTA Patch Simulator (Clause 16)</span>
        </div>
      </div>

      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-2 border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Vehicle Security Operations Center (VSOC)</h2>
            <p className="text-slate-600 text-sm">Monitor connected vehicle telemetry, triage incoming CVE alerts, and dispatch cryptographic OTA patches instantly.</p>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 rounded-xl font-bold text-xs text-slate-800 shadow-[2px_2px_0_0_#0f172a]"
          >
            <RefreshCcw className="w-3.5 h-3.5" /> Reset Telemetry
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Incidents List */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider">Active Threat Queue</h3>
            {incidents.map((inc) => (
              <div
                key={inc.id}
                onClick={() => { soundFX.playClick(); setSelectedIncId(inc.id); }}
                className={`p-4 rounded-2xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] cursor-pointer transition-all ${
                  selectedIncId === inc.id ? 'bg-amber-100' : 'bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-black bg-slate-900 text-yellow-300 px-2 py-0.5 rounded">
                    {inc.id}
                  </span>
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${
                    inc.severity === 'Critical' ? 'bg-rose-200 text-rose-950 border-rose-900' : 'bg-amber-200 text-amber-950 border-amber-900'
                  }`}>
                    {inc.severity}
                  </span>
                </div>
                <h4 className="font-black text-slate-900 text-sm mb-1 line-clamp-1">{inc.title}</h4>
                <div className="flex items-center justify-between text-xs text-slate-600 mt-2">
                  <span>{inc.ecu}</span>
                  <span className={`font-bold ${inc.status === 'Resolved' ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {inc.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Incident Detail & Actions */}
          <div className="lg:col-span-2 bg-slate-50 border-3 border-slate-900 rounded-2xl p-6 shadow-[5px_5px_0_0_#0f172a] space-y-6">
            <div className="flex items-center justify-between border-b-2 border-slate-200 pb-3">
              <div>
                <span className="text-xs font-mono font-bold bg-yellow-300 text-slate-900 px-2.5 py-1 rounded border border-slate-900">
                  {selectedIncident.cve}
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-2">{selectedIncident.title}</h3>
              </div>
              <span className={`px-3 py-1 rounded-xl border-2 font-black text-xs ${
                selectedIncident.status === 'Resolved' ? 'bg-emerald-200 border-emerald-900 text-emerald-950' : 'bg-rose-200 border-rose-900 text-rose-950'
              }`}>
                Status: {selectedIncident.status}
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <div className="text-xs font-black uppercase text-slate-500">Affected ECU Module</div>
                <div className="font-bold text-slate-900 text-sm">{selectedIncident.ecu}</div>
              </div>
              <div>
                <div className="text-xs font-black uppercase text-slate-500">Threat Telemetry Description</div>
                <p className="text-slate-800 text-sm bg-white p-3 rounded-xl border-2 border-slate-300 font-medium">
                  {selectedIncident.description}
                </p>
              </div>
            </div>

            {selectedIncident.status !== 'Resolved' ? (
              <div className="space-y-3 pt-4 border-t-2 border-slate-200">
                <div className="text-xs font-black uppercase text-slate-900">Dispatch ISO 21434 Incident Response / OTA Countermeasure:</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => handleDeployPatch('Signed OTA Firmware Patch & Revoke Compromised Certificate')}
                    className="p-3 bg-yellow-300 hover:bg-yellow-400 border-2 border-slate-900 rounded-xl font-black text-xs text-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" /> Deploy Signed OTA Patch
                  </button>
                  <button
                    onClick={() => handleDeployPatch('Hardware Security Module (HSM) Key Rotation & CAN Bus Firewall Rule')}
                    className="p-3 bg-sky-300 hover:bg-sky-400 border-2 border-slate-900 rounded-xl font-black text-xs text-slate-900 shadow-[3px_3px_0_0_#0f172a] flex items-center justify-center gap-2"
                  >
                    <ShieldAlert className="w-4 h-4" /> Enforce CAN Firewall / HSM
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-emerald-100 border-2 border-emerald-900 rounded-xl flex items-center gap-3 text-emerald-950 font-black">
                <CheckCircle2 className="w-6 h-6 text-emerald-800 shrink-0" />
                <span>Incident successfully triaged and patched across connected vehicle fleet via secure OTA channel!</span>
              </div>
            )}

            {actionLog.length > 0 && (
              <div className="pt-4 border-t-2 border-slate-200">
                <div className="text-xs font-black uppercase text-slate-500 mb-2">Audit Action Log</div>
                <div className="bg-slate-900 text-yellow-300 p-3 rounded-xl font-mono text-xs space-y-1 max-h-32 overflow-y-auto">
                  {actionLog.map((log, i) => (
                    <div key={i}>{log}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
