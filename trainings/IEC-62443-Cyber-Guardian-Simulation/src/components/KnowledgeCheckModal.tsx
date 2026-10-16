import React, { useState, useEffect } from 'react';
import { soundFx } from '../utils/soundEffects';
import { HelpCircle, CheckCircle2, XCircle, Award, Sparkles, ArrowRight, ShieldCheck, Target } from 'lucide-react';

export interface KnowledgeCheckQuestion {
  id: string; // e.g. "ch1-50" or "ch1-100" or "ch1-spont-1"
  chapterId: string;
  milestonePercent: number;
  title: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  iecPart: string;
  isSpontaneous?: boolean;
}

export const KNOWLEDGE_CHECKS: Record<string, KnowledgeCheckQuestion> = {
  'ch1-breach-50': {
    id: 'ch1-breach-50',
    chapterId: 'ch1-breach',
    milestonePercent: 50,
    title: '50% KNOWLEDGE CHECK: OT VS IT PRIORITIES',
    question: 'In Operational Technology (OT / IACS) cybersecurity, what is the primary operational priority compared to traditional IT?',
    options: [
      'Data Confidentiality and Encryption above all else',
      'Personnel Safety, Process Availability, and Operational Integrity',
      'Maximum Cloud Synchronization Speed',
      'Eliminating all wired physical networks'
    ],
    correctIndex: 1,
    explanation: 'In OT (IACS), physical safety, human life, and process availability take precedence over IT data confidentiality.',
    iecPart: '1-1 & 2-1'
  },
  'ch1-breach-100': {
    id: 'ch1-breach-100',
    chapterId: 'ch1-breach',
    milestonePercent: 100,
    title: '100% CHAPTER MASTERY: CONDUITS & BOUNDARIES',
    question: 'According to IEC 62443-1-1, what is the defined role of a "Conduit"?',
    options: [
      'A physical PVC pipe for routing fiber optic cables',
      'A dedicated communication path connecting two or more Zones with enforced security policies',
      'A database server hosting SCADA historian logs',
      'An unmanaged network switch without firewall rules'
    ],
    correctIndex: 1,
    explanation: 'Conduits are logical or physical communication channels that connect Zones and apply security controls (e.g. firewalls, DPI, access controls).',
    iecPart: '1-1 Clause 5.3'
  },
  'ch2-zones-conduits-50': {
    id: 'ch2-zones-conduits-50',
    chapterId: 'ch2-zones-conduits',
    milestonePercent: 50,
    title: '50% KNOWLEDGE CHECK: ZONE GROUPING',
    question: 'What primary criteria should asset owners use to group physical or logical devices into the same IEC 62443 Zone?',
    options: [
      'Device manufacturer brand name',
      'Shared security requirements, risk profile, and operational criticality',
      'Physical cabinet color',
      'Random IP address assignment'
    ],
    correctIndex: 1,
    explanation: 'Assets inside a Zone must share similar security requirements and risk levels so that uniform security policies can be applied across the perimeter.',
    iecPart: '3-2 Clause 4.2'
  },
  'ch2-zones-conduits-100': {
    id: 'ch2-zones-conduits-100',
    chapterId: 'ch2-zones-conduits',
    milestonePercent: 100,
    title: '100% CHAPTER MASTERY: ISOLATION HARDWARE',
    question: 'Which boundary device provides hardware-enforced, 1-way physical optical transmission between OT Level 3 and Corporate IT Level 4?',
    options: [
      'Unmanaged Ethernet Switch',
      'Unidirectional Data Diode',
      'Consumer Wi-Fi Router',
      'USB Flash Drive'
    ],
    correctIndex: 1,
    explanation: 'Unidirectional Data Diodes physically prevent inbound traffic using hardware light-emitting diodes (LEDs) and photodetectors.',
    iecPart: '3-1 & 3-2'
  },
  'ch3-foundational-reqs-50': {
    id: 'ch3-foundational-reqs-50',
    chapterId: 'ch3-foundational-reqs',
    milestonePercent: 50,
    title: '50% KNOWLEDGE CHECK: FOUNDATIONAL REQUIREMENT 1',
    question: 'Which Foundational Requirement (FR) governs Multi-Factor Authentication (MFA) and unique human user accounts in IEC 62443-3-3?',
    options: [
      'FR1: Identification & Authentication Control (IAC)',
      'FR4: Data Confidentiality',
      'FR6: Timely Response to Events',
      'FR7: Resource Availability'
    ],
    correctIndex: 0,
    explanation: 'FR1 (IAC) establishes requirements for authenticating all human and machine users before granting access to IACS assets.',
    iecPart: '3-3 FR1'
  },
  'ch3-foundational-reqs-100': {
    id: 'ch3-foundational-reqs-100',
    chapterId: 'ch3-foundational-reqs',
    milestonePercent: 100,
    title: '100% CHAPTER MASTERY: RESTRICTED DATA FLOW',
    question: 'FR5 (Restricted Data Flow) requires isolating control network segments through which primary mechanism?',
    options: [
      'Zone segmentation with Conduit firewalls enforcing Deep Packet Inspection (DPI)',
      'Posting physical paper warnings on server racks',
      'Disabling all passwords on engineering workstations',
      'Using public Wi-Fi for all PLC communications'
    ],
    correctIndex: 0,
    explanation: 'FR5 mandates restricting network communications through boundary protection, conduits, and protocol filtering.',
    iecPart: '3-3 FR5'
  },
  'ch4-risk-sl-50': {
    id: 'ch4-risk-sl-50',
    chapterId: 'ch4-risk-sl',
    milestonePercent: 50,
    title: '50% KNOWLEDGE CHECK: TARGET SECURITY LEVELS',
    question: 'What does "SL-T" represent in the IEC 62443-3-2 risk assessment framework?',
    options: [
      'System Log Total',
      'Target Security Level (the required SL needed to reduce risk to acceptable limits)',
      'Standard Licensing Type',
      'Software Logic Test'
    ],
    correctIndex: 1,
    explanation: 'SL-T (Target Security Level) is determined during the initial risk assessment based on threat likelihood and physical impact severity.',
    iecPart: '3-2 & 3-3'
  },
  'ch4-risk-sl-100': {
    id: 'ch4-risk-sl-100',
    chapterId: 'ch4-risk-sl',
    milestonePercent: 100,
    title: '100% CHAPTER MASTERY: NATION-STATE DEFENSE',
    question: 'Protection against sophisticated, state-sponsored APT groups utilizing specialized OT zero-day exploits corresponds to which Security Level?',
    options: ['SL-1 (Casual protection)', 'SL-2 (Low-resource hacktivist)', 'SL-3 (Sophisticated hacker)', 'SL-4 (High-resource APT / Nation-State)'],
    correctIndex: 3,
    explanation: 'SL-4 is the highest security level, designed specifically to withstand high-resource APT attacks against critical national infrastructure.',
    iecPart: '3-3 & 4-2'
  },
  'ch5-vendor-patch-50': {
    id: 'ch5-vendor-patch-50',
    chapterId: 'ch5-vendor-patch',
    milestonePercent: 50,
    title: '50% KNOWLEDGE CHECK: PATCH VALIDATION',
    question: 'Per IEC 62443-2-3, what critical step must be performed before deploying a vendor patch to an active production PLC?',
    options: [
      'Apply the update immediately during peak production without notice',
      'Verify cryptographic hash and test in an offline staging testbed (FAT/SAT)',
      'Permanently turn off all backup generators',
      'Uninstall all antivirus tools from the network'
    ],
    correctIndex: 1,
    explanation: 'OT patches must be verified for integrity and validated on non-production test beds to prevent unannounced process halts or trips.',
    iecPart: '2-3 Clause 5.1'
  },
  'ch5-vendor-patch-100': {
    id: 'ch5-vendor-patch-100',
    chapterId: 'ch5-vendor-patch',
    milestonePercent: 100,
    title: '100% CHAPTER MASTERY: CSMS GOVERNANCE',
    question: 'According to IEC 62443-2-1, who holds primary responsibility for establishing and maintaining the overall plant CSMS?',
    options: ['The Component Vendor', 'The Asset Owner / Plant Operating Company', 'The Local Power Utility', 'External Internet Service Provider'],
    correctIndex: 1,
    explanation: 'The Asset Owner is ultimately accountable for establishing, staffing, and maintaining the Cybersecurity Management System (CSMS).',
    iecPart: '2-1 Clause 4.1'
  },
  'ch6-component-security-50': {
    id: 'ch6-component-security-50',
    chapterId: 'ch6-component-security',
    milestonePercent: 50,
    title: '50% KNOWLEDGE CHECK: SOFTWARE TRANSPARENCY',
    question: 'Which document lists all embedded open-source components and software dependencies in PLC firmware per IEC 62443-4-1?',
    options: [
      'Software Bill of Materials (SBOM)',
      'Hardware Warranty Receipt',
      'Physical Enclosure Blueprint',
      'Operator Work Shift Schedule'
    ],
    correctIndex: 0,
    explanation: 'An SBOM (Software Bill of Materials) allows asset owners and vendors to rapidly track known vulnerability disclosures (CVEs) in embedded software.',
    iecPart: '4-1 SDLC'
  },
  'ch6-component-security-100': {
    id: 'ch6-component-security-100',
    chapterId: 'ch6-component-security',
    milestonePercent: 100,
    title: '100% CHAPTER MASTERY: HARDWARE ROOT OF TRUST',
    question: 'Cryptographic key protection, secure boot validation, and hardware tamper detection in a PLC component fall under which standard?',
    options: ['IEC 62443-1-1', 'IEC 62443-2-4', 'IEC 62443-4-2 (Component Security Requirements)', 'IEC 60068'],
    correctIndex: 2,
    explanation: 'IEC 62443-4-2 specifies technical requirements for components (PLCs, HMIs, switches) including hardware root of trust and secure boot.',
    iecPart: '4-2 Technical'
  },
  'ch7-incident-command-50': {
    id: 'ch7-incident-command-50',
    chapterId: 'ch7-incident-command',
    milestonePercent: 50,
    title: '50% KNOWLEDGE CHECK: INCIDENT FIRST PRIORITY',
    question: 'During an active cyber incident affecting a chemical processing plant, what is the incident commander\'s immediate first priority?',
    options: [
      'Preserve packet logs for criminal prosecution',
      'Ensure human personnel safety and stabilize physical plant operations',
      'Send a press release to news outlets',
      'Format all hard drives immediately'
    ],
    correctIndex: 1,
    explanation: 'Personnel safety and physical safety interlocks take absolute precedence during an OT incident command response.',
    iecPart: '2-1 & Incident Command'
  },
  'ch7-incident-command-100': {
    id: 'ch7-incident-command-100',
    chapterId: 'ch7-incident-command',
    milestonePercent: 100,
    title: '100% CHAPTER MASTERY: POST-INCIDENT RECOVERY',
    question: 'After successfully isolating an active OT breach, what mandatory post-incident requirement is mandated by IEC 62443-2-1?',
    options: [
      'Conduct a Root Cause Analysis (RCA) and update the CSMS risk assessment',
      'Ignore the event if no physical damage occurred',
      'Replace all PLC hardware with manual hand valves permanently',
      'Delete all incident logs'
    ],
    correctIndex: 0,
    explanation: 'IEC 62443-2-1 requires conducting an RCA and feeding lessons learned back into the CSMS risk management cycle to prevent recurring exploits.',
    iecPart: '2-1 Clause 6.4'
  }
};

export const SPONTANEOUS_KNOWLEDGE_CHECKS: Record<string, KnowledgeCheckQuestion[]> = {
  'ch1-breach': [
    {
      id: 'spont-ch1-1',
      chapterId: 'ch1-breach',
      milestonePercent: 25,
      isSpontaneous: true,
      title: 'SPONTANEOUS INTEL: SAFETY INSTRUMENTED SYSTEMS',
      question: 'What is the primary function of a Safety Instrumented System (SIS) in an industrial plant?',
      options: [
        'Collect sales data for accounting',
        'Independently monitor process variables and bring the plant to a safe state during hazards',
        'Provide public Wi-Fi access for contractors',
        'Route email traffic to corporate headquarters'
      ],
      correctIndex: 1,
      explanation: 'SIS loops act as physical safety barriers independent of standard DCS/PLC control systems to prevent physical disasters.',
      iecPart: '1-1 Cl. 4.2'
    },
    {
      id: 'spont-ch1-2',
      chapterId: 'ch1-breach',
      milestonePercent: 75,
      isSpontaneous: true,
      title: 'SPONTANEOUS INTEL: IACS SCOPE',
      question: 'What does the acronym IACS stand for in IEC 62443 standards?',
      options: [
        'Internet Access for Corporate Systems',
        'Industrial Automation and Control Systems',
        'Integrated Accounting and Commercial Software',
        'Internal Automated Camera Security'
      ],
      correctIndex: 1,
      explanation: 'IACS covers hardware, software, procedures, and personnel involved in industrial control operations.',
      iecPart: '1-1 Cl. 3.1'
    }
  ],
  'ch2-zones-conduits': [
    {
      id: 'spont-ch2-1',
      chapterId: 'ch2-zones-conduits',
      milestonePercent: 30,
      isSpontaneous: true,
      title: 'SPONTANEOUS INTEL: ZONE ISOLATION',
      question: 'Can two PLCs with vastly different risk profiles and physical impact levels be placed in the same Zone?',
      options: [
        'Yes, as long as they use the same IP subnet',
        'No, assets with differing risk requirements must be separated into distinct Zones',
        'Yes, provided they are painted the same color',
        'No restriction exists in IEC 62443'
      ],
      correctIndex: 1,
      explanation: 'Assets in a Zone must share uniform security requirements so that appropriate perimeter controls can be established.',
      iecPart: '3-2 Cl. 4.3'
    }
  ],
  'ch3-foundational-reqs': [
    {
      id: 'spont-ch3-1',
      chapterId: 'ch3-foundational-reqs',
      milestonePercent: 35,
      isSpontaneous: true,
      title: 'SPONTANEOUS INTEL: SYSTEM INTEGRITY (FR3)',
      question: 'Which Foundational Requirement (FR) focuses on protecting IACS code and data against unauthorized modification or tampering?',
      options: [
        'FR1: Identification Control',
        'FR3: System Integrity (SI)',
        'FR7: Resource Availability',
        'FR4: Data Confidentiality'
      ],
      correctIndex: 1,
      explanation: 'FR3 mandates controls like code signing, hash verification, and anti-tamper measures to safeguard system integrity.',
      iecPart: '3-3 FR3'
    }
  ],
  'ch4-risk-sl': [
    {
      id: 'spont-ch4-1',
      chapterId: 'ch4-risk-sl',
      milestonePercent: 40,
      isSpontaneous: true,
      title: 'SPONTANEOUS INTEL: ACHIEVED SECURITY LEVEL',
      question: 'What does "SL-A" represent in an IEC 62443 compliance audit?',
      options: [
        'System Log Archive',
        'Achieved Security Level (the actual measured security posture)',
        'Standard License Agreement',
        'Software Logic Automation'
      ],
      correctIndex: 1,
      explanation: 'SL-A is the actual Security Level measured by auditing technical controls against the target requirement (SL-T).',
      iecPart: '3-3 Cl. 5.1'
    }
  ],
  'ch5-vendor-patch': [
    {
      id: 'spont-ch5-1',
      chapterId: 'ch5-vendor-patch',
      milestonePercent: 30,
      isSpontaneous: true,
      title: 'SPONTANEOUS INTEL: FACTORY ACCEPTANCE TESTING',
      question: 'What is the purpose of a Factory Acceptance Test (FAT) prior to site installation?',
      options: [
        'Testing system functionality and security controls at the vendor facility before shipment',
        'Filing tax documents for equipment import',
        'Installing updates during active plant operation',
        'Printing user manuals for plant staff'
      ],
      correctIndex: 0,
      explanation: 'FAT verifies that vendor equipment meets specified technical requirements in a controlled factory testbed.',
      iecPart: '2-4 Cl. 5.2'
    }
  ],
  'ch6-component-security': [
    {
      id: 'spont-ch6-1',
      chapterId: 'ch6-component-security',
      milestonePercent: 40,
      isSpontaneous: true,
      title: 'SPONTANEOUS INTEL: SECURE BOOT',
      question: 'How does Secure Boot protect a PLC controller during startup?',
      options: [
        'By accelerating CPU boot times by 50%',
        'By cryptographically verifying the digital signature of the firmware before execution',
        'By locking the physical cabinet doors automatically',
        'By disabling all network traffic permanently'
      ],
      correctIndex: 1,
      explanation: 'Secure Boot ensures that modified or malicious rootkits cannot run on PLC hardware.',
      iecPart: '4-2 Cl. 5.2'
    }
  ],
  'ch7-incident-command': [
    {
      id: 'spont-ch7-1',
      chapterId: 'ch7-incident-command',
      milestonePercent: 35,
      isSpontaneous: true,
      title: 'SPONTANEOUS INTEL: NETWORK ISLANDING',
      question: 'What is the goal of "Network Islanding" during an active ransomware attack on an industrial facility?',
      options: [
        'Isolating the compromised OT zone to contain malware spread while preserving safety loops',
        'Shutting down the city power grid completely',
        'Formatting all hard drives on the network',
        'Sending press releases to media outlets'
      ],
      correctIndex: 0,
      explanation: 'Islanding severs lateral communication paths so infection cannot spread, maintaining physical safety controls in uninfected zones.',
      iecPart: '2-1 Cl. 6.2'
    }
  ]
};

interface KnowledgeCheckModalProps {
  isOpen: boolean;
  question: KnowledgeCheckQuestion;
  onCompleted: (isCorrect: boolean) => void;
  onClose: () => void;
}

export const KnowledgeCheckModal: React.FC<KnowledgeCheckModalProps> = ({
  isOpen,
  question,
  onCompleted,
  onClose,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedIndex(null);
      setShowResult(false);
      soundFx.playAlert();
    }
  }, [isOpen, question]);

  if (!isOpen) return null;

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedIndex(index);
    setShowResult(true);

    if (index === question.correctIndex) {
      soundFx.playSuccess();
    } else {
      soundFx.playWarning();
    }
  };

  const handleContinue = () => {
    soundFx.playClick();
    const isCorrect = selectedIndex === question.correctIndex;
    onCompleted(isCorrect);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-yellow-300 border-8 border-black rounded-3xl w-full max-w-2xl p-6 md:p-8 shadow-[16px_16px_0px_#000] relative overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between border-b-4 border-black pb-4 mb-5">
          <div className="flex items-center gap-2">
            <div className="bg-black text-yellow-400 p-2 rounded-xl border-2 border-black rotate-[-2deg] shadow-[2px_2px_0px_#000]">
              <Target className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                {question.isSpontaneous ? (
                  <span className="bg-amber-600 text-white font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase animate-pulse flex items-center gap-1">
                    ⚡ SPONTANEOUS FIELD INTEL
                  </span>
                ) : (
                  <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase">
                    {question.milestonePercent}% CHAPTER CHECKPOINT
                  </span>
                )}
                <span className="bg-black text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-black">
                  IEC {question.iecPart}
                </span>
              </div>
              <h2 className="font-black text-xl md:text-2xl uppercase tracking-wide text-black italic mt-0.5">
                {question.title}
              </h2>
            </div>
          </div>
        </div>

        {/* Question Container */}
        <div className="bg-white border-4 border-black p-4 rounded-xl mb-5 shadow-[4px_4px_0px_#000]">
          <h3 className="font-black text-base md:text-lg text-black leading-snug">
            {question.question}
          </h3>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {question.options.map((option, idx) => {
            const isSelected = selectedIndex === idx;
            const isCorrect = question.correctIndex === idx;

            let buttonStyle = 'bg-yellow-50 hover:bg-yellow-200 text-black';
            if (showResult) {
              if (isCorrect) buttonStyle = 'bg-emerald-300 border-emerald-950 text-emerald-950 font-black';
              else if (isSelected) buttonStyle = 'bg-red-300 border-red-950 text-red-950 font-black';
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={showResult}
                className={`w-full text-left p-3.5 border-3 border-black rounded-xl font-extrabold text-xs md:text-sm transition-all shadow-[3px_3px_0px_#000] ${buttonStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className="bg-black text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{option}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Feedback Section */}
        {showResult && (
          <div className="bg-white border-4 border-black p-4 rounded-xl shadow-[4px_4px_0px_#000] mb-5 animate-fadeIn">
            <div className="flex items-center gap-2 font-black text-base mb-1">
              {selectedIndex === question.correctIndex ? (
                <div className="flex items-center gap-2 text-emerald-800">
                  <CheckCircle2 className="w-6 h-6" />
                  <span>MASTERY VERIFIED! (+100 PTS BONUS)</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-red-800">
                  <XCircle className="w-6 h-6" />
                  <span>REVIEW NEEDED</span>
                </div>
              )}
            </div>
            <p className="text-xs md:text-sm font-semibold text-slate-900 leading-relaxed">
              {question.explanation}
            </p>
          </div>
        )}

        {/* Continue Button */}
        {showResult && (
          <button
            onClick={handleContinue}
            className="w-full bg-black hover:bg-slate-800 text-yellow-400 font-black text-sm py-3 rounded-xl border-3 border-black shadow-[4px_4px_0px_#fff] flex items-center justify-center gap-2 transition-all"
          >
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <span>CONTINUE SIMULATION ➔</span>
          </button>
        )}
      </div>
    </div>
  );
};
