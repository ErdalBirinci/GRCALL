export interface SoaControl {
  id: string;
  theme: string;
  control: string;
  applicable: boolean;
  justification: string;
}

export const initialSoaControls: SoaControl[] = [
  // Organizational Controls (5.1 - 5.37)
  { id: '5.1', theme: 'Organizational', control: 'Policies for information security', applicable: true, justification: 'Required by standard.' },
  { id: '5.2', theme: 'Organizational', control: 'Information security roles and responsibilities', applicable: true, justification: 'Roles defined in ISMS.' },
  { id: '5.3', theme: 'Organizational', control: 'Segregation of duties', applicable: true, justification: 'Implemented for conflict of interest avoidance.' },
  { id: '5.4', theme: 'Organizational', control: 'Management responsibilities', applicable: true, justification: 'Management commitment is required.' },
  { id: '5.5', theme: 'Organizational', control: 'Contact with authorities', applicable: true, justification: 'Required for incident reporting.' },
  { id: '5.6', theme: 'Organizational', control: 'Contact with special interest groups', applicable: true, justification: 'Maintained via industry forums.' },
  { id: '5.7', theme: 'Organizational', control: 'Threat intelligence', applicable: true, justification: 'Used for proactive security.' },
  { id: '5.8', theme: 'Organizational', control: 'Information security in project management', applicable: true, justification: 'Security is part of SDLC.' },
  { id: '5.9', theme: 'Organizational', control: 'Inventory of information and other associated assets', applicable: true, justification: 'Maintained in asset register.' },
  { id: '5.10', theme: 'Organizational', control: 'Acceptable use of information and other associated assets', applicable: true, justification: 'Acceptable Use Policy in place.' },
  { id: '5.11', theme: 'Organizational', control: 'Return of assets', applicable: true, justification: 'Part of offboarding process.' },
  { id: '5.12', theme: 'Organizational', control: 'Classification of information', applicable: true, justification: 'Information handling policy.' },
  { id: '5.13', theme: 'Organizational', control: 'Labeling of information', applicable: true, justification: 'Labels applied per classification.' },
  { id: '5.14', theme: 'Organizational', control: 'Information transfer', applicable: true, justification: 'Secure transfer mechanisms used.' },
  { id: '5.15', theme: 'Organizational', control: 'Access control', applicable: true, justification: 'Access Control Policy in place.' },
  
  // People Controls (6.1 - 6.8)
  { id: '6.1', theme: 'People', control: 'Screening', applicable: true, justification: 'Background checks performed.' },
  { id: '6.2', theme: 'People', control: 'Terms and conditions of employment', applicable: true, justification: 'Security responsibilities in contracts.' },
  { id: '6.3', theme: 'People', control: 'Information security awareness, education and training', applicable: true, justification: 'Annual training required.' },
  { id: '6.4', theme: 'People', control: 'Disciplinary process', applicable: true, justification: 'Documented in Employee Handbook.' },
  { id: '6.5', theme: 'People', control: 'Responsibilities after termination or change of employment', applicable: true, justification: 'Offboarding checklist enforced.' },
  { id: '6.6', theme: 'People', control: 'Confidentiality or non-disclosure agreements', applicable: true, justification: 'NDAs signed by all staff.' },
  { id: '6.7', theme: 'People', control: 'Remote working', applicable: true, justification: 'Remote work policy active.' },
  { id: '6.8', theme: 'People', control: 'Information security event reporting', applicable: true, justification: 'Incidents reported to Helpdesk.' },

  // Physical Controls (7.1 - 7.14)
  { id: '7.1', theme: 'Physical', control: 'Physical security perimeters', applicable: true, justification: 'Office access is badged.' },
  { id: '7.2', theme: 'Physical', control: 'Physical entry', applicable: true, justification: 'Logs maintained at reception.' },
  { id: '7.3', theme: 'Physical', control: 'Securing offices, rooms and facilities', applicable: true, justification: 'Sensitive areas restricted.' },
  { id: '7.4', theme: 'Physical', control: 'Physical security monitoring', applicable: true, justification: 'CCTV in place.' },
  { id: '7.5', theme: 'Physical', control: 'Protecting against physical and environmental threats', applicable: true, justification: 'Fire suppression and UPS active.' },
  { id: '7.6', theme: 'Physical', control: 'Working in secure areas', applicable: true, justification: 'Clean desk policy applies.' },
  { id: '7.7', theme: 'Physical', control: 'Clear desk and clear screen', applicable: true, justification: 'Auto-lock screens enforced.' },
  { id: '7.8', theme: 'Physical', control: 'Equipment siting and protection', applicable: true, justification: 'Servers in locked racks.' },
  { id: '7.9', theme: 'Physical', control: 'Security of assets off-premises', applicable: true, justification: 'Laptops encrypted.' },
  { id: '7.10', theme: 'Physical', control: 'Storage media', applicable: true, justification: 'Encrypted storage only.' },
  { id: '7.11', theme: 'Physical', control: 'Supporting utilities', applicable: true, justification: 'Backup power available.' },
  { id: '7.12', theme: 'Physical', control: 'Cabling security', applicable: true, justification: 'Cables protected from interception.' },
  { id: '7.13', theme: 'Physical', control: 'Equipment maintenance', applicable: true, justification: 'Regular maintenance scheduled.' },
  { id: '7.14', theme: 'Physical', control: 'Secure disposal or re-use of equipment', applicable: true, justification: 'Disks securely wiped.' },

  // Technological Controls (8.1 - 8.34)
  { id: '8.1', theme: 'Technological', control: 'User endpoint devices', applicable: true, justification: 'MDM solution deployed.' },
  { id: '8.2', theme: 'Technological', control: 'Privileged access rights', applicable: true, justification: 'PAM solution in place.' },
  { id: '8.3', theme: 'Technological', control: 'Information access restriction', applicable: true, justification: 'RBAC implemented.' },
  { id: '8.4', theme: 'Technological', control: 'Access to source code', applicable: true, justification: 'GitHub access restricted.' },
  { id: '8.5', theme: 'Technological', control: 'Secure authentication', applicable: true, justification: 'MFA required everywhere.' },
  { id: '8.6', theme: 'Technological', control: 'Capacity management', applicable: true, justification: 'Cloud auto-scaling used.' },
  { id: '8.7', theme: 'Technological', control: 'Protection against malware', applicable: true, justification: 'EDR deployed on endpoints.' },
  { id: '8.8', theme: 'Technological', control: 'Management of technical vulnerabilities', applicable: true, justification: 'Monthly vulnerability scans.' },
  { id: '8.9', theme: 'Technological', control: 'Configuration management', applicable: true, justification: 'Infrastructure as Code.' },
  { id: '8.10', theme: 'Technological', control: 'Information deletion', applicable: true, justification: 'Retention policy defined.' },
  { id: '8.11', theme: 'Technological', control: 'Data masking', applicable: true, justification: 'PII masked in non-prod.' },
  { id: '8.12', theme: 'Technological', control: 'Data leakage prevention', applicable: true, justification: 'DLP tools active.' },
  { id: '8.13', theme: 'Technological', control: 'Information backup', applicable: true, justification: 'Daily backups configured.' },
  { id: '8.14', theme: 'Technological', control: 'Redundancy of information processing facilities', applicable: true, justification: 'Multi-AZ deployment.' },
  { id: '8.15', theme: 'Technological', control: 'Logging', applicable: true, justification: 'Centralized log management.' },
  { id: '8.16', theme: 'Technological', control: 'Monitoring activities', applicable: true, justification: 'SIEM deployed.' },
  { id: '8.17', theme: 'Technological', control: 'Clock synchronization', applicable: true, justification: 'NTP servers used.' },
  { id: '8.18', theme: 'Technological', control: 'Use of privileged utility programs', applicable: true, justification: 'Restricted to admins.' },
  { id: '8.19', theme: 'Technological', control: 'Installation of software on operational systems', applicable: true, justification: 'Change management required.' },
  { id: '8.20', theme: 'Technological', control: 'Networks security', applicable: true, justification: 'Firewalls and VPN used.' },
  { id: '8.21', theme: 'Technological', control: 'Security of network services', applicable: true, justification: 'Service agreements in place.' },
  { id: '8.22', theme: 'Technological', control: 'Segregation of networks', applicable: true, justification: 'VLANs implemented.' },
  { id: '8.23', theme: 'Technological', control: 'Web filtering', applicable: true, justification: 'Corporate proxies block malicious sites.' },
  { id: '8.24', theme: 'Technological', control: 'Use of cryptography', applicable: true, justification: 'Encryption at rest and in transit.' },
  { id: '8.25', theme: 'Technological', control: 'Secure development life cycle', applicable: true, justification: 'DevSecOps integrated.' },
  { id: '8.26', theme: 'Technological', control: 'Application security requirements', applicable: true, justification: 'Threat modeling performed.' },
  { id: '8.27', theme: 'Technological', control: 'Secure system architecture and engineering principles', applicable: true, justification: 'Zero Trust architecture.' },
  { id: '8.28', theme: 'Technological', control: 'Secure coding', applicable: true, justification: 'SAST/DAST tools used.' },
  { id: '8.29', theme: 'Technological', control: 'Security testing in development and acceptance', applicable: true, justification: 'Pentesting conducted.' },
  { id: '8.30', theme: 'Technological', control: 'Outsourced development', applicable: true, justification: 'Vendor security reviewed.' },
  { id: '8.31', theme: 'Technological', control: 'Separation of development, test and production environments', applicable: true, justification: 'Strict segregation.' },
  { id: '8.32', theme: 'Technological', control: 'Change management', applicable: true, justification: 'CAB approval required.' },
  { id: '8.33', theme: 'Technological', control: 'Test information', applicable: true, justification: 'Anonymized data used.' },
  { id: '8.34', theme: 'Technological', control: 'Protection of information systems during audit testing', applicable: true, justification: 'Audit tests scheduled during maintenance.' },
];
