import React, { useState, useEffect } from 'react';
import { soundFx } from '../utils/audioSynth';

export interface IsoFact {
  id: string;
  clauseRef: string;
  category: 'ISO 27017' | 'ISO 27018' | 'Audit Insight' | 'Privacy Shield';
  title: string;
  factText: string;
  impactTag: string;
  icon: string;
  badgeColor: string;
}

export const ISO_FACTS: IsoFact[] = [
  {
    id: 'fact-1',
    clauseRef: 'ISO/IEC 27017 CLD.6.3.1',
    category: 'ISO 27017',
    title: 'IaaS Guest OS Patching Responsibility',
    factText:
      'In Infrastructure as a Service (IaaS), guest OS patching, local firewall configuration, and application security patches remain 100% customer responsibility. The Cloud Service Provider (CSP) only manages physical hypervisors.',
    impactTag: '💥 High Impact Audit Pitfall',
    icon: '⚡',
    badgeColor: 'bg-yellow-300 text-black border-black',
  },
  {
    id: 'fact-2',
    clauseRef: 'ISO/IEC 27018 Annex A.1.1',
    category: 'ISO 27018',
    title: 'Customer Data Processing Boundaries',
    factText:
      'CSPs serving as PII Processors are legally and contractually forbidden from processing customer personal data for any purpose other than strict customer instructions defined in the Data Processing Agreement (DPA).',
    impactTag: '🛡️ Mandatory Privacy Shield',
    icon: '🔒',
    badgeColor: 'bg-cyan-300 text-black border-black',
  },
  {
    id: 'fact-3',
    clauseRef: 'ISO/IEC 27017 CLD.8.1.5',
    category: 'ISO 27017',
    title: 'Cryptographic Erasure of Decommissioned Media',
    factText:
      'Because physical hard drives in cloud datacenters host multiple tenant workloads, media sanitization under ISO 27017 relies on destroying KMS Data Encryption Keys (DEKs) to render multi-tenant blocks unrecoverable.',
    impactTag: '🔑 Instant Data Destruction',
    icon: '🔥',
    badgeColor: 'bg-rose-400 text-black border-black',
  },
  {
    id: 'fact-4',
    clauseRef: 'ISO/IEC 27018 Annex A.2.1',
    category: 'ISO 27018',
    title: 'Absolute Ban on PII Advertising Profiling',
    factText:
      'Public cloud service providers certified under ISO 27018 must NEVER use customer PII to create marketing profiles or target advertisements, regardless of terms of service disclaimers.',
    impactTag: '🚫 Zero Ad-Targeting Rule',
    icon: '🚫',
    badgeColor: 'bg-purple-300 text-black border-black',
  },
  {
    id: 'fact-5',
    clauseRef: 'ISO/IEC 27017 CLD.9.5.1',
    category: 'ISO 27017',
    title: 'Hypervisor Isolation & Microcode Hardening',
    factText:
      'ISO 27017 requires CSPs to maintain rigid hypervisor memory isolation and deploy hardware CPU microcode patches against side-channel vulnerabilities (e.g. Spectre, Meltdown, Foreshadow).',
    impactTag: '🧠 Hardware-Assisted Defense',
    icon: '🛡️',
    badgeColor: 'bg-emerald-300 text-black border-black',
  },
  {
    id: 'fact-6',
    clauseRef: 'ISO/IEC 27018 Annex A.4.2',
    category: 'ISO 27018',
    title: 'Sub-Processor Transparency & Disclosure',
    factText:
      'CSPs must publicly disclose all third-party sub-processors handling customer PII (such as third-party log analytical or billing services) prior to onboarding them.',
    impactTag: '📜 Vendor Transparency',
    icon: '🔍',
    badgeColor: 'bg-amber-300 text-black border-black',
  },
  {
    id: 'fact-7',
    clauseRef: 'ISO/IEC 27017 CLD.12.1.5',
    category: 'ISO 27017',
    title: 'Phishing-Resistant MFA for Control Plane',
    factText:
      'Administrative access to cloud management consoles (e.g. AWS Root, GCP Console, Azure Portal) requires phishing-resistant hardware security keys (FIDO2/WebAuthn) under modern ISO 27017 audits.',
    impactTag: '🔐 Control Plane Guard',
    icon: '🔑',
    badgeColor: 'bg-indigo-300 text-black border-black',
  },
  {
    id: 'fact-8',
    clauseRef: 'ISO/IEC 27018 Annex A.5.1',
    category: 'ISO 27018',
    title: 'PII Breach Notification SLA',
    factText:
      'In the event of a confirmed security breach involving customer personal data, ISO 27018 mandates that the cloud provider notify affected cloud customers without undue delay.',
    impactTag: '🚨 Instant Incident Alert',
    icon: '📢',
    badgeColor: 'bg-rose-300 text-black border-black',
  },
  {
    id: 'fact-9',
    clauseRef: 'ISO/IEC 27017 CLD.13.1.4',
    category: 'ISO 27017',
    title: 'Private Subnet Segregation for Databases',
    factText:
      'Virtual Private Clouds (VPCs) must route database tier traffic exclusively through private subnets without public IPv4 addresses, protected by security group network access control lists.',
    impactTag: '🌐 Network Micro-segmentation',
    icon: '🕸️',
    badgeColor: 'bg-teal-300 text-black border-black',
  },
  {
    id: 'fact-10',
    clauseRef: 'ISO/IEC 27018 Annex A.10.1',
    category: 'Privacy Shield',
    title: 'Customer Data Return and Purge Warranties',
    factText:
      'Upon contract termination, ISO 27018 requires cloud providers to allow customers to export their complete PII archives and safely purge remaining cloud backup copies within a specified SLA.',
    impactTag: '📦 Portability & Purge Guarantee',
    icon: '🚚',
    badgeColor: 'bg-orange-300 text-black border-black',
  },
  {
    id: 'fact-11',
    clauseRef: 'ISO/IEC 27017 CLD.9.2.1',
    category: 'Audit Insight',
    title: 'Multi-Tenant Lifecycle Privilege Reviews',
    factText:
      'Cloud Customer administrators must perform quarterly reviews of all IAM roles, revoking unused access tokens, expired API keys, and standing administrator privileges.',
    impactTag: '⚖️ Least Privilege Governance',
    icon: '📜',
    badgeColor: 'bg-yellow-200 text-black border-black',
  },
  {
    id: 'fact-12',
    clauseRef: 'ISO/IEC 27018 Annex A.11.1',
    category: 'ISO 27018',
    title: 'Data Portability & International Transfer Limits',
    factText:
      'ISO 27018 mandates full transparency regarding the geographic locations of datacenters storing customer PII, ensuring compliance with cross-border transfer laws like GDPR.',
    impactTag: '🌍 Geo-Sovereignty Safeguard',
    icon: '🗺️',
    badgeColor: 'bg-emerald-200 text-black border-black',
  },
];

export const IsoFactGenerator: React.FC = () => {
  const [currentFactIndex, setCurrentFactIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [isRotating, setIsRotating] = useState<boolean>(false);

  // Pick a random fact on mount
  useEffect(() => {
    const randomIdx = Math.floor(Math.random() * ISO_FACTS.length);
    setCurrentFactIndex(randomIdx);
  }, []);

  const handleNextFact = () => {
    soundFx.playPop();
    setIsRotating(true);
    setTimeout(() => {
      let nextIdx = Math.floor(Math.random() * ISO_FACTS.length);
      // Avoid immediate duplicate
      if (nextIdx === currentFactIndex) {
        nextIdx = (nextIdx + 1) % ISO_FACTS.length;
      }
      setCurrentFactIndex(nextIdx);
      setIsRotating(false);
    }, 180);
  };

  const fact = ISO_FACTS[currentFactIndex] || ISO_FACTS[0];

  const handleCopyFact = () => {
    soundFx.playSuccess();
    const textToCopy = `[${fact.clauseRef}] ${fact.title}: ${fact.factText}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gradient-to-r from-amber-100 via-yellow-200 to-amber-100 border-4 border-black rounded-3xl p-5 md:p-6 shadow-bold-xl relative overflow-hidden my-6 bg-halftone animate-fade-in">
      {/* Sound FX / Lead Burst Badge */}
      <div className="absolute top-2 right-4 z-10 font-bangers text-sm sm:text-base text-black bg-yellow-400 border-2 border-black px-3 py-1 rounded-lg transform rotate-3 shadow-bold-sm">
        💡 DAILY AUDIT KNOWLEDGE BURST
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4 border-b-3 border-black/20 pb-3">
        <div className="flex items-center gap-3">
          <span className="text-4xl sm:text-5xl animate-bounce">{fact.icon}</span>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-bebas text-xs font-bold text-slate-900 bg-white border border-black px-2 py-0.5 rounded shadow-bold-sm">
                📌 {fact.clauseRef}
              </span>
              <span className={`font-bebas text-xs px-2 py-0.5 rounded border ${fact.badgeColor} font-bold shadow-bold-sm`}>
                {fact.category}
              </span>
              <span className="font-body text-[11px] font-bold text-rose-800 bg-rose-100 border border-rose-400 px-2 py-0.5 rounded">
                {fact.impactTag}
              </span>
            </div>
            <h3 className="font-bangers text-2xl md:text-3xl text-black leading-tight uppercase">
              ISO Security Fact Generator: {fact.title}
            </h3>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
          <button
            onClick={handleCopyFact}
            className="font-bebas text-xs sm:text-sm bg-white hover:bg-slate-100 text-black border-2 border-black px-3 py-1.5 rounded-xl font-bold shadow-bold-sm transition-transform active:scale-95 flex items-center gap-1 cursor-pointer"
            title="Copy ISO Fact snippet to clipboard"
          >
            <span>{copied ? '✅ Copied!' : '📋 Copy Snippet'}</span>
          </button>

          <button
            onClick={handleNextFact}
            disabled={isRotating}
            className="font-bangers text-base sm:text-lg bg-cyan-400 hover:bg-cyan-300 text-black border-3 border-black px-4 py-1.5 rounded-xl shadow-bold transition-transform active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            <span>Generate Next Fact</span>
            <span className={`text-xl inline-block ${isRotating ? 'animate-spin' : ''}`}>🎲</span>
          </button>
        </div>
      </div>

      {/* Main Fact Speech Bubble */}
      <div className="bg-white border-3 border-black rounded-2xl p-4 md:p-5 shadow-bold-md relative">
        <div className="absolute -top-3 left-6 bg-yellow-300 border border-black px-2.5 py-0.5 rounded font-bebas text-xs font-bold uppercase text-black">
          📢 HIGH-IMPACT STANDARD CLAUSE INSIGHT
        </div>
        <p className="font-body font-bold text-sm sm:text-base text-slate-900 leading-relaxed pt-1">
          "{fact.factText}"
        </p>
      </div>

      {/* Footer hint */}
      <div className="flex items-center justify-between mt-3 text-[11px] font-body font-bold text-slate-700">
        <span>
          💡 ISO/IEC 27017 & 27018 facts refresh automatically each time you return to the main dashboard.
        </span>
        <span className="font-bebas text-xs text-purple-900 bg-purple-100 border border-purple-300 px-2 py-0.5 rounded font-bold hidden sm:inline">
          Fact #{currentFactIndex + 1} of {ISO_FACTS.length}
        </span>
      </div>
    </div>
  );
};
