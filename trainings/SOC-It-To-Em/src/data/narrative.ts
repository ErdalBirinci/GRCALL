import { NarrativeNode } from '../types';

export const narrativeNodes: Record<string, NarrativeNode> = {
  start: {
    id: 'start',
    narrative_text: 'Welcome to CloudSync. You are the newly appointed GRC (Governance, Risk, and Compliance) Manager. CloudSync is a rapidly scaling B2B SaaS startup with an ambitious roadmap. Yesterday, the CEO dropped a bombshell: a massive Fortune 500 deal is stalled in procurement.\n\nThe enterprise prospect demands a SOC 2 Type II report to prove your security posture. You have zero formalized policies, developers deploying straight to production, and a sales team breathing down your neck. The CEO expects a clear roadmap by the end of the week.\n\nWho do you meet with first to establish your baseline?',
    evidence_content: {
      sender: 'CEO',
      subject: 'URGENT: Enterprise Deal / SOC 2',
      body: 'Great to have you on board. I need you to lead our SOC 2 initiative. GlobalTech won\'t sign our $2M ARR contract without it. Talk to Sales to understand their timeline, and Engineering to figure out what we actually do. Move fast.'
    },
    choices: [
      {
        text: 'Meet with the Sales Director to manage expectations.',
        modifiers: { salesPressure: -5 },
        next_node_id: 'sales_meeting'
      },
      {
        text: 'Meet with the CTO to assess the technical reality.',
        modifiers: { engineering: -5 },
        next_node_id: 'eng_meeting'
      }
    ]
  },
  sales_meeting: {
    id: 'sales_meeting',
    narrative_text: 'You sit down with the Sales Director, who is vibrating with nervous energy. "Look, GlobalTech wants a SOC 2. I told them we can have the certificate by next month. Just tell me what document I need to send them."\n\nYou take a deep breath. It\'s time for The Big Meeting: explaining the harsh reality of SOC 2 audits to a quota-carrying sales leader.',
    evidence_content: {
      sender: 'Sales Director',
      subject: 'FW: GlobalTech Procurement Requirements',
      body: 'See below. They are asking for our SOC 2. Can we just buy a template, sign it, and send it over? Let me know ASAP.'
    },
    choices: [
      {
        text: 'Explain Type I (point-in-time design) as a quick win.',
        modifiers: { compliance: 5, salesPressure: -15 },
        next_node_id: 'type_1_path'
      },
      {
        text: 'Explain Type II (6-month observation of operating effectiveness).',
        modifiers: { compliance: 10, salesPressure: 20 },
        next_node_id: 'type_2_path'
      }
    ]
  },
  eng_meeting: {
    id: 'eng_meeting',
    narrative_text: 'You grab a coffee with the CTO. They look exhausted. "Look, we ship fast. CI/CD pipeline, multiple deploys a day. I know compliance means slowing down, but if you put too much red tape on my team, they will revolt and we\'ll miss our product milestones."\n\nYou need to set the tone for the GRC-Engineering relationship.',
    evidence_content: {
      sender: 'CTO',
      subject: 'Re: Security Baseline',
      body: 'I looked at some SOC 2 control lists. We definitely don\'t do half of this stuff. Let\'s try to keep the impact minimal, okay? My engineers are already stretched thin.'
    },
    choices: [
      {
        text: 'Promise a frictionless approach, shielding them from audit busywork.',
        modifiers: { engineering: 10, compliance: -5 },
        next_node_id: 'tsc_selection'
      },
      {
        text: 'Set firm expectations: process changes and friction are inevitable.',
        modifiers: { engineering: -15, compliance: 15 },
        next_node_id: 'tsc_selection'
      }
    ]
  },
  type_1_path: {
    id: 'type_1_path',
    narrative_text: 'The Sales Director is thrilled. "A Type I report in two months? We can sell that!" \n\nHowever, the CEO quickly steps in. "GlobalTech\'s procurement team specifically requested a Type II report demonstrating operating effectiveness over time. A Type I might get us through vendor onboarding, but it won\'t close the deal. We have to aim for Type II immediately."\n\nYou managed Sales\' expectations poorly, and now the pressure is on.',
    evidence_content: null,
    choices: [
      {
        text: 'Pivot to Type II preparation.',
        modifiers: { salesPressure: 15 },
        next_node_id: 'tsc_selection'
      }
    ]
  },
  type_2_path: {
    id: 'type_2_path',
    narrative_text: 'You draw a timeline on the whiteboard. "A Type II requires a 3 to 6-month observation period where the auditor proves we actually followed our policies. We are looking at 8 months minimum before we have a report in hand."\n\nThe Sales Director turns pale. "We can\'t stall GlobalTech for 8 months!" \n\n"We can offer them a readiness letter," you suggest. "It proves we are engaged with an auditor and in the observation period." It\'s a tough pill to swallow, but you established realistic expectations.',
    evidence_content: {
      sender: 'Sales Director',
      subject: 'Re: Timeline',
      body: 'Okay, I\'ll try to sell them on the Readiness Letter. But you better make sure we hit every single milestone. My job is on the line here.'
    },
    choices: [
      {
        text: 'Draft the Readiness Letter and define the audit scope.',
        modifiers: { compliance: 5 },
        next_node_id: 'tsc_selection'
      }
    ]
  },
  tsc_selection: {
    id: 'tsc_selection',
    narrative_text: 'The next step is defining the scope of your audit. SOC 2 is based on the Trust Services Criteria (TSC).\n\nSecurity (Common Criteria) is mandatory. However, CloudSync is a SaaS platform hosting sensitive customer data with an SLA guaranteeing 99.9% uptime. Including Availability and Confidentiality will make the report much stronger for Enterprise clients, but it will significantly expand the scope of the Gap Assessment.',
    evidence_content: {
      sender: 'CEO',
      subject: 'Scope Decision',
      body: 'I leave the TSC scoping to you. Just remember, GlobalTech is a financial services firm. They care deeply about data privacy and platform stability. But we also have a strict budget.'
    },
    choices: [
      {
        text: 'Scope: Security only (Keep it lean and fast).',
        modifiers: { compliance: 10, budget: 0, salesPressure: 5 },
        next_node_id: 'tsc_security_only'
      },
      {
        text: 'Scope: Security, Availability, and Confidentiality (Comprehensive).',
        modifiers: { compliance: 25, engineering: -15, budget: -10000, salesPressure: -10 },
        next_node_id: 'tsc_comprehensive'
      }
    ]
  },
  tsc_security_only: {
    id: 'tsc_security_only',
    narrative_text: 'You decide to stick to the mandatory Security criteria (CC). It\'s a pragmatic choice for a first-time audit. \n\nWhen you inform Sales, they are slightly disappointed they can\'t brag about Confidentiality, but the reduced timeline keeps them appeased.',
    evidence_content: null,
    choices: [
      {
        text: 'Proceed to selecting an auditor for the Gap Assessment.',
        modifiers: {},
        next_node_id: 'auditor_selection'
      }
    ]
  },
  tsc_comprehensive: {
    id: 'tsc_comprehensive',
    narrative_text: 'You expand the scope to include Availability and Confidentiality. The engineering team groans as you explain they will need to formalize disaster recovery tests and data classification matrices. \n\nHowever, Sales is ecstatic. They immediately update their pitch decks to highlight your commitment to comprehensive data protection.',
    evidence_content: null,
    choices: [
      {
        text: 'Proceed to selecting an auditor for the Gap Assessment.',
        modifiers: {},
        next_node_id: 'auditor_selection'
      }
    ]
  },
  auditor_selection: {
    id: 'auditor_selection',
    narrative_text: 'Before the observation period can begin, you need a Gap Assessment to figure out how far CloudSync is from the baseline requirements. You need to select a CPA firm to partner with.',
    evidence_content: {
      sender: 'CFO',
      subject: 'Auditor Budgets',
      body: 'I\'ve approved up to $50k for the entire SOC 2 initiative this year. Try not to blow it all on the gap assessment. We still need to pay for the actual audit and any tooling we need.'
    },
    choices: [
      {
        text: 'Hire a Big 4 Firm (High prestige, rigorous, expensive).',
        modifiers: { compliance: 20, budget: -25000, engineering: -10 },
        next_node_id: 'big_4_auditor'
      },
      {
        text: 'Hire a specialized Boutique Tech Firm (Pragmatic, modern, reasonable).',
        modifiers: { compliance: 15, budget: -12000, engineering: 0 },
        next_node_id: 'boutique_auditor'
      }
    ]
  },
  big_4_auditor: {
    id: 'big_4_auditor',
    narrative_text: 'You sign an SOW with a top-tier global accounting firm. Their kickoff meeting is intimidating, featuring six suited partners asking deep architectural questions. \n\nThe prestige will look amazing to GlobalTech, but the document requests are overwhelming your lean startup teams.',
    evidence_content: {
      sender: 'Big 4 Partner',
      subject: 'Document Request List (Initial)',
      body: 'Please upload the attached spreadsheet with your responses. There are 250 initial artifacts required before we begin our onsite interviews next week.'
    },
    choices: [
      {
        text: 'Begin drafting the required internal policies.',
        modifiers: { compliance: 5, engineering: -5 },
        next_node_id: 'policy_drafting'
      }
    ]
  },
  boutique_auditor: {
    id: 'boutique_auditor',
    narrative_text: 'You partner with a boutique CPA firm that specializes in SaaS startups. Their kickoff is via Zoom, and they immediately understand your tech stack (AWS, GitHub and a serverless host).\n\nThey provide a streamlined, practical framework for the gap assessment.',
    evidence_content: {
      sender: 'Boutique Auditor',
      subject: 'Kickoff Next Steps',
      body: 'Great meeting today. We\'ll start by reviewing your logical access controls and HR onboarding processes. Let\'s get your foundational policies drafted first.'
    },
    choices: [
      {
        text: 'Begin drafting the required internal policies.',
        modifiers: { compliance: 5 },
        next_node_id: 'policy_drafting'
      }
    ]
  },
  policy_drafting: {
    id: 'policy_drafting',
    narrative_text: 'You begin drafting the foundational Information Security Policy and Logical Access Control Policy. You quickly hit a major roadblock when mapping out the production environment.\n\n"We don\'t use Multi-Factor Authentication (MFA) for the AWS production databases or our CI/CD deployment pipelines," the Lead Developer tells you. "It slows down emergency hotfixes. We just use shared SSH keys."',
    evidence_content: {
      sender: 'Auditor',
      subject: 'Observation: Logical Access',
      body: 'During our walkthrough, we noted that MFA is not enforced for infrastructure access. Under CC6.3, strong authentication is required for critical systems. This is a material gap.'
    },
    choices: [
      {
        text: 'Confront the Lead Dev and mandate MFA everywhere.',
        modifiers: { salesPressure: 5 },
        next_node_id: 'mfa_confrontation'
      },
      {
        text: 'Suggest IP whitelisting and a bastion host as an alternative.',
        modifiers: { budget: -2000, compliance: 10 },
        next_node_id: 'mfa_ip_whitelist'
      }
    ]
  },
  mfa_confrontation: {
    id: 'mfa_confrontation',
    narrative_text: 'You pull the Lead Developer into a meeting room. "MFA on production access isn\'t optional," you explain. "If an SSH key leaks, we are entirely compromised. The auditor flagged it."\n\nThe Lead Developer crosses their arms. "Every time I need to restart a service or debug a live issue, I have to find my phone, open an authenticator app, and type a code? You\'re going to tank our incident response times. We\'re a startup, not a bank."',
    evidence_content: null,
    choices: [
      {
        text: 'Hold the line: "Security trumps convenience. Enable it by Friday."',
        modifiers: { compliance: 15, engineering: -25 },
        next_node_id: 'mfa_mandate'
      },
      {
        text: 'Compromise: "MFA for AWS console, but keep SSH keys for CLI if we rotate them monthly."',
        modifiers: { compliance: 5, engineering: -5 },
        next_node_id: 'mfa_compromise'
      }
    ]
  },
  mfa_mandate: {
    id: 'mfa_mandate',
    narrative_text: 'You enforce strict MFA via an Okta integration across all production infrastructure. The engineering team is furious. Deployment times increase slightly, and the #venting Slack channel is very active.\n\nHowever, the auditor clears the finding, noting a strong adherence to logical access controls.',
    evidence_content: {
      sender: 'Lead Developer',
      subject: 'MFA is broken again',
      body: 'I got locked out of AWS during a Sev-1 incident because my token desynced. We lost 15 minutes of uptime. I hope the SOC 2 is worth it.'
    },
    choices: [
      {
        text: 'Wait for the final Gap Assessment report.',
        modifiers: { salesPressure: 10 },
        next_node_id: 'gap_results'
      }
    ]
  },
  mfa_compromise: {
    id: 'mfa_compromise',
    narrative_text: 'You strike a compromise. Web console access gets MFA, but CLI access uses rotated SSH keys. The engineers are placated, but the auditor marks it as an "Observation" rather than a clean pass.\n\nYou\'ll need to write a strong compensating control narrative to justify this during the actual audit.',
    evidence_content: {
      sender: 'Auditor',
      subject: 'Compensating Controls needed',
      body: 'We can accept the SSH key rotation, but you must prove via logs that rotation occurs every 30 days without fail. If you miss one rotation during the observation period, it\'s an exception.'
    },
    choices: [
      {
        text: 'Wait for the final Gap Assessment report.',
        modifiers: { compliance: -5, salesPressure: 5 },
        next_node_id: 'gap_results'
      }
    ]
  },
  mfa_ip_whitelist: {
    id: 'mfa_ip_whitelist',
    narrative_text: 'Instead of forcing MFA on the developers, you spend some budget to deploy a secure VPN and a Bastion Host with strict IP whitelisting. \n\nEngineers authenticate once to the VPN (with MFA), and from there, their workflow remains largely unchanged. It costs time and money to set up, but saves political capital.',
    evidence_content: {
      sender: 'CTO',
      subject: 'Bastion Host',
      body: 'Good call on the VPN setup. It was a pain to configure, but the devs are happy they don\'t have to use tokens for every CLI command. Thanks for finding a middle ground.'
    },
    choices: [
      {
        text: 'Wait for the final Gap Assessment report.',
        modifiers: { compliance: 15, engineering: -5 },
        next_node_id: 'gap_results'
      }
    ]
  },
  gap_results: {
    id: 'gap_results',
    narrative_text: 'The auditor presents the final Gap Assessment Report. They identified 32 control gaps across Change Management, Risk Assessment, and Vendor Management. \n\n"You have a solid foundation," the auditor says, "but you cannot enter your observation period until these gaps are remediated."\n\nYou must decide how to tackle the remediation phase.',
    evidence_content: {
      sender: 'Auditor',
      subject: 'FINAL Gap Assessment Matrix',
      body: 'Please see the attached matrix. The most critical gaps are: 1. No formal peer review process documented. 2. No automated vulnerability scanning. 3. Missing vendor risk assessments.'
    },
    choices: [
      {
        text: 'Call a "Code Yellow" and halt feature work for a Remediation Sprint.',
        modifiers: { compliance: 20, engineering: -30, salesPressure: -10 },
        next_node_id: 'remediation_sprint'
      },
      {
        text: 'Trickle the remediation tasks into regular sprints over the next two months.',
        modifiers: { compliance: 5, engineering: -5, salesPressure: 20 },
        next_node_id: 'trickle_remediation'
      }
    ]
  },
  remediation_sprint: {
    id: 'remediation_sprint',
    narrative_text: 'You convince the executive team to halt all non-critical feature development for two weeks. Engineers are tasked with writing terraform scripts for security, setting up Dependabot, and documenting their PR approval processes.\n\nVelocity plummets to zero, but the compliance posture hardens rapidly. The auditor is impressed with the speed of implementation.',
    evidence_content: {
      sender: 'Sales Director',
      subject: 'Feature delay??',
      body: 'The prospect was waiting on the new SSO feature, but the product team says it\'s delayed because of a "Security Sprint". Please tell me this gets us closer to the SOC 2.'
    },
    choices: [
      {
        text: 'Conclude Act 1: Ready for the Observation Period.',
        modifiers: {},
        next_node_id: 'act_1_conclusion'
      }
    ]
  },
  trickle_remediation: {
    id: 'trickle_remediation',
    narrative_text: 'You opt for a less disruptive approach, assigning a few security tickets per sprint. Engineering velocity remains stable, but progress on the gap remediation is agonizingly slow.\n\nTwo months pass, and Sales is becoming increasingly frantic as the GlobalTech deal hangs in the balance.',
    evidence_content: {
      sender: 'CEO',
      subject: 'Pacing',
      body: 'I know we didn\'t want to disrupt engineering, but we are moving too slowly on these audit findings. GlobalTech is asking for an update. We need to enter the observation period next week, ready or not.'
    },
    choices: [
      {
        text: 'Conclude Act 1: Ready for the Observation Period.',
        modifiers: {},
        next_node_id: 'act_1_conclusion'
      }
    ]
  },
  act_1_conclusion: {
    id: 'act_1_conclusion',
    narrative_text: 'Act 1 Complete: The Gap Assessment Phase.\n\nYou have successfully navigated the initial planning, scoping, and gap remediation phases. You\'ve set policies, implemented technical controls, and managed the delicate balance between security, engineering velocity, and sales pressure.\n\nNext begins the grueling Observation Period, where every action must match your written policies.',
    evidence_content: {
      sender: 'System',
      subject: 'Milestone Reached',
      body: 'You are now entering the Observation Period. For the next 6 months, every control must operate exactly as designed. Exceptions will be heavily scrutinized.'
    },
    choices: [
      {
        text: 'Enter the Observation Period (Begin Act 2)',
        modifiers: {},
        next_node_id: 'act_2_start'
      }
    ]
  },
  act_2_start: {
    id: 'act_2_start',
    narrative_text: 'Month 1 of the Observation Period. The auditor is silently collecting evidence via API integrations and periodic sample requests. \n\nYour first major fire drill arrives: The HR Director pulls you aside. "I messed up," she says. "We hired three new developers last month, and I completely forgot to run their background checks before granting them access to production."',
    evidence_content: {
      sender: 'HR Director',
      subject: 'URGENT: Onboarding Miss',
      body: 'I am so sorry. The fast-track hiring process bypassed my usual checklist. The three devs have had production access for 3 weeks without a background check. The SOC 2 policy says 5 days prior to access. What do we do?'
    },
    choices: [
      {
        text: 'Backdate the background check request forms.',
        modifiers: { compliance: -10, engineering: 5, salesPressure: -5 },
        next_node_id: 'backdate_forms'
      },
      {
        text: 'Log an exception and create a formal Remediation Plan (CAPA).',
        modifiers: { compliance: 15, engineering: -10, salesPressure: 5 },
        next_node_id: 'report_hr_exception'
      }
    ]
  },
  backdate_forms: {
    id: 'backdate_forms',
    narrative_text: 'You instruct HR to quietly run the checks now and fudge the date on the internal approval tickets. It is highly unethical and violates the core integrity of the audit.\n\nFor a few weeks, it seems you got away with it. But during a random sample pull, the auditor notices a discrepancy between the ticket creation date in Jira and the vendor completion date on the background check PDF.',
    evidence_content: {
      sender: 'Auditor',
      subject: 'Clarification Needed: Sample #44',
      body: 'We are reviewing the onboarding sample for Employee ID 1042. The background check vendor report is dated three weeks AFTER the Jira ticket indicates the check was completed and access was granted. Can you explain this discrepancy?'
    },
    choices: [
      {
        text: 'Confess to the error and accept a severe audit finding.',
        modifiers: { compliance: -30, salesPressure: 15 },
        next_node_id: 'auditor_suspicion'
      },
      {
        text: 'Blame a "system sync error" between Jira and the vendor.',
        modifiers: { compliance: -20, budget: -5000 },
        next_node_id: 'auditor_suspicion'
      }
    ]
  },
  report_hr_exception: {
    id: 'report_hr_exception',
    narrative_text: 'You choose integrity. You immediately revoke the developers\' access, run the checks, and formally log the exception in your GRC tracker. You draft a Corrective and Preventive Action (CAPA) plan to ensure HR cannot bypass the checklist again.\n\nThe developers complain about being locked out, but the auditor commends your transparency.',
    evidence_content: {
      sender: 'Auditor',
      subject: 'Re: Self-Reported Exception',
      body: 'Thank you for self-reporting the onboarding control failure. Since you identified the issue, revoked access immediately, and instituted a CAPA, we will note this as a minor deviation rather than a systemic failure.'
    },
    choices: [
      {
        text: 'Implement the CAPA (Requires engineering time to build automation).',
        modifiers: { compliance: 10, engineering: -15 },
        next_node_id: 'capa_hr'
      },
      {
        text: 'Implement a manual checklist for HR going forward.',
        modifiers: { compliance: 5, budget: 0 },
        next_node_id: 'capa_hr'
      }
    ]
  },
  capa_hr: {
    id: 'capa_hr',
    narrative_text: 'With the HR crisis averted, you move into Month 3. Suddenly, your primary cloud provider experiences a massive multi-region outage. CloudSync goes down for 4 hours.\n\nYour SOC 2 Availability criteria mandates that you track sub-processor SLA failures and perform post-incident reviews.',
    evidence_content: null,
    choices: [
      {
        text: 'Proceed to Incident Response.',
        modifiers: {},
        next_node_id: 'vendor_downtime'
      }
    ]
  },
  auditor_suspicion: {
    id: 'auditor_suspicion',
    narrative_text: 'The auditor doesn\'t buy your excuse. They expand their sample size for onboarding from 10% to 100%. They uncover two more backdated forms. \n\n"Management integrity is a foundational principle of SOC 2," the lead partner warns you. "If we find one more falsified document, we will terminate the engagement immediately." You are on thin ice.',
    evidence_content: {
      sender: 'CEO',
      subject: 'WHAT IS GOING ON?',
      body: 'The audit partner just called me. They are threatening to walk away because of falsified documents. You need to fix this right now. GlobalTech is asking for the report next month.'
    },
    choices: [
      {
        text: 'Apologize profusely and double down on strict compliance.',
        modifiers: { compliance: 20, salesPressure: 15 },
        next_node_id: 'vendor_downtime'
      }
    ]
  },
  vendor_downtime: {
    id: 'vendor_downtime',
    narrative_text: 'The cloud provider is back online, but the damage is done. Customers are furious. The SOC 2 auditor requests your formal Incident Response (IR) documentation, including RCA (Root Cause Analysis) and vendor SLA penalty tracking.',
    evidence_content: {
      sender: 'CTO',
      subject: 'Outage RCA',
      body: 'AWS us-east-1 went down. Nothing we could do. Do we really need to write a 10-page RCA document for an AWS failure? I need my team focusing on recovery, not paperwork.'
    },
    choices: [
      {
        text: 'Force the CTO to manually write the exhaustive RCA.',
        modifiers: { compliance: 10, engineering: -20 },
        next_node_id: 'manual_ir_report'
      },
      {
        text: 'Purchase an automated Trust Center tool to generate the SLA reports.',
        modifiers: { compliance: 15, budget: -15000, engineering: 5 },
        next_node_id: 'buy_trust_center'
      }
    ]
  },
  manual_ir_report: {
    id: 'manual_ir_report',
    narrative_text: 'The CTO begrudgingly spends two days writing the RCA. Engineering velocity takes another hit, but the auditor is satisfied with the depth of the analysis. \n\nYou survive the incident, but the team is burning out.',
    evidence_content: null,
    choices: [
      {
        text: 'Enter Month 5: The Annual Penetration Test.',
        modifiers: {},
        next_node_id: 'vuln_management'
      }
    ]
  },
  buy_trust_center: {
    id: 'buy_trust_center',
    narrative_text: 'You dip into your remaining budget to buy a Trust Center platform. It automatically ingests the AWS status page data, calculates the SLA breach, and generates a compliant RCA template.\n\nThe CTO is relieved, but the CFO warns you that you are running out of funds.',
    evidence_content: {
      sender: 'CFO',
      subject: 'Budget Warning',
      body: 'That Trust Center tool was expensive. We are nearing the end of our compliance budget. No more surprise software purchases.'
    },
    choices: [
      {
        text: 'Enter Month 5: The Annual Penetration Test.',
        modifiers: {},
        next_node_id: 'vuln_management'
      }
    ]
  },
  vuln_management: {
    id: 'vuln_management',
    narrative_text: 'Month 5. You commission a mandatory third-party Penetration Test. The results are terrifying. \n\nThe pentesters found a critical SQL injection vulnerability in a legacy microservice. Under your own Vulnerability Management Policy, critical flaws must be patched within 48 hours.',
    evidence_content: {
      sender: 'Pentest Firm',
      subject: 'CRITICAL Finding: SQLi',
      body: 'We successfully exfiltrated a mock customer database via SQL injection on the legacy reporting API. This is a severity 10/10 finding. Immediate remediation required.'
    },
    choices: [
      {
        text: 'Code Red: Halt all feature development to patch the flaw immediately.',
        modifiers: { compliance: 25, engineering: -30, salesPressure: 25 },
        next_node_id: 'patch_immediately'
      },
      {
        text: 'Accept the risk temporarily and schedule the patch for next month.',
        modifiers: { compliance: -25, engineering: 10, salesPressure: -10 },
        next_node_id: 'accept_risk_vuln'
      }
    ]
  },
  patch_immediately: {
    id: 'patch_immediately',
    narrative_text: 'You declare a Code Red. The entire engineering team drops the new GlobalTech requested features to rewrite the legacy API. \n\nThe Sales Director is apoplectic because the feature delay pushes the enterprise deal closing date back another week. However, the critical vulnerability is eliminated within 48 hours.',
    evidence_content: {
      sender: 'Sales Director',
      subject: 'YOU ARE KILLING MY DEAL',
      body: 'GlobalTech wanted the new reporting dashboard by Friday. You just pulled all the engineers off it to fix some old code? If we lose this deal, it is 100% on you.'
    },
    choices: [
      {
        text: 'Stand your ground. Proceed to the final month.',
        modifiers: { compliance: 5 },
        next_node_id: 'access_review'
      }
    ]
  },
  accept_risk_vuln: {
    id: 'accept_risk_vuln',
    narrative_text: 'You decide not to disrupt the GlobalTech feature release. You log a "Risk Acceptance" form, arguing that the legacy API is rarely used and obscured behind a WAF. \n\nEngineering hits their deadlines and Sales is happy. But the clock is ticking on that critical vulnerability.',
    evidence_content: null,
    choices: [
      {
        text: 'Proceed to the final month.',
        modifiers: {},
        next_node_id: 'auditor_catch_vuln'
      }
    ]
  },
  auditor_catch_vuln: {
    id: 'auditor_catch_vuln',
    narrative_text: 'During the final evidence collection in Month 6, the auditor reviews the Pentest report and your Jira board. \n\n"You have a Critical SQL injection finding that has been open for 35 days," the auditor states coldly. "Your policy mandates a 48-hour SLA. A Risk Acceptance form is invalid for Critical, exploitable flaws. This is a material exception that will go on the final report."',
    evidence_content: {
      sender: 'CEO',
      subject: 'Qualified Opinion?!',
      body: 'The auditor is telling me we might get a Qualified Opinion because you didn\'t patch a critical flaw? A Qualified report is useless to GlobalTech! Fix this immediately!'
    },
    choices: [
      {
        text: 'Beg for an extension and force an emergency overnight patch.',
        modifiers: { compliance: -10, engineering: -25, salesPressure: 15 },
        next_node_id: 'access_review'
      }
    ]
  },
  access_review: {
    id: 'access_review',
    narrative_text: 'Month 6: The final hurdle. It is time for the Quarterly User Access Review (UAR). You must prove that every single employee\'s access to AWS, GitHub, and production databases is appropriate and approved by their manager.\n\nYou have 150 employees and 15 different systems. It is a massive spreadsheet nightmare.',
    evidence_content: {
      sender: 'Auditor',
      subject: 'UAR Evidence Request',
      body: 'Please provide the completed UAR spreadsheets for Q2, complete with manager sign-offs for all 150 employees across all in-scope systems. Any unauthorized active accounts will be flagged.'
    },
    choices: [
      {
        text: 'Hound managers manually on Slack to sign off on spreadsheets.',
        modifiers: { compliance: 15, engineering: -15, budget: 0 },
        next_node_id: 'uar_hound_managers'
      },
      {
        text: 'Run an auto-revoke script for anyone who hasn\'t logged in for 30 days.',
        modifiers: { compliance: 10, engineering: -20, salesPressure: 10 },
        next_node_id: 'uar_auto_revoke'
      }
    ]
  },
  uar_hound_managers: {
    id: 'uar_hound_managers',
    narrative_text: 'You spend an agonizing week acting as a human ping-pong ball, begging engineering managers to look at Excel files. \n\n"Yes, Bob still needs GitHub access. Why are you asking me this again?" is the most common response. It drains everyone\'s time, but you secure 100% sign-off just before the deadline.',
    evidence_content: null,
    choices: [
      {
        text: 'Prepare for the Board Meeting.',
        modifiers: {},
        next_node_id: 'board_meeting'
      }
    ]
  },
  uar_auto_revoke: {
    id: 'uar_auto_revoke',
    narrative_text: 'To save time, you run a script to automatically revoke access for any account inactive for 30 days. \n\nChaos ensues. It turns out the CFO\'s financial forecasting tool and a critical external marketing contractor were caught in the purge. They are locked out, and escalation emails are flying. However, the auditor is pleased with your automated lifecycle management.',
    evidence_content: {
      sender: 'CFO',
      subject: 'ACCESS DENIED?!',
      body: 'I am trying to run the end-of-month payroll numbers and I am locked out of the system. I don\'t care about your audit, turn my access back on RIGHT NOW.'
    },
    choices: [
      {
        text: 'Prepare for the Board Meeting.',
        modifiers: {},
        next_node_id: 'board_meeting'
      }
    ]
  },
  board_meeting: {
    id: 'board_meeting',
    narrative_text: 'The Observation Period is officially over. Before the auditors issue the final report, the CEO asks you to present the overall security posture to the Board of Directors.\n\nThe board wants to know if the millions of dollars and thousands of engineering hours spent were worth it.',
    evidence_content: {
      sender: 'Board of Directors',
      subject: 'Agenda: Security & Compliance',
      body: 'We look forward to your presentation. We are particularly interested in how the SOC 2 initiative has impacted our product velocity and sales pipeline.'
    },
    choices: [
      {
        text: 'Present the final results.',
        modifiers: {},
        next_node_id: 'act_2_conclusion'
      }
    ]
  },
  act_2_conclusion: {
    id: 'act_2_conclusion',
    narrative_text: 'Act 2 Complete: The Observation Period ends.\n\nYou have survived the grueling six months. You fought through vendor outages, critical vulnerabilities, HR mishaps, and endless access reviews. \n\nNow, the external auditor from a Big 4 firm is here to review the evidence. Act 3 begins.',
    evidence_content: {
      sender: 'Big 4 Auditor',
      subject: 'Audit Kickoff: Evidence Review',
      body: 'Good morning. Our team is ready to begin the final fieldwork phase. We will be pulling samples across all controls to verify operating effectiveness over the last 6 months.'
    },
    choices: [
      {
        text: 'Welcome the auditors and begin Act 3.',
        modifiers: {},
        next_node_id: 'act_3_start'
      }
    ]
  },
  act_3_start: {
    id: 'act_3_start',
    narrative_text: 'The Big 4 audit partner, a stern professional named Sarah, kicks off the final review. "We require complete transparency," she says. \n\nThe first control on the docket is Logical Access. She requests a random sample of 25 new hires to verify their background checks and access approval tickets.',
    evidence_content: {
      sender: 'Auditor',
      subject: 'Sample Request: New Hires',
      body: 'Please provide the background checks and Jira access approval tickets for the 25 employees listed in the attached spreadsheet within 24 hours.'
    },
    choices: [
      {
        text: 'Provide the Jira tickets and background checks.',
        modifiers: {},
        next_node_id: 'sampling_fails'
      }
    ]
  },
  sampling_fails: {
    id: 'sampling_fails',
    narrative_text: 'Sarah reviews the 25 access requests. "I see an issue here," she notes. "Two of these users, including a senior engineer, were granted production AWS access without a documented approval ticket." \n\nYou scramble to find the tickets, but they simply don\'t exist. Engineering bypassed the process.',
    evidence_content: {
      sender: 'HR',
      subject: 'Re: Missing Tickets',
      body: 'I looked everywhere. Those two developers were hired during the major database migration weekend. The CTO gave them access verbally, we never made a ticket.'
    },
    choices: [
      {
        text: 'Argue that it was a fast-tracked emergency hire.',
        modifiers: { compliance: -10, engineering: 5 },
        next_node_id: 'sampling_argue'
      },
      {
        text: 'Admit the deviation and present compensating controls.',
        modifiers: { compliance: 5, engineering: -5 },
        next_node_id: 'compensating_controls'
      }
    ]
  },
  sampling_argue: {
    id: 'sampling_argue',
    narrative_text: 'Sarah is unimpressed with your excuses. "SOC 2 does not have a fast-track exception unless it is explicitly documented in your policy. You violated your own rules. This is a control failure." \n\nYou must formally write a management response acknowledging the failure.',
    evidence_content: null,
    choices: [
      {
        text: 'Draft the management response and move on.',
        modifiers: { salesPressure: 10 },
        next_node_id: 'dr_drill_request'
      }
    ]
  },
  compensating_controls: {
    id: 'compensating_controls',
    narrative_text: 'You pull up Slack logs showing the CTO verbally approved the access, and you prove it was caught and reviewed during the quarterly User Access Review. \n\n"It is messy," Sarah admits, "but the compensating controls operated effectively. I will note it as an observation, not a failure. But do not let it happen again."',
    evidence_content: null,
    choices: [
      {
        text: 'Breathe a sigh of relief and move on.',
        modifiers: { salesPressure: -5 },
        next_node_id: 'dr_drill_request'
      }
    ]
  },
  dr_drill_request: {
    id: 'dr_drill_request',
    narrative_text: 'Next on the agenda: Disaster Recovery. "Please provide evidence of your annual DR tabletop exercise," Sarah requests. \n\n"This should include the list of attendees, the simulated failure scenarios tested, and the post-mortem action items," she adds.',
    evidence_content: {
      sender: 'CTO',
      subject: 'DR Drill docs',
      body: 'I attached the summary from the drill we did last month. It\'s just one page, we didn\'t have time to write up all the action items. Hopefully, they accept it.'
    },
    choices: [
      {
        text: 'Present the comprehensive report you forced engineering to do.',
        modifiers: { compliance: 15, engineering: -10 },
        next_node_id: 'dr_drill_pass'
      },
      {
        text: 'Provide the 1-page summary the CTO wrote.',
        modifiers: { compliance: -15, salesPressure: 15, engineering: 10 },
        next_node_id: 'dr_drill_fail'
      }
    ]
  },
  dr_drill_pass: {
    id: 'dr_drill_pass',
    narrative_text: 'Sarah reviews the extensive report. "Excellent detail on the failover procedures and the lessons learned. This fully satisfies the availability criteria." \n\nThe engineering team hates you for making them write it, but the auditor loves you.',
    evidence_content: null,
    choices: [
      {
        text: 'Move to Vendor Management review.',
        modifiers: {},
        next_node_id: 'vendor_management_review'
      }
    ]
  },
  dr_drill_fail: {
    id: 'dr_drill_fail',
    narrative_text: '"A one-page summary without action items is insufficient for an enterprise SaaS platform," Sarah notes sharply. "How do you know the failover works if you didn\'t document the gaps? This will be listed as an exception under CC7.3."',
    evidence_content: null,
    choices: [
      {
        text: 'Move to Vendor Management review.',
        modifiers: {},
        next_node_id: 'vendor_management_review'
      }
    ]
  },
  vendor_management_review: {
    id: 'vendor_management_review',
    narrative_text: 'The auditor asks for your vendor risk assessments. Specifically, they want to see the SLA monitoring for the cloud provider outage from Month 3. \n\n"We need to see how you tracked the downtime and what actions were taken with the vendor," she says.',
    evidence_content: {
      sender: 'CFO',
      subject: 'Re: Vendor Logs',
      body: 'Just a reminder, we don\'t have a lot of budget left. If they ask for more tools, the answer is no.'
    },
    choices: [
      {
        text: 'Provide the automated Trust Center logs (if purchased).',
        modifiers: { compliance: 10, budget: -2000 },
        next_node_id: 'vendor_pass'
      },
      {
        text: 'Provide the manual RCA the CTO wrote.',
        modifiers: { compliance: 5, engineering: -5 },
        next_node_id: 'vendor_pass'
      }
    ]
  },
  vendor_pass: {
    id: 'vendor_pass',
    narrative_text: 'The evidence is accepted. The audit fieldwork is finally concluding. Sarah and her team pack up their laptops. \n\n"We will deliberate on the findings and send you the draft report by Friday," she says. The fate of the GlobalTech deal now rests entirely on this document.',
    evidence_content: {
      sender: 'CEO',
      subject: 'Almost there',
      body: 'Good work getting through the interviews. GlobalTech procurement is breathing down my neck. Let me know the second that report hits your inbox.'
    },
    choices: [
      {
        text: 'Wait for Friday.',
        modifiers: { salesPressure: 10 },
        next_node_id: 'draft_report_wait'
      }
    ]
  },
  draft_report_wait: {
    id: 'draft_report_wait',
    narrative_text: 'Friday arrives. The tension in the office is palpable. The Sales Director is hovering by your desk. The CEO is pacing in his office. \n\nFinally, an email from the Big 4 partner hits your inbox with a PDF attached. The moment of truth has arrived.',
    evidence_content: {
      sender: 'Auditor',
      subject: 'FINAL REPORT: CloudSync SOC 2 Type II',
      body: 'Please find attached the final SOC 2 Type II report for CloudSync. Thank you for your cooperation during this engagement.'
    },
    choices: [
      {
        text: 'Open the Report',
        modifiers: {},
        next_node_id: 'evaluate_end'
      }
    ]
  },
  ending_unqualified: {
    id: 'ending_unqualified',
    narrative_text: 'The report is an Unqualified Opinion! The Golden Standard. There are no material exceptions. The auditor praised your robust controls.\n\nThe Sales Director screams in joy and immediately forwards the PDF to GlobalTech. They sign the $2M ARR deal the next morning. You are hailed as a hero. The CEO gives you a massive bonus.',
    evidence_content: {
      sender: 'Big 4 Partner',
      subject: 'Final SOC 2 Type II Report',
      body: 'We have issued an unqualified opinion. Management\'s controls operated effectively throughout the period.'
    },
    choices: [
      {
        text: 'Play Again',
        modifiers: {},
        next_node_id: 'start'
      }
    ]
  },
  ending_qualified: {
    id: 'ending_qualified',
    narrative_text: 'The report is a Qualified Opinion. A Red Flag. The auditor found significant material exceptions in your access controls and disaster recovery procedures.\n\nYou hand the report to Sales. GlobalTech\'s procurement team dissects the exceptions and forces a renegotiation, demanding a 20% discount on the software to account for the "security risk". You survived, but it was costly.',
    evidence_content: {
      sender: 'GlobalTech Procurement',
      subject: 'SOC 2 Exceptions',
      body: 'We reviewed the report. The exceptions noted in CC6.1 are concerning. We require a remediation plan and a price adjustment before we proceed.'
    },
    choices: [
      {
        text: 'Play Again',
        modifiers: {},
        next_node_id: 'start'
      }
    ]
  },
  ending_adverse: {
    id: 'ending_adverse',
    narrative_text: 'The report is an Adverse Opinion. A complete disaster. The auditor concluded that your controls are fundamentally broken and cannot be trusted.\n\nGlobalTech immediately cancels the deal. The CEO is furious. Your reputation as a GRC Manager is in ruins, and you are called into an uncomfortable meeting with HR.',
    evidence_content: {
      sender: 'CEO',
      subject: 'Meeting with HR',
      body: 'Please come to my office immediately. We need to discuss the results of the audit and your future at CloudSync.'
    },
    choices: [
      {
        text: 'Play Again',
        modifiers: {},
        next_node_id: 'start'
      }
    ]
  },
  ending_mutiny: {
    id: 'ending_mutiny',
    narrative_text: 'You achieved an Unqualified Opinion, but at what cost? Your draconian security measures, constant interruptions, and demand for paperwork broke the engineering team.\n\nThe CTO and three lead developers resign the day after the report is issued. Velocity is dead. The company has a shiny SOC 2 report, but no one left to build the product. You won the battle but lost the war.',
    evidence_content: {
      sender: 'CTO',
      subject: 'Resignation',
      body: 'I am proud we got the SOC 2, but I can\'t work like this anymore. The culture is ruined. My team is burned out. I am putting in my two weeks notice.'
    },
    choices: [
      {
        text: 'Play Again',
        modifiers: {},
        next_node_id: 'start'
      }
    ]
  }
};
