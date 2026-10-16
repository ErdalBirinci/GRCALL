import { Course, Character } from './types';

const vet: Character = {
  name: 'Agent Vet',
  avatar: '🛡️',
  role: 'Senior Incident Responder',
};

const rookie: Character = {
  name: 'You (Rookie)',
  avatar: '🧑‍💻',
  role: 'Junior SOC Analyst',
};

const hacker: Character = {
  name: 'APT-Omega',
  avatar: '🥷',
  role: 'Advanced Persistent Threat',
};

export const glossary: Record<string, string> = {
  'Reconnaissance': 'The adversary is trying to gather information they can use to plan future operations. (TA0043)',
  'TA0043': 'Reconnaissance: The adversary is trying to gather information they can use to plan future operations.',
  'Resource Development': 'The adversary is trying to establish resources they can use to support operations. (TA0042)',
  'TA0042': 'Resource Development: The adversary is trying to establish resources they can use to support operations.',
  'Initial Access': 'The adversary is trying to get into your network. (TA0001)',
  'TA0001': 'Initial Access: The adversary is trying to get into your network.',
  'Execution': 'The adversary is trying to run malicious code. (TA0002)',
  'TA0002': 'Execution: The adversary is trying to run malicious code.',
  'Persistence': 'The adversary is trying to maintain their foothold. (TA0003)',
  'TA0003': 'Persistence: The adversary is trying to maintain their foothold.',
  'Privilege Escalation': 'The adversary is trying to gain higher-level permissions. (TA0004)',
  'TA0004': 'Privilege Escalation: The adversary is trying to gain higher-level permissions.',
  'Defense Evasion': 'The adversary is trying to avoid being detected. (TA0005)',
  'TA0005': 'Defense Evasion: The adversary is trying to avoid being detected.',
  'Credential Access': 'The adversary is trying to steal account names and passwords. (TA0006)',
  'TA0006': 'Credential Access: The adversary is trying to steal account names and passwords.',
  'Discovery': 'The adversary is trying to figure out your environment. (TA0007)',
  'TA0007': 'Discovery: The adversary is trying to figure out your environment.',
  'Lateral Movement': 'The adversary is trying to move through your environment. (TA0008)',
  'TA0008': 'Lateral Movement: The adversary is trying to move through your environment.',
  'Collection': 'The adversary is trying to gather data of interest to their goal. (TA0009)',
  'TA0009': 'Collection: The adversary is trying to gather data of interest to their goal.',
  'Exfiltration': 'The adversary is trying to steal data. (TA0010)',
  'TA0010': 'Exfiltration: The adversary is trying to steal data.',
  'Command and Control': 'The adversary is trying to communicate with compromised systems to control them. (TA0011)',
  'TA0011': 'Command and Control: The adversary is trying to communicate with compromised systems to control them.',
  'C2': 'Command and Control: The adversary is trying to communicate with compromised systems to control them. (TA0011)',
};

export const courseData: Course = {
  title: 'Operation: MITRE Shield - The APT-Omega Chronicles',
  missions: [
    {
      id: 'm1',
      title: 'Shadows in the Web',
      tactic: 'Reconnaissance & Resource Development',
      tacticId: 'TA0043, TA0042',
      description: 'The adversary is gathering information and preparing their infrastructure.',
      scenes: [
        {
          id: 's1_1',
          type: 'narrative',
          title: 'Day 1: The Briefing',
          content: 'Welcome to DefendCorp, Rookie! I\'m Agent Vet. We\'ve got a blip on our threat intel radar. A new threat actor, APT-Omega, is targeting our sector. Before an attacker strikes, they do their homework. This is called Reconnaissance (TA0043).',
          speaker: vet,
          soundEffectText: 'BEEP BEEP!',
          backgroundStyle: 'bg-yellow-300',
        },
        {
          id: 's1_2',
          type: 'narrative',
          title: 'Resource Development',
          content: 'Once they know what they want to hit, they build their weapons and infrastructure. This is Resource Development (TA0042). They buy domains, set up botnets, and craft payloads. Let\'s look at our edge firewall logs.',
          speaker: vet,
        },
        {
          id: 's1_3',
          type: 'investigation',
          title: 'Edge Firewall Analysis',
          content: 'We noticed a strange spike in traffic hitting our external web servers over the weekend. Analyze these logs.',
          speaker: vet,
          logType: 'network',
          logData: `[10:14:02] SRC: 198.51.100.43 DEST: 203.0.113.10 PORT: 80 - GET / HTTP/1.1 (Nmap Scripting Engine)
[10:14:03] SRC: 198.51.100.43 DEST: 203.0.113.10 PORT: 443 - GET /admin.php HTTP/1.1 (DirBuster/1.0)
[10:14:05] SRC: 198.51.100.43 DEST: 203.0.113.10 PORT: 443 - GET /wp-login.php HTTP/1.1 (DirBuster/1.0)
[10:14:07] SRC: 198.51.100.43 DEST: 203.0.113.10 PORT: 80 - GET /robots.txt HTTP/1.1 (Python-urllib/3.8)`
        },
        {
          id: 's1_4',
          type: 'quiz',
          title: 'Identify the Technique',
          content: 'Based on the logs you just analyzed, which MITRE ATT&CK Reconnaissance technique is APT-Omega utilizing?',
          speaker: rookie,
          question: 'What technique is demonstrated in the firewall logs?',
          choices: [
            {
              id: 'c1',
              text: 'Search Open Technical Databases (T1596)',
              isCorrect: false,
              explanation: 'Incorrect. T1596 involves querying public databases like DNS records or WHOIS, not directly interacting with the target\'s servers.',
              mitreRef: 'T1596'
            },
            {
              id: 'c2',
              text: 'Active Scanning: Vulnerability Scanning (T1595.002)',
              isCorrect: true,
              explanation: 'KA-POW! Spot on! The attacker is actively probing our infrastructure using tools like Nmap and DirBuster to map out vulnerabilities and hidden directories. This requires direct interaction with our network.',
              mitreRef: 'T1595.002'
            },
            {
              id: 'c3',
              text: 'Phishing for Information (T1598)',
              isCorrect: false,
              explanation: 'Wrong! Phishing involves sending deceptive messages to employees. These are direct HTTP requests to a server.',
              mitreRef: 'T1598'
            }
          ]
        }
      ]
    },
    {
      id: 'm2',
      title: 'Knock Knock',
      tactic: 'Initial Access & Execution',
      tacticId: 'TA0001, TA0002',
      description: 'The adversary breaches the perimeter and executes their first payload.',
      scenes: [
        {
          id: 's2_1',
          type: 'narrative',
          title: 'The Breach',
          content: 'They finished their scanning and found a way in. Initial Access (TA0001) is all about getting that first foothold in the network. Right after that, they need to run their malicious code, which is Execution (TA0002).',
          speaker: vet,
          soundEffectText: 'CRASH!',
          backgroundStyle: 'bg-red-400',
        },
        {
          id: 's2_2',
          type: 'investigation',
          title: 'Email Gateway Logs',
          content: 'One of our HR reps, Sarah, reported a weird email. Let\'s check the Microsoft 365 Defender logs for her mailbox.',
          speaker: vet,
          logType: 'syslog',
          logData: `Subject: URGENT: Q3 Bonus Policy Update
From: HR_NoReply@defendcorp-updates.com
To: sarah.j@defendcorp.com
Attachment: Q3_Bonus_Policy.docm
Action: Delivered
---
[Sysmon Event ID 1: Process Creation]
Image: C:\\Windows\\System32\\cmd.exe
CommandLine: cmd.exe /c powershell.exe -w hidden -enc JABzAD0ATgBlAHcALQBPAGIAagBlAGMAdAAgAEkATwAuAE0AZQBtAG8AcgB5AFMAdAByAGUAYQBtACgAWwBDAG8AbgB2AGUAcgB0AF0AOgA6AEYAcgBvAG0AQgBhAHMAZQA2ADQAUwB0AHIAaQBuAGcAKAAiAEgA...
ParentImage: C:\\Program Files\\Microsoft Office\\root\\Office16\\WINWORD.EXE`
        },
        {
          id: 's2_3',
          type: 'quiz',
          title: 'Identify Initial Access',
          content: 'Let\'s break this down. First, how did they get in?',
          speaker: rookie,
          question: 'Which Initial Access technique is shown in the email log?',
          choices: [
            {
              id: 'c1',
              text: 'Exploit Public-Facing Application (T1190)',
              isCorrect: false,
              explanation: 'No, that would involve attacking a web server directly. This came through email.',
              mitreRef: 'T1190'
            },
            {
              id: 'c2',
              text: 'Phishing: Spearphishing Attachment (T1566.001)',
              isCorrect: true,
              explanation: 'BOOM! Correct. They sent a targeted email with a malicious macro-enabled Word document (.docm) to gain their initial foothold.',
              mitreRef: 'T1566.001'
            },
            {
              id: 'c3',
              text: 'Valid Accounts (T1078)',
              isCorrect: false,
              explanation: 'Not quite. While they might steal accounts later, they used a malicious attachment to get in first.',
              mitreRef: 'T1078'
            }
          ]
        },
        {
          id: 's2_4',
          type: 'quiz',
          title: 'Identify Execution',
          content: 'Now, look at the Sysmon log. How did the malware execute after the document was opened?',
          speaker: rookie,
          question: 'Which Execution technique was utilized?',
          choices: [
            {
              id: 'c1',
              text: 'Command and Scripting Interpreter: PowerShell (T1059.001)',
              isCorrect: true,
              explanation: 'ZAP! Exactly! The Word macro spawned cmd.exe, which then launched PowerShell with a hidden window and base64 encoded command payload.',
              mitreRef: 'T1059.001'
            },
            {
              id: 'c2',
              text: 'User Execution: Malicious File (T1204.002)',
              isCorrect: false,
              explanation: 'While the user *did* execute the file, the specific mechanism shown in the Sysmon log (WINWORD spawning powershell) is demonstrating the Scripting Interpreter technique.',
              mitreRef: 'T1204.002'
            },
            {
              id: 'c3',
              text: 'WMI (T1047)',
              isCorrect: false,
              explanation: 'Incorrect. There is no evidence of Windows Management Instrumentation (wmiprvse.exe) being used here.',
              mitreRef: 'T1047'
            }
          ]
        }
      ]
    },
    {
      id: 'm3',
      title: 'Digging In',
      tactic: 'Persistence & Privilege Escalation',
      tacticId: 'TA0003, TA0004',
      description: 'The adversary ensures they survive reboots and attempts to gain SYSTEM privileges.',
      scenes: [
        {
          id: 's3_1',
          type: 'narrative',
          title: 'They want to stay.',
          content: 'So APT-Omega is inside Sarah\'s machine. If she reboots, they lose access. They need Persistence (TA0003). Furthermore, Sarah is just a standard user. To do real damage, they need Privilege Escalation (TA0004).',
          speaker: vet,
          soundEffectText: 'THUD!',
          backgroundStyle: 'bg-purple-300',
        },
        {
          id: 's3_2',
          type: 'investigation',
          title: 'Registry and Event Logs',
          content: 'We pulled the forensic triage from Sarah\'s machine. Look at these registry changes and event logs.',
          speaker: vet,
          logType: 'syslog',
          logData: `[Event ID 4657: A registry value was modified]
Key: \\REGISTRY\\MACHINE\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run
Value Name: UpdateCheck
Type: REG_SZ
Old Value: (empty)
New Value: C:\\Users\\sarah.j\\AppData\\Local\\Temp\\svchost.exe

[Event ID 4688: A new process has been created]
Image: C:\\Windows\\System32\\schtasks.exe
CommandLine: schtasks /create /tn "OneDrive Sync" /tr "C:\\Users\\sarah.j\\AppData\\Local\\Temp\\sync.bat" /sc onlogon /ru SYSTEM`
        },
        {
          id: 's3_3',
          type: 'quiz',
          title: 'Pinpointing Persistence',
          content: 'Let\'s analyze the first log entry. What persistence mechanism did they install?',
          speaker: rookie,
          question: 'What technique is shown in Event ID 4657?',
          choices: [
            {
              id: 'c1',
              text: 'Create or Modify System Process: Windows Service (T1543.003)',
              isCorrect: false,
              explanation: 'No, this is a registry modification, not the creation of a new Windows Service.',
              mitreRef: 'T1543.003'
            },
            {
              id: 'c2',
              text: 'Boot or Logon Autostart Execution: Registry Run Keys (T1547.001)',
              isCorrect: true,
              explanation: 'SMASH! You got it. The attacker added a malicious executable to the HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run key, ensuring it runs every time the user logs in.',
              mitreRef: 'T1547.001'
            },
            {
              id: 'c3',
              text: 'Scheduled Task/Job: Scheduled Task (T1053.005)',
              isCorrect: false,
              explanation: 'Look closely at the first log! While a scheduled task appears in the *second* log, Event ID 4657 specifically shows a Run Key modification.',
              mitreRef: 'T1053.005'
            }
          ]
        },
        {
          id: 's3_4',
          type: 'quiz',
          title: 'Escalating the Threat',
          content: 'Now look at the second log (Event ID 4688). What is the attacker trying to achieve here, specifically noting the "/ru SYSTEM" flag?',
          speaker: vet,
          question: 'What is the primary Tactic for the schtasks command shown?',
          choices: [
            {
              id: 'c1',
              text: 'Credential Access',
              isCorrect: false,
              explanation: 'Incorrect. They are not dumping hashes or stealing passwords here.',
              mitreRef: 'TA0006'
            },
            {
              id: 'c2',
              text: 'Privilege Escalation (via Scheduled Task T1053.005)',
              isCorrect: true,
              explanation: 'WHAM! Yes! By creating a scheduled task that runs as the "SYSTEM" user, if they can get that task to execute, their payload will run with the highest privileges on the machine.',
              mitreRef: 'TA0004'
            },
            {
              id: 'c3',
              text: 'Defense Evasion',
              isCorrect: false,
              explanation: 'While naming it "OneDrive Sync" is a slight evasion attempt (masquerading), the primary goal of the `/ru SYSTEM` flag is privilege escalation.',
              mitreRef: 'TA0005'
            }
          ]
        }
      ]
    },
    {
      id: 'm4',
      title: 'Hiding in the Noise',
      tactic: 'Defense Evasion & Credential Access',
      tacticId: 'TA0005, TA0006',
      description: 'The adversary bypasses antivirus and steals passwords to move laterally.',
      scenes: [
        {
          id: 's4_1',
          type: 'narrative',
          title: 'Going Dark',
          content: 'We noticed our EDR (Endpoint Detection and Response) sensor on Sarah\'s machine stopped reporting. That\'s Defense Evasion (TA0005). Once they are hidden, they usually go for Credential Access (TA0006) to steal more powerful accounts.',
          speaker: vet,
          soundEffectText: 'SHHH!',
          backgroundStyle: 'bg-gray-300',
        },
        {
          id: 's4_2',
          type: 'investigation',
          title: 'PowerShell Transcripts',
          content: 'We managed to pull the local PowerShell transcript logs just before the EDR died. Analyze the commands.',
          speaker: vet,
          logType: 'code',
          logData: `PS C:\\> Set-MpPreference -DisableRealtimeMonitoring $true
PS C:\\> Add-MpPreference -ExclusionPath "C:\\Users\\sarah.j\\AppData\\Local\\Temp"
PS C:\\> procdump.exe -accepteula -ma lsass.exe C:\\Users\\sarah.j\\AppData\\Local\\Temp\\lsass.dmp
PS C:\\> rundll32.exe C:\\windows\\System32\\comsvcs.dll, MiniDump 644 C:\\Temp\\lsass2.dmp full`
        },
        {
          id: 's4_3',
          type: 'quiz',
          title: 'Bypassing the Shields',
          content: 'Look at the first two commands involving "MpPreference". What technique is this?',
          speaker: rookie,
          question: 'Identify the Defense Evasion technique:',
          choices: [
            {
              id: 'c1',
              text: 'Indicator Removal on Host (T1070)',
              isCorrect: false,
              explanation: 'No, they aren\'t deleting event logs or clearing command history here. They are reconfiguring the antivirus.',
              mitreRef: 'T1070'
            },
            {
              id: 'c2',
              text: 'Obfuscated Files or Information (T1027)',
              isCorrect: false,
              explanation: 'These commands are in plain text, not obfuscated or base64 encoded.',
              mitreRef: 'T1027'
            },
            {
              id: 'c3',
              text: 'Impair Defenses: Disable or Modify Tools (T1562.001)',
              isCorrect: true,
              explanation: 'BING! Correct! `Set-MpPreference` is a PowerShell cmdlet used to configure Windows Defender. They are disabling real-time monitoring and adding an exclusion path to hide their malware.',
              mitreRef: 'T1562.001'
            }
          ]
        },
        {
          id: 's4_4',
          type: 'quiz',
          title: 'Stealing the Keys',
          content: 'Now look at the `procdump` and `rundll32 comsvcs.dll` commands. What is the attacker doing with lsass.exe?',
          speaker: vet,
          question: 'Identify the Credential Access technique:',
          choices: [
            {
              id: 'c1',
              text: 'OS Credential Dumping: LSASS Memory (T1003.001)',
              isCorrect: true,
              explanation: 'KABOOM! Excellent. The Local Security Authority Subsystem Service (LSASS) stores active user credentials. By dumping its memory to a file (.dmp), the attacker can extract NTLM hashes or plaintext passwords offline using tools like Mimikatz.',
              mitreRef: 'T1003.001'
            },
            {
              id: 'c2',
              text: 'Credentials from Password Stores (T1555)',
              isCorrect: false,
              explanation: 'Incorrect. This technique refers to stealing passwords saved in web browsers or password managers, not dumping OS memory.',
              mitreRef: 'T1555'
            },
            {
              id: 'c3',
              text: 'Forced Authentication (T1187)',
              isCorrect: false,
              explanation: 'No, forced authentication involves tricking a system into sending its NTLM hash over the network (e.g., via SMB/Responder). This is a direct memory dump.',
              mitreRef: 'T1187'
            }
          ]
        },
        {
          id: 's4_5',
          type: 'narrative',
          title: 'CAR Mitigation Moment',
          content: 'According to the Cyber Analytics Repository (CAR-2019-08-001), a great way to detect this is by monitoring for Process Access (Sysmon Event ID 10) where the TargetImage is lsass.exe and the GrantedAccess indicates memory reading (e.g., 0x1FFFFF).',
          speaker: vet,
          soundEffectText: 'THE MORE YOU KNOW!',
        }
      ]
    },
    {
      id: 'm5',
      title: 'Spreading the Infection',
      tactic: 'Discovery & Lateral Movement',
      tacticId: 'TA0007, TA0008',
      description: 'The adversary maps the network and moves to high-value targets.',
      scenes: [
        {
          id: 's5_1',
          type: 'narrative',
          title: 'Looking Around',
          content: 'With stolen admin credentials in hand, APT-Omega needs to find the "crown jewels" (our file servers and domain controllers). That\'s Discovery (TA0007). Then, they use the stolen credentials to access those systems: Lateral Movement (TA0008).',
          speaker: vet,
          backgroundStyle: 'bg-green-300',
        },
        {
          id: 's5_2',
          type: 'investigation',
          title: 'Network Traversal Logs',
          content: 'Check out these logs from the Domain Controller and internal network sensors.',
          speaker: vet,
          logType: 'network',
          logData: `[Domain Controller Security Log]
Event ID 4624 (Logon Success)
Account Name: Administrator
Logon Type: 3 (Network Logon)
Source Network Address: 10.0.1.45 (Sarah's PC)

[Internal Bro/Zeek Network Log]
10.0.1.45 -> 10.0.0.10 (DC) : Port 445 (SMB)
10.0.1.45 -> 10.0.0.10 (DC) : Port 135 (RPC)
10.0.1.45 -> 10.0.0.10 (DC) : Port 3389 (RDP)
10.0.1.45 -> 10.0.5.50 (File Server) : Port 445 (SMB) - Transferred file: psexec.exe`
        },
        {
          id: 's5_3',
          type: 'quiz',
          title: 'Tracking the Movement',
          content: 'Based on the transfer of `psexec.exe` over port 445 (SMB) after a successful network logon, what Lateral Movement technique is being employed?',
          speaker: rookie,
          question: 'Identify the Lateral Movement technique:',
          choices: [
            {
              id: 'c1',
              text: 'Remote Services: Remote Desktop Protocol (T1021.001)',
              isCorrect: false,
              explanation: 'While RDP port 3389 was scanned, the actual file transfer and likely execution tool (PsExec) relies on SMB.',
              mitreRef: 'T1021.001'
            },
            {
              id: 'c2',
              text: 'Remote Services: SMB/Windows Admin Shares (T1021.002)',
              isCorrect: true,
              explanation: 'ZING! Spot on. The attacker is using stolen admin credentials to authenticate via SMB (Port 445) and is using PsExec to execute commands remotely on the File Server via hidden Admin shares (ADMIN$, C$).',
              mitreRef: 'T1021.002'
            },
            {
              id: 'c3',
              text: 'Lateral Tool Transfer (T1570)',
              isCorrect: false,
              explanation: 'While a tool was transferred, the *primary* mechanism of movement utilizing PsExec and SMB port 445 falls directly under Remote Services: SMB.',
              mitreRef: 'T1570'
            }
          ]
        }
      ]
    },
    {
      id: 'm6',
      title: 'The Great Heist',
      tactic: 'Collection, C2 & Exfiltration',
      tacticId: 'TA0009, TA0011, TA0010',
      description: 'The adversary gathers sensitive data, communicates with their server, and steals the data.',
      scenes: [
        {
          id: 's6_1',
          type: 'narrative',
          title: 'The Endgame',
          content: 'They are on the file server. Now they gather our secret IP (Collection, TA0009). They need to receive instructions from their server (Command and Control, TA0011), and finally, steal the data (Exfiltration, TA0010).',
          speaker: vet,
          soundEffectText: 'WEE-OOO WEE-OOO!',
          backgroundStyle: 'bg-orange-300',
        },
        {
          id: 's6_2',
          type: 'investigation',
          title: 'DNS and Proxy Logs',
          content: 'We noticed huge spikes in traffic. Analyze this mix of Proxy and DNS logs.',
          speaker: vet,
          logType: 'syslog',
          logData: `[Proxy Log]
Method: POST
URL: https://innocent-looking-site.com/api/v1/telemetry
User-Agent: Mozilla/5.0
Size: 4.2 GB
Content-Type: application/x-rar-compressed

[DNS Log]
Query: qwekjh12387.innocent-looking-site.com
Query: zxmcnv89723.innocent-looking-site.com
Query: asldkj10293.innocent-looking-site.com`
        },
        {
          id: 's6_3',
          type: 'quiz',
          title: 'Data on the Move',
          content: 'Look at the Proxy log. A 4.2 GB POST request containing a RAR file over HTTPS. What is happening here?',
          speaker: rookie,
          question: 'Identify the Exfiltration technique:',
          choices: [
            {
              id: 'c1',
              text: 'Exfiltration Over Alternative Protocol (T1048)',
              isCorrect: false,
              explanation: 'No, HTTPS (port 443) is the standard web protocol, not an alternative one like FTP or DNS.',
              mitreRef: 'T1048'
            },
            {
              id: 'c2',
              text: 'Exfiltration Over Web Service (T1567)',
              isCorrect: true,
              explanation: 'WHACK! Correct. The attacker compressed the collected data (Archive Collected Data T1560) and is exfiltrating it out of the network via a standard HTTPS POST request to an external web service.',
              mitreRef: 'T1567'
            },
            {
              id: 'c3',
              text: 'Automated Exfiltration (T1020)',
              isCorrect: false,
              explanation: 'While it might be automated, the specific mechanism shown (HTTPS POST) defines the Web Service technique.',
              mitreRef: 'T1020'
            }
          ]
        },
        {
          id: 's6_4',
          type: 'quiz',
          title: 'The Hidden Signals',
          content: 'Now look at those weird DNS logs. Lots of random subdomains being queried constantly. What C2 technique is this?',
          speaker: vet,
          question: 'Identify the Command and Control (C2) technique:',
          choices: [
            {
              id: 'c1',
              text: 'Web Protocols (T1071.001)',
              isCorrect: false,
              explanation: 'While they used Web Protocols for exfiltration, the DNS queries represent a different C2 channel.',
              mitreRef: 'T1071.001'
            },
            {
              id: 'c2',
              text: 'Application Layer Protocol: DNS (T1071.004)',
              isCorrect: true,
              explanation: 'BAM! You got it. This is DNS Tunneling. The attacker encodes commands or data in the subdomain string. Because most networks allow DNS traffic out to the internet, it\'s a very stealthy way to maintain Command and Control.',
              mitreRef: 'T1071.004'
            },
            {
              id: 'c3',
              text: 'Protocol Tunneling (T1572)',
              isCorrect: false,
              explanation: 'DNS tunneling is technically a subset of Application Layer Protocol C2 in the ATT&CK matrix.',
              mitreRef: 'T1572'
            }
          ]
        },
        {
          id: 's6_5',
          type: 'conclusion',
          title: 'Simulation Complete!',
          content: 'Incredible work, Rookie! You\'ve tracked APT-Omega through the entire MITRE ATT&CK lifecycle. From Recon to Exfiltration, you identified their techniques and understood the logs. You are now ready for the real SOC!',
          speaker: vet,
          soundEffectText: 'MISSION ACCOMPLISHED!',
          backgroundStyle: 'bg-blue-400',
        }
      ]
    }
  ]
};
