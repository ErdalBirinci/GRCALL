import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Book, Users, ShieldAlert, Gavel, Library, Search } from 'lucide-react';
import { CharacterType, Chapter } from '../types';

interface EvidenceLockerProps {
  isOpen: boolean;
  onClose: () => void;
  unlockedCharacters: CharacterType[];
  encounteredArticles: string[];
  storyData: Chapter[];
}

const terms = [
  { term: "Personal Data", definition: "Any information relating to an identified or identifiable natural person (Article 4)." },
  { term: "Controller", definition: "Entity that determines the purposes and means of processing personal data." },
  { term: "Processor", definition: "Entity that processes data on behalf of the controller." },
  { term: "Data Minimisation", definition: "Collecting only data that is adequate, relevant, and strictly necessary for the specified purpose." },
  { term: "Consent", definition: "Freely given, specific, informed, and unambiguous indication of the user's wishes (Article 7)." },
  { term: "Right to Erasure", definition: "Also known as the 'Right to be forgotten' (Article 17). Users can request their data be deleted." },
  { term: "Data Portability", definition: "Right to receive data in a structured, commonly used, machine-readable format (Article 20)." },
  { term: "72-Hour Rule", definition: "Data breaches must be reported to the supervisory authority within 72 hours (Article 33)." },
  { term: "Administrative Fines", definition: "Up to €20M or 4% of global annual turnover for severe GDPR violations (Article 83)." }
];

const characters: { id: CharacterType; name: string; role: string; desc: string; lore: string }[] = [
  { id: 'hero', name: "You (The Hero)", role: "New Employee", desc: "Trying to keep the company compliant and out of legal trouble.", lore: "Hired straight out of college. You quickly realized DataCorp is a privacy nightmare and took it upon yourself to keep the company out of court." },
  { id: 'boss', name: "Mr. Sterling", role: "CEO", desc: "Wants to collect ALL the data. Frequently needs reminding about privacy laws.", lore: "Believes 'Data is the new oil' and has a tendency to ignore compliance for the sake of aggressive hyper-growth. Has his lawyer on speed dial." },
  { id: 'dpo', name: "Diana", role: "Data Protection Officer (DPO)", desc: "The voice of reason. Knows the GDPR inside out and protects the company from massive fines.", lore: "A former tech lawyer who has seen too many startups go bankrupt from regulatory fines. Does not tolerate 'move fast and break things'." },
  { id: 'hacker', name: "Anonymous Hacker / Angry User", role: "Threat Actor / Data Subject", desc: "Exploits weak security to steal plaintext passwords, or demands data rights.", lore: "Whether a malicious actor or a concerned citizen, they test your compliance mechanisms to the limit. They know their rights under Article 15-22." },
  { id: 'lawyer', name: "Corporate Lawyer", role: "Legal Counsel", desc: "Focuses on contracts and liability.", lore: "Mostly deals with Data Processing Agreements (Article 28) and liability clauses to shift blame away from DataCorp." },
  { id: 'auditor', name: "Lead Auditor", role: "DPA Representative", desc: "Determines if your company gets a slap on the wrist or a €20M fine.", lore: "Has a sharp eye for missing DPIAs and unsecured databases. Represents the terrifying power of the Supervisory Authority." },
  { id: 'narrator', name: "Narrator", role: "The Observer", desc: "Sets the scene.", lore: "An omniscient voice chronicling your attempts to not get fired or arrested." }
];

const caseStudies = [
  { company: "Meta (Facebook) Ireland", fine: "€1.2 Billion", reason: "Unlawful data transfers from the EU to the US without adequate safeguards (Schrems II)." },
  { company: "Amazon Europe Core", fine: "€746 Million", reason: "Non-compliance with general data processing principles, particularly around cookie consent and targeted advertising." },
  { company: "British Airways", fine: "£20 Million", reason: "Failure to implement adequate security measures, leading to a massive data breach affecting 400,000 customers." },
  { company: "H&M Hamburg", fine: "€35 Million", reason: "Unlawful monitoring and recording of employees' personal lives, illness records, and religious beliefs (Special Category data)." },
  { company: "Google LLC", fine: "€50 Million", reason: "Lack of transparency, inadequate information provided to users, and lack of valid consent for personalized ads." }
];

export const EvidenceLocker: React.FC<EvidenceLockerProps> = ({ isOpen, onClose, unlockedCharacters, encounteredArticles, storyData }) => {
  const [activeTab, setActiveTab] = useState<'terms' | 'characters' | 'cases' | 'library'>('terms');
  const [searchQuery, setSearchQuery] = useState('');

  // get unique articles
  const allArticles = Array.from(new Set(storyData.map(c => c.deepDive.title)));
  const filteredArticles = allArticles.filter((title: string) => {
    const content = storyData.find(c => c.deepDive.title === title)?.deepDive.content || '';
    const q = searchQuery.toLowerCase();
    return title.toLowerCase().includes(q) || content.toLowerCase().includes(q);
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-5xl bg-[#FFFBEB] comic-border-lg flex flex-col max-h-[90vh] overflow-hidden relative"
          >
            {/* Header */}
            <div className="bg-black text-white p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <ShieldAlert size={32} className="text-[#FF6600]" />
                <h2 className="impact-text text-3xl tracking-widest text-[#FFF100]">EVIDENCE LOCKER</h2>
              </div>
              <button 
                onClick={onClose}
                className="bg-[#FF6600] hover:bg-white hover:text-black transition-colors w-10 h-10 flex items-center justify-center border-2 border-transparent hover:border-black"
              >
                <X size={24} className="font-black" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap border-b-4 border-black shrink-0 bg-white">
              <button
                onClick={() => setActiveTab('terms')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 impact-text text-sm md:text-xl transition-colors border-r-4 border-black ${
                  activeTab === 'terms' ? 'bg-[#FFF100] text-black' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                }`}
              >
                <Book size={24} /> <span className="hidden md:inline">GDPR TERMS</span><span className="md:hidden">TERMS</span>
              </button>
              <button
                onClick={() => setActiveTab('characters')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 impact-text text-sm md:text-xl transition-colors border-r-4 border-black ${
                  activeTab === 'characters' ? 'bg-[#FFF100] text-black' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                }`}
              >
                <Users size={24} /> DOSSIERS
              </button>
              <button
                onClick={() => setActiveTab('cases')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 impact-text text-sm md:text-xl transition-colors border-r-4 border-black ${
                  activeTab === 'cases' ? 'bg-[#FFF100] text-black' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                }`}
              >
                <Gavel size={24} /> <span className="hidden md:inline">CASE STUDIES</span><span className="md:hidden">CASES</span>
              </button>
              <button
                onClick={() => setActiveTab('library')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 impact-text text-sm md:text-xl transition-colors ${
                  activeTab === 'library' ? 'bg-[#FFF100] text-black' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                }`}
              >
                <Library size={24} /> LIBRARY
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 bg-halftone">
              {activeTab === 'terms' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {terms.map((item, idx) => (
                    <div key={idx} className="bg-white comic-border p-4 relative overflow-hidden group hover:bg-[#FFFBEB] transition-colors">
                      <div className="absolute top-0 right-0 bg-[#FF6600] w-8 h-8 flex items-center justify-center text-white impact-text border-l-4 border-b-4 border-black">
                        {idx + 1}
                      </div>
                      <h3 className="impact-text text-xl mb-2 pr-6">{item.term}</h3>
                      <p className="font-sans font-bold text-sm leading-relaxed">{item.definition}</p>
                    </div>
                  ))}
                </div>
              )}
              
              {activeTab === 'characters' && (
                <div className="flex flex-col gap-4">
                  {characters.filter(char => unlockedCharacters.includes(char.id)).map((char, idx) => (
                    <div key={idx} className="bg-white comic-border p-4 flex flex-col md:flex-row gap-4 items-start relative overflow-hidden">
                      <div className="w-16 h-16 shrink-0 bg-black rounded-full comic-border flex items-center justify-center text-white impact-text text-2xl">
                        {char.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <h3 className="impact-text text-2xl text-[#FF6600]">{char.name}</h3>
                        <p className="font-black uppercase text-xs tracking-widest mb-2 bg-[#FFF100] inline-block px-2 border-2 border-black">{char.role}</p>
                        <p className="font-sans font-bold text-gray-800 mb-2">{char.desc}</p>
                        <div className="bg-gray-100 p-2 border-l-4 border-black text-sm font-sans text-gray-700 italic">
                          "{char.lore}"
                        </div>
                      </div>
                    </div>
                  ))}
                  {characters.filter(char => unlockedCharacters.includes(char.id)).length === 0 && (
                    <div className="text-center p-8 bg-gray-100 border-4 border-dashed border-gray-400">
                      <p className="impact-text text-2xl text-gray-500">NO DOSSIERS UNLOCKED YET</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'cases' && (
                <div className="flex flex-col gap-4">
                  {caseStudies.map((study, idx) => (
                    <div key={idx} className="bg-white comic-border p-4 relative overflow-hidden">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="impact-text text-2xl text-black">{study.company}</h3>
                        <div className="bg-red-500 text-white px-3 py-1 impact-text text-xl border-2 border-black">
                          {study.fine}
                        </div>
                      </div>
                      <p className="font-sans font-bold text-gray-800">{study.reason}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'library' && (
                <div className="flex flex-col gap-4">
                  <div className="bg-black text-white p-4 comic-border mb-2 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto flex-1">
                      <h3 className="impact-text text-xl tracking-widest uppercase">Article Collection Progress</h3>
                      <div className="relative w-full md:max-w-xs ml-auto">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="text"
                          placeholder="Search articles..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 bg-white text-black font-sans font-bold comic-border focus:outline-none focus:ring-2 focus:ring-[#FF6600]"
                        />
                      </div>
                    </div>
                    <div className="text-2xl font-black text-[#FFF100] shrink-0">{encounteredArticles.length} / {allArticles.length}</div>
                  </div>
                  
                  {filteredArticles.length === 0 ? (
                    <div className="text-center p-8 bg-gray-100 border-4 border-dashed border-gray-400">
                      <p className="impact-text text-2xl text-gray-500">NO ARTICLES MATCH YOUR SEARCH</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredArticles.map((articleTitle, idx) => {
                        const isUnlocked = encounteredArticles.includes(articleTitle);
                        const articleContent = storyData.find(c => c.deepDive.title === articleTitle)?.deepDive.content;
                        
                        return (
                          <div key={idx} className={`p-4 comic-border relative flex flex-col transition-all ${isUnlocked ? 'bg-white' : 'bg-gray-200 opacity-70 grayscale'}`}>
                            <h4 className="impact-text text-lg text-black mb-2 flex items-center gap-2">
                              {isUnlocked ? <Book size={20} className="text-[#FF6600]" /> : <ShieldAlert size={20} />} 
                              {articleTitle}
                            </h4>
                            {isUnlocked ? (
                              <p className="font-sans text-sm text-gray-800 leading-relaxed bg-[#FFFBEB] p-3 border-2 border-black flex-1">
                                {articleContent}
                              </p>
                            ) : (
                              <div className="flex-1 flex items-center justify-center bg-gray-300 border-2 border-dashed border-gray-400 p-4">
                                  <span className="font-black text-sm uppercase text-gray-500 tracking-widest">LOCKED (DISCOVER IN STORY)</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Footer */}
            <div className="bg-white border-t-4 border-black p-4 shrink-0 text-center">
               <p className="font-black text-sm uppercase tracking-tighter">Use this intel during knowledge checks!</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
