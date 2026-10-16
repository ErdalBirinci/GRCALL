import React, { useState, useEffect } from 'react';
import { soundFx } from '../utils/soundEffects';
import { ShieldAlert, Zap, AlertTriangle, CheckCircle2, Lock, Cpu, Server, Activity } from 'lucide-react';

export const IncidentSimulator: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [plantHealth, setPlantHealth] = useState(100);
  const [containmentRate, setContainmentRate] = useState(20);
  const [logs, setLogs] = useState<string[]>([
    '⚡ 06:45:00 AM - Shadow Packet launches coordinated multi-vector assault!',
    '🚨 ALERT: Unauthorized Modbus FC 16 write flood targeting Water Plant Chlorination PLC-102!',
    '🚨 ALERT: Substation 4 Gas Valve remote setpoint altered to 450 PSI!',
    '🚨 ALERT: HMI Workstation WS-09 attempting unauthorized SSH outbound connection.'
  ]);

  const [actionsTaken, setActionsTaken] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const takeTacticalAction = (actionId: string, label: string, iecRef: string, healthBoost: number, containBoost: number) => {
    if (actionsTaken.includes(actionId)) return;

    soundFx.playZap();
    setActionsTaken(prev => [...prev, actionId]);
    const newHealth = Math.min(100, plantHealth + healthBoost);
    const newContain = Math.min(100, containmentRate + containBoost);
    setPlantHealth(newHealth);
    setContainmentRate(newContain);

    setLogs(prev => [
      `🛡️ COMMAND ACTION: ${label} executed! [${iecRef}]`,
      ...prev
    ]);

    if (newContain >= 80 || actionsTaken.length >= 4) {
      setTimeout(() => {
        setIsFinished(true);
        soundFx.playSuccess();
      }, 800);
    }
  };

  return (
    <div className="bg-red-950 text-white border-4 border-black rounded-xl p-5 md:p-6 shadow-[8px_8px_0px_#000] my-6 font-mono">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b-2 border-red-700 pb-3 mb-5 gap-2">
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-yellow-400 animate-bounce" />
          <h3 className="font-black text-xl text-yellow-400 uppercase tracking-wider">
            TITAN OT INCIDENT COMMAND CONSOLE
          </h3>
        </div>
        <span className="bg-red-600 text-white font-black text-xs px-3 py-1 border border-black rounded animate-pulse">
          LIVE CYBER ATTACK IN PROGRESS
        </span>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-900 border-2 border-red-600 p-3 rounded">
          <span className="text-xs font-bold text-slate-400">PLANT INTEGRITY:</span>
          <div className="flex items-center justify-between mt-1">
            <span className={`text-2xl font-black ${plantHealth > 60 ? 'text-emerald-400' : 'text-red-500'}`}>
              {plantHealth}%
            </span>
            <div className="w-32 bg-slate-800 h-3 border border-slate-700 rounded overflow-hidden">
              <div className={`h-full ${plantHealth > 60 ? 'bg-emerald-400' : 'bg-red-500'}`} style={{ width: `${plantHealth}%` }}></div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border-2 border-yellow-500 p-3 rounded">
          <span className="text-xs font-bold text-slate-400">ATTACK CONTAINMENT:</span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-2xl font-black text-yellow-400">{containmentRate}%</span>
            <div className="w-32 bg-slate-800 h-3 border border-slate-700 rounded overflow-hidden">
              <div className="h-full bg-yellow-400" style={{ width: `${containmentRate}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Incident Command Tactical Actions */}
      <div className="mb-6">
        <h4 className="text-xs font-bold text-yellow-400 uppercase mb-3">SELECT IEC 62443 DEFENSIVE COMMANDS:</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <button
            onClick={() => takeTacticalAction('a1', 'Activate Physical Unidirectional Data Diode on Level 3', 'IEC 62443-3-2 FR5', 10, 25)}
            disabled={actionsTaken.includes('a1')}
            className={`p-3 border-2 border-black rounded text-left font-bold transition-all ${
              actionsTaken.includes('a1')
                ? 'bg-slate-800 text-slate-500 border-slate-700'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[3px_3px_0px_#000]'
            }`}
          >
            🛡️ 1. ACTIVATE UNIDIRECTIONAL DATA DIODE (FR5)
            <span className="block text-[10px] font-normal text-emerald-200 mt-1">Physically isolates Level 3 to prevent inbound packet traversal.</span>
          </button>

          <button
            onClick={() => takeTacticalAction('a2', 'Engage Physical SIS Emergency Shutdown Interlock', 'IEC 62443-3-3 FR2', 15, 20)}
            disabled={actionsTaken.includes('a2')}
            className={`p-3 border-2 border-black rounded text-left font-bold transition-all ${
              actionsTaken.includes('a2')
                ? 'bg-slate-800 text-slate-500 border-slate-700'
                : 'bg-yellow-500 hover:bg-yellow-400 text-black shadow-[3px_3px_0px_#000]'
            }`}
          >
            ⚡ 2. ENGAGE PHYSICAL SIS SAFETY INTERLOCK (FR2)
            <span className="block text-[10px] font-normal text-black/80 mt-1">Overrides digital network commands with hardware valve interlocks.</span>
          </button>

          <button
            onClick={() => takeTacticalAction('a3', 'Enforce DPI Modbus Function Code Filtering on Firewall', 'IEC 62443-3-3 FR5', 10, 20)}
            disabled={actionsTaken.includes('a3')}
            className={`p-3 border-2 border-black rounded text-left font-bold transition-all ${
              actionsTaken.includes('a3')
                ? 'bg-slate-800 text-slate-500 border-slate-700'
                : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-[3px_3px_0px_#000]'
            }`}
          >
            🔥 3. ENFORCE DPI MODBUS FC FILTERING (FR5)
            <span className="block text-[10px] font-normal text-cyan-200 mt-1">Drops all FC 16 write commands targeting chlorination PLCs.</span>
          </button>

          <button
            onClick={() => takeTacticalAction('a4', 'Isolate IDMZ Jump Host & Mandate Hardware Token MFA', 'IEC 62443-3-3 FR1', 10, 20)}
            disabled={actionsTaken.includes('a4')}
            className={`p-3 border-2 border-black rounded text-left font-bold transition-all ${
              actionsTaken.includes('a4')
                ? 'bg-slate-800 text-slate-500 border-slate-700'
                : 'bg-purple-600 hover:bg-purple-500 text-white shadow-[3px_3px_0px_#000]'
            }`}
          >
            🔐 4. ISOLATE IDMZ & MANDATE MFA (FR1)
            <span className="block text-[10px] font-normal text-purple-200 mt-1">Terminates unauthenticated sessions and revokes compromised tokens.</span>
          </button>
        </div>
      </div>

      {/* Real-Time Event Log */}
      <div className="bg-slate-900 border-2 border-slate-700 p-3 rounded text-xs space-y-1 max-h-40 overflow-y-auto mb-6">
        <div className="text-slate-400 font-bold border-b border-slate-800 pb-1 mb-1">TACTICAL TELEMETRY STREAM:</div>
        {logs.map((log, idx) => (
          <p key={idx} className="leading-tight">{log}</p>
        ))}
      </div>

      {/* Completion View */}
      {isFinished && (
        <div className="bg-emerald-950 border-3 border-emerald-500 p-4 rounded-xl text-center shadow-[4px_4px_0px_#000]">
          <h4 className="font-black text-lg text-emerald-400 uppercase mb-1">
            💥 INCIDENT CONTAINED! ATTACK REPELLED!
          </h4>
          <p className="text-xs text-emerald-200 mb-4 font-sans">
            By applying IEC 62443 Zone isolation, DPI firewalls, and hardware safety interlocks, you defended Titan Global Grid without triggering plant downtime!
          </p>

          <button
            onClick={() => {
              soundFx.playSuccess();
              onComplete();
            }}
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-black text-sm px-6 py-3 rounded-lg border-2 border-black shadow-[3px_3px_0px_#fff]"
          >
            PROCEED TO FINAL CERTIFICATION EXAM ➔
          </button>
        </div>
      )}
    </div>
  );
};
