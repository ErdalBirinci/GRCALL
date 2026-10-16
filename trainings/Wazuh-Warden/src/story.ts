import { Scene } from './engine';

export const storyScenes: Record<string, Scene> = {
    start: {
        text: "[SYSTEM STARTUP COMPLETE]\nLoading modules: OSSEC, Suricata, Elastic Stack... [OK]\n\nWelcome to the Security Operations Center (SOC) of NovaTech. You are the new Security Manager. Your predecessor left the network completely blind after a minor breach.\n\nYour first task is crucial: You must establish visibility by deploying the Wazuh Warden (our central manager) and its agents across 500+ endpoints. We have Windows machines in HR, Linux servers in Engineering, and macOS devices for Executives. The Zero Trust Protocol demands total visibility. You cannot protect what you cannot see.",
        choices: [
            {
                label: "ACTION_01",
                text: "Initialize Deployment",
                desc: "Begin the Wazuh Agent rollout process.",
                integrityChange: 0,
                threatChange: 0,
                next: "deployment_strategy"
            }
        ]
    },
    deployment_strategy: {
        text: "The Wazuh agents need to be deployed to all endpoints. These agents act as our eyes and ears—monitoring files, checking configurations, and watching for vulnerabilities. \n\nWe have Ansible for the Linux servers and Active Directory (GPO) for Windows. However, some legacy Linux servers are known to be fragile under automated load.",
        choices: [
            {
                label: "STRAT_AUTO",
                text: "Full Automated Push",
                desc: "Deploy to all 500+ machines immediately using Ansible and GPO.",
                integrityChange: -15,
                threatChange: -10,
                next: "deploy_auto"
            },
            {
                label: "STRAT_PHASED",
                text: "Phased Pilot Rollout",
                desc: "Deploy to 10% of non-critical systems first to verify stability.",
                integrityChange: 5,
                threatChange: -5,
                next: "deploy_phased",
                grantAchievement: "Zero Downtime Deploy"
            },
            {
                label: "STRAT_MANUAL",
                text: "Manual Script Execution",
                desc: "Have IT manually run the installation script on each machine.",
                integrityChange: 0,
                threatChange: 25,
                next: "deploy_manual"
            }
        ]
    },
    deploy_auto: {
        text: "You push the deploy button. The Ansible playbooks and GPOs execute simultaneously across the network. \n\n[CRITICAL ERROR] 15 legacy Linux servers crashed due to an incompatible dependency package in the automated script! Engineering is furious, and System Integrity drops. \n\nHowever, on the bright side, 95% of your fleet is now reporting into the Wazuh Manager at blazing speed.",
        choices: [
            {
                label: "ACTION_01",
                text: "Configure Enrollment",
                desc: "Set up how agents authenticate with the Manager.",
                integrityChange: 0,
                threatChange: 0,
                next: "agent_enrollment"
            }
        ]
    },
    deploy_phased: {
        text: "A wise choice. You push the agent to 50 test machines. \n\nYou catch a dependency conflict on the legacy Linux servers and update your playbook before pushing it to the rest of the network.\n\nYour deployment is flawless. No downtime, and all 500 endpoints are now active.",
        choices: [
            {
                label: "ACTION_01",
                text: "Configure Enrollment",
                desc: "Set up how agents authenticate with the Manager.",
                integrityChange: 0,
                threatChange: 0,
                next: "agent_enrollment"
            }
        ]
    },
    deploy_manual: {
        text: "You ask the IT team to manually install the agents on 500 machines. \n\nWeeks pass. While IT is busy running installers one by one, an unknown threat actor uses the blind spots to map your network. You finally get all agents installed, but you've given the enemy a massive head start. Threat level spikes.",
        choices: [
            {
                label: "ACTION_01",
                text: "Configure Enrollment",
                desc: "Set up how agents authenticate with the Manager.",
                integrityChange: 0,
                threatChange: 0,
                next: "agent_enrollment"
            }
        ]
    },
    agent_enrollment: {
        text: "The agents are installed, but they need to talk to the Wazuh Manager securely. If an attacker spoofs an agent, they could flood the Manager with fake logs or bypass rules.\n\nHow do you want to handle agent enrollment?",
        choices: [
            {
                label: "ENROLL_PWD",
                text: "Password Authentication",
                desc: "Use a shared secret password for all agents.",
                integrityChange: -10,
                threatChange: 15,
                next: "enroll_pwd"
            },
            {
                label: "ENROLL_CERT",
                text: "Certificate-Based (TLS)",
                desc: "Generate and deploy unique TLS certificates for agent-manager comms.",
                integrityChange: 10,
                threatChange: -10,
                next: "enroll_cert",
                grantAchievement: "Cryptography Expert"
            }
        ]
    },
    enroll_pwd: {
        text: "You configure a static password. It works, but the security team cringes. A single leaked password could compromise your logging pipeline, making it susceptible to Man-in-the-Middle (MitM) attacks. \n\nNevertheless, the dashboard lights up. The Setup is complete. You are now receiving logs.",
        choices: [
            {
                label: "ACTION_01",
                text: "Open Vulnerability Dashboard",
                desc: "Check the initial vulnerability scan results.",
                integrityChange: 0,
                threatChange: 0,
                next: "vuln_assessment_intro"
            }
        ]
    },
    enroll_cert: {
        text: "Excellent. You enable TLS certificate-based authentication. Each agent verifies the manager, and the manager verifies the agent. Communications are encrypted, authenticated, and spoof-proof.\n\nThe dashboard lights up. The Setup is complete. You are now receiving logs securely.",
        choices: [
            {
                label: "ACTION_01",
                text: "Open Vulnerability Dashboard",
                desc: "Check the initial vulnerability scan results.",
                integrityChange: 0,
                threatChange: 0,
                next: "vuln_assessment_intro"
            }
        ]
    },
    vuln_assessment_intro: {
        text: "Wazuh doesn't just collect logs; it actively compares the software installed on your endpoints against global CVE (Common Vulnerabilities and Exposures) databases like the NVD.\n\nSuddenly, the dashboard flashes red. The first automated vulnerability scan has finished its baseline.",
        alert: {
            title: "CRITICAL VULNERABILITIES DETECTED",
            target: "MULTIPLE_ENDPOINTS",
            rule: "Wazuh Vulnerability Detector"
        },
        choices: [
            {
                label: "ACTION_01",
                text: "Investigate Alerts",
                desc: "Open the Vulnerability module.",
                integrityChange: 0,
                threatChange: 0,
                next: "first_vuln_alert"
            }
        ]
    },
    first_vuln_alert: {
        text: "You filter the dashboard by 'Severity: Critical'. \n\nWazuh has flagged a massive issue on 'HR-DESKTOP-04'. It's running an outdated version of Google Chrome vulnerable to a zero-day exploit (CVE-2024-XXXX) that allows Remote Code Execution (RCE).\n\nHR uses this browser for everything.",
        alert: {
            title: "CVE-2024-XXXX - RCE in Chrome",
            target: "HR-DESKTOP-04",
            rule: "Vulnerability Detector: Critical CVE"
        },
        choices: [
            {
                label: "ACTION_PATCH",
                text: "Deploy Patch via IT",
                desc: "Issue an urgent ticket to IT to update the browser.",
                integrityChange: 5,
                threatChange: -10,
                next: "cve_patched"
            },
            {
                label: "ACTION_IGNORE",
                text: "Ignore Alert",
                desc: "It's just a browser, they'll update it eventually.",
                integrityChange: -25,
                threatChange: 35,
                next: "cve_ignored"
            },
            {
                label: "ACTION_ISOLATE",
                text: "Active Response: Isolate",
                desc: "Use Wazuh Active Response to disconnect the machine from the network until patched.",
                integrityChange: -5,
                threatChange: -25,
                next: "cve_isolated"
            }
        ]
    },
    cve_patched: {
        text: "IT acts quickly. The browser is updated, and the next Wazuh scan confirms the vulnerability is resolved. \n\nGood job, but you can't manually ticket every single CVE.",
        choices: [
            {
                label: "ACTION_01",
                text: "Check Next Alert",
                desc: "Return to the dashboard.",
                integrityChange: 0,
                threatChange: 0,
                next: "false_positive_alert"
            }
        ]
    },
    cve_isolated: {
        text: "You trigger a Wazuh Active Response script that blocks all network traffic from the HR machine except to the update server.\n\nThe HR rep calls, furious that they can't access payroll. However, the system is secure. They are forced to update to regain access. Ruthless, but effective.",
        choices: [
            {
                label: "ACTION_01",
                text: "Check Next Alert",
                desc: "Return to the dashboard.",
                integrityChange: 0,
                threatChange: 0,
                next: "false_positive_alert"
            }
        ]
    },
    cve_ignored: {
        text: "You decide to wait. Four hours later, the employee clicks a phishing link. The zero-day is exploited, and malware drops onto the machine.\n\nYour threat level spikes. Wazuh starts screaming about lateral movement attempts.",
        choices: [
            {
                label: "ACTION_01",
                text: "Check Next Alert",
                desc: "Return to the dashboard.",
                integrityChange: 0,
                threatChange: 0,
                next: "false_positive_alert"
            }
        ]
    },
    false_positive_alert: {
        text: "The next alert is strange. Wazuh has flagged a custom internal application on your core Linux database servers as 'Vulnerable to SQL Injection'.\n\nYou speak to the lead engineer. She insists, 'That's our custom internal tool. It doesn't use the vulnerable library Wazuh thinks it does. The scanner is matching the name incorrectly.'",
        alert: {
            title: "HIGH VULNERABILITY DETECTED",
            target: "DB_SERVER_CLUSTER",
            rule: "False Positive Candidate"
        },
        choices: [
            {
                label: "ACTION_QUARANTINE",
                text: "Trust Wazuh, Quarantine App",
                desc: "Kill the application process via Active Response.",
                integrityChange: -30,
                threatChange: 0,
                next: "fp_quarantine"
            },
            {
                label: "ACTION_WHITELIST",
                text: "Add to Vulnerability Exception List",
                desc: "Trust the engineers and mute this specific CVE for this app.",
                integrityChange: 5,
                threatChange: -5,
                next: "fp_whitelist"
            }
        ]
    },
    fp_quarantine: {
        text: "You trigger an Active Response script to kill the application. \n\nInstantly, the entire company's production database goes offline. The CEO is on the phone. You just caused a massive self-inflicted Denial of Service (DoS) by trusting a false positive.",
        choices: [
            {
                label: "ACTION_01",
                text: "Restore Service",
                desc: "Re-enable the application and face the consequences.",
                integrityChange: 0,
                threatChange: 0,
                next: "new_cve_discovered"
            }
        ]
    },
    fp_whitelist: {
        text: "You dive into the Wazuh manager configuration and add a vulnerability-exception rule for this specific package. \n\nThe alerts clear. The engineers respect you for listening, and production remains online. A perfect balance of security and operations.",
        choices: [
            {
                label: "ACTION_01",
                text: "Review Dashboard",
                desc: "Check the overall system status.",
                integrityChange: 0,
                threatChange: 0,
                next: "new_cve_discovered"
            }
        ]
    },
    new_cve_discovered: {
        text: "A breaking news alert from US-CERT drops. A massive zero-day in Apache Web Server is being actively exploited in the wild. \n\nWazuh immediately flags 12 of your public-facing web servers as vulnerable. There is no official patch available yet.",
        alert: {
            title: "ZERO-DAY: APACHE RCE",
            target: "WEB_FARM_EXTERNAL",
            rule: "Critical Exploit Detected"
        },
        choices: [
            {
                label: "ACTION_WAIT",
                text: "Wait for Vendor Patch",
                desc: "Monitor closely but keep servers online.",
                integrityChange: -20,
                threatChange: 40,
                next: "apache_patch_wait"
            },
            {
                label: "ACTION_VIRTUAL",
                text: "Implement Virtual Patching",
                desc: "Write a custom Wazuh rule to block the specific malicious payload.",
                integrityChange: 15,
                threatChange: -20,
                next: "apache_virtual_patch",
                grantAchievement: "Flawless Execution"
            }
        ]
    },
    apache_patch_wait: {
        text: "You decide to wait. Two days later, attackers automate the exploit. Your web servers are breached and start serving malware to your customers. \n\nSystem integrity takes a massive hit.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue Operations",
                desc: "Try to recover from the incident.",
                integrityChange: 0,
                threatChange: 0,
                next: "soc_pressure"
            }
        ]
    },
    apache_virtual_patch: {
        text: "You use Wazuh's deep log analysis capabilities. You write a custom rule matching the specific exploit payload in the HTTP access logs, paired with an Active Response to drop the IP instantly.\n\nYou've virtually patched the servers until an official fix is released. Excellent proactive defense.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue Operations",
                desc: "Monitor the virtual patch effectiveness.",
                integrityChange: 0,
                threatChange: 0,
                next: "soc_pressure"
            }
        ]
    },
    soc_pressure: {
        text: "You've survived the vulnerability alerts. But Wazuh is also running File Integrity Monitoring (FIM) and analyzing system logs in real-time.\n\nThe Threat Pressure is building. A new alert pops up, and it's not a vulnerability scan—it's an active attack.",
        alert: {
            title: "MULTIPLE FAILED AUTHENTICATIONS",
            target: "VPN_GATEWAY",
            rule: "Level 10: Brute Force Attempt"
        },
        choices: [
            {
                label: "ACTION_01",
                text: "Prepare Defenses",
                desc: "Transition to Incident Response mode.",
                integrityChange: 0,
                threatChange: 0,
                next: "brute_force_attack"
            }
        ]
    },
    brute_force_attack: {
        text: "Your Wazuh manager is receiving thousands of authentication logs per second. It's a massive brute-force attack targeting your SSH gateways and VPN portals.",
        alert: {
            title: "MULTIPLE FAILED AUTHENTICATIONS",
            target: "SSH_GATEWAY & VPN_PORTAL",
            rule: "Level 10: Brute Force Attempt"
        },
        choices: [
            {
                label: "AR_BLOCK_IP",
                text: "Active Response: Block IP",
                desc: "Instruct Wazuh to automatically drop traffic from the attacking IP via iptables.",
                integrityChange: 10,
                threatChange: -20,
                next: "ar_block_ip"
            },
            {
                label: "AR_LOCK_ACCOUNT",
                text: "Active Response: Lock User",
                desc: "Disable the user accounts being targeted.",
                integrityChange: -20,
                threatChange: -10,
                next: "ar_lock_account"
            },
            {
                label: "AR_DO_NOTHING",
                text: "Monitor Only",
                desc: "Let the authentication logs roll in to gather threat intelligence.",
                integrityChange: -30,
                threatChange: 30,
                next: "ar_do_nothing"
            }
        ]
    },
    ar_block_ip: {
        text: "You instruct Wazuh to add a 'drop' rule to the local firewall whenever it detects 5 failed logins from the same IP. \n\nThe attack volume drops instantly. A textbook defense.",
        choices: [
            {
                label: "ACTION_01",
                text: "Acknowledge",
                desc: "Prepare for the next challenge.",
                integrityChange: 0,
                threatChange: 0,
                next: "malware_detected"
            }
        ]
    },
    ar_lock_account: {
        text: "You configure Wazuh to lock the targeted user accounts. \n\nThe brute-force fails to guess passwords, but because the attackers used valid usernames, half your legitimate workforce is now locked out! The Helpdesk is overwhelmed. A self-inflicted DoS.",
        choices: [
            {
                label: "ACTION_01",
                text: "Acknowledge",
                desc: "Prepare for the next challenge.",
                integrityChange: 0,
                threatChange: 0,
                next: "malware_detected"
            }
        ]
    },
    ar_do_nothing: {
        text: "You decide to just monitor. Unfortunately, the attackers eventually guess the password for a legacy service account and gain a foothold on the VPN portal.\n\nYour threat level increases drastically.",
        choices: [
            {
                label: "ACTION_01",
                text: "Acknowledge",
                desc: "Prepare for the next challenge.",
                integrityChange: 0,
                threatChange: 0,
                next: "malware_detected"
            }
        ]
    },
    malware_detected: {
        text: "Wazuh's Rootkit detection module fires an alert. An unknown binary was dropped into the /tmp directory of a web server.",
        alert: {
            title: "ROOTKIT / MALWARE DETECTED",
            target: "WEB_SERVER_03",
            rule: "Hidden file or process detected"
        },
        choices: [
            {
                label: "MALWARE_DELETE",
                text: "Active Response: Delete File",
                desc: "Remove the malicious binary instantly.",
                integrityChange: -10,
                threatChange: 0,
                next: "malware_delete"
            },
            {
                label: "MALWARE_SANDBOX",
                text: "Quarantine & Sandbox",
                desc: "Move the file to a secure location for analysis.",
                integrityChange: 15,
                threatChange: -15,
                next: "malware_sandbox"
            }
        ]
    },
    malware_delete: {
        text: "You delete the file. But because you didn't analyze it, you didn't realize it was a persistence script. The attacker simply drops it again via an automated cron job. \n\nYou are playing whack-a-mole.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue",
                desc: "Move to next investigation.",
                integrityChange: 0,
                threatChange: 0,
                next: "insider_threat_intro"
            }
        ]
    },
    malware_sandbox: {
        text: "You quarantine the file. Analysis reveals it communicates with a specific C2 (Command and Control) server IP. You add this IP to your global Wazuh blocklist, stopping the attacker's persistence mechanism.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue",
                desc: "Move to next investigation.",
                integrityChange: 0,
                threatChange: 0,
                next: "insider_threat_intro"
            }
        ]
    },
    insider_threat_intro: {
        text: "You notice an anomaly in the Wazuh audit logs. A user account belonging to a junior developer is suddenly accessing sensitive financial databases and AI training data repositories late at night.",
        alert: {
            title: "ALERT_ID: 9005 - ANOMALOUS ACCESS PATTERN",
            target: "AI_DATA_LAKE",
            rule: "80710 (Auditd: Sensitive file access by non-privileged user)"
        },
        choices: [
            {
                label: "ACTION_01",
                text: "Review RBAC Matrix",
                desc: "Analyze the user's Active Directory group mapping.",
                integrityChange: 0,
                threatChange: 0,
                next: "rbac_matrix"
            }
        ]
    },
    rbac_matrix: {
        text: "You review the Active Directory groups mapped to Wazuh. The developer has overly broad permissions. They are mapped to 'Domain Admins' instead of 'Dev_Team'. This violates ISO 27001 (Access Control) and ISO 42001 (AI Systems Security).",
        choices: [
            {
                label: "ACTION_REVOKE",
                text: "Instantly Revoke Access",
                desc: "Disable the account to stop the activity.",
                integrityChange: -10,
                threatChange: -5,
                rbacChange: 5,
                next: "insider_revoke_fail"
            },
            {
                label: "ACTION_MONITOR",
                text: "Deploy Syscheck & Command Monitoring",
                desc: "Establish a baseline without breaking current workflows.",
                integrityChange: 5,
                threatChange: 0,
                rbacChange: 15,
                next: "insider_monitor"
            }
        ]
    },
    insider_revoke_fail: {
        text: "You immediately revoke the user's access. The next morning, the lead data scientist yells at you—they were using that developer's credentials for an automated AI training pipeline (a terrible practice, but it's what they did). You broke business continuity.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue",
                desc: "Move on to monitoring SaaS environments.",
                integrityChange: 0,
                threatChange: 0,
                next: "saas_m365_intro"
            }
        ]
    },
    insider_monitor: {
        text: "You configure Wazuh's File Integrity Monitoring (Syscheck) on the AI models and financial DBs, and enable command monitoring (auditd) for the user's session. You establish a baseline without breaking their current workflow.",
        choices: [
            {
                label: "ACTION_01",
                text: "Monitor the activity",
                desc: "Wait and watch for malicious intent.",
                integrityChange: 0,
                threatChange: 0,
                next: "insider_anomaly_detected"
            }
        ]
    },
    insider_anomaly_detected: {
        text: "Syscheck triggers a CRITICAL alert. The user account is exfiltrating the AI training data to an external cloud bucket. The command monitoring shows an obfuscated bash script running.",
        alert: {
            title: "ALERT_ID: 9902 - MASS DATA EXFILTRATION",
            target: "AI_DATA_LAKE",
            rule: "100100 (Syscheck: File access and network outbound burst)"
        },
        choices: [
            {
                label: "ACTION_ISOLATE",
                text: "Trigger Active Response: Isolate Endpoint",
                desc: "Cut off network access immediately.",
                integrityChange: 15,
                threatChange: -15,
                rbacChange: 10,
                next: "insider_success",
                grantAchievement: "Zero Trust Enforcer"
            },
            {
                label: "ACTION_EMAIL",
                text: "Email the Manager",
                desc: "Ask the manager to confirm if this is expected.",
                integrityChange: -20,
                threatChange: 25,
                rbacChange: -30,
                next: "insider_fail"
            }
        ]
    },
    insider_success: {
        text: "Wazuh Active Response isolates the laptop from the network mid-transfer. The data is saved. You successfully implement Zero Trust: trust no user, constantly verify, and restrict blast radius.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue",
                desc: "Move on to monitoring SaaS environments.",
                integrityChange: 0,
                threatChange: 0,
                next: "saas_m365_intro"
            }
        ]
    },
    insider_fail: {
        text: "You email the manager and wait for a response. By the time they reply 4 hours later, 500GB of proprietary AI training data has been uploaded to a public paste site. The breach is catastrophic.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue",
                desc: "Move on to monitoring SaaS environments.",
                integrityChange: 0,
                threatChange: 0,
                next: "saas_m365_intro"
            }
        ]
    },
    saas_m365_intro: {
        text: "With on-prem endpoints secured, your focus shifts to the cloud. You integrate Wazuh's Office 365 module to monitor the corporate M365 tenant. \n\nSuddenly, an alert flags anomalous behavior: multiple massive file downloads from SharePoint and a new inbox forwarding rule created for the CFO's account.",
        alert: {
            title: "O365: ANOMALOUS ACTIVITY",
            target: "CFO_M365_ACCOUNT",
            rule: "91544 (O365: Mailbox forwarding rule created)"
        },
        choices: [
            {
                label: "ACTION_O365_FILTER",
                text: "Filter O365 Audit Logs",
                desc: "Use Wazuh to trace the originating IP of the login.",
                integrityChange: 10,
                threatChange: 0,
                next: "saas_m365_investigate"
            },
            {
                label: "ACTION_O365_IGNORE",
                text: "Assume normal business",
                desc: "The CFO often forwards emails to their personal account.",
                integrityChange: -15,
                threatChange: 25,
                next: "saas_m365_ignore"
            }
        ]
    },
    saas_m365_investigate: {
        text: "You filter the logs and discover the login originated from a known bulletproof hosting provider in a foreign country. This is a classic Business Email Compromise (BEC) attack in progress. The attacker is stealing financial documents.",
        choices: [
            {
                label: "ACTION_ENTRA_LOCK",
                text: "Active Response: Entra ID Lockout",
                desc: "Trigger an Azure AD account suspension via Wazuh API.",
                integrityChange: 20,
                threatChange: -20,
                rbacChange: 15,
                next: "saas_m365_success",
                grantAchievement: "SaaS Security Specialist"
            },
            {
                label: "ACTION_ENTRA_PW",
                text: "Force Password Reset",
                desc: "Require the CFO to change their password.",
                integrityChange: -5,
                threatChange: 5,
                next: "saas_m365_pw_reset"
            }
        ]
    },
    saas_m365_success: {
        text: "Wazuh's Active Response instantly revokes the attacker's Entra ID session tokens and locks the account. You halt the data exfiltration and generate an incident report that satisfies both SOC 2 (Security) and NIS2 (Incident Reporting) requirements.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue",
                desc: "Prepare for Audit.",
                integrityChange: 0,
                threatChange: 0,
                next: "compliance_audit_start"
            }
        ]
    },
    saas_m365_pw_reset: {
        text: "You trigger a password reset. However, the attacker's session token is still valid. They continue to download sensitive SharePoint files for another 12 hours until the token naturally expires. A severe compliance breach.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue",
                desc: "Prepare for Audit.",
                integrityChange: -10,
                threatChange: 10,
                next: "compliance_audit_start"
            }
        ]
    },
    saas_m365_ignore: {
        text: "You ignore the alert. The attacker leverages the forwarding rule to intercept wire transfer invoices, modifying the banking details. The company loses $2.4 million in a BEC scam. NIS2 regulators are preparing a massive fine.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue",
                desc: "Prepare for Audit.",
                integrityChange: -30,
                threatChange: 40,
                next: "compliance_audit_start"
            }
        ]
    },
    compliance_audit_start: {
        text: "Your phone rings. It's the external auditors. \n\nThey are here for the annual ISO 27001 and SOC 2 compliance check. They need immediate proof that your servers are securely configured and actively monitored.",
        choices: [
            {
                label: "AUDIT_SCA",
                text: "Run Security Configuration Assessment",
                desc: "Generate compliance-mapped reports via Wazuh SCA.",
                integrityChange: 15,
                threatChange: 0,
                next: "run_sca",
                grantAchievement: "Compliance Champion"
            },
            {
                label: "AUDIT_RAW",
                text: "Export Raw Logs",
                desc: "Hand over a massive CSV of all authentication events.",
                integrityChange: -20,
                threatChange: 0,
                next: "export_raw_logs"
            }
        ]
    },
    run_sca: {
        text: "You open the Wazuh SCA dashboard. It automatically scans your endpoints against CIS benchmarks. \n\nYou generate a beautiful, compliance-mapped report showing that your servers meet policies. The auditor is highly impressed.",
        choices: [
            {
                label: "ACTION_01",
                text: "Review Findings",
                desc: "Check the SCA report for gaps.",
                integrityChange: 0,
                threatChange: 0,
                next: "sca_remediation"
            }
        ]
    },
    export_raw_logs: {
        text: "You hand the auditor a 50GB CSV file.\n\nThey stare at you blankly. 'This isn't a compliance report,' they say. You fail the audit, resulting in a massive regulatory fine and a severe hit to your system integrity.",
        choices: [
            {
                label: "ACTION_01",
                text: "Review Findings",
                desc: "Check the raw logs for gaps anyway.",
                integrityChange: 0,
                threatChange: 0,
                next: "sca_remediation"
            }
        ]
    },
    sca_remediation: {
        text: "The SCA scan wasn't perfect. It highlighted a critical configuration flaw on your Linux servers: 'Root SSH Login is Permitted'.",
        alert: {
            title: "SCA COMPLIANCE FAILURE",
            target: "LINUX_SERVERS",
            rule: "CIS 5.2.8 Ensure SSH root login is disabled"
        },
        choices: [
            {
                label: "FIX_SSH",
                text: "Push Configuration Fix",
                desc: "Deploy a script to modify sshd_config and restart the service.",
                integrityChange: 15,
                threatChange: -10,
                next: "sca_fix_ssh"
            },
            {
                label: "IGNORE_SSH",
                text: "Accept the Risk",
                desc: "Leave root login enabled for administrative convenience.",
                integrityChange: -15,
                threatChange: 20,
                next: "sca_ignore_ssh"
            }
        ]
    },
    sca_fix_ssh: {
        text: "You push the fix. The servers now require standard user logins and privilege escalation via 'sudo'. The auditors are happy, and the attack surface is reduced.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue Monitoring",
                desc: "Return to the main dashboard.",
                integrityChange: 0,
                threatChange: 0,
                next: "fim_intro"
            }
        ]
    },
    sca_ignore_ssh: {
        text: "You leave it open. The auditors note it as a critical failure in your final report. Worse, attackers love brute-forcing the 'root' account because it has ultimate power.",
        choices: [
            {
                label: "ACTION_01",
                text: "Continue Monitoring",
                desc: "Return to the main dashboard.",
                integrityChange: 0,
                threatChange: 0,
                next: "fim_intro"
            }
        ]
    },
    fim_intro: {
        text: "Wazuh's File Integrity Monitoring (FIM) module, Syscheck, constantly hashes critical files and compares them against known baselines. \n\nAn alert fires. The hash for '/etc/passwd' on a core server has changed.",
        alert: {
            title: "FIM: SYSTEM FILE MODIFIED",
            target: "CORE_SERVER_01",
            rule: "550: Integrity checksum changed"
        },
        choices: [
            {
                label: "FIM_INVESTIGATE",
                text: "Investigate Changes",
                desc: "Check the exact diff of what was added.",
                integrityChange: 5,
                threatChange: -5,
                next: "fim_investigate",
                grantAchievement: "Root Cause Analyzed"
            },
            {
                label: "FIM_IGNORE",
                text: "Acknowledge Alert",
                desc: "Assume IT was just adding a new user.",
                integrityChange: -20,
                threatChange: 30,
                next: "fim_ignore"
            }
        ]
    },
    fim_investigate: {
        text: "You pull the diff report. A new user named 'sys_admin_backup' with UID 0 (Root privileges) was added. You immediately lock the account and terminate all active sessions. Crisis averted.",
        choices: [
            {
                label: "ACTION_01",
                text: "Brace Yourself",
                desc: "The final attack begins.",
                integrityChange: 0,
                threatChange: 0,
                next: "final_breach_intro"
            }
        ]
    },
    fim_ignore: {
        text: "You assume it's normal IT activity. The attacker now has a permanent backdoor into the system with full root privileges.",
        choices: [
            {
                label: "ACTION_01",
                text: "Brace Yourself",
                desc: "The final attack begins.",
                integrityChange: 0,
                threatChange: 0,
                next: "final_breach_intro"
            }
        ]
    },
    final_breach_intro: {
        text: "You barely have time to breathe. A new alert flashes. \n\nIt's not a brute force, and it's not a vulnerability scan. File Integrity Monitoring (FIM) has detected mass encryption of files on a critical file server. It's Ransomware, and it's spreading.",
        alert: {
            title: "FIM: POTENTIAL RANSOMWARE",
            target: "FILE_SERVER_01",
            rule: "Level 12: Multiple files modified in rapid succession"
        },
        choices: [
            {
                label: "RANSOM_ISOLATE",
                text: "Active Response: Isolate Endpoint",
                desc: "Drop all network connections to the infected server immediately.",
                integrityChange: 20,
                threatChange: -50,
                next: "ransomware_isolate",
                grantAchievement: "Ransomware Thwarted"
            },
            {
                label: "RANSOM_KILL",
                text: "Active Response: Kill Malicious Process",
                desc: "Terminate the encryptor executable.",
                integrityChange: -40,
                threatChange: 10,
                next: "ransomware_kill_proc"
            }
        ]
    },
    ransomware_isolate: {
        text: "You use Wazuh to completely isolate the file server from the network. \n\nIt drops all connections except to the Wazuh Manager. The ransomware is contained to a single server and cannot spread laterally or reach out to its Command and Control server to obtain the encryption key. You've saved the rest of the network.",
        choices: [
            {
                label: "ACTION_01",
                text: "Review Final Status",
                desc: "Evaluate the aftermath of the attack.",
                integrityChange: 0,
                threatChange: 0,
                next: "epilogue"
            }
        ]
    },
    ransomware_kill_proc: {
        text: "You tell Wazuh to kill the unfamiliar process. \n\nIt stops the encryption momentarily, but the ransomware uses a persistent backup script to restart itself under a different name. The encryption continues, and it begins moving laterally. You have lost the file server.",
        choices: [
            {
                label: "ACTION_01",
                text: "Review Final Status",
                desc: "Evaluate the aftermath of the attack.",
                integrityChange: 0,
                threatChange: 0,
                next: "epilogue"
            }
        ]
    },
    epilogue: {
        text: "The dust settles. The SOC is quiet once again. \n\nYou have survived the Zero Trust Protocol simulation. You learned how to deploy agents securely, manage vulnerabilities, configure active responses without breaking production, and satisfy compliance audits.\n\nYour final Security Posture determines your success as the Warden.",
        choices: [
            {
                label: "GEN_REPORT",
                text: "Print Compliance Report",
                desc: "Generate official GRC audit report.",
                integrityChange: 0,
                threatChange: 0,
                action: "print_report",
                next: "epilogue"
            },
            {
                label: "SYS_REBOOT",
                text: "Restart Simulation",
                desc: "Begin a new session from the start.",
                integrityChange: 100,
                threatChange: -100,
                next: "start"
            }
        ]
    },
    gameOver: {
        text: "CRITICAL FAILURE. SYSTEM COMPROMISED.\n\nVulnerability Status has fallen below acceptable levels. The Zero Trust Protocol failed. The Warden has lost control of the network.",
        choices: [
            {
                label: "GEN_REPORT",
                text: "Print Incident Report",
                desc: "Generate official Post-Mortem report.",
                integrityChange: 0,
                threatChange: 0,
                action: "print_report",
                next: "gameOver"
            },
            {
                label: "SYS_REBOOT",
                text: "Initialize System Restart",
                desc: "Reboot from last clean snapshot.",
                integrityChange: 100,
                threatChange: -100,
                next: "start"
            }
        ]
    }
};

