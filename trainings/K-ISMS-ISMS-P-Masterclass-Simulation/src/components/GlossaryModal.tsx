import React from 'react';
import { StoryPanel } from './StoryPanel';
import { BookOpen } from 'lucide-react';

export const GlossaryModal: React.FC = () => {
  const glossaryTerms = [
    { term: 'K-ISMS', definition: 'Korea Information Security Management System. Managed by MSIT and KISA. Comprises 16 management criteria and 64 protection measure criteria.' },
    { term: 'ISMS-P', definition: 'Information Security and Personal Information Protection Management System. Combines ISMS with 21 Personal Information Protection Act (PIPA) criteria (Total 102 criteria).' },
    { term: 'KISA', definition: 'Korea Internet & Security Agency. The government agency responsible for auditing and certifying K-ISMS and ISMS-P.' },
    { term: 'PIPC', definition: 'Personal Information Protection Commission. South Korea’s independent regulatory body for personal information protection.' },
    { term: 'PIPA', definition: 'Personal Information Protection Act. The primary overarching privacy statute in South Korea governing collection, use, retention, and destruction of personal data.' },
    { term: 'Data 3 Acts', definition: 'Amendments passed in 2020 to PIPA, Network Act, and Credit Information Act, introducing Pseudonymization (가명정보) to foster safe data utilization for AI and Big Data.' },
    { term: 'CSAP', definition: 'Cloud Security Assurance Program. Korea’s official security certification program for cloud service providers (CSPs).' },
    { term: 'CISO', definition: 'Chief Information Security Officer. Must be a designated executive with direct reporting to the Board of Directors and operational independence.' },
    { term: 'Pseudonymization (가명정보)', definition: 'Processing personal data so it cannot be attributed to a specific data subject without the use of additional separate information (linkage key).' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <StoryPanel title="K-ISMS-P Comprehensive Glossary & Reference (용어 사전)" soundEffect="*GLOSSARY*">
        <div className="space-y-4 text-zinc-800 dark:text-zinc-200">
          <p className="text-sm leading-relaxed">
            Essential Korean cybersecurity and data privacy acronyms, laws, and regulatory terms required for mastery in K-ISMS-P audits.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {glossaryTerms.map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-zinc-700 rounded-xl p-4 shadow-[3px_3px_0px_#18181b] space-y-1">
                <h4 className="font-black text-indigo-600 dark:text-indigo-400 text-sm flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> {item.term}
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>
        </div>
      </StoryPanel>
    </div>
  );
};
