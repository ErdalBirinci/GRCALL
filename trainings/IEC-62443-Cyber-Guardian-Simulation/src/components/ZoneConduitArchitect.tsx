import React, { useState } from 'react';
import { ZoneNode, ConduitEdge } from '../types';
import { soundFx } from '../utils/soundEffects';
import { ShieldCheck, ShieldAlert, ArrowRight, Play, CheckCircle2, AlertTriangle, Layers, Lock, Cpu, Server, Radio } from 'lucide-react';

export const ZoneConduitArchitect: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [zones, setZones] = useState<ZoneNode[]>([
    { id: 'z1', name: 'Zone 1: Enterprise Network', purdueLevel: 4, description: 'Corporate Office, Mail, ERP', targetSL: 1, assets: ['Email Server', 'ERP Database', 'IT Laptops'] },
    { id: 'z2', name: 'Zone 2: Industrial DMZ (IDMZ)', purdueLevel: 3.5, description: 'Buffer Zone between IT & OT', targetSL: 2, assets: ['Jump Host', 'Patch Server', 'Reverse Proxy'] },
    { id: 'z3', name: 'Zone 3: SCADA Supervisory', purdueLevel: 2, description: 'Operator HMIs & Historian', targetSL: 2, assets: ['SCADA Server', 'Operator HMIs', 'Plant Historian'] },
    { id: 'z4', name: 'Zone 4: Basic Control PLCs', purdueLevel: 1, description: 'DCS & PLCs driving machinery', targetSL: 3, assets: ['Pump PLC-101', 'Chemical Dosing PLC', 'RTU 04'] },
    { id: 'z5', name: 'Zone 5: Safety Instrumented (SIS)', purdueLevel: 0, description: 'Emergency Shutdown (ESD)', targetSL: 4, assets: ['Triconex SIS', 'Pressure Relief Valves'] },
  ]);

  const [conduits, setConduits] = useState<ConduitEdge[]>([
    { id: 'c1', fromZoneId: 'z1', toZoneId: 'z2', protocol: 'HTTPS / SSH', securityControl: 'firewall', status: 'secure' },
    { id: 'c2', fromZoneId: 'z2', toZoneId: 'z3', protocol: 'OPC UA', securityControl: 'jump-host', status: 'secure' },
    { id: 'c3', fromZoneId: 'z3', toZoneId: 'z4', protocol: 'Modbus TCP', securityControl: 'none', status: 'vulnerable' },
    { id: 'c4', fromZoneId: 'z4', toZoneId: 'z5', protocol: 'Safety Net', securityControl: 'none', status: 'vulnerable' },
  ]);

  const [simulating, setSimulating] = useState(false);
  const [simulationLog, setSimulationLog] = useState<string[]>([]);
  const [architectureScore, setArchitectureScore] = useState<number | null>(null);

  const updateConduitControl = (conduitId: string, control: 'firewall' | 'data-diode' | 'jump-host' | 'none') => {
    soundFx.playClick();
    setConduits(prev => prev.map(c => {
      if (c.id === conduitId) {
        const isSecure = control !== 'none';
        return {
          ...c,
          securityControl: control,
          status: isSecure ? 'secure' : 'vulnerable'
        };
      }
      return c;
    }));
  };

  const runSimulation = () => {
    soundFx.playZap();
    setSimulating(true);
    setSimulationLog([]);

    const logs: string[] = [];
    logs.push('🚀 LAUNCHING SIMULATED PENETRATION ATTACK FROM ENTERPRISE NETWORK...');

    setTimeout(() => {
      logs.push('1. Threat Actor breaches Enterprise Zone 1 via malicious email attachment.');
      setSimulationLog([...logs]);
    }, 600);

    setTimeout(() => {
      const c1 = conduits.find(c => c.id === c1Id('z1', 'z2'));
      if (c1?.securityControl === 'none') {
        logs.push('⚠️ VULNERABILITY! Conduit C1 lacks perimeter control. Attacker moves freely into Industrial DMZ!');
      } else {
        logs.push('✅ C1 SECURE! Boundary Firewall & MFA Jump Host inspect packet headers at IDMZ perimeter.');
      }
      setSimulationLog([...logs]);
    }, 1200);

    setTimeout(() => {
      const c3 = conduits.find(c => c.id === 'c3');
      if (c3?.securityControl === 'none') {
        logs.push('❌ CRITICAL BREACH! Unprotected Conduit C3 allows raw Modbus write commands into Zone 4 PLCs!');
      } else {
        logs.push('✅ C3 SECURE! Industrial DPI Firewall filters unauthorized Modbus write function codes!');
      }
      setSimulationLog([...logs]);
    }, 1800);

    setTimeout(() => {
      const c4 = conduits.find(c => c.id === 'c4');
      if (c4?.securityControl === 'data-diode') {
        logs.push('🛡️ MAXIMUM ISOLATION! Unidirectional Data Diode on C4 physically blocks all inbound attack packets into Safety Zone 5!');
      } else if (c4?.securityControl === 'firewall') {
        logs.push('✅ C4 PROTECTED! DPI Firewall enforces strict safety protocol inspection on Zone 5 boundary.');
      } else {
        logs.push('💥 FATAL BREACH! Safety Instrumented System in Zone 5 is exposed to remote shutdown tampering!');
      }
      setSimulationLog([...logs]);

      // Calculate score
      let score = 0;
      conduits.forEach(c => {
        if (c.securityControl === 'data-diode') score += 30;
        else if (c.securityControl === 'firewall' || c.securityControl === 'jump-host') score += 25;
      });
      setArchitectureScore(score);
      setSimulating(false);
      if (score >= 80) {
        soundFx.playSuccess();
      } else {
        soundFx.playWarning();
      }
    }, 2400);
  };

  const c1Id = (from: string, to: string) => {
    return conduits.find(c => c.fromZoneId === from && c.toZoneId === to)?.id || '';
  };

  return (
    <div className="bg-yellow-50 border-4 border-black rounded-xl p-5 md:p-6 shadow-[8px_8px_0px_#000] my-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b-4 border-black pb-4 mb-5 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-black text-yellow-400 font-black text-xs px-2.5 py-1 rounded">IEC 62443-3-2 ARCHITECT TOOL</span>
            <span className="bg-cyan-300 text-black font-extrabold text-xs px-2.5 py-1 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
              ZONES & CONDUITS
            </span>
          </div>
          <h3 className="font-black text-xl md:text-2xl text-black mt-1">SIMULATOR: DEFEND TITAN FACILITY</h3>
        </div>

        <button
          onClick={runSimulation}
          disabled={simulating}
          className="flex items-center gap-2 bg-emerald-400 hover:bg-emerald-500 text-black border-3 border-black font-black text-sm px-4 py-2.5 rounded-lg shadow-[4px_4px_0px_#000] active:translate-x-1 active:translate-y-1 transition-all disabled:opacity-50"
        >
          <Play className="w-5 h-5 fill-black" />
          <span>{simulating ? 'RUNNING ATTACK...' : 'TEST ARCHITECTURE DEFENSE'}</span>
        </button>
      </div>

      <p className="text-sm font-bold text-slate-800 mb-6 bg-white p-3 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
        💡 <strong>Objective:</strong> Assign proper security controls (Industrial DPI Firewall, Jump Host, Data Diode) to every Conduit connecting the 5 Zones to isolate Level 1 PLCs and Level 0 Safety Systems!
      </p>

      {/* Zones Diagram Display */}
      <div className="space-y-4 mb-6">
        {zones.map((zone) => (
          <div key={zone.id} className="bg-white border-3 border-black rounded-lg p-4 shadow-[4px_4px_0px_#000]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="bg-black text-white font-black text-xs px-2 py-0.5 rounded">
                  Purdue L{zone.purdueLevel}
                </span>
                <h4 className="font-extrabold text-base text-black">{zone.name}</h4>
              </div>
              <span className="bg-purple-200 text-purple-950 font-black text-xs px-2.5 py-1 border border-black rounded">
                Target SL-T: {zone.targetSL}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-700">ASSETS IN ZONE:</span>
                {zone.assets.map((asset, idx) => (
                  <span key={idx} className="bg-yellow-200 border border-black px-2 py-0.5 rounded text-xs font-bold text-black">
                    {asset}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Conduit Controls Configuration */}
      <div className="border-t-4 border-black pt-5 mb-6">
        <h4 className="font-black text-base text-black uppercase mb-3 flex items-center gap-2">
          <Layers className="w-5 h-5 text-black" />
          CONDUIT BOUNDARY SECURITY CONTROL CONFIGURATOR:
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {conduits.map((conduit) => {
            const fromZone = zones.find(z => z.id === conduit.fromZoneId);
            const toZone = zones.find(z => z.id === conduit.toZoneId);

            return (
              <div key={conduit.id} className="bg-white border-3 border-black p-4 rounded-lg shadow-[3px_3px_0px_#000]">
                <div className="flex items-center justify-between font-extrabold text-xs text-black border-b border-black pb-2 mb-3">
                  <span>CONDUIT {conduit.id.toUpperCase()}: {fromZone?.name.split(':')[0]} ➔ {toZone?.name.split(':')[0]}</span>
                  <span className="bg-slate-100 border border-black px-1.5 py-0.5 rounded font-mono">
                    {conduit.protocol}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 block">SELECT BOUNDARY CONTROL:</span>
                  <div className="grid grid-cols-2 gap-2 text-xs font-extrabold">
                    <button
                      onClick={() => updateConduitControl(conduit.id, 'firewall')}
                      className={`p-2 border-2 border-black rounded transition-all ${
                        conduit.securityControl === 'firewall'
                          ? 'bg-cyan-300 text-black shadow-[2px_2px_0px_#000]'
                          : 'bg-slate-100 hover:bg-yellow-100 text-black'
                      }`}
                    >
                      🔥 DPI FIREWALL
                    </button>
                    <button
                      onClick={() => updateConduitControl(conduit.id, 'data-diode')}
                      className={`p-2 border-2 border-black rounded transition-all ${
                        conduit.securityControl === 'data-diode'
                          ? 'bg-emerald-300 text-black shadow-[2px_2px_0px_#000]'
                          : 'bg-slate-100 hover:bg-yellow-100 text-black'
                      }`}
                    >
                      🛡️ DATA DIODE
                    </button>
                    <button
                      onClick={() => updateConduitControl(conduit.id, 'jump-host')}
                      className={`p-2 border-2 border-black rounded transition-all ${
                        conduit.securityControl === 'jump-host'
                          ? 'bg-purple-300 text-black shadow-[2px_2px_0px_#000]'
                          : 'bg-slate-100 hover:bg-yellow-100 text-black'
                      }`}
                    >
                      🔐 JUMP HOST (MFA)
                    </button>
                    <button
                      onClick={() => updateConduitControl(conduit.id, 'none')}
                      className={`p-2 border-2 border-black rounded transition-all ${
                        conduit.securityControl === 'none'
                          ? 'bg-red-400 text-black shadow-[2px_2px_0px_#000]'
                          : 'bg-slate-100 hover:bg-red-100 text-black'
                      }`}
                    >
                      ⚠️ UNPROTECTED
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Simulation Output Log */}
      {simulationLog.length > 0 && (
        <div className="bg-black text-green-400 border-4 border-black p-4 rounded-xl font-mono text-xs md:text-sm shadow-[4px_4px_0px_#000] mb-5">
          <div className="text-yellow-400 font-extrabold border-b border-green-800 pb-1 mb-2 uppercase">
            ATTACK PENETRATION TELEMETRY LOG
          </div>
          <div className="space-y-1">
            {simulationLog.map((log, idx) => (
              <p key={idx} className="leading-relaxed">{log}</p>
            ))}
          </div>
        </div>
      )}

      {/* Score and Completion Button */}
      {architectureScore !== null && (
        <div className="bg-emerald-200 border-4 border-black p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-[4px_4px_0px_#000]">
          <div>
            <h4 className="font-black text-lg text-emerald-950">
              ARCHITECTURE RATING: {architectureScore}/100 PTS
            </h4>
            <p className="text-xs font-bold text-emerald-900">
              {architectureScore >= 80
                ? 'EXCELLENT DEFENSE-IN-DEPTH! Your Zones and Conduits satisfy IEC 62443-3-2 isolation standards.'
                : 'SECURITY GAPS DETECTED! Ensure high-risk conduits use DPI Firewalls or Data Diodes.'}
            </p>
          </div>

          <button
            onClick={() => {
              soundFx.playSuccess();
              onComplete();
            }}
            className="bg-black hover:bg-slate-800 text-yellow-400 border-2 border-black font-black text-sm px-5 py-3 rounded-lg shadow-[3px_3px_0px_#fff] active:translate-x-1 active:translate-y-1 transition-all whitespace-nowrap"
          >
            CONFIRM ARCHITECTURE & CONTINUE ➔
          </button>
        </div>
      )}
    </div>
  );
};
