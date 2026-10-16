export interface Term {
  term: string;
  definition: string;
}

export const terms: Term[] = [
  { term: 'SIEM', definition: 'Security Information and Event Management. Aggregates and analyzes log data to identify threats.' },
  { term: 'XDR', definition: 'Extended Detection and Response. Automatically collects and correlates data across multiple security layers.' },
  { term: 'HIDS', definition: 'Host-based Intrusion Detection System. Monitors internal systems, tracking changes to files and running processes.' },
  { term: 'FIM', definition: 'File Integrity Monitoring. Watches specific files and directories, alerting if unauthorized modifications occur.' },
  { term: 'Active Response', definition: "Wazuh's automated mechanism that runs a script to mitigate a threat immediately (like blocking an IP)." },
  { term: 'Wazuh Indexer', definition: 'A highly scalable, full-text search and analytics engine used to index and store alerts.' },
  { term: 'Wazuh Server', definition: 'Analyzes data received from the agents, triggering alerts when threats or anomalies are detected.' },
  { term: 'Wazuh Agent', definition: 'A small program installed on endpoints that monitors the system and forwards data to the server.' },
  { term: 'Vulnerability Detector', definition: 'Compares installed software on agents with known CVE databases to find unpatched vulnerabilities.' },
  { term: 'Syslog', definition: 'A standard protocol used for sending system log or event messages to a centralized server.' },
  { term: 'SCA', definition: 'Security Configuration Assessment. Checks system configurations against best practices like CIS benchmarks to identify misconfigurations.' },
  { term: 'MITRE ATT&CK', definition: 'A globally-accessible knowledge base of adversary tactics and techniques based on real-world observations. Wazuh maps alerts to this framework.' },
  { term: 'VirusTotal Integration', definition: 'Allows Wazuh to send file hashes to VirusTotal to determine if they are malicious based on dozens of antivirus engines.' },
  { term: 'Regulatory Compliance', definition: 'Wazuh automatically tags rules and generates dashboards for frameworks like PCI DSS, GDPR, HIPAA, and NIST to assist in audits.' },
  { term: 'Custom Rules & Decoders', definition: 'Allows you to teach Wazuh how to understand and alert on custom logs from proprietary or unsupported applications.' },
  { term: 'agent_control', definition: 'A command-line tool used on the Wazuh server to check the status of agents, restart them, or run active response actions manually.' },
];
