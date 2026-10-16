import React, { useState } from 'react';
import { Search, BookOpen, ArrowRight, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface ClauseLibraryViewProps {
  onBack: () => void;
}

interface ClauseItem {
  number: string;
  title: string;
  category: string;
  summary: string;
  keyRequirements: string[];
}

const clausesData: ClauseItem[] = [
  {
    number: 'Clause 4',
    title: 'Principles of Social Responsibility',
    category: 'Foundational Principles',
    summary: 'Establishes the 7 fundamental principles that guide socially responsible behavior.',
    keyRequirements: [
      'Accountability for impacts on society and environment.',
      'Transparency in decisions and activities.',
      'Ethical behavior based on honesty, equity, and integrity.',
      'Respect for stakeholder interests and the rule of law.',
      'Respect for international norms of behavior and human rights.'
    ]
  },
  {
    number: 'Clause 5',
    title: 'Guidance on Governance & Leadership',
    category: 'Organizational Governance',
    summary: 'Governing bodies must embed social responsibility into strategy, culture, and decision-making.',
    keyRequirements: [
      'Top management leadership and active resource commitment.',
      'Integrating ESG metrics into executive compensation.',
      'Transparent reporting and stakeholder consultation channels.'
    ]
  },
  {
    number: 'Clause 6.2',
    title: 'Organizational Governance & Anti-Corruption',
    category: 'Governance',
    summary: 'Preventing corruption, managing conflicts of interest, and enforcing anti-bribery controls.',
    keyRequirements: [
      'Zero-tolerance anti-corruption policies across all subsidiaries.',
      'Independent whistleblowing channels with guaranteed anti-retaliation.',
      'Rigorous conflict of interest disclosure and mitigation.'
    ]
  },
  {
    number: 'Clause 6.3',
    title: 'Human Rights Due Diligence',
    category: 'Human Rights',
    summary: 'Identifying, preventing, and mitigating human rights risks across operations and supply chains.',
    keyRequirements: [
      'Proactive human rights risk assessments across all tiers.',
      'Avoidance of complicity in third-party human rights abuses.',
      'Remediation mechanisms for affected communities and workers.'
    ]
  },
  {
    number: 'Clause 6.4',
    title: 'Labor Practices & Workforce Dignity',
    category: 'Labor Standards',
    summary: 'Ensuring fair wages, safe working conditions, and freedom of association.',
    keyRequirements: [
      'Absolute prohibition of forced labor and child labor.',
      'Living wages and reasonable working hours.',
      'Occupational health and safety (OH&S) committees and hazard reduction.'
    ]
  },
  {
    number: 'Clause 6.5',
    title: 'Environmental Stewardship & Climate Action',
    category: 'Environment',
    summary: 'Pollution prevention, sustainable resource use, and climate change mitigation.',
    keyRequirements: [
      'Source-reduction pollution prevention and effluent filtration.',
      'Lifecycle perspective (LCA) in product design and circular economy.',
      'Direct greenhouse gas reduction and biodiversity protection.'
    ]
  },
  {
    number: 'Clause 6.6 & 6.7',
    title: 'Fair Operating Practices & Consumer Protection',
    category: 'Market Conduct',
    summary: 'Fair competition, anti-cartel safeguards, product safety, and data privacy.',
    keyRequirements: [
      'Prohibition of price-fixing, bid-rigging, and unfair trade practices.',
      'Voluntary recalls and transparent warnings for defective products.',
      'Strict consumer data privacy and informed consent safeguards.'
    ]
  },
  {
    number: 'Clause 6.8',
    title: 'Community Involvement & Social Development',
    category: 'Community',
    summary: 'Engaging local populations and contributing to education, health, and economic development.',
    keyRequirements: [
      'Free, Prior, and Informed Consent (FPIC) for indigenous lands.',
      'Local employment and skills capacity building.',
      'Philanthropic investments aligned with community needs.'
    ]
  }
];

export const ClauseLibraryView: React.FC<ClauseLibraryViewProps> = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Foundational Principles', 'Organizational Governance', 'Governance', 'Human Rights', 'Labor Standards', 'Environment', 'Market Conduct', 'Community'];

  const filtered = clausesData.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || c.summary.toLowerCase().includes(searchTerm.toLowerCase()) || c.number.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div>
          <span className="bg-purple-200 border-2 border-black px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            Normative Reference
          </span>
          <h1 className="text-3xl font-black text-gray-900 mt-2">ISO 26001 Clause Library</h1>
          <p className="text-gray-600 font-medium text-sm">Explore official clauses, principles, and compliance requirements.</p>
        </div>
        <button
          onClick={onBack}
          className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 font-black text-black border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
        >
          Back to Dashboard
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-6 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search ISO clauses, topics, or keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border-3 border-black rounded-xl font-bold text-gray-900 focus:outline-none focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                soundFx.playClick();
                setSelectedCategory(cat);
              }}
              className={`px-4 py-1.5 rounded-full border-2 border-black font-black text-xs cursor-pointer transition-all ${
                selectedCategory === cat ? 'bg-yellow-300 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Clauses Grid */}
      <div className="space-y-6">
        {filtered.map((item, idx) => (
          <div key={idx} className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <div className="flex justify-between items-center">
              <span className="bg-yellow-300 border-2 border-black px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                {item.number}
              </span>
              <span className="text-xs font-black text-gray-500 uppercase tracking-wider bg-gray-100 px-3 py-1 rounded-full border border-black">
                {item.category}
              </span>
            </div>

            <h3 className="text-2xl font-black text-gray-900">{item.title}</h3>
            <p className="text-gray-700 font-medium text-base bg-gray-50 p-4 rounded-2xl border-2 border-black">
              {item.summary}
            </p>

            <div className="space-y-2 pt-2">
              <h4 className="font-black text-sm text-gray-900 uppercase tracking-wider">Mandatory Compliance Requirements:</h4>
              <ul className="space-y-2">
                {item.keyRequirements.map((req, rIdx) => (
                  <li key={rIdx} className="flex items-start space-x-3 text-sm font-bold text-gray-800 bg-emerald-50 p-3 rounded-xl border-2 border-black">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
