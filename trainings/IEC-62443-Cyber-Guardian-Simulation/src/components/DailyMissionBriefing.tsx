import React, { useState, useEffect } from 'react';
import { soundFx } from '../utils/soundEffects';
import { Shield, Sparkles, Award, CheckCircle2, Zap, Terminal, AlertTriangle, X, Radio } from 'lucide-react';

export interface IecSecurityTip {
  id: string;
  part: string;
  title: string;
  tip: string;
  impact: string;
  quote: string;
  agent: 'maya' | 'evelyn' | 'kenji';
}

export const IEC_SECURITY_TIPS: IecSecurityTip[] = [
  {
    id: 'tip-1',
    part: 'IEC 62443-1-1',
    title: 'NEVER MIX IT AND OT PERIMETERS',
    tip: 'Avoid connecting corporate IT office networks directly to industrial PLCs. Always segregate networks using distinct Zones & Conduits with deep-packet inspection firewalls.',
    impact: 'Prevents enterprise ransomware (e.g., email phishing payloads) from bridging into physical water or power control loops.',
    quote: 'An open cable between IT and OT is an open invitation to catastrophe.',
    agent: 'maya'
  },
  {
    id: 'tip-2',
    part: 'IEC 62443-2-3',
    title: 'STAGING TESTBEDS FOR ALL OT PATCHES',
    tip: 'Never apply vendor firmware or OS patches directly to live production controllers without testing them first in an offline FAT/SAT staging environment.',
    impact: 'Eliminates unexpected PLC reboots or timing glitches during critical production shifts.',
    quote: 'In OT, a patch applied blindly can trip a turbine faster than a cyber attack.',
    agent: 'kenji'
  },
  {
    id: 'tip-3',
    part: 'IEC 62443-3-3 FR1',
    title: 'NO SHARED ADMIN PASSWORDS',
    tip: 'Enforce unique operator and engineer accounts with Multi-Factor Authentication (MFA) on all Level 2 and Level 3 HMIs and workstations.',
    impact: 'Ensures non-repudiation and complete audit trails whenever setpoints or ladder logic are altered.',
    quote: 'Shared passwords mean zero accountability when a valve is opened without authorization.',
    agent: 'evelyn'
  },
  {
    id: 'tip-4',
    part: 'IEC 62443-3-1 & 3-2',
    title: 'OPTICAL DATA DIODES FOR HISTORIAN EXPORTS',
    tip: 'Deploy Unidirectional Data Diodes when sending telemetry data from Level 3 industrial historians to Level 4 corporate analytics engines.',
    impact: 'Hardware-enforced 1-way light physics prevents any remote inbound malware from entering control loops.',
    quote: 'Physics-based isolation is the only defense guaranteed against remote protocol exploits.',
    agent: 'maya'
  },
  {
    id: 'tip-5',
    part: 'IEC 62443-4-1 SDLC',
    title: 'DEMAND A SOFTWARE BILL OF MATERIALS (SBOM)',
    tip: 'Require component suppliers to provide a detailed SBOM for all embedded PLC firmware to track open-source library vulnerabilities (CVEs).',
    impact: 'Allows asset owners to immediately assess exposure when major vulnerabilities (like Log4j or Apache CVEs) are disclosed.',
    quote: 'You cannot defend software components if you do not know what libraries are baked into them.',
    agent: 'evelyn'
  },
  {
    id: 'tip-6',
    part: 'IEC 62443-3-3 FR5',
    title: 'DISABLE UNUSED PLC PROTOCOLS & PORTS',
    tip: 'Close all unneeded network ports (Telnet, FTP, HTTP) on PLCs, RTUs, and managed switches, enforcing strict DPI filtering on active protocols.',
    impact: 'Minimizes the attack surface for port scanning and unauthenticated remote command injection.',
    quote: 'Every open unused port is a backdoor waiting to be discovered by adversary scanners.',
    agent: 'kenji'
  },
  {
    id: 'tip-7',
    part: 'IEC 62443-2-1 CSMS',
    title: 'ROUTINE INCIDENT RESPONSE DRILLS',
    tip: 'Conduct regular incident response tabletop and field exercises involving both plant operations and cybersecurity staff at least twice annually.',
    impact: 'Drastically reduces Mean Time to Contain (MTTC) when a real cyber incident strikes the facility.',
    quote: 'When the siren blares, muscle memory built in drills saves lives and plant assets.',
    agent: 'maya'
  }
];

interface DailyMissionBriefingProps {
  isOpen: boolean;
  onClose: () => void;
  onClaimBonusPoints: (points: number) => void;
}

export const DailyMissionBriefing: React.FC<DailyMissionBriefingProps> = ({
  isOpen,
  onClose,
  onClaimBonusPoints,
}) => {
  const [tip, setTip] = useState<IecSecurityTip>(IEC_SECURITY_TIPS[0]);
  const [claimed, setClaimed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Pick random tip on open
      const idx = Math.floor(Math.random() * IEC_SECURITY_TIPS.length);
      setTip(IEC_SECURITY_TIPS[idx]);
      soundFx.playAlert();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClaim = () => {
    if (!claimed) {
      soundFx.playSuccess();
      setClaimed(true);
      onClaimBonusPoints(100);
    }
  };

  const handleDismiss = () => {
    soundFx.playClick();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-yellow-300 border-8 border-black rounded-3xl w-full max-w-2xl p-6 md:p-8 shadow-[16px_16px_0px_#000] relative overflow-hidden animate-fadeIn">
        {/* Top Header Badge */}
        <div className="flex items-center justify-between border-b-4 border-black pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-300 p-2.5 rounded-xl border-2 border-black rotate-[-3deg] shadow-[3px_3px_0px_#000] animate-pulse">
              <Radio className="w-7 h-7 text-yellow-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-red-600 text-white font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-widest">
                  DAILY OT BRIEFING
                </span>
                <span className="bg-black text-yellow-300 font-mono text-[10px] font-black px-2 py-0.5 rounded border border-black">
                  {tip.part}
                </span>
              </div>
              <h2 className="font-black text-2xl md:text-3xl uppercase tracking-wider text-black italic mt-0.5">
                TITAN OT GRID MISSION BRIEF
              </h2>
            </div>
          </div>

          <button
            onClick={handleDismiss}
            className="p-1.5 bg-black text-yellow-400 rounded-lg border-2 border-black hover:bg-slate-800 transition-all shadow-[2px_2px_0px_#fff]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Security Tip Card */}
        <div className="bg-white border-4 border-black p-5 rounded-2xl mb-5 shadow-[6px_6px_0px_#000]">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-purple-900" />
            <h3 className="font-black text-lg md:text-xl text-black uppercase tracking-wide italic">
              {tip.title}
            </h3>
          </div>

          <p className="font-extrabold text-sm md:text-base text-slate-900 leading-relaxed mb-4 bg-yellow-100 border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_#000]">
            "{tip.tip}"
          </p>

          <div className="bg-cyan-50 border-2 border-black p-3 rounded-xl mb-4 shadow-[2px_2px_0px_#000]">
            <span className="block text-[10px] font-black uppercase text-cyan-950 tracking-wider mb-0.5">
              OPERATIONAL IMPACT
            </span>
            <p className="text-xs font-bold text-slate-800">{tip.impact}</p>
          </div>

          {/* Officer Quote */}
          <div className="flex items-center gap-3 bg-purple-100 border-2 border-black p-3 rounded-xl">
            <div className="bg-black text-yellow-300 w-8 h-8 rounded-full flex items-center justify-center font-black text-xs flex-shrink-0">
              {tip.agent === 'maya' ? 'MV' : tip.agent === 'evelyn' ? 'EC' : 'KS'}
            </div>
            <div>
              <p className="font-serif italic font-extrabold text-xs text-purple-950">
                "{tip.quote}"
              </p>
              <span className="text-[10px] font-black uppercase text-slate-700">
                - {tip.agent === 'maya' ? 'Agent Maya Vance' : tip.agent === 'evelyn' ? 'Dr. Evelyn Cross' : 'Chief Engineer Kenji Sato'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {!claimed ? (
            <button
              onClick={handleClaim}
              className="w-full sm:w-auto flex-1 bg-emerald-400 hover:bg-emerald-300 text-black font-black text-xs md:text-sm py-3 px-4 rounded-xl border-3 border-black shadow-[4px_4px_0px_#000] flex items-center justify-center gap-2 transition-all"
            >
              <Award className="w-5 h-5 text-black" />
              <span>CLAIM DAILY INTEL BONUS (+100 PTS)</span>
            </button>
          ) : (
            <div className="w-full sm:w-auto flex-1 bg-emerald-100 border-3 border-black p-2.5 rounded-xl text-center font-black text-xs text-emerald-950 flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_#000]">
              <CheckCircle2 className="w-4 h-4 text-emerald-800" />
              <span>INTEL BONUS CLAIMED (+100 PTS)!</span>
            </div>
          )}

          <button
            onClick={handleDismiss}
            className="w-full sm:w-auto flex-1 bg-black hover:bg-slate-800 text-yellow-400 font-black text-xs md:text-sm py-3 px-4 rounded-xl border-3 border-black shadow-[4px_4px_0px_#fff] flex items-center justify-center gap-2 transition-all"
          >
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span>ENTER OT SIMULATION ➔</span>
          </button>
        </div>
      </div>
    </div>
  );
};
