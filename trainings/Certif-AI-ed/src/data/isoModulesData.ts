export type TaskItem = {
  id: string;
  text: string;
  completed: boolean;
  evidence?: string;
};

export type Subclause = {
  id: string;
  title: string;
  description: string;
  tasks: TaskItem[];
};

export type ISOModuleData = {
  title: string;
  description: string;
  subclauses: Subclause[];
};

export const isoModules: Record<string, ISOModuleData> = {
  context: {
    title: 'Context of the Organization (Clause 4)',
    description: 'The organizational structure, internal/external issues, and AIMS scope.',
    subclauses: [
      {
        id: '4.1',
        title: 'Understanding the organization and its context',
        description: 'Determining external and internal issues that are relevant to its purpose.',
        tasks: [
          { id: 't4.1.1', text: 'Analysis of internal and external issues (SWOT/PESTLE etc.)', completed: true, evidence: 'SWOT_Analysis_v1.2.pdf' },
          { id: 't4.1.2', text: 'Identification of strategic risks related to AI objectives', completed: false }
        ]
      },
      {
        id: '4.2',
        title: 'Needs and expectations of interested parties',
        description: 'Determining the interested parties relevant to the AIMS (customers, employees, regulators etc.).',
        tasks: [
          { id: 't4.2.1', text: 'Creation of a stakeholder matrix', completed: true, evidence: 'Stakeholder_Matrix.xlsx' },
          { id: 't4.2.2', text: 'Listing legal and regulatory requirements (e.g., EU AI Act compliance)', completed: true }
        ]
      },
      {
        id: '4.3',
        title: 'Determining the scope of the AIMS',
        description: 'Clearly documenting the boundaries and applicability of the AIMS.',
        tasks: [
          { id: 't4.3.1', text: 'Creation and approval of the AIMS Scope Document', completed: false }
        ]
      }
    ]
  },
  leadership: {
    title: 'Leadership (Clause 5)',
    description: 'Top management commitment, establishment of AI policy, and organizational roles.',
    subclauses: [
      {
        id: '5.1',
        title: 'Leadership and commitment',
        description: 'Top management responsibility and visibility in establishing and operating the AIMS.',
        tasks: [
          { id: 't5.1.1', text: 'Signing of the management commitment declaration', completed: true, evidence: 'Management_Commitment.pdf' },
          { id: 't5.1.2', text: 'Decision on resource allocation and securing processes', completed: false }
        ]
      },
      {
        id: '5.2',
        title: 'AI Policy',
        description: 'Establishing an AI policy that aligns with the purpose and context of the organization.',
        tasks: [
          { id: 't5.2.1', text: 'Drafting and publishing the Responsible AI Policy', completed: true, evidence: 'AI_Policy_v1.pdf' },
          { id: 't5.2.2', text: 'Communicating the policy to all personnel', completed: false }
        ]
      },
      {
        id: '5.3',
        title: 'Organizational roles, responsibilities and authorities',
        description: 'Assigning responsibilities and authorities for relevant roles within the AIMS.',
        tasks: [
          { id: 't5.3.1', text: 'Appointment of AI Ethics Committee and AIMS Manager', completed: true, evidence: 'Appointment_Letter.pdf' },
          { id: 't5.3.2', text: 'Adding AIMS responsibilities to job descriptions (JD)', completed: false }
        ]
      }
    ]
  },
  support: {
    title: 'Support (Clause 7)',
    description: 'Providing resources, competence, awareness, communication, and documented information.',
    subclauses: [
      {
        id: '7.1',
        title: 'Resources',
        description: 'Providing budget, data, technology, and personnel resources for the AIMS.',
        tasks: [
          { id: 't7.1.1', text: 'Approval of the annual AIMS budget', completed: false },
          { id: 't7.1.2', text: 'Inventorying AI tools, data sources, and infrastructure', completed: true, evidence: 'Inventory_List.xlsx' }
        ]
      },
      {
        id: '7.2',
        title: 'Competence and Awareness',
        description: 'Staff training and awareness regarding AI risks (bias, transparency, safety).',
        tasks: [
          { id: 't7.2.1', text: 'Delivering basic AIMS training to all staff', completed: true },
          { id: 't7.2.2', text: 'Providing role-based technical training (Security, Explainability etc.)', completed: false }
        ]
      },
      {
        id: '7.5',
        title: 'Documented Information',
        description: 'Creating, reviewing, approving, and retaining documents as required by ISO 42001.',
        tasks: [
          { id: 't7.5.1', text: 'Preparation of Document and Record Control procedure', completed: true, evidence: 'PRO-001_Doc_Control.pdf' },
          { id: 't7.5.2', text: 'Establishing a version control system', completed: true }
        ]
      }
    ]
  },
  operation: {
    title: 'Operation (Clause 8)',
    description: 'AI system lifecycle, operational planning and control, and AI system impact assessment (AISIA).',
    subclauses: [
      {
        id: '8.1',
        title: 'Operational planning and control',
        description: 'Management and control criteria for AI system processes (data collection, modeling, testing, deployment).',
        tasks: [
          { id: 't8.1.1', text: 'Implementation of the Secure and Ethical AI Lifecycle (SDLC) procedure', completed: false },
          { id: 't8.1.2', text: 'Third-party (Supplier) AI systems audit criteria', completed: false }
        ]
      },
      {
        id: '8.2',
        title: 'AI System Impact Assessment (AISIA)',
        description: 'Regular assessment of the impact of systems on individuals, interested parties, and society.',
        tasks: [
          { id: 't8.2.1', text: 'Preparation of a detailed AISIA report for critical systems', completed: true, evidence: 'AISIA_Report_HR_System.pdf' },
          { id: 't8.2.2', text: 'Definition of impact thresholds', completed: false }
        ]
      }
    ]
  },
  performance: {
    title: 'Performance Evaluation (Clause 9)',
    description: 'Monitoring, measurement, internal audit, and management review activities.',
    subclauses: [
      {
        id: '9.1',
        title: 'Monitoring, measurement, analysis and evaluation',
        description: 'Monitoring the technical/ethical performance of the AIMS and AI systems.',
        tasks: [
          { id: 't9.1.1', text: 'Defining compliance and deviation KPI measurement criteria', completed: true },
          { id: 't9.1.2', text: 'Publishing monthly metric monitoring reports', completed: false }
        ]
      },
      {
        id: '9.2',
        title: 'Internal Audit',
        description: 'Conducting objective and independent AI internal audits at planned intervals.',
        tasks: [
          { id: 't9.2.1', text: 'Publication of the annual 42001 internal audit plan', completed: true, evidence: 'Internal_Audit_Plan_2026.pdf' },
          { id: 't9.2.2', text: 'Approval of internal auditor questionnaire and assigned auditor pool', completed: false }
        ]
      },
      {
        id: '9.3',
        title: 'Management Review',
        description: 'Top management review of the AIMS performance and compliance decisions.',
        tasks: [
          { id: 't9.3.1', text: 'Preparation of meeting agenda and data presentation', completed: false },
          { id: 't9.3.2', text: 'Creation and approval of the management review minutes', completed: false }
        ]
      }
    ]
  },
  improvement: {
    title: 'Improvement (Clause 10)',
    description: 'Continuous improvement mechanisms and corrective actions for nonconformities (CAPA).',
    subclauses: [
      {
        id: '10.1',
        title: 'Nonconformity and corrective action',
        description: 'Root cause analysis and correction upon detection of system errors, data breaches, or ethical violations.',
        tasks: [
          { id: 't10.1.1', text: 'Nonconformity and CAPA (Corrective and Preventive Action) tracking infrastructure', completed: true, evidence: 'CAPA_Guide.pdf' },
          { id: 't10.1.2', text: 'Follow-up on open root cause analysis cases', completed: true }
        ]
      },
      {
        id: '10.2',
        title: 'Continual improvement',
        description: 'Performance-based enhancement of the suitability, adequacy, and effectiveness of the AIMS.',
        tasks: [
          { id: 't10.2.1', text: 'Determination of past-period continuous improvement targets and actions.', completed: false }
        ]
      }
    ]
  }
};
