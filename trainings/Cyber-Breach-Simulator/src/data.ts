export const gameSchema = {
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Cyber Breach Simulator - Game Schema",
  "type": "object",
  "properties": {
    "gameMetadata": {
      "type": "object",
      "properties": {
        "title": { "type": "string" },
        "description": { "type": "string" },
        "initialStats": {
          "type": "object",
          "properties": {
            "budget": { "type": "number" },
            "riskLevel": { "type": "number" },
            "complianceScore": { "type": "number" }
          },
          "required": ["budget", "riskLevel", "complianceScore"]
        }
      },
      "required": ["title", "description", "initialStats"]
    },
    "domains": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "id": { "type": "string" },
          "name": { 
            "type": "string",
            "enum": [
              "IT Risk Identification",
              "IT Risk Assessment",
              "Risk Response and Mitigation",
              "Risk and Control Monitoring and Reporting"
            ]
          },
          "description": { "type": "string" },
          "scenarios": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": { "type": "string" },
                "title": { "type": "string" },
                "description": { "type": "string" },
                "choices": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "id": { "type": "string" },
                      "text": { "type": "string" },
                      "consequences": {
                        "type": "object",
                        "properties": {
                          "budget": { "type": "number" },
                          "riskLevel": { "type": "number" },
                          "complianceScore": { "type": "number" }
                        },
                        "required": ["budget", "riskLevel", "complianceScore"]
                      },
                      "feedback": { "type": "string" }
                    },
                    "required": ["id", "text", "consequences", "feedback"]
                  }
                }
              },
              "required": ["id", "title", "description", "choices"]
            }
          }
        },
        "required": ["id", "name", "description", "scenarios"]
      }
    }
  },
  "required": ["gameMetadata", "domains"]
};

export const gameDataExample = {
  "gameMetadata": {
    "title": "Cyber Breach Simulator",
    "description": "A serious game navigating IT Risk and Compliance challenges.",
    "initialStats": {
      "budget": 1000000,
      "riskLevel": 50,
      "complianceScore": 70
    }
  },
  "domains": [
    {
      "id": "domain-1",
      "name": "IT Risk Identification",
      "description": "Recognize potential IT risks and vulnerabilities before they impact the organization.",
      "scenarios": [
        {
          "id": "scenario-1-1",
          "title": "Shadow IT: Unauthorized AI Coding Assistants",
          "description": "A routine firewall log review reveals that several senior developers are using an unauthorized, unvetted AI coding assistant. The tool requires sending proprietary source code to external servers to generate suggestions, violating the data classification policy.",
          "expertTip": "Zero Trust framework defines risk identification as finding, recognizing, and describing risks. The first step is always logging the risk in a formal register to ensure visibility before taking action.",
          "tags": ["Shadow IT", "Data Privacy", "Vendor Risk"],
          "choices": [
            {
              "id": "choice-1-1-bad",
              "text": "Ignore the usage to maintain developer velocity. They are senior staff and know what they are doing.",
              "consequences": {
                "budget": 0,
                "riskLevel": 25,
                "complianceScore": -20
              },
              "feedback": "Incorrect. Ignoring unauthorized data exfiltration compromises intellectual property and violates corporate data handling policies. Identifying and registering the risk is mandatory.",
              "unlocksSideQuestId": "sq-data-breach"
            },
            {
              "id": "choice-1-1-flawed",
              "text": "Immediately block all AI tools at the network level and purchase expensive, enterprise-grade AI licenses for the entire engineering department.",
              "consequences": {
                "budget": -150000,
                "riskLevel": -10,
                "complianceScore": 10
              },
              "feedback": "Flawed. While secure, this is an expensive overreaction. You have transferred the risk but skipped proper needs identification and spent a massive budget without a business case."
            },
            {
              "id": "choice-1-1-optimal",
              "text": "Log the risk in the IT risk register, temporarily block the unauthorized tool, and collaborate with engineering leadership to evaluate and procure a secure, approved alternative.",
              "consequences": {
                "budget": -15000,
                "riskLevel": -20,
                "complianceScore": 15
              },
              "feedback": "Best Practice. You correctly identified the risk, applied a temporary mitigating control, and engaged the business to align IT risk management with operational needs.",
              "unlocksSideQuestId": "sq-ai-incident"
            }
          ]
        },
        {
          "id": "scenario-1-2",
          "title": "End-of-Life Core Banking System",
          "description": "The enterprise architecture team reports that the legacy mainframe hosting the core banking application is two years past its end-of-life (EOL). It no longer receives security patches, and the planned migration to the cloud has been delayed by 18 months.",
          "expertTip": "When patching is no longer possible (like with EOL systems), implementing compensating controls (e.g. strict network segmentation) is the standard Zero Trust approach to reduce risk to acceptable levels.",
          "tags": ["Legacy Systems", "Architecture", "Vulnerability Management"],
          "choices": [
            {
              "id": "choice-1-2-optimal",
              "text": "Document the EOL status as a critical vulnerability in the risk register, implement compensating controls like network isolation, and escalate to the risk steering committee.",
              "consequences": {
                "budget": -25000,
                "riskLevel": -15,
                "complianceScore": 20
              },
              "feedback": "Best Practice. Running EOL systems is highly risky. You accurately identified the systemic risk, applied compensating controls, and ensured proper governance visibility."
            },
            {
              "id": "choice-1-2-flawed",
              "text": "Sign a highly expensive custom extended support contract with a specialized third-party vendor while delaying the cloud migration indefinitely.",
              "consequences": {
                "budget": -250000,
                "riskLevel": -5,
                "complianceScore": 5
              },
              "feedback": "Flawed. This transfers the immediate patching risk but at an unsustainable cost, failing to address the underlying architectural and strategic risk."
            },
            {
              "id": "choice-1-2-bad",
              "text": "Accept the risk. The mainframe has been stable for 20 years, and the migration is too complex to push right now.",
              "consequences": {
                "budget": 0,
                "riskLevel": 35,
                "complianceScore": -30
              },
              "feedback": "Incorrect. Relying on past stability for unpatched, EOL critical systems violates major compliance frameworks and exposes the organization to severe operational risk."
            }
          ]
        },
        {
          "id": "scenario-1-3",
          "title": "Unmanaged IoT Devices on Corporate Network",
          "description": "During a network discovery scan, the IT security team identifies hundreds of unmanaged smart HVAC and lighting controllers installed by Facilities Management. These devices are connected directly to the main corporate network.",
          "expertTip": "Continuous asset discovery is foundational to IT risk identification. You cannot protect what you do not know exists. IoT devices often lack intrinsic security controls, making network segmentation a primary defense.",
          "tags": ["IoT", "Network Security", "Asset Management"],
          "choices": [
            {
              "id": "choice-1-3-bad",
              "text": "Do nothing. Facilities Management owns the project and the budget, so IT shouldn't interfere.",
              "consequences": {
                "budget": 0,
                "riskLevel": 20,
                "complianceScore": -15
              },
              "feedback": "Incorrect. Failure to identify an expanded attack surface. IoT devices often have weak security and can be exploited to pivot into the corporate network."
            },
            {
              "id": "choice-1-3-optimal",
              "text": "Identify the network boundary risk, update the asset inventory, and mandate migrating all IoT devices to a strictly segmented VLAN with limited access.",
              "consequences": {
                "budget": -10000,
                "riskLevel": -25,
                "complianceScore": 15
              },
              "feedback": "Best Practice. You correctly identified the new asset class, logged the vulnerability, and applied network segmentation—a standard architectural control."
            },
            {
              "id": "choice-1-3-flawed",
              "text": "Rip and replace all smart devices with traditional analog systems, citing immediate violations of the corporate network security policy.",
              "consequences": {
                "budget": -80000,
                "riskLevel": -10,
                "complianceScore": 5
              },
              "feedback": "Flawed. While secure, this is a heavy-handed approach that actively harms business efficiency, destroys the Facilities budget, and ignores the principle of business enablement."
            }
          ]
        }
      ]
    },
    {
      "id": "domain-2",
      "name": "IT Risk Assessment",
      "description": "Analyze and evaluate IT risk to determine the likelihood and impact on business objectives to enable risk-based decision making.",
      "scenarios": [
        {
          "id": "scenario-2-1",
          "title": "Public S3 Bucket Misconfiguration",
          "description": "An automated vulnerability scan alerts you that an AWS S3 bucket containing PII of European customers has been publicly readable for an unknown period. There is no immediate confirmation of a data breach.",
          "expertTip": "Risk assessment involves determining both likelihood and impact. Without confirming exfiltration, you have a vulnerability and a threat, but the actual impact of a breach hasn't been established. Investigate before escalating externally.",
          "tags": ["Cloud Security", "Data Privacy", "Vulnerability Management"],
          "choices": [
            {
              "id": "choice-2-1-flawed",
              "text": "Immediately issue a public press release and notify all customers and GDPR regulators of a massive data breach to stay ahead of the news.",
              "consequences": {
                "budget": -60000,
                "riskLevel": 10,
                "complianceScore": 5
              },
              "feedback": "Flawed. Premature notification without a proper impact assessment causes unnecessary reputational damage, legal costs, and panic. You must assess the facts first."
            },
            {
              "id": "choice-2-1-bad",
              "text": "Quietly change the bucket permissions to private and close the ticket to avoid panic and regulatory fines.",
              "consequences": {
                "budget": 0,
                "riskLevel": 40,
                "complianceScore": -50
              },
              "feedback": "Incorrect. Covering up a potential exposure without an assessment violates incident response protocols and legal requirements. If data was exfiltrated, the cover-up will multiply the penalties."
            },
            {
              "id": "choice-2-1-optimal",
              "text": "Secure the bucket immediately, initiate a forensic assessment of access logs to determine if exfiltration occurred, and prepare an impact analysis for the legal team.",
              "consequences": {
                "budget": -20000,
                "riskLevel": -30,
                "complianceScore": 25
              },
              "feedback": "Best Practice. You contained the threat and properly assessed the actual impact (likelihood x magnitude) before declaring a breach, following Zero Trust assessment methodologies."
            }
          ]
        },
        {
          "id": "scenario-2-2",
          "title": "Third-Party Vendor Ransomware Attack",
          "description": "A critical third-party vendor that processes the company's payroll reports they have suffered a ransomware attack. They claim your data is encrypted but not stolen, but their systems are completely down.",
          "expertTip": "Third-party risk management requires evaluating how external incidents affect your internal business objectives. Zero Trust emphasizes activating BCPs to ensure operational resilience even when vendors fail.",
          "tags": ["Vendor Management", "Ransomware", "Business Continuity"],
          "conditionalBranches": [
            {
              "requiredChoiceId": "choice-2-2-flawed",
              "nextScenarioId": "alt-ransomware-investigation"
            }
          ],
          "choices": [
            {
              "id": "choice-2-2-optimal",
              "text": "Activate the vendor risk assessment playbook, request their Indicators of Compromise (IOCs) to check internal systems, and evaluate Business Continuity Plan (BCP) alternatives.",
              "consequences": {
                "budget": -15000,
                "riskLevel": -25,
                "complianceScore": 20
              },
              "feedback": "Best Practice. You proactively assessed the downstream impact of the third-party risk on your internal operations and correctly engaged continuity planning."
            },
            {
              "id": "choice-2-2-bad",
              "text": "Wait for the vendor to recover their systems. It is their infrastructure and their problem to solve.",
              "consequences": {
                "budget": 0,
                "riskLevel": 35,
                "complianceScore": -25
              },
              "feedback": "Incorrect. Failing to assess how third-party downtime impacts your own business objectives (like paying employees) is a critical oversight in IT Risk Assessment."
            },
            {
              "id": "choice-2-2-flawed",
              "text": "Terminate the vendor contract immediately and attempt to process all enterprise payroll manually in-house using spreadsheets.",
              "consequences": {
                "budget": -100000,
                "riskLevel": 20,
                "complianceScore": -10
              },
              "feedback": "Flawed. This is a knee-jerk reaction. Manual payroll at an enterprise scale is highly error-prone, incredibly expensive, and introduces massive new operational and compliance risks."
            }
          ]
        }
      ]
    },
    {
      "id": "domain-3",
      "name": "Risk Response and Mitigation",
      "description": "Ensure that risk responses and mitigation strategies are aligned with business objectives and risk appetite.",
      "scenarios": [
        {
          "id": "scenario-3-1",
          "title": "Zero-Day Vulnerability in Web Framework",
          "description": "A critical zero-day vulnerability is announced for the web framework powering your main e-commerce site. An exploit is active in the wild, but the vendor's patch will take 48 hours to release.",
          "expertTip": "Risk mitigation aims to reduce the likelihood and/or impact of a risk. WAF rules act as compensating controls, temporarily mitigating the risk until a permanent fix (patching) can be applied.",
          "tags": ["Vulnerability Management", "Incident Response"],
          "choices": [
            {
              "id": "choice-3-1-optimal",
              "text": "Deploy a Web Application Firewall (WAF) rule to block exploit signatures as a compensating control until the patch is available.",
              "consequences": {
                "budget": -5000,
                "riskLevel": -25,
                "complianceScore": 15
              },
              "feedback": "Best Practice. You successfully applied a temporary mitigating control (compensating control) that balances security with the business need to keep the site online."
            },
            {
              "id": "choice-3-1-bad",
              "text": "Do nothing and wait for the official vendor patch, since applying unofficial fixes could void support warranties.",
              "consequences": {
                "budget": 0,
                "riskLevel": 35,
                "complianceScore": -20
              },
              "feedback": "Incorrect. Waiting without a compensating control while an active exploit is in the wild exposes the organization to immediate and severe risk."
            },
            {
              "id": "choice-3-1-flawed",
              "text": "Take the entire e-commerce site offline for 48 hours to guarantee security until the patch is applied.",
              "consequences": {
                "budget": -200000,
                "riskLevel": -10,
                "complianceScore": -5
              },
              "feedback": "Flawed. While technically secure, this risk response causes massive business disruption and lost revenue, failing to balance risk mitigation with business objectives."
            }
          ]
        },
        {
          "id": "scenario-3-2",
          "title": "Selecting a Mitigation Strategy for Data Center Outages",
          "description": "A risk assessment reveals that your primary data center's single-homed internet connection poses an unacceptable risk of prolonged downtime. You must select a response strategy.",
          "expertTip": "Zero Trust framework defines four main risk responses: Avoidance, Acceptance, Transfer (Sharing), and Mitigation. Insurance is Transfer. Redundancy is Mitigation. Ensure your response aligns with the type of risk faced.",
          "tags": ["Architecture", "Risk Mitigation"],
          "choices": [
            {
              "id": "choice-3-2-optimal",
              "text": "Implement a secondary, redundant ISP connection and configure automated failover (Risk Mitigation).",
              "consequences": {
                "budget": -35000,
                "riskLevel": -30,
                "complianceScore": 15
              },
              "feedback": "Best Practice. You chose a proactive risk mitigation strategy that directly addresses the operational risk and ensures business continuity."
            },
            {
              "id": "choice-3-2-flawed",
              "text": "Purchase a massive cyber insurance policy covering business interruption due to ISP failure (Risk Transfer), but keep the single ISP.",
              "consequences": {
                "budget": -75000,
                "riskLevel": -5,
                "complianceScore": 5
              },
              "feedback": "Flawed. Insurance transfers financial risk but doesn't solve the operational risk of your customers being unable to reach you, leading to reputational damage."
            },
            {
              "id": "choice-3-2-bad",
              "text": "Formally document the risk but take no action because data center outages are rare (Risk Acceptance).",
              "consequences": {
                "budget": 0,
                "riskLevel": 30,
                "complianceScore": -15
              },
              "feedback": "Incorrect. Accepting a risk that exceeds the organization's stated risk appetite without executive sign-off is a failure of risk governance."
            }
          ]
        },
        {
          "id": "scenario-3-3",
          "title": "Cloud Migration Data Sovereignty",
          "description": "The business wants to migrate a customer database to a public cloud region located in a foreign country to save 40% on infrastructure costs. The legal department flags that this violates national data sovereignty laws.",
          "expertTip": "Risk avoidance involves exiting the activities that give rise to the risk. When a risk involves breaking legal or regulatory statutes, avoidance is often the only permissible strategy.",
          "tags": ["Cloud Security", "Compliance", "Data Privacy"],
          "conditionalBranches": [
            {
              "requiredChoiceId": "choice-3-3-bad",
              "nextScenarioId": "alt-regulator-audit"
            }
          ],
          "choices": [
            {
              "id": "choice-3-3-optimal",
              "text": "Veto the migration to the foreign region (Risk Avoidance) and mandate using a more expensive domestic cloud region to ensure compliance.",
              "consequences": {
                "budget": -50000,
                "riskLevel": -20,
                "complianceScore": 30
              },
              "feedback": "Best Practice. When risk involves breaking the law or severe regulatory non-compliance, risk avoidance is typically the only viable risk response."
            },
            {
              "id": "choice-3-3-flawed",
              "text": "Encrypt the data before sending it to the foreign region, assuming encryption nullifies data sovereignty requirements (Risk Mitigation).",
              "consequences": {
                "budget": -15000,
                "riskLevel": 20,
                "complianceScore": -25
              },
              "feedback": "Flawed. Encryption is a good control, but it does not automatically bypass legal restrictions on the physical location of PII."
            },
            {
              "id": "choice-3-3-bad",
              "text": "Proceed with the migration to achieve the cost savings, keeping quiet about the compliance issues (Risk Acceptance).",
              "consequences": {
                "budget": 0,
                "riskLevel": 40,
                "complianceScore": -40
              },
              "feedback": "Incorrect. You cannot 'accept' a risk that involves breaking the law. This action exposes the company to massive fines and executive liability."
            }
          ]
        }
      ]
    },
    {
      "id": "domain-4",
      "name": "Risk and Control Monitoring and Reporting",
      "description": "Monitor and report on IT risk and controls to relevant stakeholders to ensure the continued efficiency and effectiveness of the IT risk management strategy.",
      "scenarios": [
        {
          "id": "scenario-4-1",
          "title": "Designing Key Risk Indicators (KRIs) for Cloud Sprawl",
          "description": "Cloud spending and unsanctioned asset provisioning are growing rapidly. The Risk Committee asks you to design a KRI to provide an early warning of increasing cloud risk.",
          "expertTip": "A KRI (Key Risk Indicator) predicts future adverse events (leading indicator), whereas a KPI (Key Performance Indicator) measures past performance (lagging indicator). Effective risk monitoring relies on strong KRIs.",
          "tags": ["Risk Metrics", "Cloud Security"],
          "choices": [
            {
              "id": "choice-4-1-optimal",
              "text": "Implement a KRI tracking the 'Number of cloud instances provisioned outside the automated CI/CD pipeline per week.'",
              "consequences": {
                "budget": -5000,
                "riskLevel": -20,
                "complianceScore": 15
              },
              "feedback": "Best Practice. This is a leading KRI that indicates a breakdown in provisioning controls before a major incident or budget overrun occurs."
            },
            {
              "id": "choice-4-1-flawed",
              "text": "Implement a KRI tracking the 'Total monthly cloud infrastructure bill.'",
              "consequences": {
                "budget": -1000,
                "riskLevel": -5,
                "complianceScore": 5
              },
              "feedback": "Flawed. This is a Key Performance Indicator (KPI) or a lagging indicator. It tells you there is a problem after the money is spent, not before the risk materializes."
            },
            {
              "id": "choice-4-1-bad",
              "text": "Create a monthly manual survey asking developers if they are following cloud policies.",
              "consequences": {
                "budget": -500,
                "riskLevel": 15,
                "complianceScore": -10
              },
              "feedback": "Incorrect. Manual surveys are subjective, slow, and easily manipulated, rendering them ineffective as continuous monitoring controls."
            }
          ]
        },
        {
          "id": "scenario-4-2",
          "title": "SOC 2 Control Audit Failure",
          "description": "During an internal audit preparation, you discover that the control requiring quarterly access reviews for the financial system has not been performed for the last 9 months. The external SOC 2 audit starts next week.",
          "expertTip": "Honesty and transparency are core to Zero Trust professional ethics. Falsifying logs destroys trust and undermines the entire risk management framework. Documenting failures and remediation plans is the correct approach.",
          "tags": ["Compliance", "Audit", "Ethics"],
          "choices": [
            {
              "id": "choice-4-2-optimal",
              "text": "Immediately report the control failure to management, initiate an emergency access review, and document the gap and remediation plan for the external auditors.",
              "consequences": {
                "budget": -10000,
                "riskLevel": -15,
                "complianceScore": 20
              },
              "feedback": "Best Practice. Transparency is crucial in monitoring and reporting. Documenting the failure and showing a remediation plan demonstrates mature control governance."
            },
            {
              "id": "choice-4-2-bad",
              "text": "Have the system administrators backdate the access review logs to make it look like they were performed on time over the last 9 months.",
              "consequences": {
                "budget": 0,
                "riskLevel": 40,
                "complianceScore": -50
              },
              "feedback": "Incorrect. Falsifying audit logs is unethical, illegal in many contexts, and destroys the integrity of the entire risk monitoring program."
            },
            {
              "id": "choice-4-2-flawed",
              "text": "Delay the external SOC 2 audit by 6 months so you can build up a history of successful access reviews.",
              "consequences": {
                "budget": -150000,
                "riskLevel": 10,
                "complianceScore": -5
              },
              "feedback": "Flawed. While truthful, delaying the audit could cost the company major contracts that require a current SOC 2 report. It's better to accept an exception on the report with a clear remediation plan."
            }
          ]
        }
      ]
    }
  ],
  upgrades: [
    {
      id: "upgrade-1",
      name: "Automated Compliance Tooling",
      description: "Increase all compliance gains by 15% and reduce compliance penalties by 10%.",
      cost: 150000,
      effect: {
        complianceMultiplier: 1.15
      },
      icon: "ShieldCheck"
    },
    {
      id: "upgrade-2",
      name: "Cyber Insurance Policy",
      description: "Transfers financial risk. All future scenario costs are reduced by 20%.",
      cost: 250000,
      effect: {
        budgetMultiplier: 0.8
      },
      icon: "Briefcase"
    },
    {
      id: "upgrade-3",
      name: "Zero Trust Architecture",
      description: "Significantly reduces impact of security incidents. Risk exposure increases are 25% lower.",
      cost: 400000,
      effect: {
        riskMultiplier: 0.75
      },
      icon: "ShieldAlert"
    }
  ],
  randomEvents: [
    {
      id: "event-1",
      title: "Surprise Regulatory Audit",
      description: "External regulators arrive unannounced to review your data privacy controls.",
      type: "negative",
      consequences: {
        budget: -50000,
        riskLevel: 5,
        complianceScore: -5
      }
    },
    {
      id: "event-2",
      title: "Successful Phishing Test",
      description: "Your latest company-wide phishing simulation resulted in a 0% click rate!",
      type: "positive",
      consequences: {
        budget: 0,
        riskLevel: -5,
        complianceScore: 5
      }
    },
    {
      id: "event-3",
      title: "Vendor Contract Renegotiated",
      description: "Procurement managed to save money on your core SIEM vendor.",
      type: "positive",
      consequences: {
        budget: 100000,
        riskLevel: 0,
        complianceScore: 0
      }
    },
    {
      id: "event-4",
      title: "New Data Privacy Law Passed",
      description: "A new regional data privacy law requires immediate changes to data handling.",
      type: "negative",
      consequences: {
        budget: -75000,
        riskLevel: 10,
        complianceScore: -10
      }
    }
  ],
  "sideQuests": [
    {
      "id": "sq-ai-incident",
      "title": "Side Quest: AI Vendor Evaluation",
      "description": "Following the unauthorized AI assistant incident, the business is demanding a formal AI vendor evaluation process to safely adopt generative AI.",
      "expertTip": "Third-party risk management is critical when onboarding new technologies. Evaluate the vendor's security posture and data handling practices.",
      "tags": ["Vendor Management", "AI Security", "Compliance"],
      "choices": [
        {
          "id": "sq-ai-1",
          "text": "Draft a lightweight Vendor Risk Assessment (VRA) focused on data privacy and approve the vendor conditionally.",
          "consequences": {
            "budget": -10000,
            "riskLevel": -10,
            "complianceScore": 10
          },
          "feedback": "Good choice. You balanced speed with risk management, allowing the business to use the tool securely."
        },
        {
          "id": "sq-ai-2",
          "text": "Refuse to evaluate any AI vendors until the industry matures, citing unmanageable risks.",
          "consequences": {
            "budget": 0,
            "riskLevel": 10,
            "complianceScore": 0
          },
          "feedback": "Poor choice. The business will likely bypass IT (Shadow IT) again. You must enable the business securely, not block it entirely."
        }
      ]
    },
    {
      "id": "sq-data-breach",
      "title": "Side Quest: Source Code Leak Investigation",
      "description": "Because you ignored the unauthorized AI tool usage, proprietary source code was leaked in the AI provider's public training dataset.",
      "expertTip": "Incident response requires rapid containment and communication. Legal and PR must be involved immediately.",
      "tags": ["Incident Response", "Data Leak", "Legal"],
      "choices": [
        {
          "id": "sq-db-1",
          "text": "Engage incident response, legal, and PR to manage the fallout and issue takedown requests.",
          "consequences": {
            "budget": -100000,
            "riskLevel": -5,
            "complianceScore": 5
          },
          "feedback": "Correct damage control. The financial hit is massive, but it's the right way to handle the incident."
        },
        {
          "id": "sq-db-2",
          "text": "Try to quietly change the code and hope no one notices the leaked data.",
          "consequences": {
            "budget": 0,
            "riskLevel": 30,
            "complianceScore": -30
          },
          "feedback": "Catastrophic failure. Hiding a data breach violates numerous regulations and exacerbates the risk."
        }
      ]
    }
  ],
  "alternateScenarios": [
    {
      "id": "alt-ransomware-investigation",
      "title": "Alternate Path: Ransomware Investigation",
      "description": "Because you previously activated the BCP but fired the vendor instead of helping them recover, you must now urgently audit the replacement vendor while managing the internal fallout.",
      "expertTip": "Rapid vendor switching introduces new risks. A thorough security assessment of the new vendor is mandatory, even in an emergency.",
      "tags": ["Vendor Management", "Audit", "Crisis Management"],
      "choices": [
        {
          "id": "alt-ran-1-optimal",
          "text": "Conduct an emergency, accelerated risk assessment on the new vendor, focusing on their backup and ransomware defenses.",
          "consequences": {
            "budget": -30000,
            "riskLevel": -15,
            "complianceScore": 10
          },
          "feedback": "Correct. You balanced the need for speed with the necessity of due diligence."
        },
        {
          "id": "alt-ran-1-bad",
          "text": "Skip the audit to get payroll running immediately. We can't afford another delay.",
          "consequences": {
            "budget": 0,
            "riskLevel": 30,
            "complianceScore": -20
          },
          "feedback": "Incorrect. Bypassing security reviews during an emergency often leads to compounding failures."
        }
      ]
    },
    {
      "id": "alt-regulator-audit",
      "title": "Alternate Path: Surprise Regulator Audit",
      "description": "Because you tried to quietly migrate data to a foreign region despite legal warnings, a national data regulator has launched a surprise audit of your infrastructure.",
      "expertTip": "Attempting to hide compliance failures often triggers the most aggressive regulatory responses. Transparency is crucial.",
      "tags": ["Audit", "Compliance", "Legal"],
      "choices": [
        {
          "id": "alt-reg-1-optimal",
          "text": "Cooperate fully, provide all requested architecture diagrams, and immediately begin repatriating the data to the domestic region.",
          "consequences": {
            "budget": -150000,
            "riskLevel": -10,
            "complianceScore": 15
          },
          "feedback": "Correct. Full cooperation and immediate remediation is the only way to minimize the massive impending fines."
        },
        {
          "id": "alt-reg-1-bad",
          "text": "Attempt to stall the auditors while hastily migrating the data back in secret to cover your tracks.",
          "consequences": {
            "budget": -50000,
            "riskLevel": 50,
            "complianceScore": -50
          },
          "feedback": "Catastrophic. Obstructing an audit and destroying evidence will likely lead to criminal charges."
        }
      ]
    }
  ]
};
