import React from 'react';

export const glossaryTerms: Record<string, string> = {
  "Zero Trust": "A security model that assumes breach and verifies each request as though it originates from an open network. 'Never trust, always verify.'",
  "MFA": "Multi-Factor Authentication requires users to provide two or more verification factors to gain access to a resource.",
  "Multi-Factor Authentication": "Multi-Factor Authentication requires users to provide two or more verification factors to gain access to a resource.",
  "Conditional Access": "The tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies based on risk.",
  "SIM-swapping": "A scam where an attacker convinces your mobile carrier to switch your phone number to a SIM card they control, intercepting your SMS codes.",
  "Credential stuffing": "A cyberattack where stolen account credentials (lists of usernames and passwords) are used to gain unauthorized access to user accounts through large-scale automated login requests.",
  "Phishing": "The fraudulent practice of sending emails purporting to be from reputable companies in order to induce individuals to reveal personal information, such as passwords.",
  "MFA Fatigue": "An attack where hackers spam users with MFA approval requests hoping they will accidentally or intentionally approve it out of annoyance.",
  "Number Matching": "A security upgrade for Microsoft Authenticator that requires the user to type a number displayed on the sign-in screen into the app to approve the request.",
  "OAuth2": "An industry-standard protocol for authorization that allows applications to secure delegated access.",
  "Legacy Authentication": "Older authentication protocols (like POP3, IMAP, SMTP) that cannot enforce MFA, making them highly vulnerable to credential attacks.",
  "RBAC": "Role-Based Access Control restricts network access based on the roles of individual users within an enterprise.",
  "PIM": "Privileged Identity Management is a service in Microsoft Entra ID that enables you to manage, control, and monitor access to important resources, providing Just-In-Time access.",
  "Privileged Identity Management": "Privileged Identity Management is a service in Microsoft Entra ID that enables you to manage, control, and monitor access to important resources, providing Just-In-Time access.",
  "EOP": "Exchange Online Protection is the cloud-based filtering service that protects your organization against spam, malware, and other email threats.",
  "Defender for Office 365": "A cloud-based email filtering service that helps protect your organization against unknown malware and viruses by providing robust zero-day protection.",
  "Zero-day": "A newly discovered vulnerability or threat that developers have zero days to fix because it is already being exploited.",
  "Safe Attachments": "A feature in Defender for Office 365 that opens email attachments in a virtual environment to test for malicious behavior before delivery.",
  "Safe Links": "A feature in Defender for Office 365 that provides time-of-click verification of URLs in emails and Office documents.",
  "BEC": "Business Email Compromise is a type of cybercrime where the scammer uses email fraud to attack commercial, government, and non-profit organizations to achieve a specific outcome.",
  "Attack Simulation Training": "A tool in Defender for Office 365 used to run realistic attack scenarios in your organization to identify vulnerable users and drive behavior change.",
  "Credential Harvesting": "A technique used by attackers to steal usernames, passwords, and other authentication details, often via fake login pages.",
  "DLP": "Data Loss Prevention helps you identify, monitor, and automatically protect sensitive information across Microsoft 365.",
  "Data Loss Prevention": "Data Loss Prevention helps you identify, monitor, and automatically protect sensitive information across Microsoft 365.",
  "Sensitivity Labels": "Used to classify and protect your organization's data without hindering user productivity. They can apply encryption, watermarks, and access restrictions.",
  "Auto-labeling": "The ability to automatically apply sensitivity labels to emails or files that contain specific sensitive information types.",
  "Secure Score": "A measurement of an organization's security posture, with a higher number indicating more improvement actions taken.",
  "Ransomware": "A type of malicious software designed to block access to a computer system or files until a sum of money is paid.",
  "Unified Audit Logs": "A feature in Microsoft Purview that allows you to search for user and admin activities across Microsoft 365 services.",
  "Insider Risk Management": "A solution in Microsoft Purview that helps minimize internal risks by enabling you to detect, investigate, and act on malicious and inadvertent activities in your organization."
};

export const expertInsights: Record<string, string> = {
  "Zero Trust": "Microsoft Learn: Implement a Zero Trust security model. Key pillars include verify explicitly, use least privilege access, and assume breach. https://learn.microsoft.com/en-us/security/zero-trust/",
  "MFA": "Best Practice: Enable MFA for all administrative accounts immediately. Microsoft recommends using the Authenticator app with number matching over SMS.",
  "Multi-Factor Authentication": "Best Practice: Enable MFA for all administrative accounts immediately. Microsoft recommends using the Authenticator app with number matching over SMS.",
  "Conditional Access": "Microsoft Learn: Conditional Access is the zero-trust policy engine. Start with 'Require MFA for admins' and 'Block legacy authentication'. https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview",
  "Phishing": "Best Practice: Configure Microsoft Defender for Office 365 anti-phishing policies. Enable impersonation protection for executives.",
  "MFA Fatigue": "Best Practice: Prevent MFA fatigue by enabling number matching and limiting the number of MFA prompts allowed per hour. https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-mfa-number-match",
  "Number Matching": "Microsoft Learn: Number matching prevents accidental approvals. It is now the default for Microsoft Authenticator push notifications.",
  "Legacy Authentication": "Best Practice: Block legacy authentication (like POP3/IMAP) using Conditional Access, as it doesn't support MFA and is a common attack vector.",
  "RBAC": "Microsoft Learn: Use RBAC to grant only the permissions users need. Avoid assigning the Global Administrator role to day-to-day users.",
  "PIM": "Best Practice: Use Privileged Identity Management (PIM) for Just-In-Time and time-bound admin access. Require approval or MFA for activation.",
  "Privileged Identity Management": "Best Practice: Use Privileged Identity Management (PIM) for Just-In-Time and time-bound admin access.",
  "Defender for Office 365": "Microsoft Learn: Set up Safe Links and Safe Attachments policies in Defender for Office 365 to block malicious URLs and files in real-time.",
  "Safe Attachments": "Best Practice: Enable Safe Attachments for SharePoint, OneDrive, and Microsoft Teams, not just Exchange emails.",
  "Safe Links": "Best Practice: Ensure Safe Links is enabled for Office 365 Apps for Enterprise so users are protected within Word, Excel, and PowerPoint.",
  "BEC": "Best Practice: Business Email Compromise often bypasses standard filters. Use advanced AI detection in Defender for Office 365 and enable DMARC/DKIM/SPF.",
  "DLP": "Microsoft Learn: Create DLP policies to prevent accidental sharing of sensitive data (like credit cards or SSNs) outside your organization.",
  "Data Loss Prevention": "Microsoft Learn: Create DLP policies to prevent accidental sharing of sensitive data (like credit cards or SSNs) outside your organization.",
  "Sensitivity Labels": "Best Practice: Train users to apply sensitivity labels. Configure auto-labeling for highly sensitive regulatory data.",
  "Secure Score": "Microsoft Learn: Microsoft Secure Score helps assess your security posture. Aim for a score above 65-70% and prioritize 'Regressed' actions.",
  "Unified Audit Logs": "Best Practice: Enable Unified Audit Logging. It's essential for incident response, allowing you to trace attacker activities across M365."
};

export const getEncounteredTerms = (
  courseData: any, 
  progress: Record<string, boolean>,
  currentModuleId: string | null,
  currentPanelIndex: number
): string[] => {
  const encountered = new Set<string>();
  const terms = Object.keys(glossaryTerms);
  const escapedTerms = terms.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`\\b(${escapedTerms.join('|')})\\b`, 'gi');

  courseData.modules.forEach((mod: any) => {
    if (progress[mod.id] || mod.id === currentModuleId) {
      const panelsToScan = progress[mod.id] 
        ? mod.panels 
        : mod.panels.slice(0, currentPanelIndex + 1);

      panelsToScan.forEach((panel: any) => {
        const text = (panel.content || '') + ' ' + (panel.expertInsight || '');
        let match;
        const localRegex = new RegExp(regex); 
        while ((match = localRegex.exec(text)) !== null) {
          const matchedTerm = terms.find(t => t.toLowerCase() === match[1].toLowerCase());
          if (matchedTerm) encountered.add(matchedTerm);
        }
      });
    }
  });
  return Array.from(encountered);
};

export const parseGlossaryText = (text: string, onTermClick: (term: string, definition: string) => void, expertMode: boolean = false) => {
  if (!text) return text;
  
  // Sort terms by length descending so longer phrases are matched first
  const terms = Object.keys(glossaryTerms).sort((a, b) => b.length - a.length);
  
  // Create a regex to match any of the terms, case-insensitive, word boundaries
  const escapedTerms = terms.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`\\b(${escapedTerms.join('|')})\\b`, 'gi');

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    const term = match[1];
    const startIndex = match.index;
    
    // Add text before the term
    if (startIndex > lastIndex) {
      parts.push(text.substring(lastIndex, startIndex));
    }

    // Find the original term case to lookup in dictionary
    const originalTermKey = terms.find(t => t.toLowerCase() === term.toLowerCase());

    if (originalTermKey) {
      parts.push(
        <span
          key={`${startIndex}-${term}`}
          onClick={(e) => {
            e.stopPropagation();
            onTermClick(originalTermKey, glossaryTerms[originalTermKey]);
          }}
          className="group relative cursor-pointer border-b-[2px] border-dashed border-[#00A4EF] text-[#00A4EF] hover:bg-blue-100 font-bold transition-colors px-1 inline-block"
          title={expertMode ? undefined : "Click for Intel"}
        >
          {term}
          {expertMode && expertInsights[originalTermKey] && (
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-black text-white text-xs text-left rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 pointer-events-none whitespace-normal leading-relaxed">
               <span className="block font-black text-purple-400 mb-1 uppercase tracking-wide border-b border-gray-700 pb-1">
                 Deep Dive
               </span>
               {expertInsights[originalTermKey]}
               <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black"></span>
            </span>
          )}
        </span>
      );
    } else {
      parts.push(term);
    }

    lastIndex = regex.lastIndex;
  }

  // Add remaining text
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts;
};
