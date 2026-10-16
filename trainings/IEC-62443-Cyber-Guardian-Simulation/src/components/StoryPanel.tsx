import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { StoryPanel as StoryPanelType, StoryChoice, PanelHotspot } from '../types';
import { CHARACTERS } from '../data/iecCoreData';
import { soundFx } from '../utils/soundEffects';
import { ShieldAlert, Cpu, GraduationCap, Terminal, Activity, CheckCircle2, XCircle, Zap, AlertTriangle, Layers, Server, Lock, Target, Info, Sparkles, HelpCircle, FileText, Globe } from 'lucide-react';

interface StoryPanelProps {
  panel: StoryPanelType;
  panelIndex: number;
  totalPanels: number;
  onChoiceSelected: (choice: StoryChoice) => void;
  selectedChoiceId?: string;
  onOpenGlossary?: (term?: string) => void;
  direction?: number;
}

export const StoryPanel: React.FC<StoryPanelProps> = ({
  panel,
  panelIndex,
  totalPanels,
  onChoiceSelected,
  selectedChoiceId,
  onOpenGlossary,
  direction = 1,
}) => {
  const speaker = panel.speakerId ? CHARACTERS[panel.speakerId] : null;
  const [activeChoice, setActiveChoice] = useState<StoryChoice | null>(null);
  const [activeHotspot, setActiveHotspot] = useState<PanelHotspot | null>(null);
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);

  const renderInteractiveText = (text: string) => {
    if (!onOpenGlossary) return text;

    const terms = [
      'Purdue Model', 'IEC 62443', 'IACS', 'SL-T', 'SL-A', 'SL-C',
      'Zone', 'Conduit', 'Data Diode', 'SIS', 'CSMS', 'FAT', 'SAT',
      'SBOM', 'FR1', 'FR2', 'FR3', 'FR4', 'FR5', 'FR6', 'FR7',
      'Asset Owner', 'System Integrator', 'Component Supplier'
    ];

    const regex = new RegExp(`\\b(${terms.map(t => t.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')).join('|')})\\b`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, i) => {
      const matchedTerm = terms.find(t => t.toLowerCase() === part.toLowerCase());
      if (matchedTerm) {
        return (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              soundFx.playClick();
              onOpenGlossary(matchedTerm);
            }}
            className="underline decoration-dashed decoration-purple-600 font-black text-purple-900 bg-yellow-200 hover:bg-yellow-300 px-1 rounded transition-all inline-block cursor-pointer mx-0.5 shadow-[1px_1px_0px_#000]"
            title={`Click to view Glossary definition for ${matchedTerm}`}
          >
            {part}
          </button>
        );
      }
      return part;
    });
  };

  const renderCharacterIcon = (iconName?: string) => {
    switch (iconName) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-8 h-8 text-black" />;
      case 'Cpu':
        return <Cpu className="w-8 h-8 text-black" />;
      case 'GraduationCap':
        return <GraduationCap className="w-8 h-8 text-black" />;
      case 'Terminal':
        return <Terminal className="w-8 h-8 text-black" />;
      default:
        return <Activity className="w-8 h-8 text-black" />;
    }
  };

  const getHotspotsForPanel = (panel: StoryPanelType): PanelHotspot[] => {
    if (panel.hotspots && panel.hotspots.length > 0) {
      return panel.hotspots;
    }

    switch (panel.illustrationType) {
      case 'scada-screen':
        return [
          {
            id: 'hs-scada-pump',
            x: 28,
            y: 42,
            title: 'Pump 102 Overload (Modbus FC16 Write)',
            category: 'PROTOCOL VULNERABILITY',
            trivia: 'Modbus TCP Function Code 16 (Write Multiple Registers) carries no native authentication or cryptographic signature. Attackers who reach the local subnet can inject registers directly to bypass physical flow limits.',
            iecReference: 'IEC 62443-3-3 FR5 Integrity'
          },
          {
            id: 'hs-scada-port',
            x: 72,
            y: 42,
            title: 'Modbus TCP Port 502 Inspection',
            category: 'NETWORK CONDUIT',
            trivia: 'Port 502 carries raw industrial control commands. IEC 62443-3-2 mandates isolating legacy unencrypted protocols into dedicated conduits with Deep Packet Inspection (DPI) firewalls.',
            iecReference: 'IEC 62443-3-2 Conduit Rules'
          },
          {
            id: 'hs-scada-sis',
            x: 50,
            y: 82,
            title: 'Critical Safety Instrumented System (SIS)',
            category: 'HARDWARE SAFETY',
            trivia: 'An SIS must operate on separate physical hardware and independent sensor loops from the main SCADA/BPCS system. This ensures emergency trips execute even if SCADA is compromised.',
            iecReference: 'IEC 62443-2-1 & 3-3'
          }
        ];

      case 'network-diagram':
        return [
          {
            id: 'hs-net-l4',
            x: 22,
            y: 28,
            title: 'Level 4 Enterprise IT Zone',
            category: 'ZONE SEGREGATION',
            trivia: 'Level 4 Enterprise networks are exposed to corporate email, internet surfing, and third-party vendors. Under IEC 62443-3-2, IT and OT must be partitioned into separate security zones with an isolated Industrial DMZ.',
            iecReference: 'IEC 62443-3-2 Clause 5.3'
          },
          {
            id: 'hs-net-bridge',
            x: 50,
            y: 52,
            title: 'Unmonitored Ethernet Bridge',
            category: 'CONDUIT VIOLATION',
            trivia: 'Direct dual-homed network cards or unmanaged switches bridging IT and OT bypass all security controls. Traffic passing between zones must pass through an inspected conduit enforcing access rules.',
            iecReference: 'IEC 62443-3-1 & 3-2'
          },
          {
            id: 'hs-net-l1',
            x: 78,
            y: 78,
            title: 'Level 1 PLC & Controller Zone',
            category: 'TARGET SECURITY LEVEL',
            trivia: 'Level 1 contains controllers directly manipulating physical valves and pumps. They demand Target Security Levels (SL-T 3/4), hardware root-of-trust, authenticated engineering tools, and strict integrity checks.',
            iecReference: 'IEC 62443-3-3 & 4-2'
          }
        ];

      case 'plc-cabinet':
        return [
          {
            id: 'hs-plc-cpu',
            x: 13,
            y: 55,
            title: 'PLC CPU Execution Engine',
            category: 'HARDWARE INTEGRITY',
            trivia: 'Industrial PLCs run deterministic real-time operating systems (RTOS). Uncontrolled memory access or unexpected code execution causes real-time task overruns, triggering hardware safety shutdowns.',
            iecReference: 'IEC 62443-4-2 CR 3.4'
          },
          {
            id: 'hs-plc-eth',
            x: 38,
            y: 55,
            title: 'ETH0 Network Interface',
            category: 'CONDUIT HARDENING',
            trivia: 'Embedded ethernet ports on PLCs must disable unused protocols (such as web servers, Telnet, or FTP) to reduce attack surfaces on embedded controllers.',
            iecReference: 'IEC 62443-4-2 CR 2.1'
          },
          {
            id: 'hs-plc-tpm',
            x: 63,
            y: 55,
            title: 'TPM 2.0 Hardware Security Chip',
            category: 'CRYPTOGRAPHIC TRUST',
            trivia: 'Trusted Platform Module (TPM 2.0) chips store cryptographic keys directly on PLC hardware, enabling secure boot and verifying that firmware has not been tampered with.',
            iecReference: 'IEC 62443-4-2 CR 7.1'
          },
          {
            id: 'hs-plc-key',
            x: 88,
            y: 55,
            title: 'Physical Run/Remote Keylock Switch',
            category: 'PHYSICAL ACCESS CONTROL',
            trivia: 'Turning the physical keylock on a PLC to "RUN" disables remote firmware updates over network interfaces, providing physical air-gap protection against remote overwrite attacks.',
            iecReference: 'IEC 62443-3-3 FR1'
          }
        ];

      case 'hmi-alarm':
        return [
          {
            id: 'hs-hmi-alarm',
            x: 35,
            y: 35,
            title: 'Modbus Write Override High Alarm',
            category: 'OPERATOR ACCESS CONTROL',
            trivia: 'Critical HMI overrides require multi-factor authentication (MFA) and dual-person authorization under IEC 62443-3-3 FR1 to prevent unauthorized or rogue operator overrides.',
            iecReference: 'IEC 62443-3-3 FR1.1'
          },
          {
            id: 'hs-hmi-ip',
            x: 65,
            y: 72,
            title: 'Target PLC IP Address (192.168.10.42)',
            category: 'ASSET MANAGEMENT',
            trivia: 'Static IP addressing in OT networks makes asset inventory management essential. CSMS frameworks mandate automated or audited asset discovery under IEC 62443-2-1.',
            iecReference: 'IEC 62443-2-1 CSMS'
          }
        ];

      case 'firewall-log':
        return [
          {
            id: 'hs-fw-log',
            x: 50,
            y: 50,
            title: 'OT Firewall Deep Packet Inspection Log',
            category: 'AUDIT TRAILS & SIEM',
            trivia: 'OT firewall logs must record source IP, destination IP, Modbus function codes, and timestamp. Logs should be forwarded via a diode or encrypted channel to prevent tamper by adversaries.',
            iecReference: 'IEC 62443-3-3 FR6 Audit Trails'
          }
        ];

      case 'attack-map':
        return [
          {
            id: 'hs-attack-vector',
            x: 50,
            y: 50,
            title: 'Lateral Movement Threat Vector',
            category: 'THREAT INTELLIGENCE',
            trivia: 'Industrial threat actors use IT spear-phishing to gain foothold in Level 4, then harvest credentials to pivot into Level 3 SCADA systems. Conduit access control prevents lateral movement.',
            iecReference: 'IEC 62443-3-2 Risk Assessment'
          }
        ];

      case 'audit-report':
        return [
          {
            id: 'hs-audit-csms',
            x: 50,
            y: 50,
            title: 'CSMS Compliance Verification',
            category: 'GOVERNANCE AUDIT',
            trivia: 'Cyber Security Management System (CSMS) audits evaluate organizational policies, risk assessment methods, staff training, and vendor patch SLA management under IEC 62443-2-1.',
            iecReference: 'IEC 62443-2-1 CSMS Requirements'
          }
        ];

      case 'meeting':
        return [
          {
            id: 'hs-meeting-roles',
            x: 50,
            y: 50,
            title: 'IACS Stakeholder Collaboration',
            category: 'ORGANIZATIONAL ROLES',
            trivia: 'IEC 62443 defines explicit roles: Asset Owner (operates plant), System Integrator (designs & installs IACS), and Component Supplier (builds PLCs/software under 4-1/4-2).',
            iecReference: 'IEC 62443-1-1 Roles & Responsibilities'
          }
        ];

      default:
        return [];
    }
  };

  const renderIllustrationGraphics = (type?: string) => {
    switch (type) {
      case 'scada-screen':
        return (
          <div className="bg-slate-900 border-4 border-black p-4 rounded-lg text-emerald-400 font-mono relative overflow-hidden shadow-[4px_4px_0px_#000]">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-2 mb-3">
              <span className="text-xs font-bold text-yellow-400">LINE-B CHLORINATION PROCESS - SCADA V4.2</span>
              <span className="animate-ping w-2.5 h-2.5 bg-red-500 rounded-full"></span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs mb-3">
              <div className="bg-slate-800 border border-emerald-600/50 p-2 rounded">
                <p className="text-slate-400">PUMP 102 FLOW RATE</p>
                <p className="text-xl font-extrabold text-red-500 animate-pulse">300% [OVERLOAD]</p>
              </div>
              <div className="bg-slate-800 border border-emerald-600/50 p-2 rounded">
                <p className="text-slate-400">MODBUS TCP PORT 502</p>
                <p className="text-sm font-bold text-amber-400">UNAUTHORIZED WRITE</p>
              </div>
            </div>
            <div className="h-10 bg-slate-800 border border-slate-700 rounded flex items-center justify-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-500 animate-bounce" />
              <span className="text-red-400 font-bold text-xs tracking-widest">CRITICAL SAFETY LIMIT EXCEEDED</span>
            </div>
          </div>
        );

      case 'network-diagram':
        return (
          <div className="bg-cyan-950 border-4 border-black p-4 rounded-lg text-cyan-200 font-mono relative shadow-[4px_4px_0px_#000]">
            <div className="text-xs font-extrabold text-cyan-400 mb-2 border-b border-cyan-800 pb-1">
              NETWORK TOPOLOGY MAP - PURDUE VS IEC 62443 ZONES
            </div>
            <div className="flex flex-col gap-2 text-xs">
              <div className="flex items-center justify-between bg-cyan-900/60 p-2 rounded border border-cyan-700">
                <span className="font-bold text-yellow-300">Level 4: Enterprise Billing / Corporate IT</span>
                <span className="text-red-400 font-bold">COMPROMISED VIA EMAIL</span>
              </div>
              <div className="flex justify-center text-red-400 font-black">↓ UNMONITORED ETHERNET BRIDGE ↓</div>
              <div className="flex items-center justify-between bg-red-950/80 p-2 rounded border-2 border-red-500">
                <span className="font-bold text-white">Level 1: Chlorination PLC & Pump Controllers</span>
                <span className="text-red-400 font-bold">UNAUTHORIZED COMMAND INJECTION</span>
              </div>
            </div>
          </div>
        );

      case 'hmi-alarm':
        return (
          <div className="bg-yellow-100 border-4 border-black p-4 rounded-lg text-black font-sans relative shadow-[4px_4px_0px_#000]">
            <div className="bg-red-600 text-white font-black text-sm p-2 border-2 border-black rounded flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Zap className="w-5 h-5 animate-bounce" /> HIGH ALARM: MODBUS WRITE OVERRIDE
              </span>
              <span className="bg-black px-2 py-0.5 text-xs text-yellow-400 rounded">02:14:09 AM</span>
            </div>
            <p className="mt-3 text-xs font-bold text-slate-800">
              Target IP: 192.168.10.42 (PLC-102) | Function Code: 16 (Write Multiple Registers)
            </p>
          </div>
        );

      case 'plc-cabinet':
        return (
          <div className="bg-slate-800 border-4 border-black p-4 rounded-lg text-white font-mono shadow-[4px_4px_0px_#000]">
            <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-3">
              <span className="text-xs font-bold text-cyan-400">TITAN INDUSTRIAL PLC CABINET - FRONT RACK</span>
              <Lock className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="bg-slate-700 p-2 border-2 border-black rounded">
                <span className="block text-[10px] text-slate-400">CPU</span>
                <span className="font-extrabold text-emerald-400">RUN</span>
              </div>
              <div className="bg-slate-700 p-2 border-2 border-black rounded">
                <span className="block text-[10px] text-slate-400">ETH0</span>
                <span className="font-extrabold text-yellow-400">ACT</span>
              </div>
              <div className="bg-slate-700 p-2 border-2 border-black rounded">
                <span className="block text-[10px] text-slate-400">TPM 2.0</span>
                <span className="font-extrabold text-cyan-300">SECURE</span>
              </div>
              <div className="bg-slate-700 p-2 border-2 border-black rounded">
                <span className="block text-[10px] text-slate-400">KEYLOCK</span>
                <span className="font-extrabold text-amber-400">REMOTED</span>
              </div>
            </div>
          </div>
        );

      case 'firewall-log':
        return (
          <div className="bg-slate-950 border-4 border-black p-4 rounded-lg text-emerald-400 font-mono text-xs shadow-[4px_4px_0px_#000]">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-1 mb-2">
              <span className="font-bold text-yellow-400">OT FIREWALL DPI INSPECTION LOG</span>
              <span className="bg-red-900 text-red-200 text-[10px] px-1.5 py-0.5 rounded font-black">DROP RULE #402</span>
            </div>
            <p className="text-slate-300 mb-1">[02:14:02.109] INGRESS ETH1 (ZONE 4) -&gt; EGRESS ETH2 (ZONE 1)</p>
            <p className="text-amber-300 font-bold mb-1">REJECT: MODBUS FC16 TO 192.168.10.42 (UNAUTHORIZED SOURCE)</p>
            <p className="text-slate-400 text-[10px]">CONDUIT POLICY: STRICT DEEP PACKET INSPECTION ENFORCED</p>
          </div>
        );

      case 'attack-map':
        return (
          <div className="bg-purple-950 border-4 border-black p-4 rounded-lg text-purple-200 font-mono text-xs shadow-[4px_4px_0px_#000]">
            <div className="flex items-center justify-between border-b border-purple-800 pb-1 mb-2">
              <span className="font-bold text-yellow-300 flex items-center gap-1">
                <Globe className="w-4 h-4 text-yellow-400" /> THREAT VECTOR ANALYSIS MAP
              </span>
              <span className="text-red-400 font-black animate-pulse">SHADOW PACKET VECTOR</span>
            </div>
            <p className="text-slate-200 font-semibold mb-1">Purdue IT Breach -&gt; Lateral Movement to SCADA Core</p>
            <p className="text-purple-300 text-[11px]">Primary Mitigation: IEC 62443-3-2 Zone Partitioning &amp; Micro-segmentation</p>
          </div>
        );

      case 'audit-report':
        return (
          <div className="bg-amber-50 border-4 border-black p-4 rounded-lg text-black font-sans shadow-[4px_4px_0px_#000]">
            <div className="flex items-center justify-between border-b-2 border-black pb-1 mb-2">
              <span className="font-black text-xs text-purple-950 flex items-center gap-1">
                <FileText className="w-4 h-4 text-purple-900" /> IEC 62443 CSMS AUDIT SUMMARY
              </span>
              <span className="bg-emerald-300 border border-black font-black text-[10px] px-2 py-0.5 rounded">VERIFIED</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <div className="bg-white p-1.5 border border-black rounded">Requirement 1: Risk Assessment (PASSED)</div>
              <div className="bg-white p-1.5 border border-black rounded">Requirement 2: Patch Management (AUDITED)</div>
            </div>
          </div>
        );

      case 'meeting':
        return (
          <div className="bg-blue-950 border-4 border-black p-4 rounded-lg text-blue-100 font-mono text-xs shadow-[4px_4px_0px_#000]">
            <div className="flex items-center justify-between border-b border-blue-800 pb-1 mb-2">
              <span className="font-bold text-yellow-300">IACS STRATEGIC DISCUSSIONS</span>
              <span className="text-cyan-300 font-bold">STAKEHOLDER MATRIX</span>
            </div>
            <p className="text-slate-200">Asset Owner + System Integrator + Component Supplier Alignment</p>
          </div>
        );

      default:
        return null;
    }
  };

  const renderIllustrationWithHotspots = (type?: string) => {
    const hotspots = getHotspotsForPanel(panel);
    const hasHotspots = hotspots.length > 0;

    return (
      <div className="relative group/illustration">
        {/* Hotspot Header Banner */}
        {hasHotspots && (
          <div className="bg-black text-yellow-300 text-[10px] md:text-xs font-black uppercase px-3 py-1.5 rounded-t-lg border-x-4 border-t-4 border-black flex items-center justify-between shadow-[4px_0px_0px_#000]">
            <span className="flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
              <span>TECHNICAL HOTSPOTS ACTIVE ({hotspots.length})</span>
            </span>
            <span className="hidden sm:inline text-cyan-300 font-normal">
              Hover or tap target beacons for OT security trivia
            </span>
          </div>
        )}

        {/* Illustration Container */}
        <div className={`relative ${hasHotspots ? 'rounded-b-lg' : 'rounded-lg'}`}>
          {renderIllustrationGraphics(type)}

          {/* Interactive Hotspots Overlay Layer */}
          {hasHotspots && (
            <div className="absolute inset-0 pointer-events-none z-20">
              {hotspots.map((hs) => {
                const isHovered = hoveredHotspotId === hs.id || activeHotspot?.id === hs.id;
                return (
                  <div
                    key={hs.id}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                  >
                    {/* Pulsing Target Beacon Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        soundFx.playClick();
                        setActiveHotspot(activeHotspot?.id === hs.id ? null : hs);
                      }}
                      onMouseEnter={() => {
                        setHoveredHotspotId(hs.id);
                      }}
                      onMouseLeave={() => {
                        if (hoveredHotspotId === hs.id) setHoveredHotspotId(null);
                      }}
                      className={`relative group flex items-center justify-center p-1.5 rounded-full border-2 border-black transition-all shadow-[2px_2px_0px_#000] cursor-pointer ${
                        isHovered
                          ? 'bg-yellow-300 scale-125 z-30 ring-4 ring-yellow-400'
                          : 'bg-cyan-400 hover:bg-yellow-300'
                      }`}
                      title={`Click or hover to reveal OT technical trivia for ${hs.title}`}
                    >
                      <span className="absolute -inset-1 rounded-full bg-cyan-400 opacity-75 animate-ping pointer-events-none" />
                      <Target className="w-4 h-4 text-black relative z-10" />
                    </button>

                    {/* Hover / Click Tooltip Overlay */}
                    {(hoveredHotspotId === hs.id || activeHotspot?.id === hs.id) && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        className="absolute z-40 left-1/2 -translate-x-1/2 bottom-full mb-3 w-64 md:w-80 bg-black text-yellow-300 border-3 border-yellow-400 rounded-xl p-3.5 shadow-[6px_6px_0px_#000] text-left pointer-events-auto"
                      >
                        {/* Tooltip Arrow */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-x-8 border-x-transparent border-t-8 border-t-black" />

                        <div className="flex items-center justify-between border-b border-yellow-400/30 pb-1.5 mb-2">
                          <span className="font-mono text-[9px] font-black bg-yellow-400 text-black px-1.5 py-0.5 rounded uppercase">
                            {hs.category || 'TECHNICAL TRIVIA'}
                          </span>
                          {hs.iecReference && (
                            <span className="font-mono text-[9px] text-cyan-300 font-bold">
                              {hs.iecReference}
                            </span>
                          )}
                        </div>

                        <h5 className="font-black text-xs md:text-sm text-white uppercase italic leading-snug mb-1">
                          🎯 {hs.title}
                        </h5>

                        <p className="text-[11px] font-medium text-yellow-100/90 leading-relaxed">
                          {hs.trivia}
                        </p>

                        <div className="mt-2 pt-1.5 border-t border-yellow-400/20 text-[9px] font-mono text-cyan-300 flex items-center justify-between">
                          <span>💡 OT SECURITY INSIGHT</span>
                          <span className="text-slate-400">TAP TO CLOSE</span>
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const handleChoiceClick = (choice: StoryChoice) => {
    setActiveChoice(choice);
    if (choice.isCorrect) {
      soundFx.playSuccess();
    } else {
      soundFx.playWarning();
    }
    onChoiceSelected(choice);
  };

  const panelVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      rotateY: dir > 0 ? -4 : 4,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 60 : -60,
      opacity: 0,
      rotateY: dir < 0 ? -4 : 4,
      scale: 0.98,
    }),
  };

  return (
    <motion.div
      key={panel.id}
      custom={direction}
      variants={panelVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
      className={`border-4 border-black rounded-xl p-5 md:p-6 mb-6 shadow-[8px_8px_0px_#000] transition-colors relative overflow-hidden ${
        panel.bgTone === 'danger'
          ? 'bg-red-100'
          : panel.bgTone === 'warning'
          ? 'bg-amber-100'
          : panel.bgTone === 'success'
          ? 'bg-emerald-100'
          : 'bg-white'
      }`}
    >
      {/* Panel Top Badge Bar */}
      <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="bg-black text-yellow-400 text-xs font-black px-2.5 py-1 rounded border border-black uppercase tracking-wider">
            PANEL {panelIndex + 1} OF {totalPanels}
          </span>
          {panel.location && (
            <span className="bg-white text-black text-xs font-extrabold px-2.5 py-1 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
              📍 {panel.location}
            </span>
          )}
        </div>

        {panel.actionSound && (
          <div className="animate-bounce bg-red-600 text-yellow-300 font-black italic text-xs md:text-sm px-3 py-1 border-2 border-black rounded shadow-[3px_3px_0px_#000] rotate-2">
            💥 {panel.actionSound}
          </div>
        )}
      </div>

      {/* Caption Text */}
      {panel.caption && (
        <div className="bg-yellow-200 border-2 border-black p-3 rounded-lg mb-5 font-serif italic text-sm md:text-base text-black shadow-[3px_3px_0px_#000]">
          "{renderInteractiveText(panel.caption)}"
        </div>
      )}

      {/* Illustration Graphic if present */}
      {(panel.illustrationType || (panel.hotspots && panel.hotspots.length > 0)) && (
        <div className="mb-5">{renderIllustrationWithHotspots(panel.illustrationType)}</div>
      )}

      {/* Dialogue Area with Character Avatar & Speech Bubble */}
      {speaker && panel.speechBubble && (
        <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
          {/* Character Avatar */}
          <div className="flex-shrink-0 flex sm:flex-col items-center gap-2">
            <div className={`w-16 h-16 rounded-full border-4 border-black ${speaker.avatarBg} flex items-center justify-center shadow-[4px_4px_0px_#000]`}>
              {renderCharacterIcon(speaker.avatarIcon)}
            </div>
            <div className="text-left sm:text-center">
              <p className={`font-black text-xs uppercase ${speaker.textColor}`}>{speaker.name}</p>
              <p className="text-[10px] text-slate-700 font-semibold max-w-[120px]">{speaker.title}</p>
            </div>
          </div>

          {/* Speech Bubble with Tail */}
          <div className="relative flex-1 bg-white border-4 border-black p-4 rounded-2xl shadow-[6px_6px_0px_#000]">
            <div className="font-extrabold text-base md:text-lg text-slate-900 leading-relaxed">
              {renderInteractiveText(panel.speechBubble)}
            </div>
          </div>
        </div>
      )}

      {/* Interactive Choice Buttons if present */}
      {panel.choices && panel.choices.length > 0 && (
        <div className="mt-6 border-t-4 border-black pt-5">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-yellow-600 fill-yellow-400" />
            <h4 className="font-black text-base uppercase text-black">TACTICAL DECISION REQUIRED:</h4>
          </div>

          <div className="space-y-3">
            {panel.choices.map((choice) => {
              const isSelected = selectedChoiceId === choice.id || activeChoice?.id === choice.id;
              return (
                <button
                  key={choice.id}
                  onClick={() => handleChoiceClick(choice)}
                  className={`w-full text-left p-4 border-3 border-black rounded-xl font-bold text-sm md:text-base transition-all shadow-[4px_4px_0px_#000] active:translate-x-1 active:translate-y-1 ${
                    isSelected
                      ? choice.isCorrect
                        ? 'bg-emerald-300 border-emerald-950 text-emerald-950'
                        : 'bg-red-300 border-red-950 text-red-950'
                      : 'bg-yellow-50 hover:bg-yellow-200 text-black'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="bg-black text-yellow-400 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5">
                      ?
                    </div>
                    <span>{choice.text}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Outcome & Explanation box */}
          {activeChoice && (
            <div className={`mt-5 p-4 border-4 border-black rounded-xl shadow-[4px_4px_0px_#000] ${
              activeChoice.isCorrect ? 'bg-emerald-200 text-emerald-950' : 'bg-red-200 text-red-950'
            }`}>
              <div className="flex items-center gap-2 font-black text-base mb-2">
                {activeChoice.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                    <span>TACTICAL SUCCESS! +{activeChoice.points} PTS</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-6 h-6 text-red-700" />
                    <span>TACTICAL WARNING!</span>
                  </>
                )}
              </div>
              <p className="font-extrabold text-sm mb-2">{activeChoice.outcomeText}</p>
              <p className="text-xs md:text-sm font-medium leading-relaxed">{activeChoice.explanation}</p>
              <div className="mt-2 inline-block bg-black text-yellow-300 font-mono text-xs px-2.5 py-1 rounded border border-black font-bold">
                REF: {activeChoice.iecReference}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Chapter Progress Bar */}
      <div className="mt-6 border-t-3 border-black pt-4">
        <div className="flex items-center justify-between text-[11px] font-black uppercase text-slate-800 mb-1.5">
          <span className="flex items-center gap-1">
            <span className="bg-black text-yellow-300 px-1.5 py-0.5 rounded text-[10px]">PROGRESS</span>
            <span>CHAPTER PROGRESS</span>
          </span>
          <span className="font-mono text-xs font-black text-black bg-yellow-300 px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">
            {Math.round(((panelIndex + 1) / totalPanels) * 100)}%
          </span>
        </div>

        {/* Progress Fill Bar */}
        <div className="relative w-full bg-slate-200 border-3 border-black h-4 rounded-full overflow-hidden shadow-[2px_2px_0px_#000]">
          <div
            className="bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 h-full border-r-2 border-black transition-all duration-300 relative"
            style={{ width: `${((panelIndex + 1) / totalPanels) * 100}%` }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(0,0,0,0.1)_25%,transparent_25%,transparent_50%,rgba(0,0,0,0.1)_50%,rgba(0,0,0,0.1)_75%,transparent_75%,transparent)] bg-[length:12px_12px]" />
          </div>

          {/* 50% Milestone Indicator */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 bg-black/40 z-10 flex items-center justify-center">
            <span className={`text-[8px] font-black px-1 rounded ${
              (panelIndex + 1) / totalPanels >= 0.5 ? 'bg-black text-yellow-300' : 'bg-white text-black border border-black'
            }`}>
              50%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
