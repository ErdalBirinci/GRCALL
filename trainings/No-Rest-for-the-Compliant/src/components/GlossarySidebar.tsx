import React, { useState } from 'react';
import { Search, X, BookOpen } from 'lucide-react';

interface GlossaryTerm {
  term: string;
  definition: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  { term: 'BCP', definition: 'Business Continuity Plan - A plan to ensure that business operations can continue during and after a disaster.' },
  { term: 'BYOD', definition: 'Bring Your Own Device - A policy allowing employees to bring their personal devices to the workplace.' },
  { term: 'CVE', definition: 'Common Vulnerabilities and Exposures - A list of publicly disclosed cybersecurity vulnerabilities.' },
  { term: 'DAC', definition: 'Discretionary Access Control - Access control where the owner of the resource decides who has access.' },
  { term: 'DRP', definition: 'Disaster Recovery Plan - A set of procedures to restore IT infrastructure and operations after a crisis.' },
  { term: 'IAM', definition: 'Identity and Access Management - Framework for business processes that facilitates the management of electronic or digital identities.' },
  { term: 'IDS', definition: 'Intrusion Detection System - A device or software application that monitors a network or systems for malicious activity or policy violations.' },
  { term: 'IPS', definition: 'Intrusion Prevention System - A network security/threat prevention technology that examines network traffic flows to detect and prevent vulnerability exploits.' },
  { term: 'KPI', definition: 'Key Performance Indicator - A measurable value that demonstrates how effectively a company is achieving key business objectives.' },
  { term: 'KRI', definition: 'Key Risk Indicator - A metric for measuring the likelihood that the combined probability of an event and its consequence will exceed the organization\'s risk appetite.' },
  { term: 'MAC', definition: 'Mandatory Access Control - A strict access control model where the operating system constrains the ability of a subject to access or generally perform some sort of operation on an object.' },
  { term: 'MTD', definition: 'Maximum Tolerable Downtime - The maximum length of time a business function can be unavailable without causing irreparable harm to the business.' },
  { term: 'RBAC', definition: 'Role-Based Access Control - Access is restricted to authorized users based on their role within the organization.' },
  { term: 'RPO', definition: 'Recovery Point Objective - The maximum acceptable amount of data loss measured in time.' },
  { term: 'RTO', definition: 'Recovery Time Objective - The targeted duration of time and a service level within which a business process must be restored after a disaster.' },
  { term: 'SOC', definition: 'System and Organization Controls - A suite of reports produced during an audit of a service organization\'s internal controls.' },
  { term: 'WRT', definition: 'Work Recovery Time - The remainder of the MTD; time needed to verify system/data integrity and resume normal operations.' }
].sort((a, b) => a.term.localeCompare(b.term));

interface GlossarySidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossarySidebar: React.FC<GlossarySidebarProps> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTerms = GLOSSARY_TERMS.filter(item => 
    item.term.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-[#FFFDF6] border-l-4 border-black shadow-[10px_0px_0px_0px_#000] z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col font-comic`}
      >
        <div className="flex items-center justify-between p-5 border-b-4 border-black bg-cyan-400">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black text-cyan-300 border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_#fff]">
              <BookOpen className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-[10px] font-bangers tracking-widest text-black bg-white px-2 py-0.5 border border-black rounded uppercase">AUDITOR REFERENCE</span>
              <h2 className="text-xl font-bangers tracking-wider text-black mt-0.5">CISA GLOSSARY</h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-9 h-9 bg-black text-white hover:bg-stone-800 border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_#fff] transition-all"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        </div>

        <div className="p-4 border-b-3 border-black bg-yellow-200">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-black stroke-[2.5]" />
            <input 
              type="text"
              placeholder="Search CISA terms & acronyms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border-3 border-black rounded-xl text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-black shadow-[3px_3px_0px_0px_#000] transition-all placeholder:text-stone-500 placeholder:font-normal"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-halftone-dots">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item) => (
              <div key={item.term} className="bg-white border-3 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_#000] hover:translate-x-0.5 transition-all relative">
                <div className="inline-block bg-yellow-300 border-2 border-black font-bangers text-base tracking-wide px-2.5 py-0.5 rounded text-black mb-2 shadow-[2px_2px_0px_0px_#000]">
                  {item.term}
                </div>
                <p className="text-sm font-bold text-stone-800 leading-snug">{item.definition}</p>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-black font-bangers text-lg">
              NO TERMS FOUND MATCHING "{searchQuery}"
            </div>
          )}
        </div>
      </div>
    </>
  );
};

