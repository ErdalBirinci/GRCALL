import { ModuleData as Module } from '../types';

export const module4: Module = {
  id: 'module-4',
  title: 'Episode 4: Compliance & Risk',
  description: 'Insider Risk, eDiscovery, and Retention',
  color: 'bg-[#F25022]',
  panels: [
    {
      id: 'm4-intro',
      type: 'story',
      character: 'Captain Security',
      title: 'Welcome to Episode 4: Compliance & Risk',
      content: 'Rookie, it is time to tackle Insider Risk, eDiscovery, and Retention. I will be guiding you through this simulation. Let us get to work and make sure our defenses are rock solid!',
      imageIcon: 'ShieldAlert',
    },
    {
      id: 'm4-q1',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Insider Threat',
      content: `An employee is downloading gigabytes of data before resigning.`,
      expertInsight: `Insider Risk Management uses ML to correlate risky behaviors.`,
      choices: [
      { id: 'c1', text: `Take their laptop away immediately.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use Insider Risk Management (IRM).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Change their password.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm4-q2',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Communication Compliance',
      content: `What does Communication Compliance monitor?`,
      expertInsight: `It looks for harassment, threats, or regulatory violations in messages.`,
      choices: [
      { id: 'c1', text: `How many emails a user sends.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Inappropriate language or regulatory violations in communications.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `The length of Teams calls.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm4-q3',
      type: 'scenario',
      character: 'The Hacker',
      title: 'Audit Log Deletion',
      content: `I will just delete the audit logs to cover my tracks!`,
      expertInsight: `Audit logs in M365 are immutable by default.`,
      choices: [
      { id: 'c1', text: `Backup the logs daily.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Audit logs are immutable and cannot be deleted by users.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Print them out.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm4-q4',
      type: 'quiz',
      character: 'Captain Security',
      title: 'eDiscovery',
      content: `What is eDiscovery used for?`,
      expertInsight: `It identifies and holds data for legal cases.`,
      choices: [
      { id: 'c1', text: `Discovering new apps.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Identifying, holding, and exporting data for legal cases.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Finding lost passwords.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm4-story-1',
      type: 'story',
      character: 'The Hacker',
      title: 'Not giving up...',
      content: 'You might have blocked my first wave, but I have plenty of exploits left in my toolkit! Prepare yourself!',
      imageIcon: 'Ghost',
      },
    {
      id: 'm4-q5',
      type: 'scenario',
      character: 'SysAdmin Sam',
      title: 'Data Retention',
      content: `We must keep financial records for 7 years, then delete them.`,
      expertInsight: `Retention policies manage the lifecycle of data.`,
      choices: [
      { id: 'c1', text: `Tell users not to delete them.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Create a Retention Policy or Label.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Buy more storage.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm4-q6',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Records Management',
      content: `What happens when a document is declared a Record?`,
      expertInsight: `Records cannot be edited or deleted.`,
      choices: [
      { id: 'c1', text: `It is uploaded to a public website.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `It becomes immutable (cannot be edited or deleted).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `It is emailed to the CEO.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm4-q7',
      type: 'scenario',
      character: 'The Hacker',
      title: 'Data Sprawl',
      content: `There is so much old, unused data, I can hide in the noise.`,
      expertInsight: `Data lifecycle management reduces the attack surface.`,
      choices: [
      { id: 'c1', text: `Keep everything forever.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use retention policies to delete stale data.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Move it to a local hard drive.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm4-q8',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Information Barriers',
      content: `What do Information Barriers do?`,
      expertInsight: `They prevent conflicts of interest between departments.`,
      choices: [
      { id: 'c1', text: `Block external emails.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Restrict communication between specific groups (e.g., traders and analysts).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Stop malware from spreading.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm4-q9',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Compliance Manager',
      content: `How do we track our compliance with GDPR or HIPAA?`,
      expertInsight: `Compliance Manager provides templates and tracks progress.`,
      choices: [
      { id: 'c1', text: `Use an Excel spreadsheet.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use Microsoft Purview Compliance Manager.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Guess based on our security score.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm4-q10',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Customer Lockbox',
      content: `What does Customer Lockbox ensure?`,
      expertInsight: `It gives you control over Microsoft engineer access.`,
      choices: [
      { id: 'c1', text: `Locks out all customers.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Requires your explicit approval before Microsoft engineers access your data.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Encrypts the whole tenant.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm4-outro',
      type: 'conclusion',
      character: 'Captain Security',
      title: 'Module Complete',
      content: 'Excellent work! You have mastered this domain. Take a breather, review your notes, and proceed to the next challenge!',
      imageIcon: 'Award'
    }
  ]
};
