import { CismDomain, Scenario } from '../types';

export const scenarios: Scenario[] = [
  // ==========================================
  // DOMAIN 1: INFORMATION SECURITY GOVERNANCE
  // ==========================================
  {
    id: 'gov-1',
    domain: CismDomain.Governance,
    title: 'The Board Presentation',
    situation:
      'You have been asked to present the new Information Security Strategy to the Board of Directors. They are concerned about costs and see security purely as an IT issue. How do you approach the presentation?',
    choices: [
      {
        id: 'gov-1-a',
        text: 'Present detailed technical metrics on blocked firewalls and patched vulnerabilities to show IT effectiveness.',
        impact: { securityPosture: 0, riskLevel: 0, budget: -10000, executiveBuyIn: -15 },
        rationale:
          'Incorrect. The Board needs business-aligned metrics (risk reduction, compliance), not technical metrics. Presenting technical data reinforces the idea that security is just an IT issue, reducing executive buy-in.',
      },
      {
        id: 'gov-1-b',
        text: 'Align the security strategy with business objectives, focusing on how security enables new market entry and manages business risk.',
        impact: { securityPosture: 5, riskLevel: -5, budget: 50000, executiveBuyIn: 25 },
        rationale:
          'Correct. Information Security Governance requires alignment with business objectives. Speaking the language of the business increases buy-in and helps secure necessary funding.',
      },
      {
        id: 'gov-1-c',
        text: 'Highlight recent high-profile cyber breaches in the news to instill fear and demand a larger security budget.',
        impact: { securityPosture: 0, riskLevel: 0, budget: 10000, executiveBuyIn: -5 },
        rationale:
          'Incorrect. Using Fear, Uncertainty, and Doubt (FUD) might get short-term funding but destroys long-term credibility and trust with executive leadership.',
      },
      {
        id: 'gov-1-d',
        text: 'Ask the CIO to present the strategy instead, as they have more authority with the Board.',
        impact: { securityPosture: -5, riskLevel: 5, budget: 0, executiveBuyIn: -10 },
        rationale:
          'Incorrect. The CISO (or Information Security Manager) should have a direct line to the Board. Delegating to the CIO subordinates security to IT operations.',
      },
    ],
  },
  {
    id: 'gov-2',
    domain: CismDomain.Governance,
    title: 'The Agile Transformation',
    situation:
      'Engineering is moving to a rapid CI/CD agile model. The CTO claims current security stage-gates are severely delaying product launches and proposes bypassing the formal security review board for "low-risk" microservices.',
    choices: [
      {
        id: 'gov-2-a',
        text: 'Refuse the proposal. Manual security reviews are mandatory and must be completed before any code goes to production.',
        impact: { securityPosture: 10, riskLevel: -5, budget: -5000, executiveBuyIn: -20 },
        rationale:
          'Incorrect. Refusing outright ignores business objectives (speed to market) and damages executive buy-in. Governance must align with and enable the business, not block it.',
      },
      {
        id: 'gov-2-b',
        text: 'Accept the proposal to support business speed, trusting the engineering team to follow secure coding practices.',
        impact: { securityPosture: -20, riskLevel: 25, budget: 0, executiveBuyIn: 10 },
        rationale:
          'Incorrect. Blindly trusting without verification violates risk management principles and significantly increases risk. Trust is not a control.',
      },
      {
        id: 'gov-2-c',
        text: 'Integrate automated security testing (SAST/DAST) directly into the CI/CD pipeline to maintain security without manual bottlenecks.',
        impact: { securityPosture: 15, riskLevel: -15, budget: -25000, executiveBuyIn: 20 },
        rationale:
          'Correct. Embedding security into the development lifecycle (DevSecOps) aligns security with business agility while maintaining a strong risk posture. This is a strategic governance alignment.',
      },
      {
        id: 'gov-2-d',
        text: 'Require the engineering team to sign a risk acceptance form for every release that bypasses manual review.',
        impact: { securityPosture: -10, riskLevel: 10, budget: 0, executiveBuyIn: -10 },
        rationale:
          'Incorrect. This is bureaucratic and doesn\'t actually mitigate the risk or improve the process. It just shifts blame.',
      },
    ],
  },
  {
    id: 'gov-3',
    domain: CismDomain.Governance,
    title: 'Merger & Acquisition Synergies',
    situation:
      'Your company acquired a fast-growing startup. The CEO wants their network integrated immediately. You discover the startup has no security controls, no patching process, and shared admin passwords.',
    choices: [
      {
        id: 'gov-3-a',
        text: 'Block the integration completely until the startup meets your full security baseline, regardless of delay.',
        impact: { securityPosture: 5, riskLevel: 0, budget: -10000, executiveBuyIn: -25 },
        rationale:
          'Incorrect. While secure, completely blocking integration hinders business objectives and the value of the acquisition. It shows poor business alignment.',
      },
      {
        id: 'gov-3-b',
        text: 'Isolate the startup\'s network, establish a secure gateway/DMZ, and begin a phased integration based on a prioritized risk assessment.',
        impact: { securityPosture: 15, riskLevel: -15, budget: -15000, executiveBuyIn: 15 },
        rationale:
          'Correct. This balances the business need for connectivity with the security requirement to protect the parent company from unacceptable risk. Governance is about managing risk, not zero risk.',
      },
      {
        id: 'gov-3-c',
        text: 'Integrate immediately as requested, but deploy your endpoint protection agents to their machines first.',
        impact: { securityPosture: -15, riskLevel: 20, budget: -5000, executiveBuyIn: 5 },
        rationale:
          'Incorrect. Endpoint protection alone is insufficient compensating control for an entirely unmanaged and likely compromised network.',
      },
      {
        id: 'gov-3-d',
        text: 'Have the CEO formally accept the risk of the immediate integration, then connect the networks.',
        impact: { securityPosture: -20, riskLevel: 30, budget: 0, executiveBuyIn: 0 },
        rationale:
          'Incorrect. A CEO accepting risk does not absolve the CISM of providing proper risk treatment options. Connecting a highly vulnerable network is an unacceptable risk exposure.',
      },
    ],
  },
  {
    id: 'gov-4',
    domain: CismDomain.Governance,
    title: 'Compliance Conflict',
    situation:
      'A new privacy law in a lucrative overseas market requires strict data localization. Your global IT strategy relies on a highly efficient centralized cloud infrastructure in your home country.',
    choices: [
      {
        id: 'gov-4-a',
        text: 'Immediately pull out of the overseas market to avoid the massive fines associated with non-compliance.',
        impact: { securityPosture: 0, riskLevel: 0, budget: -100000, executiveBuyIn: -30 },
        rationale:
          'Incorrect. Security should enable the business, not dictate market strategy without exploring technical and operational alternatives.',
      },
      {
        id: 'gov-4-b',
        text: 'Ignore the law temporarily while the legal team lobbies for an exemption, maintaining the current architecture.',
        impact: { securityPosture: -10, riskLevel: 30, budget: 0, executiveBuyIn: -15 },
        rationale:
          'Incorrect. Ignoring legal and regulatory requirements is not a viable strategy and introduces massive compliance and financial risk.',
      },
      {
        id: 'gov-4-c',
        text: 'Work with IT and Business stakeholders to design a localized cloud architecture for that specific market.',
        impact: { securityPosture: 10, riskLevel: -10, budget: -50000, executiveBuyIn: 20 },
        rationale:
          'Correct. This demonstrates alignment with both legal/regulatory requirements and business objectives. Governance requires adapting strategy to meet compliance needs.',
      },
      {
        id: 'gov-4-d',
        text: 'Encrypt the data before it leaves the country, assuming this will satisfy the localization requirements.',
        impact: { securityPosture: 5, riskLevel: 15, budget: -5000, executiveBuyIn: 0 },
        rationale:
          'Incorrect. Data localization laws often require the physical data to remain in-country regardless of encryption. This assumes compliance without legal validation.',
      },
    ],
  },
  {
    id: 'gov-5',
    domain: CismDomain.Governance,
    title: 'The Rogue Executive',
    situation:
      'The VP of Sales is traveling to close a company-saving deal. They demand local admin rights on their laptop to install unapproved, proprietary presentation software required by the client.',
    choices: [
      {
        id: 'gov-5-a',
        text: 'Grant the local admin rights immediately to ensure the deal closes, as it is critical for the business.',
        impact: { securityPosture: -15, riskLevel: 20, budget: 0, executiveBuyIn: 10 },
        rationale:
          'Incorrect. Granting permanent local admin rights based on pressure violates the principle of least privilege and introduces severe risk.',
      },
      {
        id: 'gov-5-b',
        text: 'Refuse the request citing corporate policy. Offer to review the software upon their return.',
        impact: { securityPosture: 5, riskLevel: -5, budget: 0, executiveBuyIn: -25 },
        rationale:
          'Incorrect. This is too rigid and fails to support a critical business activity, likely resulting in executive escalation and loss of credibility.',
      },
      {
        id: 'gov-5-c',
        text: 'Temporarily grant the rights, monitor the device closely, and require the device to be quarantined and scrubbed upon return.',
        impact: { securityPosture: 5, riskLevel: 5, budget: -2000, executiveBuyIn: 15 },
        rationale:
          'Correct. This balances the immediate critical business need with risk mitigation and compensating controls. It shows flexibility while maintaining governance.',
      },
      {
        id: 'gov-5-d',
        text: 'Instruct the VP to use a personal laptop for the presentation instead.',
        impact: { securityPosture: -10, riskLevel: 15, budget: 0, executiveBuyIn: -5 },
        rationale:
          'Incorrect. Encouraging the use of unmanaged personal devices for sensitive corporate data violates basic security governance principles.',
      },
    ],
  },

  // ==========================================
  // DOMAIN 2: INFORMATION RISK MANAGEMENT
  // ==========================================
  {
    id: 'risk-1',
    domain: CismDomain.RiskManagement,
    title: 'The Legacy System Dilemma',
    situation:
      'A critical business application runs on an outdated OS that no longer receives security patches. The business unit refuses to upgrade due to the high cost ($200,000) and potential downtime.',
    choices: [
      {
        id: 'risk-1-a',
        text: 'Force the business unit to shut down the application immediately until it is upgraded.',
        impact: { securityPosture: 10, riskLevel: -10, budget: -200000, executiveBuyIn: -30 },
        rationale:
          'Incorrect. Security must support business operations. Shutting down a critical application without a plan harms the business and severely damages executive buy-in.',
      },
      {
        id: 'risk-1-b',
        text: 'Accept the risk on behalf of the organization since the business unit refuses to pay for the upgrade.',
        impact: { securityPosture: -15, riskLevel: 20, budget: 0, executiveBuyIn: 0 },
        rationale:
          'Incorrect. Information Security Managers do not own the risk; business units or executive management do. You cannot accept the risk on their behalf.',
      },
      {
        id: 'risk-1-c',
        text: 'Perform a formal risk assessment, present the risks to the business unit owner, and require them to formally accept the risk or fund the upgrade.',
        impact: { securityPosture: 5, riskLevel: 0, budget: 0, executiveBuyIn: 10 },
        rationale:
          'Correct. Risk ownership lies with the business. Your job is to ensure risks are identified, assessed, and presented to management so they can make an informed decision.',
      },
      {
        id: 'risk-1-d',
        text: 'Implement compensating controls (e.g., network isolation, strict monitoring) to reduce the risk to an acceptable level.',
        impact: { securityPosture: 15, riskLevel: -15, budget: -20000, executiveBuyIn: 5 },
        rationale:
          'Also a good approach. Implementing compensating controls reduces the risk when direct remediation is not feasible, balancing security and business needs.',
      },
    ],
  },
  {
    id: 'risk-2',
    domain: CismDomain.RiskManagement,
    title: 'Third-Party Cloud Breach',
    situation:
      'A major HR SaaS provider storing employee PII is breached. The provider\'s PR statement claims your tenant was not affected, but dark web monitoring indicates your employee data may be exposed.',
    choices: [
      {
        id: 'risk-2-a',
        text: 'Trust the vendor\'s statement and take no further action to avoid alarming employees unnecessarily.',
        impact: { securityPosture: -15, riskLevel: 25, budget: 0, executiveBuyIn: -10 },
        rationale:
          'Incorrect. Relying solely on a vendor\'s initial PR statement during a crisis is a failure of third-party risk management. Independent verification is required.',
      },
      {
        id: 'risk-2-b',
        text: 'Immediately terminate the contract with the vendor and migrate HR data to an on-premise solution.',
        impact: { securityPosture: 5, riskLevel: -5, budget: -150000, executiveBuyIn: -25 },
        rationale:
          'Incorrect. This is a knee-jerk reaction that severely disrupts business operations and requires massive budget, without fully understanding the actual risk impact.',
      },
      {
        id: 'risk-2-c',
        text: 'Initiate your third-party IR playbook, demand an independent forensic report from the vendor, and prepare internal communications.',
        impact: { securityPosture: 10, riskLevel: -10, budget: -5000, executiveBuyIn: 15 },
        rationale:
          'Correct. This is a structured risk management approach. You must verify the facts, assess the actual risk exposure, and prepare for potential impact.',
      },
      {
        id: 'risk-2-d',
        text: 'Force all employees to immediately change their corporate passwords.',
        impact: { securityPosture: 5, riskLevel: -2, budget: 0, executiveBuyIn: -5 },
        rationale:
          'Incorrect. While potentially useful later, this addresses a symptom without verifying the root exposure, and causes unnecessary business friction.',
      },
    ],
  },
  {
    id: 'risk-3',
    domain: CismDomain.RiskManagement,
    title: 'The Insider Threat Alert',
    situation:
      'An anomaly detection system flags that a senior developer, who recently resigned, has downloaded a massive amount of source code to a local USB drive. They claim it is open-source libraries.',
    choices: [
      {
        id: 'risk-3-a',
        text: 'Have security immediately escort the developer off the premises and involve law enforcement.',
        impact: { securityPosture: 5, riskLevel: -5, budget: -10000, executiveBuyIn: -15 },
        rationale:
          'Incorrect. Escalating to law enforcement based only on an anomaly without investigation is premature and creates legal and reputational risk.',
      },
      {
        id: 'risk-3-b',
        text: 'Confiscate the USB drive, conduct a forensic review of the downloaded files, and involve HR and Legal.',
        impact: { securityPosture: 15, riskLevel: -15, budget: -2000, executiveBuyIn: 10 },
        rationale:
          'Correct. This follows proper risk investigation procedures to determine the actual impact and intent before taking severe action.',
      },
      {
        id: 'risk-3-c',
        text: 'Trust the developer\'s explanation, as they have been a loyal employee, but ask them to delete the files.',
        impact: { securityPosture: -15, riskLevel: 20, budget: 0, executiveBuyIn: -5 },
        rationale:
          'Incorrect. Trust is not a security control. You must verify to properly manage the risk of intellectual property theft.',
      },
      {
        id: 'risk-3-d',
        text: 'Implement a new policy banning all USB drives company-wide immediately.',
        impact: { securityPosture: 10, riskLevel: -5, budget: -5000, executiveBuyIn: -20 },
        rationale:
          'Incorrect. Doing this reactively disrupts the whole company, bypasses change management, and doesn\'t address the specific incident at hand.',
      },
    ],
  },
  {
    id: 'risk-4',
    domain: CismDomain.RiskManagement,
    title: 'BYOD Policy Push',
    situation:
      'To cut costs, the CFO mandates a Bring Your Own Device (BYOD) policy allowing corporate email access from personal phones. There is currently no Mobile Device Management (MDM) solution.',
    choices: [
      {
        id: 'risk-4-a',
        text: 'Refuse to implement the policy until a full MDM solution is purchased and deployed.',
        impact: { securityPosture: 10, riskLevel: -5, budget: 0, executiveBuyIn: -20 },
        rationale:
          'Incorrect. Outright refusal damages executive alignment. A CISM must manage the risk of business decisions, not just block them.',
      },
      {
        id: 'risk-4-b',
        text: 'Implement the policy immediately to realize the cost savings, relying on employees to sign an acceptable use policy.',
        impact: { securityPosture: -20, riskLevel: 25, budget: 0, executiveBuyIn: 5 },
        rationale:
          'Incorrect. A policy without technical enforcement for high-risk access (unmanaged devices) represents unacceptable risk exposure.',
      },
      {
        id: 'risk-4-c',
        text: 'Perform a risk assessment of the mandate, present the risks to the CFO, and propose a phased rollout requiring containerization.',
        impact: { securityPosture: 15, riskLevel: -10, budget: -10000, executiveBuyIn: 15 },
        rationale:
          'Correct. The CISM assesses risk, informs management, and proposes solutions (containerization/MDM) that enable the business while maintaining acceptable risk levels.',
      },
      {
        id: 'risk-4-d',
        text: 'Secretly install tracking software on the personal devices of employees who opt-in to monitor for data exfiltration.',
        impact: { securityPosture: 0, riskLevel: 30, budget: -5000, executiveBuyIn: -30 },
        rationale:
          'Incorrect. This violates privacy laws and ethical standards, creating massive legal, compliance, and reputational risk.',
      },
    ],
  },
  {
    id: 'risk-5',
    domain: CismDomain.RiskManagement,
    title: 'The Unpatched Zero-Day',
    situation:
      'A zero-day vulnerability with public exploit code is announced for your core manufacturing system. The vendor says a patch will take weeks. The system cannot be taken offline without halting production.',
    choices: [
      {
        id: 'risk-5-a',
        text: 'Take the system offline immediately. The risk of compromise outweighs the cost of halted production.',
        impact: { securityPosture: 10, riskLevel: -5, budget: -250000, executiveBuyIn: -30 },
        rationale:
          'Incorrect. Security must align with the business. Halting global production is a massive business impact that likely exceeds the risk. This is a business decision.',
      },
      {
        id: 'risk-5-b',
        text: 'Accept the risk and do nothing, waiting for the vendor to release the official patch.',
        impact: { securityPosture: -25, riskLevel: 35, budget: 0, executiveBuyIn: -5 },
        rationale:
          'Incorrect. Doing nothing in the face of an active zero-day with public exploits is negligence and represents a complete failure of risk management.',
      },
      {
        id: 'risk-5-c',
        text: 'Implement compensating controls such as strict network segmentation and enhanced IDS/IPS monitoring around the system.',
        impact: { securityPosture: 20, riskLevel: -15, budget: -15000, executiveBuyIn: 15 },
        rationale:
          'Correct. When a vulnerability cannot be patched, implementing compensating controls reduces the likelihood or impact of an exploit to an acceptable level.',
      },
      {
        id: 'risk-5-d',
        text: 'Attempt to reverse-engineer the exploit and write a custom patch internally.',
        impact: { securityPosture: -5, riskLevel: 20, budget: -10000, executiveBuyIn: -10 },
        rationale:
          'Incorrect. This is highly risky, may violate vendor warranties, and could inadvertently cause the exact system downtime you are trying to avoid.',
      },
    ],
  },

  // ==========================================
  // DOMAIN 3: PROG. DEV. & MANAGEMENT
  // ==========================================
  {
    id: 'prog-1',
    domain: CismDomain.ProgramManagement,
    title: 'Shadow IT Vendor',
    situation:
      'The Marketing department bypassed procurement and signed a contract with a new cloud analytics vendor, already uploading sensitive customer data.',
    choices: [
      {
        id: 'prog-1-a',
        text: 'Block the vendor\'s IP addresses at the firewall immediately to stop data exfiltration.',
        impact: { securityPosture: 5, riskLevel: -5, budget: 0, executiveBuyIn: -20 },
        rationale:
          'Incorrect. While it stops immediate risk, it disrupts business operations without communication. It is a reactive, operational response rather than programmatic.',
      },
      {
        id: 'prog-1-b',
        text: 'Report the Marketing department to HR for violating the acceptable use policy.',
        impact: { securityPosture: 0, riskLevel: 0, budget: 0, executiveBuyIn: -15 },
        rationale:
          'Incorrect. Punitive measures without process review do not solve the root cause. The focus should be on integrating security into business processes.',
      },
      {
        id: 'prog-1-c',
        text: 'Halt the data transfer, conduct an immediate vendor risk assessment, and review procurement processes to integrate security earlier.',
        impact: { securityPosture: 15, riskLevel: -15, budget: -5000, executiveBuyIn: 10 },
        rationale:
          'Correct. You must assess the risk of the current vendor while also improving the Information Security Program by embedding security reviews into the procurement lifecycle.',
      },
      {
        id: 'prog-1-d',
        text: 'Let them continue but require the vendor to sign a Non-Disclosure Agreement (NDA).',
        impact: { securityPosture: -10, riskLevel: 15, budget: 0, executiveBuyIn: 5 },
        rationale:
          'Incorrect. An NDA does not assess or mitigate the technical and operational risks of sharing sensitive customer data with an unvetted third party.',
      },
    ],
  },
  {
    id: 'prog-2',
    domain: CismDomain.ProgramManagement,
    title: 'Security Awareness Failure',
    situation:
      'A simulated phishing campaign results in a 45% click rate and 30% credential harvest rate across the company. The current annual awareness training is a 60-minute video.',
    choices: [
      {
        id: 'prog-2-a',
        text: 'Fire the employees who clicked the link to set an example and enforce a zero-tolerance policy.',
        impact: { securityPosture: 0, riskLevel: 10, budget: 0, executiveBuyIn: -30 },
        rationale:
          'Incorrect. Punitive measures create a culture of fear where employees hide incidents. It degrades the security culture.',
      },
      {
        id: 'prog-2-b',
        text: 'Mandate that everyone retake the 60-minute video training immediately.',
        impact: { securityPosture: 2, riskLevel: -2, budget: -2000, executiveBuyIn: -10 },
        rationale:
          'Incorrect. If the training didn\'t work the first time, repeating the exact same ineffective method won\'t solve the program deficiency.',
      },
      {
        id: 'prog-2-c',
        text: 'Revamp the awareness program to include frequent, targeted, micro-training sessions and role-based phishing simulations.',
        impact: { securityPosture: 20, riskLevel: -20, budget: -15000, executiveBuyIn: 15 },
        rationale:
          'Correct. Program Development requires continuously improving controls. Targeted, engaging training is far more effective than annual compliance videos.',
      },
      {
        id: 'prog-2-d',
        text: 'Implement stricter email filtering rules and disable external email access for the worst offenders.',
        impact: { securityPosture: 5, riskLevel: -5, budget: 0, executiveBuyIn: -25 },
        rationale:
          'Incorrect. While technical controls are needed, this addresses the symptom rather than the root cause (awareness), and penalizing users hampers business.',
      },
    ],
  },
  {
    id: 'prog-3',
    domain: CismDomain.ProgramManagement,
    title: 'Across-the-Board Budget Cuts',
    situation:
      'Due to an economic downturn, the CFO announces a 20% across-the-board budget cut. You must reduce the security program budget without unacceptably increasing risk.',
    choices: [
      {
        id: 'prog-3-a',
        text: 'Cut the security awareness program and external penetration testing to save money quickly.',
        impact: { securityPosture: -15, riskLevel: 25, budget: 40000, executiveBuyIn: -5 },
        rationale:
          'Incorrect. Awareness and independent testing are critical governance components. Cutting them significantly increases hidden, systemic risks.',
      },
      {
        id: 'prog-3-b',
        text: 'Refuse the budget cut, arguing that security is too critical and any reduction guarantees a breach.',
        impact: { securityPosture: 0, riskLevel: 0, budget: 0, executiveBuyIn: -25 },
        rationale:
          'Incorrect. Security is part of the business and must share economic burdens. Refusal shows a lack of business alignment.',
      },
      {
        id: 'prog-3-c',
        text: 'Review all security tools to identify overlapping capabilities, negotiate with vendors, and consolidate platforms.',
        impact: { securityPosture: 5, riskLevel: 0, budget: 40000, executiveBuyIn: 20 },
        rationale:
          'Correct. Program management involves optimizing resources. Consolidating tools reduces costs while minimizing the degradation of the security posture.',
      },
      {
        id: 'prog-3-d',
        text: 'Lay off 20% of the security staff to meet the budget requirement immediately.',
        impact: { securityPosture: -20, riskLevel: 20, budget: 50000, executiveBuyIn: -10 },
        rationale:
          'Incorrect. While staff reductions happen, optimizing technology and processes should be prioritized first to maintain operational capability.',
      },
    ],
  },
  {
    id: 'prog-4',
    domain: CismDomain.ProgramManagement,
    title: 'Security Architecture Refresh',
    situation:
      'The perimeter VPN is failing to support a newly remote workforce. You propose a Zero Trust architecture, but IT operations resists due to deployment complexity.',
    choices: [
      {
        id: 'prog-4-a',
        text: 'Force the Zero Trust implementation through executive mandate, overriding IT operations.',
        impact: { securityPosture: 5, riskLevel: 5, budget: -30000, executiveBuyIn: -20 },
        rationale:
          'Incorrect. Forcing major architectural changes without IT buy-in leads to poor implementation, operational friction, and ongoing conflict.',
      },
      {
        id: 'prog-4-b',
        text: 'Abandon the Zero Trust initiative and purchase larger VPN appliances to handle the bandwidth.',
        impact: { securityPosture: -5, riskLevel: 10, budget: -50000, executiveBuyIn: -5 },
        rationale:
          'Incorrect. This is a band-aid solution that ignores the fundamental shift in the threat landscape and workforce location requirements.',
      },
      {
        id: 'prog-4-c',
        text: 'Develop a strategic roadmap for Zero Trust, starting with high-value assets, and partner with IT for phased rollout.',
        impact: { securityPosture: 15, riskLevel: -15, budget: -20000, executiveBuyIn: 20 },
        rationale:
          'Correct. Program management requires strategic planning, stakeholder collaboration, and phased implementation to achieve complex architectural shifts.',
      },
      {
        id: 'prog-4-d',
        text: 'Implement Zero Trust only for the security team first to prove it works.',
        impact: { securityPosture: 2, riskLevel: -2, budget: -5000, executiveBuyIn: -5 },
        rationale:
          'Incorrect. While a pilot is good, isolating it to only the security team doesn\'t solve the business problem of remote workforce performance.',
      },
    ],
  },
  {
    id: 'prog-5',
    domain: CismDomain.ProgramManagement,
    title: 'Key Performance Indicators',
    situation:
      'The Board complains that your quarterly security reports (number of malware blocked, firewall rules updated) are "too technical" and provide no real value.',
    choices: [
      {
        id: 'prog-5-a',
        text: 'Educate the Board on technical security concepts so they can better understand the current reports.',
        impact: { securityPosture: 0, riskLevel: 0, budget: 0, executiveBuyIn: -15 },
        rationale:
          'Incorrect. The Board does not need to become technical experts. The CISM must translate technical data into business risk context.',
      },
      {
        id: 'prog-5-b',
        text: 'Stop providing detailed metrics and simply report a "Green/Yellow/Red" status to keep it simple.',
        impact: { securityPosture: -5, riskLevel: 10, budget: 0, executiveBuyIn: -10 },
        rationale:
          'Incorrect. Oversimplification removes the necessary context and justification for security investments and program status tracking.',
      },
      {
        id: 'prog-5-c',
        text: 'Develop Key Goal Indicators (KGIs) and KPIs that map security activities directly to business risk reduction.',
        impact: { securityPosture: 10, riskLevel: -5, budget: -2000, executiveBuyIn: 25 },
        rationale:
          'Correct. Effective Program Management requires metrics that are meaningful to the business, demonstrating value, risk posture, and strategic alignment.',
      },
      {
        id: 'prog-5-d',
        text: 'Hire an external consultant to present the exact same technical metrics, hoping the Board will listen to an outside expert.',
        impact: { securityPosture: 0, riskLevel: 0, budget: -15000, executiveBuyIn: -10 },
        rationale:
          'Incorrect. The issue is the content of the metrics (technical vs. business), not who is delivering them. It\'s a waste of budget.',
      },
    ],
  },

  // ==========================================
  // DOMAIN 4: INCIDENT MANAGEMENT
  // ==========================================
  {
    id: 'inc-1',
    domain: CismDomain.IncidentManagement,
    title: 'The Ransomware Scare',
    situation:
      'The Helpdesk reports three employee workstations are displaying ransom notes. Network shares are currently still accessible. What is your first step?',
    choices: [
      {
        id: 'inc-1-a',
        text: 'Immediately pay the ransom using an emergency cryptocurrency fund to restore business operations quickly.',
        impact: { securityPosture: -20, riskLevel: 25, budget: -50000, executiveBuyIn: -25 },
        rationale:
          'Incorrect. Paying the ransom is rarely the first step, often violates policies/laws, does not guarantee decryption, and encourages future attacks.',
      },
      {
        id: 'inc-1-b',
        text: 'Isolate the affected workstations from the network immediately to prevent lateral movement.',
        impact: { securityPosture: 15, riskLevel: -20, budget: 0, executiveBuyIn: 15 },
        rationale:
          'Correct. The primary goal in the containment phase of Incident Response is to limit the spread of the incident. Isolating infected hosts protects the broader network.',
      },
      {
        id: 'inc-1-c',
        text: 'Format the hard drives of the affected workstations and reinstall the operating systems from backup.',
        impact: { securityPosture: -5, riskLevel: 5, budget: -2000, executiveBuyIn: -5 },
        rationale:
          'Incorrect. While eradication is necessary later, doing this immediately destroys forensic evidence needed for investigation and root cause analysis.',
      },
      {
        id: 'inc-1-d',
        text: 'Notify the CEO and external media about a major data breach.',
        impact: { securityPosture: 0, riskLevel: 0, budget: 0, executiveBuyIn: -20 },
        rationale:
          'Incorrect. You are in the early stages of identification/containment. Premature notification without facts causes unnecessary panic and reputational damage.',
      },
    ],
  },
  {
    id: 'inc-2',
    domain: CismDomain.IncidentManagement,
    title: 'The PR Nightmare',
    situation:
      'A database of customer records is for sale on the dark web. The breach is confirmed. The CEO wants to quietly buy the data back and hide the breach to avoid PR damage.',
    choices: [
      {
        id: 'inc-2-a',
        text: 'Follow the CEO\'s directive. Protecting the company\'s reputation and stock price is the ultimate business objective.',
        impact: { securityPosture: -25, riskLevel: 40, budget: -100000, executiveBuyIn: -10 },
        rationale:
          'Incorrect. Paying criminals and hiding a breach violates ethical standards, most breach notification laws (GDPR/CCPA), and destroys trust if discovered.',
      },
      {
        id: 'inc-2-b',
        text: 'Threaten to resign and go to the press if the CEO does not publicly disclose the breach immediately.',
        impact: { securityPosture: 0, riskLevel: 10, budget: 0, executiveBuyIn: -30 },
        rationale:
          'Incorrect. While ethical, this is combative and unprofessional. The CISM must advise on the legal and regulatory risks to formally guide management decisions.',
      },
      {
        id: 'inc-2-c',
        text: 'Advise the CEO on the severe legal, regulatory, and long-term reputational risks of concealing the breach, and activate the crisis communication plan.',
        impact: { securityPosture: 10, riskLevel: -10, budget: -10000, executiveBuyIn: 15 },
        rationale:
          'Correct. The CISM must provide objective advice on the massive risks of a cover-up and steer the organization toward compliance and transparency.',
      },
      {
        id: 'inc-2-d',
        text: 'Secretly report the breach to the regulatory authorities without telling the CEO.',
        impact: { securityPosture: 0, riskLevel: 20, budget: 0, executiveBuyIn: -40 },
        rationale:
          'Incorrect. The CISM must act within the governance structure of the organization. Going rogue damages internal trust and breaks incident response protocols.',
      },
    ],
  },
  {
    id: 'inc-3',
    domain: CismDomain.IncidentManagement,
    title: 'The DDoS Distraction',
    situation:
      'A massive DDoS attack hits the external website. While the IR team mitigates it, an IDS alert fires for an unusual database query on an internal financial segment.',
    choices: [
      {
        id: 'inc-3-a',
        text: 'Ignore the IDS alert. The DDoS attack is impacting revenue right now and requires 100% of the team\'s attention.',
        impact: { securityPosture: -20, riskLevel: 30, budget: -50000, executiveBuyIn: -15 },
        rationale:
          'Incorrect. Attackers frequently use DDoS as a smokescreen to distract defenders while they exfiltrate data. Ignoring internal alerts is a critical mistake.',
      },
      {
        id: 'inc-3-b',
        text: 'Pull the entire IR team off the DDoS mitigation to investigate the internal database alert, as data exfiltration is a higher risk.',
        impact: { securityPosture: -5, riskLevel: 10, budget: -100000, executiveBuyIn: -20 },
        rationale:
          'Incorrect. Abandoning the DDoS mitigation entirely will cause unacceptable, prolonged business downtime.',
      },
      {
        id: 'inc-3-c',
        text: 'Split resources: Assign the primary team to manage the DDoS while a secondary team investigates the internal database alert.',
        impact: { securityPosture: 15, riskLevel: -20, budget: -10000, executiveBuyIn: 15 },
        rationale:
          'Correct. Effective Incident Management requires handling multiple concurrent events and recognizing common advanced attack patterns like smokescreens.',
      },
      {
        id: 'inc-3-d',
        text: 'Automatically block all internal traffic to the financial segment just in case, while dealing with the DDoS.',
        impact: { securityPosture: -5, riskLevel: 15, budget: -20000, executiveBuyIn: -15 },
        rationale:
          'Incorrect. Indiscriminately blocking internal traffic based on one alert could cause a self-inflicted denial of service on critical financial operations.',
      },
    ],
  },
  {
    id: 'inc-4',
    domain: CismDomain.IncidentManagement,
    title: 'The Forensic Dilemma',
    situation:
      'During a severe malware outbreak, the IT Director orders all infected machines wiped and re-imaged immediately to restore employee productivity.',
    choices: [
      {
        id: 'inc-4-a',
        text: 'Agree with the IT Director. Restoring business operations is the sole primary goal of incident response.',
        impact: { securityPosture: -15, riskLevel: 20, budget: 0, executiveBuyIn: 0 },
        rationale:
          'Incorrect. While recovery is crucial, wiping machines immediately destroys forensic evidence necessary to determine root cause and ensure eradication is complete.',
      },
      {
        id: 'inc-4-b',
        text: 'Stop the re-imaging process and demand a full forensic image of every single machine before any recovery begins.',
        impact: { securityPosture: 10, riskLevel: -5, budget: -50000, executiveBuyIn: -25 },
        rationale:
          'Incorrect. Taking full forensic images of every machine will cause unacceptable delays to business recovery. A balance is needed.',
      },
      {
        id: 'inc-4-c',
        text: 'Isolate a representative sample of infected machines for forensic analysis, and allow IT to wipe and restore the rest.',
        impact: { securityPosture: 15, riskLevel: -10, budget: -5000, executiveBuyIn: 15 },
        rationale:
          'Correct. This balances the critical need for forensic evidence (to determine root cause and scope) with the business need for rapid recovery.',
      },
      {
        id: 'inc-4-d',
        text: 'Allow the re-imaging but install aggressive monitoring tools on the restored machines to catch the malware if it returns.',
        impact: { securityPosture: -5, riskLevel: 10, budget: -10000, executiveBuyIn: -5 },
        rationale:
          'Incorrect. If you don\'t do forensics to find the root cause, aggressive monitoring is just waiting for the inevitable re-infection.',
      },
    ],
  },
  {
    id: 'inc-5',
    domain: CismDomain.IncidentManagement,
    title: 'The Life Safety Incident',
    situation:
      'A cyberattack targets the Industrial Control Systems (ICS) of a chemical plant. The plant manager wants to run systems in "manual override" to meet a production quota.',
    choices: [
      {
        id: 'inc-5-a',
        text: 'Support the plant manager. The business relies on quotas, and manual override is a valid operational fallback.',
        impact: { securityPosture: -30, riskLevel: 50, budget: 0, executiveBuyIn: -10 },
        rationale:
          'Incorrect. In situations involving physical processes, human life safety ALWAYS supersedes production quotas. Operating a compromised system manually is highly dangerous.',
      },
      {
        id: 'inc-5-b',
        text: 'Immediately sever the network connection and initiate a safe shutdown of the chemical process.',
        impact: { securityPosture: 20, riskLevel: -30, budget: -150000, executiveBuyIn: 10 },
        rationale:
          'Correct. In Incident Management, life safety is always the highest priority. When ICS systems are compromised, safe shutdown is required to prevent physical disaster.',
      },
      {
        id: 'inc-5-c',
        text: 'Attempt to patch the ICS systems live while the plant manager runs the process in manual override.',
        impact: { securityPosture: -15, riskLevel: 35, budget: -20000, executiveBuyIn: -20 },
        rationale:
          'Incorrect. Patching live ICS systems is highly risky and could cause the exact physical instability you are trying to avoid.',
      },
      {
        id: 'inc-5-d',
        text: 'Report the plant manager to the CEO for prioritizing quotas over security.',
        impact: { securityPosture: 0, riskLevel: 10, budget: 0, executiveBuyIn: -30 },
        rationale:
          'Incorrect. This focuses on internal politics rather than addressing the immediate, critical safety incident at hand.',
      },
    ],
  },
  // ==========================================
  // EXPANDED SCENARIOS
  // ==========================================
  {
    id: 'gov-6',
    domain: CismDomain.Governance,
    title: 'The AI Adoption Rush',
    situation:
      'The executive team mandates immediate integration of a public Generative AI service into the customer support portal to reduce headcount. There is no AI security policy in place.',
    choices: [
      {
        id: 'gov-6-a',
        text: 'Block the integration outright. Public AI services represent an uncontrollable risk of data leakage.',
        impact: { securityPosture: 10, riskLevel: -5, budget: 0, executiveBuyIn: -25 },
        rationale:
          'Incorrect. While secure, blocking a key business initiative outright without offering alternatives damages executive alignment and ignores the business need for efficiency.',
      },
      {
        id: 'gov-6-b',
        text: 'Allow the integration but force all support staff to sign a waiver accepting personal liability for data leaks.',
        impact: { securityPosture: -10, riskLevel: 25, budget: 0, executiveBuyIn: -15 },
        rationale:
          'Incorrect. Shifting liability to end-users does not constitute a valid governance or risk management strategy. The organization remains legally liable.',
      },
      {
        id: 'gov-6-c',
        text: 'Temporarily pause the integration. Draft an AI usage policy, procure a private enterprise AI tenant, and implement data loss prevention (DLP) controls.',
        impact: { securityPosture: 15, riskLevel: -10, budget: -30000, executiveBuyIn: 15 },
        rationale:
          'Correct. This establishes proper governance (policy), selects a more secure technology model (enterprise tenant), and adds technical controls, balancing risk and business speed.',
      },
      {
        id: 'gov-6-d',
        text: 'Allow the integration immediately to save costs, but monitor the API logs weekly.',
        impact: { securityPosture: -20, riskLevel: 30, budget: 10000, executiveBuyIn: 5 },
        rationale:
          'Incorrect. Weekly log review is a reactive, weak control that will not prevent the immediate leakage of sensitive customer data to a public model.',
      },
    ],
  },
  {
    id: 'risk-6',
    domain: CismDomain.RiskManagement,
    title: 'The Uncooperative Subsidiary',
    situation:
      'A highly profitable international subsidiary refuses to run the corporate vulnerability scanner, claiming it degrades their custom legacy applications and harms revenue.',
    choices: [
      {
        id: 'risk-6-a',
        text: 'Run the scanner anyway during their peak business hours to force compliance and prove authority.',
        impact: { securityPosture: 5, riskLevel: 5, budget: -50000, executiveBuyIn: -35 },
        rationale:
          'Incorrect. Intentionally degrading revenue-generating applications is actively harming the business and violates the core tenet of security supporting business operations.',
      },
      {
        id: 'risk-6-b',
        text: 'Collaborate with the subsidiary to define a dedicated low-impact scanning window and deploy agent-based scanning where possible.',
        impact: { securityPosture: 15, riskLevel: -15, budget: -10000, executiveBuyIn: 20 },
        rationale:
          'Correct. Risk management requires collaboration. Modifying operational tactics (timing, technology) to gather risk data without disrupting the business is the optimal approach.',
      },
      {
        id: 'risk-6-c',
        text: 'Exempt them from the scanning policy completely since they are highly profitable.',
        impact: { securityPosture: -25, riskLevel: 30, budget: 0, executiveBuyIn: 5 },
        rationale:
          'Incorrect. Profitability does not negate risk. Creating unmanaged blind spots in the enterprise environment is unacceptable risk management.',
      },
      {
        id: 'risk-6-d',
        text: 'Require the subsidiary to hire a local third-party to do the scanning instead.',
        impact: { securityPosture: 5, riskLevel: 0, budget: -25000, executiveBuyIn: -10 },
        rationale:
          'Incorrect. While it gets the scan done, it duplicates costs and fragments the centralized risk management visibility.',
      },
    ],
  },
  {
    id: 'prog-6',
    domain: CismDomain.ProgramManagement,
    title: 'The Outdated Legacy Core',
    situation:
      'A core banking application running on a 20-year-old mainframe can no longer receive security patches. Rewriting it will take 3 years and $50M.',
    choices: [
      {
        id: 'prog-6-a',
        text: 'Immediately shut down the mainframe. Unpatched systems cannot remain on the network.',
        impact: { securityPosture: 20, riskLevel: -20, budget: 0, executiveBuyIn: -100 },
        rationale:
          'Incorrect. Shutting down a core banking system destroys the business. Security must enable the business, not kill it.'
      },
      {
        id: 'prog-6-b',
        text: 'Implement strong compensating controls: isolate the mainframe in a heavily monitored network segment while the rewrite begins.',
        impact: { securityPosture: 15, riskLevel: -15, budget: -50000, executiveBuyIn: 15 },
        rationale:
          'Correct. When primary controls (patching) fail, compensating controls (isolation/monitoring) must be used to manage risk to an acceptable level.'
      },
      {
        id: 'prog-6-c',
        text: 'Accept the risk permanently since the rewrite is too expensive.',
        impact: { securityPosture: -30, riskLevel: 40, budget: 0, executiveBuyIn: -5 },
        rationale:
          'Incorrect. Accepting a critical, worsening risk on a core system permanently is poor program management.'
      },
      {
        id: 'prog-6-d',
        text: 'Purchase an expensive "virtual patching" appliance and declare the risk solved.',
        impact: { securityPosture: 5, riskLevel: 5, budget: -150000, executiveBuyIn: -10 },
        rationale:
          'Incorrect. Virtual patching is a stopgap, not a permanent solution for a deprecated 20-year-old core system.'
      }
    ]
  },
  {
    id: 'inc-6',
    domain: CismDomain.IncidentManagement,
    title: 'Ransomware in the Cloud',
    situation:
      'Your cloud-hosted CRM database has been encrypted by ransomware. The attackers demand $1M. You have encrypted backups, but restoring them will take 48 hours of downtime.',
    choices: [
      {
        id: 'inc-6-a',
        text: 'Pay the ransom immediately to minimize downtime and avoid public embarrassment.',
        impact: { securityPosture: -20, riskLevel: 30, budget: -1000000, executiveBuyIn: -20 },
        rationale:
          'Incorrect. Paying the ransom does not guarantee recovery, encourages future attacks, and is generally against best practices and potentially illegal.'
      },
      {
        id: 'inc-6-b',
        text: 'Initiate the Incident Response Plan, isolate the cloud environment, and begin the 48-hour restoration process from verified backups.',
        impact: { securityPosture: 10, riskLevel: -10, budget: -20000, executiveBuyIn: 10 },
        rationale:
          'Correct. Following the IRP and using verified backups is the standard, reliable method for recovering from ransomware without funding criminal enterprises.'
      },
      {
        id: 'inc-6-c',
        text: 'Quietly wipe the cloud environment and start from scratch without telling customers their data is temporarily gone.',
        impact: { securityPosture: -10, riskLevel: 50, budget: 0, executiveBuyIn: -50 },
        rationale:
          'Incorrect. Failing to communicate during an incident damages trust and likely violates regulatory notification requirements.'
      },
      {
        id: 'inc-6-d',
        text: 'Hack the attackers back to retrieve the decryption keys.',
        impact: { securityPosture: -30, riskLevel: 80, budget: -50000, executiveBuyIn: -40 },
        rationale:
          'Incorrect. "Hack back" is illegal in most jurisdictions, highly risky, and outside the scope of professional incident management.'
      }
    ]
  }
];
