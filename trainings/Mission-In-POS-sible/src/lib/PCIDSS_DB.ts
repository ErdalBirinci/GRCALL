/**
 * Mission: In-POS-sible - Internal Database
 * Deeply researched data structure mapping to PCI DSS v4.0 standard.
 */

export interface Goal {
  id: string;
  name: string;
  description: string;
}

export interface Requirement {
  id: string;
  goalId: string;
  title: string;
  description: string;
}

export interface Component {
  id: string;
  name: string;
  type: string;
  baseCost: number;
  inCdeByDefault: boolean;
  description: string;
}

export interface PanProtectionMethod {
  id: string;
  name: string;
  isAcceptable: boolean;
  description: string;
}

export interface Vulnerability {
  id: string;
  name: string;
  violatesRequirementId: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  description: string;
}

export const PCIDSS_DB = {
  goals: [
    {
      id: 'G1',
      name: 'Build and Maintain a Secure Network and Systems',
      description: 'Network security controls and secure configurations must be maintained to prevent unauthorized access.'
    },
    {
      id: 'G2',
      name: 'Protect Account Data',
      description: 'Account data must be protected, whether stored or transmitted.'
    },
    {
      id: 'G3',
      name: 'Maintain a Vulnerability Management Program',
      description: 'Systems must be protected from malware and vulnerabilities must be patched.'
    },
    {
      id: 'G4',
      name: 'Implement Strong Access Control Measures',
      description: 'Access to account data must be strictly controlled on a need-to-know basis.'
    },
    {
      id: 'G5',
      name: 'Regularly Monitor and Test Networks',
      description: 'Continuous monitoring and regular testing of security controls.'
    },
    {
      id: 'G6',
      name: 'Maintain an Information Security Policy',
      description: 'A strong security policy sets the tone for the entire entity.'
    }
  ] as Goal[],

  requirements: [
    {
      id: 'REQ-1',
      goalId: 'G1',
      title: 'Install and Maintain Network Security Controls',
      description: 'Network Security Controls (NSCs), such as firewalls and cloud access controls, are required.'
    },
    {
      id: 'REQ-2',
      goalId: 'G1',
      title: 'Apply Secure Configurations to All System Components',
      description: 'Do not use vendor-supplied defaults for system passwords and other security parameters.'
    },
    {
      id: 'REQ-3',
      goalId: 'G2',
      title: 'Protect Stored Account Data',
      description: 'Account data storage must be kept to a minimum and strongly protected (e.g., encryption, truncation, tokenization).'
    },
    {
      id: 'REQ-4',
      goalId: 'G2',
      title: 'Protect Cardholder Data with Strong Cryptography During Transmission',
      description: 'Use strong cryptography and security protocols to safeguard sensitive cardholder data during transmission over open, public networks.'
    },
    {
      id: 'REQ-5',
      goalId: 'G3',
      title: 'Protect All Systems and Networks from Malicious Software',
      description: 'Anti-malware solutions must be deployed, maintained, and actively monitored.'
    },
    {
      id: 'REQ-6',
      goalId: 'G3',
      title: 'Develop and Maintain Secure Systems and Software',
      description: 'Security must be integrated into all stages of the software development lifecycle, and patches must be applied promptly.'
    },
    {
      id: 'REQ-7',
      goalId: 'G4',
      title: 'Restrict Access to System Components and Cardholder Data by Business Need to Know',
      description: 'Access rights are granted to only the least amount of data and privileges needed to perform a job.'
    },
    {
      id: 'REQ-8',
      goalId: 'G4',
      title: 'Identify Users and Authenticate Access to System Components',
      description: 'Assign a unique ID to each person with computer access and use strong authentication (e.g., MFA).'
    },
    {
      id: 'REQ-9',
      goalId: 'G4',
      title: 'Restrict Physical Access to Cardholder Data',
      description: 'Physical access to systems in the CDE must be heavily restricted and monitored.'
    },
    {
      id: 'REQ-10',
      goalId: 'G5',
      title: 'Log and Monitor All Access to System Components and Cardholder Data',
      description: 'Logging mechanisms and the ability to track user activities are critical.'
    },
    {
      id: 'REQ-11',
      goalId: 'G5',
      title: 'Test Security of Systems and Networks Regularly',
      description: 'Vulnerabilities are continually discovered; thus, components, processes, and custom software should be tested frequently.'
    },
    {
      id: 'REQ-12',
      goalId: 'G6',
      title: 'Support Information Security with Organizational Policies and Programs',
      description: 'Information security policy must be established, published, maintained, and disseminated.'
    }
  ] as Requirement[],

  components: [
    { id: 'C-01', name: 'Web Application Firewall (WAF)', type: 'Security', baseCost: 4500, inCdeByDefault: false, description: 'Inspects and filters incoming web traffic to protect against web application attacks.' },
    { id: 'C-02', name: 'Next-Gen Firewall (NGFW)', type: 'Network', baseCost: 6000, inCdeByDefault: true, description: 'Performs deep packet inspection and network segmentation.' },
    { id: 'C-03', name: 'POS Terminal', type: 'Endpoint', baseCost: 800, inCdeByDefault: true, description: 'Point-of-sale device where card data is captured.' },
    { id: 'C-04', name: 'Customer Loyalty Database', type: 'Database', baseCost: 3000, inCdeByDefault: false, description: 'Stores customer marketing data, must be separated from CDE.' },
    { id: 'C-05', name: 'Legacy Unencrypted VoIP System', type: 'Network', baseCost: 500, inCdeByDefault: false, description: 'Transmits voice data unencrypted. A major risk if PANs are read over the phone.' },
    { id: 'C-06', name: 'Identity Provider (MFA)', type: 'Security', baseCost: 8500, inCdeByDefault: false, description: 'Enforces Multi-Factor Authentication for administrators and remote access.' },
    { id: 'C-07', name: 'E-commerce Web Server', type: 'Compute', baseCost: 2000, inCdeByDefault: true, description: 'Hosts the public-facing storefront and payment form.' },
    { id: 'C-08', name: 'CDE Database Server', type: 'Database', baseCost: 5000, inCdeByDefault: true, description: 'Secure vault for storing sensitive account data.' },
    { id: 'C-09', name: 'Bastion Host / Jump Server', type: 'Security', baseCost: 1500, inCdeByDefault: true, description: 'Secure gateway for administrative access to the CDE.' },
    { id: 'C-10', name: 'Hardware Security Module (HSM)', type: 'Security', baseCost: 15000, inCdeByDefault: true, description: 'Dedicated physical appliance for managing cryptographic keys securely.' },
    { id: 'C-11', name: 'Payment Gateway API', type: 'Service', baseCost: 2500, inCdeByDefault: true, description: 'Third-party connection for authorizing transactions.' },
    { id: 'C-12', name: 'Internal Admin Workstation', type: 'Endpoint', baseCost: 1200, inCdeByDefault: false, description: 'Employee machine used for managing systems.' },
    { id: 'C-13', name: 'Guest Wi-Fi Router', type: 'Network', baseCost: 200, inCdeByDefault: false, description: 'Public internet access. Must be strictly segmented from CDE.' },
    { id: 'C-14', name: 'SIEM Server', type: 'Security', baseCost: 12000, inCdeByDefault: false, description: 'Aggregates and analyzes system logs for threat detection.' },
    { id: 'C-15', name: 'Vulnerability Scanner', type: 'Security', baseCost: 3500, inCdeByDefault: false, description: 'Automated tool for discovering unpatched software and misconfigurations.' },
    { id: 'C-16', name: 'Corporate Email Server', type: 'Compute', baseCost: 1800, inCdeByDefault: false, description: 'Handles employee emails. High risk if PANs are transmitted via email.' },
    { id: 'C-17', name: 'Application Load Balancer', type: 'Network', baseCost: 2800, inCdeByDefault: true, description: 'Distributes incoming traffic across web servers and terminates TLS.' },
    { id: 'C-18', name: 'Tokenization Server', type: 'Security', baseCost: 9000, inCdeByDefault: true, description: 'Replaces sensitive PANs with non-sensitive surrogate tokens.' },
    { id: 'C-19', name: 'Backup Server (Tape/Cloud)', type: 'Storage', baseCost: 4000, inCdeByDefault: true, description: 'Stores backups. Must have identical security controls as the primary CDE.' },
    { id: 'C-20', name: 'Developer Sandbox Environment', type: 'Compute', baseCost: 1000, inCdeByDefault: false, description: 'Used for testing code. Must never contain live cardholder data.' }
  ] as Component[],

  panProtectionMethods: [
    { id: 'P-1', name: 'Strong Cryptography (e.g., AES-256)', isAcceptable: true, description: 'Encrypting data at rest using strong algorithms with proper key management.' },
    { id: 'P-2', name: 'Truncation', isAcceptable: true, description: 'Removing a segment of PAN (typically showing only first 6 and last 4 digits).' },
    { id: 'P-3', name: 'Index Tokens / Tokenization', isAcceptable: true, description: 'Replacing the PAN with a mathematically unrelated surrogate value.' },
    { id: 'P-4', name: 'One-way Hashes (Strong, Salted)', isAcceptable: true, description: 'Cryptographically hashing the entire PAN using strong algorithms and salts.' },
    { id: 'P-5', name: 'Base64 Encoding', isAcceptable: false, description: 'Encoding is not encryption and provides no confidentiality.' },
    { id: 'P-6', name: 'Proprietary Obfuscation', isAcceptable: false, description: 'Custom algorithms are typically weak and violate requirement 3.' },
    { id: 'P-7', name: 'Cleartext Storage', isAcceptable: false, description: 'Directly violates PCI DSS Requirement 3.' }
  ] as PanProtectionMethod[],

  vulnerabilities: [
    { id: 'V-1', name: 'Default Vendor Passwords Retained', violatesRequirementId: 'REQ-2', severity: 'Critical', description: 'Failing to change default credentials on network devices or applications.' },
    { id: 'V-2', name: 'Outdated SSL/TLS (e.g., TLS 1.0/1.1)', violatesRequirementId: 'REQ-4', severity: 'High', description: 'Using deprecated cryptographic protocols for data transmission.' },
    { id: 'V-3', name: 'Lack of MFA for Remote Admin Access', violatesRequirementId: 'REQ-8', severity: 'Critical', description: 'Allowing administrators to access the CDE remotely with only a password.' },
    { id: 'V-4', name: 'Storing Sensitive Authentication Data (SAD)', violatesRequirementId: 'REQ-3', severity: 'Critical', description: 'Storing CVV, track data, or PIN blocks after authorization.' },
    { id: 'V-5', name: 'Unsegmented Guest Wi-Fi', violatesRequirementId: 'REQ-1', severity: 'High', description: 'Allowing public Wi-Fi networks to route traffic to the CDE.' },
    { id: 'V-6', name: 'Missing Anti-Malware on POS', violatesRequirementId: 'REQ-5', severity: 'High', description: 'Endpoints that capture PAN lack protection against malware.' },
    { id: 'V-7', name: 'Logs Not Sent to Central Server', violatesRequirementId: 'REQ-10', severity: 'Medium', description: 'Audit trails exist but can be tampered with by an attacker on the local machine.' },
    { id: 'V-8', name: 'Live PAN in Developer Environment', violatesRequirementId: 'REQ-6', severity: 'High', description: 'Using production cardholder data in non-production testing environments.' }
  ] as Vulnerability[],

  // Helper functions
  helpers: {
    getRequirementsByGoal: (goalId: string): Requirement[] => {
      return PCIDSS_DB.requirements.filter(req => req.goalId === goalId);
    },
    getGoalById: (goalId: string): Goal | undefined => {
      return PCIDSS_DB.goals.find(g => g.id === goalId);
    },
    getVulnerabilitiesByRequirement: (reqId: string): Vulnerability[] => {
      return PCIDSS_DB.vulnerabilities.filter(v => v.violatesRequirementId === reqId);
    },
    isMethodCompliant: (methodId: string): boolean => {
      const method = PCIDSS_DB.panProtectionMethods.find(m => m.id === methodId);
      return method ? method.isAcceptable : false;
    }
  }
};
