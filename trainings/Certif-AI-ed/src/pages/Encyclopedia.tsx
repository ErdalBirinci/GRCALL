import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { BookOpen, Shield, Target, BrainCircuit, Activity, PieChart, Settings, ClipboardCheck, ShieldAlert, ChevronDown, ChevronUp } from 'lucide-react';

const clauses = [
  {
    id: 4,
    title: 'Context of the Organization',
    icon: Target,
    color: 'bg-blue-100 text-vp-teal',
    content: (
      <div className="text-sm text-vp-dark/80 space-y-2">
        <p>Forms the foundation for the organization\'s AIMS (Artificial Intelligence Management System) and includes:</p>
        <ul className="list-disc list-inside ml-2">
          <li><strong>Understanding the organization and its context:</strong> Evaluating the impact of internal and external issues on AI objectives.</li>
          <li><strong>Needs and expectations of interested parties:</strong> Clarifying the expectations of stakeholders, users, and regulatory bodies.</li>
          <li><strong>Scope of AIMS:</strong> Defining which AI systems and processes fall under the management system.</li>
        </ul>
      </div>
    )
  },
  {
    id: 5,
    title: 'Leadership and Management',
    icon: BrainCircuit,
    color: 'bg-vp-orange/10 text-vp-orange',
    content: (
      <div className="text-sm text-vp-dark/80 space-y-2">
        <p>Involves top management\'s commitment and strategic support for AIMS:</p>
        <ul className="list-disc list-inside ml-2">
          <li><strong>Leadership and commitment:</strong> Ensuring AIMS aligns with the organization\'s strategic goals.</li>
          <li><strong>AI Policy:</strong> Documenting the fundamental principles (ethics, transparency, security) related to AI system usage.</li>
          <li><strong>Roles, responsibilities, and authorities:</strong> Clearly assigning AIMS-related duties.</li>
        </ul>
      </div>
    )
  },
  {
    id: 6,
    title: 'Risk Assessment',
    icon: ShieldAlert,
    color: 'bg-red-100 text-red-600',
    content: (
      <div className="text-sm text-vp-dark/80 space-y-2">
        <p>Ensures the management of critical risks specific to AI projects:</p>
        <ul className="list-disc list-inside ml-2">
          <li><strong>Risk assessment process:</strong> Identifying technical and ethical risks (bias, incorrect predictions, vulnerabilities) during design, development, and operation.</li>
          <li><strong>Risk treatment plan:</strong> Defining and implementing mitigation strategies for identified risks.</li>
        </ul>
      </div>
    )
  },
  {
    id: 8,
    title: 'Operational Controls',
    icon: Activity,
    color: 'bg-green-100 text-green-600',
    content: (
      <div className="text-sm text-vp-dark/80 space-y-2">
        <p>Involves controlling the AI lifecycle:</p>
        <ul className="list-disc list-inside ml-2">
          <li><strong>AI system lifecycle:</strong> Planning and managing processes from design to retirement.</li>
          <li><strong>Data management:</strong> Suitability, quality, and privacy of training and testing data.</li>
          <li><strong>AI system documentation:</strong> Creating sufficient documents regarding the system\'s development purposes, limitations, and operations.</li>
        </ul>
      </div>
    )
  },
  {
    id: 9,
    title: 'Performance Evaluation',
    icon: PieChart,
    color: 'bg-vp-orange/20 text-vp-orange',
    content: (
      <div className="text-sm text-vp-dark/80 space-y-2">
        <p>Activities to continuously measure AIMS performance:</p>
        <ul className="list-disc list-inside ml-2">
          <li><strong>Monitoring, measurement, analysis, and evaluation:</strong> Tracking with metrics whether AIMS achieves its goals.</li>
          <li><strong>Internal audit:</strong> Verifying through independent teams whether AIMS operates according to plan.</li>
          <li><strong>Management review:</strong> Top management\'s periodic evaluation of AIMS suitability and effectiveness.</li>
        </ul>
      </div>
    )
  },
  {
    id: 10,
    title: 'Improvement',
    icon: Settings,
    color: 'bg-indigo-100 text-indigo-600',
    content: (
      <div className="text-sm text-vp-dark/80 space-y-2">
        <p>The process of keeping the system continually updated and functional:</p>
        <ul className="list-disc list-inside ml-2">
          <li><strong>Nonconformity and corrective action:</strong> Taking action via root-cause analysis when unexpected results or process errors occur.</li>
          <li><strong>Continual improvement:</strong> Revising the AIMS according to changes in AI technology and legal regulations.</li>
        </ul>
      </div>
    )
  }
];

export const Encyclopedia = () => {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggle = (id: number) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/60 backdrop-blur-3xl p-6 rounded-xl shadow-md border border-vp-dark/10">
        <h2 className="text-2xl font-bold text-vp-dark mb-4">ISO 42001:2023 Artificial Intelligence Management System (AIMS)</h2>
        <p className="text-vp-dark/80 leading-relaxed mb-4">
          ISO/IEC 42001 is an internationally established standard for developing, managing, and using artificial intelligence (AI) systems responsibly. 
          This standard allows you to systematically manage emerging risks (ethics, security, transparency, etc.) while evaluating the opportunities created by AI technologies.
        </p>
      </div>

      <div className="space-y-4">
        {clauses.map(clause => (
          <div key={clause.id} className="bg-white/60 backdrop-blur-3xl rounded-xl border border-vp-dark/10 overflow-hidden shadow-md">
            <button 
              onClick={() => toggle(clause.id)}
              className="w-full flex items-center justify-between p-4 hover:bg-vp-bg/60 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded flex items-center justify-center ${clause.color}`}>
                  <clause.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-vp-dark">{clause.title} (Clause {clause.id})</h3>
              </div>
              {expanded[clause.id] ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </button>
            {expanded[clause.id] && (
              <div className="p-4 border-t border-vp-dark/10 bg-vp-bg/60">
                {clause.content}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-vp-dark text-white p-6 rounded-xl text-white">
        <h3 className="text-xl font-bold mb-3">Why ISO 42001?</h3>
        <ul className="list-disc list-inside space-y-2 text-slate-300 text-sm">
          <li>Increases trust in AI systems.</li>
          <li>Allows you to manage AI risks proactively.</li>
          <li>Facilitates legal compliance processes.</li>
          <li>Ensures ethical and responsible use of artificial intelligence.</li>
        </ul>
      </div>
    </div>
  );
};
