import { GlossaryItem } from '../types';

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'ASD',
    fullName: 'Australian Signals Directorate',
    category: 'Governance',
    definition: 'Australia’s foreign signals intelligence and cyber security agency responsible for defending Australia from global cyber threats and producing the ISM.',
    ismContext: 'Publishes the Information Security Manual (ISM) and manages the IRAP program accreditation.'
  },
  {
    term: 'ACSC',
    fullName: 'Australian Cyber Security Centre',
    category: 'Governance',
    definition: 'The practical operational arm of the Australian Signals Directorate (ASD) that provides advice, assistance, incident response, and cybersecurity guidance to government and industry.',
    ismContext: 'Publishes the Essential Eight, threat advisories, and ISM updates.'
  },
  {
    term: 'IRAP',
    fullName: 'Infosec Registered Assessors Program',
    category: 'Assessor',
    definition: 'An ACSC initiative that endorses cyber security professionals from the private sector to perform independent security assessments of ICT systems on behalf of Australian government agencies.',
    ismContext: 'IRAP assessors evaluate systems against the ISM and produce Phase 1 & Phase 2 IRAP Security Assessment Reports.'
  },
  {
    term: 'ISM',
    fullName: 'Information Security Manual',
    category: 'Framework',
    definition: 'A cybersecurity framework published by ASD/ACSC providing guidelines for government agencies and contractors to protect their information technology systems and data.',
    ismContext: 'Updated quarterly; contains hundreds of specific security controls mapped across governance, physical, personnel, and technical domains.'
  },
  {
    term: 'E8 / Essential Eight',
    fullName: 'Essential Eight Mitigation Strategies',
    category: 'Framework',
    definition: 'A prioritized list of 8 practical cybersecurity mitigation strategies recommended by ACSC to protect against cyber threats.',
    ismContext: 'Categorized into Maturity Levels ML0, ML1, ML2, and ML3.'
  },
  {
    term: 'PSPF',
    fullName: 'Protective Security Policy Framework',
    category: 'Governance',
    definition: 'The Australian Government’s policy setting governance, personnel, physical, and information security standards across federal agencies.',
    ismContext: 'The ISM serves as the cyber security / information security technical specification component of the PSPF.'
  },
  {
    term: 'PROTECTED',
    fullName: 'PROTECTED Security Classification',
    category: 'Classification',
    definition: 'A national security classification for information where compromise could cause high damage to the Australian nation, government, or national interest.',
    ismContext: 'Requires strict encryption (ASD Approved Cryptographic Algorithms - AACA), multi-factor authentication, and audited Australian-hosted cloud regions.'
  },
  {
    term: 'SAP',
    fullName: 'Security Assessment Plan',
    category: 'Assessor',
    definition: 'The initial roadmap document created during Phase 1 of an IRAP assessment outlining scope, target ISM controls, testing methods, and schedule.',
    ismContext: 'Agreed upon between the IRAP Assessor, System Owner, and CISO prior to active testing.'
  },
  {
    term: 'SAR',
    fullName: 'Security Assessment Report',
    category: 'Assessor',
    definition: 'The final comprehensive deliverable produced by an IRAP Assessor detailing system architecture, compliance against ISM controls, identified risks, and recommended remediations.',
    ismContext: 'Used by the Authorising Officer (CISO/Secretary) to decide whether to grant an Authorization to Operate (ATO).'
  },
  {
    term: 'SSP',
    fullName: 'System Security Plan',
    category: 'Framework',
    definition: 'The primary operational documentation maintained by a system owner detailing system architecture, boundary, operational controls, and ISM compliance matrix.',
    ismContext: 'IRAP assessors thoroughly review the SSP during Phase 1 gap analysis.'
  },
  {
    term: 'ATO',
    fullName: 'Authorization to Operate',
    category: 'Governance',
    definition: 'The formal approval granted by an agency Authorising Officer allowing a system to process government data up to a specified security classification level.',
    ismContext: 'Granted based on the IRAP Security Assessment Report and residual risk acceptance.'
  },
  {
    term: 'DISP',
    fullName: 'Defence Industry Security Program',
    category: 'Governance',
    definition: 'A Defence program enabling Australian businesses to understand and meet security requirements when bidding on or delivering Defence contracts.',
    ismContext: 'Integrates PSPF and ISM security requirements for industry partners.'
  },
  {
    term: 'AACA',
    fullName: 'ASD Approved Cryptographic Algorithms',
    category: 'Technical',
    definition: 'Cryptographic algorithms evaluated and endorsed by ASD for securing government information (e.g., AES-256, ECDSA, SHA-384).',
    ismContext: 'ISM requires AACA for protecting classified data in transit and at rest.'
  },
  {
    term: 'ML1 / ML2 / ML3',
    fullName: 'Maturity Levels 1, 2 and 3',
    category: 'Framework',
    definition: 'Graduated levels of implementation defense defined in the Essential Eight. ML1 targets opportunistic adversaries; ML3 targets sophisticated nation-state threat actors.',
    ismContext: 'IRAP assessors measure system maturity against these specific benchmarks.'
  }
];
