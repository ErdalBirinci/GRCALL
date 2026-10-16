import React, { useState } from 'react';
import { soundFx } from '../utils/audioSynth';

interface PdfCheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PdfCheatSheetModal: React.FC<PdfCheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    soundFx.playFanfare();
    window.print();
  };

  const handleCopyMarkdown = () => {
    soundFx.playSuccess();
    const markdownText = `# ISO/IEC 27017 & 27018 Lead Auditor Cheat Sheet Reference

## 📌 ISO/IEC 27017: Cloud Security Controls Summary
- **CLD.6.3.1 - Shared Responsibility (RACI Matrix):** In IaaS, guest OS patching, local firewall rules, and app dependencies are 100% customer responsibility. CSP only manages physical hypervisor hardware.
- **CLD.8.1.5 - Media Sanitization & Destruction:** Multi-tenant drives rely on cryptographic erasure (destroying KMS Data Encryption Keys - DEKs). Physical destruction certificates required for decommissioned hardware.
- **CLD.9.5.1 - Hypervisor Segregation & Hardening:** CSPs must enforce hardware microcode patches against side-channel exploits (Spectre/Meltdown) and prove tenant memory isolation via SOC 2 / ISO 27017 third-party audits.
- **CLD.12.1.5 - Cloud Control Plane Security:** Phishing-resistant hardware MFA (FIDO2) and SSH bastion logging are mandatory for cloud root and admin console access.
- **CLD.13.1.4 - Subnet Micro-segmentation:** Database tiers must reside in isolated private VPC subnets with zero public IPv4 endpoints.

## 🛡️ ISO/IEC 27018: Public Cloud PII Protection Summary
- **Annex A.1.1 - Processing Instructions:** PII processors must act strictly according to customer written instructions documented in the Data Processing Agreement (DPA). Secondary use (AI model training) requires explicit consent.
- **Annex A.2.1 - Prohibition of Marketing Profiling:** Absolute ban on analyzing customer personal data for targeted advertising or commercial profiling.
- **Annex A.3.1 - Data Encryption Standard:** TLS 1.3 in transit and AES-256-GCM at rest across all APIs, microservices, and storage buckets.
- **Annex A.4.2 - Sub-processor Transparency:** Public disclosure of all third-party sub-processors with advance customer notification before onboarding.
- **Annex A.5.1 - Breach Notification SLA:** CSP must notify customer without undue delay (24-72h) upon confirming a PII security incident.
- **Annex A.11.1 - Geo-Sovereignty:** Full disclosure of geographic datacenter locations storing customer PII.

## 🎓 Lead Auditor Stage 2 Audit Checklist
1. Demand written RACI Matrix signed by CSP and Customer.
2. Verify KMS Key Rotation policies and DEK deletion procedures.
3. Review independent Third-Party SOC 2 Type II / ISO 27017 penetration test reports.
4. Scan VPC configurations for public database ports (0.0.0.0/0 on 5432/3306).
5. Audit DPA agreements to confirm no unauthorized PII marketing usage.
`;

    navigator.clipboard.writeText(markdownText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto pointer-events-auto">
      {/* Backdrop */}
      <div
        onClick={() => {
          soundFx.playPop();
          onClose();
        }}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity animate-fade-in no-print"
      />

      {/* Main Lead Modal */}
      <div className="relative bg-white border-4 border-black rounded-3xl p-5 sm:p-8 max-w-4xl w-full shadow-bold-xl z-10 overflow-hidden bg-halftone animate-scale-up max-h-[90vh] flex flex-col justify-between">
        
        {/* Top Control Bar (Hidden on Print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-yellow-300 border-3 border-black rounded-2xl p-3.5 mb-4 shadow-bold-sm shrink-0 no-print">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl">📄</span>
            <div>
              <span className="font-bebas text-xs font-bold text-slate-800 tracking-wider bg-white/90 border border-black px-2 py-0.5 rounded">
                ISO/IEC 27017 & 27018 POCKET REFERENCE
              </span>
              <h3 className="font-bangers text-xl sm:text-2xl text-black leading-tight uppercase">
                Printable ISO Security Cheat Sheet
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyMarkdown}
              className="font-bebas text-xs sm:text-sm bg-white hover:bg-slate-100 text-black border-2 border-black px-3 py-1.5 rounded-xl font-bold shadow-bold-sm transition-transform active:scale-95 cursor-pointer"
            >
              {copied ? '✅ Markdown Copied!' : '📋 Copy Markdown'}
            </button>

            <button
              onClick={handlePrint}
              className="font-bangers text-base sm:text-lg bg-rose-500 hover:bg-rose-600 text-white border-3 border-black px-4 py-1.5 rounded-xl shadow-bold transition-transform active:scale-95 flex items-center gap-1.5 cursor-pointer animate-pulse"
            >
              <span>𖤓 Print / Save PDF</span>
            </button>

            <button
              onClick={() => {
                soundFx.playPop();
                onClose();
              }}
              className="bg-white hover:bg-rose-100 text-black border-2 border-black h-9 w-9 rounded-xl font-bangers text-lg shadow-bold-sm flex items-center justify-center cursor-pointer ml-1"
            >
              ✕
            </button>
          </div>
        </div>

        {/* PRINTABLE CONTAINER CONTENT */}
        <div className="printable-cheat-sheet overflow-y-auto space-y-4 pr-1 flex-1">
          {/* Cheat Sheet Document Header */}
          <div className="bg-amber-100 border-3 border-black rounded-2xl p-4 text-center shadow-bold-sm">
            <div className="flex items-center justify-between border-b-2 border-black/20 pb-2 mb-2">
              <span className="font-bebas text-xs font-bold bg-black text-white px-2 py-0.5 rounded">
                OFFICIAL STUDY GUIDE REFERENCE
              </span>
              <span className="font-bebas text-xs font-bold text-slate-700">
                CLOUD SECURITY & PII PRIVACY STANDARDS
              </span>
            </div>
            <h1 className="font-bangers text-3xl text-black tracking-wide uppercase">
              ISO/IEC 27017 & ISO/IEC 27018 EXECUTIVE CHEAT SHEET
            </h1>
            <p className="font-body text-xs font-bold text-slate-800">
              Essential controls, shared responsibility RACI rules, encryption mandates, and Lead Auditor inspection targets.
            </p>
          </div>

          {/* 2-Column Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* COLUMN 1: ISO 27017 CLOUD SECURITY */}
            <div className="bg-white border-3 border-black rounded-2xl p-4 shadow-bold-sm space-y-3">
              <div className="flex items-center gap-2 border-b-2 border-black pb-1.5 bg-cyan-200 border border-black p-2 rounded-xl">
                <span className="text-xl">⚡</span>
                <h3 className="font-bangers text-xl text-black uppercase">
                  ISO/IEC 27017: Cloud Security Controls
                </h3>
              </div>

              <div className="space-y-2.5 text-xs font-body">
                <div className="bg-amber-50 border border-black p-2.5 rounded-xl">
                  <span className="font-bebas text-xs bg-cyan-400 text-black px-1.5 py-0.5 rounded border border-black font-bold mr-1.5">
                    CLD.6.3.1
                  </span>
                  <strong className="text-slate-900">Shared Responsibility (RACI):</strong>
                  <p className="text-slate-800 mt-1 font-bold">
                    IaaS customer manages guest OS patches, software firewalls, and app code. CSP manages physical servers & hypervisors.
                  </p>
                </div>

                <div className="bg-amber-50 border border-black p-2.5 rounded-xl">
                  <span className="font-bebas text-xs bg-cyan-400 text-black px-1.5 py-0.5 rounded border border-black font-bold mr-1.5">
                    CLD.8.1.5
                  </span>
                  <strong className="text-slate-900">Media Sanitization & DEK Destruction:</strong>
                  <p className="text-slate-800 mt-1 font-bold">
                    Multi-tenant storage sanitization requires destroying KMS Data Encryption Keys (Cryptographic Erasure). Physical shredding required for hardware retirement.
                  </p>
                </div>

                <div className="bg-amber-50 border border-black p-2.5 rounded-xl">
                  <span className="font-bebas text-xs bg-cyan-400 text-black px-1.5 py-0.5 rounded border border-black font-bold mr-1.5">
                    CLD.9.5.1
                  </span>
                  <strong className="text-slate-900">Hypervisor Segregation & Microcode:</strong>
                  <p className="text-slate-800 mt-1 font-bold">
                    Mandatory CPU hardware microcode patches against Spectre/Meltdown. CSPs must provide third-party penetration test attestations.
                  </p>
                </div>

                <div className="bg-amber-50 border border-black p-2.5 rounded-xl">
                  <span className="font-bebas text-xs bg-cyan-400 text-black px-1.5 py-0.5 rounded border border-black font-bold mr-1.5">
                    CLD.12.1.5
                  </span>
                  <strong className="text-slate-900">Control Plane Hardware MFA:</strong>
                  <p className="text-slate-800 mt-1 font-bold">
                    Root/Admin cloud management portals require FIDO2/hardware security keys and centralized SSH bastion audit logging.
                  </p>
                </div>

                <div className="bg-amber-50 border border-black p-2.5 rounded-xl">
                  <span className="font-bebas text-xs bg-cyan-400 text-black px-1.5 py-0.5 rounded border border-black font-bold mr-1.5">
                    CLD.13.1.4
                  </span>
                  <strong className="text-slate-900">Subnet Micro-segmentation:</strong>
                  <p className="text-slate-800 mt-1 font-bold">
                    Backend databases must sit in isolated private subnets without public IPv4 endpoints or 0.0.0.0/0 rules.
                  </p>
                </div>
              </div>
            </div>

            {/* COLUMN 2: ISO 27018 PUBLIC CLOUD PII PROTECTION */}
            <div className="bg-white border-3 border-black rounded-2xl p-4 shadow-bold-sm space-y-3">
              <div className="flex items-center gap-2 border-b-2 border-black pb-1.5 bg-yellow-200 border border-black p-2 rounded-xl">
                <span className="text-xl">🛡️</span>
                <h3 className="font-bangers text-xl text-black uppercase">
                  ISO/IEC 27018: Public Cloud PII Controls
                </h3>
              </div>

              <div className="space-y-2.5 text-xs font-body">
                <div className="bg-yellow-50 border border-black p-2.5 rounded-xl">
                  <span className="font-bebas text-xs bg-yellow-400 text-black px-1.5 py-0.5 rounded border border-black font-bold mr-1.5">
                    Annex A.1.1
                  </span>
                  <strong className="text-slate-900">Customer Processing Instructions:</strong>
                  <p className="text-slate-800 mt-1 font-bold">
                    PII Processors must process customer data strictly per written Data Processing Agreements (DPA). Secondary processing requires explicit opt-in.
                  </p>
                </div>

                <div className="bg-yellow-50 border border-black p-2.5 rounded-xl">
                  <span className="font-bebas text-xs bg-yellow-400 text-black px-1.5 py-0.5 rounded border border-black font-bold mr-1.5">
                    Annex A.2.1
                  </span>
                  <strong className="text-slate-900">Prohibition of Marketing Profiling:</strong>
                  <p className="text-slate-800 mt-1 font-bold">
                    Strict ban on using customer personal data for advertising target generation or commercial profiling.
                  </p>
                </div>

                <div className="bg-yellow-50 border border-black p-2.5 rounded-xl">
                  <span className="font-bebas text-xs bg-yellow-400 text-black px-1.5 py-0.5 rounded border border-black font-bold mr-1.5">
                    Annex A.3.1
                  </span>
                  <strong className="text-slate-900">Data Encryption Standard:</strong>
                  <p className="text-slate-800 mt-1 font-bold">
                    TLS 1.3 minimum for network transit and AES-256-GCM at rest across all storage volumes and API endpoints.
                  </p>
                </div>

                <div className="bg-yellow-50 border border-black p-2.5 rounded-xl">
                  <span className="font-bebas text-xs bg-yellow-400 text-black px-1.5 py-0.5 rounded border border-black font-bold mr-1.5">
                    Annex A.4.2
                  </span>
                  <strong className="text-slate-900">Sub-processor Disclosure:</strong>
                  <p className="text-slate-800 mt-1 font-bold">
                    Public disclosure of all third-party sub-processors with advance notification before onboarding new vendors.
                  </p>
                </div>

                <div className="bg-yellow-50 border border-black p-2.5 rounded-xl">
                  <span className="font-bebas text-xs bg-yellow-400 text-black px-1.5 py-0.5 rounded border border-black font-bold mr-1.5">
                    Annex A.5.1
                  </span>
                  <strong className="text-slate-900">Breach Notification SLA:</strong>
                  <p className="text-slate-800 mt-1 font-bold">
                    CSPs must notify affected cloud customers without undue delay (24-72 hours) following confirmed PII security incidents.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RACI Matrix & Lead Auditor Inspection Checklist */}
          <div className="bg-emerald-50 border-3 border-black rounded-2xl p-4 shadow-bold-sm space-y-2">
            <h4 className="font-bangers text-lg text-emerald-950 uppercase flex items-center gap-1.5">
              <span>📋</span> Lead Auditor Stage 2 Audit Inspection Checklist
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-body font-bold text-slate-900">
              <div className="flex items-start gap-1.5 bg-white p-2 rounded-lg border border-black">
                <span>☑️</span>
                <span>Demand formal RACI Matrix signed by CSP & Customer for each cloud service model.</span>
              </div>
              <div className="flex items-start gap-1.5 bg-white p-2 rounded-lg border border-black">
                <span>☑️</span>
                <span>Verify KMS key deletion procedures for cryptographic media sanitization.</span>
              </div>
              <div className="flex items-start gap-1.5 bg-white p-2 rounded-lg border border-black">
                <span>☑️</span>
                <span>Inspect independent Third-Party SOC 2 Type II and ISO 27017 penetration test reports.</span>
              </div>
              <div className="flex items-start gap-1.5 bg-white p-2 rounded-lg border border-black">
                <span>☑️</span>
                <span>Scan Security Groups for open database ports (0.0.0.0/0 on 5432/3306).</span>
              </div>
            </div>
          </div>

          {/* Quick Acronym Glossary Footer */}
          <div className="border-t-2 border-black/20 pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-body font-bold text-slate-700">
            <span>KEY ACRONYMS: PII = Personally Identifiable Information | DPA = Data Processing Agreement | KMS = Key Management Service | DEK = Data Encryption Key | RACI = Responsible, Accountable, Consulted, Informed</span>
            <span className="font-bebas text-xs bg-black text-white px-2 py-0.5 rounded">
              ISO 27017/27018 AUDITOR STUDY GUIDE
            </span>
          </div>
        </div>

        {/* Modal Bottom Footer (Hidden on Print) */}
        <div className="border-t-3 border-black pt-3 flex items-center justify-between shrink-0 no-print mt-3">
          <span className="font-body text-xs font-bold text-slate-700">
            💡 Press "Print / Save PDF" to save or print a clean physical cheat sheet!
          </span>
          <button
            onClick={handlePrint}
            className="font-bangers text-xl bg-yellow-300 hover:bg-yellow-400 text-black border-3 border-black px-6 py-2 rounded-xl shadow-bold transition-transform active:scale-95 cursor-pointer flex items-center gap-2"
          >
            <span>🖨️ Print Cheat Sheet</span>
          </button>
        </div>
      </div>
    </div>
  );
};
