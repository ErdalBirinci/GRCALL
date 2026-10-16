import React, { useState } from 'react';
import { BookOpen, X, Search, Shield, Server, FileText } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const knowledgeData = [
  {
    category: "Frameworks & Standards",
    icon: <FileText className="w-5 h-5 text-blue-500" />,
    items: [
      {
        term: "ISO 27001",
        definition: "An international standard for managing information security. Think of it as a master blueprint for building a secure organization, covering everything from employee training to network security."
      },
      {
        term: "SOC 2 (Service Organization Control 2)",
        definition: "A framework assessing how well a service provider manages customer data. It focuses on five 'Trust Services Criteria': Security, Availability, Processing Integrity, Confidentiality, and Privacy."
      },
      {
        term: "GDPR",
        definition: "The General Data Protection Regulation. A strict EU privacy law giving individuals control over their personal data and requiring organizations to protect it securely."
      },
      {
        term: "NIS2",
        definition: "An EU directive aimed at achieving a high common level of cybersecurity across Member States. It mandates stricter risk management and incident reporting for essential entities."
      }
    ]
  },
  {
    category: "Security Concepts",
    icon: <Shield className="w-5 h-5 text-emerald-500" />,
    items: [
      {
        term: "MFA (Multi-Factor Authentication)",
        definition: "Requiring two or more verification methods to access an account (e.g., a password plus a code sent to your phone). It heavily reduces the risk of compromised passwords."
      },
      {
        term: "Principle of Least Privilege",
        definition: "Giving users or systems only the minimum level of access—or permissions—needed to perform their job functions, and nothing more."
      },
      {
        term: "Encryption at Rest vs. In Transit",
        definition: "'At rest' means protecting data stored on a disk or database. 'In transit' means protecting data while it travels across a network (like the internet) so it can't be intercepted."
      }
    ]
  },
  {
    category: "Cloud & Infrastructure",
    icon: <Server className="w-5 h-5 text-violet-500" />,
    items: [
      {
        term: "IaC (Infrastructure as Code)",
        definition: "Managing and provisioning computing infrastructure through machine-readable definition files (code), rather than physical hardware configuration or interactive configuration tools."
      },
      {
        term: "S3 Bucket",
        definition: "A public cloud storage resource available in Amazon Web Services (AWS). It's essentially a large folder in the cloud used to store objects (files, images, backups)."
      },
      {
        term: "OAuth Token",
        definition: "A secure credential used by third-party applications to access resources on your behalf, without you having to give them your actual username and password."
      }
    ]
  }
];

export function GrcKnowledgeBase({ isOpen, onClose }: Props) {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredData = knowledgeData.map(category => ({
    ...category,
    items: category.items.filter(item => 
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.items.length > 0);

  return (
    <>
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 animate-fade-in" onClick={onClose} />
      
      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col transform transition-transform animate-slide-up sm:animate-none">
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight">GRC Knowledge Base</h2>
              <p className="text-[11px] text-slate-600 uppercase tracking-widest font-bold font-display tracking-wide mt-0.5">Quick Reference Guide</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-600 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 border-b border-slate-100 bg-yellow-50 shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
            <input 
              type="text"
              placeholder="Search terms, frameworks, concepts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
          {filteredData.length > 0 ? (
            filteredData.map((category, idx) => (
              <div key={idx}>
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                  {category.icon}
                  <h3 className="font-bold text-black">{category.category}</h3>
                </div>
                <div className="space-y-4">
                  {category.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="bg-yellow-50 rounded-xl p-4 border border-slate-100 hover:border-blue-100 hover:shadow-sm transition-all group">
                      <h4 className="font-bold text-black text-sm mb-1 group-hover:text-blue-700 transition-colors">{item.term}</h4>
                      <p className="text-sm text-gray-900 leading-relaxed">{item.definition}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6 text-slate-600" />
              </div>
              <h3 className="font-bold text-black mb-1">No results found</h3>
              <p className="text-sm text-gray-800">We couldn't find any terms matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
