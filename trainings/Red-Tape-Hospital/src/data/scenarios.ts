import { ScenarioData } from '../types';

export const scenarioData: ScenarioData = {
  start_node_id: 'start',
  nodes: {
    start: {
      id: 'start',
      title: 'Act 1: The VIP Breach',
      situation: 'You arrive at St. Jude Tech Hospital. The Chief Executive Officer has called you in an absolute panic. Last night, the local news outlet "The Daily Herald" published an expose detailing the sensitive medical history of a high-profile politician, Senator Vane, who was recently treated here for a minor procedure. The leak is a blatant violation of the HIPAA Privacy Rule.',
      evidence: {
        type: 'report',
        title: 'News Outlet Alert',
        content: 'BREAKING: Senator Vane\'s hidden diagnosis revealed. Anonymous source from St. Jude Tech Hospital provides medical records...'
      },
      actions: [
        {
          text: 'Interview the Chief Medical Officer (CMO).',
          effects: { compliance: 5 },
          next_node_id: 'interview_cmo'
        },
        {
          text: 'Request comprehensive EMR audit logs from IT.',
          effects: { compliance: 10 },
          next_node_id: 'audit_logs'
        },
        {
          text: 'Interview the front desk Receptionist.',
          effects: {},
          next_node_id: 'interview_receptionist'
        }
      ]
    },
    interview_cmo: {
      id: 'interview_cmo',
      title: 'Interview: Chief Medical Officer',
      situation: 'Dr. Aris, the CMO, looks exhausted. "I assure you, only the attending physician and the assigned nursing staff had legitimate clinical reasons to access Senator Vane\'s chart. We operate on a strict Minimum Necessary standard. However, we don\'t currently use VIP flags or break-the-glass protocols on the EMR."',
      evidence: {
        type: 'email',
        title: 'RE: VIP Admission',
        sender: 'Dr. Aris (CMO)',
        date: '2 Days Ago',
        content: 'Please ensure Senator Vane is treated with utmost discretion. Standard confidentiality agreements apply. No special EMR locks are needed.'
      },
      actions: [
        {
          text: 'Demand the immediate implementation of "break-the-glass" protocols.',
          effects: { compliance: 15, budget: -15000, morale: -5 },
          next_node_id: 'implement_break_the_glass'
        },
        {
          text: 'Interview the IT Director about system vulnerabilities.',
          effects: {},
          next_node_id: 'interview_it_director'
        },
        {
          text: 'Check the EMR Audit Logs yourself.',
          effects: {},
          next_node_id: 'audit_logs'
        }
      ]
    },
    interview_it_director: {
      id: 'interview_it_director',
      title: 'Interview: IT Director',
      situation: 'Sarah, the IT Director, seems defensive. "Our EMR is rock solid. Role-Based Access Control (RBAC) is fully implemented. However... we do have a legacy billing system that syncs with the EMR nightly. It doesn\'t have granular audit trails." You suspect a backdoor leak.',
      evidence: {
        type: 'chat',
        title: 'IT Slack Channel',
        sender: 'Sarah (IT Dir)',
        content: 'The nightly sync to the legacy DB threw an error last night. Did someone manually export the flat file from the terminal?'
      },
      actions: [
        {
          text: 'Audit the legacy system immediately.',
          effects: { compliance: 5 },
          next_node_id: 'legacy_system'
        },
        {
          text: 'Focus on the main EMR logs first.',
          effects: {},
          next_node_id: 'audit_logs'
        }
      ]
    },
    audit_logs: {
      id: 'audit_logs',
      title: 'Review: EMR Access Logs',
      situation: 'You analyze the access logs for Senator Vane\'s Patient ID. As expected, the attending and nurses accessed it. However, you notice two anomalies: a Dr. Smith (Cardiology) accessed the file despite not being on the care team, and a generic "Reception_Terminal_B" account ran a full export at 2:00 AM.',
      evidence: {
        type: 'report',
        title: 'EMR Audit Trail - Patient 8892',
        content: '14:00 - Dr. Aris (Attending) - Read\n15:30 - Nurse Betty - Read/Write\n21:15 - Dr. Smith (Cardio) - Read [OUT OF NETWORK]\n02:00 - Reception_Terminal_B - EXPORT_CSV'
      },
      actions: [
        {
          text: 'Suspend Dr. Smith immediately pending investigation.',
          effects: { compliance: 10, morale: -20 },
          next_node_id: 'dr_smith_investigation'
        },
        {
          text: 'Review CCTV footage for Reception Terminal B at 2:00 AM.',
          effects: { compliance: 5 },
          next_node_id: 'cctv_transcripts'
        },
        {
          text: 'Question Dr. Smith informally without suspension.',
          effects: { morale: 5 },
          next_node_id: 'dr_smith_investigation'
        }
      ]
    },
    cctv_transcripts: {
      id: 'cctv_transcripts',
      title: 'Review: CCTV Transcripts',
      situation: 'You pull the security footage for Reception Terminal B at 02:00 AM. The footage shows the night-shift Receptionist, Mark T., sitting at the terminal. He appears to be using a personal smartphone to photograph the screen, followed by initiating a file transfer to a USB drive.',
      evidence: {
        type: 'report',
        title: 'Security Incident #442 - CCTV',
        content: '01:58 - Subject (Mark T.) approaches Terminal B.\n02:00 - Subject photographs monitor with mobile device.\n02:01 - Subject inserts external mass storage device.\n02:04 - Subject removes device and departs.'
      },
      actions: [
        {
          text: 'Confront the Receptionist (Mark T.) immediately.',
          effects: { compliance: 5 },
          next_node_id: 'confront_receptionist'
        },
        {
          text: 'Review the hospital\'s Removable Media & BYOD policies first.',
          effects: { compliance: 5 },
          next_node_id: 'byod_policy_review'
        }
      ]
    },
    interview_receptionist: {
      id: 'interview_receptionist',
      title: 'Interview: The Day Receptionist',
      situation: 'Mark, the day-shift receptionist, is nervous. When asked about the night-shift procedures, he mentions that the night receptionist, also named Mark (Mark T.), often complains about being bored and plays on his phone at Terminal B.',
      evidence: {
        type: 'chat',
        title: 'Front Desk Chat',
        sender: 'Mark T. (Night Shift)',
        content: 'So bored tonight. Might just browse the VIP charts to see who is in.'
      },
      actions: [
        {
          text: 'Check the CCTV footage for the night shift.',
          effects: { compliance: 10 },
          next_node_id: 'cctv_transcripts'
        },
        {
          text: 'Look into the legacy system instead.',
          effects: {},
          next_node_id: 'legacy_system'
        }
      ]
    },
    confront_receptionist: {
      id: 'confront_receptionist',
      title: 'Confrontation: Mark T.',
      situation: 'You bring Mark T. into a meeting room. You show him the CCTV transcript. He goes pale. "I didn\'t sell it! A reporter friend just wanted to know if the rumors were true. I just took a picture to prove he was here. I exported the CSV for my regular shift report, I swear!"',
      evidence: {
        type: 'policy',
        title: 'Sanctions Policy §8',
        content: 'Willful unauthorized disclosure of PHI to third parties is grounds for immediate termination, civil penalties, and referral to law enforcement.'
      },
      actions: [
        {
          text: 'Terminate Mark T. immediately and notify OCR of the breach.',
          effects: { compliance: 30, morale: -10, budget: -5000 },
          next_node_id: 'terminate_receptionist'
        },
        {
          text: 'Suspend Mark T. and attempt to suppress the incident to save face.',
          effects: { compliance: -40, morale: 5, budget: 0 },
          next_node_id: 'end_act_1_failure'
        }
      ]
    },
    terminate_receptionist: {
      id: 'terminate_receptionist',
      title: 'Action: Termination & Reporting',
      situation: 'Mark T. is escorted off the premises. You officially report the breach to the Office for Civil Rights (OCR) within the 60-day window. The hospital will face a fine, but your swift action mitigates the severity.',
      evidence: {
        type: 'report',
        title: 'OCR Incident Submission',
        content: 'Status: Submitted.\nBreach Type: Unauthorized Access/Disclosure.\nLocation: Desktop Computer, Paper/Films.'
      },
      actions: [
        {
          text: 'Now, deal with Dr. Smith\'s unauthorized access.',
          effects: {},
          next_node_id: 'dr_smith_investigation'
        },
        {
          text: 'Review the legacy system vulnerabilities.',
          effects: {},
          next_node_id: 'legacy_system'
        }
      ]
    },
    dr_smith_investigation: {
      id: 'dr_smith_investigation',
      title: 'Investigation: Dr. Smith',
      situation: 'Dr. Smith admits to viewing the chart. "I was just curious. He\'s a famous politician! I didn\'t tell anyone or print anything. It was a harmless peek." This is a classic "snooping" violation of the Privacy Rule.',
      evidence: {
        type: 'email',
        title: 'Transcript: Dr. Smith',
        sender: 'Dr. Smith',
        content: 'I am a physician. I have access to the EMR. It\'s not a breach if I just look, right? I didn\'t violate any Minimum Necessary rule because I didn\'t treat him.'
      },
      actions: [
        {
          text: 'Fire Dr. Smith to make an example of zero-tolerance snooping.',
          effects: { compliance: 20, morale: -30, budget: -20000 },
          next_node_id: 'sweeping_reforms'
        },
        {
          text: 'Issue a formal written warning and mandate HIPAA retraining.',
          effects: { compliance: 10, morale: -5, budget: -2000 },
          next_node_id: 'sweeping_reforms'
        }
      ]
    },
    legacy_system: {
      id: 'legacy_system',
      title: 'Investigation: The Legacy Database',
      situation: 'Sarah shows you the legacy billing system. It has no encryption at rest and uses shared generic logins. Furthermore, Business Associate Agreements (BAAs) with the vendor expired 3 years ago.',
      evidence: {
        type: 'report',
        title: 'Vendor Contract: MedBill v2',
        content: 'STATUS: EXPIRED (2023).\nBAA: NONE ON FILE.\nENCRYPTION: DES (Deprecated).'
      },
      actions: [
        {
          text: 'Force an emergency migration to the new EMR billing module.',
          effects: { compliance: 25, morale: -15, budget: -40000 },
          next_node_id: 'sweeping_reforms'
        },
        {
          text: 'Implement an IP whitelist and isolated VLAN for the legacy system as a stopgap.',
          effects: { compliance: 10, morale: -5, budget: -5000 },
          next_node_id: 'sweeping_reforms'
        }
      ]
    },
    implement_break_the_glass: {
      id: 'implement_break_the_glass',
      title: 'Action: Break-the-Glass',
      situation: 'IT rushes to implement "Break-the-Glass" access controls for VIP patients. Doctors now have to enter a specific justification reason before opening these charts. The doctors are complaining about the extra clicks, but the system is much safer.',
      evidence: {
        type: 'policy',
        title: 'Access Control Update',
        content: 'All high-profile patient records now require secondary authentication and a logged justification reason for access.'
      },
      actions: [
        {
          text: 'Return to the audit logs to find the leak.',
          effects: {},
          next_node_id: 'audit_logs'
        }
      ]
    },
    byod_policy_review: {
      id: 'byod_policy_review',
      title: 'Review: Removable Media Policy',
      situation: 'You read the hospital policy. It technically prohibits unencrypted USB drives, but USB ports on workstations are not disabled at the OS level. The Administrative Safeguards are failing because Technical Safeguards are absent.',
      evidence: {
        type: 'policy',
        title: 'Device Control Policy',
        content: 'Employees shall not use unencrypted USB drives. (Note: enforcement is purely disciplinary, no technical controls exist).'
      },
      actions: [
        {
          text: 'Order IT to push a Group Policy blocking all mass storage devices.',
          effects: { compliance: 20, morale: -15, budget: -2000 },
          next_node_id: 'confront_receptionist'
        },
        {
          text: 'Note the deficiency and confront the Receptionist.',
          effects: { compliance: 5 },
          next_node_id: 'confront_receptionist'
        }
      ]
    },
    sweeping_reforms: {
      id: 'sweeping_reforms',
      title: 'Action: Sweeping Reforms',
      situation: 'With the immediate fires addressed (the breach reported, snooping disciplined, and legacy systems patched), the hospital board asks you for a final recommendation on administrative safeguards moving forward.',
      evidence: {
        type: 'email',
        title: 'Board of Directors Request',
        sender: 'Board Chairman',
        content: 'Auditor, we need your final report. What structural changes must we make to ensure this never happens again?'
      },
      actions: [
        {
          text: 'Mandate quarterly HIPAA training and hire a dedicated Privacy Officer.',
          effects: { compliance: 30, morale: -10, budget: -30000 },
          next_node_id: 'end_act_1_success'
        },
        {
          text: 'Rely on the recent disciplinary actions to serve as a warning to staff.',
          effects: { compliance: -15, morale: 10, budget: 0 },
          next_node_id: 'end_act_1_failure'
        }
      ]
    },
    end_act_1_success: {
      id: 'end_act_1_success',
      title: 'Act 1 Complete: Auditor Extraordinaire',
      situation: 'You successfully identified the insider threat, mitigated the technical vulnerabilities, and reported the breach to OCR in a timely manner. The hospital took a financial hit, but avoided catastrophic negligence fines. The data is safe.',
      evidence: {
        type: 'report',
        title: 'OCR Resolution Agreement',
        content: 'Case Closed. The Covered Entity (St. Jude Tech) has demonstrated adequate corrective action and will not be subject to maximum civil monetary penalties.'
      },
      actions: [
        {
          text: 'Proceed to Act 2: Security Audit',
          effects: {},
          next_node_id: 'act_2_start'
        }
      ]
    },
    end_act_1_failure: {
      id: 'end_act_1_failure',
      title: 'Act 1 Complete: Willful Neglect',
      situation: 'By attempting to suppress the incident or failing to enact structural reforms, the OCR investigation uncovered systemic willful neglect. The hospital is fined millions, trust is broken, and you are terminated.',
      evidence: {
        type: 'report',
        title: 'OCR Penalty Assessment',
        content: 'CIVIL MONETARY PENALTY: $1,500,000.\nREASON: Willful neglect and failure to implement adequate administrative, physical, and technical safeguards.'
      },
      actions: [
        {
          text: 'Restart Audit Simulation',
          effects: {},
          next_node_id: 'start'
        }
      ]
    },
    act_2_start: {
      id: 'act_2_start',
      title: 'Act 2: The Security Baseline',
      situation: 'With the immediate breach contained, the hospital board has authorized a comprehensive technical and physical security audit. The HIPAA Security Rule requires Covered Entities to maintain reasonable and appropriate Administrative, Technical, and Physical safeguards. You decide to start with the core infrastructure.',
      evidence: {
        type: 'email',
        title: 'Audit Scope Extension',
        sender: 'Board Chairman',
        content: 'Auditor, proceed with a full IT and Facilities sweep. We cannot afford another fine. Find the vulnerabilities before the hackers do.'
      },
      actions: [
        {
          text: 'Inspect the Main Server Room (Physical Safeguards)',
          effects: { compliance: 5 },
          next_node_id: 'server_room_audit'
        }
      ]
    },
    server_room_audit: {
      id: 'server_room_audit',
      title: 'Physical Safeguards: Server Room',
      situation: 'You arrive at the main datacenter on the basement floor. The heavy steel door is propped open with a fire extinguisher. Inside, a contracted HVAC technician is working unescorted near the primary database racks. There is no sign-in log.',
      evidence: {
        type: 'policy',
        title: 'Facility Access Control Policy',
        content: 'Access to areas containing systems housing ePHI must be restricted to authorized personnel only. Maintenance records and visitor logs must be maintained.'
      },
      actions: [
        {
          text: 'Install biometric scanners and require IT escorts for all contractors.',
          effects: { compliance: 15, budget: -12000, morale: -5 },
          next_node_id: 'biometric_locks'
        },
        {
          text: 'Install a keypad lock and fire the technician\'s contracting firm.',
          effects: { compliance: 5, budget: -2000, morale: -10 },
          next_node_id: 'keypad_locks'
        },
        {
          text: 'Create a paper visitor log and close the door.',
          effects: { compliance: 2, budget: 0 },
          next_node_id: 'visitor_log'
        }
      ]
    },
    biometric_locks: {
      id: 'biometric_locks',
      title: 'Facility Secured',
      situation: 'The server room is now locked down with biometric access. The risk of physical tampering is virtually eliminated. Next on your list: device security.',
      actions: [
        {
          text: 'Audit Mobile Devices (BYOD Policy)',
          effects: {},
          next_node_id: 'byod_audit'
        }
      ]
    },
    keypad_locks: {
      id: 'keypad_locks',
      title: 'Basic Facility Security',
      situation: 'The server room has a keypad lock now, but PINs can be shared. You fired the HVAC firm, causing a delay in AC maintenance. Next on your list: device security.',
      actions: [
        {
          text: 'Audit Mobile Devices (BYOD Policy)',
          effects: {},
          next_node_id: 'byod_audit'
        }
      ]
    },
    visitor_log: {
      id: 'visitor_log',
      title: 'Insufficient Physical Security',
      situation: 'A paper log is easily forged or ignored. You haven\'t fundamentally solved the access control issue. Next on your list: device security.',
      actions: [
        {
          text: 'Audit Mobile Devices (BYOD Policy)',
          effects: {},
          next_node_id: 'byod_audit'
        }
      ]
    },
    byod_audit: {
      id: 'byod_audit',
      title: 'Technical Safeguards: Mobile Devices',
      situation: 'You discover that doctors are frequently using personal smartphones and standard SMS/WhatsApp to send patient photos and lab results to each other. These devices are unencrypted and lack remote-wipe capabilities.',
      evidence: {
        type: 'chat',
        title: 'Intercepted WhatsApp Message',
        sender: 'Dr. Smith',
        content: 'Hey, can you look at this X-Ray for Mr. Johnson? [Image Attached]. Also, his SSN is on the chart if you need to pull it up.'
      },
      actions: [
        {
          text: 'Mandate strict Mobile Device Management (MDM) with remote wipe for all personal phones.',
          effects: { compliance: 20, budget: -15000, morale: -25 },
          next_node_id: 'mdm_strict'
        },
        {
          text: 'Purchase licenses for a HIPAA-compliant secure messaging app.',
          effects: { compliance: 15, budget: -8000, morale: 5 },
          next_node_id: 'secure_messaging_app'
        },
        {
          text: 'Ban personal devices entirely for clinical communication.',
          effects: { compliance: 10, budget: 0, morale: -40 },
          next_node_id: 'ban_byod'
        }
      ]
    },
    mdm_strict: {
      id: 'mdm_strict',
      title: 'MDM Deployed',
      situation: 'Doctors are furious about the hospital installing "spyware" on their personal phones, but ePHI is now encrypted and wipeable. You move on to the network audit.',
      actions: [
        {
          text: 'Audit Radiology Network',
          effects: {},
          next_node_id: 'radiology_audit'
        }
      ]
    },
    secure_messaging_app: {
      id: 'secure_messaging_app',
      title: 'Secure Comms Established',
      situation: 'Staff appreciate the dedicated app for clinical chats. It keeps work separate from personal texts while maintaining HIPAA compliance. You move on to the network audit.',
      actions: [
        {
          text: 'Audit Radiology Network',
          effects: {},
          next_node_id: 'radiology_audit'
        }
      ]
    },
    ban_byod: {
      id: 'ban_byod',
      title: 'Clinical Revolt',
      situation: 'Communication breaks down. Doctors resort to using pagers and landlines, severely delaying patient care. Morale plummets. You move on to the network audit.',
      actions: [
        {
          text: 'Audit Radiology Network',
          effects: {},
          next_node_id: 'radiology_audit'
        }
      ]
    },
    radiology_audit: {
      id: 'radiology_audit',
      title: 'Technical Safeguards: Legacy Systems',
      situation: 'In the Radiology department, you find the primary MRI control workstation is running Windows 7, an unsupported OS with unpatched vulnerabilities. It is connected to the main hospital network.',
      evidence: {
        type: 'report',
        title: 'Network Scan Result',
        content: 'Hostname: MRI-CTRL-01\nOS: Windows 7 SP1\nVulnerabilities: MS17-010 (EternalBlue) detected. High risk of remote code execution.'
      },
      actions: [
        {
          text: 'Isolate the machine on a strict VLAN with no internet access.',
          effects: { compliance: 15, budget: -5000, morale: -5 },
          next_node_id: 'vlan_isolation'
        },
        {
          text: 'Check the workstation\'s outbound traffic logs before acting.',
          effects: { compliance: 5 },
          next_node_id: 'radiology_logs'
        },
        {
          text: 'Accept the risk; replacing the $1M MRI machine isn\'t feasible.',
          effects: { compliance: -20, budget: 0 },
          next_node_id: 'accept_risk_radiology'
        }
      ]
    },
    radiology_logs: {
      id: 'radiology_logs',
      title: 'Deep Dive: Traffic Analysis',
      situation: 'Good call. A review of the network logs reveals small, encrypted packets being sent from the MRI workstation to an unknown IP address in Eastern Europe. A ransomware payload is dormant on the machine!',
      evidence: {
        type: 'report',
        title: 'Intrusion Detection System',
        content: 'ALERT: Suspicious outbound beaconing detected from MRI-CTRL-01. Signature matches known Ryuk ransomware C2 server.'
      },
      actions: [
        {
          text: 'Sever the network connection and initiate Incident Response (IR).',
          effects: { compliance: 20, budget: -10000 },
          next_node_id: 'ransomware_response'
        },
        {
          text: 'Try to silently quarantine the malware file yourself.',
          effects: { compliance: -10, morale: -10 },
          next_node_id: 'ransomware_trigger'
        }
      ]
    },
    vlan_isolation: {
      id: 'vlan_isolation',
      title: 'Isolated, but infected',
      situation: 'You isolate the VLAN. However, because you didn\'t check the logs, you didn\'t realize a dormant ransomware payload was already on the machine. By cutting it off from its Command & Control server, the malware\'s dead-man switch activates!',
      actions: [
        {
          text: 'Respond to the outbreak!',
          effects: {},
          next_node_id: 'ransomware_trigger'
        }
      ]
    },
    accept_risk_radiology: {
      id: 'accept_risk_radiology',
      title: 'A Fatal Error',
      situation: 'Leaving an unpatched, internet-connected Windows 7 machine on a hospital network is a ticking time bomb. The EternalBlue vulnerability is exploited that night.',
      actions: [
        {
          text: 'Respond to the outbreak!',
          effects: {},
          next_node_id: 'ransomware_trigger'
        }
      ]
    },
    ransomware_trigger: {
      id: 'ransomware_trigger',
      title: 'Crisis: Ransomware Outbreak',
      situation: 'Red screens flash across the hospital. "YOUR FILES ARE ENCRYPTED." The EMR is down, surgeries are canceled, and patient lives are at risk. The attackers demand $500,000 in Bitcoin.',
      evidence: {
        type: 'report',
        title: 'Ransom Note',
        content: 'All your databases have been encrypted with military-grade algorithms. Pay 10 BTC to the following address to receive the decryption key. You have 48 hours.'
      },
      actions: [
        {
          text: 'Pay the ransom using emergency hospital funds.',
          effects: { compliance: -30, budget: -50000, morale: -30 },
          next_node_id: 'dr_audit'
        },
        {
          text: 'Refuse to pay. Trigger the Disaster Recovery plan to restore from backups.',
          effects: { compliance: 10, morale: -10 },
          next_node_id: 'dr_audit'
        }
      ]
    },
    ransomware_response: {
      id: 'ransomware_response',
      title: 'Crisis Averted',
      situation: 'By catching the beaconing early, you isolated the threat before the encryption routine triggered. The MRI machine needs to be wiped, but the hospital network is safe. You now need to review your Disaster Recovery capabilities.',
      actions: [
        {
          text: 'Audit Disaster Recovery (DR) Plan',
          effects: {},
          next_node_id: 'dr_audit'
        }
      ]
    },
    dr_audit: {
      id: 'dr_audit',
      title: 'Administrative Safeguards: Contingency Plan',
      situation: 'Reviewing the hospital\'s Disaster Recovery (DR) plan, you find the current Recovery Point Objective (RPO) is 24 hours (nightly backups), and the Recovery Time Objective (RTO) is 48 hours. In a real ransomware scenario, losing 24 hours of patient data and being offline for 2 days is unacceptable.',
      evidence: {
        type: 'policy',
        title: 'Data Backup Plan',
        content: 'Current Configuration: Tape backups performed nightly at 00:00. Tapes are transported to off-site storage weekly.'
      },
      actions: [
        {
          text: 'Invest in continuous synchronous replication (RPO: 15 mins, RTO: 2 hours).',
          effects: { compliance: 25, budget: -40000, morale: 10 },
          next_node_id: 'dr_continuous'
        },
        {
          text: 'Upgrade to hourly cloud snapshots (RPO: 1 hour, RTO: 12 hours).',
          effects: { compliance: 15, budget: -15000, morale: 5 },
          next_node_id: 'dr_cloud'
        },
        {
          text: 'Maintain current nightly tape backups.',
          effects: { compliance: -10, budget: 0 },
          next_node_id: 'dr_inadequate'
        }
      ]
    },
    dr_continuous: {
      id: 'dr_continuous',
      title: 'Enterprise Resilience',
      situation: 'The hospital now has enterprise-grade resilience. Even in a worst-case scenario, data loss and downtime will be minimal. Next step: Data Loss Prevention.',
      actions: [
        {
          text: 'Audit Outbound Data Flows',
          effects: {},
          next_node_id: 'dlp_audit'
        }
      ]
    },
    dr_cloud: {
      id: 'dr_cloud',
      title: 'Modernized Backups',
      situation: 'Cloud snapshots significantly improve your RPO/RTO without breaking the bank. It\'s a solid compromise. Next step: Data Loss Prevention.',
      actions: [
        {
          text: 'Audit Outbound Data Flows',
          effects: {},
          next_node_id: 'dlp_audit'
        }
      ]
    },
    dr_inadequate: {
      id: 'dr_inadequate',
      title: 'Gambling with Data',
      situation: 'Relying solely on nightly tape backups leaves the hospital extremely vulnerable to data loss in an emergency. Next step: Data Loss Prevention.',
      actions: [
        {
          text: 'Audit Outbound Data Flows',
          effects: {},
          next_node_id: 'dlp_audit'
        }
      ]
    },
    dlp_audit: {
      id: 'dlp_audit',
      title: 'Technical Safeguards: Data Loss Prevention',
      situation: 'For your final audit task, you notice that researchers and billing staff frequently email unencrypted Excel spreadsheets containing hundreds of patient records to external partners.',
      evidence: {
        type: 'email',
        title: 'Intercepted Outbound Email',
        sender: 'Billing Dept',
        content: 'Attachment: Q3_Claims_Master.xlsx. \nHey team, here are the claims to process. Let me know if you need any other patient info.'
      },
      actions: [
        {
          text: 'Deploy an automated Data Loss Prevention (DLP) system to block outbound PHI.',
          effects: { compliance: 20, budget: -25000, morale: -10 },
          next_node_id: 'implement_dlp'
        },
        {
          text: 'Mandate a new policy and conduct mandatory email security training.',
          effects: { compliance: 5, budget: -5000, morale: -15 },
          next_node_id: 'training_dlp'
        }
      ]
    },
    implement_dlp: {
      id: 'implement_dlp',
      title: 'DLP Activated',
      situation: 'The DLP system begins blocking dozens of emails a day. Staff are annoyed by the false positives, but mass exfiltration of PHI via email is virtually impossible now.',
      actions: [
        {
          text: 'Conclude Act 2 Audit',
          effects: {},
          next_node_id: 'end_act_2_success'
        }
      ]
    },
    training_dlp: {
      id: 'training_dlp',
      title: 'Human Firewall',
      situation: 'Training helps, but humans make mistakes. Without technical controls, it\'s only a matter of time before another spreadsheet slips out.',
      actions: [
        {
          text: 'Conclude Act 2 Audit',
          effects: {},
          next_node_id: 'end_act_2_success'
        }
      ]
    },
    end_act_2_success: {
      id: 'end_act_2_success',
      title: 'Act 2 Complete: Security Hardened',
      situation: 'You have significantly upgraded the hospital\'s security posture. From physical access controls and MDM to modern disaster recovery limits, the technical and physical safeguards are much stronger.',
      evidence: {
        type: 'report',
        title: 'Final Audit Report: Phase 2',
        content: 'The Covered Entity has successfully modernized its technical infrastructure to align with the HIPAA Security Rule requirements.'
      },
      actions: [
        {
          text: 'Proceed to Act 3: Third-Party Risk',
          effects: {},
          next_node_id: 'act_3_start'
        }
      ]
    },
    act_3_start: {
      id: 'act_3_start',
      title: 'Act 3: The Cloud Migration',
      situation: 'The hospital board is pushing to move predictive analytics to a new SaaS vendor called "CloudHealth AI". As the auditor, you must ensure this third-party vendor complies with HIPAA before any PHI is transferred. The vendor is eager to close the deal.',
      evidence: {
        type: 'email',
        title: 'Vendor Pitch: CloudHealth AI',
        sender: 'Sales @ CloudHealth',
        content: 'We are 100% HIPAA compliant! Just sign our standard terms of service and we can start ingesting your EMR data today to provide life-saving insights.'
      },
      actions: [
        {
          text: 'Request to review their Business Associate Agreement (BAA).',
          effects: { compliance: 10 },
          next_node_id: 'cloudhealth_baa'
        },
        {
          text: 'Sign the standard Terms of Service to speed up the deployment.',
          effects: { compliance: -30, budget: 10000, morale: 10 },
          next_node_id: 'no_baa_signed'
        }
      ]
    },
    no_baa_signed: {
      id: 'no_baa_signed',
      title: 'A Critical Omission',
      situation: 'You authorized the transfer of PHI without a Business Associate Agreement. Under HIPAA, this is an automatic violation, regardless of how secure the vendor actually is.',
      actions: [
        {
          text: 'Halt the transfer and demand a BAA.',
          effects: { compliance: 15, morale: -10 },
          next_node_id: 'cloudhealth_baa'
        }
      ]
    },
    cloudhealth_baa: {
      id: 'cloudhealth_baa',
      title: 'The Business Associate Agreement',
      situation: 'You review CloudHealth\'s standard BAA. It contains a clause stating: "Business Associate is not responsible for breaches caused by Covered Entity\'s misconfiguration of the cloud environment." It also lacks a timeframe for breach notification.',
      evidence: {
        type: 'policy',
        title: 'Draft BAA - CloudHealth AI',
        content: 'Section 4: Breach Notification. Business Associate shall notify Covered Entity of any unauthorized disclosure of PHI without unreasonable delay.'
      },
      actions: [
        {
          text: 'Demand a strict 24-hour breach notification window and shared liability.',
          effects: { compliance: 15, budget: -5000, morale: -5 },
          next_node_id: 'cloudhealth_soc2'
        },
        {
          text: 'Accept their standard BAA to avoid legal fees.',
          effects: { compliance: -10, budget: 5000 },
          next_node_id: 'cloudhealth_soc2'
        }
      ]
    },
    cloudhealth_soc2: {
      id: 'cloudhealth_soc2',
      title: 'Trust, but Verify: SOC2',
      situation: 'With the BAA handled, you ask for proof of their security posture. CloudHealth AI provides a SOC2 Type I report from two years ago, claiming a Type II is "in progress".',
      evidence: {
        type: 'report',
        title: 'SOC2 Type I - Executive Summary',
        content: 'The controls were designed appropriately as of December 2022. (Note: Type I only tests design at a point in time, not operating effectiveness over time).'
      },
      actions: [
        {
          text: 'Halt the project until a current SOC2 Type II report is provided.',
          effects: { compliance: 20, morale: -15 },
          next_node_id: 'tprm_audit'
        },
        {
          text: 'Accept the Type I report but mandate a right-to-audit clause.',
          effects: { compliance: 5, budget: -2000 },
          next_node_id: 'tprm_audit'
        },
        {
          text: 'Accept their verbal assurance that security is tight.',
          effects: { compliance: -20, morale: 10 },
          next_node_id: 'tprm_audit'
        }
      ]
    },
    tprm_audit: {
      id: 'tprm_audit',
      title: 'Third-Party Risk Management',
      situation: 'You dig deeper into CloudHealth AI\'s architecture. You discover they use AWS for hosting, but they also outsource their customer support to a third-party call center offshore.',
      evidence: {
        type: 'policy',
        title: 'Data Flow Diagram',
        content: 'EMR -> CloudHealth API (AWS) -> Offshore Support Desk (Read-Only Access to PHI for troubleshooting).'
      },
      actions: [
        {
          text: 'Investigate the offshore Subcontractors.',
          effects: { compliance: 10 },
          next_node_id: 'subcontractor_review'
        },
        {
          text: 'Focus on the API Security connection instead.',
          effects: { compliance: 5 },
          next_node_id: 'api_security'
        }
      ]
    },
    subcontractor_review: {
      id: 'subcontractor_review',
      title: 'The Subcontractor Chain',
      situation: 'HIPAA requires that Business Associates ensure their subcontractors also sign a BAA and comply with the Security Rule. CloudHealth AI admits they do not have a BAA with the offshore call center.',
      evidence: {
        type: 'email',
        title: 'RE: Offshore Support BAA',
        sender: 'Compliance @ CloudHealth',
        content: 'We didn\'t think we needed one since they only have "read-only" access and cannot download the records.'
      },
      actions: [
        {
          text: 'Demand they sign a BAA with the subcontractor or restrict their access to de-identified data.',
          effects: { compliance: 25, budget: -5000, morale: -10 },
          next_node_id: 'data_ownership'
        },
        {
          text: 'Let it slide since it is read-only access.',
          effects: { compliance: -30, budget: 0 },
          next_node_id: 'data_ownership'
        }
      ]
    },
    api_security: {
      id: 'api_security',
      title: 'API Security Integration',
      situation: 'The connection between your EMR and CloudHealth AI uses a static API key that is passed in the URL parameters, rather than a secure OAuth token or bearer header.',
      evidence: {
        type: 'report',
        title: 'API Penetration Test',
        content: 'CRITICAL: Static API keys in URL parameters are often logged by intermediate proxies and web servers, exposing access to the cloud environment.'
      },
      actions: [
        {
          text: 'Force development to implement OAuth 2.0 with short-lived tokens.',
          effects: { compliance: 20, budget: -15000, morale: -15 },
          next_node_id: 'data_ownership'
        },
        {
          text: 'Accept the static key but put it in an HTTP header instead.',
          effects: { compliance: 10, budget: -2000 },
          next_node_id: 'data_ownership'
        }
      ]
    },
    data_ownership: {
      id: 'data_ownership',
      title: 'Data Return and Destruction',
      situation: 'The contract is almost finalized. You review the termination clause. It states that upon termination, CloudHealth AI will "delete the data within 180 days." HIPAA requires PHI to be returned or destroyed as soon as feasible.',
      evidence: {
        type: 'policy',
        title: 'Contract: Termination Clause',
        content: 'Upon contract termination, Vendor retains the right to use aggregated, anonymized data indefinitely. Raw PHI will be purged within 180 days.'
      },
      actions: [
        {
          text: 'Require a 30-day destruction guarantee and a Certificate of Destruction.',
          effects: { compliance: 15, budget: -2000 },
          next_node_id: 'audit_report'
        },
        {
          text: 'Accept the 180-day window.',
          effects: { compliance: -10 },
          next_node_id: 'audit_report'
        }
      ]
    },
    audit_report: {
      id: 'audit_report',
      title: 'The Final Evaluation',
      situation: 'The audit is complete. You have investigated the reception desk, secured the server room, handled ransomware, and vetted a major cloud vendor. It is time to present your final report to the Hospital Board and the Office for Civil Rights (OCR).',
      evidence: {
        type: 'report',
        title: 'Final HIPAA Audit Compilation',
        content: 'Compiling Compliance, Budget, and Morale metrics...\nPreparing final disposition...'
      },
      actions: [
        {
          text: 'Submit Final Report (Low Compliance)',
          effects: {},
          next_node_id: 'ending_fired',
          required_conditions: [
            { metric: 'compliance', operator: 'lt', value: 40 }
          ]
        },
        {
          text: 'Submit Final Report (Bankrupt)',
          effects: {},
          next_node_id: 'ending_bankrupt',
          required_conditions: [
            { metric: 'compliance', operator: 'gte', value: 40 },
            { metric: 'budget', operator: 'lte', value: 0 }
          ]
        },
        {
          text: 'Submit Final Report (Staff Mutiny)',
          effects: {},
          next_node_id: 'ending_mutiny',
          required_conditions: [
            { metric: 'compliance', operator: 'gte', value: 40 },
            { metric: 'budget', operator: 'gt', value: 0 },
            { metric: 'morale', operator: 'lte', value: 20 }
          ]
        },
        {
          text: 'Submit Final Report (Master Auditor)',
          effects: {},
          next_node_id: 'ending_master',
          required_conditions: [
            { metric: 'compliance', operator: 'gte', value: 40 },
            { metric: 'budget', operator: 'gt', value: 0 },
            { metric: 'morale', operator: 'gt', value: 20 }
          ]
        }
      ]
    },
    ending_fired: {
      id: 'ending_fired',
      title: 'Ending: Fired & Fined',
      situation: 'Your final compliance score is abysmal. You ignored critical breaches, accepted weak BAAs, and left endpoints unencrypted. The OCR conducted a surprise audit and found systemic willful neglect. St. Jude Tech Hospital was fined $3.5 million. The board fired you immediately, and your name is blacklisted in the healthcare compliance industry.',
      evidence: {
        type: 'email',
        title: 'Notice of Termination',
        sender: 'Hospital Board',
        content: 'Effective immediately, your employment is terminated. Please leave your badge at the desk. Legal will be in touch regarding the OCR fines.'
      },
      actions: [
        {
          text: 'Restart Simulation',
          effects: { compliance: 50, budget: 100000, morale: 100 },
          next_node_id: 'start'
        }
      ]
    },
    ending_bankrupt: {
      id: 'ending_bankrupt',
      title: 'Ending: Perfect Compliance, Zero Budget',
      situation: 'Your security posture is impenetrable. You implemented biometric locks, enterprise MDM, continuous cloud replication, and fired anyone who made a mistake. The hospital is a fortress. Unfortunately, you spent every dime the hospital had. St. Jude Tech cannot afford to pay its utility bills or buy medical supplies, and is forced to file for Chapter 11 bankruptcy.',
      evidence: {
        type: 'report',
        title: 'Financial Insolvency Declaration',
        content: 'While no data breaches occurred, the exorbitant cost of security infrastructure has rendered the facility financially insolvent.'
      },
      actions: [
        {
          text: 'Restart Simulation',
          effects: { compliance: 50, budget: 100000, morale: 100 },
          next_node_id: 'start'
        }
      ]
    },
    ending_mutiny: {
      id: 'ending_mutiny',
      title: 'Ending: The Staff Mutiny',
      situation: 'Your compliance score is high, and you stayed within budget. But your draconian measures—firing staff for minor infractions, banning personal devices entirely, and adding layers of red tape—have destroyed staff morale. The doctors and nurses staged a walkout. Without clinicians, the hospital cannot function. You protected the data, but lost the people who generate it.',
      evidence: {
        type: 'chat',
        title: 'Nurses Union Channel',
        sender: 'Union Rep',
        content: 'We refuse to work under this auditor\'s tyrannical regime. We are healers, not criminals. The strike begins at midnight.'
      },
      actions: [
        {
          text: 'Restart Simulation',
          effects: { compliance: 50, budget: 100000, morale: 100 },
          next_node_id: 'start'
        }
      ]
    },
    ending_master: {
      id: 'ending_master',
      title: 'Ending: The Master Auditor',
      situation: 'Congratulations! You successfully balanced the triad of healthcare compliance. You enforced strict rules where necessary (BAAs, MDM, Access Controls) but showed restraint and diplomacy with the staff. You protected the hospital from OCR fines without bankrupting the facility or causing a mutiny. You are a true Master Auditor.',
      evidence: {
        type: 'email',
        title: 'Commendation',
        sender: 'Chief Executive Officer',
        content: 'Outstanding work. You navigated incredibly complex HIPAA regulations, secured our infrastructure, and kept the hospital running smoothly. We are promoting you to Chief Information Security Officer (CISO).'
      },
      actions: [
        {
          text: 'Play Again',
          effects: { compliance: 50, budget: 100000, morale: 100 },
          next_node_id: 'start'
        }
      ]
    }
  }
};
