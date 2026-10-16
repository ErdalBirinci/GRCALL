import { ModuleData as Module } from '../types';

export const module3: Module = {
  id: 'module-3',
  title: 'Episode 3: Information Protection',
  description: 'Protecting Sensitive Data and DLP',
  color: 'bg-[#FFB900]',
  panels: [
    {
      id: 'm3-intro',
      type: 'story',
      character: 'Captain Security',
      title: 'Welcome to Episode 3: Information Protection',
      content: 'Rookie, it is time to tackle Protecting Sensitive Data and DLP. I will be guiding you through this simulation. Let us get to work and make sure our defenses are rock solid!',
      imageIcon: 'ShieldAlert',
    },
    {
      id: 'm3-q1',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Data Discovery',
      content: `We don't know where our sensitive data is stored.`,
      expertInsight: `Data classification is the first step in information protection.`,
      secret: {
        id: 'sec-overprivileged-token',
        name: 'Overprivileged Token',
        description: 'An OAuth token with directory read/write access.'
      },
      choices: [
      { id: 'c1', text: `Read every document manually.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use Sensitive Information Types (SITs) to scan data.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Assume it is all safe.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-q2',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Sensitivity Labels',
      content: `What do Sensitivity Labels do?`,
      expertInsight: `Labels can apply encryption, watermarks, and headers.`,
      choices: [
      { id: 'c1', text: `Organize emails into folders.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Classify and protect data with encryption and markings.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Change the color of the document icon.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-q3',
      type: 'scenario',
      character: 'The Hacker',
      title: 'Stolen File',
      content: `I stole a highly confidential Word document!`,
      expertInsight: `Rights Management (RMS) encryption travels with the file.`,
      choices: [
      { id: 'c1', text: `Change the file extension.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Ensure the label applies encryption (Azure RMS).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Hide it in a zip file.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-q4',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Auto-labeling',
      content: `How can we apply labels to existing files in SharePoint?`,
      expertInsight: `Auto-labeling policies scan data at rest.`,
      choices: [
      { id: 'c1', text: `Ask users to open and save every file.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use auto-labeling policies for data at rest.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Write a PowerShell script to rename them.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-story-1',
      type: 'story',
      character: 'The Hacker',
      title: 'Not giving up...',
      content: 'You might have blocked my first wave, but I have plenty of exploits left in my toolkit! Prepare yourself!',
      imageIcon: 'Ghost',
      },
    {
      id: 'm3-q5',
      type: 'scenario',
      character: 'SysAdmin Sam',
      title: 'Credit Card Leak',
      content: `Users are emailing credit card numbers outside the company!`,
      expertInsight: `Data Loss Prevention (DLP) blocks sharing of sensitive info.`,
      choices: [
      { id: 'c1', text: `Tell them to stop doing it.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Implement a DLP policy blocking external sharing of PCI data.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Encrypt the whole hard drive.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-q6',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Endpoint DLP',
      content: `What can Endpoint DLP prevent?`,
      expertInsight: `It extends DLP to the OS level.`,
      choices: [
      { id: 'c1', text: `Users from logging into Windows.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Copying sensitive data to USB drives.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `The computer from shutting down.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-q7',
      type: 'scenario',
      character: 'The Hacker',
      title: 'Screenshot Exfiltration',
      content: `I will just take a screenshot of the confidential data!`,
      expertInsight: `Endpoint DLP can block screen captures of protected apps.`,
      choices: [
      { id: 'c1', text: `Turn off the Print Screen key.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use Endpoint DLP to block screen captures.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Cover the monitor.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-q8',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Trainable Classifiers',
      content: `What are Trainable Classifiers?`,
      expertInsight: `They use ML to identify categories of data (like resumes or contracts).`,
      choices: [
      { id: 'c1', text: `A list of regular expressions.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Machine learning models trained to identify specific document types.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `A manual tagging team.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-q9',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Oversharing in Teams',
      content: `People are adding guests to Teams channels with sensitive data.`,
      expertInsight: `Container labels protect the whole Team or Site.`,
      choices: [
      { id: 'c1', text: `Ban Teams.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Apply a Sensitivity Label to the Team/Microsoft 365 Group.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Delete the channel.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-q10',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'DLP Policy Tips',
      content: `What is a DLP Policy Tip?`,
      expertInsight: `It provides real-time education to users.`,
      choices: [
      { id: 'c1', text: `A weekly email about security.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `A pop-up warning the user before they send sensitive data.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `A tip given to the IT admin.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-story-2',
      type: 'story',
      character: 'SysAdmin Sam',
      title: 'Incoming Threat!',
      content: 'Captain, I am seeing a massive spike in telemetry. The Hacker is launching a coordinated attack. We need to respond faster!',
      imageIcon: 'AlertTriangle',
      },
    {
      id: 'm3-q11',
      type: 'scenario',
      character: 'The Hacker',
      title: 'Cloud App Data',
      content: `I'm uploading sensitive data to my personal Dropbox!`,
      expertInsight: `Defender for Cloud Apps integrates with Purview DLP.`,
      choices: [
      { id: 'c1', text: `Block all web browsers.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use MCAS/Defender for Cloud Apps to block uploads to unsanctioned apps.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Monitor their screen.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-q12',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Exact Data Match (EDM)',
      content: `What is EDM used for?`,
      expertInsight: `EDM looks for exact matches of your customer database.`,
      choices: [
      { id: 'c1', text: `Finding any random number.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Finding exact matches of specific database records (e.g., specific SSNs).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Matching file names.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-q13',
      type: 'scenario',
      character: 'SysAdmin Sam',
      title: 'BYOD Protection',
      content: `Users want to read corporate email on personal phones.`,
      expertInsight: `App Protection Policies (MAM) protect data within the app.`,
      choices: [
      { id: 'c1', text: `Block mobile access entirely.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use Intune App Protection Policies (MAM).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Enroll their personal phones in MDM.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm3-outro',
      type: 'conclusion',
      character: 'Captain Security',
      title: 'Module Complete',
      content: 'Excellent work! You have mastered this domain. Take a breather, review your notes, and proceed to the next challenge!',
      imageIcon: 'Award'
    }
  ]
};
