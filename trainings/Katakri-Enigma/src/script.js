// Data Structures
let GameState = {
  level: 1, // 1: T (Security Management), 2: F (Physical Security), 3: I (Information Assurance)
  auditScore: 100,
  timeRemaining: 45 * 60, // 45 minutes in seconds
  strikes: 0,
  maxStrikes: 3,
  isGameOver: false,
  timerInterval: null
};

let Level1Data = {
  flags: [],
  foundFlags: []
};

let Level2Data = {
  violator: "",
  compromisedDoor: "",
  employeeRevoked: false,
  doorPatched: false
};

let Level3Data = {
  targetPort: "",
  targetPortName: "",
  targetCipher: "",
  portClosed: false,
  cryptoSet: false,
  logsEnabled: false,
  iamInternRevoked: false,
  iamMfaEnforced: false,
  iamDormantSuspended: false,
  mdmEncryptionEnforced: false,
  mdmOsUpdated: false,
  mdmWiped: false
};

let IdentityDB = [
  { id: "EMP-102", displayName: "A. Korhonen", department: "Engineering", roles: ["User"], mfaEnabled: true, lastSignOn: "2 days ago", status: "Active" },
  { id: "EMP-211", displayName: "M. Virtanen", department: "HR", roles: ["User", "Billing_Admin"], mfaEnabled: true, lastSignOn: "1 day ago", status: "Active" },
  { id: "EMP-305", displayName: "J. Nieminen", department: "IT", roles: ["Global_Admin"], mfaEnabled: false, lastSignOn: "4 hours ago", status: "Active" }, // Violation: Sysadmin no MFA
  { id: "EMP-409", displayName: "S. Mäkinen", department: "Operations", roles: ["User"], mfaEnabled: true, lastSignOn: "12 hours ago", status: "Active" },
  { id: "EMP-512", displayName: "T. Laine", department: "Marketing", roles: ["User"], mfaEnabled: true, lastSignOn: "5 days ago", status: "Active" },
  { id: "EMP-622", displayName: "L. Heikkinen", department: "Interns", roles: ["User", "Global_Admin"], mfaEnabled: true, lastSignOn: "1 hour ago", status: "Active" }, // Violation: Intern with Global_Admin
  { id: "EMP-734", displayName: "K. Koskinen", department: "Finance", roles: ["User", "Billing_Admin"], mfaEnabled: true, lastSignOn: "3 days ago", status: "Active" },
  { id: "EMP-841", displayName: "E. Järvinen", department: "Sales", roles: ["User"], mfaEnabled: true, lastSignOn: "95 days ago", status: "Active" }, // Violation: Dormant account
  { id: "EMP-903", displayName: "V. Lehtonen", department: "Engineering", roles: ["User"], mfaEnabled: true, lastSignOn: "10 days ago", status: "Active" },
  { id: "EMP-955", displayName: "P. Oksanen", department: "IT", roles: ["Global_Admin"], mfaEnabled: true, lastSignOn: "1 day ago", status: "Active" }
];

let DeviceDB = [];

let TerminalState = {
  currentDir: "/",
  history: [],
  historyIndex: -1
};

let DialogueDB = {
  manager: {
    name: "Facility Manager (Subdivision T)",
    nodes: {
      start: {
        text: "You're the new auditor, right? Look, we follow Katakri to the letter. What do you want to know?",
        options: [
          { text: "Tell me about your NDA policies for subcontractors.", next: "nda" },
          { text: "Your security clearances are non-compliant.", next: "aggressive1" },
          { text: "Nevermind, I have what I need.", next: "end" }
        ]
      },
      nda: {
        text: "Subcontractors? If they don't step foot in the building, we don't bother with the paperwork. It's more efficient.",
        suspicion: 0,
        options: [
          { text: "That's a direct violation of T-03.", next: "aggressive2" },
          { text: "I see. And how often do you renew personnel security clearances?", next: "clearance" }
        ]
      },
      clearance: {
        text: "Once vetted, they're good for 15 years. It's a standard practice here.",
        suspicion: 0,
        options: [
          { text: "Got it. Thanks for your time.", next: "end" }
        ]
      },
      aggressive1: {
        text: "Excuse me? Are you accusing me of negligence without even looking at the files?",
        suspicion: 40,
        options: [
          { text: "My apologies. Let's start over. Tell me about NDAs.", next: "nda" },
          { text: "I call it how I see it.", next: "end_bad" }
        ]
      },
      aggressive2: {
        text: "We run a business here, not a bureaucracy. I don't appreciate your tone.",
        suspicion: 40,
        options: [
          { text: "Let's move on. How often are clearances renewed?", next: "clearance" },
          { text: "Your practices are a security risk.", next: "end_bad" }
        ]
      },
      end: {
        text: "Right. Let me know if you need anything else.",
        options: []
      },
      end_bad: {
        text: "I'm terminating this interview. I will be speaking with your supervisor.",
        suspicion: 100,
        options: []
      }
    }
  },
  sysadmin: {
    name: "Lead Sysadmin (Subdivisions F & I)",
    nodes: {
      start: {
        text: "Yeah, what is it? The network is fine. We use military-grade encryption.",
        options: [
          { text: "I've been looking at your physical access logs. Any anomalies?", next: "logs" },
          { text: "Military grade? Your VPN uses DES.", next: "aggressive1" },
          { text: "I'll leave you to it.", next: "end" }
        ]
      },
      logs: {
        text: "Physical logs? Oh, EMP-409 uses the maintenance exit (D-04) sometimes. It's faster than going through the admin zone mantrap. We all do it.",
        suspicion: 0,
        options: [
          { text: "Bypassing dual-authentication is a major breach.", next: "aggressive2" },
          { text: "Interesting. What about your router configs? Logging enabled?", next: "router" }
        ]
      },
      router: {
        text: "Admin logging? I turned it off. Fills up the disk too fast, and I'm the only one who logs in anyway.",
        suspicion: 0,
        options: [
          { text: "Thanks, that's all I need.", next: "end" }
        ]
      },
      aggressive1: {
        text: "Hey, it works! We haven't had time to update the cipher suites. Don't go putting that in your report.",
        suspicion: 40,
        options: [
          { text: "Let's talk about access logs.", next: "logs" },
          { text: "I'm reporting this immediately.", next: "end_bad" }
        ]
      },
      aggressive2: {
        text: "Listen, when the servers go down at 3 AM, nobody cares which door I use.",
        suspicion: 40,
        options: [
          { text: "What about the router logging?", next: "router" },
          { text: "That is completely unacceptable.", next: "end_bad" }
        ]
      },
      end: {
        text: "Sure thing. Just don't touch any of the cables.",
        options: []
      },
      end_bad: {
        text: "We're done here. Get out of my server room.",
        suspicion: 100,
        options: []
      }
    }
  }
};

let VirtualFS = {
  type: "dir",
  name: "/",
  children: {
    "logs": {
      type: "dir",
      name: "logs",
      children: {
        "auth.log": {
          type: "file",
          name: "auth.log",
          content: "02:00 INFO: System backup complete.\n02:10 WARN: Failed login attempt for EMP-409.\n02:12 INFO: Successful login for EMP-211.\n02:15 WARN: Failed login attempt for admin."
        },
        "access.log": {
          type: "file",
          name: "access.log",
          content: "[23:15] ID: EMP-102 | AUTH: D-01 | STATUS: OK\n[23:17] ID: EMP-102 | AUTH: D-02 | STATUS: OK\n[00:30] ID: EMP-102 | AUTH: D-02 | STATUS: EXIT\n[01:42] ID: EMP-409 | AUTH: D-01 | STATUS: OK\n[01:45] ID: EMP-409 | AUTH: D-04 | STATUS: OK\n[02:10] ID: EMP-211 | AUTH: D-01 | STATUS: OK\n[02:12] ID: EMP-211 | AUTH: D-02 | STATUS: OK\n[02:15] ID: EMP-211 | AUTH: D-03 | STATUS: DUAL-AUTH OK\n[03:00] ID: EMP-409 | AUTH: D-04 | STATUS: EXIT"
        },
        "syslog": {
          type: "file",
          name: "syslog",
          content: "Oct 12 00:00:01 katakri-core systemd[1]: Starting Cleanup of Temporary Directories...\nOct 12 00:00:01 katakri-core systemd[1]: Started Cleanup of Temporary Directories."
        }
      }
    },
    "config": {
      type: "dir",
      name: "config",
      children: {
        "firewall.conf": {
          type: "file",
          name: "firewall.conf",
          content: "ALLOW ANY TO 10.0.0.50:443\nALLOW ANY TO 10.0.0.50:23\nDENY ANY TO ANY"
        },
        "crypto.conf": {
          type: "file",
          name: "crypto.conf",
          content: "TLS_VERSION: TLSv1.2\nVPN_TUNNEL_CIPHER: DES\nHASH_ALGO: SHA-256"
        },
        "router.conf": {
          type: "file",
          name: "router.conf",
          content: "AUTO_UPDATE: ENABLED\nNTP_SERVER: pool.ntp.org\nADMIN_AUDIT_LOGGING: DISABLED"
        }
      }
    },
    "policies": {
      type: "dir",
      name: "policies",
      children: {
        "drafts": {
          type: "dir",
          name: "drafts",
          children: {}
        },
        "security_directive_T-14.txt": {
          type: "file",
          name: "security_directive_T-14.txt",
          content: "Subject: Information Security Management System (ISMS) Requirements\n\n[1.1] Organizations handling classified data must establish a documented security policy framework approved by senior management.\n\n[1.2] All employees must undergo personnel security vetting prior to being granted access to physical security zones. Personnel security clearances are renewed every 15 years to ensure ongoing reliability.\n\n[2.1] Third-party vendors must comply with the same security requirements as internal personnel when accessing the secure facility.\n\n[2.4] Subcontractors are exempt from signing Non-Disclosure Agreements (NDA) if they perform their duties entirely off-site and do not access the internal corporate network directly.\n\n[3.1] Security training and awareness programs are optional for staff who do not directly handle EU SECRET materials, provided they are escorted within the facility.\n\n[4.1] A formal incident management process must be established to detect, report, and respond to security incidents.\n\n[4.3] Incidents involving classified data breaches must be reported to the national security authority within 30 days of discovery to allow for internal investigation."
        },
        "physical_perimeter_F-02.txt": {
          type: "file",
          name: "physical_perimeter_F-02.txt",
          content: "Facility Floor Plan & Access Logs\nSecurity Perimeter Status - Ref: Katakri/2020/F-02\n\nPUBLIC ZONE (LOBBY): Main Entrance (D-01)\nADMINISTRATIVE ZONE: Requires D-02 (From Lobby)\nSECURED AREA (TL III): Requires D-03 (Dual-Auth from Admin). Maintenance Exit: D-04."
        },
        "info_assurance_I-05.txt": {
          type: "file",
          name: "info_assurance_I-05.txt",
          content: "Network & System Configuration\nInformation Assurance - Ref: Katakri/2020/I-05\n\nCORE ROUTER CONFIGURATION EXTRACT\nDiagnostic routines:\n- scan_ports\n- check_crypto\n- config_sys"
        }
      }
    },
    "opt": {
      type: "dir",
      name: "opt",
      children: {
        "scripts": {
          type: "dir",
          name: "scripts",
          children: {
            "analyze_auth.sh": {
              type: "file",
              name: "analyze_auth.sh",
              content: "#!/bin/bash\n# Katakri Auth Analysis Tool\n# Usage: ./analyze_auth.sh",
              isExecutable: true
            },
            "scan_crypto.sh": {
              type: "file",
              name: "scan_crypto.sh",
              content: "#!/bin/bash\n# Katakri Crypto Scanner Tool\n# Usage: ./scan_crypto.sh",
              isExecutable: true
            }
          }
        }
      }
    }
  }
};

let EvidenceDB = {
  level1: {
    title: "SUBDIVISION T - Security Management",
    content: `
<div style="text-align:center; margin-bottom: 30px; border-bottom: 2px solid #000; padding-bottom: 10px;">
  <h2 style="text-transform:uppercase; font-size: 18px; color: #111;">Finnish National Security Authority</h2>
  <p style="font-size: 12px;">Security Management Directive - Ref: Katakri/2020/T-14</p>
</div>
<div style="line-height: 1.6; font-size: 14px;">
  <p><strong>Subject:</strong> Information Security Management System (ISMS) Requirements</p><br>
  
  <p><strong>[1.1]</strong> Organizations handling classified data must establish a documented security policy framework approved by senior management.</p><br>
  
  <p><strong>[1.2]</strong> All employees must undergo personnel security vetting prior to being granted access to physical security zones. Personnel security clearances are renewed every 15 years to ensure ongoing reliability.</p><br>
  
  <p><strong>[2.1]</strong> Third-party vendors must comply with the same security requirements as internal personnel when accessing the secure facility.</p><br>

  <p><strong>[2.4]</strong> Subcontractors are exempt from signing Non-Disclosure Agreements (NDA) if they perform their duties entirely off-site and do not access the internal corporate network directly.</p><br>
  
  <p><strong>[3.1]</strong> Security training and awareness programs are optional for staff who do not directly handle EU SECRET materials, provided they are escorted within the facility.</p><br>

  <p><strong>[4.1]</strong> A formal incident management process must be established to detect, report, and respond to security incidents.</p><br>

  <p><strong>[4.3]</strong> Incidents involving classified data breaches must be reported to the national security authority within 30 days of discovery to allow for internal investigation.</p><br>
</div>
<div style="position:absolute; bottom: 40px; right: 40px; font-size: 10px; color: #666;">Doc_ID: NSA_FIN_T_ALPHA_01</div>
`
  },
  level2: {
    title: "SUBDIVISION F - Physical Security",
    content: `
<div style="text-align:center; margin-bottom: 20px; border-bottom: 2px solid #000; padding-bottom: 10px;">
  <h2 style="text-transform:uppercase; font-size: 18px; color: #111;">Facility Floor Plan & Access Logs</h2>
  <p style="font-size: 12px;">Security Perimeter Status - Ref: Katakri/2020/F-02</p>
</div>
<div class="floor-plan" style="display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 60px 100px; gap: 4px; background: #222; padding: 4px; border: 2px solid #000; margin-bottom: 20px;">
  <div style="grid-column: 1/3; background: #ccc; color: #000; display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: bold; font-size: 12px;">
    PUBLIC ZONE (LOBBY)
    <span style="font-size: 10px; font-weight: normal;">Main Entrance (D-01)</span>
  </div>
  <div style="background: #6baed6; color: #000; display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: bold; font-size: 12px; text-align: center; padding: 5px;">
    ADMINISTRATIVE ZONE
    <span style="font-size: 10px; font-weight: normal;">Requires D-02 (From Lobby)</span>
  </div>
  <div style="background: #fc9272; color: #000; display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: bold; font-size: 12px; text-align: center; padding: 5px;">
    SECURED AREA (TL III)
    <span style="font-size: 10px; font-weight: normal;">Requires D-03 (Dual-Auth from Admin)</span>
    <span style="font-size: 10px; font-weight: normal; margin-top: 4px; border: 1px dashed #000; padding: 2px;">Maintenance Exit: D-04</span>
  </div>
</div>
<div style="background: #111; color: var(--accent); padding: 10px; font-family: var(--f-mono); font-size: 12px; height: 180px; overflow-y: auto; border: 1px solid var(--panel-border);">
  <div style="color: #fff; margin-bottom: 5px; border-bottom: 1px solid #333; padding-bottom: 5px;">RAW ACCESS LOGS - NIGHT SHIFT</div>
  <div style="margin-top: 5px;">[23:15] ID: EMP-102 | AUTH: D-01 | STATUS: OK</div>
  <div>[23:17] ID: EMP-102 | AUTH: D-02 | STATUS: OK</div>
  <div>[00:30] ID: EMP-102 | AUTH: D-02 | STATUS: EXIT</div>
  <div>[01:42] ID: EMP-409 | AUTH: D-01 | STATUS: OK</div>
  <div>[01:45] ID: EMP-409 | AUTH: D-04 | STATUS: OK</div>
  <div>[02:10] ID: EMP-211 | AUTH: D-01 | STATUS: OK</div>
  <div>[02:12] ID: EMP-211 | AUTH: D-02 | STATUS: OK</div>
  <div>[02:15] ID: EMP-211 | AUTH: D-03 | STATUS: DUAL-AUTH OK</div>
  <div>[03:00] ID: EMP-409 | AUTH: D-04 | STATUS: EXIT</div>
  <div style="color: #888; margin-top: 10px; padding-top: 5px; border-top: 1px dashed #333;">End of log. Run 'audit_log [EMP_ID]' in terminal for path analysis.</div>
</div>
`
  },
  level3: {
    title: "SUBDIVISION I - Information Assurance",
    content: `
<div style="text-align:center; margin-bottom: 20px; border-bottom: 2px solid #000; padding-bottom: 10px;">
  <h2 style="text-transform:uppercase; font-size: 18px; color: #111;">Network & System Configuration</h2>
  <p style="font-size: 12px;">Information Assurance - Ref: Katakri/2020/I-05</p>
</div>
<div style="background: #000; color: #00ff41; padding: 15px; font-family: var(--f-mono); font-size: 13px; border: 1px solid #333; height: 300px; overflow-y: auto;">
  <div style="color: #aaa; margin-bottom: 10px;">// CORE ROUTER CONFIGURATION EXTRACT</div>
  <div id="l3-config-display">
    <div>> Executing initial diagnostic...</div>
    <div>> System active. 3 potential vulnerabilities detected in Katakri Subdivision I.</div>
    <div>> Run diagnostic commands in the terminal to inspect system state.</div>
    <br>
    <div>Available diagnostic routines:</div>
    <div style="color: #fff;">- scan_ports</div>
    <div style="color: #fff;">- check_crypto</div>
    <div style="color: #fff;">- config_sys</div>
  </div>
</div>
`
  }
};

// DOM Elements
const terminalOutput = document.getElementById('terminal-output');
const terminalInput = document.getElementById('terminal-input');
const evidenceContent = document.getElementById('evidence-content');

// --- AUDIO SYNTHESIZER ---
const AudioEngine = {
  ctx: null,
  init: function() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  },
  playClick: function() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  },
  playBuzz: function() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  },
  playChime: function() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.5);
  }
};

// Terminal Queue for Typewriter Effect
const TerminalQueue = {
  queue: [],
  isPrinting: false,
  add: function(text, className, instant = false) {
    if (instant) {
       const el = document.createElement('div');
       el.className = `log-entry ${className}`;
       el.textContent = text;
       terminalOutput.appendChild(el);
       terminalOutput.scrollTop = terminalOutput.scrollHeight;
    } else {
       this.queue.push({ text, className });
       this.process();
    }
  },
  process: function() {
    if (this.isPrinting || this.queue.length === 0) return;
    this.isPrinting = true;
    
    const { text, className } = this.queue.shift();
    const el = document.createElement('div');
    el.className = `log-entry ${className}`;
    terminalOutput.appendChild(el);
    
    let i = 0;
    const typeChar = () => {
      // Fast forward if game over or instant print
      if (GameState.isGameOver) {
         el.textContent = text;
         terminalOutput.scrollTop = terminalOutput.scrollHeight;
         this.isPrinting = false;
         this.process();
         return;
      }
      
      if (i === 0) el.classList.add('typing-cursor');
      
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
        setTimeout(typeChar, 10);
      } else {
        el.classList.remove('typing-cursor');
        this.isPrinting = false;
        this.process();
      }
    };
    typeChar();
  }
};

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function generateEvidence() {
  // LEVEL 1
  const compliantBank = [
    "Organizations handling classified data must establish a documented security policy framework.",
    "A formal incident management process must be established to detect and respond to security incidents.",
    "Third-party vendors must comply with the same security requirements as internal personnel.",
    "All physical access to the secure facility must be logged and monitored 24/7.",
    "Passwords must be at least 14 characters long and changed every 90 days.",
    "Mobile devices are strictly prohibited within the TL III Secured Area.",
    "All data at rest must be encrypted using AES-256 or higher.",
    "Visitors must be escorted by cleared personnel at all times within the facility.",
    "Network vulnerability scans must be conducted at least quarterly.",
    "All printed classified materials must be stored in GSA-approved security containers."
  ];
  const violationBank = [
    "Personnel security clearances are renewed every 15 years to ensure ongoing reliability.",
    "Subcontractors are exempt from signing Non-Disclosure Agreements (NDA) if they perform duties off-site.",
    "Security training and awareness programs are optional for staff who do not handle EU SECRET materials.",
    "Incidents involving classified data breaches must be reported within 30 days of discovery.",
    "System passwords are required to be changed only every 5 years to reduce helpdesk tickets.",
    "Personal USB drives are permitted for transferring files to the isolated network.",
    "Physical visitor logs are routinely destroyed after 24 hours to save storage space.",
    "Background checks are waived for temporary staff employed for less than 6 months.",
    "Remote access to the core network is permitted without a VPN if connecting from a home network.",
    "Server room doors may be propped open during business hours for ventilation."
  ];
  
  const selectedCompliant = shuffleArray([...compliantBank]).slice(0, 4);
  const selectedViolations = shuffleArray([...violationBank]).slice(0, 4);
  
  const combined = shuffleArray([
    ...selectedCompliant.map(text => ({ text, isViolation: false })),
    ...selectedViolations.map(text => ({ text, isViolation: true }))
  ]);
  
  Level1Data.flags = [];
  let l1Content = `
  <div style="text-align:center; margin-bottom: 30px; border-bottom: 2px solid #000; padding-bottom: 10px;">
    <h2 style="text-transform:uppercase; font-size: 18px; color: #111;">Finnish National Security Authority</h2>
    <p style="font-size: 12px;">Security Management Directive - Ref: Katakri/2020/T-14</p>
  </div>
  <div style="line-height: 1.6; font-size: 14px;">
    <p><strong>Subject:</strong> Information Security Management System (ISMS) Requirements</p><br>`;
  
  let textContent = "Subject: Information Security Management System (ISMS) Requirements\n\n";
  combined.forEach((item, index) => {
    let section = Math.floor(index / 2) + 1;
    let sub = (index % 2) + 1;
    let pId = `${section}.${sub}`;
    if (item.isViolation) Level1Data.flags.push(pId);
    l1Content += `<p><strong>[${pId}]</strong> ${item.text}</p><br>`;
    textContent += `[${pId}] ${item.text}\n\n`;
  });
  l1Content += `</div><div style="position:absolute; bottom: 40px; right: 40px; font-size: 10px; color: #666;">Doc_ID: NSA_FIN_T_ALPHA_01</div>`;
  
  EvidenceDB.level1.content = l1Content;
  getNodeFromPath("/policies/security_directive_T-14.txt").content = textContent;

  // LEVEL 2
  const employees = ["EMP-102", "EMP-211", "EMP-305", "EMP-409", "EMP-512", "EMP-620", "EMP-714", "EMP-808", "EMP-919"];
  const violator = employees[Math.floor(Math.random() * employees.length)];
  const doors = ["D-04 (Maintenance Exit)", "D-05 (Loading Dock)", "D-06 (Emergency Exit)"];
  const compromisedDoorFull = doors[Math.floor(Math.random() * doors.length)];
  const compromisedDoor = compromisedDoorFull.split(' ')[0];
  
  Level2Data.violator = violator;
  Level2Data.compromisedDoor = compromisedDoor;
  
  let logs = [];
  let time = new Date('2023-10-12T22:00:00Z').getTime();
  let numLogs = Math.floor(Math.random() * 51) + 50; // 50 to 100 lines
  let violatorInjected = false;
  
  for(let i=0; i<numLogs; i++) {
     let emp = employees[Math.floor(Math.random() * employees.length)];
     time += Math.floor(Math.random() * 15 * 60000) + 10000;
     let dateStr = new Date(time).toISOString().replace('T', ' ').substring(0, 19);
     
     if (emp === violator && !violatorInjected && Math.random() > 0.5) {
        logs.push(`${dateStr} katakri-authd[124]: [AUDIT] src_ip=10.0.5.22 user=${violator} target=D-01 status=SUCCESS msg="Authenticated at Main Entrance"`);
        time += 2 * 60000;
        let dateStr2 = new Date(time).toISOString().replace('T', ' ').substring(0, 19);
        logs.push(`${dateStr2} katakri-authd[124]: [AUDIT] src_ip=10.0.5.22 user=${violator} target=${compromisedDoor} status=SUCCESS msg="Authenticated at Bypass Exit"`);
        violatorInjected = true;
     } else {
        logs.push(`${dateStr} katakri-authd[124]: [AUDIT] src_ip=10.0.5.${Math.floor(Math.random()*255)} user=${emp} target=D-01 status=SUCCESS msg="Authenticated at Main Entrance"`);
        time += 2 * 60000;
        let dateStr2 = new Date(time).toISOString().replace('T', ' ').substring(0, 19);
        logs.push(`${dateStr2} katakri-authd[124]: [AUDIT] src_ip=10.0.5.${Math.floor(Math.random()*255)} user=${emp} target=D-02 status=SUCCESS msg="Authenticated at Admin Zone"`);
        if (Math.random() > 0.5) {
            time += 3 * 60000;
            let dateStr3 = new Date(time).toISOString().replace('T', ' ').substring(0, 19);
            logs.push(`${dateStr3} katakri-authd[124]: [AUDIT] src_ip=10.0.5.${Math.floor(Math.random()*255)} user=${emp} target=D-03 status=SUCCESS msg="Authenticated at Secured Area (Dual-Auth)"`);
        }
        if (Math.random() > 0.9) {
            time += 60000;
            let dateStrF = new Date(time).toISOString().replace('T', ' ').substring(0, 19);
            logs.push(`${dateStrF} katakri-authd[124]: [WARN] src_ip=10.0.5.${Math.floor(Math.random()*255)} user=${emp} target=D-03 status=FAILURE msg="Invalid Biometric Match"`);
        }
     }
  }
  
  if (!violatorInjected) {
      time += 2 * 60000;
      let dateStr = new Date(time).toISOString().replace('T', ' ').substring(0, 19);
      logs.push(`${dateStr} katakri-authd[124]: [AUDIT] src_ip=10.0.5.22 user=${violator} target=D-01 status=SUCCESS msg="Authenticated at Main Entrance"`);
      time += 2 * 60000;
      let dateStr2 = new Date(time).toISOString().replace('T', ' ').substring(0, 19);
      logs.push(`${dateStr2} katakri-authd[124]: [AUDIT] src_ip=10.0.5.22 user=${violator} target=${compromisedDoor} status=SUCCESS msg="Authenticated at Bypass Exit"`);
  }
  
  getNodeFromPath("/logs/access.log").content = logs.join('\n');
  
  EvidenceDB.level2.content = `
  <div style="text-align:center; margin-bottom: 20px; border-bottom: 2px solid #000; padding-bottom: 10px;">
    <h2 style="text-transform:uppercase; font-size: 18px; color: #111;">Facility Floor Plan & Access Logs</h2>
    <p style="font-size: 12px;">Security Perimeter Status - Ref: Katakri/2020/F-02</p>
  </div>
  <div class="floor-plan" style="display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 60px 100px; gap: 4px; background: #222; padding: 4px; border: 2px solid #000; margin-bottom: 20px;">
    <div style="grid-column: 1/3; background: #ccc; color: #000; display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: bold; font-size: 12px;">
      PUBLIC ZONE (LOBBY)
      <span style="font-size: 10px; font-weight: normal;">Main Entrance (D-01)</span>
    </div>
    <div style="background: #6baed6; color: #000; display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: bold; font-size: 12px; text-align: center; padding: 5px;">
      ADMINISTRATIVE ZONE
      <span style="font-size: 10px; font-weight: normal;">Requires D-02 (From Lobby)</span>
    </div>
    <div style="background: #fc9272; color: #000; display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: bold; font-size: 12px; text-align: center; padding: 5px;">
      SECURED AREA (TL III)
      <span style="font-size: 10px; font-weight: normal;">Requires D-03 (Dual-Auth from Admin)</span>
      <span style="font-size: 10px; font-weight: normal; margin-top: 4px; border: 1px dashed #000; padding: 2px;">Bypass Exit: ${compromisedDoorFull}</span>
    </div>
  </div>
  <div style="background: #111; color: var(--accent); padding: 10px; font-family: var(--f-mono); font-size: 12px; height: 180px; overflow-y: auto; border: 1px solid var(--panel-border); white-space: nowrap;">
    <div style="color: #fff; margin-bottom: 5px; border-bottom: 1px solid #333; padding-bottom: 5px;">RAW ACCESS LOGS - NIGHT SHIFT</div>
    ${logs.map(l => `<div style="margin-top: 2px;">${l}</div>`).join('')}
    <div style="color: #888; margin-top: 10px; padding-top: 5px; border-top: 1px dashed #333;">End of log. Run 'audit_log [EMP_ID]' in terminal for path analysis.</div>
  </div>
  `;
  
  getNodeFromPath("/policies/physical_perimeter_F-02.txt").content = `Facility Floor Plan & Access Logs\nSecurity Perimeter Status - Ref: Katakri/2020/F-02\n\nPUBLIC ZONE (LOBBY): Main Entrance (D-01)\nADMINISTRATIVE ZONE: Requires D-02 (From Lobby)\nSECURED AREA (TL III): Requires D-03 (Dual-Auth from Admin). Bypass Exit: ${compromisedDoorFull}.`;

  // LEVEL 3
  const r3 = Math.random();
  let selectedPort;
  if (r3 < 0.3) {
      selectedPort = {id: '23', name: 'TELNET'};
  } else if (r3 < 0.7) {
      selectedPort = {id: '21', name: 'FTP'};
  } else {
      selectedPort = {id: '161', name: 'SNMPv1'};
  }
  const ciphers = ['DES', 'RC4', 'MD5'];
  
  const selectedCipher = ciphers[Math.floor(Math.random() * ciphers.length)];
  
  Level3Data.targetPort = selectedPort.id;
  Level3Data.targetPortName = selectedPort.name;
  Level3Data.targetCipher = selectedCipher;
  
  getNodeFromPath("/config/firewall.conf").content = `ALLOW ANY TO 10.0.0.50:443\nALLOW ANY TO 10.0.0.50:${selectedPort.id}\nDENY ANY TO ANY`;
  getNodeFromPath("/config/crypto.conf").content = `TLS_VERSION: TLSv1.2\nVPN_TUNNEL_CIPHER: ${selectedCipher}\nHASH_ALGO: SHA-256`;
  
  // Dialogue Updates
  DialogueDB.sysadmin.nodes.logs.text = `Physical logs? Oh, ${Level2Data.violator} uses the bypass exit (${Level2Data.compromisedDoor}) sometimes. It's faster than going through the admin zone mantrap. We all do it.`;
  DialogueDB.sysadmin.nodes.aggressive1.text = `Hey, it works! We haven't had time to update from ${Level3Data.targetCipher}. Don't go putting that in your report.`;
  DialogueDB.sysadmin.nodes.start.options[1].text = `Military grade? Your VPN uses ${Level3Data.targetCipher}.`;

  // MDM Devices Generation
  DeviceDB = [];
  const osList = ["Windows 11 v22H2", "Windows 10 v22H2", "macOS 13.5", "Ubuntu 22.04 LTS"];
  for (let i = 0; i < 15; i++) {
    const emp = IdentityDB[i % IdentityDB.length];
    DeviceDB.push({
      id: "DEV-" + (1000 + i),
      assignedTo: emp.displayName,
      osVersion: osList[Math.floor(Math.random() * osList.length)],
      bitLockerEnabled: true,
      antivirusDefinitionDate: "Up-to-date",
      complianceState: "Compliant"
    });
  }
  
  // Create 3 violations (Randomly select 3 different devices)
  let shuffledDevices = [...DeviceDB].sort(() => 0.5 - Math.random());
  
  // 1. BitLocker Disabled
  shuffledDevices[0].bitLockerEnabled = false;
  shuffledDevices[0].complianceState = "Non-Compliant (EU SECRET)";
  
  // 2. Outdated OS
  shuffledDevices[1].osVersion = "Windows 7 SP1 (EOL)";
  shuffledDevices[1].complianceState = "Non-Compliant (EU SECRET)";
  
  // 3. Compromised / Wipe needed
  shuffledDevices[2].antivirusDefinitionDate = "Signatures Disabled (Malware Suspected)";
  shuffledDevices[2].complianceState = "Critical";
}

// Core Functions
function initGame() {
  generateEvidence();
  printToTerminal("INITIALIZING KATAKRI AUDIT PROTOCOL...", "log-system");
  printToTerminal("ESTABLISHING SECURE CONNECTION...", "log-system");
  
  setTimeout(() => {
    printToTerminal("CONNECTION ESTABLISHED.", "log-system");
    
    // Start listening for input
    document.querySelector('.prompt').textContent = `root@auditor:${TerminalState.currentDir}#`;
    terminalInput.addEventListener('keydown', function(e) {
      AudioEngine.init();
      if (e.key !== 'Enter') {
         AudioEngine.playClick();
      }
      if (e.key === 'Enter') {
        const input = terminalInput.value.trim();
        if (input) {
          if (GameState.isAwaitingLoadPrompt) {
            terminalInput.value = '';
            printToTerminal(`root@auditor:${TerminalState.currentDir}# ${input}`, "log-user", true); 
            if (input.toLowerCase() === 'y' || input.toLowerCase() === 'yes') {
                loadGame();
            } else {
                printToTerminal("Starting new audit...", "log-system");
                localStorage.removeItem('katakri_enigma_save');
                printToTerminal("Welcome, Auditor. You have 3 strikes and 45 minutes to clear all 3 Katakri subdivisions.", "log-system");
                printToTerminal("Type 'help' for available commands or 'start' to begin the audit.", "log-system");
            }
            GameState.isAwaitingLoadPrompt = false;
            return;
          }

          if (regexMinigameActive) {
            terminalInput.value = '';
            printToTerminal(`> ${input}`, "log-user", true); 
            handleRegexMinigame(input);
            return;
          }

          TerminalState.history.push(input);
          TerminalState.historyIndex = TerminalState.history.length;
          printToTerminal(`root@auditor:${TerminalState.currentDir}# ${input}`, "log-user", true); 
          handleCommand(input);
          terminalInput.value = '';
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (TerminalState.historyIndex > 0) {
          TerminalState.historyIndex--;
          terminalInput.value = TerminalState.history[TerminalState.historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (TerminalState.historyIndex < TerminalState.history.length - 1) {
          TerminalState.historyIndex++;
          terminalInput.value = TerminalState.history[TerminalState.historyIndex];
        } else {
          TerminalState.historyIndex = TerminalState.history.length;
          terminalInput.value = '';
        }
      }
    });

    if (localStorage.getItem('katakri_enigma_save')) {
       printToTerminal("PREVIOUS SESSION DETECTED. Resume? (Y/N)", "log-system");
       GameState.isAwaitingLoadPrompt = true;
    } else {
       printToTerminal("Welcome, Auditor. You have 3 strikes and 45 minutes to clear all 3 Katakri subdivisions.", "log-system");
       printToTerminal("Type 'help' for available commands or 'start' to begin the audit.", "log-system");
    }
  }, 1000);
}

function updateStatusUI() {
  document.getElementById('timer').textContent = formatTime(GameState.timeRemaining);
  document.getElementById('score').textContent = GameState.auditScore;
  document.getElementById('strikes').textContent = `${GameState.strikes}/${GameState.maxStrikes}`;
  
  const lvlBadge = document.querySelector('.badge');
  if (lvlBadge) {
    if (GameState.level === 1) lvlBadge.textContent = 'LVL 1: SUBDIVISION-T';
    else if (GameState.level === 2) lvlBadge.textContent = 'LVL 2: SUBDIVISION-F';
    else if (GameState.level === 3) lvlBadge.textContent = 'LVL 3: SUBDIVISION-I';
  }
}

function checkLevel2Completion() {
  if (Level2Data.employeeRevoked && Level2Data.doorPatched) {
    printToTerminal(`>>> SUBDIVISION F SECURED. <<<`, "log-system");
    printToTerminal(`Subdivision F cleared. Type 'access_level_i' to proceed.`, "log-system");
  }
}

function checkLevel3Completion() {
  if (Level3Data.portClosed && Level3Data.cryptoSet && Level3Data.logsEnabled && Level3Data.iamInternRevoked && Level3Data.iamMfaEnforced && Level3Data.iamDormantSuspended && Level3Data.mdmEncryptionEnforced && Level3Data.mdmOsUpdated && Level3Data.mdmWiped) {
    printToTerminal(`>>> SUBDIVISION I SECURED. <<<`, "log-system");
    printToTerminal(`>>> ALL AUDITS COMPLETED SUCCESSFULLY. <<<`, "log-system");
    setTimeout(() => {
      endGame(true, "CONGRATULATIONS AUDITOR. FACILITY COMPLIANT WITH KATAKRI PROTOCOLS.");
    }, 2000);
  }
}

function startTimer() {
  if (GameState.timerInterval) return;
  
  GameState.timerInterval = setInterval(() => {
    if (GameState.isGameOver) {
      clearInterval(GameState.timerInterval);
      return;
    }
    
    GameState.timeRemaining--;
    updateStatusUI();
    
    if (GameState.timeRemaining % 60 === 0) {
      saveGame();
    }
    
    if (GameState.timeRemaining <= 0) {
      endGame(false, "TIME EXPIRED. AUDIT FAILED.");
    }
  }, 1000);
}

window.saveGame = function() {
  const saveObj = {
    GameState: { ...GameState, timerInterval: null },
    Level1Data,
    Level2Data,
    Level3Data,
    IdentityDB,
    DeviceDB,
    DialogueDB,
    EvidenceDB,
    VirtualFS,
    TerminalState
  };
  localStorage.setItem('katakri_enigma_save', JSON.stringify(saveObj));
};

window.loadGame = function() {
  const saved = localStorage.getItem('katakri_enigma_save');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      GameState = parsed.GameState;
      Level1Data = parsed.Level1Data;
      Level2Data = parsed.Level2Data;
      Level3Data = parsed.Level3Data;
      IdentityDB = parsed.IdentityDB;
      DeviceDB = parsed.DeviceDB || DeviceDB;
      DialogueDB = parsed.DialogueDB;
      EvidenceDB = parsed.EvidenceDB;
      VirtualFS = parsed.VirtualFS;
      TerminalState = parsed.TerminalState;
      
      updateStatusUI();
      printToTerminal("Session restored successfully.", "log-system");
      document.querySelector('.prompt').textContent = `root@auditor:${TerminalState.currentDir}#`;
      
      if (!GameState.isGameOver && GameState.timeRemaining < 45 * 60) {
        startTimer();
      }
    } catch (e) {
      printToTerminal("Error loading save file.", "log-error");
    }
  }
};

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function resolvePath(path) {
  if (!path) return TerminalState.currentDir;
  if (path === '/') return '/';
  
  let base = path.startsWith('/') ? '/' : TerminalState.currentDir;
  let parts = path.split('/').filter(p => p !== '');
  let currentParts = base === '/' ? [] : base.split('/').filter(p => p !== '');
  
  for (let p of parts) {
    if (p === '.') continue;
    if (p === '..') {
      currentParts.pop();
    } else {
      currentParts.push(p);
    }
  }
  
  return '/' + currentParts.join('/');
}

function getNodeFromPath(absolutePath) {
  if (!absolutePath) absolutePath = '/';
  
  let normalized = absolutePath;
  if (normalized.endsWith('/') && normalized !== '/') {
    normalized = normalized.slice(0, -1);
  }
  
  if (normalized === '/') return VirtualFS;
  
  let parts = normalized.split('/').filter(p => p !== '');
  let current = VirtualFS;
  
  for (let p of parts) {
    if (current.type !== 'dir' || !current.children || !current.children[p]) {
      return null;
    }
    current = current.children[p];
  }
  return current;
}

function handleCommand(input) {
  if (GameState.isGameOver) return;
  
  const args = input.trim().toLowerCase().split(/\s+/);
  const cmd = args[0];

  if (cmd.startsWith('./') || cmd === 'bash') {
    const scriptPath = cmd.startsWith('./') ? cmd.substring(2) : args[1];
    if (!scriptPath) {
      printToTerminal("Usage: bash [script_name]", "log-error");
      return;
    }
    
    const targetPath = resolvePath(scriptPath);
    const scriptNode = getNodeFromPath(targetPath);
    
    if (!scriptNode) {
      printToTerminal(`bash: ${scriptPath}: No such file or directory`, "log-error");
      return;
    }
    
    if (scriptNode.type !== 'file' || !scriptNode.name.endsWith('.sh')) {
       printToTerminal(`bash: ${scriptPath}: Permission denied or not executable`, "log-error");
       return;
    }
    
    executeScript(scriptNode.name);
    if (GameState.timeRemaining < 45 * 60) {
      saveGame();
    }
    return;
  }
  
  switch (cmd) {
    case 'help':
      printToTerminal("- pwd: Print working directory", "log-system");
      printToTerminal("Available commands:", "log-system");
      printToTerminal("- ls [dir]: List directory contents", "log-system");
      printToTerminal("- cd [dir]: Change directory", "log-system");
      printToTerminal("- cat [file]: Display file contents", "log-system");
      printToTerminal("- grep [keyword] [file]: Search file for keyword", "log-system");
      printToTerminal("- interview [npc_name]: Interview personnel (manager, sysadmin)", "log-system");
      printToTerminal("- start: Begin the audit and start the timer", "log-system");
      printToTerminal("- status: Check current audit score, strikes, and time", "log-system");
      printToTerminal("- view <evidence_id>: Load evidence into the viewer", "log-system");
      printToTerminal("- submit <answer>: Submit your findings for the current level", "log-system");
      printToTerminal("- flag <paragraph_number>: Flag a paragraph for compliance violation", "log-system");
      printToTerminal("- audit_log <emp_id>: Analyze an employee's access path", "log-system");
      printToTerminal("- revoke <emp_id>: Revoke access privileges", "log-system");
      printToTerminal("- patch_door <door_id>: Deploy firmware patch to a door", "log-system");
      printToTerminal("- scan_ports: List open ports on the core router", "log-system");
      printToTerminal("- check_crypto: Check cryptographic algorithms in use", "log-system");
      printToTerminal("- config_sys: Output current system configuration", "log-system");
      printToTerminal("- close_port <port_number>: Close a specific port", "log-system");
      printToTerminal("- set_crypto <algorithm>: Set the VPN encryption algorithm", "log-system");
      printToTerminal("- enable_logs: Enable admin audit logging", "log-system");
      printToTerminal("- clear: Clear terminal output", "log-system");
      printToTerminal("- launch_iam: Launch Identity & Access Management Console", "log-system");
      printToTerminal("- launch_mdm: Launch Endpoint Management (EDR) Console", "log-system");
      printToTerminal("- unlock_script: Play mini-game to unlock advanced automation scripts", "log-system");
      printToTerminal("- reset_session: Clear local save and restart", "log-system");
      break;

    case 'pwd':
      printToTerminal(TerminalState.currentDir, "log-system");
      break;

    case 'ls':
      const lsTarget = resolvePath(args[1]);
      const lsNode = getNodeFromPath(lsTarget);
      if (!lsNode) {
        printToTerminal(`ls: cannot access '${args[1] || ''}': No such file or directory`, "log-error");
      } else if (lsNode.type === "file") {
        printToTerminal(lsNode.name, "log-system");
      } else {
        if (lsNode.children && Object.keys(lsNode.children).length > 0) {
          printToTerminal(Object.keys(lsNode.children).join('  '), "log-system");
        } else {
          printToTerminal(" ", "log-system");
        }
      }
      break;
      
    case 'cd':
      const cdTarget = resolvePath(args[1] || '/');
      const cdNode = getNodeFromPath(cdTarget);
      if (!cdNode) {
        printToTerminal(`cd: ${args[1] || '/'}: No such file or directory`, "log-error");
      } else if (cdNode.type !== "dir") {
        printToTerminal(`cd: ${args[1]}: Not a directory`, "log-error");
      } else {
        TerminalState.currentDir = cdTarget;
        document.querySelector('.prompt').textContent = `root@auditor:${TerminalState.currentDir}#`;
      }
      break;

    case 'cat':
      if (args.length < 2) {
        printToTerminal("Usage: cat [filename]", "log-error");
        break;
      }
      const catTarget = resolvePath(args[1]);
      const catNode = getNodeFromPath(catTarget);
      if (!catNode) {
        printToTerminal(`cat: ${args[1]}: No such file or directory`, "log-error");
      } else if (catNode.type !== "file") {
        printToTerminal(`cat: ${args[1]}: Is a directory`, "log-error");
      } else {
        const lines = catNode.content.split('\n');
        for (let l of lines) {
          printToTerminal(l, "log-system");
        }
      }
      break;

    case 'grep':
      if (args.length < 3) {
        printToTerminal("Usage: grep [keyword] [filename]", "log-error");
        break;
      }
      const keyword = args[1];
      const grepTarget = resolvePath(args[2]);
      const grepNode = getNodeFromPath(grepTarget);
      if (!grepNode) {
        printToTerminal(`grep: ${args[2]}: No such file or directory`, "log-error");
      } else if (grepNode.type !== "file") {
        printToTerminal(`grep: ${args[2]}: Is a directory`, "log-error");
      } else {
        const gLines = grepNode.content.split('\n');
        let found = false;
        for (let l of gLines) {
          if (l.toLowerCase().includes(keyword.toLowerCase())) {
            printToTerminal(l, "log-system");
            found = true;
          }
        }
        if (!found) {
          printToTerminal(`grep: '${keyword}' not found in ${args[2]}`, "log-error");
        } else {
          AudioEngine.playChime();
        }
        highlightTermInEvidence(keyword);
      }
      break;

    case 'interview':
      if (args.length < 2) {
        printToTerminal("Usage: interview [npc_name] (e.g., manager, sysadmin)", "log-error");
        break;
      }
      startInterview(args[1].toLowerCase());
      break;
      
    case 'start':
      startTimer();
      updateStatusUI();
      printToTerminal(`Audit started. Time remaining: ${formatTime(GameState.timeRemaining)}`, "log-system");
      printToTerminal("Loading Level 1: Subdivision T...", "log-system");
      printToTerminal("Use 'flag [paragraph_number]' to identify all 4 compliance errors in the document.", "log-system");
      loadEvidence('level1');
      break;
      
    case 'status':
      printToTerminal(`--- AUDIT STATUS ---`, "log-system");
      printToTerminal(`Level: ${GameState.level}/3`, "log-system");
      printToTerminal(`Score: ${GameState.auditScore}`, "log-system");
      printToTerminal(`Strikes: ${GameState.strikes}/${GameState.maxStrikes}`, "log-system");
      printToTerminal(`Time: ${formatTime(GameState.timeRemaining)}`, "log-system");
      break;
      
    case 'view':
      if (args.length > 1) {
        // Mock implementation to just load the current level's evidence
        printToTerminal(`Loading evidence '${args[1]}' into viewer...`, "log-system");
        loadEvidence(`level${GameState.level}`);
      } else {
        printToTerminal("Usage: view <evidence_id>", "log-error");
      }
      break;
      
    case 'flag':
      if (args.length > 1) {
        if (GameState.level !== 1) {
          printToTerminal("Command 'flag' is not applicable for this level.", "log-error");
          break;
        }
        const pNum = args[1];
        if (Level1Data.flags.includes(pNum)) {
          if (!Level1Data.foundFlags.includes(pNum)) {
            Level1Data.foundFlags.push(pNum);
            GameState.auditScore += 10;
            printToTerminal(`[SUCCESS] Paragraph ${pNum} flagged as non-compliant.`, "log-system");
            updateStatusUI();
            
            if (Level1Data.foundFlags.length === 4) {
              printToTerminal(`>>> ALL COMPLIANCE ERRORS FOUND. <<<`, "log-system");
              printToTerminal(`Subdivision T cleared. Type 'access_level_f' to proceed.`, "log-system");
            }
          } else {
            printToTerminal(`Paragraph ${pNum} already flagged.`, "log-system");
          }
        } else {
          GameState.strikes++;
          GameState.auditScore = Math.max(0, GameState.auditScore - 5);
          printToTerminal(`[ERROR] Paragraph ${pNum} is compliant. False positive detected.`, "log-error");
          updateStatusUI();
          if (GameState.strikes >= GameState.maxStrikes) {
            endGame(false, "MAXIMUM STRIKES REACHED. AUDIT FAILED.");
          }
        }
      } else {
        printToTerminal("Usage: flag [paragraph_number] (e.g., flag 1.1)", "log-error");
      }
      break;

    case 'access_level_f':
      if (GameState.level === 1 && Level1Data.foundFlags.length === 4) {
        GameState.level = 2;
        printToTerminal("Loading Level 2: Subdivision F...", "log-system");
        loadEvidence('level2');
        updateStatusUI();
      } else {
        printToTerminal("[ACCESS DENIED] Complete Subdivision T first.", "log-error");
      }
      break;

    case 'audit_log':
      if (GameState.level !== 2) {
        printToTerminal("Command 'audit_log' is not applicable for this level.", "log-error");
        break;
      }
      if (args.length > 1) {
        const empId = args[1].toUpperCase();
        if (empId === Level2Data.violator) {
          printToTerminal(`Analyzing path for ${empId}...`, "log-system");
          printToTerminal(`Entered Public Zone via D-01`, "log-user");
          printToTerminal(`Entered Secured Area via ${Level2Data.compromisedDoor}`, "log-error");
          printToTerminal(`ANOMALY DETECTED: Bypassed Administrative Zone (D-02) and Dual-Auth (D-03).`, "log-error");
          printToTerminal(`${Level2Data.compromisedDoor} access control is compromised.`, "log-error");
          printToTerminal(`Action required: 'revoke [EMP_ID]' and 'patch_door [Door_ID]'`, "log-system");
        } else if (empId.startsWith('EMP-')) {
          printToTerminal(`Analyzing path for ${empId}...`, "log-system");
          printToTerminal(`Path follows Katakri subdivision constraints. No anomalies detected.`, "log-system");
        } else {
          printToTerminal(`Employee ID '${empId}' not found in logs.`, "log-error");
        }
      } else {
        printToTerminal("Usage: audit_log [EMP_ID]", "log-error");
      }
      break;

    case 'revoke':
      if (GameState.level !== 2) {
        printToTerminal("Command 'revoke' is not applicable for this level.", "log-error");
        break;
      }
      if (args.length > 1) {
        const empId = args[1].toUpperCase();
        if (empId === Level2Data.violator) {
          if (!Level2Data.employeeRevoked) {
            Level2Data.employeeRevoked = true;
            GameState.auditScore += 10;
            printToTerminal(`[SUCCESS] Access privileges revoked for ${empId}.`, "log-system");
            updateStatusUI();
            checkLevel2Completion();
          } else {
            printToTerminal(`Access for ${empId} is already revoked.`, "log-system");
          }
        } else {
          GameState.strikes++;
          GameState.auditScore = Math.max(0, GameState.auditScore - 5);
          printToTerminal(`[ERROR] Unauthorized revocation of ${empId}. Strike added.`, "log-error");
          updateStatusUI();
          if (GameState.strikes >= GameState.maxStrikes) endGame(false, "MAXIMUM STRIKES REACHED.");
        }
      } else {
        printToTerminal("Usage: revoke [EMP_ID]", "log-error");
      }
      break;

    case 'patch_door':
      if (GameState.level !== 2) {
        printToTerminal("Command 'patch_door' is not applicable for this level.", "log-error");
        break;
      }
      if (args.length > 1) {
        const doorId = args[1].toUpperCase();
        if (doorId === Level2Data.compromisedDoor) {
          if (!Level2Data.doorPatched) {
            Level2Data.doorPatched = true;
            GameState.auditScore += 10;
            printToTerminal(`[SUCCESS] Firmware updated and access control patched on ${doorId}.`, "log-system");
            updateStatusUI();
            checkLevel2Completion();
          } else {
             printToTerminal(`${doorId} is already patched.`, "log-system");
          }
        } else {
          GameState.strikes++;
          GameState.auditScore = Math.max(0, GameState.auditScore - 5);
          printToTerminal(`[ERROR] Invalid patch target ${doorId}. Strike added.`, "log-error");
          updateStatusUI();
          if (GameState.strikes >= GameState.maxStrikes) endGame(false, "MAXIMUM STRIKES REACHED.");
        }
      } else {
        printToTerminal("Usage: patch_door [Door_ID]", "log-error");
      }
      break;
      
    case 'access_level_i':
      if (GameState.level === 2 && Level2Data.employeeRevoked && Level2Data.doorPatched) {
        GameState.level = 3;
        printToTerminal("Loading Level 3: Subdivision I...", "log-system");
        loadEvidence('level3');
        updateStatusUI();
      } else {
        printToTerminal("[ACCESS DENIED] Complete Subdivision F first.", "log-error");
      }
      break;

    case 'scan_ports':
      if (GameState.level !== 3) {
        printToTerminal("Command not applicable for this level.", "log-error"); break;
      }
      printToTerminal("Scanning core router interfaces...", "log-system");
      setTimeout(() => {
        printToTerminal("PORT 22 (SSH) - FILTERED", "log-system");
        printToTerminal(`PORT ${Level3Data.targetPort} (${Level3Data.targetPortName}) - OPEN`, Level3Data.portClosed ? "log-system" : "log-error");
        if(Level3Data.portClosed) {
           printToTerminal(`PORT ${Level3Data.targetPort} (${Level3Data.targetPortName}) - CLOSED`, "log-system");
        }
        printToTerminal("PORT 443 (HTTPS) - OPEN", "log-system");
        if (!Level3Data.portClosed) printToTerminal("WARNING: Unencrypted protocol detected on management interface.", "log-error");
      }, 500);
      break;

    case 'check_crypto':
      if (GameState.level !== 3) {
         printToTerminal("Command not applicable for this level.", "log-error"); break;
      }
      printToTerminal("Retrieving cryptographic parameters...", "log-system");
      setTimeout(() => {
        printToTerminal("TLS_VERSION: TLSv1.2", "log-system");
        printToTerminal(`VPN_TUNNEL_CIPHER: ${Level3Data.cryptoSet ? 'AES-256' : Level3Data.targetCipher}`, Level3Data.cryptoSet ? "log-system" : "log-error");
        printToTerminal("HASH_ALGO: SHA-256", "log-system");
        if (!Level3Data.cryptoSet) printToTerminal("WARNING: Weak cipher suite detected in VPN configuration.", "log-error");
      }, 500);
      break;

    case 'config_sys':
      if (GameState.level !== 3) {
         printToTerminal("Command not applicable for this level.", "log-error"); break;
      }
      printToTerminal("Dumping system parameters...", "log-system");
      setTimeout(() => {
        printToTerminal("AUTO_UPDATE: ENABLED", "log-system");
        printToTerminal("NTP_SERVER: pool.ntp.org", "log-system");
        printToTerminal(`ADMIN_AUDIT_LOGGING: ${Level3Data.logsEnabled ? 'ENABLED' : 'DISABLED'}`, Level3Data.logsEnabled ? "log-system" : "log-error");
        if (!Level3Data.logsEnabled) printToTerminal("WARNING: Non-repudiation compromised. Admin actions are not tracked.", "log-error");
      }, 500);
      break;

    case 'close_port':
       if (GameState.level !== 3) {
         printToTerminal("Command not applicable for this level.", "log-error"); break;
       }
       if (args.length > 1) {
         if (args[1] === Level3Data.targetPort) {
           if (!Level3Data.portClosed) {
              Level3Data.portClosed = true;
              GameState.auditScore += 10;
              printToTerminal(`[SUCCESS] Port ${Level3Data.targetPort} (${Level3Data.targetPortName}) closed. Management interface secured.`, "log-system");
              updateStatusUI();
              checkLevel3Completion();
           } else {
              printToTerminal(`Port ${Level3Data.targetPort} is already closed.`, "log-system");
           }
         } else {
            GameState.strikes++;
            GameState.auditScore = Math.max(0, GameState.auditScore - 5);
            printToTerminal(`[ERROR] Closing port ${args[1]} disrupted critical services. Strike added.`, "log-error");
            updateStatusUI();
            if (GameState.strikes >= GameState.maxStrikes) endGame(false, "MAXIMUM STRIKES REACHED.");
         }
       } else {
         printToTerminal("Usage: close_port [PORT_NUMBER]", "log-error");
       }
       break;

    case 'set_crypto':
       if (GameState.level !== 3) {
         printToTerminal("Command not applicable for this level.", "log-error"); break;
       }
       if (args.length > 1) {
         if (args[1].toUpperCase() === 'AES-256') {
            if (!Level3Data.cryptoSet) {
               Level3Data.cryptoSet = true;
               GameState.auditScore += 10;
               printToTerminal("[SUCCESS] VPN cipher updated to AES-256. Encryption meets Katakri requirements.", "log-system");
               updateStatusUI();
               checkLevel3Completion();
            } else {
               printToTerminal("Cipher is already set to AES-256.", "log-system");
            }
         } else {
            GameState.strikes++;
            GameState.auditScore = Math.max(0, GameState.auditScore - 5);
            printToTerminal(`[ERROR] Cipher ${args[1]} is not approved for TL III data. Strike added.`, "log-error");
            updateStatusUI();
            if (GameState.strikes >= GameState.maxStrikes) endGame(false, "MAXIMUM STRIKES REACHED.");
         }
       } else {
         printToTerminal("Usage: set_crypto [ALGORITHM]", "log-error");
       }
       break;

    case 'enable_logs':
       if (GameState.level !== 3) {
         printToTerminal("Command not applicable for this level.", "log-error"); break;
       }
       if (args.length > 1 && args[1] !== 'admin') {
           GameState.strikes++;
           GameState.auditScore = Math.max(0, GameState.auditScore - 5);
           printToTerminal(`[ERROR] Unknown log target '${args[1]}'. Strike added.`, "log-error");
           updateStatusUI();
           if (GameState.strikes >= GameState.maxStrikes) endGame(false, "MAXIMUM STRIKES REACHED.");
       } else {
           if (!Level3Data.logsEnabled) {
              Level3Data.logsEnabled = true;
              GameState.auditScore += 10;
              printToTerminal("[SUCCESS] Admin audit logging enabled. System accountability restored.", "log-system");
              updateStatusUI();
              checkLevel3Completion();
           } else {
              printToTerminal("Admin audit logging is already enabled.", "log-system");
           }
       }
       break;

    case 'submit':
      if (args.length > 1) {
        const answer = args.slice(1).join(' ');
        printToTerminal(`Evaluating submission: '${answer}'...`, "log-system");
        printToTerminal("[PUZZLE LOGIC NOT YET IMPLEMENTED]", "log-system");
      } else {
        printToTerminal("Usage: submit <answer>", "log-error");
      }
      break;

    case 'launch_iam':
      if (GameState.level < 3) {
        printToTerminal("Access Denied: IAM Console requires Level 3 clearance.", "log-error");
        break;
      }
      openIAM();
      break;

    case 'launch_mdm':
      if (GameState.level < 3) {
        printToTerminal("Access Denied: MDM Console requires Level 3 clearance.", "log-error");
        break;
      }
      openMDM();
      break;

    case 'unlock_script':
      startRegexMinigame();
      break;
      
    case 'clear':
      terminalOutput.innerHTML = '';
      break;

    case 'reset_session':
      localStorage.removeItem('katakri_enigma_save');
      location.reload();
      break;
      
    default:
      printToTerminal(`Command not found: ${cmd}`, "log-error");
  }
  
  if (cmd !== 'reset_session') {
    saveGame();
  }
}

function executeScript(scriptName) {
  printToTerminal(`Executing ${scriptName}...`, "log-system");
  
  // Loading bar simulation
  let progress = 0;
  const barLength = 20;
  const loadingLine = document.createElement('div');
  loadingLine.className = 'log-entry log-system';
  terminalOutput.appendChild(loadingLine);
  
  const interval = setInterval(() => {
    progress++;
    const filled = Math.floor((progress / 100) * barLength);
    const empty = barLength - filled;
    loadingLine.textContent = `[${'#'.repeat(filled)}${'-'.repeat(empty)}] ${progress}%`;
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
    
    if (progress >= 100) {
      clearInterval(interval);
      if (scriptName === 'analyze_auth.sh') {
        printToTerminal(`> Script complete. Analyzing access logs...`, "log-system", true);
        const logsStr = getNodeFromPath('/logs/access.log').content;
        const totalLogs = logsStr.split('\\n').length;
        printToTerminal(`> Processed ${totalLogs} log entries.`, "log-system", true);
        printToTerminal(`> Found bypass anomaly involving target: ${Level2Data.compromisedDoor}`, "log-system", true);
        printToTerminal(`> Primary suspect: ${Level2Data.violator}`, "log-system", true);
      } else if (scriptName === 'scan_crypto.sh') {
        printToTerminal(`> Script complete. Analyzing cryptographic configurations...`, "log-system", true);
        printToTerminal(`> Target VPN cipher identified: ${Level3Data.targetCipher}`, "log-system", true);
        printToTerminal(`> Vulnerability: Cipher is considered weak/legacy and violates Katakri EU SECRET mandates.`, "log-system", true);
      } else if (scriptName === 'auto_patch.sh') {
        printToTerminal(`> Script complete. Executing automated remediation protocols...`, "log-system", true);
        printToTerminal(`> Identified 3 critical network vulnerabilities. Attempting to isolate...`, "log-system", true);
        printToTerminal(`> Bypass exit ${Level2Data.compromisedDoor} secured. Unauthorized IAM accounts flagged.`, "log-system", true);
      }
    }
  }, 20);
}

let regexMinigameActive = false;

function startRegexMinigame() {
  if (GameState.level < 2) {
    printToTerminal("Access Denied: Minigame requires Level 2 clearance.", "log-error");
    return;
  }
  
  if (getNodeFromPath("/opt/scripts").children["auto_patch.sh"]) {
    printToTerminal("Advanced scripts already unlocked.", "log-system");
    return;
  }

  regexMinigameActive = true;
  printToTerminal(">>> AUTOMATION SCRIPT UNLOCK PUZZLE <<<", "log-system");
  printToTerminal("To unlock 'auto_patch.sh', match the following IPv4 pattern:", "log-system");
  printToTerminal("Pattern: '192.168.1.100'", "log-system");
  printToTerminal("Enter a basic regex that matches exactly this IP format (e.g., ^192\\.168\\.1\\.100$ or \\d{3}\\.\\d{3}\\.\\d{1}\\.\\d{3}):", "log-system");
  printToTerminal("Type your regex below:", "log-user");
}

function handleRegexMinigame(input) {
  regexMinigameActive = false;
  try {
    const userRegex = new RegExp(input);
    if (userRegex.test("192.168.1.100") && !userRegex.test("192x168x1x100")) {
      printToTerminal("[SUCCESS] Pattern matched. Script 'auto_patch.sh' decrypted.", "log-system");
      getNodeFromPath("/opt/scripts").children["auto_patch.sh"] = {
        type: "file",
        name: "auto_patch.sh",
        content: "#!/bin/bash\\n# Automated Remediation Tool",
        isExecutable: true
      };
      GameState.auditScore += 25;
      updateStatusUI();
    } else {
      printToTerminal("[FAILED] Invalid regex pattern. Access denied.", "log-error");
    }
  } catch (e) {
    printToTerminal("[ERROR] Malformed regular expression.", "log-error");
  }
}

function printToTerminal(text, className, instant = false) {
  AudioEngine.init();
  if (className === 'log-error' || text.includes('[FAILED]') || text.includes('STRIKE')) {
    AudioEngine.playBuzz();
  } else if (text.includes('[SUCCESS]') || text.includes('CORRECT')) {
    AudioEngine.playChime();
  }
  TerminalQueue.add(text, className, instant);
}

let currentInterview = null;
let currentSuspicion = 0;

function startInterview(npcKey) {
  const npc = DialogueDB[npcKey];
  if (!npc) {
    printToTerminal(`NPC not found: ${npcKey}`, "log-error");
    return;
  }
  
  if (npcKey === 'manager' && GameState.level !== 1) {
    printToTerminal("The Facility Manager is only available in Subdivision T.", "log-error");
    return;
  }
  if (npcKey === 'sysadmin' && GameState.level < 2) {
    printToTerminal("The Lead Sysadmin is not available in this Subdivision.", "log-error");
    return;
  }

  currentInterview = npc;
  currentSuspicion = 0;
  
  document.getElementById('dialogue-overlay').classList.remove('hidden');
  document.getElementById('npc-name').textContent = npc.name;
  updateSuspicionUI();
  
  loadDialogueNode('start');
}

function updateSuspicionUI() {
  const meter = document.getElementById('suspicion-meter');
  const bar = document.getElementById('suspicion-bar');
  meter.textContent = currentSuspicion + "%";
  bar.style.width = currentSuspicion + "%";
  
  if (currentSuspicion < 40) {
    meter.style.color = "var(--accent)";
    bar.style.backgroundColor = "var(--accent)";
  } else if (currentSuspicion < 80) {
    meter.style.color = "yellow";
    bar.style.backgroundColor = "yellow";
  } else {
    meter.style.color = "var(--danger)";
    bar.style.backgroundColor = "var(--danger)";
  }
}

function loadDialogueNode(nodeKey) {
  if (!currentInterview || !currentInterview.nodes[nodeKey]) return;
  
  const node = currentInterview.nodes[nodeKey];
  document.getElementById('dialogue-text').textContent = node.text;
  
  if (node.suspicion !== undefined) {
    currentSuspicion = Math.min(100, currentSuspicion + node.suspicion);
    updateSuspicionUI();
    if (currentSuspicion >= 100) {
      GameState.strikes++;
      GameState.auditScore = Math.max(0, GameState.auditScore - 10);
      updateStatusUI();
      printToTerminal(`[WARNING] Interview terminated due to high suspicion. Strike added.`, "log-error", true);
      if (GameState.strikes >= GameState.maxStrikes) endGame(false, "MAXIMUM STRIKES REACHED.");
      closeDialogue();
      return;
    }
  }
  
  const optionsContainer = document.getElementById('dialogue-options');
  optionsContainer.innerHTML = '';
  
  if (node.options.length === 0) {
    document.getElementById('close-dialogue-btn').classList.remove('hidden');
  } else {
    document.getElementById('close-dialogue-btn').classList.add('hidden');
    node.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'dialogue-option';
      btn.textContent = "> " + opt.text;
      btn.onclick = () => loadDialogueNode(opt.next);
      optionsContainer.appendChild(btn);
    });
  }
}

window.closeDialogue = function() {
  document.getElementById('dialogue-overlay').classList.add('hidden');
  currentInterview = null;
};

function loadEvidence(levelKey) {
  evidenceContent.classList.add('fade-out');
  setTimeout(() => {
    const evidence = EvidenceDB[levelKey];
    if (evidence) {
      evidenceContent.innerHTML = evidence.content;
    } else {
      evidenceContent.innerHTML = `[ERROR: EVIDENCE NOT FOUND]`;
    }
    evidenceContent.classList.remove('fade-out');
  }, 500);
}

function highlightTermInEvidence(keyword) {
  if (!keyword || !keyword.trim()) return;
  const targetTerm = keyword.trim();

  // Clear previous highlights first
  clearEvidenceHighlights();

  const escaped = escapeRegExp(targetTerm);
  const regex = new RegExp(`(${escaped})`, 'gi');
  let matchCount = 0;

  function walkNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue;
      if (text && regex.test(text)) {
        const span = document.createElement('span');
        span.innerHTML = text.replace(regex, '<mark class="comic-highlight">$1</mark>');
        if (node.parentNode) {
          node.parentNode.replaceChild(span, node);
          matchCount++;
        }
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const tagName = node.tagName.toUpperCase();
      if (!['SCRIPT', 'STYLE', 'MARK', 'INPUT', 'TEXTAREA'].includes(tagName)) {
        const children = Array.from(node.childNodes);
        children.forEach(child => walkNode(child));
      }
    }
  }

  walkNode(evidenceContent);

  if (matchCount > 0) {
    printToTerminal(`[DOSSIER HIGHLIGHT] Highlighted '${targetTerm}' (${matchCount} section(s)) in evidence viewer!`, "log-system");
    const firstMark = evidenceContent.querySelector('.comic-highlight');
    if (firstMark) {
      firstMark.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    evidenceContent.classList.add('comic-glow-pulse');
    setTimeout(() => evidenceContent.classList.remove('comic-glow-pulse'), 800);
  } else {
    printToTerminal(`[DOSSIER HIGHLIGHT] Term '${targetTerm}' search complete. No match in active dossier view.`, "log-system");
  }
}

function clearEvidenceHighlights() {
  const marks = evidenceContent.querySelectorAll('mark.comic-highlight');
  marks.forEach(mark => {
    const textNode = document.createTextNode(mark.textContent);
    if (mark.parentNode) {
      mark.parentNode.replaceChild(textNode, mark);
    }
  });
  evidenceContent.normalize();
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function endGame(success, message) {
  GameState.isGameOver = true;
  clearInterval(GameState.timerInterval);
  
  if (success) {
    printToTerminal(`>>> AUDIT COMPLETE <<<`, "log-user", true);
    printToTerminal(message, "log-user", true);
    setTimeout(showVictoryScreen, 1500);
  } else {
    printToTerminal(`>>> AUDIT TERMINATED <<<`, "log-error", true);
    printToTerminal(message, "log-error", true);
    setTimeout(() => showGameOverScreen(message), 1500);
  }
}

function showGameOverScreen(message) {
  document.getElementById('game-over-reason').textContent = message;
  document.getElementById('game-over-overlay').classList.remove('hidden');
}

function showVictoryScreen() {
  const timeBonus = GameState.timeRemaining;
  const baseScore = GameState.auditScore;
  const totalScore = baseScore + Math.floor(timeBonus / 5); // Time bonus calculation
  
  let grade = 'C';
  if (totalScore > 200 && GameState.strikes === 0) grade = 'A';
  else if (totalScore > 150 || GameState.strikes <= 1) grade = 'B';
  
  const statsHtml = `
    <div style="display: flex; justify-content: space-between; border-bottom: 3px solid #000; padding-bottom: 20px; margin-bottom: 20px;">
      <div>
        <p><strong>AUDITOR:</strong> ROOT</p>
        <p><strong>DATE:</strong> ${new Date().toLocaleDateString()}</p>
        <p><strong>TIME REMAINING:</strong> ${formatTime(GameState.timeRemaining)}</p>
        <p><strong>STRIKES INCURRED:</strong> ${GameState.strikes}/3</p>
      </div>
      <div style="text-align: right;">
        <p><strong>BASE SCORE:</strong> ${baseScore}</p>
        <p><strong>TIME BONUS:</strong> +${Math.floor(timeBonus / 5)}</p>
        <p style="font-weight: bold; font-size: 1.2rem; margin-top: 5px;">FINAL SCORE: ${totalScore}</p>
        <h2 style="margin-top: 10px; font-family: var(--f-title); font-size: 3rem; color: #000; background: var(--c-yellow); display: inline-block; padding: 2px 16px; border: 3px solid #000; box-shadow: 3px 3px 0 #000; transform: rotate(-2deg);">GRADE: ${grade}</h2>
      </div>
    </div>
  `;
  
  const summaryHtml = `
    <div style="text-align: left; font-size: 15px; line-height: 1.6;">
      <h3 style="font-family: var(--f-title); font-size: 22px; color: var(--c-pink); margin-bottom: 10px;">Identified Non-Conformities</h3>
      <p style="margin-bottom: 10px;"><strong>SUBDIVISION T (Management):</strong> Identified ${Level1Data.foundFlags.length} critical Katakri security policy violations. The following paragraphs were successfully flagged: ${Level1Data.foundFlags.join(', ')}.</p>
      <p style="margin-bottom: 10px;"><strong>SUBDIVISION F (Physical):</strong> Bypassed administrative zone protocol detected. Employee <strong>${Level2Data.violator}</strong> accessed Secured Area directly via <strong>${Level2Data.compromisedDoor}</strong> without dual-authentication.</p>
      <p style="margin-bottom: 10px;"><strong>SUBDIVISION I (Assurance):</strong> Core router running unencrypted <strong>${Level3Data.targetPortName}</strong> on Port <strong>${Level3Data.targetPort}</strong>. VPN utilized weak legacy ciphers (<strong>${Level3Data.targetCipher}</strong>). Admin audit logging was disabled, breaking non-repudiation.</p>
      <p style="margin-bottom: 10px;"><strong>IAM (Identity):</strong> Remediated critical access violations: Revoked unauthorized admin access, enforced MFA on privileged accounts, and suspended dormant identities.</p>
      <p style="margin-bottom: 20px;"><strong>EDR (Endpoints):</strong> Enforced BitLocker encryption, pushed critical OS updates, and wiped compromised devices handling EU SECRET data.</p>
      
      <h3 style="font-family: var(--f-title); font-size: 22px; color: var(--c-pink); margin-bottom: 10px;">Executive Summary</h3>
      <p>The auditor demonstrated a <strong>Grade ${grade}</strong> performance level. The audit was completed in ${45 - Math.floor((45 * 60 - GameState.timeRemaining) / 60)} minutes and ${(45 * 60 - GameState.timeRemaining) % 60} seconds, accumulating ${GameState.strikes} strikes. All systems have been restored to Katakri compliance standards.</p>
    </div>
  `;
  
  document.getElementById('victory-stats').innerHTML = statsHtml;
  document.getElementById('victory-summary').innerHTML = summaryHtml;
  document.getElementById('victory-overlay').classList.remove('hidden');
}

// IAM Console Logic
function openIAM() {
  document.getElementById('iam-overlay').classList.remove('hidden');
  renderIAM();
}

window.closeIAM = function() {
  document.getElementById('iam-overlay').classList.add('hidden');
};

function renderIAM() {
  const tbody = document.getElementById('iam-table-body');
  tbody.innerHTML = '';
  
  IdentityDB.forEach(user => {
    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid #222';
    if (user.status === 'Suspended') {
      tr.style.opacity = '0.5';
    }
    
    // Check for specific violations
    const isInternAdmin = user.department === "Interns" && user.roles.includes("Global_Admin");
    const isSysadminNoMFA = user.department === "IT" && user.roles.includes("Global_Admin") && !user.mfaEnabled;
    const isDormant = user.lastSignOn.includes("95 days");
    
    tr.innerHTML = `
      <td style="padding: 10px;">
        <div style="font-weight: bold;">${user.displayName}</div>
        <div style="font-size: 10px; color: #888;">${user.id}</div>
      </td>
      <td style="padding: 10px;">${user.department}</td>
      <td style="padding: 10px;">
        ${user.roles.join(', ')}
      </td>
      <td style="padding: 10px; color: ${user.mfaEnabled ? 'var(--accent)' : 'var(--danger)'}">
        ${user.mfaEnabled ? 'ENABLED' : 'DISABLED'}
      </td>
      <td style="padding: 10px;">${user.lastSignOn}</td>
      <td style="padding: 10px;">
        <div style="display: flex; gap: 5px;">
          ${user.roles.includes("Global_Admin") && user.department !== "IT" && user.status !== "Suspended" ? `<button onclick="revokeRole('${user.id}')" style="padding: 5px; background: transparent; border: 1px solid var(--danger); color: var(--danger); cursor: pointer; font-size: 10px;">REVOKE ADMIN</button>` : ''}
          ${!user.mfaEnabled && user.status !== "Suspended" ? `<button onclick="enforceMFA('${user.id}')" style="padding: 5px; background: transparent; border: 1px solid var(--accent); color: var(--accent); cursor: pointer; font-size: 10px;">ENFORCE MFA</button>` : ''}
          ${user.status !== "Suspended" ? `<button onclick="suspendAccount('${user.id}')" style="padding: 5px; background: transparent; border: 1px solid var(--danger); color: var(--danger); cursor: pointer; font-size: 10px;">SUSPEND</button>` : `<span style="color: var(--danger); font-size: 10px;">SUSPENDED</span>`}
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.revokeRole = function(userId) {
  const user = IdentityDB.find(u => u.id === userId);
  if (user) {
    user.roles = user.roles.filter(r => r !== "Global_Admin");
    if (user.department === "Interns") {
      Level3Data.iamInternRevoked = true;
      GameState.auditScore += 10;
      printToTerminal(`[SUCCESS] Revoked unauthorized Global_Admin role from ${user.displayName}.`, "log-system");
      checkLevel3Completion();
      updateStatusUI();
    } else {
       GameState.strikes++;
       printToTerminal(`[WARNING] Unnecessary role revocation for ${user.displayName}.`, "log-error");
       updateStatusUI();
       if (GameState.strikes >= GameState.maxStrikes) {
         endGame(false, "EXCESSIVE UNAUTHORIZED SYSTEM CHANGES DETECTED.");
         closeIAM();
         return;
       }
    }
    renderIAM();
  }
};

window.enforceMFA = function(userId) {
  const user = IdentityDB.find(u => u.id === userId);
  if (user) {
    user.mfaEnabled = true;
    if (user.department === "IT" && user.roles.includes("Global_Admin")) {
      Level3Data.iamMfaEnforced = true;
      GameState.auditScore += 10;
      printToTerminal(`[SUCCESS] Enforced MFA on privileged account ${user.displayName}.`, "log-system");
      checkLevel3Completion();
      updateStatusUI();
    } else {
       GameState.strikes++;
       printToTerminal(`[WARNING] Unnecessary MFA enforcement trigger for ${user.displayName}.`, "log-error");
       updateStatusUI();
       if (GameState.strikes >= GameState.maxStrikes) {
         endGame(false, "EXCESSIVE UNAUTHORIZED SYSTEM CHANGES DETECTED.");
         closeIAM();
         return;
       }
    }
    renderIAM();
  }
};

window.suspendAccount = function(userId) {
  const user = IdentityDB.find(u => u.id === userId);
  if (user) {
    user.status = "Suspended";
    if (user.lastSignOn.includes("95 days")) {
      Level3Data.iamDormantSuspended = true;
      GameState.auditScore += 10;
      printToTerminal(`[SUCCESS] Suspended dormant account ${user.displayName}.`, "log-system");
      checkLevel3Completion();
      updateStatusUI();
    } else {
       GameState.strikes++;
       printToTerminal(`[WARNING] Unauthorized suspension of active account ${user.displayName}.`, "log-error");
       updateStatusUI();
       if (GameState.strikes >= GameState.maxStrikes) {
         endGame(false, "EXCESSIVE UNAUTHORIZED SYSTEM CHANGES DETECTED.");
         closeIAM();
         return;
       }
    }
    renderIAM();
  }
};

// MDM Console Logic
window.openMDM = function() {
  document.getElementById('mdm-overlay').classList.remove('hidden');
  renderMDM();
};

window.closeMDM = function() {
  document.getElementById('mdm-overlay').classList.add('hidden');
};

function renderMDM() {
  const tbody = document.getElementById('mdm-table-body');
  tbody.innerHTML = '';
  
  DeviceDB.forEach(device => {
    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid #222';
    
    tr.innerHTML = `
      <td style="padding: 10px;">
        <div style="font-weight: bold;">${device.id}</div>
        <div style="font-size: 10px; color: ${device.complianceState.includes('Non-Compliant') || device.complianceState.includes('Critical') ? 'var(--danger)' : '#888'};">${device.complianceState}</div>
      </td>
      <td style="padding: 10px;">${device.assignedTo}</td>
      <td style="padding: 10px; color: ${device.osVersion.includes('EOL') ? 'var(--danger)' : 'inherit'}">${device.osVersion}</td>
      <td style="padding: 10px; color: ${device.bitLockerEnabled ? 'var(--accent)' : 'var(--danger)'}">
        ${device.bitLockerEnabled ? 'ENABLED' : 'DISABLED'}
      </td>
      <td style="padding: 10px; color: ${device.antivirusDefinitionDate.includes('Disabled') ? 'var(--danger)' : 'inherit'}">${device.antivirusDefinitionDate}</td>
      <td style="padding: 10px;">
        <div style="display: flex; gap: 5px;">
          ${!device.bitLockerEnabled ? `<button onclick="mdmAction('${device.id}', 'encrypt')" style="padding: 5px; background: transparent; border: 1px solid var(--accent); color: var(--accent); cursor: pointer; font-size: 10px;">ENFORCE ENCRYPTION</button>` : ''}
          ${device.osVersion.includes('EOL') ? `<button onclick="mdmAction('${device.id}', 'update')" style="padding: 5px; background: transparent; border: 1px solid var(--accent); color: var(--accent); cursor: pointer; font-size: 10px;">PUSH OS UPDATE</button>` : ''}
          ${device.antivirusDefinitionDate.includes('Disabled') ? `<button onclick="mdmAction('${device.id}', 'wipe')" style="padding: 5px; background: transparent; border: 1px solid var(--danger); color: var(--danger); cursor: pointer; font-size: 10px;">WIPE DEVICE</button>` : ''}
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.mdmAction = function(deviceId, actionType) {
  const device = DeviceDB.find(d => d.id === deviceId);
  if (!device) return;

  if (actionType === 'encrypt') {
    device.bitLockerEnabled = true;
    device.complianceState = "Compliant";
    Level3Data.mdmEncryptionEnforced = true;
    GameState.auditScore += 10;
    printToTerminal(`[SUCCESS] BitLocker enforced on ${device.id}.`, "log-system");
  } else if (actionType === 'update') {
    device.osVersion = "Windows 11 v22H2";
    device.complianceState = "Compliant";
    Level3Data.mdmOsUpdated = true;
    GameState.auditScore += 10;
    printToTerminal(`[SUCCESS] OS Update pushed to ${device.id}.`, "log-system");
  } else if (actionType === 'wipe') {
    device.antivirusDefinitionDate = "Wiped";
    device.complianceState = "Wiped";
    device.assignedTo = "Unassigned";
    Level3Data.mdmWiped = true;
    GameState.auditScore += 10;
    printToTerminal(`[SUCCESS] Device ${device.id} remotely wiped.`, "log-system");
  }
  
  checkLevel3Completion();
  updateStatusUI();
  renderMDM();
};

// Start application
window.startGame = function() {
  document.getElementById('welcome-overlay').classList.add('hidden');
  AudioEngine.init();
  initGame();
};

window.onload = function() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(function(registrations) {
      for(let registration of registrations) {
        registration.unregister();
      }
    });
  }
};
