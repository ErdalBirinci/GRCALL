import { ShieldCheck, AlertOctagon, CheckCircle2, XCircle } from 'lucide-react';

interface AuditReportProps {
  history: string[];
}

export function AuditReport({ history }: AuditReportProps) {
  const mitigations = [];
  const failures = [];

  // Evaluate Act 1
  if (history.includes('terminate_receptionist')) {
    mitigations.push('Terminated employee responsible for VIP breach and reported incident to OCR.');
  } else if (history.includes('end_act_1_failure')) {
    failures.push('Attempted to suppress the VIP breach, resulting in willful neglect.');
  }

  if (history.includes('implement_break_the_glass')) {
    mitigations.push('Implemented Break-the-Glass protocols for VIP patient access.');
  }

  if (history.includes('dr_smith_investigation')) {
    if (history.includes('sweeping_reforms')) {
      mitigations.push('Addressed internal snooping by physicians on VIP records through disciplinary action.');
    }
  }

  // Evaluate Act 2
  if (history.includes('biometric_locks')) {
    mitigations.push('Secured main server room with biometric physical safeguards.');
  } else if (history.includes('visitor_log')) {
    failures.push('Failed to implement adequate physical access controls for the server room.');
  }

  if (history.includes('mdm_strict') || history.includes('secure_messaging_app')) {
    mitigations.push('Implemented technical safeguards (MDM/Secure Messaging) for mobile clinical communication.');
  } else if (history.includes('ban_byod')) {
    failures.push('Banned BYOD entirely without alternatives, severely impacting clinical workflows.');
  }

  if (history.includes('ransomware_response')) {
    mitigations.push('Caught and isolated a ransomware threat before payload execution.');
  } else if (history.includes('ransomware_trigger')) {
    failures.push('Allowed an unpatched legacy radiology system to trigger a ransomware outbreak.');
  }

  if (history.includes('dr_continuous') || history.includes('dr_cloud')) {
    mitigations.push('Modernized Disaster Recovery and Backup RPO/RTO limits.');
  } else if (history.includes('dr_inadequate')) {
    failures.push('Maintained inadequate Disaster Recovery capabilities, risking data loss.');
  }

  if (history.includes('implement_dlp')) {
    mitigations.push('Deployed Data Loss Prevention (DLP) to block outbound PHI leaks.');
  } else if (history.includes('training_dlp')) {
    failures.push('Relied solely on training instead of technical controls for DLP.');
  }

  // Evaluate Act 3
  if (history.includes('no_baa_signed')) {
    failures.push('Authorized data transfer to a SaaS vendor without a Business Associate Agreement.');
  } else if (history.includes('cloudhealth_baa')) {
    mitigations.push('Enforced Business Associate Agreement (BAA) requirements on cloud vendors.');
  }

  if (history.includes('api_security')) {
    if (history.includes('data_ownership')) {
      mitigations.push('Addressed API security vulnerabilities and demanded destruction guarantees upon contract termination.');
    }
  }

  if (history.includes('subcontractor_review')) {
    mitigations.push('Conducted comprehensive Third-Party Risk Management (TPRM) on vendor subcontractors.');
  }

  return (
    <div className="mt-6 bg-white border-4 border-black rounded-2xl overflow-hidden comic-shadow flex-shrink-0 font-comic">
      <div className="bg-[#FFDE59] text-black p-4 border-b-4 border-black flex items-center justify-between">
        <h3 className="text-xl font-heading uppercase tracking-wide">POST-AUDIT EXECUTIVE SUMMARY</h3>
        <div className="text-xs font-marker bg-black text-white px-2 py-0.5 rounded uppercase">
          OFFICIAL DOSSIER
        </div>
      </div>
      
      <div className="p-5 flex flex-col gap-6 bg-[#FFF9E6]">
        <div className="bg-white rounded-xl p-4 border-3 border-black comic-shadow-sm">
          <div className="flex items-center gap-2 mb-3 text-black">
            <ShieldCheck className="w-6 h-6 text-[#00FF66] fill-[#00FF66]" />
            <h4 className="font-heading text-base uppercase text-black">SUCCESSFULLY MITIGATED</h4>
          </div>
          <ul className="space-y-2">
            {mitigations.length > 0 ? mitigations.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-black text-xs sm:text-sm font-bold items-start">
                <CheckCircle2 className="w-4 h-4 text-[#00FF66] shrink-0 mt-0.5" />
                <span className="leading-snug">{item}</span>
              </li>
            )) : (
              <li className="text-slate-500 text-xs italic pl-6 font-bold">No significant risks were mitigated.</li>
            )}
          </ul>
        </div>
        
        <div className="bg-white rounded-xl p-4 border-3 border-black comic-shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-2 mb-3 text-black">
            <AlertOctagon className="w-6 h-6 text-[#FF007A] fill-[#FF007A]" />
            <h4 className="font-heading text-base uppercase text-black">CRITICAL FAILURES & RISKS</h4>
          </div>
          <ul className="space-y-2">
            {failures.length > 0 ? failures.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-black text-xs sm:text-sm font-bold items-start">
                <XCircle className="w-4 h-4 text-[#FF007A] shrink-0 mt-0.5" />
                <span className="leading-snug">{item}</span>
              </li>
            )) : (
              <li className="text-slate-500 text-xs italic pl-6 font-bold">No critical failures recorded.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
