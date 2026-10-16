import { ModuleId } from '../types';

export interface CisoDialogue {
  mood: 'snarky' | 'impressed' | 'alarmed' | 'tactical' | 'neutral';
  quote: string;
  subtext: string;
  tip: string;
}

export interface ModuleCisoBriefing {
  moduleId: ModuleId;
  moduleTitle: string;
  startBriefing: CisoDialogue;
  hintAdvice: CisoDialogue;
  debriefHighSecurity: CisoDialogue;
  debriefHighVelocity: CisoDialogue;
  debriefBalanced: CisoDialogue;
}

export const CISO_INFO = {
  name: "Evelyn 'The Shield' Sterling",
  title: "Chief Information Security Officer (CISO)",
  department: "Global Cyber Governance & Supply Chain Defense",
  motto: "Trust is a liability; continuous verification is survival.",
  avatarEmoji: "🕵️‍♀️",
};

export const CISO_DIALOGUES: Record<ModuleId, ModuleCisoBriefing> = {
  module1: {
    moduleId: 'module1',
    moduleTitle: 'SIG Questionnaire Inspector',
    startBriefing: {
      mood: 'tactical',
      quote: "Ah, Vance! Welcome to the front lines of vendor deception. AuraCloud submitted a 200-question SIG questionnaire. Guess how many answers are '100% compliant' without evidence? ALL OF THEM.",
      subtext: "Vendors write questionnaires like marketing brochures. Your job isn't to read answers—it's to spot missing SOC logs, unvetted 4th-parties, and C-suite MFA exemptions.",
      tip: "Look for vague claims like '24/7 SOC monitoring provided by partner'—if they can't name the partner or produce SLA logs, flag it as unverified!",
    },
    hintAdvice: {
      mood: 'snarky',
      quote: "Need a hint? If a vendor claims zero security incidents in 5 years, either they are NASA or they don't have an intrusion detection system running.",
      subtext: "Cross-reference the vendor's claims with mandatory security evidence.",
      tip: "Flag unverified claims to boost Security Defense without sacrificing too much Velocity.",
    },
    debriefHighSecurity: {
      mood: 'impressed',
      quote: "Outstanding audit work, Vance! You dissected AuraCloud's SIG questionnaire like a seasoned forensic investigator. Sales is crying, but our enterprise assets are safe.",
      subtext: "You caught the hidden 4th-party AI subprocessor and unvetted admin credentials before onboarding.",
      tip: "Keep this same level of scrutiny in the SOC 2 audit detective module next!",
    },
    debriefHighVelocity: {
      mood: 'snarky',
      quote: "Well, you certainly set a speed record! You rubber-stamped that questionnaire faster than a rubber duck in a waterfall. Let's hope those unvetted AI subprocessors don't leak our customer database.",
      subtext: "High velocity pleases the business leads, but compromised vendor controls will haunt us during audit season.",
      tip: "Balance speed with diligence in Module 2.",
    },
    debriefBalanced: {
      mood: 'neutral',
      quote: "Solid start. You flagged the most glaring discrepancies without causing a complete procurement gridlock. That's true TPRM diplomacy.",
      subtext: "Balanced security and onboarding speed kept both the C-suite and IT teams functional.",
      tip: "Proceed to Module 2: SOC 2 Forensic Detective.",
    },
  },

  module2: {
    moduleId: 'module2',
    moduleTitle: 'SOC 2 Type II Forensic Detective',
    startBriefing: {
      mood: 'alarmed',
      quote: "Don't let that shiny CPA gold seal fool you, Vance! I've seen clean SOC 2 reports that missed active ransomware sitting in server memory.",
      subtext: "AuraCloud handed us a 120-page SOC 2 Type II audit report. Inspect the auditor's name, gap coverage dates, and carve-out exceptions.",
      tip: "Cross-examine auditor Sarah Jenkins, CPA and check for carve-out exceptions regarding 4th-party subprocessor data pipelines!",
    },
    hintAdvice: {
      mood: 'tactical',
      quote: "Pro tip from 15 years in CISO chair: always check the audit period dates. A 3-month gap between audit end-date and today is where breach monsters hide.",
      subtext: "Require bridge letters and management responses for carve-out exceptions.",
      tip: "Interrogate the auditor on carve-out controls to reveal hidden operational risks.",
    },
    debriefHighSecurity: {
      mood: 'impressed',
      quote: "Magnificent forensics! You caught the audit gap period and uncovered the un-carved LLM subprocessor exception. You just saved us from a multi-million euro regulatory fine.",
      subtext: "Thorough SOC 2 inspection exposed critical 3rd-party vulnerabilities.",
      tip: "Now let's tackle Module 3: Cloud Key Management & Data Residency.",
    },
    debriefHighVelocity: {
      mood: 'snarky',
      quote: "You glanced at the SOC 2 cover page, saw 'Unqualified Opinion', and called it a day, didn't you? Classic mistake. The exceptions section was where the real story lived.",
      subtext: "Overlooking carve-out details introduces latent supply chain risk.",
      tip: "Tighten your forensic review in future audits.",
    },
    debriefBalanced: {
      mood: 'neutral',
      quote: "Good forensic balance. You caught the critical carve-outs while keeping the vendor onboarding moving forward.",
      subtext: "Effective risk discovery with pragmatic remediation planning.",
      tip: "Ready for Module 3: Cloud Architecture & Key Security.",
    },
  },

  module3: {
    moduleId: 'module3',
    moduleTitle: 'Cloud Cryptography & Data Residency',
    startBriefing: {
      mood: 'tactical',
      quote: "Data residency isn't just a technical checkbox, Vance—it's international law! AuraCloud wants to process EU customer records through US AWS East regions.",
      subtext: "If US authorities issue a FISA 702 order, cloud keys stored in US multi-tenant KMS will compromise our sovereign compliance.",
      tip: "Push for Customer Managed Keys (BYOK/HYOK) and Frankfurt (eu-central-1) region enforcement to maintain GDPR sovereignty!",
    },
    hintAdvice: {
      mood: 'snarky',
      quote: "Multi-tenant SSE-S3 default encryption is like putting a paper lock on a bank vault and giving the key to the cloud provider's summer intern.",
      subtext: "Demand dedicated HSM key vaults or BYOK key management.",
      tip: "BYOK increases Security Defense significantly but requires vendor API integration velocity trade-offs.",
    },
    debriefHighSecurity: {
      mood: 'impressed',
      quote: "BYOK with Dedicated EU Key Vaults! Beautiful! European regulators can inspect us all day long and they won't find a single compliance flaw.",
      subtext: "Cryptographic isolation guarantees GDPR data sovereignty.",
      tip: "Onward to Module 4: NIST SP 800-161 Risk Register Scoring!",
    },
    debriefHighVelocity: {
      mood: 'snarky',
      quote: "Shared multi-tenant AWS keys in US East? I hope you brought a legal team to answer GDPR enforcement queries next quarter!",
      subtext: "Standard cloud defaults save setup time but sacrifice sovereign legal protection.",
      tip: "Remember that sovereign key management is vital for enterprise accounts.",
    },
    debriefBalanced: {
      mood: 'neutral',
      quote: "Pragmatic cloud security choice. You secured customer data keys without stalling the cloud architecture deployment pipeline.",
      subtext: "Sufficient encryption standards with minimal deployment delay.",
      tip: "Proceed to Module 4: NIST SP 800-161 Risk Scoring Board.",
    },
  },

  module4: {
    moduleId: 'module4',
    moduleTitle: 'NIST SP 800-161 Risk Scoring Board',
    startBriefing: {
      mood: 'tactical',
      quote: "Now comes the hard part: assigning risk scores and choosing mitigations under the NIST SP 800-161 framework.",
      subtext: "Unmitigated supply chain risks like missing SBOMs, zero-day vulnerabilities, and unencrypted backup feeds are sitting on your desk.",
      tip: "Prioritize mandatory SBOM submission and automated vulnerability scanning to mitigate high-impact risks efficiently!",
    },
    hintAdvice: {
      mood: 'snarky',
      quote: "Ignoring a High-Severity NIST risk because 'the vendor promised to fix it next quarter' is how CISOs end up testifying before Congress.",
      subtext: "Match high-impact risks with appropriate technical controls or contractual SLAs.",
      tip: "Assign mitigations to reduce the risk score below tolerable limits.",
    },
    debriefHighSecurity: {
      mood: 'impressed',
      quote: "Flawless risk matrix execution! Every high-risk threat vector has a mandatory mitigation and SLA attached. This is enterprise GRC at its finest.",
      subtext: "NIST SP 800-161 alignment achieved across all vendor threat domains.",
      tip: "Final challenge ahead: Module 5 DPA Legal Contract Negotiation!",
    },
    debriefHighVelocity: {
      mood: 'snarky',
      quote: "You accepted quite a few unmitigated risks to keep velocity high! I'll be keeping a fire extinguisher near my desk when zero-day season hits.",
      subtext: "Unmitigated supply chain risks compound over time.",
      tip: "Ensure high-severity risks have strict contractual safeguards in Module 5.",
    },
    debriefBalanced: {
      mood: 'neutral',
      quote: "Disciplined risk scoring. You mitigated the critical threat vectors while granting reasonable SLAs for secondary risks.",
      subtext: "Well-proportioned risk governance aligned with business risk tolerance.",
      tip: "Head to Module 5: DPA Contract Negotiation.",
    },
  },

  module5: {
    moduleId: 'module5',
    moduleTitle: 'DPA & Legal Contract Negotiation',
    startBriefing: {
      mood: 'snarky',
      quote: "Ah, CEO Arthur Pendelton counter-offered our DPA! He wants 30-day breach notification, unlimited liability caps for himself, and zero subprocessor approval rights.",
      subtext: "Legal contracts are your last line of defense. If a breach happens, the DPA dictates who pays the bills and who takes the blame.",
      tip: "Hold firm on 24-hour breach notification deadlines and subprocessor veto rights to protect our organization!",
    },
    hintAdvice: {
      mood: 'tactical',
      quote: "When a vendor CEO asks for 'commercially reasonable efforts' instead of a 24-hour SLA, translate that to: 'We will notify you after we finish our PR spin.'",
      subtext: "Reject vague legal phrasing in breach notification clauses.",
      tip: "Hold firm on critical security clauses to preserve legal recourse.",
    },
    debriefHighSecurity: {
      mood: 'impressed',
      quote: "You stood toe-to-toe with Arthur Pendelton and won! Strict 24-hour breach notifications, full indemnity, and subprocessor veto rights executed!",
      subtext: "Legal posture sealed with maximum enterprise protection.",
      tip: "Congratulations! Let's view the Final Executive Performance Report Card!",
    },
    debriefHighVelocity: {
      mood: 'snarky',
      quote: "Arthur Pendelton walked out of that room smiling like a fox in a hen house. A 30-day breach notification window? We'll read about our own breach in the news first!",
      subtext: "Conceding core legal clauses leaves the enterprise legally exposed.",
      tip: "Review the final report card to evaluate the full simulation outcome.",
    },
    debriefBalanced: {
      mood: 'neutral',
      quote: "Masterful contract negotiation. You secured essential breach SLAs and indemnity while giving ground on reasonable operational flexibility.",
      subtext: "Solid commercial compromise that preserves core security guarantees.",
      tip: "Proceed to view your Final Executive Performance Report Card!",
    },
  },

  reportCard: {
    moduleId: 'reportCard',
    moduleTitle: 'Executive Performance Report Card',
    startBriefing: {
      mood: 'impressed',
      quote: "Simulation complete, Vance! Let's examine the final scorecard for the AuraCloud AI Platform onboarding.",
      subtext: "Your choices across all 5 modules generated an active branching narrative outcome and unlocked achievement badges.",
      tip: "Generate your Vendor Risk Resume Brief or export your Certificate of Completion!",
    },
    hintAdvice: {
      mood: 'neutral',
      quote: "Review your score trends and branching narrative consequences to see how your TPRM decisions shaped enterprise risk.",
      subtext: "You can also explore Sandbox Mode to test different decision pathways!",
      tip: "Check out the Sandbox mode to replay modules with custom variables.",
    },
    debriefHighSecurity: {
      mood: 'impressed',
      quote: "You have proven yourself as a top-tier Cyber Supply Chain Specialist. Our CISO office honors your dedication to continuous verification!",
      subtext: "Maximum Security Defense achieved across all 5 TPRM domains.",
      tip: "Export your certificate and share your achievements!",
    },
    debriefHighVelocity: {
      mood: 'snarky',
      quote: "Fastest vendor onboarding in corporate history! Now let's hope our incident response team is as fast as you are when the alarms ring.",
      subtext: "High velocity outcome with active residual supply chain risks.",
      tip: "Replay in Sandbox mode to test high-security choices!",
    },
    debriefBalanced: {
      mood: 'neutral',
      quote: "Balanced TPRM Excellence. You proved that security and procurement velocity can coexist without burning down the enterprise.",
      subtext: "Optimal harmony between GRC compliance and business momentum.",
      tip: "Explore Sandbox mode or download your Vendor Risk Resume Brief!",
    },
  },

  sandbox: {
    moduleId: 'sandbox',
    moduleTitle: 'Freeplay TPRM Sandbox Laboratory',
    startBriefing: {
      mood: 'tactical',
      quote: "Welcome to the CISO Sandbox Lab, Vance! Here you can experiment with extreme decision combinations without risking real enterprise assets.",
      subtext: "Toggle risk factors, override vendor responses, and observe immediate score trends in real time.",
      tip: "Test what happens when you push Security to 100% or Velocity to 100%!",
    },
    hintAdvice: {
      mood: 'snarky',
      quote: "Break things! In the sandbox, a catastrophic vendor breach won't get us called into the Boardroom.",
      subtext: "Experiment with custom scenarios freely.",
      tip: "Adjust sliders to observe instant metric recalculations.",
    },
    debriefHighSecurity: {
      mood: 'impressed',
      quote: "Great sandbox experimentation!",
      subtext: "Lab testing complete.",
      tip: "Return to the main simulation anytime.",
    },
    debriefHighVelocity: {
      mood: 'snarky',
      quote: "Sandbox testing complete at light speed!",
      subtext: "Lab testing complete.",
      tip: "Return to the main simulation anytime.",
    },
    debriefBalanced: {
      mood: 'neutral',
      quote: "Solid sandbox experimentation.",
      subtext: "Lab testing complete.",
      tip: "Return to the main simulation anytime.",
    },
  },
};
