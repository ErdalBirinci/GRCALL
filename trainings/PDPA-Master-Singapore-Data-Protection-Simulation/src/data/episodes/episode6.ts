import { Episode } from '../../types';
import { CHARACTERS } from '../characters';

export const EPISODE_6: Episode = {
  id: 'episode-6',
  number: 6,
  title: 'Episode 6: Real-World Investigation Desk',
  subtitle: 'Act as PDPC Enforcement Officer: Investigate 3 Major Corporate Data Leaks',
  estimatedMinutes: 6,
  iconName: 'Scale',
  summary: 'Put your compliance skills to the test! Inspect evidence files, identify violated PDPA obligations, calculate financial penalties, and issue binding directives to non-compliant organizations.',
  keyTakeaways: [
    'PDPC calculates financial penalties based on breach severity, scale, financial turnover, and organizational negligence.',
    'Common breach causes: hardcoded database credentials in source code, missing MFA, failure to conduct vulnerability scans, unpurged old data.',
    'Maximum statutory fine is up to S$1,000,000 or 10% of annual Singapore turnover (for firms with turnover > S$10M).'
  ],
  slides: [
    {
      id: 'ep6-s1',
      title: 'THE PDPC INVESTIGATION DESK',
      subtitle: 'Reviewing Active Enforcement Dockets',
      speaker: CHARACTERS.inspectorLee,
      narration: 'INSPECTOR LEE\'S OFFICE. Inspector Lee hands you three major case files freshly submitted to the PDPC Enforcement Division.',
      dialogue: "Agent Maya, you are stepping into the shoes of a PDPC Enforcement Director today! Examine these real-world corporate breach incidents, identify the exact obligation failures, and issue appropriate statutory directives!",
      comicStyle: 'single-panel',
      visualTheme: 'investigation'
    },
    {
      id: 'ep6-s2',
      title: 'CASE FILE 1: FINTECH LION APP BREACH',
      subtitle: 'Hardcoded API Keys in Public GitHub Repository',
      speaker: CHARACTERS.inspectorLee,
      narration: 'INVESTIGATION CASE #PDPC-2026-081. FinTech Lion Ltd (Annual Turnover S$25 Million) suffered an API key leak that exposed 8,000 customer bank transaction records.',
      comicStyle: 'case-investigation',
      visualTheme: 'investigation',
      investigationDetails: {
        companyName: 'FinTech Lion Ltd',
        incidentDescription: 'A junior software developer committed AWS S3 bucket access credentials and database master passwords directly into a public GitHub repository. Unauthenticated web users downloaded 8,000 customer financial statements.',
        evidenceFiles: [
          { label: 'Evidence A: Git Commit Log', text: 'Commit 4f2a9 - "Added database connection string with hardcoded password AdminPass2026!"' },
          { label: 'Evidence B: AWS Access Logs', text: 'Over 14,000 unauthorized downloads originating from suspicious foreign IP addresses.' },
          { label: 'Evidence C: Security Audit Record', text: 'No code vulnerability scanning or secret detection tools were implemented.' }
        ],
        violatedObligations: ['Protection Obligation (Section 24)', 'Accountability Obligation (Section 11)'],
        suggestedPenalty: 'S$45,000 Financial Penalty + Mandatory Security Audit'
      },
      choices: [
        {
          id: 'ep6-c1-a',
          text: 'FINDING: VIOLATION OF PROTECTION OBLIGATION (Section 24). Issue S$45,000 Financial Penalty + Direct MFA and secret-scanner implementation.',
          isCorrect: true,
          impactScore: 25,
          reactionText: 'JUDGMENT UPHELD! FinTech Lion failed to make reasonable security arrangements by allowing hardcoded credentials in public code repositories.',
          pdpaSectionRef: 'PDPA Section 24 & Section 48J',
          explanation: 'Organizations must enforce automated secret scanners, environment variable isolation, and code review practices.'
        },
        {
          id: 'ep6-c1-b',
          text: 'NO VIOLATION. Developer made an honest mistake, so the company is not responsible.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'OVERRULED! Under corporate vicarious liability, organizations are held strictly responsible for employee acts in the course of employment.',
          pdpaSectionRef: 'PDPA Section 53',
          explanation: 'Employers cannot disclaim liability by blaming junior developers.'
        }
      ]
    },
    {
      id: 'ep6-s3',
      title: 'CASE FILE 2: LION HEALTH CLINIC DATA DISPOSAL',
      subtitle: 'Medical Records Dumped in Public Recycle Bin',
      speaker: CHARACTERS.inspectorLee,
      narration: 'INVESTIGATION CASE #PDPC-2026-092. Lion Health Clinic threw away 1,500 printed medical record folders in an unlocked public recycling dumpster behind the clinic.',
      comicStyle: 'case-investigation',
      visualTheme: 'investigation',
      investigationDetails: {
        companyName: 'Lion Health Clinic',
        incidentDescription: 'During an office renovation, staff disposed of paper patient files containing full NRIC numbers, blood test results, and residential addresses in ordinary open recycling bins.',
        evidenceFiles: [
          { label: 'Evidence A: Photo Report', text: 'Intact patient diagnostic sheets scattered in public alleyway behind precinct.' },
          { label: 'Evidence B: Staff Interview', text: 'Staff stated they did not have a cross-cut shredder and thought recycling was safe.' }
        ],
        violatedObligations: ['Protection Obligation (Section 24)', 'Retention Limitation Obligation (Section 25)'],
        suggestedPenalty: 'S$20,000 Financial Penalty + Mandatory Secure Document Destruction Standard'
      },
      choices: [
        {
          id: 'ep6-c2-a',
          text: 'FINDING: DUAL BREACH OF PROTECTION (Section 24) & RETENTION LIMITATION (Section 25). Issue S$20,000 fine and mandate certified shredding vendor.',
          isCorrect: true,
          impactScore: 25,
          reactionText: 'JUDGMENT UPHELD! Disposing of un-shredded physical paper files with personal health data in public bins is a severe breach!',
          pdpaSectionRef: 'PDPA Section 24 & 25',
          explanation: 'Physical records must be destroyed via DIN 66399 cross-cut shredding or incinerated by certified disposal vendors.'
        },
        {
          id: 'ep6-c2-b',
          text: 'NO BREACH. Recycling paper is good for the environment.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'OVERRULED! Environmental recycling does NOT override mandatory data destruction security rules.',
          pdpaSectionRef: 'PDPA Section 24',
          explanation: 'Physical paper leaks carry identical legal penalties to digital hacker breaches.'
        }
      ]
    }
  ]
};
