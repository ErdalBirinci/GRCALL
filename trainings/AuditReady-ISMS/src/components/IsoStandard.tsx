import React, { useState } from 'react';
import { Book, ChevronRight, ChevronDown, FileText, Shield, Settings, Users, Target, Activity, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const standardData = [
  {
    id: '4',
    title: '4. Context of the organization',
    icon: <Search className="w-5 h-5 text-blue-500" />,
    subclauses: [
      { 
        id: '4.1', 
        title: '4.1 Understanding the organization and its context', 
        content: `The organization shall determine external and internal issues that are relevant to its purpose and that affect its ability to achieve the intended outcome(s) of its information security management system.

NOTE: Determining these issues refers to establishing the external and internal context of the organization considered in ISO 31000:2018, Clause 5.4.1.` 
      },
      { 
        id: '4.2', 
        title: '4.2 Understanding the needs and expectations of interested parties', 
        content: `The organization shall determine:
a) interested parties that are relevant to the information security management system;
b) the relevant requirements of these interested parties;
c) which of these requirements will be addressed through the information security management system.

NOTE: The requirements of interested parties may include legal and regulatory requirements and contractual obligations.` 
      },
      { 
        id: '4.3', 
        title: '4.3 Determining the scope of the information security management system', 
        content: `The organization shall determine the boundaries and applicability of the information security management system to establish its scope.

When determining this scope, the organization shall consider:
a) the external and internal issues referred to in 4.1;
b) the requirements referred to in 4.2;
c) interfaces and dependencies between activities performed by the organization, and those that are performed by other organizations.

The scope shall be available as documented information.` 
      },
      { 
        id: '4.4', 
        title: '4.4 Information security management system', 
        content: `The organization shall establish, implement, maintain and continually improve an information security management system, including the processes needed and their interactions, in accordance with the requirements of this document.` 
      }
    ]
  },
  {
    id: '5',
    title: '5. Leadership',
    icon: <Users className="w-5 h-5 text-indigo-500" />,
    subclauses: [
      { 
        id: '5.1', 
        title: '5.1 Leadership and commitment', 
        content: `Top management shall demonstrate leadership and commitment with respect to the information security management system by:

a) ensuring the information security policy and the information security objectives are established and are compatible with the strategic direction of the organization;
b) ensuring the integration of the information security management system requirements into the organization’s processes;
c) ensuring that the resources needed for the information security management system are available;
d) communicating the importance of effective information security management and of conforming to the information security management system requirements;
e) ensuring that the information security management system achieves its intended outcome(s);
f) directing and supporting persons to contribute to the effectiveness of the information security management system;
g) promoting continual improvement; and
h) supporting other relevant management roles to demonstrate their leadership as it applies to their areas of responsibility.

NOTE: Reference to "business" in this document can be interpreted broadly to mean those activities that are core to the purposes of the organization's existence.` 
      },
      { 
        id: '5.2', 
        title: '5.2 Policy', 
        content: `Top management shall establish an information security policy that:

a) is appropriate to the purpose of the organization;
b) includes information security objectives or provides the framework for setting information security objectives;
c) includes a commitment to satisfy applicable requirements related to information security;
d) includes a commitment to continual improvement of the information security management system.

The information security policy shall:
e) be available as documented information;
f) be communicated within the organization;
g) be available to interested parties, as appropriate.` 
      },
      { 
        id: '5.3', 
        title: '5.3 Organizational roles, responsibilities and authorities', 
        content: `Top management shall ensure that the responsibilities and authorities for roles relevant to information security are assigned and communicated within the organization.

Top management shall assign the responsibility and authority for:
a) ensuring that the information security management system conforms to the requirements of this document; and
b) reporting on the performance of the information security management system to top management.

NOTE: Top management may also assign responsibilities and authorities for reporting on the performance of the information security management system within the organization.` 
      }
    ]
  },
  {
    id: '6',
    title: '6. Planning',
    icon: <Target className="w-5 h-5 text-emerald-500" />,
    subclauses: [
      { 
        id: '6.1.1', 
        title: '6.1.1 General', 
        content: `When planning for the information security management system, the organization shall consider the issues referred to in 4.1 and the requirements referred to in 4.2 and determine the risks and opportunities that need to be addressed to:

a) ensure the information security management system can achieve its intended outcome(s);
b) prevent, or reduce, undesired effects;
c) achieve continual improvement.

The organization shall plan:
d) actions to address these risks and opportunities; and
e) how to
1) integrate and implement the actions into its information security management system processes; and
2) evaluate the effectiveness of these actions.` 
      },
      { 
        id: '6.1.2', 
        title: '6.1.2 Information security risk assessment', 
        content: `The organization shall define and apply an information security risk assessment process that:

a) establishes and maintains information security risk criteria that include:
1) the risk acceptance criteria; and
2) criteria for performing information security risk assessments;

b) ensures that repeated information security risk assessments produce consistent, valid and comparable results;

c) identifies the information security risks:
1) apply the information security risk assessment process to identify risks associated with the loss of confidentiality, integrity and availability for information within the scope of the information security management system; and
2) identify risk owners;

d) analyzes the information security risks:
1) assess the potential consequences that would result if the risks identified in 6.1.2 c) 1) were to materialize;
2) assess the realistic likelihood of the occurrence of the risks identified in 6.1.2 c) 1); and
3) determine the levels of risk;

e) evaluates the information security risks:
1) compare the results of risk analysis with the risk criteria established in 6.1.2 a); and
2) prioritize the analyzed risks for risk treatment.

The organization shall retain documented information about the information security risk assessment process.` 
      },
      { 
        id: '6.1.3', 
        title: '6.1.3 Information security risk treatment', 
        content: `The organization shall define and apply an information security risk treatment process to:

a) select appropriate information security risk treatment options, taking account of the risk assessment results;

b) determine all controls that are necessary to implement the information security risk treatment option(s) chosen;
NOTE 1: Organizations can design controls as required, or identify them from any source.

c) compare the controls determined in 6.1.3 b) above with those in Annex A and verify that no necessary controls have been omitted;
NOTE 2: Annex A contains a list of possible information security controls. Users of this document are directed to Annex A to ensure that no necessary information security controls are overlooked.
NOTE 3: The information security controls listed in Annex A are not exhaustive and additional information security controls can be included if necessary.

d) produce a Statement of Applicability that contains:
- the necessary controls (see 6.1.3 b) and c));
- justification for their inclusion;
- whether the necessary controls are implemented or not; and
- the justification for excluding any of the controls in Annex A.

e) formulate an information security risk treatment plan; and

f) obtain risk owners' approval of the information security risk treatment plan and acceptance of the residual information security risks.

The organization shall retain documented information about the information security risk treatment process.
NOTE 4: The information security risk assessment and risk treatment process in this document aligns with the principles and generic guidelines provided in ISO 31000.` 
      },
      { 
        id: '6.2', 
        title: '6.2 Information security objectives and planning to achieve them', 
        content: `The organization shall establish information security objectives at relevant functions and levels.

The information security objectives shall:
a) be consistent with the information security policy;
b) be measurable (if practicable);
c) take into account applicable information security requirements, and results from risk assessment and risk treatment;
d) be monitored;
e) be communicated;
f) be updated as appropriate;
g) be available as documented information.

The organization shall retain documented information on the information security objectives.

When planning how to achieve its information security objectives, the organization shall determine:
h) what will be done;
i) what resources will be required;
j) who will be responsible;
k) when it will be completed; and
l) how the results will be evaluated.` 
      },
      { 
        id: '6.3', 
        title: '6.3 Planning of changes', 
        content: `When the organization determines the need for changes to the information security management system, the changes shall be carried out in a planned manner.` 
      }
    ]
  },
  {
    id: '7',
    title: '7. Support',
    icon: <Shield className="w-5 h-5 text-amber-500" />,
    subclauses: [
      { 
        id: '7.1', 
        title: '7.1 Resources', 
        content: `The organization shall determine and provide the resources needed for the establishment, implementation, maintenance and continual improvement of the information security management system.` 
      },
      { 
        id: '7.2', 
        title: '7.2 Competence', 
        content: `The organization shall:
a) determine the necessary competence of person(s) doing work under its control that affects its information security performance;
b) ensure that these persons are competent on the basis of appropriate education, training, or experience;
c) where applicable, take actions to acquire the necessary competence, and evaluate the effectiveness of the actions taken; and
d) retain appropriate documented information as evidence of competence.

NOTE: Applicable actions can include, for example: the provision of training to, the mentoring of, or the reassignment of currently employed persons; or the hiring or contracting of competent persons.` 
      },
      { 
        id: '7.3', 
        title: '7.3 Awareness', 
        content: `Persons doing work under the organization’s control shall be aware of:
a) the information security policy;
b) their contribution to the effectiveness of the information security management system, including the benefits of improved information security performance; and
c) the implications of not conforming with the information security management system requirements.` 
      },
      { 
        id: '7.4', 
        title: '7.4 Communication', 
        content: `The organization shall determine the need for internal and external communications relevant to the information security management system including:
a) on what it will communicate;
b) when to communicate;
c) with whom to communicate;
d) how to communicate.` 
      },
      { 
        id: '7.5.1', 
        title: '7.5.1 General (Documented Information)', 
        content: `The organization’s information security management system shall include:
a) documented information required by this document; and
b) documented information determined by the organization as being necessary for the effectiveness of the information security management system.

NOTE: The extent of documented information for an information security management system can differ from one organization to another due to:
1) the size of organization and its type of activities, processes, products and services;
2) the complexity of processes and their interactions; and
3) the competence of persons.` 
      },
      { 
        id: '7.5.2', 
        title: '7.5.2 Creating and updating', 
        content: `When creating and updating documented information the organization shall ensure appropriate:
a) identification and description (e.g. a title, date, author, or reference number);
b) format (e.g. language, software version, graphics) and media (e.g. paper, electronic); and
c) review and approval for suitability and adequacy.` 
      },
      { 
        id: '7.5.3', 
        title: '7.5.3 Control of documented information', 
        content: `Documented information required by the information security management system and by this document shall be controlled to ensure:
a) it is available and suitable for use, where and when it is needed; and
b) it is adequately protected (e.g. from loss of confidentiality, improper use, or loss of integrity).

For the control of documented information, the organization shall address the following activities, as applicable:
c) distribution, access, retrieval and use;
d) storage and preservation, including preservation of legibility;
e) control of changes (e.g. version control); and
f) retention and disposition.

Documented information of external origin determined by the organization to be necessary for the planning and operation of the information security management system shall be identified as appropriate, and controlled.

NOTE: Access can imply a decision regarding the permission to view the documented information only, or the permission and authority to view and change the documented information.` 
      }
    ]
  },
  {
    id: '8',
    title: '8. Operation',
    icon: <Settings className="w-5 h-5 text-slate-500" />,
    subclauses: [
      { 
        id: '8.1', 
        title: '8.1 Operational planning and control', 
        content: `The organization shall plan, implement and control the processes needed to meet requirements, and to implement the actions determined in Clause 6, by:
- establishing criteria for the processes;
- implementing control of the processes in accordance with the criteria.

Documented information shall be available to the extent necessary to have confidence that the processes have been carried out as planned.

The organization shall control planned changes and review the consequences of unintended changes, taking action to mitigate any adverse effects, as necessary.

The organization shall ensure that externally provided processes, products or services that are relevant to the information security management system are controlled.` 
      },
      { 
        id: '8.2', 
        title: '8.2 Information security risk assessment', 
        content: `The organization shall perform information security risk assessments at planned intervals or when significant changes are proposed or occur, taking account of the criteria established in 6.1.2 a).

The organization shall retain documented information of the results of the information security risk assessments.` 
      },
      { 
        id: '8.3', 
        title: '8.3 Information security risk treatment', 
        content: `The organization shall implement the information security risk treatment plan.

The organization shall retain documented information of the results of the information security risk treatment.` 
      }
    ]
  },
  {
    id: '9',
    title: '9. Performance evaluation',
    icon: <Activity className="w-5 h-5 text-rose-500" />,
    subclauses: [
      { 
        id: '9.1', 
        title: '9.1 Monitoring, measurement, analysis and evaluation', 
        content: `The organization shall determine:
a) what needs to be monitored and measured, including information security processes and controls;
b) the methods for monitoring, measurement, analysis and evaluation, as applicable, to ensure valid results. The methods selected should produce comparable and reproducible results to be considered valid;
c) when the monitoring and measuring shall be performed;
d) who shall monitor and measure;
e) when the results from monitoring and measurement shall be analyzed and evaluated;
f) who shall analyze and evaluate these results.

Documented information shall be available as evidence of the results.

The organization shall evaluate the information security performance and the effectiveness of the information security management system.` 
      },
      { 
        id: '9.2.1', 
        title: '9.2.1 Internal audit - General', 
        content: `The organization shall conduct internal audits at planned intervals to provide information on whether the information security management system:

a) conforms to:
1) the organization’s own requirements for its information security management system;
2) the requirements of this document;

b) is effectively implemented and maintained.` 
      },
      { 
        id: '9.2.2', 
        title: '9.2.2 Internal audit programme', 
        content: `The organization shall plan, establish, implement and maintain an audit programme(s), including the frequency, methods, responsibilities, planning requirements and reporting.

When establishing the internal audit programme(s), the organization shall take into consideration the importance of the processes concerned and the results of previous audits.

The organization shall:
a) define the audit criteria and scope for each audit;
b) select auditors and conduct audits that ensure objectivity and the impartiality of the audit process;
c) ensure that the results of the audits are reported to relevant management.

Documented information shall be available as evidence of the implementation of the audit programme(s) and the audit results.` 
      },
      { 
        id: '9.3.1', 
        title: '9.3.1 Management review - General', 
        content: `Top management shall review the organization’s information security management system at planned intervals to ensure its continuing suitability, adequacy and effectiveness.` 
      },
      { 
        id: '9.3.2', 
        title: '9.3.2 Management review inputs', 
        content: `The management review shall include consideration of:

a) the status of actions from previous management reviews;
b) changes in external and internal issues that are relevant to the information security management system;
c) changes in needs and expectations of interested parties that are relevant to the information security management system;
d) feedback on the information security performance, including trends in:
1) nonconformities and corrective actions;
2) monitoring and measurement results;
3) audit results;
4) fulfilment of information security objectives;
e) feedback from interested parties;
f) results of risk assessment and status of risk treatment plan;
g) opportunities for continual improvement.` 
      },
      { 
        id: '9.3.3', 
        title: '9.3.3 Management review results', 
        content: `The results of the management review shall include decisions related to continual improvement opportunities and any needs for changes to the information security management system.

Documented information shall be available as evidence of the results of management reviews.` 
      }
    ]
  },
  {
    id: '10',
    title: '10. Improvement',
    icon: <Activity className="w-5 h-5 text-teal-500" />,
    subclauses: [
      { 
        id: '10.1', 
        title: '10.1 Continual improvement', 
        content: `The organization shall continually improve the suitability, adequacy and effectiveness of the information security management system.` 
      },
      { 
        id: '10.2', 
        title: '10.2 Nonconformity and corrective action', 
        content: `When a nonconformity occurs, the organization shall:

a) react to the nonconformity, and as applicable:
1) take action to control and correct it;
2) deal with the consequences;

b) evaluate the need for action to eliminate the causes of the nonconformity, in order that it does not recur or occur elsewhere, by:
1) reviewing the nonconformity;
2) determining the causes of the nonconformity; and
3) determining if similar nonconformities exist, or could potentially occur;

c) implement any action needed;
d) review the effectiveness of any corrective action taken; and
e) make changes to the information security management system, if necessary.

Corrective actions shall be appropriate to the effects of the nonconformities encountered.

Documented information shall be available as evidence of:
f) the nature of the nonconformities and any subsequent actions taken;
g) the results of any corrective action.` 
      }
    ]
  },
  {
    id: 'A',
    title: 'Annex A: Information Security Controls',
    icon: <FileText className="w-5 h-5 text-purple-500" />,
    subclauses: [
      { 
        id: 'A.5', 
        title: 'A.5 Organizational controls', 
        content: `Contains 37 controls (5.1 - 5.37).

Key areas include:
- Policies for information security and their review.
- Roles, responsibilities, and segregation of duties.
- Contact with authorities and special interest groups.
- Threat intelligence and information security in project management.
- Inventory of assets, acceptable use, and return of assets.
- Information classification, labelling, and transfer.
- Access control, identity management, and authentication information.
- Information security in supplier relationships and cloud services.
- Information security incident management planning, preparation, assessment, decision-making, and response.
- Information security during disruption and ICT readiness for business continuity.
- Legal, statutory, regulatory, and contractual requirements.
- Protection of records and privacy of PII.` 
      },
      { 
        id: 'A.6', 
        title: 'A.6 People controls', 
        content: `Contains 8 controls (6.1 - 6.8).

Key areas include:
- Screening of candidates prior to employment.
- Terms and conditions of employment.
- Information security awareness, education, and training.
- Disciplinary process for non-compliance.
- Responsibilities after termination or change of employment.
- Confidentiality or non-disclosure agreements.
- Remote working security measures.
- Information security event reporting.` 
      },
      { 
        id: 'A.7', 
        title: 'A.7 Physical controls', 
        content: `Contains 14 controls (7.1 - 7.14).

Key areas include:
- Physical security perimeters and physical entry controls.
- Securing offices, rooms, and facilities.
- Physical security monitoring.
- Protection against physical and environmental threats.
- Working in secure areas.
- Clear desk and clear screen policies.
- Equipment siting and protection.
- Security of assets off-premises.
- Storage media lifecycle management.
- Supporting utilities.
- Cabling security.
- Equipment maintenance.
- Secure disposal or re-use of equipment.` 
      },
      { 
        id: 'A.8', 
        title: 'A.8 Technological controls', 
        content: `Contains 34 controls (8.1 - 8.34).

Key areas include:
- User endpoint devices.
- Privileged access rights.
- Information access restriction and secure authentication.
- Capacity management.
- Protection against malware.
- Management of technical vulnerabilities.
- Configuration management.
- Information deletion and data masking.
- Data leakage prevention.
- Information backup and redundancy of information processing facilities.
- Logging activities and monitoring.
- Clock synchronization.
- Use of privileged utility programs.
- Installation of software on operational systems.
- Networks security, security of network services, and segregation of networks.
- Web filtering.
- Use of cryptography.
- Secure development lifecycle, security requirements, architecture, and engineering principles.
- Secure coding and security testing in development and acceptance.
- Outsourced development.
- Separation of development, test, and production environments.
- Change management.
- Test information.
- Protection of information systems during audit testing.` 
      }
    ]
  }
];

export function IsoStandard() {
  const [activeClause, setActiveClause] = useState<string | null>('4');

  return (
    <div className="flex flex-col h-full bg-slate-50/50 relative border border-slate-200/60 rounded-xl shadow-sm overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border-b border-slate-200/60 bg-white/80 backdrop-blur-md shrink-0 gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 border border-blue-200 shadow-sm">
            <Book className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-display font-bold tracking-tight text-slate-800">ISO/IEC 27001:2022</h2>
            <p className="text-xs text-slate-500 font-medium">Information Security Management Systems - Requirements</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <div className="w-full md:w-1/3 lg:w-1/4 border-r border-slate-200/60 bg-white overflow-y-auto h-full">
          <div className="p-4">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-2">Standard Clauses</h3>
            <div className="space-y-1">
              {standardData.map(clause => (
                <button
                  key={clause.id}
                  onClick={() => setActiveClause(clause.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between transition-all ${
                    activeClause === clause.id 
                    ? 'bg-blue-50 text-blue-700 font-semibold shadow-sm border border-blue-100' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {clause.icon}
                    <span className="text-sm truncate">{clause.title}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${activeClause === clause.id ? 'rotate-90 text-blue-500' : 'opacity-0'}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="w-full md:w-2/3 lg:w-3/4 bg-slate-50 overflow-y-auto h-full p-6 lg:p-8">
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              {activeClause && (
                <motion.div
                  key={activeClause}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {standardData.filter(c => c.id === activeClause).map(clause => (
                    <div key={clause.id}>
                      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
                        {clause.icon}
                        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">{clause.title}</h1>
                      </div>
                      
                      <div className="space-y-6">
                        {clause.subclauses.map(sub => (
                          <div key={sub.id} className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-6 hover:shadow-md transition-shadow">
                            <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
                              <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-sm font-bold border border-slate-200">
                                {sub.id}
                              </span>
                              {sub.title.replace(sub.id + ' ', '').replace(sub.id, '')}
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
                              {sub.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
