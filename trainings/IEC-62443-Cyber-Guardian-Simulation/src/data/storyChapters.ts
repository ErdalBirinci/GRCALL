import { Chapter } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 'ch1-breach',
    title: 'CHAPTER 1: THE BREACH AT HYDROTITAN',
    subtitle: 'IEC 62443-1-1 Concepts, Purdue Model vs 62443, and the IT/OT Divide',
    estimatedTimeMinutes: 7,
    partReference: ['1-1'],
    coverSummary: 'A sudden chemical dosing spike threatens Titan Water Treatment Plant. Agent Maya Vance arrives to investigate how IT malware breached Level 1 PLC controllers.',
    badgeName: 'Purdue & Zone Pioneer',
    panels: [
      {
        id: 'c1_p1',
        location: 'Titan Central Operations Room - 02:14 AM',
        bgTone: 'danger',
        actionSound: 'BZZZT! ALARM TRIGGERED!',
        illustrationType: 'scada-screen',
        speakerId: 'kenji',
        speakerName: 'Chief Engineer Kenji',
        speechBubble: 'Maya! The automated chlorine dosing pumps on Line B are racing at 300% capacity! If this water reaches the municipal main, thousands could be affected!',
        caption: '02:14 AM - Emergency alarms blare across the SCADA control panels as pressure gauges spike into the red zone.'
      },
      {
        id: 'c1_p2',
        location: 'Engineering Workstation Console',
        bgTone: 'warning',
        illustrationType: 'hmi-alarm',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'Hold on, Kenji! Don\'t reset the HMI blindly! Look at these Modbus traffic logs. Someone sent raw write commands directly to PLC-102 over TCP port 502!',
        caption: 'Agent Maya quickly pulls up network packet logs on her tactical terminal.'
      },
      {
        id: 'c1_p3',
        location: 'Titan Operations Office',
        bgTone: 'normal',
        illustrationType: 'network-diagram',
        speakerId: 'evelyn',
        speakerName: 'Dr. Evelyn Cross',
        speechBubble: 'Welcome to the reality of modern IACS! In classic IT, Confidentiality is #1. But in OT (Operational Technology), Safety and Availability are paramount. You cannot just lock down networks with standard IT tools.',
        caption: 'Dr. Evelyn Cross joins via secure video feed to analyze the breach mechanism.'
      },
      {
        id: 'c1_p4',
        location: 'Network Gateway Cabinet',
        bgTone: 'warning',
        illustrationType: 'firewall-log',
        speakerId: 'kenji',
        speakerName: 'Chief Engineer Kenji',
        speechBubble: 'We had a standard corporate firewall! How did traffic from the corporate email server reach a Level 1 PLC connected to physical pumps?',
        caption: 'Kenji inspects the server rack, pointing to a single Ethernet cable bridging corporate IT to the control floor.'
      },
      {
        id: 'c1_p5',
        location: 'Interactive Decision Point',
        bgTone: 'normal',
        illustrationType: 'meeting',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'This happens when organizations rely strictly on the legacy Purdue Model without applying IEC 62443 Zone & Conduit boundaries! What is the key fundamental difference between Purdue Model and IEC 62443?',
        caption: 'EXECUTIVE CHOICE: Select the correct explanation of IEC 62443 versus the Purdue Model.',
        choices: [
          {
            id: 'c1_choice1',
            text: 'Purdue Model is a static 6-level functional hierarchy; IEC 62443 introduces flexible grouping into ZONES based on security requirements and CONDUITS for traffic control.',
            outcomeText: 'SPOT ON! You correctly identified the architectural revolution in IEC 62443.',
            isCorrect: true,
            explanation: 'While the Purdue Model defines functional levels (0 to 5), IEC 62443-1-1 and 3-2 group assets into logical/physical ZONES based on shared risk profiles, connecting them through explicitly defended CONDUITS.',
            iecReference: 'IEC 62443-1-1 Clause 5.2 & IEC 62443-3-2',
            points: 100
          },
          {
            id: 'c1_choice2',
            text: 'IEC 62443 completely eliminates Level 0 physical sensors and replaces them with cloud APIs.',
            outcomeText: 'INCORRECT! IEC 62443 never eliminates physical assets.',
            isCorrect: false,
            explanation: 'IEC 62443 protects physical process assets (Level 0/1); it does not eliminate them or force them into cloud APIs.',
            iecReference: 'IEC 62443-1-1 Section 4',
            points: 0
          },
          {
            id: 'c1_choice3',
            text: 'Purdue Model is strictly for cybersecurity while IEC 62443 is only a physical building code.',
            outcomeText: 'INCORRECT! IEC 62443 is the global benchmark for IACS cybersecurity.',
            isCorrect: false,
            explanation: 'IEC 62443 is the premier international standard for Industrial Automation and Control Systems (IACS) cybersecurity.',
            iecReference: 'IEC 62443-1-1 Clause 1.1',
            points: 0
          }
        ]
      },
      {
        id: 'c1_p6',
        location: 'Titan Control Center',
        bgTone: 'success',
        actionSound: 'PLANT STABILIZED!',
        illustrationType: 'scada-screen',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'By understanding IEC 62443-1-1 terminology, we know who is responsible: Asset Owners (Titan Water) set policy, System Integrators design the system, and Component Suppliers provide secure PLCs.',
        caption: 'The emergency valve trip is contained, but the threat actor is still lurking in the corporate network...'
      }
    ]
  },
  {
    id: 'ch2-zones-conduits',
    title: 'CHAPTER 2: MAPPING THE BATTLEFIELD',
    subtitle: 'IEC 62443-3-2 Zones & Conduits, IDMZ, and Data Diode Isolation',
    estimatedTimeMinutes: 8,
    partReference: ['3-2', '3-1'],
    coverSummary: 'The Shadow Packet is trying to traverse laterally into the Safety Instrumented System (SIS). Maya and Kenji must architect breach-proof Zones and Conduits.',
    badgeName: 'Master Architect',
    interactiveTool: 'zone-builder',
    panels: [
      {
        id: 'c2_p1',
        location: 'Main Substation & Pipeline Room',
        bgTone: 'danger',
        actionSound: 'LATERAL MOVEMENT DETECTED!',
        illustrationType: 'attack-map',
        speakerId: 'shadow',
        speakerName: 'The Shadow Packet',
        speechBubble: 'You stabilized Line B, but your plant historian feeds data directly into corporate billing! I am using that connection to pivot directly into your Emergency Shutdown Valves!',
        caption: 'An ominous message flashes on the network monitoring wall console.'
      },
      {
        id: 'c2_p2',
        location: 'Network Architecture Hub',
        bgTone: 'normal',
        illustrationType: 'network-diagram',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'Not on my watch! We are invoking IEC 62443-3-2! Every asset must be assigned to a ZONE with a defined perimeter, and all communications must pass through strict CONDUITS!',
        caption: 'Maya opens the Zone & Conduit Architectural Sandbox on her terminal.'
      },
      {
        id: 'c2_p3',
        location: 'Industrial DMZ Server Rack',
        bgTone: 'warning',
        illustrationType: 'firewall-log',
        speakerId: 'evelyn',
        speakerName: 'Dr. Evelyn Cross',
        speechBubble: 'Remember the gold standard: Never connect Corporate IT directly to Control Level 2 or Level 1! You must establish an Industrial DMZ (IDMZ) with Jump Hosts and place Unidirectional Data Diodes for outbound historian replication.',
        caption: 'Dr. Cross highlights essential conduit security controls required for high-risk boundaries.'
      },
      {
        id: 'c2_p4',
        location: 'Interactive Decision Point',
        bgTone: 'normal',
        illustrationType: 'meeting',
        speakerId: 'kenji',
        speakerName: 'Chief Engineer Kenji',
        speechBubble: 'We need to send plant operational metrics to corporate executives in Level 4, but we MUST ensure NO inbound packets can enter our Safety Instrumented System (SIS) Zone. What is the most secure IEC 62443 control for this conduit?',
        caption: 'ARCHITECTURAL CHOICE: Select the appropriate control for one-way high-security reporting.',
        choices: [
          {
            id: 'c2_choice1',
            text: 'Deploy a Unidirectional Data Diode hardware device that permits physical optical output only from SIS/Level 3 to Level 4.',
            outcomeText: 'PERFECT SECURITY! Physical unidirectional diodes guarantee zero inbound payload entry.',
            isCorrect: true,
            explanation: 'Per IEC 62443-3-1 & 3-2, Unidirectional Data Diodes enforce physical one-way data movement, making inbound network attacks physically impossible across that conduit.',
            iecReference: 'IEC 62443-3-1 & 3-2 Clause 6',
            points: 100
          },
          {
            id: 'c2_choice2',
            text: 'Use a standard commercial Wi-Fi router with no password.',
            outcomeText: 'DISASTROUS! That exposes the safety zone to immediate takeover.',
            isCorrect: false,
            explanation: 'Unprotected wireless links violate fundamental IEC 62443 restricted data flow requirements (FR5).',
            iecReference: 'IEC 62443-3-3 FR5',
            points: 0
          },
          {
            id: 'c2_choice3',
            text: 'Allow direct Modbus TCP connections directly through port forwarding on the core enterprise router.',
            outcomeText: 'VULNERABLE! Direct port forwarding allows lateral threat traversal.',
            isCorrect: false,
            explanation: 'Direct connections between IT and Level 1/2 without an IDMZ violate IEC 62443-3-2 zone separation principles.',
            iecReference: 'IEC 62443-3-2 Section 5',
            points: 0
          }
        ]
      }
    ]
  },
  {
    id: 'ch3-foundational-reqs',
    title: 'CHAPTER 3: THE 7 FOUNDATIONAL REQUIREMENTS',
    subtitle: 'Deep Audit of FR1 through FR7 under IEC 62443-3-3',
    estimatedTimeMinutes: 8,
    partReference: ['3-3'],
    coverSummary: 'To prevent further exploits on the assembly line, Maya conducts a comprehensive audit across all 7 Foundational Requirements (FR1 to FR7).',
    badgeName: 'FR1-FR7 Champion',
    interactiveTool: 'fr-auditor',
    panels: [
      {
        id: 'c3_p1',
        location: 'Assembly Line B - Robot Arm Controller',
        bgTone: 'warning',
        actionSound: 'UNAUTHORIZED COMMAND REJECTED!',
        illustrationType: 'plc-cabinet',
        speakerId: 'kenji',
        speakerName: 'Chief Engineer Kenji',
        speechBubble: 'Maya, the automated robotic welding cell just stopped! An unknown user logged into the HMI using a default hardcoded account "admin / admin"!',
        caption: '03:45 AM - Vulnerability exploitation detected on the assembly workstation.'
      },
      {
        id: 'c3_p2',
        location: 'Audit Terminal',
        bgTone: 'normal',
        illustrationType: 'audit-report',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'That is a clear violation of FR1 (Identification & Authentication Control) and FR2 (Use Control)! IEC 62443-3-3 defines 7 Foundational Requirements that form the bedrock of IACS defense.',
        caption: 'Maya pulls up the 7 Foundational Requirements Matrix.'
      },
      {
        id: 'c3_p3',
        location: 'Control Center Briefing Room',
        bgTone: 'normal',
        illustrationType: 'meeting',
        speakerId: 'evelyn',
        speakerName: 'Dr. Evelyn Cross',
        speechBubble: 'Let\'s review the 7 FRs: FR1 Identification, FR2 Use Control, FR3 System Integrity, FR4 Data Confidentiality, FR5 Restricted Data Flow, FR6 Timely Response, and FR7 Resource Availability.',
        caption: 'Dr. Cross breaks down how each FR maps to specific technical requirements.'
      },
      {
        id: 'c3_p4',
        location: 'Interactive Decision Point',
        bgTone: 'normal',
        illustrationType: 'plc-cabinet',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'An attacker is attempting to flood the industrial Ethernet bus with SYN packets to cause a Denial of Service on our PLCs. Which Foundational Requirement specifically mandates protection against resource exhaustion and network flooding?',
        caption: 'AUDIT CHOICE: Identify the correct Foundational Requirement for DoS resilience.',
        choices: [
          {
            id: 'c3_choice1',
            text: 'FR7: Resource Availability (RA) - Enforcing bandwidth limits, rate-limiting, and network redundancy (PRP/HSR).',
            outcomeText: 'CORRECT! FR7 guarantees control system availability against DoS and network flooding.',
            isCorrect: true,
            explanation: 'FR7 (Resource Availability) mandates that the IACS must remain operational during normal and emergency conditions, including resilience against denial-of-service attacks and network flooding.',
            iecReference: 'IEC 62443-3-3 Clause 11 (FR7)',
            points: 100
          },
          {
            id: 'c3_choice2',
            text: 'FR4: Data Confidentiality - Encrypting files on disk.',
            outcomeText: 'INCORRECT! FR4 deals with confidentiality, not network flood resilience.',
            isCorrect: false,
            explanation: 'FR4 focuses on privacy and encryption, whereas network flooding and availability fall under FR7.',
            iecReference: 'IEC 62443-3-3 Clause 8 (FR4)',
            points: 0
          },
          {
            id: 'c3_choice3',
            text: 'FR1: Identification & Authentication - Rotating passwords.',
            outcomeText: 'INCORRECT! FR1 handles user and device identity.',
            isCorrect: false,
            explanation: 'FR1 addresses credential verification, not network traffic availability.',
            iecReference: 'IEC 62443-3-3 Clause 5 (FR1)',
            points: 0
          }
        ]
      }
    ]
  },
  {
    id: 'ch4-risk-sl',
    title: 'CHAPTER 4: RISK ASSESSMENT & TARGET SECURITY LEVELS',
    subtitle: 'Calculating SL-1 to SL-4 and Vector Extensions (IEC 62443-3-2)',
    estimatedTimeMinutes: 7,
    partReference: ['3-2', '3-3'],
    coverSummary: 'Not all zones require the same defense depth! Maya uses the IEC 62443-3-2 Risk Assessment methodology to determine Target Security Levels (SL-T 1 to 4).',
    badgeName: 'Target SL Calculator',
    interactiveTool: 'sl-calculator',
    panels: [
      {
        id: 'c4_p1',
        location: 'Titan Global Gas Substation - Control Room',
        bgTone: 'warning',
        illustrationType: 'scada-screen',
        speakerId: 'kenji',
        speakerName: 'Chief Engineer Kenji',
        speechBubble: 'Maya, management wants us to apply maximum military-grade encryption and hardware biometrics across EVERY temperature sensor in the entire plant. It\'s costing millions and slowing down our operators!',
        caption: '04:30 AM - Reviewing site security budget allocations.'
      },
      {
        id: 'c4_p2',
        location: 'Risk Strategy Desk',
        bgTone: 'normal',
        illustrationType: 'audit-report',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'That is a classic mistake! IEC 62443-3-2 mandates RISK-BASED engineering. We determine the Target Security Level (SL-T) based on Threat Capability, Likelihood, and Physical Consequence!',
        caption: 'Maya presents the Security Level spectrum from SL-1 to SL-4.'
      },
      {
        id: 'c4_p3',
        location: 'Briefing Visual',
        bgTone: 'normal',
        illustrationType: 'meeting',
        speakerId: 'evelyn',
        speakerName: 'Dr. Evelyn Cross',
        speechBubble: 'SL-1 protects against accidental human mistakes. SL-2 stops low-skilled hackers. SL-3 stops sophisticated cybercriminals with OT tools. SL-4 is designed to withstand nation-state APT attacks on critical infrastructure!',
        caption: 'Dr. Cross explains the distinction between Target (SL-T), Achieved (SL-A), and Capability (SL-C).'
      },
      {
        id: 'c4_p4',
        location: 'Interactive Decision Point',
        bgTone: 'normal',
        illustrationType: 'meeting',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'We are conducting a risk assessment on the Safety Instrumented System (SIS) for a high-pressure reactor that could cause loss of life if breached by a state-sponsored APT group. What Target Security Level (SL-T) MUST be assigned?',
        caption: 'RISK CHOICE: Assign the appropriate Security Level (SL-T).',
        choices: [
          {
            id: 'c4_choice1',
            text: 'SL-T = 4: Protection against intentional violation using extended means (APT / nation-state with high resources & specialized OT skills).',
            outcomeText: 'EXACT MATCH! High physical consequence + nation-state threat vector mandates SL-T 4.',
            isCorrect: true,
            explanation: 'Per IEC 62443-3-2, high-consequence critical safety zones subject to state-sponsored or advanced threat actors require SL-T 4, incorporating advanced hardware roots of trust and maximum defense-in-depth.',
            iecReference: 'IEC 62443-3-2 & 3-3 Clause 4.2',
            points: 100
          },
          {
            id: 'c4_choice2',
            text: 'SL-T = 1: Basic password protection is enough for safety systems.',
            outcomeText: 'FATAL ERROR! SL-1 cannot withstand targeted cyber threats.',
            isCorrect: false,
            explanation: 'SL-1 only protects against casual/accidental errors and is completely inadequate for critical safety systems.',
            iecReference: 'IEC 62443-3-3 Table 1',
            points: 0
          },
          {
            id: 'c4_choice3',
            text: 'SL-T = 0: No security required because the system is air-gapped.',
            outcomeText: 'DANGEROUS MYTH! Air gaps do not exist in modern practice and can be bridged via USB.',
            isCorrect: false,
            explanation: 'Relying on "air gaps" without security controls is a leading cause of major OT incidents (e.g. Stuxnet).',
            iecReference: 'IEC 62443-3-2 Section 6',
            points: 0
          }
        ]
      }
    ]
  },
  {
    id: 'ch5-vendor-patch',
    title: 'CHAPTER 5: SERVICE PROVIDERS & OT PATCHING',
    subtitle: 'CSMS (2-1), OT Patch Management (2-3) & Service Providers (2-4)',
    estimatedTimeMinutes: 7,
    partReference: ['2-1', '2-3', '2-4'],
    coverSummary: 'A third-party vendor arrives with an urgent firmware update on a USB stick. Maya and Kenji enforce IEC 62443-2-3 patch protocols and 2-4 integrator security requirements.',
    badgeName: 'OT Patch Guardian',
    panels: [
      {
        id: 'c5_p1',
        location: 'Titan Plant Security Desk - 05:15 AM',
        bgTone: 'warning',
        actionSound: 'VENDOR ARRIVAL!',
        illustrationType: 'meeting',
        speakerId: 'kenji',
        speakerName: 'Chief Engineer Kenji',
        speechBubble: 'Maya, our turbine vendor contractor just walked in! He says there is a critical zero-day patch for our governor PLC and wants to plug his personal laptop straight into the control rack!',
        caption: '05:15 AM - Third-party service provider arrival.'
      },
      {
        id: 'c5_p2',
        location: 'Security Verification Gate',
        bgTone: 'normal',
        illustrationType: 'audit-report',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'STOP RIGHT THERE! IEC 62443-2-4 strictly regulates IACS Service Providers! Vendors cannot bring unvetted laptops or unverified media into Level 2/1 control environments without compliance checks.',
        caption: 'Maya inspects the vendor\'s credentials and patch documentation.'
      },
      {
        id: 'c5_p3',
        location: 'Maintenance Lab',
        bgTone: 'normal',
        illustrationType: 'plc-cabinet',
        speakerId: 'evelyn',
        speakerName: 'Dr. Evelyn Cross',
        speechBubble: 'Under IEC 62443-2-3 (Patch Management in OT), patches must be validated in a Factory Acceptance Test (FAT) or staging testbed first to ensure they don\'t cause unexpected controller reboots during operation!',
        caption: 'Dr. Cross outlines the 4-step OT patch validation lifecycle.'
      },
      {
        id: 'c5_p4',
        location: 'Interactive Decision Point',
        bgTone: 'normal',
        illustrationType: 'meeting',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'The vendor insists the patch is urgent. What is the mandatory IEC 62443-2-3 workflow before applying any software update to an active production PLC?',
        caption: 'PATCH WORKFLOW CHOICE: Select the compliant OT patch procedure.',
        choices: [
          {
            id: 'c5_choice1',
            text: 'Verify cryptographic hash of the patch file, test in an isolated offline staging lab (FAT/SAT), schedule a formal maintenance window, and take a full backup before flashing.',
            outcomeText: '100% COMPLIANT! Perfect balance of security and operational continuity.',
            isCorrect: true,
            explanation: 'IEC 62443-2-3 specifies that OT patches must be cryptographically verified, validated in a non-production testbed, scheduled during planned maintenance, and backed up prior to execution.',
            iecReference: 'IEC 62443-2-3 Clause 5 & IEC 62443-2-4',
            points: 100
          },
          {
            id: 'c5_choice2',
            text: 'Allow the vendor to plug in directly over Wi-Fi and reboot the PLC while the plant is running full throttle.',
            outcomeText: 'CATASTROPHIC! Live unverified reboots trigger plant trips and physical damage.',
            isCorrect: false,
            explanation: 'Uncontrolled live updates risk causing severe physical safety hazards and unexpected shutdowns.',
            iecReference: 'IEC 62443-2-3 Section 4',
            points: 0
          },
          {
            id: 'c5_choice3',
            text: 'Ignore all patches forever to guarantee 100% uptime.',
            outcomeText: 'HIGH RISK! Leaving known vulnerabilities open invites cyber exploitation.',
            isCorrect: false,
            explanation: 'IEC 62443-2-3 mandates active vulnerability management, not perpetual patch avoidance.',
            iecReference: 'IEC 62443-2-3 Clause 4.2',
            points: 0
          }
        ]
      }
    ]
  },
  {
    id: 'ch6-component-security',
    title: 'CHAPTER 6: SECURE COMPONENT ENGINEERING',
    subtitle: 'Secure Product Development SDLC (4-1) & Component Requirements (4-2)',
    estimatedTimeMinutes: 7,
    partReference: ['4-1', '4-2'],
    coverSummary: 'Where do secure PLCs come from? Maya inspects Titan R&D lab to audit secure coding practices (4-1) and component security capabilities (4-2).',
    badgeName: 'Secure Product Specialist',
    panels: [
      {
        id: 'c6_p1',
        location: 'Titan Component Hardware R&D Lab - 06:00 AM',
        bgTone: 'normal',
        illustrationType: 'plc-cabinet',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'To build a secure plant, we need components that are SECURE BY DESIGN! IEC 62443 Part 4 is dedicated to hardware and software developers.',
        caption: '06:00 AM - Inspecting next-generation smart RTUs and PLCs in the testing lab.'
      },
      {
        id: 'c6_p2',
        location: 'Developer Workstation',
        bgTone: 'normal',
        illustrationType: 'audit-report',
        speakerId: 'evelyn',
        speakerName: 'Dr. Evelyn Cross',
        speechBubble: 'IEC 62443-4-1 specifies the Secure Product Development Lifecycle (SDLC): threat modeling, secure coding guidelines, static code analysis, vulnerability disclosure, and SBOM generation.',
        caption: 'Dr. Cross points out the mandatory 8 process groups in IEC 62443-4-1.'
      },
      {
        id: 'c6_p3',
        location: 'Component Test Bench',
        bgTone: 'normal',
        illustrationType: 'plc-cabinet',
        speakerId: 'kenji',
        speakerName: 'Chief Engineer Kenji',
        speechBubble: 'And IEC 62443-4-2 sets the technical specs for the components themselves—Software (SW), Embedded Devices (ED), Network Devices (ND), and Host Devices (HDR)!',
        caption: 'Kenji tests a new PLC featuring hardware Secure Boot and encrypted storage.'
      },
      {
        id: 'c6_p4',
        location: 'Interactive Decision Point',
        bgTone: 'normal',
        illustrationType: 'meeting',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'We are procuring a new PLC for an SL-3 zone. What key technical feature required by IEC 62443-4-2 ensures the PLC firmware cannot be replaced with unauthorized malicious code?',
        caption: 'COMPONENT SECURITY CHOICE: Select the required technical capability.',
        choices: [
          {
            id: 'c6_choice1',
            text: 'Hardware Root of Trust with Cryptographic Firmware Signature Verification (Secure Boot) and explicit rollback protection.',
            outcomeText: 'HARDWARE SECURE! Secure Boot prevents untrusted firmware execution.',
            isCorrect: true,
            explanation: 'IEC 62443-4-2 (specifically ED-FR3 Integrity) requires embedded devices at higher SLs to verify digital signatures on firmware binaries prior to execution using a hardware root of trust.',
            iecReference: 'IEC 62443-4-2 CR 3.12 & 3.14',
            points: 100
          },
          {
            id: 'c6_choice2',
            text: 'Painting the PLC case bright red so operators can spot tampering visually.',
            outcomeText: 'INCORRECT! Visual color coding is not a cryptographic security control.',
            isCorrect: false,
            explanation: 'Physical paint colors offer zero digital tamper protection.',
            iecReference: 'IEC 62443-4-2 Section 5',
            points: 0
          },
          {
            id: 'c6_choice3',
            text: 'Compressing the firmware binary into a ZIP archive without encryption.',
            outcomeText: 'INCORRECT! ZIP compression provides zero authentication or integrity assurance.',
            isCorrect: false,
            explanation: 'Compression without digital signatures leaves firmware exposed to modification.',
            iecReference: 'IEC 62443-4-2 CR 3.12',
            points: 0
          }
        ]
      }
    ]
  },
  {
    id: 'ch7-incident-command',
    title: 'CHAPTER 7: INCIDENT COMMAND SIMULATION',
    subtitle: 'Coordinated Cyber-Physical Defense against The Shadow Packet',
    estimatedTimeMinutes: 10,
    partReference: ['2-1', '3-2', '3-3', '4-2'],
    coverSummary: 'The Shadow Packet launches a synchronized multi-vector assault on Titan Global Water, Power, and Gas facilities! Command the tactical response live under pressure!',
    badgeName: 'Incident Command Ace',
    interactiveTool: 'incident-command',
    panels: [
      {
        id: 'c7_p1',
        location: 'Titan Global War Room - 06:45 AM',
        bgTone: 'danger',
        actionSound: 'FULL SCALE ATTACK IN PROGRESS!',
        illustrationType: 'attack-map',
        speakerId: 'shadow',
        speakerName: 'The Shadow Packet',
        speechBubble: 'Game over, Maya! I have injected corrupted setpoints into Substation 4, flooded the SCADA HMI ring, and spoofed keep-alive signals on the Emergency Gas Valves!',
        caption: '06:45 AM - Red alerts saturate all facility monitoring monitors simultaneously.'
      },
      {
        id: 'c7_p2',
        location: 'Incident Command Desk',
        bgTone: 'warning',
        illustrationType: 'scada-screen',
        speakerId: 'maya',
        speakerName: 'Agent Maya Vance',
        speechBubble: 'Team! Activate IEC 62443-2-1 Incident Response Playbook! We need to isolate compromised zones, maintain physical safety interlocks, and preserve audit logs for forensic attribution!',
        caption: 'Maya takes position as Incident Commander with live interactive controls.'
      }
    ]
  },
  {
    id: 'ch8-final-exam',
    title: 'CHAPTER 8: COMPREHENSIVE CERTIFICATION EXAM',
    subtitle: 'Master Test across all Parts of IEC 62443 (1-1 to 4-2)',
    estimatedTimeMinutes: 10,
    partReference: ['1-1', '2-1', '2-3', '2-4', '3-1', '3-2', '3-3', '4-1', '4-2'],
    coverSummary: 'Prove your mastery of IEC 62443 in the final 25-question scenario exam. Earn your official printable/downloadable IEC 62443 OT Cyber Guardian Certificate!',
    badgeName: 'IEC 62443 Certified Guardian',
    interactiveTool: 'exam',
    panels: [
      {
        id: 'c8_p1',
        location: 'Titan Training Academy - Graduation Hall',
        bgTone: 'success',
        actionSound: 'EXAM READY!',
        illustrationType: 'audit-report',
        speakerId: 'evelyn',
        speakerName: 'Dr. Evelyn Cross',
        speechBubble: 'Congratulations on completing all story chapters! Now it is time to prove your expertise. Complete the 25 scenario questions covering every single standard clause to earn your official Certificate!',
        caption: 'Final examination module unlocked.'
      }
    ]
  }
];
