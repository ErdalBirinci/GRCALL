import { CompensatingControl } from '../types';

export const COMPENSATING_CONTROLS_CATALOG: CompensatingControl[] = [
  {
    id: 'ctrl-net-seg',
    name: 'Network Micro-Segmentation & Isolated VNet',
    category: 'preventative',
    description: 'Isolates non-compliant workloads into an air-gapped Virtual Network (VNet) with zero inbound internet exposure and strict egress firewall rules.',
    costFrictionScore: 2,
    riskMitigationScore: 4,
    auditWeight: 5,
    nistReference: 'NIST SP 800-53 SC-7 (Boundary Protection)',
    isoReference: 'ISO 27001 Annex A.8.20 (Network Security)',
    implementationTimeDays: 1
  },
  {
    id: 'ctrl-kms-cmk',
    name: 'Tenant KMS Enclave with Customer-Managed Keys (BYOK)',
    category: 'compensating',
    description: 'Provides tenant-isolated encryption keys hosted in HSMs where the client holds revocation authority, offsetting raw data retention exceptions.',
    costFrictionScore: 3,
    riskMitigationScore: 5,
    auditWeight: 5,
    nistReference: 'NIST SP 800-53 SC-13 (Cryptographic Protection)',
    isoReference: 'ISO 27001 Annex A.8.24 (Use of Cryptography)',
    implementationTimeDays: 3
  },
  {
    id: 'ctrl-jit-access',
    name: 'Just-In-Time (JIT) Telemetry & Ephemeral IAM Roles',
    category: 'preventative',
    description: 'Enforces temporary 2-hour privileged access requests with mandatory multi-party approval and automated key revocation.',
    costFrictionScore: 2,
    riskMitigationScore: 4,
    auditWeight: 4,
    nistReference: 'NIST SP 800-53 AC-2 (Account Management)',
    isoReference: 'ISO 27001 Annex A.5.18 (Access Rights)',
    implementationTimeDays: 2
  },
  {
    id: 'ctrl-canary-siem',
    name: 'High-Fidelity Honeytoken Canaries & 24/7 SIEM Alerts',
    category: 'detective',
    description: 'Deploys synthetic data honeytokens and real-time SIEM behavioral rules to alert SOC within 30 seconds of unauthorized access attempts.',
    costFrictionScore: 1,
    riskMitigationScore: 4,
    auditWeight: 4,
    nistReference: 'NIST SP 800-53 AU-6 (Audit Review & Reporting)',
    isoReference: 'ISO 27001 Annex A.8.16 (Monitoring Activities)',
    implementationTimeDays: 1
  },
  {
    id: 'ctrl-synthetic-masking',
    name: 'Dynamic Data Masking & Synthetic Data Injection',
    category: 'compensating',
    description: 'Replaces sensitive production PII with obfuscated synthetic tokens in staging environments, mitigating data retention risk.',
    costFrictionScore: 3,
    riskMitigationScore: 5,
    auditWeight: 5,
    nistReference: 'NIST SP 800-53 SI-12 (Information Handling)',
    isoReference: 'ISO 27001 Annex A.8.11 (Data Masking)',
    implementationTimeDays: 2
  },
  {
    id: 'ctrl-ebpf-light',
    name: 'Lightweight eBPF Behavioral Kernel Monitor',
    category: 'detective',
    description: 'Replaces heavy endpoint security agents with kernel-level eBPF probes that monitor syscalls without impeding build CPU speed.',
    costFrictionScore: 1,
    riskMitigationScore: 3,
    auditWeight: 4,
    nistReference: 'NIST SP 800-53 SI-4 (System Monitoring)',
    isoReference: 'ISO 27001 Annex A.8.16 (Monitoring Activities)',
    implementationTimeDays: 1
  },
  {
    id: 'ctrl-auto-sunset',
    name: 'Automated 90-Day Kill Switch & Revocation Bot',
    category: 'corrective',
    description: 'Deploys an automated CI/CD bot that revokes API keys and shuts down exempted test environments upon reaching the sunset expiration date.',
    costFrictionScore: 2,
    riskMitigationScore: 5,
    auditWeight: 5,
    nistReference: 'NIST SP 800-53 CM-3 (Configuration Change Control)',
    isoReference: 'ISO 27001 Annex A.8.9 (Configuration Management)',
    implementationTimeDays: 1
  }
];
