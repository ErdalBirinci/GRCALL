export type ControlType = 'Preventive' | 'Detective' | 'Corrective';
export type InfoSecProperty = 'Confidentiality' | 'Integrity' | 'Availability';
export type CybersecurityConcept = 'Identify' | 'Protect' | 'Detect' | 'Respond' | 'Recover';
export type OperationalCapability = 
  | 'Governance' | 'Asset management' | 'Information protection' 
  | 'Human resource security' | 'Physical security' | 'System and network security' 
  | 'Application security' | 'Secure configuration' | 'Identity and access management' 
  | 'Threat and vulnerability management' | 'Continuity' | 'Supplier relationships security' 
  | 'Legal and compliance' | 'Information security event management' | 'Information security assurance';
export type SecurityDomain = 'Governance and Ecosystem' | 'Protection' | 'Defence' | 'Resilience';

export interface ISO27002Control {
  id: string;
  name: string;
  attributes: {
    controlType: ControlType[];
    infoSecProperties: InfoSecProperty[];
    cybersecurityConcepts: CybersecurityConcept[];
    operationalCapabilities: OperationalCapability[];
    securityDomains: SecurityDomain[];
  };
}

export const ISO27028_DB = {
  attributeThemes: {
    controlType: ['Preventive', 'Detective', 'Corrective'] as ControlType[],
    infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'] as InfoSecProperty[],
    cybersecurityConcepts: ['Identify', 'Protect', 'Detect', 'Respond', 'Recover'] as CybersecurityConcept[],
    operationalCapabilities: [
      'Governance', 'Asset management', 'Information protection', 
      'Human resource security', 'Physical security', 'System and network security', 
      'Application security', 'Secure configuration', 'Identity and access management', 
      'Threat and vulnerability management', 'Continuity', 'Supplier relationships security', 
      'Legal and compliance', 'Information security event management', 'Information security assurance'
    ] as OperationalCapability[],
    securityDomains: ['Governance and Ecosystem', 'Protection', 'Defence', 'Resilience'] as SecurityDomain[]
  },
  
  controls: [
    {
      id: '5.1',
      name: 'Policies for information security',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Identify'],
        operationalCapabilities: ['Governance'],
        securityDomains: ['Governance and Ecosystem']
      }
    },
    {
      id: '5.7',
      name: 'Threat intelligence',
      attributes: {
        controlType: ['Preventive', 'Detective', 'Corrective'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Identify', 'Detect', 'Respond'],
        operationalCapabilities: ['Threat and vulnerability management'],
        securityDomains: ['Defence']
      }
    },
    {
      id: '5.9',
      name: 'Inventory of information and other associated assets',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Identify'],
        operationalCapabilities: ['Asset management'],
        securityDomains: ['Governance and Ecosystem']
      }
    },
    {
      id: '5.10',
      name: 'Acceptable use of information and other associated assets',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Protect'],
        operationalCapabilities: ['Information protection'],
        securityDomains: ['Protection']
      }
    },
    {
      id: '5.18',
      name: 'Access rights',
      attributes: {
        controlType: ['Preventive', 'Detective'],
        infoSecProperties: ['Confidentiality', 'Integrity'],
        cybersecurityConcepts: ['Protect', 'Detect'],
        operationalCapabilities: ['Identity and access management'],
        securityDomains: ['Protection']
      }
    },
    {
      id: '5.19',
      name: 'Information security in supplier relationships',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Identify', 'Protect'],
        operationalCapabilities: ['Supplier relationships security'],
        securityDomains: ['Governance and Ecosystem']
      }
    },
    {
      id: '5.24',
      name: 'Information security incident management planning and preparation',
      attributes: {
        controlType: ['Corrective'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Respond'],
        operationalCapabilities: ['Information security event management'],
        securityDomains: ['Defence']
      }
    },
    {
      id: '5.30',
      name: 'ICT readiness for business continuity',
      attributes: {
        controlType: ['Corrective'],
        infoSecProperties: ['Availability'],
        cybersecurityConcepts: ['Recover'],
        operationalCapabilities: ['Continuity'],
        securityDomains: ['Resilience']
      }
    },
    {
      id: '6.3',
      name: 'Information security awareness, education and training',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Protect'],
        operationalCapabilities: ['Human resource security'],
        securityDomains: ['Protection']
      }
    },
    {
      id: '7.1',
      name: 'Physical security perimeters',
      attributes: {
        controlType: ['Preventive', 'Detective'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Protect', 'Detect'],
        operationalCapabilities: ['Physical security'],
        securityDomains: ['Protection']
      }
    },
    {
      id: '7.3',
      name: 'Securing offices, rooms and facilities',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Protect'],
        operationalCapabilities: ['Physical security'],
        securityDomains: ['Protection']
      }
    },
    {
      id: '8.1',
      name: 'User endpoint devices',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Protect'],
        operationalCapabilities: ['System and network security'],
        securityDomains: ['Protection']
      }
    },
    {
      id: '8.11',
      name: 'Data masking',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Confidentiality'],
        cybersecurityConcepts: ['Protect'],
        operationalCapabilities: ['Information protection'],
        securityDomains: ['Protection']
      }
    },
    {
      id: '8.13',
      name: 'Information backup',
      attributes: {
        controlType: ['Corrective'],
        infoSecProperties: ['Integrity', 'Availability'],
        cybersecurityConcepts: ['Recover'],
        operationalCapabilities: ['Continuity'],
        securityDomains: ['Resilience']
      }
    },
    {
      id: '8.15',
      name: 'Logging',
      attributes: {
        controlType: ['Detective'],
        infoSecProperties: ['Integrity'],
        cybersecurityConcepts: ['Detect'],
        operationalCapabilities: ['Information security event management'],
        securityDomains: ['Defence']
      }
    },
    {
      id: '8.16',
      name: 'Monitoring activities',
      attributes: {
        controlType: ['Detective'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Detect'],
        operationalCapabilities: ['Information security event management'],
        securityDomains: ['Defence']
      }
    },
    {
      id: '8.17',
      name: 'Clock synchronization',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Integrity'],
        cybersecurityConcepts: ['Protect'],
        operationalCapabilities: ['System and network security'],
        securityDomains: ['Protection']
      }
    },
    {
      id: '8.20',
      name: 'Networks security',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Protect'],
        operationalCapabilities: ['System and network security'],
        securityDomains: ['Protection']
      }
    },
    {
      id: '8.22',
      name: 'Web filtering',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Protect'],
        operationalCapabilities: ['System and network security'],
        securityDomains: ['Protection']
      }
    },
    {
      id: '8.28',
      name: 'Secure coding',
      attributes: {
        controlType: ['Preventive'],
        infoSecProperties: ['Confidentiality', 'Integrity', 'Availability'],
        cybersecurityConcepts: ['Protect'],
        operationalCapabilities: ['Application security'],
        securityDomains: ['Protection']
      }
    }
  ] as ISO27002Control[],

  // Helper function to query controls by an attribute in a specific theme
  getControlsByAttribute(
    theme: keyof ISO27002Control['attributes'], 
    value: string
  ): ISO27002Control[] {
    return this.controls.filter(control => 
      (control.attributes[theme] as string[]).includes(value)
    );
  },

  // Helper function to find a control by its ID
  getControlById(id: string): ISO27002Control | undefined {
    return this.controls.find(control => control.id === id);
  }
};
