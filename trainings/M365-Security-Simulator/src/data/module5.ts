import { ModuleData as Module } from '../types';

export const module5: Module = {
  id: 'module-5',
  title: 'Episode 5: Security Operations',
  description: 'Incident Response, XDR, and Sentinel',
  color: 'bg-[#737373]',
  panels: [
    {
      id: 'm5-intro',
      type: 'story',
      character: 'Captain Security',
      title: 'Welcome to Episode 5: Security Operations',
      content: 'Rookie, it is time to tackle Incident Response, XDR, and Sentinel. I will be guiding you through this simulation. Let us get to work and make sure our defenses are rock solid!',
      imageIcon: 'ShieldAlert',
    },
    {
      id: 'm5-q1',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Alert Fatigue',
      content: `We have 10,000 alerts! We can't investigate them all.`,
      expertInsight: `XDR (Microsoft 365 Defender) correlates alerts into Incidents.`,
      choices: [
      { id: 'c1', text: `Ignore them all.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Rely on Incidents, which correlate related alerts.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Hire more people.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm5-q2',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'KQL',
      content: `What language is used for Advanced Hunting in Defender?`,
      expertInsight: `Kusto Query Language (KQL).`,
      choices: [
      { id: 'c1', text: `SQL.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Kusto Query Language (KQL).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Python.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm5-q3',
      type: 'scenario',
      character: 'The Hacker',
      title: 'Multi-Stage Attack',
      content: `I phished a user, moved laterally, and exfiltrated data.`,
      expertInsight: `XDR stitches the entire attack chain together.`,
      choices: [
      { id: 'c1', text: `Look at individual alerts in isolation.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use the Incident graph to see the entire attack chain.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Reboot the servers.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm5-q4',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Microsoft Sentinel',
      content: `What is Microsoft Sentinel?`,
      expertInsight: `Sentinel is Microsoft's cloud-native SIEM/SOAR.`,
      choices: [
      { id: 'c1', text: `An antivirus program.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `A cloud-native SIEM and SOAR solution.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `A backup solution.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm5-story-1',
      type: 'story',
      character: 'The Hacker',
      title: 'Not giving up...',
      content: 'You might have blocked my first wave, but I have plenty of exploits left in my toolkit! Prepare yourself!',
      imageIcon: 'Ghost',
      },
    {
      id: 'm5-q5',
      type: 'scenario',
      character: 'SysAdmin Sam',
      title: 'Automated Response',
      content: `We need to block IPs automatically when Sentinel detects an attack.`,
      expertInsight: `SOAR capabilities use Playbooks (Logic Apps).`,
      choices: [
      { id: 'c1', text: `Write a bash script.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Create a Sentinel Playbook (Logic App).`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Do it manually.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm5-q6',
      type: 'quiz',
      character: 'Captain Security',
      title: 'Data Connectors',
      content: `How does Sentinel get data from M365 Defender?`,
      expertInsight: `There are native, free data connectors.`,
      choices: [
      { id: 'c1', text: `By emailing CSV files.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Through native Data Connectors.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `By printing logs.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm5-q7',
      type: 'scenario',
      character: 'The Hacker',
      title: 'Hiding in the Noise',
      content: `My attack is slow and quiet.`,
      expertInsight: `UEBA (User and Entity Behavior Analytics) spots anomalies.`,
      choices: [
      { id: 'c1', text: `Wait for a massive alert.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Use Sentinel UEBA to detect anomalous behavior.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Check the firewall logs manually.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm5-q8',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Hunting Queries',
      content: `What is the purpose of Advanced Hunting?`,
      expertInsight: `Proactively searching for threats before alerts fire.`,
      choices: [
      { id: 'c1', text: `Fixing printer issues.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Proactively searching for threats using custom queries.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Resetting passwords.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm5-q9',
      type: 'scenario',
      character: 'Captain Security',
      title: 'Incident Triage',
      content: `A severe incident is assigned to you. What is the first step?`,
      expertInsight: `Triage involves assessing scope and isolating the threat.`,
      choices: [
      { id: 'c1', text: `Delete the alerts.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Isolate affected devices and contain the threat.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Email the hacker.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm5-q10',
      type: 'quiz',
      character: 'SysAdmin Sam',
      title: 'Live Response',
      content: `What does Live Response in Defender for Endpoint allow?`,
      expertInsight: `It gives a remote shell to investigate and remediate.`,
      choices: [
      { id: 'c1', text: `Video calling the user.`, isCorrect: false, feedback: 'Incorrect. Think about security best practices.' },
      { id: 'c2', text: `Remote command-line access to investigate a machine.`, isCorrect: true, feedback: 'Correct! Excellent choice.' },
      { id: 'c3', text: `Reinstalling Windows automatically.`, isCorrect: false, feedback: 'Not quite the best approach here.' }
    ]
    },
    {
      id: 'm5-outro',
      type: 'conclusion',
      character: 'Captain Security',
      title: 'Module Complete',
      content: 'Excellent work! You have mastered this domain. Take a breather, review your notes, and proceed to the next challenge!',
      imageIcon: 'Award'
    }
  ]
};
