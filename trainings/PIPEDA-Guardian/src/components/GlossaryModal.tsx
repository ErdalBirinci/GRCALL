import React, { useState } from 'react';
import { soundEffects } from '../utils/soundEffects';
import { speechManager } from '../utils/speechSynthesis';
import { X, Search, Book, Volume2, ShieldCheck, Scale, FileText } from 'lucide-react';

interface GlossaryTerm {
  term: string;
  abbreviation?: string;
  category: 'Principle' | 'Statutory Requirement' | 'OPC Concept' | 'Reform / CPPA';
  sectionRef?: string;
  definition: string;
  example: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Real Risk of Significant Harm',
    abbreviation: 'RROSH',
    category: 'Statutory Requirement',
    sectionRef: 'PIPEDA Section 10.1(1)',
    definition: 'The statutory threshold determining whether a security breach MUST be reported to the Office of the Privacy Commissioner (OPC) and affected individuals. Takes into account sensitivity of data and probability of misuse.',
    example: 'Stolen unencrypted passwords combined with SIN numbers creates an immediate RROSH.'
  },
  {
    term: 'Subject Access Request',
    abbreviation: 'SAR',
    category: 'Statutory Requirement',
    sectionRef: 'PIPEDA Principle 4.9 & Section 9',
    definition: 'An individual\'s statutory right to request access to all personal information an organization holds about them, along with details on how it has been used and disclosed.',
    example: 'A customer asking for a full transcript of their phone calls and account audit logs.'
  },
  {
    term: 'Chief Privacy Officer',
    abbreviation: 'CPO',
    category: 'Principle',
    sectionRef: 'PIPEDA Principle 4.1',
    definition: 'The designated individual accountable for an organization\'s overall PIPEDA compliance, privacy governance, and liaison with the Privacy Commissioner.',
    example: 'The executive who signs off on Data Protection Agreements (DPAs) and conducts annual privacy impact audits.'
  },
  {
    term: 'Consumer Privacy Protection Act',
    abbreviation: 'CPPA / Bill C-27',
    category: 'Reform / CPPA',
    sectionRef: 'Proposed PIPEDA Modernization',
    definition: 'Pending federal Canadian legislation designed to replace PIPEDA\'s commercial privacy rules with stricter administrative monetary penalties (up to 3-5% of global revenue) and new artificial intelligence obligations under AIDA.',
    example: 'CPPA introduces explicit algorithmic transparency rights for automated decision-making systems.'
  },
  {
    term: 'Express Consent',
    category: 'Principle',
    sectionRef: 'PIPEDA Principle 4.3',
    definition: 'An affirmative, explicit opt-in action taken by an individual agreeing to the collection, use, or disclosure of personal data. MANDATORY for sensitive information (health, financial, biometric).',
    example: 'Checking an un-prechecked box agreeing to fingerprint scanning for building entry.'
  },
  {
    term: 'Implied Consent',
    category: 'Principle',
    sectionRef: 'PIPEDA Principle 4.3',
    definition: 'Consent inferred from an individual\'s actions or context. Only valid for non-sensitive data where the collection falls well within reasonable user expectations.',
    example: 'Providing a delivery address when purchasing a physical book online implies consent to ship the parcel.'
  },
  {
    term: 'Office of the Privacy Commissioner of Canada',
    abbreviation: 'OPC',
    category: 'OPC Concept',
    sectionRef: 'Federal Oversight Body',
    definition: 'The independent federal agent of Parliament responsible for overseeing compliance with PIPEDA and the Privacy Act, investigating complaints, issuing case findings, and initiating audits.',
    example: 'The OPC issuing a formal public report following a major telecommunications data leak.'
  },
  {
    term: 'Breach Record Keeping',
    category: 'Statutory Requirement',
    sectionRef: 'PIPEDA Section 10.3',
    definition: 'The legal obligation requiring organizations to maintain a mandatory log of EVERY security safeguard breach for at least 24 months, even if the breach did NOT meet the RROSH threshold.',
    example: 'Logging a minor misplaced USB drive that was recovered unopened in an internal breach register.'
  },
  {
    term: 'Substantially Similar Legislation',
    category: 'OPC Concept',
    sectionRef: 'PIPEDA Section 25(1)',
    definition: 'Provincial private sector laws deemed by the Governor in Council to offer comparable protection to PIPEDA. Exempts intra-provincial commercial activities in Alberta (PIPA), BC (PIPA), and Quebec (Law 25).',
    example: 'A Vancouver shop handling local BC customer data complies with BC PIPA instead of PIPEDA for intra-provincial transactions.'
  },
  {
    term: 'Solicitor-Client Privilege Redaction',
    category: 'Statutory Requirement',
    sectionRef: 'PIPEDA Section 9(3)(a)',
    definition: 'A mandatory legal exemption prohibiting organizations from disclosing personal information in an access request if the information is protected by legal counsel privilege.',
    example: 'Redacting confidential legal advice provided by in-house corporate counsel before releasing an SAR file.'
  }
];

interface GlossaryModalProps {
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredTerms = GLOSSARY_TERMS.filter(term => {
    const matchesSearch = 
      term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (term.abbreviation && term.abbreviation.toLowerCase().includes(searchQuery.toLowerCase())) ||
      term.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (term.sectionRef && term.sectionRef.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || term.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white border-6 border-black rounded-3xl max-w-3xl w-full p-6 md:p-8 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={() => {
            soundEffects.playPop();
            onClose();
          }}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 border-2 border-black p-2 rounded-full text-black"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b-3 border-black pb-4 mb-4">
          <div className="bg-cyan-400 text-black p-2.5 rounded-xl border-2 border-black text-2xl font-black">
            📚
          </div>
          <div>
            <h2 className="text-2xl font-black text-black">
              PIPEDA Legal Glossary & Terms Dictionary
            </h2>
            <p className="text-xs font-bold text-gray-700">
              Essential statutory terms, abbreviations, and OPC regulatory concepts.
            </p>
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-3 mb-4">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search terms, RROSH, SAR, CPO, sections..."
              className="w-full pl-9 pr-4 py-2 border-2 border-black rounded-xl font-bold text-xs bg-gray-50 text-black outline-none focus:bg-white focus:ring-2 ring-yellow-400"
            />
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            {['All', 'Principle', 'Statutory Requirement', 'OPC Concept', 'Reform / CPPA'].map(cat => (
              <button
                key={cat}
                onClick={() => {
                  soundEffects.playPop();
                  setSelectedCategory(cat);
                }}
                className={`px-3 py-1 rounded-lg border-2 border-black font-extrabold transition-all ${
                  selectedCategory === cat 
                    ? 'bg-yellow-300 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Term List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item, idx) => (
              <div 
                key={idx}
                className="bg-amber-50 border-2 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2 hover:bg-yellow-50 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-sm text-black">
                      {item.term} {item.abbreviation && <span className="bg-black text-yellow-300 px-1.5 py-0.5 rounded text-xs font-mono ml-1">({item.abbreviation})</span>}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        soundEffects.playPop();
                        speechManager.speak(`${item.term}. ${item.definition}`);
                      }}
                      className="bg-white border border-black p-1 rounded hover:bg-gray-100 text-black"
                      title="Read aloud"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    {item.sectionRef && (
                      <span className="bg-emerald-200 border border-black text-black px-2 py-0.5 rounded text-[10px] font-black uppercase">
                        {item.sectionRef}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs font-medium text-gray-800 leading-relaxed">
                  {item.definition}
                </p>

                <div className="bg-white/80 p-2.5 rounded-xl border border-black/30 text-[11px] font-semibold text-gray-700">
                  <strong className="text-black uppercase font-black text-[10px] block mb-0.5">Real-World Case Context:</strong>
                  {item.example}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500 font-bold text-xs">
              No matching legal terms found. Try searching for "RROSH" or "Consent".
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
