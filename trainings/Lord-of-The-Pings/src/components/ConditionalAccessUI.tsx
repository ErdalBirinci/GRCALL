import { EntraIDLog, PolicyDecision, PurviewDLPLog } from '../types';
import React, { useState } from 'react';
import { UserX, Globe2, Database, Download, ArrowRight, Info } from 'lucide-react';
import ThreatTimeline from './ThreatTimeline';
import { audio } from '../utils/audio';

const Tooltip = ({ content }: { content: string }) => (
  <div className="relative group inline-flex items-center ml-2">
    <Info className="w-4 h-4 text-black hover:text-red-600 transition-colors cursor-pointer" />
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-3 bg-yellow-300 text-black text-xs font-bold rounded-xl border-2 border-black opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 text-center font-comic tracking-normal shadow-[3px_3px_0_0_#000] pointer-events-none leading-tight">
      {content}
    </div>
  </div>
);

interface Props {
  entraLogs: EntraIDLog[];
  purviewLogs: PurviewDLPLog[];
  onSubmitPolicy: (decision: PolicyDecision) => void;
}

export default function ConditionalAccessUI({ entraLogs, purviewLogs, onSubmitPolicy }: Props) {
  const [targetUsers, setTargetUsers] = useState<string>('AlexW');
  const [riskLevel, setRiskLevel] = useState<string>('High');
  const [action, setAction] = useState<string>('require_mfa');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    audio.playClick();
    onSubmitPolicy({ targetUsers, riskLevel, action });
  };

  const handleActionChange = (newAction: string) => {
    audio.playClick();
    setAction(newAction);
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>, setter: (val: string) => void) => {
    audio.playClick();
    setter(e.target.value);
  };

  return (
    <section className="flex-1 w-full bg-yellow-100 overflow-y-auto px-4 sm:px-6 py-6 pb-24 font-comic">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1400px] mx-auto">
        {/* Left Panel: Logs & Attack Path */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Attack Path Visualization */}
          <div className="bg-yellow-300 border-4 border-black rounded-3xl shadow-[6px_6px_0px_0px_#000] p-6 relative overflow-hidden">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500 text-white border-2 border-black rounded-xl text-xs font-black font-bangers tracking-wider uppercase mb-6 shadow-[2px_2px_0_0_#000]">
               <span className="w-2 h-2 rounded-full bg-white animate-ping"></span> INCIDENT ACTIVE
            </div>
            
            <h2 className="text-3xl font-black font-bangers text-black mb-6 uppercase tracking-wide">ATTACK PATH ANALYSIS</h2>
            
            <div className="flex flex-wrap items-center justify-between gap-y-6 bg-white p-4 rounded-2xl border-3 border-black shadow-[3px_3px_0_0_#000]">
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-2xl bg-cyan-300 border-3 border-black shadow-[3px_3px_0px_0px_#000] flex items-center justify-center relative">
                  <UserX className="w-7 h-7 text-black stroke-[3]" />
                </div>
                <div className="text-center">
                  <div className="text-xs font-black font-bangers uppercase text-black">Identity</div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">AlexW</div>
                </div>
              </div>
              
              <ArrowRight className="w-6 h-6 text-black stroke-[3] mx-1 shrink-0" />
              
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-2xl bg-orange-300 border-3 border-black shadow-[3px_3px_0px_0px_#000] flex items-center justify-center">
                  <Globe2 className="w-7 h-7 text-black stroke-[3]" />
                </div>
                <div className="text-center">
                  <div className="text-xs font-black font-bangers uppercase text-black">Origin IP</div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">Moscow, RU</div>
                </div>
              </div>
              
              <ArrowRight className="w-6 h-6 text-black stroke-[3] mx-1 shrink-0" />
              
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-2xl bg-emerald-300 border-3 border-black shadow-[3px_3px_0px_0px_#000] flex items-center justify-center">
                  <Database className="w-7 h-7 text-black stroke-[3]" />
                </div>
                <div className="text-center">
                  <div className="text-xs font-black font-bangers uppercase text-black">Asset</div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">SharePoint App</div>
                </div>
              </div>

              <ArrowRight className="w-6 h-6 text-black stroke-[3] mx-1 shrink-0" />
              
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-2xl bg-red-400 border-3 border-black shadow-[3px_3px_0px_0px_#000] flex items-center justify-center relative">
                  <Download className="w-7 h-7 text-white stroke-[3]" />
                </div>
                <div className="text-center">
                  <div className="text-xs font-black font-bangers uppercase text-red-600">Exfil Target</div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">Q3 Financials</div>
                </div>
              </div>
            </div>
          </div>

          <ThreatTimeline />

          <div className="bg-yellow-300 border-4 border-black rounded-3xl shadow-[6px_6px_0px_0px_#000] overflow-hidden flex flex-col">
            <div className="p-5 border-b-3 border-black flex justify-between items-center bg-yellow-400">
              <h2 className="text-xl font-black font-bangers uppercase text-black">TELEMETRIC FEEDS</h2>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-xl bg-white border-2 border-black text-xs font-black font-bangers text-black shadow-[2px_2px_0_0_#000]">Entra ID</span>
                <span className="px-3 py-1 rounded-xl bg-white border-2 border-black text-xs font-black font-bangers text-black shadow-[2px_2px_0_0_#000]">Purview</span>
              </div>
            </div>
            
            <div className="flex-1 text-xs overflow-x-auto p-3 bg-white">
              <table className="w-full text-left whitespace-nowrap">
                <thead className="bg-yellow-200 text-black border-b-3 border-black uppercase text-xs font-black font-bangers">
                  <tr>
                    <th className="px-4 py-3">Timestamp</th>
                    <th className="px-4 py-3">User</th>
                    <th className="px-4 py-3">Event / File</th>
                    <th className="px-4 py-3">Source IP</th>
                    <th className="px-4 py-3 text-right">Risk</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-black font-bold text-black">
                  {/* Entra ID Logs */}
                  {entraLogs.map((log) => (
                    <tr key={log.id} className={log.riskLevel === 'High' ? 'bg-red-100' : 'hover:bg-slate-50'}>
                      <td className="px-4 py-3 font-mono text-xs">{new Date(log.timestamp).toLocaleTimeString("tr-TR")}</td>
                      <td className="px-4 py-3 font-black">{log.user}</td>
                      <td className="px-4 py-3">{log.event} <span className="text-black text-xs bg-yellow-300 border border-black px-1.5 py-0.5 rounded font-bangers">MFA: {log.mfaStatus}</span></td>
                      <td className="px-4 py-3 font-mono text-xs">{log.ipAddress}</td>
                      <td className={`px-4 py-3 text-right font-black font-bangers text-sm ${log.riskLevel === 'High' ? 'text-red-600' : 'text-emerald-700'}`}>
                        {log.riskLevel === 'High' ? 'HIGH RISK' : log.riskLevel.toUpperCase()}
                      </td>
                    </tr>
                  ))}
                  {/* Purview DLP Logs */}
                  {purviewLogs.map((log) => (
                    <tr key={log.id} className="bg-orange-100">
                      <td className="px-4 py-3 font-mono text-xs">{new Date(log.timestamp).toLocaleTimeString("tr-TR")}</td>
                      <td className="px-4 py-3 font-black">{log.user}</td>
                      <td className="px-4 py-3 font-bold">{log.fileName}</td>
                      <td className="px-4 py-3 font-black text-xs uppercase truncate max-w-[120px]">
                        <span className="bg-orange-300 border border-black px-1.5 py-0.5 rounded mr-1 font-bangers">DLP</span> {log.sensitivityLabel}
                      </td>
                      <td className="px-4 py-3 text-right text-red-600 font-black font-bangers text-base">STRIKE!</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Panel: Conditional Access Form */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="bg-yellow-300 border-4 border-black rounded-3xl shadow-[6px_6px_0px_0px_#000] flex flex-col flex-1 sticky top-6">
            <div className="p-6 border-b-3 border-black bg-yellow-400 rounded-t-3xl shrink-0">
              <h2 className="text-2xl font-black font-bangers mb-1 text-black uppercase">CONDITIONAL ACCESS POLICY</h2>
              <p className="text-xs text-slate-900 font-bold">Configure remediation controls for the active incident.</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6 flex-1 flex flex-col bg-yellow-100">
              <div className="space-y-2">
                <label className="text-xs font-black font-bangers uppercase text-black flex items-center">
                  ASSIGNMENT: TARGET HERO / USERS
                  <Tooltip content="Global restrictions affect all users in the tenant, increasing the risk of widespread business interruption. Targeted restrictions are safer for isolated incidents." />
                </label>
                <select
                  className="w-full bg-white border-3 border-black rounded-2xl p-3 text-sm font-black text-black shadow-[3px_3px_0_0_#000] focus:outline-none cursor-pointer"
                  value={targetUsers}
                  onChange={(e) => handleSelectChange(e, setTargetUsers)}
                >
                  <option value="AlexW">User: AlexW (Targeted Restriction)</option>
                  <option value="AllUsers">All Users (Global Restriction)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black font-bangers uppercase text-black flex items-center">
                  CONDITION: SIGN-IN RISK THRESHOLD
                  <Tooltip content="Lower risk thresholds catch more anomalies but may increase false positives and MFA fatigue. High risk is more precise but might miss sophisticated attacks." />
                </label>
                <select
                  className="w-full bg-white border-3 border-black rounded-2xl p-3 text-sm font-black text-black shadow-[3px_3px_0_0_#000] focus:outline-none cursor-pointer"
                  value={riskLevel}
                  onChange={(e) => handleSelectChange(e, setRiskLevel)}
                >
                  <option value="Low">Low Risk & Above</option>
                  <option value="Medium">Medium Risk & Above</option>
                  <option value="High">High Risk Only</option>
                </select>
              </div>

              <div className="space-y-3 pt-2">
                <label className="text-xs font-black font-bangers uppercase text-black flex items-center">
                  ACCESS CONTROL: TACTICAL DECISION
                  <Tooltip content="Blocking is the most secure but most disruptive. Requiring MFA balances security with productivity. Monitoring provides zero immediate protection." />
                </label>
                
                <div className="space-y-3">
                  <div onClick={() => handleActionChange('block')} className={`flex items-center gap-4 p-4 border-3 border-black rounded-2xl cursor-pointer transition-all shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 ${action === 'block' ? 'bg-red-300' : 'bg-white hover:bg-slate-50'}`}>
                    <div className={`w-6 h-6 rounded-full border-3 border-black flex items-center justify-center shrink-0 ${action === 'block' ? 'bg-red-600' : 'bg-white'}`}>
                       {action === 'block' && <div className="w-2.5 h-2.5 rounded-full bg-white"></div>}
                    </div>
                    <div>
                      <div className="font-black font-bangers text-lg text-black uppercase">BLOCK ACCESS</div>
                      <div className="text-xs font-bold text-slate-800">Immediate total account shutdown</div>
                    </div>
                  </div>

                  <div onClick={() => handleActionChange('require_mfa')} className={`flex items-center gap-4 p-4 border-3 border-black rounded-2xl cursor-pointer transition-all shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 ${action === 'require_mfa' ? 'bg-emerald-300' : 'bg-white hover:bg-slate-50'}`}>
                    <div className={`w-6 h-6 rounded-full border-3 border-black flex items-center justify-center shrink-0 ${action === 'require_mfa' ? 'bg-emerald-600' : 'bg-white'}`}>
                       {action === 'require_mfa' && <div className="w-2.5 h-2.5 rounded-full bg-white"></div>}
                    </div>
                    <div>
                      <div className="font-black font-bangers text-lg text-black uppercase">REQUIRE MFA & RESET</div>
                      <div className="text-xs font-bold text-slate-800">Mandate Zero Trust identity proof</div>
                    </div>
                  </div>

                   <div onClick={() => handleActionChange('ignore')} className={`flex items-center gap-4 p-4 border-3 border-black rounded-2xl cursor-pointer transition-all shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 ${action === 'ignore' ? 'bg-yellow-300' : 'bg-white hover:bg-slate-50'}`}>
                    <div className={`w-6 h-6 rounded-full border-3 border-black flex items-center justify-center shrink-0 ${action === 'ignore' ? 'bg-yellow-500' : 'bg-white'}`}>
                       {action === 'ignore' && <div className="w-2.5 h-2.5 rounded-full bg-black"></div>}
                    </div>
                    <div>
                      <div className="font-black font-bangers text-lg text-black uppercase">MONITOR ONLY</div>
                      <div className="text-xs font-bold text-slate-800">Track logs with no active restriction</div>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full py-4 mt-auto bg-cyan-300 hover:bg-cyan-200 text-black font-black font-bangers text-xl uppercase tracking-wider rounded-2xl border-3 border-black shadow-[4px_4px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 transition-transform"
              >
                DEPLOY HERO POLICY CONTROLS
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
