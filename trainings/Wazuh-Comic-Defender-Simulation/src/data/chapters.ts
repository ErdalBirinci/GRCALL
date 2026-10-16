
import { Chapter } from '../types';


export const CHARACTERS = {
  alex: { id: 'alex', name: 'Alex (Security Admin)', role: 'hero', color: 'bg-blue-500', icon: 'Shield', description: 'A seasoned security analyst tasked with defending the network infrastructure from emerging cyber threats. Relies heavily on Wazuh for visibility.' },
  bug: { id: 'bug', name: 'NullByte (The Threat)', role: 'villain', color: 'bg-red-600', icon: 'Bug', description: 'An elusive, persistent threat actor seeking to compromise systems, escalate privileges, and exfiltrate data.' },
  system: { id: 'system', name: 'Wazuh Brain', role: 'system', color: 'bg-indigo-600', icon: 'Server', description: 'The central intelligence of the Wazuh platform, correlating events, evaluating rules, and triggering automated responses.' },
};


export const SIMULATION_DATA: Chapter[] = [
  {
    "id": "ch1",
    "title": "Chapter 1: The Gathering Storm",
    "description": "Introduction to Wazuh and its Architecture.",
    "scenes": [
      {
        "id": "s1_1",
        "title": "A Quiet Day in the SOC",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Monitor",
            "bgColor": "bg-yellow-200",
            "caption": "Somewhere in a dark server room...",
            "dialogs": [
              {
                "characterId": "alex",
                "text": "Everything looks quiet... Almost TOO quiet.",
                "position": "left"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "Bug",
            "bgColor": "bg-red-200",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "Hehehe! They have no idea I am about to launch a massive brute-force attack on their web servers!",
                "position": "right"
              }
            ]
          },
          {
            "id": "p3",
            "imageOrIcon": "ShieldAlert",
            "bgColor": "bg-orange-200",
            "caption": "Alex needs a powerful ally.",
            "dialogs": [
              {
                "characterId": "alex",
                "text": "I need total visibility. I need XDR and SIEM capabilities. I need...",
                "position": "center"
              }
            ],
            "choices": [
              {
                "id": "c1",
                "text": "A standard firewall. (Easy Mode)",
                "difficultyModifier": "easy",
                "resultingDialog": [
                  {
                    "characterId": "bug",
                    "text": "A firewall? How quaint. I'll bypass that in seconds!",
                    "position": "right"
                  }
                ]
              },
              {
                "id": "c2",
                "text": "WAZUH! (Hard Mode)",
                "difficultyModifier": "hard",
                "resultingDialog": [
                  {
                    "characterId": "bug",
                    "text": "Wazuh?! Oh no, my plans are foiled!",
                    "position": "right"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "s1_2",
        "title": "Quiz: What is Wazuh?",
        "viewType": "quiz",
        "quiz": {
          "question": "What core capabilities does Wazuh provide to a SOC?",
          "options": [
            {
              "id": "a",
              "text": "Only a firewall to block IP addresses.",
              "isCorrect": false,
              "explanation": "Incorrect. While Wazuh can trigger firewall rules, it is much more than that."
            },
            {
              "id": "b",
              "text": "Endpoint Security, Threat Intelligence, and Security Operations (SIEM & XDR).",
              "isCorrect": true,
              "explanation": "BOOM! Correct. Wazuh combines SIEM and XDR for complete security monitoring."
            },
            {
              "id": "c",
              "text": "It is just an antivirus scanner for Windows.",
              "isCorrect": false,
              "explanation": "Not quite! It supports Linux, Windows, macOS, and does far more than just AV."
            }
          ]
        }
      },
      {
        "id": "s1_3",
        "title": "Quiz: Wazuh Indexer",
        "viewType": "quiz",
        "quiz": {
          "question": "What is the primary role of the Wazuh Indexer?",
          "options": [
            {
              "id": "a",
              "text": "To store and search security data.",
              "isCorrect": true,
              "explanation": "Correct! The Indexer is the database engine that stores all alerts."
            },
            {
              "id": "b",
              "text": "To run scripts on endpoints.",
              "isCorrect": false,
              "explanation": "That is Active Response."
            },
            {
              "id": "c",
              "text": "To collect raw logs from agents.",
              "isCorrect": false,
              "explanation": "Agents collect logs; the Manager receives them."
            }
          ]
        }
      },
      {
        "id": "s1_4",
        "title": "Quiz: Wazuh Server",
        "viewType": "quiz",
        "quiz": {
          "question": "What does the Wazuh Server do?",
          "options": [
            {
              "id": "a",
              "text": "It provides the graphical user interface.",
              "isCorrect": false,
              "explanation": "That is the Wazuh Dashboard."
            },
            {
              "id": "b",
              "text": "It analyzes data received from agents and triggers alerts.",
              "isCorrect": true,
              "explanation": "Correct! It is the brain that analyzes logs against rules."
            },
            {
              "id": "c",
              "text": "It encrypts the hard drive.",
              "isCorrect": false,
              "explanation": "Wazuh does not encrypt hard drives natively."
            }
          ]
        }
      },
      {
        "id": "s1_5",
        "title": "Quiz: Agent Communication",
        "viewType": "quiz",
        "quiz": {
          "question": "How does the Wazuh Agent communicate with the Server?",
          "options": [
            {
              "id": "a",
              "text": "Via unencrypted HTTP on port 80.",
              "isCorrect": false,
              "explanation": "No, communication is secure."
            },
            {
              "id": "b",
              "text": "Via an encrypted, mutually authenticated protocol (typically port 1514).",
              "isCorrect": true,
              "explanation": "Correct! Agents use AES encryption to securely send telemetry."
            },
            {
              "id": "c",
              "text": "By sending emails to the admin.",
              "isCorrect": false,
              "explanation": "It uses a dedicated protocol, not email."
            }
          ]
        }
      },
      {
        "id": "s1_6",
        "title": "Terminal: Check Server Status",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "systemctl status wazuh-manager",
          "successOutput": "wazuh-manager.service - Wazuh manager\nLoaded: loaded\nActive: active (running)",
          "errorOutput": "Try checking the status of the wazuh-manager service.",
          "hint": "systemctl status wazuh-manager",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      }
    ]
  },
  {
    "id": "ch2",
    "title": "Chapter 2: Agent Deployment",
    "description": "Enrolling a Linux endpoint to Wazuh.",
    "scenes": [
      {
        "id": "s2_1",
        "title": "Deploying the Watcher",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Terminal",
            "bgColor": "bg-green-100",
            "caption": "Time to deploy a Wazuh agent on our critical web server.",
            "dialogs": [
              {
                "characterId": "alex",
                "text": "I need to run the enrollment command on the Linux server to connect it to our Wazuh Manager.",
                "position": "left"
              }
            ],
            "choices": [
              {
                "id": "c1",
                "text": "Check documentation first (Easy Mode)",
                "difficultyModifier": "easy",
                "resultingDialog": [
                  {
                    "characterId": "alex",
                    "text": "Ah, the WAZUH_MANAGER environment variable is needed during installation.",
                    "position": "left"
                  }
                ]
              },
              {
                "id": "c2",
                "text": "Just wing it! (Hard Mode)",
                "difficultyModifier": "hard",
                "resultingDialog": [
                  {
                    "characterId": "alex",
                    "text": "I can do this from memory. How hard can an apt-get command be?",
                    "position": "left"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "s2_2",
        "title": "Terminal: Install Agent",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "WAZUH_MANAGER=\"10.0.0.2\" apt-get install wazuh-agent",
          "successOutput": "Selecting previously unselected package wazuh-agent...\nAgent installed successfully!",
          "errorOutput": "Try setting WAZUH_MANAGER and running apt-get install wazuh-agent.",
          "hint": "WAZUH_MANAGER=\"10.0.0.2\" apt-get install wazuh-agent",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s2_3",
        "title": "Terminal: Enable Agent on Boot",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "systemctl enable wazuh-agent",
          "successOutput": "Created symlink /etc/systemd/system/multi-user.target.wants/wazuh-agent.service.",
          "errorOutput": "Try using systemctl enable.",
          "hint": "systemctl enable wazuh-agent",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s2_4",
        "title": "Terminal: Start Agent",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "systemctl start wazuh-agent",
          "successOutput": "wazuh-agent.service started.",
          "errorOutput": "Try using systemctl start.",
          "hint": "systemctl start wazuh-agent",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s2_5",
        "title": "Terminal: Verify Agent Connection",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "grep -i \"connected to\" /var/ossec/logs/ossec.log",
          "successOutput": "INFO: Connected to the server (10.0.0.2:1514).",
          "errorOutput": "Try grepping for \"connected to\" in /var/ossec/logs/ossec.log.",
          "hint": "grep -i \"connected to\" /var/ossec/logs/ossec.log",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s2_6",
        "title": "Quiz: Agent Registration",
        "viewType": "quiz",
        "quiz": {
          "question": "What happens if the WAZUH_MANAGER IP is incorrect during installation?",
          "options": [
            {
              "id": "a",
              "text": "The agent will scan the network to find the manager.",
              "isCorrect": false,
              "explanation": "Agents do not auto-discover without specific DNS configurations."
            },
            {
              "id": "b",
              "text": "The agent will fail to connect and remain offline.",
              "isCorrect": true,
              "explanation": "Correct! The agent needs the exact IP or hostname."
            },
            {
              "id": "c",
              "text": "The installation will fail and uninstall itself.",
              "isCorrect": false,
              "explanation": "The package will install, but the service will fail to connect."
            }
          ]
        }
      }
    ]
  },
  {
    "id": "ch3",
    "title": "Chapter 3: File Integrity Monitoring (FIM)",
    "description": "Detecting unauthorized file changes.",
    "scenes": [
      {
        "id": "s3_1",
        "title": "The Sneaky Payload",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "FileCode2",
            "bgColor": "bg-purple-200",
            "caption": "Meanwhile, NullByte sneaks in...",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "I will just modify this /etc/passwd file and add a backdoor user. They will never know!",
                "position": "right"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "Eye",
            "bgColor": "bg-blue-200",
            "caption": "But Wazuh FIM is watching...",
            "dialogs": [
              {
                "characterId": "system",
                "text": "ALERT! Syscheck detected a file modification in /etc/passwd. Hash changed!",
                "position": "left"
              }
            ],
            "choices": [
              {
                "id": "c1",
                "text": "Investigate cautiously (Easy Mode)",
                "difficultyModifier": "easy",
                "resultingDialog": [
                  {
                    "characterId": "alex",
                    "text": "Let's check the FIM config to see what's being monitored.",
                    "position": "right"
                  }
                ]
              },
              {
                "id": "c2",
                "text": "Jump right into the config! (Hard Mode)",
                "difficultyModifier": "hard",
                "resultingDialog": [
                  {
                    "characterId": "alex",
                    "text": "I know exactly where the syscheck config is in ossec.conf!",
                    "position": "right"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "s3_2",
        "title": "Terminal: Check FIM Config",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "grep syscheck /var/ossec/etc/ossec.conf",
          "successOutput": "<syscheck>",
          "errorOutput": "Try grepping for syscheck in /var/ossec/etc/ossec.conf.",
          "hint": "grep syscheck /var/ossec/etc/ossec.conf",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s3_3",
        "title": "Terminal: Force FIM Scan",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "/var/ossec/bin/agent_control -r -u 001",
          "successOutput": "Wazuh agent_control: Restarting syscheck on agent 001.",
          "errorOutput": "Use agent_control -r -u 001 to restart syscheck.",
          "hint": "/var/ossec/bin/agent_control -r -u 001",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      },
      {
        "id": "s3_4",
        "title": "Quiz: FIM Attributes",
        "viewType": "quiz",
        "quiz": {
          "question": "Which file attributes does Wazuh FIM monitor by default?",
          "options": [
            {
              "id": "a",
              "text": "Only the file name.",
              "isCorrect": false,
              "explanation": "It checks much more than the name."
            },
            {
              "id": "b",
              "text": "Size, permissions, owner, group, MD5, SHA1, and SHA256 hashes.",
              "isCorrect": true,
              "explanation": "Correct! It tracks cryptographic hashes and metadata to ensure integrity."
            },
            {
              "id": "c",
              "text": "The actual text content of the file only.",
              "isCorrect": false,
              "explanation": "It monitors hashes; content inspection is handled differently."
            }
          ]
        }
      },
      {
        "id": "s3_5",
        "title": "Quiz: FIM Real-time",
        "viewType": "quiz",
        "quiz": {
          "question": "Can Wazuh FIM monitor files in real-time?",
          "options": [
            {
              "id": "a",
              "text": "No, it only scans once a day.",
              "isCorrect": false,
              "explanation": "It can scan periodically, but real-time is supported."
            },
            {
              "id": "b",
              "text": "Yes, using features like inotify on Linux or ReadDirectoryChangesW on Windows.",
              "isCorrect": true,
              "explanation": "Correct! By setting realtime=\"yes\" in the config, FIM alerts immediately."
            },
            {
              "id": "c",
              "text": "Yes, but only on Windows.",
              "isCorrect": false,
              "explanation": "It works on Linux (inotify) and macOS (FSEvents) too."
            }
          ]
        }
      },
      {
        "id": "s3_6",
        "title": "Dashboard: Investigate FIM Alert",
        "viewType": "dashboard",
        "dashboard": {
          "instruction": "Find the FIM alert for /etc/passwd.",
          "successMessage": "Great job! You identified the unauthorized modification.",
          "targetAlertId": "alert-fim-01",
          "alerts": [
            {
              "id": "alert-auth-01",
              "rule": "5715",
              "description": "SSHD authentication success",
              "level": 3,
              "agent": "web-server-01"
            },
            {
              "id": "alert-fim-01",
              "rule": "550",
              "description": "Integrity checksum changed.",
              "level": 7,
              "file": "/etc/passwd",
              "agent": "web-server-01"
            },
            {
              "id": "alert-sys-01",
              "rule": "502",
              "description": "Ossec server started.",
              "level": 3,
              "agent": "wazuh-server"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "ch4",
    "title": "Chapter 4: Active Response",
    "description": "Automating defenses against Brute Force.",
    "scenes": [
      {
        "id": "s4_1",
        "title": "The Brute Force Attack",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Swords",
            "bgColor": "bg-red-300",
            "caption": "NullByte tries a noisy approach...",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "Time for a dictionary attack on SSH! Password123, Admin123, Qwerty!",
                "position": "right"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "ShieldQuestion",
            "bgColor": "bg-yellow-100",
            "caption": "Alerts flood the dashboard.",
            "dialogs": [
              {
                "characterId": "alex",
                "text": "Rule 5712 - SSHD brute force attack detected! I need to stop this automatically.",
                "position": "left"
              }
            ]
          }
        ]
      },
      {
        "id": "s4_2",
        "title": "Quiz: Active Response",
        "viewType": "quiz",
        "quiz": {
          "question": "How does Wazuh Active Response handle a Brute Force attack?",
          "options": [
            {
              "id": "a",
              "text": "It triggers a script on the agent (e.g., firewall-drop) to block the attackers IP.",
              "isCorrect": true,
              "explanation": "Correct! Active Response executes scripts to mitigate threats instantly."
            },
            {
              "id": "b",
              "text": "It unplugs the server physically.",
              "isCorrect": false,
              "explanation": "Software cannot unplug hardware."
            },
            {
              "id": "c",
              "text": "It deletes the SSH service.",
              "isCorrect": false,
              "explanation": "That would cause an outage!"
            }
          ]
        }
      },
      {
        "id": "s4_3",
        "title": "Terminal: Check Blocked IP",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "iptables -L -n | grep DROP",
          "successOutput": "DROP       all  --  192.168.1.150        0.0.0.0/0",
          "errorOutput": "Try listing iptables rules and grepping for DROP.",
          "hint": "iptables -L -n | grep DROP",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s4_4",
        "title": "Terminal: View AR Logs",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "tail -n 1 /var/ossec/logs/active-responses.log",
          "successOutput": "Mon Nov 13 14:00:00 2023 active-response/bin/firewall-drop.sh add - 192.168.1.150 1699884000",
          "errorOutput": "Use tail -n 1 on /var/ossec/logs/active-responses.log",
          "hint": "tail -n 1 /var/ossec/logs/active-responses.log",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s4_5",
        "title": "Quiz: AR Timeouts",
        "viewType": "quiz",
        "quiz": {
          "question": "Can Active Response blocks be temporary?",
          "options": [
            {
              "id": "a",
              "text": "No, they are permanent until reboot.",
              "isCorrect": false,
              "explanation": "AR can handle its own timeouts."
            },
            {
              "id": "b",
              "text": "Yes, you can configure a timeout (e.g., 600 seconds) after which the block is lifted.",
              "isCorrect": true,
              "explanation": "Correct! The script will automatically unblock the IP after the timeout."
            },
            {
              "id": "c",
              "text": "Only if you write a custom cron job.",
              "isCorrect": false,
              "explanation": "It is built into the AR configuration."
            }
          ]
        }
      },
      {
        "id": "s4_6",
        "title": "Terminal: Manual Unblock",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "iptables -D INPUT -s 192.168.1.150 -j DROP",
          "successOutput": "Rule deleted.",
          "errorOutput": "Use iptables -D INPUT -s 192.168.1.150 -j DROP",
          "hint": "iptables -D INPUT -s 192.168.1.150 -j DROP",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      }
    ]
  },
  {
    "id": "ch5",
    "title": "Chapter 5: Vulnerability Detection",
    "description": "Scanning the endpoint for known CVEs.",
    "scenes": [
      {
        "id": "s5_1",
        "title": "Proactive Security",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Search",
            "bgColor": "bg-orange-100",
            "caption": "Alex checks the Vulnerability Detector...",
            "dialogs": [
              {
                "characterId": "alex",
                "text": "NullByte used a brute force attack, but what if there is an unpatched software vulnerability on the server?",
                "position": "left"
              },
              {
                "characterId": "system",
                "text": "Wazuh compares installed software on agents with CVE databases (NVD, RedHat, Canonical). Let me scan web-server-01.",
                "position": "right"
              }
            ]
          }
        ]
      },
      {
        "id": "s5_2",
        "title": "Quiz: Vulnerability Feeds",
        "viewType": "quiz",
        "quiz": {
          "question": "Where does Wazuh get its vulnerability data?",
          "options": [
            {
              "id": "a",
              "text": "It guesses based on file names.",
              "isCorrect": false,
              "explanation": "No, it uses authoritative sources."
            },
            {
              "id": "b",
              "text": "It downloads OVAL and CVE feeds from vendors like NVD, RedHat, Canonical, and Microsoft.",
              "isCorrect": true,
              "explanation": "Correct! The Manager downloads these feeds to build a global vulnerability database."
            },
            {
              "id": "c",
              "text": "Users must manually type in every CVE.",
              "isCorrect": false,
              "explanation": "That would be impossible."
            }
          ]
        }
      },
      {
        "id": "s5_3",
        "title": "Dashboard: Vulnerability Hunt",
        "viewType": "dashboard",
        "dashboard": {
          "instruction": "Find the critical vulnerability alert for the outdated apache2 package.",
          "successMessage": "CVE-2021-44228 found! We need to patch this ASAP.",
          "targetAlertId": "alert-vuln-01",
          "alerts": [
            {
              "id": "alert-vuln-01",
              "rule": "23506",
              "description": "CVE-2021-44228 affects apache2",
              "level": 12,
              "agent": "web-server-01"
            },
            {
              "id": "alert-vuln-02",
              "rule": "23501",
              "description": "CVE-2020-1971 affects openssl",
              "level": 7,
              "agent": "web-server-01"
            }
          ]
        }
      },
      {
        "id": "s5_4",
        "title": "Terminal: Check Package Version",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "dpkg -l | grep apache2",
          "successOutput": "ii  apache2    2.4.41-1ubuntu1.8    amd64    Apache HTTP Server",
          "errorOutput": "Use dpkg -l | grep apache2",
          "hint": "dpkg -l | grep apache2",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s5_5",
        "title": "Terminal: Patch the Server",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "apt-get update && apt-get install --only-upgrade apache2",
          "successOutput": "Unpacking apache2...\nSetting up apache2...\nPatch successful!",
          "errorOutput": "Use apt-get update && apt-get install --only-upgrade apache2",
          "hint": "apt-get update && apt-get install --only-upgrade apache2",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s5_6",
        "title": "Quiz: Agent vs Manager",
        "viewType": "quiz",
        "quiz": {
          "question": "Who performs the vulnerability evaluation?",
          "options": [
            {
              "id": "a",
              "text": "The Agent evaluates itself and sends alerts.",
              "isCorrect": false,
              "explanation": "Agents just send inventory data."
            },
            {
              "id": "b",
              "text": "The Manager evaluates the Agent inventory data against its global vulnerability database.",
              "isCorrect": true,
              "explanation": "Correct! The heavy lifting is done by the Manager to save Agent resources."
            },
            {
              "id": "c",
              "text": "The Indexer performs the evaluation.",
              "isCorrect": false,
              "explanation": "The indexer just stores the results."
            }
          ]
        }
      }
    ]
  },
  {
    "id": "ch6",
    "title": "Chapter 6: Log Data Analysis",
    "description": "Analyzing web server logs for suspicious activity.",
    "scenes": [
      {
        "id": "s6_1",
        "title": "The Silent Crawler",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Activity",
            "bgColor": "bg-indigo-100",
            "caption": "NullByte attempts a new strategy...",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "If I can't brute force SSH, I will scan their web server for hidden admin panels using a directory buster.",
                "position": "right"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "FileText",
            "bgColor": "bg-teal-100",
            "caption": "Wazuh reads the access logs in real-time.",
            "dialogs": [
              {
                "characterId": "system",
                "text": "Alert: Multiple 404 errors from the same IP. Rule 31104 triggered.",
                "position": "left"
              }
            ]
          }
        ]
      },
      {
        "id": "s6_2",
        "title": "Quiz: Log Collection",
        "viewType": "quiz",
        "quiz": {
          "question": "How does Wazuh collect logs from Apache or Nginx?",
          "options": [
            {
              "id": "a",
              "text": "The Wazuh agent uses the \"localfile\" configuration to monitor the log file path.",
              "isCorrect": true,
              "explanation": "Correct! The agent reads log files line by line and forwards the data."
            },
            {
              "id": "b",
              "text": "It guesses the log contents.",
              "isCorrect": false,
              "explanation": "No."
            },
            {
              "id": "c",
              "text": "It intercepts network packets.",
              "isCorrect": false,
              "explanation": "Native log collection reads files."
            }
          ]
        }
      },
      {
        "id": "s6_3",
        "title": "Terminal: View Web Logs",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "tail /var/log/apache2/access.log",
          "successOutput": "192.168.1.150 - - [14/Nov/2023] \"GET /admin HTTP/1.1\" 404\n192.168.1.150 - - [14/Nov/2023] \"GET /config HTTP/1.1\" 404",
          "errorOutput": "tail /var/log/apache2/access.log",
          "hint": "tail /var/log/apache2/access.log",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s6_4",
        "title": "Quiz: Decoders",
        "viewType": "quiz",
        "quiz": {
          "question": "What is the purpose of a Decoder in Wazuh?",
          "options": [
            {
              "id": "a",
              "text": "To encrypt the data.",
              "isCorrect": false,
              "explanation": "Encryption is handled by the communication protocol."
            },
            {
              "id": "b",
              "text": "To extract fields (like IP, username, url) from raw log text.",
              "isCorrect": true,
              "explanation": "Correct! Decoders parse raw logs so rules can evaluate specific fields."
            },
            {
              "id": "c",
              "text": "To delete old logs.",
              "isCorrect": false,
              "explanation": "That is log rotation."
            }
          ]
        }
      },
      {
        "id": "s6_5",
        "title": "Terminal: Test Log Data",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "/var/ossec/bin/wazuh-logtest",
          "successOutput": "Type one line per time\n>",
          "errorOutput": "Run /var/ossec/bin/wazuh-logtest to test a log",
          "hint": "/var/ossec/bin/wazuh-logtest",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      },
      {
        "id": "s6_6",
        "title": "The Crawler Blocked",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "ShieldAlert",
            "bgColor": "bg-blue-300",
            "caption": "Web server is protected.",
            "dialogs": [
              {
                "characterId": "alex",
                "text": "The crawler is blocked, but NullByte might try misconfigurations next!",
                "position": "left"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ch7",
    "title": "Chapter 7: Security Configuration Assessment (SCA)",
    "description": "Finding misconfigurations before attackers do.",
    "scenes": [
      {
        "id": "s7_1",
        "title": "The Configuration Weakness",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Settings",
            "bgColor": "bg-yellow-200",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "What if they left root SSH login enabled? That is a classic mistake!",
                "position": "right"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "CheckSquare",
            "bgColor": "bg-green-200",
            "dialogs": [
              {
                "characterId": "system",
                "text": "SCA scan complete. Found 1 failed check on web-server-01: Ensure SSH root login is disabled.",
                "position": "left"
              }
            ]
          }
        ]
      },
      {
        "id": "s7_2",
        "title": "Quiz: What is SCA?",
        "viewType": "quiz",
        "quiz": {
          "question": "What does Security Configuration Assessment (SCA) do in Wazuh?",
          "options": [
            {
              "id": "a",
              "text": "It performs checks against CIS benchmarks and policy files to identify misconfigurations.",
              "isCorrect": true,
              "explanation": "Exactly! SCA helps you harden your system by checking against best practices."
            },
            {
              "id": "b",
              "text": "It checks hardware temperature.",
              "isCorrect": false,
              "explanation": "No."
            },
            {
              "id": "c",
              "text": "It automatically fixes any bad configuration.",
              "isCorrect": false,
              "explanation": "SCA only identifies issues."
            }
          ]
        }
      },
      {
        "id": "s7_3",
        "title": "Terminal: View SCA Results File",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "cat /var/ossec/logs/ossec.log | grep sca",
          "successOutput": "ossec-agentd: INFO: Starting Security Configuration Assessment scan.",
          "errorOutput": "grep sca in /var/ossec/logs/ossec.log",
          "hint": "cat /var/ossec/logs/ossec.log | grep sca",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s7_4",
        "title": "Quiz: SCA Customization",
        "viewType": "quiz",
        "quiz": {
          "question": "Can you write custom SCA policies?",
          "options": [
            {
              "id": "a",
              "text": "Yes, by writing custom YAML/JSON policy files and distributing them to agents.",
              "isCorrect": true,
              "explanation": "Correct! You can define your own checks."
            },
            {
              "id": "b",
              "text": "No, you can only use built-in CIS benchmarks.",
              "isCorrect": false,
              "explanation": "Custom policies are fully supported."
            }
          ]
        }
      },
      {
        "id": "s7_5",
        "title": "Terminal: Fix SSH Config",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "sed -i \"s/PermitRootLogin yes/PermitRootLogin no/\" /etc/ssh/sshd_config && systemctl restart sshd",
          "successOutput": "sshd_config updated.\nRoot login disabled!",
          "errorOutput": "sed -i \"s/PermitRootLogin yes/PermitRootLogin no/\" /etc/ssh/sshd_config && systemctl restart sshd",
          "hint": "sed -i \"s/PermitRootLogin yes/PermitRootLogin no/\" /etc/ssh/sshd_config && systemctl restart sshd",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s7_6",
        "title": "Terminal: Trigger SCA Scan",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "agent_control -r -a -m sca",
          "successOutput": "Wazuh agent_control: Restarting sca on all agents.",
          "errorOutput": "agent_control -r -a -m sca",
          "hint": "agent_control -r -a -m sca",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      }
    ]
  },
  {
    "id": "ch8",
    "title": "Chapter 8: Threat Intelligence & Malware",
    "description": "Integrating with VirusTotal for malicious file detection.",
    "scenes": [
      {
        "id": "s8_1",
        "title": "The Ransomware Drop",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Skull",
            "bgColor": "bg-red-300",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "I managed to drop encrypt_all.sh on the server! Time to hold their data hostage.",
                "position": "right"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "Link",
            "bgColor": "bg-blue-100",
            "dialogs": [
              {
                "characterId": "system",
                "text": "FIM detected a new file. Sending hash to VirusTotal... ALERT! 45/70 engines detected ransomware.",
                "position": "left"
              }
            ]
          }
        ]
      },
      {
        "id": "s8_2",
        "title": "Quiz: VT Integration",
        "viewType": "quiz",
        "quiz": {
          "question": "How does Wazuh integrate with VirusTotal?",
          "options": [
            {
              "id": "a",
              "text": "By uploading the actual file to VirusTotal.",
              "isCorrect": false,
              "explanation": "That would be a privacy risk."
            },
            {
              "id": "b",
              "text": "By using the integrator module to send the file hash (MD5, SHA1) captured by FIM to the VT API.",
              "isCorrect": true,
              "explanation": "Correct! The hash is sent, and VT returns the scan results."
            },
            {
              "id": "c",
              "text": "VirusTotal is built into the agent.",
              "isCorrect": false,
              "explanation": "VT is an external API."
            }
          ]
        }
      },
      {
        "id": "s8_3",
        "title": "Terminal: Check Integrations",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "grep virustotal /var/ossec/etc/ossec.conf",
          "successOutput": "<integration>\n  <name>virustotal</name>\n  <api_key>...</api_key>\n</integration>",
          "errorOutput": "grep virustotal /var/ossec/etc/ossec.conf",
          "hint": "grep virustotal /var/ossec/etc/ossec.conf",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      },
      {
        "id": "s8_4",
        "title": "Dashboard: VirusTotal Alert",
        "viewType": "dashboard",
        "dashboard": {
          "instruction": "Find the VirusTotal alert indicating a malicious file was found.",
          "successMessage": "Malicious hash identified!",
          "targetAlertId": "alert-vt-01",
          "alerts": [
            {
              "id": "alert-fim-02",
              "rule": "554",
              "description": "File added to the system.",
              "level": 5,
              "file": "/tmp/encrypt_all.sh",
              "agent": "web-server-01"
            },
            {
              "id": "alert-vt-01",
              "rule": "87105",
              "description": "VirusTotal: Malicious file detected.",
              "level": 12,
              "file": "/tmp/encrypt_all.sh",
              "agent": "web-server-01"
            }
          ]
        }
      },
      {
        "id": "s8_5",
        "title": "Quiz: Automated Removal",
        "viewType": "quiz",
        "quiz": {
          "question": "Can Wazuh automatically delete the malicious file?",
          "options": [
            {
              "id": "a",
              "text": "Yes, using an Active Response script like \"remove-threat.sh\".",
              "isCorrect": true,
              "explanation": "Correct! You can configure AR to delete files flagged by VirusTotal."
            },
            {
              "id": "b",
              "text": "No, files must be deleted manually.",
              "isCorrect": false,
              "explanation": "AR can automate this."
            }
          ]
        }
      },
      {
        "id": "s8_6",
        "title": "Terminal: Remove the Threat",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "rm -f /tmp/encrypt_all.sh",
          "successOutput": "File deleted.",
          "errorOutput": "rm -f /tmp/encrypt_all.sh",
          "hint": "rm -f /tmp/encrypt_all.sh",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      }
    ]
  },
  {
    "id": "ch9",
    "title": "Chapter 9: Container Security",
    "description": "Monitoring Docker containers with Wazuh.",
    "scenes": [
      {
        "id": "s9_1",
        "title": "The Container Escape",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Box",
            "bgColor": "bg-indigo-200",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "I will deploy a privileged container and escape to the host!",
                "position": "right"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "Eye",
            "bgColor": "bg-teal-200",
            "dialogs": [
              {
                "characterId": "system",
                "text": "Alert: A container was started with --privileged flag!",
                "position": "left"
              }
            ]
          }
        ]
      },
      {
        "id": "s9_2",
        "title": "Quiz: Docker Monitoring",
        "viewType": "quiz",
        "quiz": {
          "question": "How does Wazuh monitor Docker containers?",
          "options": [
            {
              "id": "a",
              "text": "By using the Wazuh Docker listener module to collect events via the Docker API.",
              "isCorrect": true,
              "explanation": "Correct! The module listens to the Docker socket."
            },
            {
              "id": "b",
              "text": "By installing an agent in every container.",
              "isCorrect": false,
              "explanation": "Not required."
            }
          ]
        }
      },
      {
        "id": "s9_3",
        "title": "Terminal: Enable Docker Listener",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "sed -i \"s/<disabled>yes/<disabled>no/\" /var/ossec/etc/ossec.conf",
          "successOutput": "Docker listener enabled.",
          "errorOutput": "Enable docker-listener in ossec.conf using sed",
          "hint": "sed -i \"s/<disabled>yes/<disabled>no/\" /var/ossec/etc/ossec.conf",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s9_4",
        "title": "Terminal: View Docker Events",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "cat /var/ossec/logs/ossec.log | grep docker",
          "successOutput": "INFO: Starting Docker listener.",
          "errorOutput": "grep docker in ossec.log",
          "hint": "cat /var/ossec/logs/ossec.log | grep docker",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      },
      {
        "id": "s9_5",
        "title": "Quiz: Kubernetes",
        "viewType": "quiz",
        "quiz": {
          "question": "Does Wazuh support Kubernetes?",
          "options": [
            {
              "id": "a",
              "text": "Yes, by reading Kubelet and API server logs, and utilizing the Wazuh Kubernetes security module.",
              "isCorrect": true,
              "explanation": "Correct! Wazuh provides rich K8s visibility."
            },
            {
              "id": "b",
              "text": "No, only Docker Swarm.",
              "isCorrect": false,
              "explanation": "K8s is fully supported."
            }
          ]
        }
      },
      {
        "id": "s9_6",
        "title": "Terminal: Stop Malicious Container",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "docker stop bad_container",
          "successOutput": "bad_container stopped.",
          "errorOutput": "docker stop bad_container",
          "hint": "docker stop bad_container",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      }
    ]
  },
  {
    "id": "ch10",
    "title": "Chapter 10: Regulatory Compliance",
    "description": "Mapping alerts to compliance frameworks.",
    "scenes": [
      {
        "id": "s10_1",
        "title": "The Auditor Arrives",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "ClipboardList",
            "bgColor": "bg-gray-200",
            "dialogs": [
              {
                "characterId": "alex",
                "text": "The auditors want to see our PCI DSS compliance report.",
                "position": "left"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "PieChart",
            "bgColor": "bg-green-100",
            "dialogs": [
              {
                "characterId": "system",
                "text": "I map alerts to PCI DSS, HIPAA, NIST, and GDPR frameworks automatically.",
                "position": "right"
              }
            ]
          }
        ]
      },
      {
        "id": "s10_2",
        "title": "Quiz: Compliance Mapping",
        "viewType": "quiz",
        "quiz": {
          "question": "How does Wazuh map an alert to a compliance framework?",
          "options": [
            {
              "id": "a",
              "text": "Using XML tags like <group>pci_dss_10.2.4</group> inside the rule definition.",
              "isCorrect": true,
              "explanation": "Correct! Rule authors tag rules with specific framework requirements."
            },
            {
              "id": "b",
              "text": "By reading a separate PDF document.",
              "isCorrect": false,
              "explanation": "It uses internal tags."
            }
          ]
        }
      },
      {
        "id": "s10_3",
        "title": "Terminal: View PCI Rules",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "grep -r \"pci_dss\" /var/ossec/ruleset/rules/",
          "successOutput": "/var/ossec/ruleset/rules/0015-ossec_rules.xml:    <group>pci_dss_10.6.1,</group>",
          "errorOutput": "grep for pci_dss in rules directory",
          "hint": "grep -r \"pci_dss\" /var/ossec/ruleset/rules/",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      },
      {
        "id": "s10_4",
        "title": "Dashboard: PCI DSS Requirements",
        "viewType": "dashboard",
        "dashboard": {
          "instruction": "Find the alert that violates PCI DSS Requirement 10.2.4.",
          "successMessage": "Excellent. Wazuh helps prove compliance.",
          "targetAlertId": "alert-pci-01",
          "alerts": [
            {
              "id": "alert-sys-05",
              "rule": "502",
              "description": "Ossec server started.",
              "level": 3,
              "agent": "wazuh-server"
            },
            {
              "id": "alert-pci-01",
              "rule": "5710",
              "description": "SSHD Attempt to login using a non-existent user",
              "level": 5,
              "agent": "payment-server-01"
            }
          ]
        }
      },
      {
        "id": "s10_5",
        "title": "Quiz: Data Storage",
        "viewType": "quiz",
        "quiz": {
          "question": "Where does Wazuh store the historical data for auditors?",
          "options": [
            {
              "id": "a",
              "text": "In the Wazuh Indexer (Elasticsearch/OpenSearch).",
              "isCorrect": true,
              "explanation": "Correct! The Indexer stores all historical alert data."
            },
            {
              "id": "b",
              "text": "In a simple text file that gets overwritten daily.",
              "isCorrect": false,
              "explanation": "Data is stored durably in the Indexer."
            }
          ]
        }
      },
      {
        "id": "s10_6",
        "title": "Terminal: Generate Report",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "/var/ossec/bin/wazuh-report -p pci",
          "successOutput": "Report generated at /var/ossec/reports/pci.pdf",
          "errorOutput": "/var/ossec/bin/wazuh-report -p pci",
          "hint": "/var/ossec/bin/wazuh-report -p pci",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      }
    ]
  },
  {
    "id": "ch11",
    "title": "Chapter 11: Custom Rules & Decoders",
    "description": "Creating custom logic for unsupported applications.",
    "scenes": [
      {
        "id": "s11_1",
        "title": "The Unknown App",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Code",
            "bgColor": "bg-purple-100",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "I will exploit their custom \"MyApp\" software. Wazuh doesn't have built-in rules for it!",
                "position": "right"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "PenTool",
            "bgColor": "bg-yellow-100",
            "dialogs": [
              {
                "characterId": "alex",
                "text": "I need to write a custom decoder and rule.",
                "position": "left"
              }
            ]
          }
        ]
      },
      {
        "id": "s11_2",
        "title": "Quiz: Rule Hierarchy",
        "viewType": "quiz",
        "quiz": {
          "question": "What file should you use for custom rules to avoid overwriting them during upgrades?",
          "options": [
            {
              "id": "a",
              "text": "local_rules.xml",
              "isCorrect": true,
              "explanation": "Correct! Always put custom rules in local_rules.xml."
            },
            {
              "id": "b",
              "text": "ossec_rules.xml",
              "isCorrect": false,
              "explanation": "This file is maintained by Wazuh and overwritten on upgrades."
            }
          ]
        }
      },
      {
        "id": "s11_3",
        "title": "Terminal: Create Decoder",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "echo \"<decoder name=\\\"myapp\\\"><program_name>MyApp</program_name></decoder>\" > /var/ossec/etc/decoders/local_decoder.xml",
          "successOutput": "Decoder created.",
          "errorOutput": "echo \"<decoder name=\\\"myapp\\\"><program_name>MyApp</program_name></decoder>\" > /var/ossec/etc/decoders/local_decoder.xml",
          "hint": "echo \"<decoder name=\\\"myapp\\\"><program_name>MyApp</program_name></decoder>\" > /var/ossec/etc/decoders/local_decoder.xml",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      },
      {
        "id": "s11_4",
        "title": "Terminal: Create Custom Rule",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "echo \"<group name=\\\"myapp\\\"><rule id=\\\"100001\\\" level=\\\"10\\\"><match>MyApp Error</match><description>MyApp Critical Error</description></rule></group>\" > /var/ossec/etc/rules/local_rules.xml",
          "successOutput": "Rule created.",
          "errorOutput": "echo \"<group name=\\\"myapp\\\"><rule id=\\\"100001\\\" level=\\\"10\\\"><match>MyApp Error</match><description>MyApp Critical Error</description></rule></group>\" > /var/ossec/etc/rules/local_rules.xml",
          "hint": "echo \"<group name=\\\"myapp\\\"><rule id=\\\"100001\\\" level=\\\"10\\\"><match>MyApp Error</match><description>MyApp Critical Error</description></rule></group>\" > /var/ossec/etc/rules/local_rules.xml",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      },
      {
        "id": "s11_5",
        "title": "Quiz: Rule Levels",
        "viewType": "quiz",
        "quiz": {
          "question": "What rule level is considered the most critical in Wazuh by default?",
          "options": [
            {
              "id": "a",
              "text": "Level 15",
              "isCorrect": true,
              "explanation": "Correct! Wazuh rule levels range from 0 to 15, with 15 being the highest."
            },
            {
              "id": "b",
              "text": "Level 100",
              "isCorrect": false,
              "explanation": "Levels max out at 15."
            },
            {
              "id": "c",
              "text": "Level 1",
              "isCorrect": false,
              "explanation": "Level 1 is usually ignored."
            }
          ]
        }
      },
      {
        "id": "s11_6",
        "title": "Terminal: Restart Manager",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "systemctl restart wazuh-manager",
          "successOutput": "wazuh-manager restarted.",
          "errorOutput": "systemctl restart wazuh-manager",
          "hint": "systemctl restart wazuh-manager",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      }
    ]
  },
  {
    "id": "ch12",
    "title": "Chapter 12: Threat Hunting with MITRE ATT&CK",
    "description": "Using intelligence to track persistent threats.",
    "scenes": [
      {
        "id": "s12_1",
        "title": "The APT Tactics",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Target",
            "bgColor": "bg-red-100",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "I need to add a cron job to maintain persistence. They will never notice a scheduled task!",
                "position": "right"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "Crosshair",
            "bgColor": "bg-blue-100",
            "dialogs": [
              {
                "characterId": "system",
                "text": "Alert: Cron edit detected. Tactic: Persistence (TA0003). Technique: Scheduled Task/Job (T1053).",
                "position": "left"
              }
            ]
          }
        ]
      },
      {
        "id": "s12_2",
        "title": "Quiz: MITRE ATT&CK",
        "viewType": "quiz",
        "quiz": {
          "question": "Why is mapping alerts to the MITRE ATT&CK framework useful?",
          "options": [
            {
              "id": "a",
              "text": "It provides a standardized language to understand attacker tactics and techniques.",
              "isCorrect": true,
              "explanation": "Exactly! It helps analysts understand the context of an attack."
            },
            {
              "id": "b",
              "text": "It automatically blocks the attack.",
              "isCorrect": false,
              "explanation": "MITRE is for intelligence and hunting, not blocking."
            }
          ]
        }
      },
      {
        "id": "s12_3",
        "title": "Terminal: Search Indexer",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "curl -X GET \"localhost:9200/wazuh-alerts-*/_search?q=rule.mitre.id:T1053\"",
          "successOutput": "{\"hits\":{\"total\":{\"value\":1}}}",
          "errorOutput": "curl -X GET \"localhost:9200/wazuh-alerts-*/_search?q=rule.mitre.id:T1053\"",
          "hint": "curl -X GET \"localhost:9200/wazuh-alerts-*/_search?q=rule.mitre.id:T1053\"",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      },
      {
        "id": "s12_4",
        "title": "Dashboard: Threat Hunting",
        "viewType": "dashboard",
        "dashboard": {
          "instruction": "Find the alert mapped to MITRE Persistence: Scheduled Task/Job.",
          "successMessage": "Cron job modification identified!",
          "targetAlertId": "alert-mitre-01",
          "alerts": [
            {
              "id": "alert-auth-08",
              "rule": "5715",
              "description": "SSHD authentication success",
              "level": 3,
              "agent": "web-server-01"
            },
            {
              "id": "alert-mitre-01",
              "rule": "510",
              "description": "Host-based anomaly detection event (rootkit). Cron edit.",
              "level": 7,
              "agent": "web-server-01"
            }
          ]
        }
      },
      {
        "id": "s12_5",
        "title": "Quiz: Threat Hunting",
        "viewType": "quiz",
        "quiz": {
          "question": "What is Threat Hunting?",
          "options": [
            {
              "id": "a",
              "text": "Proactively searching through networks to detect and isolate advanced threats that evade existing security solutions.",
              "isCorrect": true,
              "explanation": "Correct! You use tools like Wazuh and MITRE to find hidden attackers."
            },
            {
              "id": "b",
              "text": "Waiting for an alert to turn red.",
              "isCorrect": false,
              "explanation": "That is reactive, not proactive."
            }
          ]
        }
      },
      {
        "id": "s12_6",
        "title": "Terminal: Delete Cron Job",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "crontab -r",
          "successOutput": "Cron jobs removed.",
          "errorOutput": "crontab -r",
          "hint": "crontab -r",
          "initialLines": [
            "root@web-server-01:~#"
          ]
        }
      }
    ]
  },
  {
    "id": "ch13",
    "title": "Chapter 13: The Final Showdown",
    "description": "The ultimate test of the SOC.",
    "scenes": [
      {
        "id": "s13_1",
        "title": "The All-Out Assault",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Zap",
            "bgColor": "bg-red-400",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "Brute force! Malware! Container escapes! Custom exploits! I will overwhelm their SOC!",
                "position": "right"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "ShieldAlert",
            "bgColor": "bg-yellow-200",
            "dialogs": [
              {
                "characterId": "alex",
                "text": "Wazuh is catching everything! Active response is firing!",
                "position": "left"
              }
            ]
          }
        ]
      },
      {
        "id": "s13_2",
        "title": "Quiz: System Architecture Review",
        "viewType": "quiz",
        "quiz": {
          "question": "In a highly loaded environment, how should Wazuh be deployed?",
          "options": [
            {
              "id": "a",
              "text": "As a cluster of Wazuh Servers and a cluster of Wazuh Indexers.",
              "isCorrect": true,
              "explanation": "Correct! Clustering ensures high availability and horizontal scaling."
            },
            {
              "id": "b",
              "text": "On a single Raspberry Pi.",
              "isCorrect": false,
              "explanation": "Not suitable for enterprise load."
            }
          ]
        }
      },
      {
        "id": "s13_3",
        "title": "Terminal: Check Cluster Status",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "/var/ossec/bin/cluster_control -l",
          "successOutput": "Cluster Status: Active\nNodes: 3",
          "errorOutput": "/var/ossec/bin/cluster_control -l",
          "hint": "/var/ossec/bin/cluster_control -l",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      },
      {
        "id": "s13_4",
        "title": "Quiz: Log Rotation",
        "viewType": "quiz",
        "quiz": {
          "question": "How does Wazuh prevent the disk from filling up?",
          "options": [
            {
              "id": "a",
              "text": "It rotates and compresses logs daily, and Indexer manages retention policies (ISM).",
              "isCorrect": true,
              "explanation": "Correct! Built-in tools manage data lifecycle."
            },
            {
              "id": "b",
              "text": "It deletes all logs after 24 hours.",
              "isCorrect": false,
              "explanation": "No, logs are kept for compliance."
            }
          ]
        }
      },
      {
        "id": "s13_5",
        "title": "Terminal: Lockdown",
        "viewType": "terminal",
        "terminal": {
          "expectedCommand": "/var/ossec/bin/agent_control -R -a",
          "successOutput": "Wazuh agent_control: Restarting all agents...",
          "errorOutput": "/var/ossec/bin/agent_control -R -a",
          "hint": "/var/ossec/bin/agent_control -R -a",
          "initialLines": [
            "root@wazuh-server:~#"
          ]
        }
      },
      {
        "id": "s13_6",
        "title": "Victory - For Real This Time",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Shield",
            "bgColor": "bg-blue-300",
            "dialogs": [
              {
                "characterId": "alex",
                "text": "Thanks to Wazuh, our network is impenetrable!",
                "position": "center"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "Ghost",
            "bgColor": "bg-gray-300",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "I am defeated. I will go become a farmer. Goodbye hackers!",
                "position": "right"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ch11_final",
    "title": "Chapter 11: Final Exam",
    "description": "The Ultimate Test of your Wazuh Skills.",
    "scenes": [
      {
        "id": "s11_1",
        "title": "Final Boss Encounter",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "ShieldAlert",
            "bgColor": "bg-red-400",
            "caption": "Red Alert! Multiple critical systems compromised!",
            "dialogs": [
              {
                "characterId": "system",
                "text": "CRITICAL: MULTIPLE INTRUSIONS DETECTED. INITIATING EMERGENCY PROTOCOL.",
                "position": "center"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "Bug",
            "bgColor": "bg-purple-400",
            "caption": "NullByte returns for one last strike!",
            "dialogs": [
              {
                "characterId": "bug",
                "text": "You thought I was gone? I've planted three backdoors in your environment. Let's see you handle this!",
                "position": "right"
              }
            ]
          }
        ]
      },
      {
        "id": "s11_2",
        "title": "Threat Mitigation",
        "viewType": "multi-step-dashboard",
        "multiStepDashboard": {
          "steps": [
            {
              "instruction": "Identify the Brute Force SSH attack on the production database server and block the offending IP.",
              "targetAlertId": "alert_ssh_brute",
              "remediationCommand": "agent_control -b 192.168.1.55 -f firewall-drop",
              "successMessage": "Attacker IP blocked. SSH brute force stopped.",
              "alerts": [
                { "id": "alert_normal_login", "level": 3, "rule": "5715", "description": "sshd: authentication success for user.", "agent": "app-web-01" },
                { "id": "alert_ssh_brute", "level": 10, "rule": "5720", "description": "Multiple SSHD authentication failures.", "agent": "db-prod-01 (192.168.1.55)" },
                { "id": "alert_disk_space", "level": 4, "rule": "531", "description": "Disk space critically low.", "agent": "cache-server-02" }
              ]
            },
            {
              "instruction": "NullByte deployed malware. Identify the FIM alert for malicious script creation and delete the file.",
              "targetAlertId": "alert_malware_fim",
              "remediationCommand": "rm -rf /var/www/html/webshell.php",
              "successMessage": "Webshell removed. Integrity restored.",
              "alerts": [
                { "id": "alert_malware_fim", "level": 12, "rule": "550", "description": "Integrity checksum changed. New file '/var/www/html/webshell.php' added.", "agent": "app-web-02" },
                { "id": "alert_pkg_update", "level": 3, "rule": "591", "description": "New package installed: curl.", "agent": "app-web-02" },
                { "id": "alert_service_stop", "level": 5, "rule": "504", "description": "Nginx service stopped.", "agent": "app-web-01" }
              ]
            },
            {
              "instruction": "The final backdoor relies on an unauthorized privileged user. Identify the user creation event and lock the account.",
              "targetAlertId": "alert_priv_user",
              "remediationCommand": "usermod -L h4x0r_admin",
              "successMessage": "Rogue admin account locked. Environment secured!",
              "alerts": [
                { "id": "alert_cron_job", "level": 5, "rule": "510", "description": "New cron job added by root.", "agent": "db-prod-01" },
                { "id": "alert_priv_user", "level": 11, "rule": "5901", "description": "New user 'h4x0r_admin' added to the sudoers group.", "agent": "db-prod-01" },
                { "id": "alert_login_fail", "level": 5, "rule": "5716", "description": "sshd: authentication failed.", "agent": "app-web-02" }
              ]
            }
          ]
        }
      },
      {
        "id": "s11_3",
        "title": "Victory!",
        "viewType": "comic",
        "panels": [
          {
            "id": "p1",
            "imageOrIcon": "Award",
            "bgColor": "bg-green-300",
            "caption": "Simulation Complete.",
            "dialogs": [
              {
                "characterId": "alex",
                "text": "Phew! That was intense, but Wazuh's visibility allowed me to shut down every vector.",
                "position": "center"
              }
            ]
          },
          {
            "id": "p2",
            "imageOrIcon": "ShieldCheck",
            "bgColor": "bg-blue-400",
            "dialogs": [
              {
                "characterId": "system",
                "text": "CERTIFICATION ACHIEVED. YOU ARE NOW A MASTER WAZUH OPERATOR.",
                "position": "left"
              }
            ]
          }
        ]
      }
    ]
  }
];
