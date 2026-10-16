import { ModuleData as Module } from '../types';

export const module1: Module = {
  id: 'module-1',
  title: 'Episode 1: Identity Perimeter',
  description: 'Identity & Access Management',
  color: 'bg-[#00A4EF]',
  panels: [
    {
      id: 'm1-intro',
      type: 'story',
      character: 'Captain Security',
      expression: 'happy',
      title: 'Welcome to Episode 1: Identity Perimeter',
      content: 'Rookie, it is time to tackle Identity & Access Management. I will be guiding you through this simulation. How do you want to approach this?',
      expertInsight: 'Did you know? Over 80% of data breaches involve compromised identities. A strong identity perimeter is your first and most important line of defense.',
      imageIcon: 'ShieldAlert',
      secret: {
        id: 'sec-hacker-manifesto',
        name: 'The Hacker Manifesto',
        description: 'A fragmented text file found in the honeypot.'
      },
      choices: [
        { id: 'c1', text: 'Ready for action, Captain! Let\'s go.', isCorrect: true, feedback: '', nextPanelId: 'm1-intro-confident' },
        { id: 'c2', text: 'I\'m a bit nervous, what should I expect?', isCorrect: true, feedback: '', nextPanelId: 'm1-intro-nervous' }
      ]
    },
    {
      id: 'm1-intro-confident',
      type: 'story',
      character: 'Captain Security',
      expression: 'serious',
      title: 'Confidence is Key',
      content: 'That\'s the spirit! But stay sharp, The Hacker is relentless. Let\'s begin our first defense.',
      imageIcon: 'ShieldAlert',
      nextPanelId: 'm1-q1'
    },
    {
      id: 'm1-intro-nervous',
      type: 'story',
      character: 'SysAdmin Sam',
      expression: 'happy',
      title: 'We\'ve Got Your Back',
      content: 'Don\'t worry rookie, I\'ve got the telemetry covered. Just trust your training and take it one alert at a time!',
      imageIcon: 'UserCog',
      nextPanelId: 'm1-q1'
    },
    {
      id: 'm1-q1',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Password Baseline',
      content: `The Hacker is trying to brute force passwords. What is the most effective foundational control?`,
      expertInsight: `MFA blocks 99.9% of attacks.`,
      choices: [
      { id: 'c1', text: `Require 90-day password changes.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Enable MFA for all users.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Enforce a 30-character limit.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q2',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'MFA Methods',
      content: `Which MFA method provides the strongest resistance against phishing?`,
      expertInsight: `FIDO2 keys use public key cryptography.`,
      choices: [
      { id: 'c1', text: `SMS Text Messages.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `FIDO2 Security Keys.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Voice Calls.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q3',
      type: 'scenario',
      character: 'Captain Security',
      title: 'MFA Fatigue',
      content: `Users are receiving dozens of MFA prompts at 2 AM. How do we prevent blind approvals?`,
      expertInsight: `Number matching forces user attention.`,
      choices: [
      { id: 'c1', text: `Block all sign-ins at night.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Enable Number Matching in Authenticator.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Disable MFA for affected users.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q4',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Legacy Auth',
      content: `Why is Legacy Authentication dangerous?`,
      expertInsight: `Legacy auth does not support MFA.`,
      secret: {
        id: 'sec-legacy-auth-log',
        name: 'Legacy Auth Logs',
        description: 'IMAP4 connection attempts from unknown IPs.'
      },
      choices: [
      { id: 'c1', text: `It is too slow.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `It cannot enforce MFA.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `It uses too much bandwidth.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-story-1',
      type: 'story',
      character: 'The Hacker',
      title: 'Not giving up...',
      content: 'You might have blocked my first wave, but I have plenty of exploits left in my toolkit! Prepare yourself!',
      imageIcon: 'Ghost',
      },
    {
      id: 'm1-q5',
      type: 'scenario',
      character: 'SysAdmin Sam',
      title: 'Blocking Legacy Auth',
      content: `How should we block legacy authentication tenant-wide?`,
      expertInsight: `Conditional Access is the best engine for this.`,
      choices: [
      { id: 'c1', text: `Email users to stop using it.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Create a Conditional Access policy.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Uninstall older email apps.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q6',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Conditional Access Signals',
      content: `Which of these is a valid Conditional Access signal?`,
      expertInsight: `Signals include location, device state, and risk.`,
      choices: [
      { id: 'c1', text: `Browser history.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `User location/IP.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Time of day only.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q7',
      type: 'scenario',
      character: 'The Hacker',
      title: 'Device Compliance',
      content: `I have a stolen password, but the system says my device isn't compliant!`,
      expertInsight: `Intune compliance can block unmanaged devices.`,
      choices: [
      { id: 'c1', text: `Require a complex password.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Require device to be marked as compliant.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Require SMS MFA.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q8',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Identity Protection',
      content: `What feature detects leaked credentials and impossible travel?`,
      expertInsight: `Entra ID Protection uses ML to detect risk.`,
      choices: [
      { id: 'c1', text: `Microsoft Defender for Endpoint.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Entra ID Protection.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Purview DLP.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q9',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Risky Sign-ins',
      content: `A user just signed in from London and Tokyo within 5 minutes. What should our policy do?`,
      expertInsight: `High sign-in risk should force a secure MFA prompt or block.`,
      choices: [
      { id: 'c1', text: `Send an email warning to the user.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Require MFA for high sign-in risk.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Ignore it, VPNs cause this.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q10',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'CAE',
      content: `What does Continuous Access Evaluation (CAE) do?`,
      expertInsight: `CAE responds to critical events like password changes in near real-time.`,
      choices: [
      { id: 'c1', text: `Forces users to log in every 5 minutes.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Revokes access tokens in near real-time.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Monitors keystrokes.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-story-2',
      type: 'story',
      character: 'SysAdmin Sam',
      title: 'Incoming Threat!',
      content: 'Captain, I am seeing a massive spike in telemetry. The Hacker is launching a coordinated attack. We need to respond faster!',
      imageIcon: 'AlertTriangle',
      },
    {
      id: 'm1-q11',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Guest Access',
      content: `We need to invite external partners. How do we secure their access?`,
      expertInsight: `B2B collaboration allows you to enforce your CA policies on guests.`,
      choices: [
      { id: 'c1', text: `Create generic local accounts for them.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use Entra ID B2B with Conditional Access.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Give them Global Admin.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q12',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Access Reviews',
      content: `How do we ensure users don't retain access they no longer need?`,
      expertInsight: `Access Reviews automate the recertification process.`,
      choices: [
      { id: 'c1', text: `Ask managers casually.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Implement Identity Governance Access Reviews.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Check manually every 5 years.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q13',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Admin Sprawl',
      content: `We have 15 Global Admins! This is a massive risk. What is the solution?`,
      expertInsight: `PIM enforces just-in-time and just-enough access.`,
      choices: [
      { id: 'c1', text: `Delete 14 of them immediately without checking.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Implement Privileged Identity Management (PIM).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Make them all passwordless.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q14',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'PIM Features',
      content: `Which is a core feature of PIM?`,
      expertInsight: `JIT access reduces the attack surface.`,
      choices: [
      { id: 'c1', text: `Permanent access grants.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Time-bound (Just-In-Time) access.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Automated password rotation.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q15',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Break Glass',
      content: `If Conditional Access breaks or Azure is down, how do we get in?`,
      expertInsight: `Emergency access accounts bypass CA policies.`,
      choices: [
      { id: 'c1', text: `Call Microsoft Support.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use dedicated emergency access (Break Glass) accounts.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Use a personal Hotmail account.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q16',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'SSPR',
      content: `What is required for Self-Service Password Reset (SSPR) to be secure?`,
      expertInsight: `SSPR needs strong auth methods to prevent takeover.`,
      choices: [
      { id: 'c1', text: `Just answering a security question.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Requiring two or more authentication methods.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Emailing the manager for a link.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q17',
      type: 'scenario',
      character: 'The Hacker',
      title: 'App Consent Phishing',
      content: `I tricked a user into granting my malicious app access to their mail!`,
      expertInsight: `Consent policies prevent users from granting broad permissions.`,
      choices: [
      { id: 'c1', text: `Tell users to be careful.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Configure admin consent workflows.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Block all third-party apps.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q18',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Managed Identities',
      content: `What is the benefit of Managed Identities for Azure resources?`,
      expertInsight: `Removes the need to manage secrets in code.`,
      choices: [
      { id: 'c1', text: `They are cheaper.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `No credentials need to be stored or managed.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `They provide a fancy dashboard.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q19',
      type: 'scenario',
      character: 'Captain Security',
      title: 'RBAC',
      content: `A helpdesk user needs to reset passwords. What role do we give them?`,
      expertInsight: `Always follow the principle of least privilege.`,
      choices: [
      { id: 'c1', text: `Global Administrator.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Helpdesk Administrator.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `User Administrator.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-q20',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Zero Trust',
      content: `What is the core philosophy of Zero Trust?`,
      expertInsight: `Assume breach and verify explicitly.`,
      choices: [
      { id: 'c1', text: `Trust inside the network, verify outside.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Never trust, always verify.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Trust but verify.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm1-outro',
      type: 'conclusion',
      character: 'Captain Security',
      title: 'Module Complete',
      content: 'Excellent work! You have mastered this domain. Take a breather, review your notes, and proceed to the next challenge!',
      imageIcon: 'Award'
    }
  ]
};
