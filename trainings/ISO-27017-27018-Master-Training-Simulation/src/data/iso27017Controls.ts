import { IsoControl } from '../types';

export const ISO_27017_CONTROLS: IsoControl[] = [
  {
    code: 'CLD.6.3.1',
    title: 'Alignment of Security Responsibilities in Cloud Services',
    standard: 'ISO27017',
    clauseCategory: 'Organization of Information Security (Cloud Specific)',
    cspResponsibility: 'Define, document, and publish a clear breakdown of security responsibilities (Shared Responsibility Model) across IaaS, PaaS, and SaaS offerings.',
    cscResponsibility: 'Review and acknowledge responsibility matrix, ensuring customer-managed layers (e.g. OS patches, guest firewall, IAM policies, application code) are actively secured.',
    summary: 'Establishes clear segregation of security roles between Cloud Service Customer (CSC) and Cloud Service Provider (CSP).',
    detailedGuidance: `ISO/IEC 27017 clause CLD.6.3.1 expands standard ISO 27002 controls by requiring explicit definition of roles.
Key guidelines:
1. **IaaS**: CSP owns physical datacenter, hypervisor, and physical hardware. CSC owns guest OS, middleware, runtime, application, IAM, data, and network firewall configuration.
2. **PaaS**: CSP owns physical hardware, hypervisor, OS, and runtime framework. CSC owns application logic, custom code, and data governance.
3. **SaaS**: CSP owns infrastructure, platform, application code, and default security controls. CSC owns data access permissions, user identity administration, and endpoint security.
4. SLA contracts must explicitly declare points of contact for security incident escalation.`,
    realWorldScenario: 'An enterprise deployed a web server on AWS EC2 (IaaS). The database was compromised because the default port 3306 was exposed to 0.0.0.0/0. The customer blamed AWS, but under CLD.6.3.1, AWS provides security OF the cloud, while the customer is responsible for security IN the cloud (Security Group configuration).',
    keyTakeaway: 'Never assume the cloud provider manages your OS firewall or application security just because it is hosted on a cloud instance!',
    tags: ['Roles', 'Shared Responsibility', 'IaaS', 'PaaS', 'SaaS', 'Governance'],
  },
  {
    code: 'CLD.8.1.5',
    title: 'Removal of Cloud Service Customer Assets upon Contract Termination',
    standard: 'ISO27017',
    clauseCategory: 'Asset Management (Cloud Specific)',
    cspResponsibility: 'Provide automated capabilities or documented procedures for secure asset extraction, data wipe confirmation, and cryptographic erasure of multi-tenant media.',
    cscResponsibility: 'Retrieve all data assets prior to termination window expiry and verify cryptographic destruction confirmation from CSP.',
    summary: 'Specifies procedures and technical controls for data sanitization, asset retrieval, and media wiping when cloud agreements end.',
    detailedGuidance: `CLD.8.1.5 addresses the threat of lingering residual data in shared storage arrays or backup vaults after a customer leaves a CSP.
Requirements:
1. **Data Sanitization**: Physical media in multi-tenant clouds cannot be degaussed or destroyed per customer request without impacting other tenants. CSPs must use NIST SP 800-88 cryptographic sanitization or zero-overwrites.
2. **Retrieval Period**: CSCs must be given a defined grace period (e.g., 30–90 days) to download all raw assets, database dumps, and log archives in standard open formats.
3. **Written Attestation**: CSP must supply a formal Certificate of Destruction confirming that all copies across primary, secondary, and backup pools have been permanently erased.`,
    realWorldScenario: 'A healthcare client cancelled their cloud subscription. 6 months later, an unformatted backup block storage volume was reassigned to another customer, exposing un-sanitized patient records. Compliance audit failed under CLD.8.1.5.',
    keyTakeaway: 'Sanitization in cloud storage relies on cryptographic erasure and verified zeroization, accompanied by an explicit Certificate of Destruction.',
    tags: ['Asset Disposal', 'Data Sanitization', 'Termination', 'Multi-tenant Wiping'],
  },
  {
    code: 'CLD.9.5.1',
    title: 'Segregation in Virtual Machine Environments',
    standard: 'ISO27017',
    clauseCategory: 'Access Control & Virtualization Security',
    cspResponsibility: 'Implement hypervisor memory isolation, hardware-assisted virtualization security (VT-x/AMD-V), and cross-VM breach prevention.',
    cscResponsibility: 'Segregate internal application tiers (e.g., placing web frontends and database workloads into separate virtual networks or isolate sensitive microservices).',
    summary: 'Prevents side-channel memory leaks, VM breakouts, and unauthorized inter-tenant traffic across shared physical hypervisors.',
    detailedGuidance: `CLD.9.5.1 provides control measures specifically for virtual machine hypervisors and tenant isolation.
Core provisions:
1. **Hypervisor Isolation**: CSPs must harden hypervisors against Spectre/Meltdown CPU side-channel attacks and zero-day VM escape vulnerabilities.
2. **Virtual Switch & VLAN Isolation**: Virtual network interfaces of separate tenants must never cross-communicate unless explicitly routed with mutual authentication.
3. **No Co-location of Host & Guest Admin Interfaces**: Management traffic to hypervisors must run on isolated physical management networks unreachable from guest VMs.`,
    realWorldScenario: 'A malicious actor rented a cheap VM on a shared hypervisor and executed a hypervisor escape vulnerability to read raw memory buffers of a adjacent bank VM. ISO 27017 compliance requires CSPs to maintain micro-segmentation and microcode patches.',
    keyTakeaway: 'Hypervisor security is the foundation of multi-tenancy. Isolation must be validated at memory, CPU, and virtual network layers.',
    tags: ['Virtualization', 'VM Isolation', 'Hypervisor', 'Multi-Tenancy'],
  },
  {
    code: 'CLD.9.5.2',
    title: 'Virtual Machine Hardening & Configuration Management',
    standard: 'ISO27017',
    clauseCategory: 'Access Control (Cloud Systems)',
    cspResponsibility: 'Supply hardened base VM golden images, secure kernel templates, and patch baseline disclosures.',
    cscResponsibility: 'Maintain VM image patch integrity, disable unused ports/services, implement SSH key rotation, and remove default administrative credentials.',
    summary: 'Mandates baseline hardening, minimal attack surfaces, and secure configuration templates for cloud virtual instances.',
    detailedGuidance: `CLD.9.5.2 focuses on hardening guest virtual machine operating systems.
Guidelines:
1. **Golden Base Images**: Standardized VM templates (e.g., AMI, Compute Engine Images) must undergo security benchmark checks (CIS Benchmarks).
2. **Disable Unnecessary Daemon Services**: Default services like FTP, telnet, or unneeded RPC ports must be stripped out.
3. **Automated Vulnerability Scanning**: Continuous agentless or agent-based image scanning before VM instantiation.`,
    realWorldScenario: 'A dev team deployed a custom Linux VM from an unverified public repository containing an embedded backdoored SSH key. Harden your image pipeline with CIS benchmarks to satisfy CLD.9.5.2.',
    keyTakeaway: 'Always build cloud VMs from certified, minimal base images and enforce automated CIS benchmark configuration compliance.',
    tags: ['VM Hardening', 'Golden Images', 'CIS Benchmarks', 'Configuration'],
  },
  {
    code: 'CLD.12.1.5',
    title: 'Operational Security & Administrator Role Hardening',
    standard: 'ISO27017',
    clauseCategory: 'Operations Security (Cloud Management)',
    cspResponsibility: 'Enforce strictly segregated administrator roles, multi-factor authentication (MFA), hardware tokens, and Just-In-Time (JIT) elevated access for cloud infrastructure ops.',
    cscResponsibility: 'Enforce MFA across all cloud console users, restrict root user credentials, and utilize role-based access control (RBAC) with minimal privilege.',
    summary: 'Restricts and monitors hyperprivileged administrative activities across cloud management planes and tenant consoles.',
    detailedGuidance: `CLD.12.1.5 guards against administrative misuse and cloud management plane hijack.
Mandates:
1. **Dual-Control & JIT Elevation**: Cloud provider engineers cannot unilaterally access host hypervisors without customer ticket authorization and automated session recording.
2. **Mandatory MFA & Hardware Keys**: Passwords alone are strictly prohibited for cloud control panel access.
3. **Separation of Operational Duties**: Operational staff who manage hardware cannot manage encryption key stores or security logging servers.`,
    realWorldScenario: 'An attacker compromised an admin’s personal laptop without MFA. Because the cloud control panel allowed single-factor password login, the attacker deleted all production cloud instances. CLD.12.1.5 demands mandatory MFA and session limits.',
    keyTakeaway: 'The cloud management plane is the master key to your infrastructure. Enforce mandatory MFA, RBAC, and time-bound privilege elevation.',
    tags: ['Admin Security', 'MFA', 'Management Plane', 'Privilege Management'],
  },
  {
    code: 'CLD.12.4.5',
    title: 'Cloud Service Monitoring & Incident Isolation Logs',
    standard: 'ISO27017',
    clauseCategory: 'Operations Security (Logging & Incident Management)',
    cspResponsibility: 'Provide granular audit logs for cloud API events, hypervisor calls, resource creation, and network telemetry. Allow log export to customer SIEM.',
    cscResponsibility: 'Ingest cloud logs into central SIEM, set up real-time detection rules, and retain audit logs in tamper-proof Write-Once-Read-Many (WORM) storage.',
    summary: 'Ensures comprehensive logging of administrative API calls, cloud infrastructure events, and multi-tenant security telemetry.',
    detailedGuidance: `CLD.12.4.5 addresses cloud log visibility and integrity.
Key components:
1. **API Trail Logging**: Record who made the API call, timestamp, source IP, user identity, request parameters, and response status (e.g. AWS CloudTrail, GCP Cloud Audit Logs).
2. **NTP Clock Synchronization**: All host hypervisors and guest instances must synchronize to reliable stratum-1 network time servers.
3. **Immutability & Segregation**: Customer logs must be stored in encrypted buckets with object lock (WORM) to prevent attacker deletion post-breach.`,
    realWorldScenario: 'An insider threat deleted 10 storage buckets. Because Cloud Audit Logging was turned off to save storage costs, the team could not identify the compromised IAM credential. CLD.12.4.5 mandates persistent cloud audit logging.',
    keyTakeaway: 'Log every API call! Without tamper-proof cloud audit trails, forensic investigation during a cloud security breach is impossible.',
    tags: ['Audit Logs', 'Monitoring', 'WORM Storage', 'API Trail', 'Forensics'],
  },
  {
    code: 'CLD.13.1.4',
    title: 'Shared Network Environment & Virtual Network Segregation',
    standard: 'ISO27017',
    clauseCategory: 'Communications Security (Cloud Networks)',
    cspResponsibility: 'Provide software-defined networking (SDN) isolation, preventing packet sniffing across different tenant virtual subnets on physical network interface cards (NICs).',
    cscResponsibility: 'Configure Virtual Private Clouds (VPCs), private subnets, NAT gateways, and micro-segmentation security group rules.',
    summary: 'Guarantees network-level isolation between cloud customers sharing physical network infrastructure.',
    detailedGuidance: `CLD.13.1.4 addresses shared physical networking risks.
Core Controls:
1. **SDN Encapsulation**: Encapsulate tenant traffic using VXLAN or NVGRE protocols so packets cannot bleed into adjacent tenant switches.
2. **ARP & MAC Spoofing Defense**: Hypervisors must drop any unauthorized ARP responses or forged MAC addresses from guest instances.
3. **Egress Firewall Rules**: Restrict outbound connections from internal database subnets to prevent reverse shell callbacks during compromise.`,
    realWorldScenario: 'A rogue VM sent promiscuous ARP spoofing packets across the physical switch to capture neighboring traffic. The CSP failed CLD.13.1.4 because host SDN did not block forged ARP responses.',
    keyTakeaway: 'Virtual network isolation must prevent ARP/MAC spoofing and enforce strict subnet boundary firewalls.',
    tags: ['Network Segregation', 'VPC', 'SDN', 'Packet Sniffing', 'Firewall'],
  },
];
