export type ProductCategory = "Default" | "Important Class I" | "Important Class II" | "Critical";

export interface Requirement {
  id: string;
  title: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  riskLevel: "Low" | "Medium" | "High" | "Extreme";
}

export const CRA_DB = {
  categories: {
    "Default": {
      name: "Default",
      description: "Default category for all products with digital elements (PDEs) not listed in Class I, Class II, or Critical. Usually requires a self-assessment of conformity.",
    },
    "Important Class I": {
      name: "Important Class I",
      description: "Products with core cybersecurity functions or substantial risk. Examples: password managers, firewalls, network interfaces. Requires standard conformity assessment, potentially involving a third party.",
    },
    "Important Class II": {
      name: "Important Class II",
      description: "Products with highly critical functions where failure leads to systemic risks. Examples: operating systems, industrial IoT, hypervisors. Requires stricter third-party conformity assessment.",
    },
    "Critical": {
      name: "Critical",
      description: "Highly critical hardware/software. Examples: smart meters, smart cards. Requires European cybersecurity certificates.",
    }
  },

  essentialRequirements: [
    {
      id: "REQ-1",
      title: "No Known Exploitable Vulnerabilities",
      description: "Products must be delivered without any known exploitable vulnerabilities."
    },
    {
      id: "REQ-2",
      title: "Secure by Default",
      description: "Products must be designed and developed with a secure-by-default configuration, including the possibility to reset to its original state."
    },
    {
      id: "REQ-3",
      title: "Access Control",
      description: "Ensure protection from unauthorized access via robust authentication systems, identity management, and principle of least privilege."
    },
    {
      id: "REQ-4",
      title: "Data Minimization",
      description: "Products should only process data that is strictly necessary for their intended function."
    },
    {
      id: "REQ-5",
      title: "Cryptography",
      description: "Protect the confidentiality and integrity of stored and transmitted data using state-of-the-art encryption mechanisms."
    },
    {
      id: "REQ-6",
      title: "Integrity Verification",
      description: "Protect the integrity of the product and its updates. Mechanisms must be in place to verify the authenticity of software."
    },
    {
      id: "REQ-7",
      title: "Security Logging",
      description: "Record and make accessible security-relevant events, logging anomalies and errors to help detect cyber incidents."
    }
  ] as Requirement[],

  vulnerabilityHandling: [
    {
      id: "VUL-1",
      title: "Software Bill of Materials (SBOM)",
      description: "Identify and document all vulnerabilities and components. Generate and maintain an up-to-date SBOM."
    },
    {
      id: "VUL-2",
      title: "Coordinated Vulnerability Disclosure",
      description: "Establish a policy for coordinated vulnerability disclosure to handle reports from security researchers and users."
    },
    {
      id: "VUL-3",
      title: "Timely Remediation",
      description: "Remediate vulnerabilities without delay via security updates, mitigating the risk to the end user."
    },
    {
      id: "VUL-4",
      title: "Free Security Updates",
      description: "Provide security updates free of charge for a period corresponding to the expected product lifetime (up to 5 years)."
    },
    {
      id: "VUL-5",
      title: "Automatic Patching",
      description: "Implement a secure mechanism to distribute updates automatically to user devices with clear notifications."
    },
    {
      id: "VUL-6",
      title: "Public Disclosure",
      description: "Publicly disclose patched vulnerabilities and mitigation measures after remediation."
    }
  ] as Requirement[],

  products: [
    { id: "P-01", name: "Smart Toaster", category: "Default", description: "A Wi-Fi enabled toaster with app control.", riskLevel: "Low" },
    { id: "P-02", name: "Enterprise VPN Router", category: "Important Class I", description: "A hardware VPN gateway for corporate networks.", riskLevel: "High" },
    { id: "P-03", name: "Smartwatch", category: "Default", description: "Wearable device tracking health and notifications.", riskLevel: "Medium" },
    { id: "P-04", name: "Password Manager App", category: "Important Class I", description: "Software for secure credential storage.", riskLevel: "High" },
    { id: "P-05", name: "Industrial IoT Sensor", category: "Important Class II", description: "Temperature and pressure sensor for factory automation.", riskLevel: "High" },
    { id: "P-06", name: "General Purpose OS", category: "Important Class II", description: "Desktop operating system for consumer and enterprise use.", riskLevel: "Extreme" },
    { id: "P-07", name: "Home Wi-Fi Router", category: "Important Class I", description: "Consumer-grade router for local internet access.", riskLevel: "High" },
    { id: "P-08", name: "Smart Thermostat", category: "Default", description: "HVAC control unit with cloud connectivity.", riskLevel: "Medium" },
    { id: "P-09", name: "Microcontroller Unit (MCU)", category: "Important Class I", description: "Programmable chip for embedded systems with secure boot.", riskLevel: "High" },
    { id: "P-10", name: "Smart Meter", category: "Critical", description: "Advanced metering infrastructure for national energy grids.", riskLevel: "Extreme" },
    { id: "P-11", name: "Identity Management Software", category: "Important Class I", description: "Enterprise IAM solution.", riskLevel: "High" },
    { id: "P-12", name: "Network Intrusion Detection", category: "Important Class II", description: "System monitoring network traffic for malicious activity.", riskLevel: "Extreme" },
    { id: "P-13", name: "Bluetooth Speaker", category: "Default", description: "Portable audio device with basic connectivity.", riskLevel: "Low" },
    { id: "P-14", name: "PKI Certificate Authority Software", category: "Important Class I", description: "Software generating and managing digital certificates.", riskLevel: "High" },
    { id: "P-15", name: "Robot Vacuum Cleaner", category: "Default", description: "Autonomous floor-cleaning robot with spatial mapping.", riskLevel: "Medium" }
  ] as Product[]
};

// Helper functions to query the database
export const getProductsByCategory = (category: ProductCategory): Product[] => {
  return CRA_DB.products.filter(p => p.category === category);
};

export const getProductById = (id: string): Product | undefined => {
  return CRA_DB.products.find(p => p.id === id);
};

export const getAllRequirements = (): Requirement[] => {
  return [...CRA_DB.essentialRequirements, ...CRA_DB.vulnerabilityHandling];
};
