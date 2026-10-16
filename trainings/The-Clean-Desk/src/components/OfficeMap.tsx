import React from 'react';
import { Violation, Zone } from '../types';

export function parseTime(timeStr: string) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

export default function OfficeMap({
  violations,
  foundIds,
  onFind,
  onFalsePositive,
  activeZone,
  virtualTime,
  onEmployeeClick,
  completedDialogs
}: {
  violations: Violation[];
  foundIds: string[];
  onFind: (id: string) => void;
  onFalsePositive: () => void;
  activeZone: Zone;
  virtualTime: number;
  onEmployeeClick: (id: string) => void;
  completedDialogs: string[];
}) {
  const handleViolationClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onFind(id);
  };

  const isViolationActive = (id: string) => {
    const v = violations.find(v => v.id === id);
    if (!v) return false;
    const spawn = parseTime(v.spawnTime);
    const despawn = parseTime(v.despawnTime);
    return virtualTime >= spawn && virtualTime <= despawn;
  };

  let viewBox = "0 0 1000 700";
  if (activeZone === 'Reception') viewBox = "0 0 300 700";
  if (activeZone === 'Open Office') viewBox = "200 0 800 500";
  if (activeZone === 'Server Room') viewBox = "200 400 400 300";
  if (activeZone === 'Executive Suite') viewBox = "500 400 500 300";

  return (
    <div className="w-full h-full relative border-none overflow-hidden flex items-center justify-center bg-[#F8FAFC]">
      {/* SVG Container */}
      <svg
        viewBox={viewBox}
        className="w-[95%] h-auto max-h-[95%] drop-shadow-xl cursor-crosshair transition-all duration-700 ease-in-out"
        style={{ backgroundColor: '#e2e8f0' }}
        xmlns="http://www.w3.org/2000/svg"
        onClick={onFalsePositive}
      >
        <style>
          {`
            @keyframes blink-fast { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
            @keyframes blink-slow { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
            @keyframes blink-random { 0%, 100% { opacity: 1; } 25% { opacity: 0; } 50% { opacity: 1; } 75% { opacity: 0; } }
            .server-light-1 { animation: blink-fast 0.4s infinite; }
            .server-light-2 { animation: blink-slow 1.5s infinite; }
            .server-light-3 { animation: blink-random 0.7s infinite; }
          `}
        </style>
        {/* Floors */}
        <rect x="0" y="0" width="1000" height="700" fill="#ffffff" />
        <rect x="50" y="50" width="200" height="600" fill="#f8fafc" />
        <rect x="250" y="50" width="700" height="400" fill="#f1f5f9" />
        <pattern id="server-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
        </pattern>
        <rect x="250" y="450" width="300" height="200" fill="url(#server-grid)" />
        <rect x="550" y="450" width="400" height="200" fill="#f8fafc" />

        {/* Room Labels */}
        <text x="150" y="80" fill="#cbd5e1" fontSize="18" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" letterSpacing="3">RECEPTION</text>
        <text x="600" y="80" fill="#e2e8f0" fontSize="24" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" letterSpacing="4">OPEN WORKSPACE</text>
        <text x="400" y="480" fill="#94a3b8" fontSize="16" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" letterSpacing="2">SERVER ROOM</text>
        <text x="750" y="480" fill="#e2e8f0" fontSize="20" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" letterSpacing="3">HALLWAY / FIRE EXIT</text>

        {/* Outer & Inner Walls */}
        <g stroke="#475569" strokeWidth="6" strokeLinecap="square">
          <line x1="50" y1="50" x2="950" y2="50" />
          <line x1="50" y1="650" x2="950" y2="650" />
          <line x1="50" y1="50" x2="50" y2="250" />
          <line x1="50" y1="350" x2="50" y2="650" />
          <line x1="950" y1="50" x2="950" y2="500" />
          <line x1="950" y1="600" x2="950" y2="650" />
          
          <line x1="250" y1="50" x2="250" y2="250" />
          <line x1="250" y1="350" x2="250" y2="650" />
          
          <line x1="250" y1="450" x2="650" y2="450" />
          <line x1="750" y1="450" x2="950" y2="450" />
          <line x1="550" y1="550" x2="550" y2="650" />
        </g>

        {/* Glass Wall for Server Room */}
        <line x1="550" y1="450" x2="550" y2="500" stroke="#bae6fd" strokeWidth="6" strokeOpacity="0.7" />
        <line x1="550" y1="460" x2="550" y2="490" stroke="#e0f2fe" strokeWidth="2" />

        {/* Main Entrance Doors */}
        <path d="M 50 250 A 50 50 0 0 1 100 300" fill="none" stroke="#cbd5e1" strokeDasharray="4" strokeWidth="2" />
        <line x1="50" y1="250" x2="100" y2="250" stroke="#94a3b8" strokeWidth="4" />
        <path d="M 50 350 A 50 50 0 0 0 100 300" fill="none" stroke="#cbd5e1" strokeDasharray="4" strokeWidth="2" />
        <line x1="50" y1="350" x2="100" y2="350" stroke="#94a3b8" strokeWidth="4" />

        {/* Turnstiles */}
        <rect x="240" y="270" width="20" height="12" fill="#94a3b8" rx="2" />
        <rect x="240" y="318" width="20" height="12" fill="#94a3b8" rx="2" />
        <line x1="250" y1="282" x2="250" y2="295" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="250" y1="305" x2="250" y2="318" stroke="#cbd5e1" strokeWidth="2" />

        {/* Reception Details */}
        <rect x="100" y="100" width="60" height="100" fill="#e2e8f0" rx="4" />
        <rect x="110" y="120" width="40" height="60" fill="#f8fafc" rx="2" />
        <circle cx="130" cy="150" r="10" fill="#94a3b8" />
        
        <rect x="70" y="450" width="30" height="100" fill="#cbd5e1" rx="8" />
        <circle cx="90" cy="580" r="15" fill="#10b981" opacity="0.8" />
        <circle cx="190" cy="80" r="12" fill="#10b981" opacity="0.8" />

        {/* Server Room Racks */}
        <rect x="290" y="480" width="40" height="140" fill="#1e293b" rx="2" />
        <rect x="350" y="480" width="40" height="140" fill="#1e293b" rx="2" />
        <rect x="410" y="480" width="40" height="140" fill="#1e293b" rx="2" />
        <rect x="470" y="480" width="40" height="140" fill="#1e293b" rx="2" />
        <rect x="300" y="490" width="20" height="120" fill="#334155" />
        <rect x="360" y="490" width="20" height="120" fill="#334155" />
        <rect x="420" y="490" width="20" height="120" fill="#334155" />
        <rect x="480" y="490" width="20" height="120" fill="#334155" />

        {/* Server Lights */}
        {Array.from({ length: 11 }).map((_, i) => (
          <g key={`rack-lights-${i}`}>
            <circle cx="310" cy={500 + i * 10} r="1.5" fill="#22c55e" className={i % 3 === 0 ? 'server-light-1' : i % 2 === 0 ? 'server-light-2' : 'server-light-3'} />
            <circle cx="370" cy={500 + i * 10} r="1.5" fill="#3b82f6" className={i % 2 === 0 ? 'server-light-1' : i % 3 === 0 ? 'server-light-2' : 'server-light-3'} />
            <circle cx="430" cy={500 + i * 10} r="1.5" fill="#ef4444" className={i % 3 === 0 ? 'server-light-2' : i % 2 === 0 ? 'server-light-3' : 'server-light-1'} />
            <circle cx="490" cy={500 + i * 10} r="1.5" fill="#22c55e" className={i % 2 === 0 ? 'server-light-3' : i % 3 === 0 ? 'server-light-1' : 'server-light-2'} />
          </g>
        ))}

        {/* Dynamic Distractions (Employees) */}
        {/* Employee 1: Hallway Patrol (blocks fire exit) */}
        <g className="pointer-events-none drop-shadow-md">
          <circle cx="0" cy="0" r="14" fill="#64748b" />
          <circle cx="0" cy="0" r="8" fill="#fde047" />
          <path d="M 0 -14 Q 5 -10 10 0 Q 5 10 0 14" fill="none" stroke="#475569" strokeWidth="2" />
          <animateMotion dur="12s" repeatCount="indefinite" rotate="auto" path="M 800 480 L 920 545 L 800 620 L 780 545 Z" />
        </g>

        {/* Employee 2: Open Workspace (blocks sensitive papers) */}
        <g className="pointer-events-none drop-shadow-md">
          <circle cx="0" cy="0" r="14" fill="#3b82f6" />
          <circle cx="0" cy="0" r="8" fill="#fcd34d" />
          <path d="M 0 -14 Q 5 -10 10 0 Q 5 10 0 14" fill="none" stroke="#2563eb" strokeWidth="2" />
          <animateMotion dur="18s" repeatCount="indefinite" rotate="auto" path="M 500 240 L 755 425 L 850 240 L 650 150 Z" />
        </g>

        {/* Employee 3: Cross-office (blocks server door) */}
        <g className="pointer-events-none drop-shadow-md">
          <circle cx="0" cy="0" r="14" fill="#10b981" />
          <circle cx="0" cy="0" r="8" fill="#fde047" />
          <path d="M 0 -14 Q 5 -10 10 0 Q 5 10 0 14" fill="none" stroke="#059669" strokeWidth="2" />
          <animateMotion dur="24s" repeatCount="indefinite" rotate="auto" path="M 150 180 L 150 380 L 575 525 L 450 380 L 250 380 Z" />
        </g>

        {/* Desks Helper - Replicating Desk Clusters */}
        {[
          { x: 320, y: 120 }, { x: 520, y: 120 }, { x: 720, y: 120 },
          { x: 320, y: 280 }, { x: 520, y: 280 }, { x: 720, y: 280 },
        ].map((pos, idx) => (
          <g key={`desk-${idx}`} transform={`translate(${pos.x}, ${pos.y})`}>
            <rect x="0" y="0" width="140" height="90" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" rx="4" />
            <rect x="0" y="90" width="140" height="90" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" rx="4" />
            <line x1="0" y1="90" x2="140" y2="90" stroke="#94a3b8" strokeWidth="4" />
            
            <circle cx="70" cy="-25" r="16" fill="#64748b" />
            <circle cx="70" cy="205" r="16" fill="#64748b" />
            
            <rect x="45" y="70" width="50" height="12" fill="#334155" rx="2" />
            <rect x="45" y="98" width="50" height="12" fill="#334155" rx="2" />
            
            <rect x="50" y="45" width="40" height="14" fill="#ffffff" rx="1" />
            <rect x="50" y="121" width="40" height="14" fill="#ffffff" rx="1" />
          </g>
        ))}

        {/* Fire Exit Detail */}
        <line x1="950" y1="500" x2="950" y2="600" stroke="#22c55e" strokeWidth="6" />
        <rect x="915" y="480" width="35" height="14" fill="#22c55e" rx="2" />
        <text x="932.5" y="490.5" fill="white" fontSize="8" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">EXIT</text>

        {/* VIOLATIONS */}
        {/* 1. v-password */}
        {isViolationActive('v-password') && (
          <g
            id="violation-password"
            onClick={(e) => handleViolationClick(e, 'v-password')}
            className={`cursor-pointer transition-all duration-300 ${foundIds.includes('v-password') ? 'opacity-40' : 'hover:drop-shadow-xl hover:scale-105 origin-[592px_192px]'}`}
          >
            <rect x="585" y="185" width="14" height="14" fill="#fef08a" stroke="#facc15" strokeWidth="1" transform="rotate(15 585 185)" />
            <text x="587" y="194" fontSize="5" fontFamily="monospace" fill="#334155" transform="rotate(15 585 185)">pwd</text>
            <circle cx="592" cy="192" r="20" fill="transparent" />
          </g>
        )}

        {/* 2. v-sensitive-papers */}
        {isViolationActive('v-sensitive-papers') && (
          <g
            id="violation-sensitive-papers"
            onClick={(e) => handleViolationClick(e, 'v-sensitive-papers')}
            className={`cursor-pointer transition-all duration-300 ${foundIds.includes('v-sensitive-papers') ? 'opacity-40' : 'hover:drop-shadow-xl hover:-translate-y-1'}`}
          >
            <rect x="740" y="410" width="22" height="28" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" transform="rotate(-10 740 410)" />
            <rect x="750" y="415" width="22" height="28" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" transform="rotate(5 750 415)" />
            <text x="752" y="423" fontSize="4" fill="#ef4444" fontWeight="bold" transform="rotate(5 750 415)">CONFIDENTIAL</text>
            <line x1="752" y1="428" x2="768" y2="428" stroke="#cbd5e1" strokeWidth="1" transform="rotate(5 750 415)"/>
            <line x1="752" y1="432" x2="765" y2="432" stroke="#cbd5e1" strokeWidth="1" transform="rotate(5 750 415)"/>
            <line x1="752" y1="436" x2="768" y2="436" stroke="#cbd5e1" strokeWidth="1" transform="rotate(5 750 415)"/>
            <circle cx="755" cy="425" r="30" fill="transparent" />
          </g>
        )}

        {/* 3. v-server-door */}
        {isViolationActive('v-server-door') && (
          <g
            id="violation-server-door"
            onClick={(e) => handleViolationClick(e, 'v-server-door')}
            className={`cursor-pointer transition-all duration-300 ${foundIds.includes('v-server-door') ? 'opacity-40' : 'hover:drop-shadow-lg'}`}
          >
            <line x1="550" y1="500" x2="600" y2="500" stroke="#475569" strokeWidth="6" />
            <path d="M 550 550 A 50 50 0 0 0 600 500" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" />
            <circle cx="575" cy="525" r="40" fill="transparent" />
          </g>
        )}

        {/* 4. v-blocked-exit */}
        {isViolationActive('v-blocked-exit') && (
          <g
            id="violation-blocked-exit"
            onClick={(e) => handleViolationClick(e, 'v-blocked-exit')}
            className={`cursor-pointer transition-all duration-300 ${foundIds.includes('v-blocked-exit') ? 'opacity-40' : 'hover:drop-shadow-2xl hover:scale-105 origin-[920px_540px]'}`}
          >
            <rect x="910" y="520" width="30" height="30" fill="#fca5a5" stroke="#ef4444" strokeWidth="2" />
            <rect x="915" y="540" width="25" height="35" fill="#f87171" stroke="#dc2626" strokeWidth="2" />
            <rect x="895" y="555" width="22" height="22" fill="#fca5a5" stroke="#ef4444" strokeWidth="2" />
            <line x1="910" y1="520" x2="940" y2="550" stroke="#ef4444" strokeWidth="1" />
            <line x1="940" y1="520" x2="910" y2="550" stroke="#ef4444" strokeWidth="1" />
            <circle cx="920" cy="545" r="40" fill="transparent" />
          </g>
        )}

        {/* 5. v-tailgating */}
        {isViolationActive('v-tailgating') && (
          <g
            id="violation-tailgating"
            onClick={(e) => handleViolationClick(e, 'v-tailgating')}
            className={`cursor-pointer transition-all duration-300 ${foundIds.includes('v-tailgating') ? 'opacity-40' : 'hover:drop-shadow-xl hover:scale-105 origin-[250px_290px]'}`}
          >
            <circle cx="250" cy="290" r="12" fill="#f87171" stroke="#dc2626" strokeWidth="2" />
            <path d="M 240 300 Q 250 280 260 300" fill="none" stroke="#dc2626" strokeWidth="2" />
            <circle cx="250" cy="290" r="25" fill="transparent" />
          </g>
        )}

        {/* 6. v-unlocked-pc */}
        {isViolationActive('v-unlocked-pc') && (
          <g
            id="violation-unlocked-pc"
            onClick={(e) => handleViolationClick(e, 'v-unlocked-pc')}
            className={`cursor-pointer transition-all duration-300 ${foundIds.includes('v-unlocked-pc') ? 'opacity-40' : 'hover:drop-shadow-xl hover:scale-105 origin-[370px_165px]'}`}
          >
            <rect x="355" y="160" width="25" height="15" fill="#60a5fa" stroke="#2563eb" strokeWidth="2" rx="1" />
            <rect x="360" y="163" width="15" height="4" fill="#bfdbfe" rx="1" />
            <circle cx="367" cy="167" r="25" fill="transparent" />
          </g>
        )}
        
        {/* Draw found markers */}
        {foundIds.map(id => {
          let cx = 0; let cy = 0;
          if (id === 'v-password') { cx = 592; cy = 192; }
          if (id === 'v-sensitive-papers') { cx = 755; cy = 425; }
          if (id === 'v-server-door') { cx = 575; cy = 525; }
          if (id === 'v-blocked-exit') { cx = 920; cy = 545; }
          if (id === 'v-tailgating') { cx = 250; cy = 290; }
          if (id === 'v-unlocked-pc') { cx = 367; cy = 167; }
          
          const violation = violations.find(v => v.id === id);
          const hasDialog = violation?.dialog !== undefined;
          const showDialogIcon = hasDialog && !completedDialogs.includes(id);

          return (
            <g key={`marker-${id}`} className="animate-in zoom-in duration-300">
              <circle cx={cx} cy={cy} r="25" fill="rgba(34, 197, 94, 0.2)" stroke="#22c55e" strokeWidth="4" className="pointer-events-none" />
              <path d={`M ${cx-12} ${cy} L ${cx-4} ${cy+10} L ${cx+14} ${cy-10}`} fill="none" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none" />
              
              {showDialogIcon && (
                <g 
                  transform={`translate(${cx + 35}, ${cy - 20})`} 
                  className="cursor-pointer hover:scale-110 transition-transform origin-center drop-shadow-lg"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEmployeeClick(id);
                  }}
                >
                  <circle cx="0" cy="0" r="16" fill="#6366f1" />
                  <text x="0" y="6" fontSize="18" fill="white" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">?</text>
                  {/* Speech bubble tail */}
                  <path d="M -12 10 L -20 20 L -4 14 Z" fill="#6366f1" />
                </g>
              )}
            </g>
          );
        })}
      </svg>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/80 backdrop-blur px-4 py-2 rounded-full flex items-center gap-3 text-white border border-white/20 pointer-events-none z-10 shadow-lg">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
        <span className="text-xs font-medium uppercase tracking-wider">Pinch to zoom, drag to pan &bull; Click potential violations</span>
      </div>
    </div>
  );
}
