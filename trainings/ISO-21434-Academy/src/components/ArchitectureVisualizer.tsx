import React, { useState } from 'react';
import { ArrowLeft, Cpu, Shield, Lock, Zap, CheckCircle2 } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface ArchitectureVisualizerProps {
  onBack: () => void;
  onAddXp: (amount: number) => void;
}

export const ArchitectureVisualizer: React.FC<ArchitectureVisualizerProps> = ({ onBack, onAddXp }) => {
  const [selectedNode, setSelectedNode] = useState<'hsm' | 'gateway' | 'ivi' | 'can'>('hsm');

  const nodeDetails = {
    hsm: {
      title: 'Hardware Security Module (HSM) - Clause 12',
      badge: 'Root of Trust',
      desc: 'A dedicated tamper-resistant cryptographic processor isolated from the main application core. Stores private keys, performs asymmetric signature verification for Secure Boot, and executes secure cryptographic operations.',
      specs: ['Asymmetric / Symmetric Accelerators', 'Secure Non-Volatile Memory (NVM)', 'Physical Tamper Detection', 'Execution Isolation (Core-in-Core)']
    },
    gateway: {
      title: 'Secure Gateway & Firewall ECU - Clause 11 / 15',
      badge: 'Network Perimeter',
      desc: 'Acts as the central routing hub between vehicle sub-domains (Powertrain, Infotainment, ADAS, Body). Enforces CAN bus firewalls, message authentication codes (SecOC), and packet inspection.',
      specs: ['SecOC Freshness Value Counter', 'Deep Packet Inspection (DPI)', 'CAN FD / Ethernet Routing', 'Intrusion Detection System (IDS) Sensor']
    },
    ivi: {
      title: 'In-Vehicle Infotainment (IVI) & Telematics - Clause 13 / 16',
      badge: 'Wireless Interface',
      desc: 'Manages Bluetooth, Wi-Fi 6, 5G cellular modem, and over-the-air (OTA) update client. Isolated via hypervisor virtual machines from critical vehicle dynamics networks.',
      specs: ['Hypervisor VM Isolation', 'TLS 1.3 / Certificate Pinning', 'OTA Update Client & Verification', 'Sandbox App Containerization']
    },
    can: {
      title: 'CAN / Automotive Ethernet Bus - Clause 14',
      badge: 'Communication Backbone',
      desc: 'Real-time vehicle bus carrying critical control frames. Protected against eavesdropping and spoofing using cryptographic Message Authentication Codes (MAC) per AUTOSAR SecOC standards.',
      specs: ['AUTOSAR SecOC (Secure Onboard Comm)', 'Bus Segmentation & VLANs', 'Physical Layer Anomaly Detection', 'Differential Voltage Shielding']
    }
  };

  const current = nodeDetails[selectedNode];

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
          <Cpu className="w-5 h-5" />
          <span>Automotive Cybersecurity Architecture Explorer</span>
        </div>
      </div>

      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#0f172a] space-y-6">
        <div className="border-b-2 border-slate-200 pb-4">
          <h2 className="text-2xl font-black text-slate-900">Vehicle E/E Architecture & Cryptographic Key Management</h2>
          <p className="text-slate-600 text-sm">Click on architectural nodes below to inspect ISO 21434 hardware/software security allocations.</p>
        </div>

        {/* Interactive Architecture Nodes Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => { soundFX.playClick(); setSelectedNode('hsm'); onAddXp(10); }}
            className={`p-4 rounded-2xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] text-left transition-all ${
              selectedNode === 'hsm' ? 'bg-amber-300 -translate-y-1' : 'bg-white hover:bg-slate-50'
            }`}
          >
            <Lock className="w-6 h-6 text-slate-900 mb-2" />
            <div className="font-black text-slate-900 text-sm">HSM Enclave</div>
            <div className="text-[10px] font-bold text-slate-700 mt-1">Clause 12</div>
          </button>

          <button
            onClick={() => { soundFX.playClick(); setSelectedNode('gateway'); onAddXp(10); }}
            className={`p-4 rounded-2xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] text-left transition-all ${
              selectedNode === 'gateway' ? 'bg-sky-300 -translate-y-1' : 'bg-white hover:bg-slate-50'
            }`}
          >
            <Shield className="w-6 h-6 text-slate-900 mb-2" />
            <div className="font-black text-slate-900 text-sm">Secure Gateway</div>
            <div className="text-[10px] font-bold text-slate-700 mt-1">Clause 11 / 15</div>
          </button>

          <button
            onClick={() => { soundFX.playClick(); setSelectedNode('ivi'); onAddXp(10); }}
            className={`p-4 rounded-2xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] text-left transition-all ${
              selectedNode === 'ivi' ? 'bg-emerald-300 -translate-y-1' : 'bg-white hover:bg-slate-50'
            }`}
          >
            <Zap className="w-6 h-6 text-slate-900 mb-2" />
            <div className="font-black text-slate-900 text-sm">IVI / Telematics</div>
            <div className="text-[10px] font-bold text-slate-700 mt-1">Clause 13 / 16</div>
          </button>

          <button
            onClick={() => { soundFX.playClick(); setSelectedNode('can'); onAddXp(10); }}
            className={`p-4 rounded-2xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] text-left transition-all ${
              selectedNode === 'can' ? 'bg-purple-300 -translate-y-1' : 'bg-white hover:bg-slate-50'
            }`}
          >
            <Cpu className="w-6 h-6 text-slate-900 mb-2" />
            <div className="font-black text-slate-900 text-sm">CAN Bus / SecOC</div>
            <div className="text-[10px] font-bold text-slate-700 mt-1">Clause 14</div>
          </button>
        </div>

        {/* Node Detailed Information Box */}
        <div className="bg-slate-50 border-3 border-slate-900 rounded-2xl p-6 md:p-8 shadow-[6px_6px_0_0_#0f172a] space-y-4">
          <div className="flex items-center justify-between border-b-2 border-slate-200 pb-3">
            <h3 className="text-xl font-black text-slate-900">{current.title}</h3>
            <span className="text-xs font-black uppercase bg-yellow-300 text-slate-900 px-3 py-1 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a]">
              {current.badge}
            </span>
          </div>

          <p className="text-slate-700 text-base font-medium leading-relaxed">
            {current.desc}
          </p>

          <div>
            <div className="text-xs font-black uppercase text-slate-500 mb-3">Key Security Features & Specifications</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {current.specs.map((spec, idx) => (
                <div key={idx} className="bg-white p-3 rounded-xl border-2 border-slate-300 flex items-center gap-3 font-bold text-slate-900 text-sm shadow-[2px_2px_0_0_#0f172a]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
