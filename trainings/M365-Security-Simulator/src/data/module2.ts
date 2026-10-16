import { ModuleData as Module } from '../types';

export const module2: Module = {
  id: 'module-2',
  title: 'Episode 2: Threat Protection',
  description: 'Defending against Malware and Phishing',
  color: 'bg-[#7FBA00]',
  panels: [
    {
      id: 'm2-intro',
      type: 'story',
      character: 'Captain Security',
      title: 'Welcome to Episode 2: Threat Protection',
      content: 'Rookie, it is time to tackle Defending against Malware and Phishing. I will be guiding you through this simulation. Let us get to work and make sure our defenses are rock solid!',
      imageIcon: 'ShieldAlert',
    },
    {
      id: 'm2-q1',
      type: 'scenario',
      character: 'SysAdmin Sam',
      title: 'Phishing Links',
      content: `Users are clicking malicious links in emails. How do we protect them?`,
      expertInsight: `Safe Links provides time-of-click verification.`,
      secret: {
        id: 'sec-phishing-drafts',
        name: 'Intercepted Drafts',
        description: 'Email templates meant for the CEO.'
      },
      choices: [
      { id: 'c1', text: `Block all hyperlinks.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Enable Safe Links in Defender for Office 365.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Send out a newsletter.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q2',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Safe Attachments',
      content: `What does Safe Attachments do?`,
      expertInsight: `It detonates files in a sandbox environment.`,
      choices: [
      { id: 'c1', text: `Scans attachments for typos.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Opens attachments in a virtual sandbox to test for malware.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Zips all attachments automatically.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q3',
      type: 'scenario',
      character: 'The Hacker',
      title: 'Spoofing',
      content: `I'm sending emails that look like they are from your CEO!`,
      expertInsight: `DMARC, SPF, and DKIM protect domain reputation.`,
      choices: [
      { id: 'c1', text: `Block the CEO's email address.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Implement SPF, DKIM, and DMARC.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Ignore them.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q4',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Anti-Phishing',
      content: `Which feature uses AI to learn communication habits and spot anomalies?`,
      expertInsight: `Mailbox Intelligence maps user graphs.`,
      choices: [
      { id: 'c1', text: `Standard spam filters.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Mailbox Intelligence / Impersonation protection.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Connection filters.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-story-1',
      type: 'story',
      character: 'The Hacker',
      title: 'Not giving up...',
      content: 'You might have blocked my first wave, but I have plenty of exploits left in my toolkit! Prepare yourself!',
      imageIcon: 'Ghost',
      },
    {
      id: 'm2-q5',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Zero-Day Malware',
      content: `A brand new malware variant is bypassing signature-based AV. What now?`,
      expertInsight: `Defender for Endpoint uses behavioral analysis.`,
      choices: [
      { id: 'c1', text: `Update antivirus signatures hourly.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Deploy Microsoft Defender for Endpoint.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Format all hard drives.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q6',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'EDR',
      content: `What is Endpoint Detection and Response (EDR)?`,
      expertInsight: `EDR provides deep visibility and response capabilities.`,
      choices: [
      { id: 'c1', text: `A basic firewall.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Continuous monitoring and response for endpoints.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `A disk cleanup tool.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q7',
      type: 'scenario',
      character: 'The Hacker',
      title: 'Lateral Movement',
      content: `I compromised a laptop and now I'm scanning the network!`,
      expertInsight: `Defender for Identity monitors AD traffic.`,
      choices: [
      { id: 'c1', text: `Turn off the network switches.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use Microsoft Defender for Identity.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Reboot the laptop.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q8',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Defender for Identity',
      content: `What does Defender for Identity primarily monitor?`,
      expertInsight: `It analyzes signals from on-premises AD domain controllers.`,
      choices: [
      { id: 'c1', text: `Cloud email traffic.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `On-premises Active Directory signals.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Azure SQL databases.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q9',
      type: 'scenario',
      character: 'SysAdmin Sam',
      title: 'Cloud App Discovery',
      content: `Users are using unauthorized cloud apps (Shadow IT).`,
      expertInsight: `Defender for Cloud Apps brokers and discovers traffic.`,
      choices: [
      { id: 'c1', text: `Block the internet.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use Defender for Cloud Apps (MCAS).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Ask them to stop.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q10',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Session Control',
      content: `How can Defender for Cloud Apps block downloads in real-time?`,
      expertInsight: `Conditional Access App Control acts as a reverse proxy.`,
      choices: [
      { id: 'c1', text: `By installing an agent on the app server.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Using Conditional Access App Control (Reverse Proxy).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `By sending an email to the app owner.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-story-2',
      type: 'story',
      character: 'SysAdmin Sam',
      title: 'Incoming Threat!',
      content: 'Captain, I am seeing a massive spike in telemetry. The Hacker is launching a coordinated attack. We need to respond faster!',
      imageIcon: 'AlertTriangle',
      },
    {
      id: 'm2-q11',
      type: 'scenario',
      character: 'The Hacker',
      title: 'OAuth Abuse',
      content: `I added a malicious OAuth app to a user's account.`,
      expertInsight: `App governance monitors app behaviors and permissions.`,
      choices: [
      { id: 'c1', text: `Change the user password.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use App Governance in Defender for Cloud Apps.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Reinstall the OS.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q12',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Attack Surface Reduction',
      content: `What do ASR rules do in Defender for Endpoint?`,
      expertInsight: `ASR rules block risky behaviors like macros launching scripts.`,
      choices: [
      { id: 'c1', text: `Reduce the size of the hard drive.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Block behaviors typically used by malware.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Dim the screen brightness.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q13',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Automated Investigation',
      content: `We have too many alerts and not enough analysts!`,
      expertInsight: `AIR automatically investigates and remediates.`,
      choices: [
      { id: 'c1', text: `Hire 50 more analysts tomorrow.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Enable Automated Investigation and Response (AIR).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Ignore low severity alerts.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q14',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Threat Analytics',
      content: `Where can you find reports on the latest threat campaigns (like Nobelium)?`,
      expertInsight: `Threat Analytics provides Microsoft research and your exposure.`,
      choices: [
      { id: 'c1', text: `Windows Event Viewer.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Threat Analytics dashboard.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Task Manager.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q15',
      type: 'scenario',
      character: 'The Hacker',
      title: 'Ransomware',
      content: `I'm encrypting all files on the file server!`,
      expertInsight: `Controlled Folder Access blocks unauthorized apps from altering files.`,
      choices: [
      { id: 'c1', text: `Pay the ransom.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Enable Controlled Folder Access.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Unplug the monitor.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q16',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Tamper Protection',
      content: `What does Tamper Protection do?`,
      expertInsight: `It prevents malicious apps from disabling Defender.`,
      choices: [
      { id: 'c1', text: `Stops users from changing their wallpaper.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Prevents security settings from being disabled.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Locks the BIOS.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q17',
      type: 'scenario',
      character: 'SysAdmin Sam',
      title: 'Vulnerability Management',
      content: `How do we know which software needs patching?`,
      expertInsight: `Defender Vulnerability Management provides real-time risk scores.`,
      choices: [
      { id: 'c1', text: `Wait for a breach to find out.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use Microsoft Defender Vulnerability Management.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Ask users what versions they have.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q18',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Network Protection',
      content: `What is the role of Network Protection?`,
      expertInsight: `It stops devices from connecting to malicious domains.`,
      choices: [
      { id: 'c1', text: `Speeds up internet downloads.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Blocks outbound connections to malicious IPs/domains.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Replaces the physical firewall.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-q19',
      type: 'scenario',
      character: 'SysAdmin Sam',
      title: 'Secure Score',
      content: `How do we measure our overall security posture?`,
      expertInsight: `Microsoft Secure Score provides recommendations and tracking.`,
      choices: [
      { id: 'c1', text: `Count the number of alerts.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Review and improve Microsoft Secure Score.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Ask the CEO.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm2-outro',
      type: 'conclusion',
      character: 'Captain Security',
      title: 'Module Complete',
      content: 'Excellent work! You have mastered this domain. Take a breather, review your notes, and proceed to the next challenge!',
      imageIcon: 'Award'
    }
  ]
};
