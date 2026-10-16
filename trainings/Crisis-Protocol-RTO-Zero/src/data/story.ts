import { GameNode } from '../types';

export const storyData: Record<string, GameNode> = {
  start: {
    id: 'start',
    title: '03:00 AM - CRITICAL ALERT: ANOMALOUS ENCRYPTION ACTIVITY',
    description: 'You are the Business Continuity Director of GlobalLogix Financials. At 03:00 AM, the NOC awakens you with a Priority 1 incident. A ransomware strain, identified by preliminary heuristics as a LockBit 3.0 variant, is rapidly propagating through the primary Data Center (DC-01) in Ashburn. Active Directory domain controllers are dropping offline, preventing authentication. High I/O wait times and rapidly changing file hashes indicate mass encryption on the core Tier-1 database arrays. The ISO 27001 A.17 Information Security Continuity plan requires immediate assessment and containment. The RTO (Recovery Time Objective) for critical financial systems is 24 hours. The clock starts now.',
    evidence_panel: [
      '[03:00:12] ALERT: SIEM detected lateral movement via SMB (Port 445).',
      '[03:01:45] CRITICAL: Domain Controller DC01.global.local unreachable.',
      '[03:03:22] WARN: Storage Array 1 reported anomalous snapshot deletion.'
    ],
    choices: [
      {
        id: 'c_global_blackout',
        text: 'Pull the plugs globally (Physical Severance).',
        modifiers: {
          rto_hours: -1,
          financial_loss_dollars: 500000,
          reputation_percent: -5
        },
        next_node_id: 'global_blackout'
      },
      {
        id: 'c_subnet_isolation',
        text: 'Apply targeted ACLs to isolate database subnets.',
        modifiers: {
          rto_hours: -2,
          data_loss_hours: 1,
          financial_loss_dollars: 100000
        },
        next_node_id: 'subnet_isolation'
      }
    ]
  },
  global_blackout: {
    id: 'global_blackout',
    title: 'DIRECTIVE: GLOBAL NETWORK SEVERANCE',
    description: 'Invoking the highest level of emergency containment, you order the core switches to drop all BGP routes and physically sever external uplinks. This immediately stops the lateral spread of the ransomware, effectively air-gapping the primary DC. However, this action crashes the entire business operations worldwide. ATMs are offline, trading platforms are returning 503 errors, and global branch offices have lost access to the core ERP. You have guaranteed containment but at a devastating immediate cost to availability.',
    evidence_panel: [
      '[03:10:00] INFO: BGP sessions terminated. AS9999 offline.',
      '[03:10:15] CRITICAL: Loss of heartbeat from 15 regional offices.',
      '[03:11:00] ALERT: Customer portal HTTP 503 Service Unavailable.'
    ],
    choices: [
      {
        id: 'c_analyze_logs',
        text: 'Analyze network logs to understand the blast radius.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'analyze_logs'
      },
      {
        id: 'c_ceo_call',
        text: 'Field the incoming call from the frantic CEO.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'ceo_call'
      }
    ]
  },
  subnet_isolation: {
    id: 'subnet_isolation',
    title: 'DIRECTIVE: TARGETED SUBNET ISOLATION',
    description: 'Opting for a surgical approach, you instruct the network team to apply ACLs to isolate the database VLANs and Active Directory segments. This leaves non-critical services and some read-only web servers online, preserving a facade of normalcy. However, the ransomware is polymorphic. While the main DBs are isolated, the infection is still moving through workstation segments and secondary application servers. The containment is leaky.',
    evidence_panel: [
      '[03:15:00] INFO: ACLs applied to VLAN 100, 101, 200.',
      '[03:18:22] WARN: Anomalous traffic detected on VLAN 50 (App Tier).',
      '[03:22:11] CRITICAL: File share \\\\FS02\\Marketing reporting mass file extensions change.'
    ],
    choices: [
      {
        id: 'c_read_note',
        text: 'Attempt to review the threat actor\'s communications.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'read_ransom_note'
      },
      {
        id: 'c_it_triage',
        text: 'Coordinate with IT staff to track the spread.',
        modifiers: { rto_hours: -2, financial_loss_dollars: 50000 },
        next_node_id: 'it_staff_triage'
      }
    ]
  },
  analyze_logs: {
    id: 'analyze_logs',
    title: 'FORENSIC TRIAGE: LOG ANALYSIS',
    description: 'You dig into the SIEM and firewall logs. The initial vector appears to be a compromised service account utilizing legitimate VPN credentials, followed by privilege escalation. The ransomware executed via a centralized GPO push, maximizing its distribution before the Domain Controllers were encrypted. The logs confirm that while the primary DC is severely impacted, the replication link to the Disaster Recovery (DR) site in US-EAST-2 was severed manually just in time. The DR site is currently safe, but the exact RPO (Recovery Point Objective) drift needs to be calculated.',
    evidence_panel: [
      '[03:25:00] SEC: Login success for svc_backup from IP 192.168.10.55.',
      '[03:25:05] SEC: Privilege escalation detected (CVE-2022-XXXXX).',
      '[03:26:00] SYS: Group Policy \'Deploy_Security_Update\' modified.'
    ],
    choices: [
      {
        id: 'c_dr_eval',
        text: 'Begin evaluating DR site activation.',
        modifiers: { rto_hours: -2 },
        next_node_id: 'dr_activation_eval'
      },
      {
        id: 'c_read_note2',
        text: 'Review the threat actor\'s ransom note.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'read_ransom_note'
      }
    ]
  },
  read_ransom_note: {
    id: 'read_ransom_note',
    title: 'THREAT ACTOR COMMUNICATIONS: THE RANSOM NOTE',
    description: 'IT Operations forwards a copy of a readme.txt file found on a surviving administrative jump box. The note confirms it is the LockBit group. They claim to have exfiltrated 5TB of sensitive customer financial data prior to encryption. They demand a payment of $10 Million USD in Monero within 72 hours, or they will publish the data on their leak site. This shifts the incident from an availability crisis (ISO 27001 A.17) to a severe data breach (A.16 Information Security Incident Management).',
    evidence_panel: [
      '[FILE] Readme.txt: "Your network is encrypted and data stolen."',
      '[TOR] Link provided for \'negotiation portal\'.',
      '[SYS] DLP (Data Loss Prevention) logs from 01:00 AM show 5TB egress.'
    ],
    choices: [
      {
        id: 'c_board_esc',
        text: 'Escalate immediately to the Board of Directors.',
        modifiers: { rto_hours: -1, reputation_percent: -5 },
        next_node_id: 'board_escalation'
      },
      {
        id: 'c_legal',
        text: 'Notify Legal and Compliance teams.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'legal_compliance'
      }
    ]
  },
  ceo_call: {
    id: 'ceo_call',
    title: 'EXECUTIVE INTERVENTION: CEO CALL',
    description: 'Your phone rings. It\'s the CEO, Richard Vance. He is frantic. "Why is everything dark? The board is waking up, the Asian markets are opening in two hours, and I have nothing to tell them. Turn the systems back on!" Managing executive expectations during a crisis is paramount. You must explain that restoring systems without sanitization will result in re-infection, violating fundamental Business Continuity principles.',
    evidence_panel: [
      '[03:30:00] COMM: Incoming Call - CEO Vance.',
      '[03:30:15] COMM: "Are we bankrupt? Give me a timeline!"',
      '[03:31:00] COMM: "Can we just pay them and get it over with?"'
    ],
    choices: [
      {
        id: 'c_firm_ceo',
        text: 'Firmly explain the need for containment and forensics.',
        modifiers: { rto_hours: -1, reputation_percent: 2 },
        next_node_id: 'it_staff_triage'
      },
      {
        id: 'c_placate_ceo',
        text: 'Placate the CEO with an aggressive, risky RTO target.',
        modifiers: { rto_hours: -1, reputation_percent: -5, financial_loss_dollars: 100000 },
        next_node_id: 'dr_activation_eval'
      }
    ]
  },
  it_staff_triage: {
    id: 'it_staff_triage',
    title: 'INCIDENT COMMAND: IT STAFF TRIAGE',
    description: 'You convene an emergency bridge with the core IT infrastructure leads. The environment is chaotic. The storage team reports the SAN snapshots were deleted. The virtualization team states vCenter is offline. You need to establish order and delegate tasks according to the documented DR runbooks. You order the networking team to verify the DR link status and the identity team to prepare for an Active Directory rebuild.',
    evidence_panel: [
      '[03:35:00] AUDIO: "vCenter is completely gone. I can\'t even ping the hosts."',
      '[03:36:12] AUDIO: "Did the immutable backups survive?"',
      '[03:38:00] SYS: Establishing secure out-of-band communication channel.'
    ],
    choices: [
      {
        id: 'c_dr_sync_chk',
        text: 'Verify the integrity of the DR site and immutable backups.',
        modifiers: { rto_hours: -2 },
        next_node_id: 'dr_sync_check'
      },
      {
        id: 'c_ad_rebuild_start',
        text: 'Focus on rebuilding the core identity layer (AD) first.',
        modifiers: { rto_hours: -3 },
        next_node_id: 'ad_rebuild'
      }
    ]
  },
  dr_activation_eval: {
    id: 'dr_activation_eval',
    title: 'BCP DIRECTIVE: EVALUATE DR ACTIVATION',
    description: 'You must decide whether to formally declare a disaster and initiate a full failover to the secondary site (US-EAST-2). The Business Impact Analysis (BIA) dictates that Tier 1 financial systems must be restored within 24 hours. Activating DR is a one-way street; it will invalidate the current state of the primary site and require a complex failback later. Moreover, you must ensure the DR site is completely isolated from the ransomware\'s blast radius.',
    evidence_panel: [
      '[03:45:00] DOC: Reviewing BIA for Tier 1 Systems.',
      '[03:46:00] SYS: DR Site readiness check initiated.',
      '[03:48:00] WARN: Failing over now will result in 4 hours of RPO drift.'
    ],
    choices: [
      {
        id: 'c_initiate_dr',
        text: 'Declare a disaster and initiate DR failover sequence.',
        modifiers: { rto_hours: -2, financial_loss_dollars: 250000 },
        next_node_id: 'dr_sync_check'
      },
      {
        id: 'c_delay_dr',
        text: 'Delay failover to assess primary site recovery options.',
        modifiers: { rto_hours: -3, data_loss_hours: 1 },
        next_node_id: 'san_storage_recovery'
      }
    ]
  },
  dr_sync_check: {
    id: 'dr_sync_check',
    title: 'DR VALIDATION: INTEGRITY CHECK',
    description: 'Before bringing the DR systems online, the storage engineers check the replication logs. The good news: the replication link was severed early enough to prevent the encrypted files from overwriting the DR SAN. The bad news: the abrupt severance caused database corruption in the DR SQL clusters. You have an RPO drift of 4 hours, and you will need to manually replay transaction logs from an offline backup vault to achieve a consistent state.',
    evidence_panel: [
      '[03:55:00] LOG: Replication severed at 03:02:11.',
      '[03:56:00] ALERT: DB_CLUSTER_DR reports inconsistent state.',
      '[03:58:00] SYS: Estimated time to replay transaction logs: 3 hours.'
    ],
    choices: [
      {
        id: 'c_manual_replay',
        text: 'Authorise manual log replay (Safe but slow).',
        modifiers: { rto_hours: -4, data_loss_hours: 4 },
        next_node_id: 'public_relations_prep'
      },
      {
        id: 'c_force_mount',
        text: 'Attempt a risky force-mount of databases to save time.',
        modifiers: { rto_hours: -1, data_loss_hours: 8, reputation_percent: -10 },
        next_node_id: 'containment_breach'
      }
    ]
  },
  containment_breach: {
    id: 'containment_breach',
    title: 'CRITICAL ALERT: CONTAINMENT BREACH',
    description: 'By rushing the DR recovery or failing to properly isolate the subnets earlier, a dormant ransomware payload triggered within the DR environment. The US-EAST-2 secondary site is now experiencing active encryption. The situation has escalated from a primary site failure to a complete organizational compromise. The RTO clock is severely depleted as you now have no warm standby environment.',
    evidence_panel: [
      '[04:15:00] CRITICAL: High I/O detected on DR-SAN-01.',
      '[04:16:00] ALERT: .lockbit extensions found in US-EAST-2.',
      '[04:20:00] SYS: Total loss of secondary site viability.'
    ],
    choices: [
      {
        id: 'c_ir_engage',
        text: 'Engage third-party Incident Response and Forensics.',
        modifiers: { rto_hours: -2, financial_loss_dollars: 150000 },
        next_node_id: 'forensic_engagement'
      },
      {
        id: 'c_board_fail',
        text: 'Escalate catastrophic failure to the Board.',
        modifiers: { rto_hours: -1, reputation_percent: -20, financial_loss_dollars: 500000 },
        next_node_id: 'board_escalation'
      }
    ]
  },
  board_escalation: {
    id: 'board_escalation',
    title: 'EXECUTIVE BRIEFING: BOARD OF DIRECTORS',
    description: 'The Board of Directors convenes an emergency virtual meeting. You must present the facts: GlobalLogix has suffered a massive ransomware attack, 5TB of data has been exfiltrated, and Tier-1 systems are offline. The board demands to know the financial liability and whether the cyber insurance policy will cover the ransom and recovery costs. You must balance transparency with the lack of concrete forensic data.',
    evidence_panel: [
      '[04:30:00] COMM: Board Meeting Commenced.',
      '[04:35:00] DOC: Cyber Insurance Policy limits reviewed.',
      '[04:40:00] COMM: Board Chair: "What is our legal exposure?"'
    ],
    choices: [
      {
        id: 'c_rec_legal',
        text: 'Recommend bringing in external legal counsel immediately.',
        modifiers: { rto_hours: -1, financial_loss_dollars: 50000 },
        next_node_id: 'legal_compliance'
      },
      {
        id: 'c_rec_ir',
        text: 'Recommend engaging professional IR and ransom negotiators.',
        modifiers: { rto_hours: -1, financial_loss_dollars: 100000 },
        next_node_id: 'forensic_engagement'
      }
    ]
  },
  legal_compliance: {
    id: 'legal_compliance',
    title: 'REGULATORY RESPONSE: LEGAL & COMPLIANCE',
    description: 'The General Counsel and Chief Compliance Officer join the war room. Given the exfiltration of customer financial data, the company is subject to strict regulatory notification timelines (e.g., GDPR 72-hour rule, SEC cyber disclosure rules). The CCO emphasizes that paying the ransom might violate OFAC sanctions depending on the threat actor\'s identity. The focus shifts to documenting all actions for the inevitable regulatory audits.',
    evidence_panel: [
      '[04:45:00] DOC: SEC Form 8-K draft initiated.',
      '[04:48:00] WARN: OFAC compliance check required before any payment.',
      '[04:55:00] SYS: Activating legal hold on all communication logs.'
    ],
    choices: [
      {
        id: 'c_pr_focus',
        text: 'Prioritize drafting the public PR statement.',
        modifiers: { rto_hours: -2 },
        next_node_id: 'public_relations_prep'
      },
      {
        id: 'c_tech_focus',
        text: 'Shift focus back to technical recovery of core infrastructure.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'ad_rebuild'
      }
    ]
  },
  forensic_engagement: {
    id: 'forensic_engagement',
    title: 'EXTERNAL EXPERTISE: IR RETAINER ACTIVATED',
    description: 'You authorize the activation of your third-party Incident Response (IR) retainer. Their elite forensic analysts remotely connect to your out-of-band management network. They deploy EDR sensors to surviving endpoints and begin capturing memory dumps. Their initial assessment confirms the LockBit variant and identifies several persistent backdoors left by the attackers.',
    evidence_panel: [
      '[05:00:00] SYS: IR firm granted VPN access to management VLAN.',
      '[05:15:00] ALERT: IR detects Cobalt Strike beacons on 5 servers.',
      '[05:30:00] INFO: IR firm establishes clean \'green zone\' for rebuilding.'
    ],
    choices: [
      {
        id: 'c_ad_greenzone',
        text: 'Focus on restoring Active Directory in the \'green zone\'.',
        modifiers: { rto_hours: -3 },
        next_node_id: 'ad_rebuild'
      },
      {
        id: 'c_pr_briefing',
        text: 'Prepare a technical briefing for the upcoming PR release.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'public_relations_prep'
      }
    ]
  },
  public_relations_prep: {
    id: 'public_relations_prep',
    title: 'CRISIS COMMUNICATIONS: PR STRATEGY',
    description: 'The media has caught wind of the outage. Twitter/X is filled with customers complaining about frozen accounts. The PR team needs a statement. If you are too vague, the market will panic. If you are too detailed, you risk legal exposure. You must craft a message that acknowledges the \'technical disruption\' while assuring customers that \'data integrity is our highest priority\', even though you know 5TB has been exfiltrated.',
    evidence_panel: [
      '[05:35:00] NEWS: "GlobalLogix systems offline globally."',
      '[05:40:00] PR: Draft statement ready for approval.',
      '[05:45:00] COMM: "We are experiencing a network event..."'
    ],
    choices: [
      {
        id: 'c_pr_honest',
        text: 'Release transparent statement admitting a cyber attack.',
        modifiers: { rto_hours: -1, reputation_percent: -10, financial_loss_dollars: 200000 },
        next_node_id: 'san_storage_recovery'
      },
      {
        id: 'c_pr_vague',
        text: 'Release vague statement blaming a \'system upgrade\'.',
        modifiers: { rto_hours: -1, reputation_percent: -25, financial_loss_dollars: 500000 },
        next_node_id: 'san_storage_recovery'
      }
    ]
  },
  ad_rebuild: {
    id: 'ad_rebuild',
    title: 'CORE INFRASTRUCTURE: IDENTITY RESTORATION',
    description: 'Without Active Directory, nothing works. Authentication, DNS, and Group Policy are all dead. Working with the IR firm in the isolated \'green zone\', the identity team begins an authoritative restore of the Domain Controllers from immutable, air-gapped backups. It\'s a painstakingly slow process. Every account password must be forced to reset to prevent the attackers from using stolen credentials.',
    evidence_panel: [
      '[05:50:00] SYS: Authoritative AD restore initiated.',
      '[06:05:00] INFO: SYSVOL replication forced.',
      '[06:15:00] SEC: Global password reset policy applied.'
    ],
    choices: [
      {
        id: 'c_san_rec_next',
        text: 'Move on to recovering the storage arrays.',
        modifiers: { rto_hours: -3 },
        next_node_id: 'san_storage_recovery'
      }
    ]
  },
  san_storage_recovery: {
    id: 'san_storage_recovery',
    title: 'DATA RESTORATION: SAN RECOVERY',
    description: 'With a clean Active Directory coming online, the storage engineers attempt to recover the primary SAN. The attackers deleted the primary snapshots, but the immutable backup appliance (which uses a proprietary OS) successfully resisted the encryption. You begin the massive task of migrating petabytes of clean data back to the primary storage arrays. It will take days to complete fully, but Tier 1 services can be prioritized.',
    evidence_panel: [
      '[06:30:00] SYS: Immutable appliance integrity verified.',
      '[06:45:00] INFO: LUN presentation to VMWare cluster initiated.',
      '[07:00:00] SYS: Tier 1 DB restoration at 5%...'
    ],
    choices: [
      {
        id: 'c_end_act',
        text: 'End Act 1: The First 6 Hours.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'end_act_1'
      }
    ]
  },
  end_act_1: {
    id: 'end_act_1',
    title: 'ACT 1 CONCLUDED: THE RECOVERY BEGINS',
    description: 'The initial chaos has subsided into a grueling marathon. You have survived the first 6 hours of the crisis. Containment is established, forensics are underway, and the slow process of data restoration has begun. The RTO clock is heavily depleted, financial losses are mounting, and the threat of the exfiltrated data being leaked still hangs over the company. The true test of your Business Continuity Plan has only just begun.',
    evidence_panel: [
      '[SYS] Act 1 Objectives Complete.',
      '[BCP] Transitioning from Incident Response to Disaster Recovery phase.',
      '[TIME] Current Local Time: 09:00 AM.'
    ],
    choices: [
      {
        id: 'c_start_act2',
        text: 'Commence Act 2: Disaster Recovery',
        modifiers: {},
        next_node_id: 'act2_start'
      }
    ]
  },
  act2_start: {
    id: 'act2_start',
    title: 'ACT 2: DISASTER RECOVERY INITIATION',
    description: 'Primary DC is confirmed unrecoverable within the RTO. You must officially declare a disaster and pivot all recovery efforts to the US-EAST-2 secondary site. The first step is to validate the integrity of the backup repositories stored in the DR vault before we start mounting drives. The clock is relentlessly ticking down.',
    evidence_panel: [
      '[09:05:00] BCP: "Disaster Declared. Activating DR Runbook Alpha."',
      '[09:10:00] STORAGE: Mounting DR Vault to secure staging area.',
      '[09:15:00] SEC: Awaiting clearance to scan vault integrity.'
    ],
    choices: [
      {
        id: 'c_check_backups',
        text: 'Initiate DR Vault Integrity Verification.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act2_backup_integrity'
      }
    ]
  },
  act2_backup_integrity: {
    id: 'act2_backup_integrity',
    title: 'DR VAULT: BACKUP INTEGRITY DILEMMA',
    description: 'Storage admins have mounted the DR vault. We have a serious problem. The most recent snapshot taken 4 hours ago (right as the attack started) has a 15% chance of containing dormant ransomware payloads. The last known absolutely clean, air-gapped backup is 48 hours old. You must decide whether to risk a faster recovery with potential re-infection, or accept massive data loss for guaranteed safety.',
    evidence_panel: [
      '[09:20:00] WARN: Snapshot_4HR_AGO flagged by heuristic scanner (Low Confidence).',
      '[09:25:00] INFO: Snapshot_48HR_AGO validated against immutable hashes (100% Clean).',
      '[09:30:00] CFO: "If we lose 48 hours of trading data, we are facing SEC fines in the millions."'
    ],
    choices: [
      {
        id: 'c_restore_4hr',
        text: 'Mount the 4-hour snapshot (High Risk, Low Data Loss).',
        modifiers: { data_loss_hours: 4, financial_loss_dollars: 500000 },
        next_node_id: 'act2_restore_4hr'
      },
      {
        id: 'c_restore_48hr',
        text: 'Mount the 48-hour snapshot (Safe, High Data Loss).',
        modifiers: { data_loss_hours: 48, financial_loss_dollars: 3000000, reputation_percent: -10 },
        next_node_id: 'act2_restore_48hr'
      }
    ]
  },
  act2_restore_48hr: {
    id: 'act2_restore_48hr',
    title: 'RESTORING FROM 48-HOUR VAULT',
    description: 'You choose the safe route. The 48-hour backup is mounted. RPO (Recovery Point Objective) drift is now massive. 48 hours of global transactions are missing. The CFO is livid, warning of regulatory fines, but the systems are guaranteed clean. The IT team sighs in relief, knowing they aren\'t walking into another trap.',
    evidence_panel: [
      '[09:40:00] SYS: Mounting clean snapshot. Validating signatures.',
      '[10:15:00] SEC: Zero anomalies detected in mounted volumes.',
      '[10:30:00] DATA: 48 hours of delta transactions marked as UNRECOVERABLE.'
    ],
    choices: [
      {
        id: 'c_proceed_bia_48',
        text: 'Acknowledge data loss and proceed to service triage.',
        modifiers: { rto_hours: -2 },
        next_node_id: 'act2_bia_triage'
      }
    ]
  },
  act2_restore_4hr: {
    id: 'act2_restore_4hr',
    title: 'RESTORING FROM 4-HOUR SNAPSHOT',
    description: 'You risk the 4-hour snapshot to minimize data loss. It mounts successfully, but you must decide whether to run a deep heuristic scan before booting the VMs (costs 4 hours of RTO) or blind boot them immediately to get services up, gambling that the heuristics were a false positive.',
    evidence_panel: [
      '[09:40:00] SYS: Mounting risky snapshot. Volumes active.',
      '[09:45:00] SEC: "We strongly advise a deep scan before powering on the hypervisors."',
      '[09:50:00] BCP: "A deep scan will eat 4 hours of our RTO clock. We are already behind."'
    ],
    choices: [
      {
        id: 'c_deep_scan',
        text: 'Authorize Deep Heuristic Scan.',
        modifiers: { rto_hours: -4 },
        next_node_id: 'act2_deep_scan'
      },
      {
        id: 'c_blind_boot',
        text: 'Order a "Blind Boot" to save time.',
        modifiers: { rto_hours: -1, reputation_percent: -5 },
        next_node_id: 'act2_blind_boot'
      }
    ]
  },
  act2_deep_scan: {
    id: 'act2_deep_scan',
    title: 'DEEP HEURISTIC SCAN RESULTS',
    description: 'The deep scan churns for agonizing hours. Finally, it flags 3 dormant LockBit payloads hidden in the registry of the middleware application servers. You successfully prevented a secondary outbreak. The security team isolates and wipes the infected VMs. It was the right call, but the RTO clock has taken a severe beating.',
    evidence_panel: [
      '[10:00:00] SCAN: Scanning 14,000 VMDKs...',
      '[12:30:00] ALERT: LockBit.Payload.gen3 detected in AppServer-04, 05, 09.',
      '[13:45:00] SEC: Threats neutralized. Environment declared clean.'
    ],
    choices: [
      {
        id: 'c_proceed_bia_scan',
        text: 'Proceed to service triage with a clean environment.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act2_bia_triage'
      }
    ]
  },
  act2_blind_boot: {
    id: 'act2_blind_boot',
    title: 'BLIND BOOT: SECONDARY INFECTION',
    description: 'You blind boot the VMs to save time. Within 15 minutes of the hypervisors coming online, alarms blare. A dormant payload executes, instantly encrypting the middleware tier of the DR site. You have to physically power off the chassis, wipe the arrays, and start over from the 48-hour backup anyway. It is a catastrophic miscalculation.',
    evidence_panel: [
      '[09:55:00] SYS: Hypervisors powered on. Booting 400 VMs.',
      '[10:10:00] CRITICAL: Massive I/O spike detected on DR-SAN-02.',
      '[10:12:00] SEC: "PULL THE CABLES! IT\'S SPREADING AGAIN!"'
    ],
    choices: [
      {
        id: 'c_fall_back_48',
        text: 'Admit failure. Fall back to the 48-hour safe backup.',
        modifiers: { rto_hours: -6, reputation_percent: -20, financial_loss_dollars: 2000000, data_loss_hours: 44 },
        next_node_id: 'act2_bia_triage'
      }
    ]
  },
  act2_bia_triage: {
    id: 'act2_bia_triage',
    title: 'BUSINESS IMPACT ANALYSIS: TRIAGE',
    description: 'With the base infrastructure (AD, DNS, DBs) finally stable in DR, you must prioritize the application tiers. The BIA is in conflict. The Core Trading Floor is bleeding $5M an hour and needs the backend APIs. The Customer Portal being down is destroying public trust and generating thousands of support tickets. Internal HR and Payroll are offline, meaning staff haven\'t been paid during this crisis.',
    evidence_panel: [
      '[14:00:00] BIA: Reviewing Tier 1 Application Dependencies.',
      '[14:05:00] FIN: "If Trading isn\'t up by 3PM, we breach clearing house covenants."',
      '[14:10:00] PR: "Customers are organizing a class-action lawsuit on Reddit."'
    ],
    choices: [
      {
        id: 'c_restore_trading',
        text: 'Priority 1: Restore Core Trading Platform.',
        modifiers: { rto_hours: -2, reputation_percent: -5 },
        next_node_id: 'act2_restore_trading'
      },
      {
        id: 'c_restore_customer',
        text: 'Priority 1: Restore Retail Customer Portal.',
        modifiers: { rto_hours: -2, financial_loss_dollars: 1500000, reputation_percent: 5 },
        next_node_id: 'act2_restore_customer'
      },
      {
        id: 'c_restore_hr',
        text: 'Priority 1: Restore Internal HR & Payroll.',
        modifiers: { rto_hours: -2, financial_loss_dollars: 2000000, reputation_percent: -10 },
        next_node_id: 'act2_restore_hr'
      }
    ]
  },
  act2_restore_trading: {
    id: 'act2_restore_trading',
    title: 'PRIORITY: CORE TRADING PLATFORM',
    description: 'You prioritize the high-frequency trading platform. The institutional connections are re-established, and the financial hemorrhaging slows down significantly. However, millions of retail customers are still locked out of their web and mobile accounts. Social media is a warzone, and the SEC inquiries are intensifying due to lack of retail access.',
    evidence_panel: [
      '[16:00:00] FIX: FIX API gateways online. Institutional order flow resuming.',
      '[16:30:00] PR: #GlobalLogixDown trending #1 worldwide.',
      '[17:00:00] LEGAL: SEC demanding explanation for retail blackout.'
    ],
    choices: [
      {
        id: 'c_trading_to_resource',
        text: 'Acknowledge the PR hit and move to next recovery phase.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act2_resource_allocation'
      }
    ]
  },
  act2_restore_customer: {
    id: 'act2_restore_customer',
    title: 'PRIORITY: RETAIL CUSTOMER PORTAL',
    description: 'You prioritize the retail portal. Customers can finally log in, temporarily easing the PR nightmare. However, because the core trading backend isn\'t fully synced, account balances are showing stale data, and transactions are failing silently. The website is technically "up", but it\'s a facade, and the institutional bleeding continues unabated.',
    evidence_panel: [
      '[16:00:00] WEB: Web frontends active. Traffic spiking to 400%.',
      '[16:15:00] HELPDESK: "Users can log in but can\'t execute trades!"',
      '[16:45:00] FIN: Institutional clearing penalties exceed $5M.'
    ],
    choices: [
      {
        id: 'c_customer_to_resource',
        text: 'Accept the financial damage and move to next recovery phase.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act2_resource_allocation'
      }
    ]
  },
  act2_restore_hr: {
    id: 'act2_restore_hr',
    title: 'PRIORITY: INTERNAL HR & PAYROLL',
    description: 'You prioritize internal systems. Employees are paid, and internal communications are fully restored. Morale gets a slight bump, but the business continues to bleed millions, and customers remain locked out. The Board of Directors issues a formal reprimand, questioning why internal administrative tools were prioritized over revenue-generating systems during a catastrophic outage.',
    evidence_panel: [
      '[16:00:00] INT: Workday and internal SSO online.',
      '[16:30:00] HR: Payroll batch successfully processed.',
      '[17:00:00] BOARD: "Director of BCP is requested to explain prioritization strategy."'
    ],
    choices: [
      {
        id: 'c_hr_to_resource',
        text: 'Face the Board\'s wrath and move to next recovery phase.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act2_resource_allocation'
      }
    ]
  },
  act2_resource_allocation: {
    id: 'act2_resource_allocation',
    title: 'EXHAUSTION: RESOURCE ALLOCATION',
    description: 'It is now Hour 18 of the crisis. Your in-house IT team has been awake for over 36 hours. Cognitive fatigue is setting in. Mistakes are happening—a junior admin just accidentally deleted a static routing table, causing a 30-minute setback. You need to decide whether to authorize $1M to bring in an elite external cyber-recovery "Tiger Team" to take the keyboards, or push your exhausted staff to the finish line.',
    evidence_panel: [
      '[18:00:00] NOC: "We lost connectivity to the DR gateway. Someone fat-fingered a route."',
      '[18:15:00] HR: "Three engineers have been sent to medical for extreme exhaustion."',
      '[18:20:00] FIN: "External recovery team (Mandiant) on standby. Cost: $1M flat rate."'
    ],
    choices: [
      {
        id: 'c_hire_external',
        text: 'Authorize $1M for the External Tiger Team.',
        modifiers: { financial_loss_dollars: 1000000, reputation_percent: 2 },
        next_node_id: 'act2_hire_external'
      },
      {
        id: 'c_in_house',
        text: 'Deny the PO. Push the in-house team through the fatigue.',
        modifiers: { rto_hours: -3, reputation_percent: -5 },
        next_node_id: 'act2_in_house'
      }
    ]
  },
  act2_hire_external: {
    id: 'act2_hire_external',
    title: 'EXTERNAL RECOVERY TEAM DEPLOYED',
    description: 'You sign the $1M emergency PO. The external "Tiger Team" drops into the virtual war room. They are fresh, ruthless, and efficient. They take over the recovery consoles, utilizing automated playbooks. The speed of recovery increases dramatically, reducing the strain on your staff, but the budget is completely blown out of the water.',
    evidence_panel: [
      '[18:30:00] SYS: External Team authenticated via Bastion Host.',
      '[19:00:00] INFO: Automated recovery scripts deploying 50 VMs per minute.',
      '[19:30:00] NOC: "They just fixed in an hour what would take us a day."'
    ],
    choices: [
      {
        id: 'c_ext_to_cloud',
        text: 'Review system capacity as services come online.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act2_cloud_burst'
      }
    ]
  },
  act2_in_house: {
    id: 'act2_in_house',
    title: 'PUSHING THE IN-HOUSE TEAM',
    description: 'You deny the PO. "We built this, we fix it." Your team pushes through, sustained by adrenaline and caffeine. However, fatigue takes its inevitable toll. The recovery drags on. Misconfigured firewall rules cause rolling micro-outages during the spin-up, burning precious hours and further damaging customer confidence.',
    evidence_panel: [
      '[19:00:00] WARN: Firewall rule conflict. Dropping traffic to Auth servers.',
      '[20:30:00] SYS: Troubleshooting spanning-tree loop created by tired network admin.',
      '[21:00:00] BCP: "We are moving too slow. The RTO clock is almost zero."'
    ],
    choices: [
      {
        id: 'c_in_house_to_cloud',
        text: 'Resolve the errors and review system capacity.',
        modifiers: { rto_hours: -2, financial_loss_dollars: 200000 },
        next_node_id: 'act2_cloud_burst'
      }
    ]
  },
  act2_cloud_burst: {
    id: 'act2_cloud_burst',
    title: 'CAPACITY SHORTFALL: THE BOTTLENECK',
    description: 'As the final systems come online, a critical architectural flaw is revealed. The DR site was only provisioned for 70% of primary capacity to save costs. With all users globally trying to log in simultaneously to check their accounts, CPU contention is critical. The hypervisors are thrashing. You can authorize a "Cloud Burst" to AWS (expensive but seamless) or enforce aggressive load shedding (turning off non-essential services, angering internal departments).',
    evidence_panel: [
      '[21:30:00] ALERT: VMWARE Cluster CPU sustained at 98%.',
      '[21:35:00] WARN: Memory swapping detected. Latency increasing by 500ms.',
      '[21:40:00] ARCHITECT: "We need more compute now, or the whole cluster will panic."'
    ],
    choices: [
      {
        id: 'c_aws_burst',
        text: 'Authorize AWS Cloud Burst (High Cost, High Performance).',
        modifiers: { rto_hours: -1, financial_loss_dollars: 750000, reputation_percent: 5 },
        next_node_id: 'act2_aws_burst'
      },
      {
        id: 'c_load_shedding',
        text: 'Enforce Aggressive Load Shedding (Low Cost, High Internal Friction).',
        modifiers: { rto_hours: -2, reputation_percent: -5 },
        next_node_id: 'act2_load_shedding'
      }
    ]
  },
  act2_aws_burst: {
    id: 'act2_aws_burst',
    title: 'AWS CLOUD BURST AUTHORIZED',
    description: 'You spin up emergency, on-demand compute capacity in AWS and establish a high-speed site-to-site VPN. The workload balances out, and services stabilize for the end-users. It\'s a technical victory, but the financial cost of unreserved, massive AWS instances running enterprise workloads is staggering.',
    evidence_panel: [
      '[22:00:00] CLOUD: AWS Direct Connect established.',
      '[22:15:00] SYS: VMWare HCX migrating web-tier to AWS.',
      '[22:30:00] ALERT: CPU utilization stabilized at 65%.'
    ],
    choices: [
      {
        id: 'c_burst_to_end',
        text: 'Prepare the final Act 2 status report.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act2_end'
      }
    ]
  },
  act2_load_shedding: {
    id: 'act2_load_shedding',
    title: 'AGGRESSIVE LOAD SHEDDING',
    description: 'You throttle all non-essential workloads to save the core business. Reporting databases, analytics engines, and internal collaboration tools are forcibly powered down. The core trading and customer systems stabilize, but the business is operating completely in the dark without analytics or reporting capabilities.',
    evidence_panel: [
      '[22:00:00] SYS: Shutting down 150 non-critical VMs.',
      '[22:15:00] DATA: Tableau and PowerBI clusters offline.',
      '[22:30:00] EXEC: "How can we trade if we can\'t see the risk reports?!"'
    ],
    choices: [
      {
        id: 'c_shedding_to_end',
        text: 'Prepare the final Act 2 status report.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act2_end'
      }
    ]
  },
  act2_end: {
    id: 'act2_end',
    title: 'ACT 2 CONCLUDED: THE BARE METAL',
    description: 'Act 2 comes to a close. The DR site is online, though battered. Data loss has occurred, the RTO clock is nearly exhausted, and the financial impact of the recovery effort itself is massive. However, the business is technically breathing. Next, you must face the external fallout: regulators, the press, and the threat actors who still hold your stolen 5TB of data.',
    evidence_panel: [
      '[SYS] Act 2 Objectives Complete.',
      '[BCP] Core infrastructure functional at secondary site.',
      '[TIME] Current Local Time: 23:45 PM.'
    ],
    choices: [
      {
        id: 'c_start_act3',
        text: 'Commence Act 3: The Fallout',
        modifiers: {},
        next_node_id: 'act3_start'
      }
    ]
  },
  act3_start: {
    id: 'act3_start',
    title: 'ACT 3: THE FALLOUT',
    description: 'It is Day 3. The technical recovery is mostly stable, but the war room is now filled with lawyers, PR executives, and compliance officers. News of the outage has leaked to the financial press. Your focus shifts from servers to survival. The legal team reminds you of the strict 72-hour regulatory reporting window for data breaches under GDPR and NIS2.',
    evidence_panel: [
      '[08:00:00] NEWS: Wall Street Journal: "GlobalLogix Plagued by Multi-Day Outage."',
      '[08:15:00] LEGAL: "We have 72 hours from discovery to notify the regulators."',
      '[08:30:00] SEC: Trading suspended on GLX stock pending corporate statement.'
    ],
    choices: [
      {
        id: 'c_reg_deadline',
        text: 'Review the Regulatory Deadline strategy.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act3_reg_deadline'
      }
    ]
  },
  act3_reg_deadline: {
    id: 'act3_reg_deadline',
    title: 'REGULATORY COMPLIANCE: THE 72-HOUR WINDOW',
    description: 'The 72-hour window is closing fast. The forensic team (Mandiant) has confirmed the exfiltration of 5TB of customer data, including PII. You must decide: Report the breach immediately with incomplete data (showing good faith but triggering immediate audits and panic), or delay until the last minute to gather more facts (risking massive fines if it leaks early).',
    evidence_panel: [
      '[09:00:00] COMPLIANCE: "If we miss the 72-hour window, fines could reach 4% of global turnover."',
      '[09:10:00] EXEC: "We don\'t even know exactly what they took yet! Delay the report!"',
      '[09:20:00] IR: "We can confirm PII was in the exfiltrated dataset."'
    ],
    choices: [
      {
        id: 'c_report_immediate',
        text: 'Report immediately to the regulators (Good faith, high scrutiny).',
        modifiers: { rto_hours: -2, reputation_percent: 5, financial_loss_dollars: 500000 },
        next_node_id: 'act3_report_immediate'
      },
      {
        id: 'c_report_delay',
        text: 'Delay reporting to the absolute last minute (High risk, better data).',
        modifiers: { rto_hours: -1, reputation_percent: -5 },
        next_node_id: 'act3_report_delay'
      }
    ]
  },
  act3_report_immediate: {
    id: 'act3_report_immediate',
    title: 'IMMEDIATE REGULATORY DISCLOSURE',
    description: 'You file the initial breach notifications with the ICO, SEC, and other relevant bodies. The regulators immediately launch formal investigations, assigning auditors to your firm. While the scrutiny is intense and legal costs skyrocket, your promptness earns a measure of leniency regarding potential punitive fines.',
    evidence_panel: [
      '[10:00:00] GOV: Official acknowledgment of breach notification received.',
      '[10:15:00] LEGAL: Regulators requesting immediate preservation of all network logs.',
      '[10:30:00] FIN: Legal retainer fees increased by $500K.'
    ],
    choices: [
      {
        id: 'c_to_pr_strategy',
        text: 'Move to draft the Public Relations statement.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act3_pr_strategy'
      }
    ]
  },
  act3_report_delay: {
    id: 'act3_report_delay',
    title: 'MAXIMIZING THE REGULATORY WINDOW',
    description: 'You choose to delay the official notification to gather more precise forensic data. The delay allows you to narrow down the affected customer lists, reducing the overall scope of the notification. However, rumors are swirling internally, and the tension in the executive suite is palpable. You are playing a dangerous game of chicken with the compliance deadline.',
    evidence_panel: [
      '[10:00:00] SEC: Unofficial inquiries increasing from regulatory bodies.',
      '[10:30:00] FORENSICS: Narrowed down PII exposure from 5TB to 2TB.',
      '[11:00:00] WARN: Internal Slack chatter indicates a high risk of unauthorized leaks.'
    ],
    choices: [
      {
        id: 'c_to_pr_strategy_delay',
        text: 'Draft the Public Relations statement before the deadline hits.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act3_pr_strategy'
      }
    ]
  },
  act3_pr_strategy: {
    id: 'act3_pr_strategy',
    title: 'PUBLIC RELATIONS: THE NARRATIVE',
    description: 'The stock exchange requires a public statement before trading resumes. The PR team presents two drafts. Draft A is radically transparent: admitting the ransomware, the data exfiltration, and the ongoing recovery. Draft B downplays the incident as a "complex system migration error" and omits the data theft, buying time but risking a massive scandal later.',
    evidence_panel: [
      '[12:00:00] PR: "Transparency hurts now. Lying destroys us later. Your call."',
      '[12:15:00] CEO: "If we admit data theft, the stock drops 20% today. I prefer Draft B."',
      '[12:30:00] LEGAL: "Draft B borders on securities fraud if the truth comes out."'
    ],
    choices: [
      {
        id: 'c_pr_transparent',
        text: 'Release Draft A: Radical Transparency.',
        modifiers: { reputation_percent: 10, financial_loss_dollars: 2000000 },
        next_node_id: 'act3_pr_transparent'
      },
      {
        id: 'c_pr_downplay',
        text: 'Release Draft B: Controlled Narrative (Downplay).',
        modifiers: { reputation_percent: -5, financial_loss_dollars: 0 },
        next_node_id: 'act3_pr_downplay'
      }
    ]
  },
  act3_pr_transparent: {
    id: 'act3_pr_transparent',
    title: 'RADICAL TRANSPARENCY EXECUTED',
    description: 'You release the transparent statement. The market reaction is swift and brutal. The stock plummets 18% upon opening. However, cybersecurity experts and industry analysts praise the company\'s honesty. While the financial hit is severe, you have seized control of the narrative and established a foundation for rebuilding trust.',
    evidence_panel: [
      '[13:00:00] NEWS: GlobalLogix admits to massive ransomware attack and data theft.',
      '[13:15:00] MARKET: GLX shares down 18%. Market cap reduced by billions.',
      '[13:30:00] SOCIAL: Sentiment analysis shows "anger" but also "respect for honesty."'
    ],
    choices: [
      {
        id: 'c_to_ransom',
        text: 'Acknowledge the market hit and monitor threat actor channels.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act3_ransom_contact'
      }
    ]
  },
  act3_pr_downplay: {
    id: 'act3_pr_downplay',
    title: 'THE COVER-UP AND THE LEAK',
    description: 'You release the vague statement. The stock market stabilizes, and the CEO is relieved. But the relief is short-lived. A disgruntled IT engineer, disgusted by the cover-up, leaks internal Slack logs to a prominent tech journalist. The article drops like a bomb. The company is now caught in a massive lie.',
    evidence_panel: [
      '[14:00:00] NEWS: "EXCLUSIVE: GlobalLogix Lied. Internal Docs Prove Ransomware & Data Theft."',
      '[14:15:00] MARKET: Trading halted due to extreme volatility. Stock in freefall.',
      '[14:30:00] LEGAL: SEC launches formal investigation into securities fraud.'
    ],
    choices: [
      {
        id: 'c_to_ransom_leak',
        text: 'Face the disastrous fallout and brace for the threat actors.',
        modifiers: { reputation_percent: -40, financial_loss_dollars: 5000000 },
        next_node_id: 'act3_ransom_contact'
      }
    ]
  },
  act3_ransom_contact: {
    id: 'act3_ransom_contact',
    title: 'THREAT ACTOR ULTIMATUM',
    description: 'The dark web timer is approaching zero. The LockBit actors contact you through the negotiation portal. They demand $10 Million USD in Monero to delete the 5TB of exfiltrated data. They provide a sample: thousands of unencrypted VIP customer dossiers. Paying might stop the leak, but it funds terrorism and offers no guarantees. Refusing means catastrophic public exposure of customer data.',
    evidence_panel: [
      '[15:00:00] TOR: "Time is up. Pay $10M or we publish everything."',
      '[15:10:00] SYS: Analyzing data sample... Confirmed authentic VIP records.',
      '[15:20:00] BOARD: "Can we guarantee they will actually delete it if we pay?"'
    ],
    choices: [
      {
        id: 'c_refuse_ransom',
        text: 'Refuse to pay. Let them leak the data.',
        modifiers: { reputation_percent: -15, financial_loss_dollars: 1000000 },
        next_node_id: 'act3_data_leaked'
      },
      {
        id: 'c_explore_pay',
        text: 'Explore paying the ransom. Consult Legal.',
        modifiers: { rto_hours: -1 },
        next_node_id: 'act3_legal_ofac'
      }
    ]
  },
  act3_data_leaked: {
    id: 'act3_data_leaked',
    title: 'DATA PUBLISHED ON DARK WEB',
    description: 'You hold your ground. The deadline passes. True to their word, the threat actors dump 5TB of highly sensitive customer data onto a public Tor leak site. Identity theft protection services are overwhelmed. Class-action lawsuits are filed within hours. The company\'s reputation is shattered, but you did not negotiate with terrorists.',
    evidence_panel: [
      '[16:00:00] TOR: 5TB archive "GLX_Full_Dump.zip" seeded via torrent.',
      '[16:30:00] LEGAL: Receiving influx of class-action lawsuit filings.',
      '[17:00:00] PR: "We are offering 3 years of free credit monitoring to all customers."'
    ],
    choices: [
      {
        id: 'c_to_final',
        text: 'Proceed to Final Incident Assessment.',
        modifiers: { reputation_percent: -20, financial_loss_dollars: 4000000 },
        next_node_id: 'act3_final_assessment'
      }
    ]
  },
  act3_legal_ofac: {
    id: 'act3_legal_ofac',
    title: 'LEGAL IMPLICATIONS: SANCTIONS COMPLIANCE',
    description: 'You consult with external counsel regarding payment. They run the threat actor\'s cryptocurrency wallets through the OFAC (Office of Foreign Assets Control) database. It\'s a match. The wallets are tied to a sanctioned nation-state. Paying them directly is a federal crime. The CEO suggests using an offshore "Shadow Broker" to obscure the payment origin, risking severe criminal liability for the executive team.',
    evidence_panel: [
      '[15:30:00] LEGAL: "Wallet address flagged. OFAC Sanctions List match."',
      '[15:45:00] COMPLIANCE: "Paying this is a felony. Period."',
      '[16:00:00] CEO: "Find an intermediary in a non-extradition jurisdiction. We must protect the data."'
    ],
    choices: [
      {
        id: 'c_pay_shadow',
        text: 'Use the Shadow Broker to pay the ransom (Illegal, high risk).',
        modifiers: { reputation_percent: -10, financial_loss_dollars: 12000000 },
        next_node_id: 'act3_pay_shadow'
      },
      {
        id: 'c_comply_ofac',
        text: 'Comply with OFAC. Refuse payment and face the leak.',
        modifiers: { reputation_percent: 5 },
        next_node_id: 'act3_data_leaked'
      }
    ]
  },
  act3_pay_shadow: {
    id: 'act3_pay_shadow',
    title: 'THE SHADOW BROKER',
    description: 'You authorize the illegal payment through a murky offshore intermediary. $12 Million is wired out. The threat actors acknowledge receipt and provide a video showing the "deletion" of your data. The data doesn\'t leak, but the FBI eventually traces the transaction. You and the CEO are now targets of a federal criminal investigation.',
    evidence_panel: [
      '[16:30:00] FIN: $12M untraceable wire transfer completed.',
      '[17:00:00] TOR: "Payment received. Data deleted. Pleasure doing business."',
      '[18:00:00] ALERT: Subpoena received from the Department of Justice.'
    ],
    choices: [
      {
        id: 'c_to_final_shadow',
        text: 'Proceed to Final Incident Assessment.',
        modifiers: { reputation_percent: -30, financial_loss_dollars: 2000000 },
        next_node_id: 'act3_final_assessment'
      }
    ]
  },
  act3_final_assessment: {
    id: 'act3_final_assessment',
    title: 'INCIDENT CLOSURE: AFTERMATH',
    description: 'The crisis has concluded. The technical environment is rebuilt, the regulatory filings are complete, and the media storm is slowly subsiding. The true cost of the incident is now clear. Review your final metrics to see if GlobalLogix Financials survived the worst week in its history.',
    evidence_panel: [
      '[SYS] Simulation Complete.',
      '[BCP] Incident Command officially stood down.',
      '[AUDIT] Post-mortem analysis compilation beginning.'
    ],
    choices: [
      {
        id: 'c_end_game',
        text: 'View Final Status',
        modifiers: {},
        next_node_id: 'post_incident_report'
      }
    ]
  }
};


