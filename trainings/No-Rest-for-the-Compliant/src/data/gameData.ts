export interface GameOption {
  text: string;
  risk_change: number;
  compliance_change: number;
  budget_change: number;
  time_cost?: number; // Days spent
  requires_evidence?: string;
  grants_evidence?: string;
  feedback: string;
  next_node: string;
}

export interface GameNode {
  domain: string;
  title: string;
  description: string;
  options: GameOption[];
  isEnding?: boolean;
  isQuiz?: boolean;
}

export interface GameData {
  nodes: Record<string, GameNode>;
}

export const gameData: GameData = {
  "nodes": {
    "start_node": {
      "domain": "Information Systems Auditing Process",
      "title": "Phase 1: Annual Audit Kickoff",
      "description": "Welcome, Lead Auditor. The new fiscal year has started. You have 90 days to complete the annual IT audit. First task: Define the audit universe and perform risk assessment.",
      "options": [
        {
          "text": "Perform a comprehensive risk assessment across all business units.",
          "risk_change": -10,
          "compliance_change": 15,
          "budget_change": -5000,
          "time_cost": 10,
          "grants_evidence": "Enterprise Risk Profile",
          "feedback": "Excellent. CISA standards require a risk-based audit approach. You spent 10 days gathering data.",
          "next_node": "node_audit_charter"
        },
        {
          "text": "Reuse last year's risk assessment to save time and budget.",
          "risk_change": 15,
          "compliance_change": -15,
          "budget_change": 0,
          "time_cost": 2,
          "feedback": "Poor choice. The business environment changes rapidly. Relying on outdated data increases audit risk.",
          "next_node": "node_audit_charter"
        }
      ]
    },
    "node_audit_charter": {
      "domain": "Information Systems Auditing Process",
      "title": "The Audit Charter",
      "description": "During your planning, you notice the IT Audit Charter hasn't been signed by the new Audit Committee chair.",
      "options": [
        {
          "text": "Halt planning and demand the Audit Committee formally approve the charter immediately.",
          "risk_change": -5,
          "compliance_change": 20,
          "budget_change": 0,
          "time_cost": 5,
          "grants_evidence": "Approved Audit Charter",
          "feedback": "Correct. The audit charter provides the auditor with authority and independence. Without it, you lack mandate.",
          "next_node": "node_governance_review"
        },
        {
          "text": "Proceed with the audit to save time; you can get it signed later.",
          "risk_change": 20,
          "compliance_change": -25,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "Violation of ISACA standards! Without an approved charter, you have no formal authority to request evidence or perform the audit.",
          "next_node": "node_governance_review"
        }
      ]
    },
    "node_governance_review": {
      "domain": "Governance and Management of IT",
      "title": "Phase 2: Governance & Strategy",
      "description": "You begin reviewing IT Governance. You ask the CIO for the IT Strategic Plan, but they hand you a list of planned hardware purchases.",
      "options": [
        {
          "text": "Accept the list and note that IT strategy is hardware-focused.",
          "risk_change": 25,
          "compliance_change": -20,
          "budget_change": 0,
          "time_cost": 2,
          "feedback": "Failure. Hardware purchases are tactical. An IT Strategic Plan must align with overall business objectives (e.g., enabling digital transformation).",
          "next_node": "node_quiz_1"
        },
        {
          "text": "Reject the list as insufficient and raise an audit finding regarding lack of IT/Business alignment.",
          "risk_change": -10,
          "compliance_change": 15,
          "budget_change": 0,
          "time_cost": 4,
          "feedback": "Correct. IT governance requires strategic alignment. Identifying this gap is a critical value-add of the audit.",
          "next_node": "node_quiz_1"
        }
      ]
    },
    "node_quiz_1": {
      "domain": "Knowledge Check: Checkpoint 1",
      "title": "Checkpoint Quiz: IT Governance",
      "description": "Before moving to the next phase, let's verify your knowledge. Which of the following is the PRIMARY purpose of an IT audit charter?",
      "isQuiz": true,
      "options": [
        {
          "text": "To detail the specific audit procedures and tools to be used.",
          "risk_change": 5,
          "compliance_change": -5,
          "budget_change": 0,
          "time_cost": 2,
          "feedback": "Incorrect. The charter defines authority and scope, not specific procedures. You lose 2 days. Try again.",
          "next_node": "node_quiz_1"
        },
        {
          "text": "To establish the internal audit function's organizational independence and authority.",
          "risk_change": -5,
          "compliance_change": 10,
          "budget_change": 0,
          "time_cost": 0,
          "feedback": "Correct! You passed the first knowledge check.",
          "next_node": "node_identity_access"
        },
        {
          "text": "To allocate the budget and headcount for the audit department.",
          "risk_change": 5,
          "compliance_change": -5,
          "budget_change": 0,
          "time_cost": 2,
          "feedback": "Incorrect. Budget and headcount are management decisions, not the purpose of the charter. You lose 2 days. Try again.",
          "next_node": "node_quiz_1"
        }
      ]
    },
    "node_identity_access": {
      "domain": "Protection of Information Assets",
      "title": "Identity and Access Management",
      "description": "During your review of IAM, you notice that terminated employees' accounts remain active for up to 30 days.",
      "options": [
        {
          "text": "Recommend immediate integration of HR and IT systems for automated de-provisioning.",
          "risk_change": -15,
          "compliance_change": 15,
          "budget_change": -8000,
          "time_cost": 5,
          "feedback": "Correct. Automated de-provisioning reduces human error and mitigates the risk of unauthorized access.",
          "next_node": "node_network_security"
        },
        {
          "text": "Suggest IT manually review the termination list from HR every Friday.",
          "risk_change": 10,
          "compliance_change": 5,
          "budget_change": -1000,
          "time_cost": 2,
          "feedback": "Manual reviews are prone to error and still leave a window of vulnerability.",
          "next_node": "node_network_security"
        }
      ]
    },
    "node_network_security": {
      "domain": "Protection of Information Assets",
      "title": "Network Security Architecture",
      "description": "You discover the guest WiFi is on the same VLAN as the internal HR database.",
      "options": [
        {
          "text": "Issue a critical finding and demand immediate network segmentation.",
          "risk_change": -20,
          "compliance_change": 10,
          "budget_change": -5000,
          "time_cost": 4,
          "feedback": "Excellent. Network segmentation is a fundamental control to prevent lateral movement.",
          "next_node": "node_cloud_migration"
        },
        {
          "text": "Recommend installing a host-based firewall on the HR database server.",
          "risk_change": 5,
          "compliance_change": -5,
          "budget_change": -2000,
          "time_cost": 3,
          "feedback": "While defense-in-depth is good, it doesn't fix the architectural flaw of flat networks.",
          "next_node": "node_cloud_migration"
        }
      ]
    },
    "node_cloud_migration": {
      "domain": "IS Acquisition, Development and Implementation",
      "title": "Phase 3: The Cloud Migration Project",
      "description": "The company is migrating its core CRM to a public cloud provider. The project manager wants to skip the formal Vendor Risk Assessment to hit the deadline.",
      "options": [
        {
          "text": "Enforce the vendor risk assessment. It's mandatory for third-party cloud hosting.",
          "risk_change": -20,
          "compliance_change": 15,
          "budget_change": -5000,
          "time_cost": 12,
          "grants_evidence": "Vendor SOC 2 Report",
          "feedback": "Good decision. You secured the SOC 2 report, ensuring the vendor has adequate controls. But it took 12 days.",
          "next_node": "node_vendor_risk_management"
        },
        {
          "text": "Allow the migration, but add a post-implementation review to next year's audit.",
          "risk_change": 30,
          "compliance_change": -20,
          "budget_change": 0,
          "time_cost": 2,
          "feedback": "Highly risky! You just allowed critical customer data to move to an unvetted third party. This violates core IT governance principles.",
          "next_node": "node_vendor_risk_management"
        }
      ]
    },
    "node_vendor_risk_management": {
      "domain": "Governance and Management of IT",
      "title": "Third-Party Risk",
      "description": "A major software vendor just suffered a ransomware attack. Management is unsure if your data is impacted.",
      "options": [
        {
          "text": "Invoke the 'Right to Audit' clause in the contract and demand an incident report.",
          "risk_change": -10,
          "compliance_change": 10,
          "budget_change": -3000,
          "time_cost": 6,
          "feedback": "Strong governance. Vendor risk must be actively managed, especially post-incident.",
          "next_node": "node_agile_sdlc"
        },
        {
          "text": "Wait for the vendor's public relations team to issue an official statement.",
          "risk_change": 15,
          "compliance_change": -10,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "Passive response. You must proactively assess the impact on your organization.",
          "next_node": "node_agile_sdlc"
        }
      ]
    },
    "node_agile_sdlc": {
      "domain": "IS Acquisition, Development and Implementation",
      "title": "Agile Deployment Woes",
      "description": "Reviewing the new CRM's development, you see developers are pushing code directly to production without peer review to maintain 'Agile velocity'.",
      "options": [
        {
          "text": "Demand immediate implementation of Segregation of Duties (SoD) via automated pipeline controls.",
          "risk_change": -25,
          "compliance_change": 25,
          "budget_change": -8000,
          "time_cost": 7,
          "feedback": "Spot on. SoD is non-negotiable, even in Agile. Developers must not have write access to the production environment.",
          "next_node": "node_quiz_2"
        },
        {
          "text": "Recommend a monthly retrospective log review to catch unauthorized changes.",
          "risk_change": 20,
          "compliance_change": -10,
          "budget_change": -2000,
          "time_cost": 3,
          "feedback": "Detective controls (log review) are too weak to compensate for a lack of preventative SoD in this high-risk scenario.",
          "next_node": "node_quiz_2"
        }
      ]
    },
    "node_quiz_2": {
      "domain": "Knowledge Check: Checkpoint 2",
      "title": "Checkpoint Quiz: Asset Protection",
      "description": "Knowledge Check: Which control is the MOST effective method for mitigating the risk of unauthorized lateral movement within a network?",
      "isQuiz": true,
      "options": [
        {
          "text": "Intrusion Detection Systems (IDS).",
          "risk_change": 5,
          "compliance_change": -5,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "Incorrect. IDS is a detective control, not a preventative one. It won't stop the movement.",
          "next_node": "node_quiz_2"
        },
        {
          "text": "Network segmentation and VLANs.",
          "risk_change": -5,
          "compliance_change": 10,
          "budget_change": 0,
          "time_cost": 0,
          "feedback": "Correct! Network segmentation prevents unauthorized access between different network zones.",
          "next_node": "node_data_classification"
        },
        {
          "text": "Antivirus software on all endpoints.",
          "risk_change": 5,
          "compliance_change": -5,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "Incorrect. Antivirus protects the endpoint, but doesn't prevent lateral movement across the network.",
          "next_node": "node_quiz_2"
        }
      ]
    },
    "node_data_classification": {
      "domain": "Protection of Information Assets",
      "title": "Data Privacy & Classification",
      "description": "You notice sensitive customer data (PII) is stored in a test environment without anonymization.",
      "options": [
        {
          "text": "Demand data masking and anonymization processes be implemented for all non-production environments.",
          "risk_change": -15,
          "compliance_change": 20,
          "budget_change": -6000,
          "time_cost": 5,
          "feedback": "Correct. Production data should never be used in test environments without sanitization.",
          "next_node": "node_bcp_review"
        },
        {
          "text": "Recommend developers sign a stricter NDA.",
          "risk_change": 15,
          "compliance_change": -15,
          "budget_change": -500,
          "time_cost": 2,
          "feedback": "An NDA is administrative. It does not technically prevent data exposure or satisfy privacy regulations like GDPR.",
          "next_node": "node_bcp_review"
        }
      ]
    },
    "node_bcp_review": {
      "domain": "Information Systems Operations and Business Resilience",
      "title": "Phase 4: Resilience & BCP",
      "description": "You are reviewing the Business Continuity Plan (BCP). The BCP was updated last month, but the last full simulation test was 3 years ago.",
      "options": [
        {
          "text": "Schedule an immediate tabletop exercise with executive management.",
          "risk_change": -15,
          "compliance_change": 20,
          "budget_change": -5000,
          "time_cost": 8,
          "grants_evidence": "BCP Test Results",
          "feedback": "A BCP is useless unless tested. The tabletop exercise revealed major gaps in communication protocols, which are now being fixed.",
          "next_node": "node_vulnerability_management"
        },
        {
          "text": "Accept the updated document as sufficient evidence of continuity planning.",
          "risk_change": 25,
          "compliance_change": -20,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "A paper plan is not proof of resilience. Without testing, the organization will likely fail during a real disaster.",
          "next_node": "node_vulnerability_management"
        }
      ]
    },
    "node_vulnerability_management": {
      "domain": "Protection of Information Assets",
      "title": "Vulnerability Backlog",
      "description": "The vulnerability scanner reports over 5,000 'critical' missing patches. IT is overwhelmed and ignoring the reports.",
      "options": [
        {
          "text": "Work with IT to implement a risk-based patch management program, prioritizing externally facing assets.",
          "risk_change": -20,
          "compliance_change": 15,
          "budget_change": -4000,
          "time_cost": 6,
          "feedback": "Excellent. Not all criticals have the same business risk. Prioritization is key to effective vulnerability management.",
          "next_node": "node_incident_response"
        },
        {
          "text": "Mandate that all 5,000 patches be applied over the upcoming weekend.",
          "risk_change": 10,
          "compliance_change": -5,
          "budget_change": -15000,
          "time_cost": 3,
          "feedback": "Unrealistic and dangerous. Mass patching without testing can cause severe system outages.",
          "next_node": "node_incident_response"
        }
      ]
    },
    "node_incident_response": {
      "domain": "Protection of Information Assets",
      "title": "Phase 5: The Security Incident",
      "description": "Mid-audit, the SOC detects a massive spike in outbound traffic from the legacy HR server. Suspected exfiltration of employee data.",
      "options": [
        {
          "text": "Order immediate network isolation of the server to contain the breach.",
          "risk_change": -30,
          "compliance_change": 15,
          "budget_change": -15000,
          "time_cost": 5,
          "feedback": "Correct IR procedure: Containment first. However, HR operations are temporarily halted, costing the business money.",
          "next_node": "node_forensics"
        },
        {
          "text": "Keep the server online to monitor the attacker's techniques and gather evidence.",
          "risk_change": 40,
          "compliance_change": -25,
          "budget_change": 0,
          "time_cost": 5,
          "feedback": "Terrible decision! You allowed the attacker to continue stealing sensitive PII. CISA prioritizes business protection over catching the bad guy.",
          "next_node": "node_forensics"
        }
      ]
    },
    "node_forensics": {
      "domain": "Protection of Information Assets",
      "title": "Digital Forensics",
      "description": "The incident requires investigation. How do you instruct the IT team to handle the compromised server?",
      "options": [
        {
          "text": "Reboot the server immediately to clear the malware from RAM.",
          "risk_change": 20,
          "compliance_change": -20,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "You destroyed volatile evidence! RAM forensics are critical. You violated chain of custody and forensic principles.",
          "next_node": "node_physical_security"
        },
        {
          "text": "Take a bit-by-bit forensic image of the drive and dump the RAM before taking it offline.",
          "risk_change": -10,
          "compliance_change": 20,
          "budget_change": -10000,
          "time_cost": 6,
          "grants_evidence": "Forensic Image",
          "feedback": "Perfect. You preserved the chain of custody and volatile data, allowing for a proper root cause analysis.",
          "next_node": "node_physical_security"
        }
      ]
    },
    "node_physical_security": {
      "domain": "Protection of Information Assets",
      "title": "Data Center Security",
      "description": "You perform a physical walkthrough of the main data center and find the server room door propped open with a fire extinguisher.",
      "options": [
        {
          "text": "Close the door, report the incident, and mandate badge access reviews.",
          "risk_change": -10,
          "compliance_change": 10,
          "budget_change": -1000,
          "time_cost": 2,
          "feedback": "Physical security is just as important as logical security. Good catch.",
          "next_node": "node_social_engineering"
        },
        {
          "text": "Ignore it. Your audit scope focuses on logical and network controls.",
          "risk_change": 15,
          "compliance_change": -10,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "Failure. CISA exams emphasize that physical access equates to logical access.",
          "next_node": "node_social_engineering"
        }
      ]
    },
    "node_social_engineering": {
      "domain": "Protection of Information Assets",
      "title": "Social Engineering",
      "description": "You notice employees frequently holding the door for strangers (tailgating) and clicking on suspicious email links.",
      "options": [
        {
          "text": "Initiate an unannounced phishing simulation and tailgating test.",
          "risk_change": -15,
          "compliance_change": 15,
          "budget_change": -4000,
          "time_cost": 4,
          "feedback": "Proactive. Testing human controls is essential to a complete security audit.",
          "next_node": "node_quiz_3"
        },
        {
          "text": "Send a company-wide email reminding everyone of the security policies.",
          "risk_change": 5,
          "compliance_change": 0,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "Weak control. Policy reminders without testing or enforcement are ineffective.",
          "next_node": "node_quiz_3"
        }
      ]
    },
    "node_quiz_3": {
      "domain": "Knowledge Check: Checkpoint 3",
      "title": "Checkpoint Quiz: Incident Response",
      "description": "Knowledge Check: In the event of a security breach involving a compromised server, what is the FIRST action an auditor should verify was taken?",
      "isQuiz": true,
      "options": [
        {
          "text": "Contain the breach by disconnecting the server from the network.",
          "risk_change": -5,
          "compliance_change": 10,
          "budget_change": 0,
          "time_cost": 0,
          "feedback": "Correct! Containment is the first priority to prevent further damage.",
          "next_node": "node_cloud_security_assessment"
        },
        {
          "text": "Perform a forensic analysis of the server to determine the root cause.",
          "risk_change": 5,
          "compliance_change": -5,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "Incorrect. Containment must happen BEFORE forensic analysis. Otherwise, the attacker continues to cause damage.",
          "next_node": "node_quiz_3"
        },
        {
          "text": "Restore the server from the most recent backup.",
          "risk_change": 5,
          "compliance_change": -5,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "Incorrect. Restoring from a backup destroys forensic evidence and doesn't contain the active threat.",
          "next_node": "node_quiz_3"
        }
      ]
    },
    "node_cloud_security_assessment": {
      "domain": "Information Systems Operations and Business Resilience",
      "title": "Cloud Security Assessment",
      "description": "During the audit of the new multi-cloud environment, you notice that AWS S3 buckets containing sensitive PII are misconfigured as public.",
      "options": [
        {
          "text": "Immediately notify the incident response team and mandate the implementation of Cloud Security Posture Management (CSPM).",
          "risk_change": -20,
          "compliance_change": 15,
          "budget_change": -8000,
          "time_cost": 4,
          "feedback": "Correct. Immediate containment is required, and CSPM provides continuous visibility into cloud misconfigurations.",
          "next_node": "node_cloud_cspm_implementation"
        },
        {
          "text": "Recommend that IT adds a ticket to their backlog to review bucket permissions next sprint.",
          "risk_change": 25,
          "compliance_change": -15,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "Gross negligence! Publicly exposed PII is a critical incident, not a backlog item. You've exposed the firm to severe regulatory fines.",
          "next_node": "node_cloud_breach_event"
        }
      ]
    },
    "node_cloud_cspm_implementation": {
      "domain": "Information Systems Operations and Business Resilience",
      "title": "CSPM Rollout Decision",
      "description": "IT agrees to implement CSPM but asks for your input on tooling. Open-source is cheaper but takes longer to configure; Enterprise is expensive but immediate.",
      "options": [
        {
          "text": "Approve the open-source tool to save budget, accepting the longer configuration timeline.",
          "risk_change": -5,
          "compliance_change": 5,
          "budget_change": -1000,
          "time_cost": 8,
          "feedback": "Budget-conscious, but the longer timeline leaves the window of risk open longer.",
          "next_node": "node_data_privacy_compliance"
        },
        {
          "text": "Mandate the enterprise solution for immediate visibility and risk reduction.",
          "risk_change": -10,
          "compliance_change": 10,
          "budget_change": -15000,
          "time_cost": 2,
          "feedback": "Expensive, but prioritizes immediate risk reduction in a critical area.",
          "next_node": "node_data_privacy_compliance"
        }
      ]
    },
    "node_cloud_breach_event": {
      "domain": "Information Systems Operations and Business Resilience",
      "title": "Cloud Data Leak",
      "description": "Because the S3 bucket wasn't immediately secured, a security researcher found it and published a blog post. The company is now in the news for a data leak.",
      "options": [
        {
          "text": "Trigger the Incident Response plan and notify the legal department immediately.",
          "risk_change": -5,
          "compliance_change": 0,
          "budget_change": -20000,
          "time_cost": 5,
          "feedback": "The damage is done, but proper incident response helps contain the legal fallout and regulatory fines.",
          "next_node": "node_data_privacy_compliance"
        },
        {
          "text": "Try to quietly secure the bucket without formal incident declaration.",
          "risk_change": 25,
          "compliance_change": -25,
          "budget_change": 0,
          "time_cost": 2,
          "feedback": "Covering up a known breach is a massive compliance violation and ethical failure. Fines will be exponentially worse.",
          "next_node": "node_data_privacy_compliance"
        }
      ]
    },
    "node_data_privacy_compliance": {
      "domain": "Protection of Information Assets",
      "title": "Data Privacy Compliance",
      "description": "While reviewing the data lifecycle, you discover that the company is collecting biometric data from employees without explicit consent, violating local privacy laws (e.g., GDPR/CCPA).",
      "options": [
        {
          "text": "Issue a high-priority finding to halt collection and require the Data Privacy Officer (DPO) to establish a consent framework.",
          "risk_change": -15,
          "compliance_change": 25,
          "budget_change": -5000,
          "time_cost": 5,
          "feedback": "Excellent. Privacy compliance is mandatory. Stopping the illicit collection mitigates further legal exposure.",
          "next_node": "node_privacy_impact_assessment"
        },
        {
          "text": "Note the issue as an 'observation' but allow HR to continue using the biometric scanners for physical security.",
          "risk_change": 20,
          "compliance_change": -30,
          "budget_change": 0,
          "time_cost": 2,
          "feedback": "A severe failure in your fiduciary duty. Privacy violations are not mere 'observations'—they carry heavy financial and reputational penalties.",
          "next_node": "node_regulatory_audit"
        }
      ]
    },
    "node_privacy_impact_assessment": {
      "domain": "Protection of Information Assets",
      "title": "Privacy Impact Assessment (PIA)",
      "description": "Following your finding, the DPO requests budget and time to conduct a full Privacy Impact Assessment on all HR systems.",
      "options": [
        {
          "text": "Fully support the PIA and allocate the necessary audit days to review the results.",
          "risk_change": -10,
          "compliance_change": 15,
          "budget_change": -8000,
          "time_cost": 6,
          "feedback": "Thorough. A PIA is a cornerstone of privacy by design and ensures systemic issues are caught.",
          "next_node": "node_bcp_deep_dive"
        },
        {
          "text": "Suggest they just write a quick privacy policy update to save time and money.",
          "risk_change": 10,
          "compliance_change": -5,
          "budget_change": -1000,
          "time_cost": 2,
          "feedback": "A policy update without understanding the underlying data flows is a paper exercise, not a real control.",
          "next_node": "node_bcp_deep_dive"
        }
      ]
    },
    "node_regulatory_audit": {
      "domain": "Protection of Information Assets",
      "title": "Surprise Regulatory Audit",
      "description": "An employee whistle-blower reported the biometric collection. A regulatory agency has just announced a surprise audit of your privacy practices.",
      "options": [
        {
          "text": "Cooperate fully, provide all documentation, and immediately halt the biometric system.",
          "risk_change": 0,
          "compliance_change": 10,
          "budget_change": -25000,
          "time_cost": 10,
          "feedback": "Cooperation is the only way out, but the legal fees and fines will be heavy. Your earlier failure to act is costly.",
          "next_node": "node_bcp_deep_dive"
        },
        {
          "text": "Attempt to stall the regulators while IT scrambles to delete the collected biometric data.",
          "risk_change": 30,
          "compliance_change": -40,
          "budget_change": -5000,
          "time_cost": 4,
          "feedback": "Obstruction of justice and spoliation of evidence. This is a catastrophic career-ending decision.",
          "next_node": "node_bcp_deep_dive"
        }
      ]
    },
    "node_bcp_deep_dive": {
      "domain": "Information Systems Operations and Business Resilience",
      "title": "BCP Deep Dive: Ransomware Scenario",
      "description": "You initiate a deep dive into the Business Continuity Plan specifically focusing on a ransomware attack. You find that backups are stored on the same Active Directory domain as the primary servers.",
      "options": [
        {
          "text": "Demand the implementation of immutable backups and logical air-gapping immediately.",
          "risk_change": -25,
          "compliance_change": 15,
          "budget_change": -12000,
          "time_cost": 6,
          "feedback": "Crucial catch. If backups are on the same domain, ransomware will encrypt them too. Immutability ensures recoverability.",
          "next_node": "node_disaster_recovery_test"
        },
        {
          "text": "Suggest encrypting the backups at rest.",
          "risk_change": 15,
          "compliance_change": 5,
          "budget_change": -2000,
          "time_cost": 3,
          "feedback": "Encryption at rest protects against data theft, but it does NOT protect against ransomware encrypting the backups themselves. Immutability is required.",
          "next_node": "node_ransomware_attack"
        }
      ]
    },
    "node_disaster_recovery_test": {
      "domain": "Information Systems Operations and Business Resilience",
      "title": "Disaster Recovery Full-Scale Test",
      "description": "With immutable backups in place, management asks if they should perform a full-scale failover test to the secondary data center over the weekend.",
      "options": [
        {
          "text": "Strongly recommend the full-scale test to validate the RTO and RPO.",
          "risk_change": -15,
          "compliance_change": 10,
          "budget_change": -10000,
          "time_cost": 5,
          "feedback": "A backup is only as good as the restore. Testing validates the investment and uncovers hidden dependencies.",
          "next_node": "node_final_reporting"
        },
        {
          "text": "Advise against it due to the cost and potential disruption, relying on tabletop exercises instead.",
          "risk_change": 10,
          "compliance_change": -5,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "Tabletops are good, but they don't prove technical capability. You've accepted unquantified operational risk.",
          "next_node": "node_final_reporting"
        }
      ]
    },
    "node_ransomware_attack": {
      "domain": "Information Systems Operations and Business Resilience",
      "title": "Ransomware Attack Strikes",
      "description": "Because backups weren't air-gapped, a ransomware attack successfully encrypted both primary servers and backups. The attackers demand $500,000.",
      "options": [
        {
          "text": "Advise against paying, engage incident response, and begin rebuilding systems from scratch.",
          "risk_change": 10,
          "compliance_change": 0,
          "budget_change": -50000,
          "time_cost": 15,
          "feedback": "Rebuilding from scratch is incredibly costly and slow, but paying ransomware funds criminal organizations and doesn't guarantee recovery.",
          "next_node": "node_final_reporting"
        },
        {
          "text": "Recommend management pay the ransom to get the business back online quickly.",
          "risk_change": 25,
          "compliance_change": -20,
          "budget_change": -80000,
          "time_cost": 5,
          "feedback": "Paying the ransom might violate OFAC regulations, encourages future attacks, and there's no guarantee the decryptor will work.",
          "next_node": "node_final_reporting"
        }
      ]
    },
    "node_final_reporting": {
      "domain": "Information Systems Auditing Process",
      "title": "Phase 6: Final Reporting",
      "description": "The audit is concluding. You draft the final report. The CIO pulls you aside and asks you to 'soften' the wording on the Agile deployment finding, promising to fix it quietly.",
      "options": [
        {
          "text": "Agree to remove the finding to maintain a good working relationship.",
          "risk_change": 30,
          "compliance_change": -40,
          "budget_change": 0,
          "time_cost": 2,
          "feedback": "You surrendered your independence and objectivity. This is a severe violation of the ISACA Code of Professional Ethics.",
          "next_node": "node_board_presentation"
        },
        {
          "text": "Refuse to alter the report. The finding remains factual and risk-rated correctly.",
          "risk_change": -10,
          "compliance_change": 25,
          "budget_change": 0,
          "time_cost": 2,
          "feedback": "Integrity maintained. An auditor's primary responsibility is to the Audit Committee, not IT management.",
          "next_node": "node_board_presentation"
        }
      ]
    },
    "node_board_presentation": {
      "domain": "Governance and Management of IT",
      "title": "The Audit Committee Presentation",
      "description": "You are presenting the final results to the Board's Audit Committee. How do you frame the findings?",
      "options": [
        {
          "text": "Present the technical vulnerabilities: CVEs, firewall misconfigurations, and patch levels.",
          "risk_change": 10,
          "compliance_change": -10,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "The Board tuned you out. You failed to translate technical flaws into business risks.",
          "next_node": "victory_node"
        },
        {
          "text": "Present the findings as Key Risk Indicators (KRIs) affecting strategic business goals and compliance mandates.",
          "risk_change": -20,
          "compliance_change": 20,
          "budget_change": 0,
          "time_cost": 2,
          "requires_evidence": "Enterprise Risk Profile",
          "feedback": "Outstanding. By linking IT risks to business objectives using the Enterprise Risk Profile, you secured Board support for remediation budgets.",
          "next_node": "victory_node"
        },
        {
          "text": "Present a general summary, avoiding technical details, but also lacking specific risk impacts.",
          "risk_change": 5,
          "compliance_change": 0,
          "budget_change": 0,
          "time_cost": 1,
          "feedback": "Adequate, but you missed an opportunity to demonstrate the true value of the audit function.",
          "next_node": "victory_node"
        }
      ]
    },
    "game_over_budget": {
      "domain": "Game Over",
      "title": "Budget Exhausted",
      "description": "Your audit and required controls overspent the budget. The organization cannot sustain these costs. You must balance security with business enablement.",
      "options": [],
      "isEnding": true
    },
    "game_over_compliance": {
      "domain": "Game Over",
      "title": "Regulatory Wipeout",
      "description": "Your compliance score dropped too low. The organization failed external regulatory audits, resulting in massive fines and your termination.",
      "options": [],
      "isEnding": true
    },
    "game_over_risk": {
      "domain": "Game Over",
      "title": "Catastrophic Breach",
      "description": "Risk reached maximum capacity. The organization suffered a massive data breach due to poor governance and controls, leading to its collapse.",
      "options": [],
      "isEnding": true
    },
    "game_over_time": {
      "domain": "Game Over",
      "title": "Deadline Missed",
      "description": "You ran out of time! The audit deadline passed before you could issue the final report. Regulatory bodies are issuing penalties.",
      "options": [],
      "isEnding": true
    },
    "victory_node": {
      "domain": "Game Complete",
      "title": "Audit Concluded",
      "description": "You have successfully delivered the annual audit report to the Board of Directors.",
      "options": [],
      "isEnding": true
    }
  }
};
