export interface TemplateData {
  title: string;
  clause: string;
  description: string;
  content: string;
}

export const templatesData: TemplateData[] = [
  {
    title: "Information Security Policy",
    clause: "Clause 5.2",
    description: "The top-level policy defining the organization's information security objectives and management commitment.",
    content: `# Information Security Policy

## Document Control
| Version | Date | Author | Description |
|---|---|---|---|
| {{VERSION}} | {{DATE}} | {{CISO_NAME}} | Initial version |

## 1. Purpose
The purpose of this Information Security Policy is to protect the information assets of {{COMPANY_NAME}} against all threats, internal or external, deliberate or accidental, to ensure business continuity, minimize business damage, and maximize return on investments and business opportunities.

## 2. Scope
This policy applies to all information, systems, facilities, programs, data, networks, and all users of technology resources at {{COMPANY_NAME}}, including employees, contractors, vendors, and other third parties.

## 3. Policy Statement
{{COMPANY_NAME}} is committed to:
- Establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS) in accordance with the requirements of ISO/IEC 27001:2022.
- Satisfying applicable requirements related to information security.
- Setting information security objectives.

## 4. Responsibilities
- **{{CISO_NAME}}**: Responsible for the direct management of the ISMS and its processes.
- **Management**: Responsible for ensuring that this policy is implemented within their respective departments.
- **All Employees and Contractors**: Responsible for adhering to this policy and protecting the information assets of {{COMPANY_NAME}}.

## 5. Exceptions
Any exceptions to this policy must be documented and formally approved by {{APPROVING_AUTHORITY_TITLE}}.

## 6. Review
This policy will be reviewed at least annually, or when significant changes occur, to ensure its continuing suitability, adequacy, and effectiveness.`
  },
  {
    title: "ISMS Scope Document",
    clause: "Clause 4.3",
    description: "Defines the boundaries and applicability of the Information Security Management System.",
    content: `# ISMS Scope Document

## Document Control
| Version | Date | Author | Description |
|---|---|---|---|
| {{VERSION}} | {{DATE}} | {{CISO_NAME}} | Initial version |

## 1. Introduction
This document defines the scope of the Information Security Management System (ISMS) for {{COMPANY_NAME}} in accordance with the requirements of ISO/IEC 27001:2022 Clause 4.3.

## 2. Organizational Boundaries
The ISMS applies to the following organizational units and locations:
- **Headquarters**: {{HEADQUARTERS_ADDRESS}}
- **Departments Included**: {{INCLUDED_DEPARTMENTS}}

## 3. Information and Communication Technology (ICT) Boundaries
The ISMS covers the following IT infrastructure, networks, and applications used to support the business processes:
- **Core Systems**: {{CORE_SYSTEMS_LIST}}
- **Cloud Environments**: {{CLOUD_ENVIRONMENTS}}

## 4. Interfaces and Dependencies
The ISMS boundaries interface with the following external parties and systems:
- **Key Suppliers**: {{KEY_SUPPLIERS}}
- **Outsourced Processes**: {{OUTSOURCED_PROCESSES}}

## 5. Exclusions
The following areas are explicitly excluded from the ISMS scope, with justification:
- **Excluded Area 1**: {{EXCLUSION_DESCRIPTION}} (Justification: {{EXCLUSION_JUSTIFICATION}})

## 6. Approval
This ISMS Scope is approved by top management.
**Name**: {{TOP_MANAGEMENT_NAME}}
**Title**: {{TOP_MANAGEMENT_TITLE}}
**Date**: {{DATE}}`
  },
  {
    title: "Access Control Policy",
    clause: "Annex A 5.15",
    description: "Establishes rules and guidelines for controlling access to information and systems.",
    content: `# Access Control Policy

## Document Control
| Version | Date | Author | Description |
|---|---|---|---|
| {{VERSION}} | {{DATE}} | {{IT_SECURITY_MANAGER_NAME}} | Initial version |

## 1. Purpose
The purpose of this policy is to establish the rules for granting, monitoring, and revoking access to {{COMPANY_NAME}}'s information systems, networks, and physical locations.

## 2. Scope
This policy applies to all systems, applications, networks, and physical locations owned or managed by {{COMPANY_NAME}}.

## 3. Access Control Principles
Access to information and systems will be granted based on the following principles:
- **Need-to-Know**: Access is granted only to information required to perform assigned duties.
- **Least Privilege**: Users are granted the minimum level of access necessary for their role.
- **Role-Based Access Control (RBAC)**: Where possible, access rights will be assigned to roles rather than individuals.

## 4. User Access Management
- **Provisioning**: Access must be formally requested, authorized by {{APPROVING_MANAGER_TITLE}}, and provisioned by the IT department.
- **Review**: Access rights must be reviewed at regular intervals, at least {{REVIEW_FREQUENCY}}.
- **Revocation**: Access must be revoked immediately upon termination of employment or contract, or when a user's role changes.

## 5. Authentication and Passwords
- All users must authenticate using strong passwords and {{MFA_REQUIREMENT}}.
- Passwords must be at least {{MINIMUM_PASSWORD_LENGTH}} characters long and complexity rules must be enforced.

## 6. Privileged Access
The allocation and use of privileged access rights (e.g., administrator accounts) will be strictly restricted and controlled. Privileged accounts must not be used for daily operational activities.

## 7. Responsibilities
- **{{IT_DEPARTMENT_NAME}}**: Responsible for implementing and maintaining technical access controls.
- **Information Owners**: Responsible for determining appropriate access rights for their assets.`
  },
  {
    title: "Incident Response Plan",
    clause: "Annex A 5.24 - 5.28",
    description: "Framework for detecting, responding to, and recovering from information security incidents.",
    content: `# Information Security Incident Response Plan

## Document Control
| Version | Date | Author | Description |
|---|---|---|---|
| {{VERSION}} | {{DATE}} | {{CISO_NAME}} | Initial version |

## 1. Purpose
The purpose of this Information Security Incident Response Plan is to establish a framework for detecting, responding to, and recovering from information security incidents at {{COMPANY_NAME}}, ensuring compliance with ISO 27001 Annex A 5.24 through 5.28.

## 2. Scope
This plan applies to all employees, contractors, and third-party users who interact with {{COMPANY_NAME}}'s information assets.

## 3. Roles and Responsibilities
- **Incident Response Team (IRT)**: Led by the {{CISO_NAME}}, responsible for executing this plan.
- **Employees**: Required to report suspected security incidents immediately.

## 4. Incident Management Process
### 4.1 Preparation and Planning
{{COMPANY_NAME}} maintains necessary tools, processes, and training to handle incidents effectively.

### 4.2 Detection and Reporting (A 5.24, A 5.25)
All suspected information security events must be reported to the IT Helpdesk or {{CISO_NAME}} within {{REPORTING_TIMEFRAME_HOURS}} hours. Employees shall not attempt to investigate incidents themselves.

### 4.3 Assessment and Decision (A 5.26)
The IRT will assess reported events to determine if they classify as security incidents and assign a severity level (Low, Medium, High, Critical).

### 4.4 Response and Containment (A 5.27)
For confirmed incidents, the IRT will take immediate steps to contain the threat, mitigate vulnerabilities, and prevent further unauthorized access or data loss.

### 4.5 Eradication and Recovery
The IRT will remove the threat from the environment and restore affected systems from trusted backups to normal business operations.

### 4.6 Post-Incident Review and Learning (A 5.28)
Following the resolution of a major incident, a post-incident review will be conducted to identify root causes and implement corrective actions to prevent recurrence. Evidence will be preserved securely.

## 5. Contact Information
- **CISO / IRT Lead**: {{CISO_CONTACT}}
- **External Authorities**: Notified as required by law.`
  },
  {
    title: "Business Continuity & Disaster Recovery Plan",
    clause: "Annex A 5.29 - 5.30",
    description: "Procedures to ensure that critical business operations and information security are maintained during a disaster.",
    content: `# Business Continuity & Disaster Recovery Plan

## Document Control
| Version | Date | Author | Description |
|---|---|---|---|
| {{VERSION}} | {{DATE}} | {{CISO_NAME}} | Initial version |

## 1. Purpose
This plan outlines the procedures to ensure that {{COMPANY_NAME}} can maintain or rapidly restore critical business operations and information security during and after an adverse event, in accordance with ISO 27001 Annex A 5.29 and 5.30.

## 2. Scope
This plan covers the recovery of critical IT infrastructure, applications, and business processes for {{COMPANY_NAME}}.

## 3. Business Impact Analysis (BIA) and Objectives
Based on the organizational BIA, the following recovery objectives have been established for critical systems:
- **Recovery Time Objective (RTO)**: Maximum acceptable downtime is {{RTO_HOURS}} hours.
- **Recovery Point Objective (RPO)**: Maximum acceptable data loss is {{RPO_HOURS}} hours.

## 4. ICT Readiness for Business Continuity (A 5.30)
{{COMPANY_NAME}} ensures ICT readiness through:
- Redundant infrastructure for critical services.
- Regular backups stored in a geographically separate and secure location.
- Automated failover mechanisms where applicable.

## 5. Information Security During Disruption (A 5.29)
During a disaster or disruption, information security controls will continue to operate as planned. If standard controls cannot be maintained, compensatory controls approved by the {{CISO_NAME}} must be implemented to protect confidentiality, integrity, and availability.

## 6. Disaster Recovery Procedures
1. **Activation**: The plan is activated by the Incident Management Team.
2. **Communication**: Stakeholders will be notified via alternative communication channels.
3. **Execution**: IT personnel will restore systems in priority order.
4. **Resumption**: Business units will verify system integrity and resume operations.

## 7. Testing and Review
This plan will be tested and exercised at least annually. Test results will be documented, and the plan will be updated to address any identified gaps.`
  },
  {
    title: "Cryptography Policy",
    clause: "Annex A 8.24",
    description: "Defines the rules for the effective use of cryptographic controls.",
    content: `# Cryptography Policy

## Document Control
| Version | Date | Author | Description |
|---|---|---|---|
| {{VERSION}} | {{DATE}} | {{CISO_NAME}} | Initial version |

## 1. Purpose
The purpose of this Cryptography Policy is to define the rules for the effective use of cryptographic controls to protect the confidentiality, authenticity, and integrity of information at {{COMPANY_NAME}}, adhering to ISO 27001 Annex A 8.24.

## 2. Scope
This policy applies to all systems, applications, and storage media that process or store sensitive information belonging to {{COMPANY_NAME}}.

## 3. Cryptographic Controls Use
- **Data at Rest**: All confidential and restricted data stored on laptops, mobile devices, portable media, and cloud databases must be encrypted using industry-standard algorithms (e.g., AES-256).
- **Data in Transit**: All sensitive data transmitted over external networks or the internet must be encrypted using secure protocols (e.g., TLS 1.2 or higher).

## 4. Key Management
The secure management of cryptographic keys is critical to the effectiveness of encryption.
- Keys must be generated, stored, and archived securely.
- Access to cryptographic keys is restricted to authorized personnel based on the principle of least privilege.
- Keys must be rotated periodically and immediately if a compromise is suspected.
- {{CISO_NAME}} oversees the key management lifecycle.

## 5. Compliance
The use of cryptography must comply with all relevant legal, statutory, and regulatory requirements applicable to {{COMPANY_NAME}}. Unauthorized use of cryptographic tools is strictly prohibited.`
  },
  {
    title: "Secure Software Development Policy",
    clause: "Annex A 8.25 - 8.28",
    description: "Ensures information security is designed and implemented within the software development lifecycle.",
    content: `# Secure Software Development Policy

## Document Control
| Version | Date | Author | Description |
|---|---|---|---|
| {{VERSION}} | {{DATE}} | {{CISO_NAME}} | Initial version |

## 1. Purpose
To ensure that information security is designed and implemented within the software development lifecycle (SDLC) at {{COMPANY_NAME}}, complying with ISO 27001 Annex A 8.25 through 8.28.

## 2. Scope
This policy applies to all internal software development, outsourced development, and system integrations managed by {{COMPANY_NAME}}.

## 3. Secure Development Lifecycle (A 8.25)
Information security must be integrated into all phases of the SDLC:
- **Requirements**: Security requirements must be defined and documented for new systems and enhancements.
- **Design**: Threat modeling and secure architecture principles must be applied.
- **Coding**: Developers must adhere to secure coding guidelines (e.g., OWASP Top 10) to prevent common vulnerabilities.

## 4. Security Application Requirements (A 8.26)
All business applications must include security controls to protect against misuse and unauthorized access, validating all inputs, managing sessions securely, and logging security events.

## 5. Secure System Architecture and Engineering Principles (A 8.27)
{{COMPANY_NAME}} follows secure engineering principles, ensuring defense-in-depth, fail-safe defaults, and separation of environments (Development, Testing, and Production).

## 6. Secure Coding (A 8.28)
- Source code must be maintained in a secure version control system.
- Static Application Security Testing (SAST) and manual code reviews must be conducted before merging code to the main branch.
- Developers must receive regular secure coding training.
- External libraries and open-source components must be vetted for vulnerabilities before use.

## 7. Testing and Deployment
- Dynamic Application Security Testing (DAST) and vulnerability scanning must be performed on testing environments prior to release.
- Production deployments must follow the formal change management process.`
  },
  {
    title: "Physical and Environmental Security Policy",
    clause: "Annex A 7.1 - 7.14",
    description: "Guidelines to prevent unauthorized physical access, damage, and interference to the organization's information and facilities.",
    content: `# Physical and Environmental Security Policy\n\n## Document Control\n| Version | Date | Author | Description |\n|---|---|---|---|\n| {{VERSION}} | {{DATE}} | {{CISO_NAME}} | Initial version |\n\n## 1. Purpose\nThe purpose of this policy is to prevent unauthorized physical access, damage, and interference to {{COMPANY_NAME}}'s information and facilities, ensuring compliance with ISO 27001 Annex A 7.1 through 7.14.\n\n## 2. Scope\nThis policy applies to all physical premises, secure areas, offices, and equipment owned, leased, or managed by {{COMPANY_NAME}}.\n\n## 3. Secure Areas and Physical Entry Controls (A 7.1, 7.2)\n- **Secure Areas**: Critical facilities (e.g., server rooms, archives) must be protected by appropriate entry controls to ensure that only authorized personnel are allowed access.\n- **Access Control**: All access points must be secured with physical or electronic locks. Access rights must be regularly reviewed.\n- **Visitors**: Visitors must be authenticated, registered in the {{VISITOR_LOG_SYSTEM}}, and escorted by an authorized employee at all times while in secure areas.\n\n## 4. Protection against External and Environmental Threats (A 7.4, 7.5)\n- Facilities must be designed and equipped to safeguard against natural disasters, malicious attacks, or accidents.\n- Equipment must be protected from power failures, anomalies, and environmental hazards (e.g., fire, water).\n\n## 5. Working in Secure Areas (A 7.6)\n- Personnel working in secure areas must be aware of and adhere to specific security procedures.\n- Unsupervised work in secure areas should be avoided where possible.\n\n## 6. Clear Desk and Clear Screen Policy (A 7.7)\n- **Clear Desk**: Papers and removable storage media containing sensitive information must be locked away when not in use.\n- **Clear Screen**: Computers and terminals must be locked (e.g., password-protected screen saver) when left unattended, and logged off at the end of the working day.\n\n## 7. Equipment Security (A 7.8 - 7.14)\n- **Siting and Protection**: Equipment must be sited and protected to reduce risks from environmental threats and unauthorized access.\n- **Off-site Assets**: Equipment taken off-site requires prior authorization and must be protected adequately.\n- **Disposal**: Storage media must be securely wiped or physically destroyed prior to disposal to prevent data leakage.`
  },
  {
    title: "Network Security Policy",
    clause: "Annex A 8.20, 8.22",
    description: "Rules for the protection of networks and the supporting infrastructure against threats and unauthorized access.",
    content: `# Network Security Policy\n\n## Document Control\n| Version | Date | Author | Description |\n|---|---|---|---|\n| {{VERSION}} | {{DATE}} | {{CISO_NAME}} | Initial version |\n\n## 1. Purpose\nThe purpose of this Network Security Policy is to ensure the protection of networks and supporting infrastructure against threats, unauthorized access, and disruption, complying with ISO 27001 Annex A 8.20 and 8.22.\n\n## 2. Scope\nThis policy applies to all internal and external networks, wireless networks, and network equipment managed by or on behalf of {{COMPANY_NAME}}.\n\n## 3. Network Controls (A 8.20)\n- **Architecture**: The network must be architected with security in mind, utilizing firewalls, Intrusion Detection/Prevention Systems (IDS/IPS), and proper routing controls.\n- **Management**: Network equipment configurations must be strictly managed, version-controlled, and regularly audited.\n- **Monitoring**: Network traffic must be continuously monitored for suspicious activity or policy violations.\n\n## 4. Network Segregation (A 8.22)\n- The corporate network must be segregated into distinct security zones (e.g., Demilitarized Zone (DMZ), internal corporate network, guest network) based on risk assessment and business needs.\n- Access between distinct network segments must be controlled by strict firewall rules applying the principle of least privilege.\n\n## 5. Wireless Networking\n- **Corporate Wi-Fi**: Must be secured using strong encryption (e.g., WPA3) and require secure authentication (e.g., 802.1X).\n- **Guest Wi-Fi**: Must be physically or logically isolated from the internal corporate network. Guest access should require acknowledgment of an acceptable use policy.\n\n## 6. Remote Access\n- All remote access to the internal network (e.g., by employees or third parties) must be conducted through secure, encrypted connections (e.g., VPN) and require Multi-Factor Authentication (MFA).`
  },
  {
    title: "Acceptable Use, Teleworking & BYOD Policy",
    clause: "Annex A 5.10, 8.1, 6.7",
    description: "Rules for acceptable use of information assets, remote working security, and Bring Your Own Device practices.",
    content: `# Acceptable Use, Teleworking & BYOD Policy\n\n## Document Control\n| Version | Date | Author | Description |\n|---|---|---|---|\n| {{VERSION}} | {{DATE}} | {{CISO_NAME}} | Initial version |\n\n## 1. Purpose\nTo establish rules for the acceptable use of information assets, outline security requirements for remote working (teleworking), and define guidelines for Bring Your Own Device (BYOD) practices at {{COMPANY_NAME}}, adhering to ISO 27001 Annex A 5.10, 8.1, and 6.7.\n\n## 2. Scope\nThis policy applies to all employees, contractors, and third parties utilizing {{COMPANY_NAME}}'s information assets, whether on-premises or remotely.\n\n## 3. Acceptable Use of Assets (A 5.10, 8.1)\n- **Authorized Use**: Assets must be used primarily for business purposes. Limited personal use is permitted if it does not interfere with productivity or violate security policies.\n- **Prohibited Use**: Users must not use corporate assets to access, store, or transmit illegal, offensive, or malicious material. Unauthorized installation of software is strictly forbidden.\n- **User Responsibilities**: Users are responsible for safeguarding the assets assigned to them, maintaining password confidentiality, and reporting lost or stolen devices immediately.\n\n## 4. Teleworking / Remote Work (A 6.7)\n- **Physical Security**: Remote workers must ensure that screens are not visible to unauthorized persons and that corporate devices are physically secured when not in use.\n- **Network Security**: Users must connect to the corporate network via an approved VPN. The use of unsecured public Wi-Fi for handling sensitive company data is prohibited.\n- **Data Storage**: Corporate data must not be permanently stored on personal, non-managed devices or unauthorized cloud storage services.\n\n## 5. Bring Your Own Device (BYOD)\n- **Approval**: Personal devices must be formally approved by IT before being used to access corporate data (e.g., emails, internal applications).\n- **Security Controls**: Approved BYOD devices must have active lock screens (PIN/Biometric), up-to-date operating systems, and installed Mobile Device Management (MDM) software if mandated by {{COMPANY_NAME}}.\n- **Right to Wipe**: {{COMPANY_NAME}} reserves the right to remotely wipe corporate data from personal devices in the event of loss, theft, or termination of employment.`
  },
  {
    title: "Information Backup and Data Retention Policy",
    clause: "Annex A 8.13, 8.10",
    description: "Procedures for backup, testing, and secure retention/deletion of information assets.",
    content: `# Information Backup and Data Retention Policy\n\n## Document Control\n| Version | Date | Author | Description |\n|---|---|---|---|\n| {{VERSION}} | {{DATE}} | {{CISO_NAME}} | Initial version |\n\n## 1. Purpose\nTo define the procedures for backing up information, testing recovery capabilities, and managing the secure retention and deletion of data at {{COMPANY_NAME}}, in accordance with ISO 27001 Annex A 8.13 and 8.10.\n\n## 2. Scope\nThis policy covers all critical business data, databases, system configurations, and applications across {{COMPANY_NAME}}'s IT infrastructure.\n\n## 3. Information Backup (A 8.13)\n- **Backup Frequency**: Critical systems and data must be backed up at least {{BACKUP_FREQUENCY}} (e.g., daily).\n- **Storage Location**: Backup copies must be stored securely in an off-site location or an isolated cloud environment, physically and logically separated from the primary data source.\n- **Encryption**: Backups containing sensitive or confidential data must be encrypted at rest.\n\n## 4. Backup Testing and Restoration\n- **Verification**: Backup jobs must be monitored daily to ensure successful completion. Failures must be alerted and resolved promptly.\n- **Restoration Testing**: IT must perform periodic restoration tests (at least bi-annually) to verify the integrity of the backup media and the ability to meet the defined Recovery Time Objectives (RTO).\n\n## 5. Data Retention and Deletion (A 8.10)\n- **Retention Periods**: Data must be retained only for as long as necessary to fulfill its intended business purpose or to comply with applicable legal, regulatory, and contractual requirements.\n- **Information Deletion**: When data reaches the end of its retention period, it must be securely deleted or irreversibly anonymized.\n- **Media Sanitization**: Storage media containing sensitive information must undergo secure wiping or physical destruction prior to disposal or reuse, preventing any possibility of data recovery.\n\n## 6. Responsibilities\n- **IT Operations**: Responsible for configuring, scheduling, and monitoring backups, as well as executing data deletion procedures.\n- **Data Owners**: Responsible for defining data retention requirements based on business needs and compliance obligations.`
  }
];
export const templates: Record<string, string> = templatesData.reduce((acc, curr) => {  acc[curr.title] = curr.content;  return acc;}, {} as Record<string, string>);
