import React, { useState } from 'react';
import { glossary } from '../data';
import { Search, Shield, Users, Server, Crosshair, BookA, Contact2 } from 'lucide-react';

interface GlossaryModalProps {
  onClose: () => void;
}

const CHARACTERS = [
  {
    name: "Alex 'The Shield' Chen",
    role: "Chief Information Security Officer",
    motivation: "Ensure the bank's digital defenses are impenetrable and fully DORA compliant.",
    icon: Shield,
    color: "bg-blue-400"
  },
  {
    name: "Sarah 'The Auditor' Jenkins",
    role: "Regulatory Compliance Lead",
    motivation: "Map every single third-party ICT dependency to ensure zero regulatory fines.",
    icon: Users,
    color: "bg-green-400"
  },
  {
    name: "Marcus 'The Cloud' Thorne",
    role: "Lead Cloud Architect",
    motivation: "Maintain 99.999% uptime while balancing legacy systems and new resilience mandates.",
    icon: Server,
    color: "bg-red-400"
  },
  {
    name: "Elena 'The Hacker' Rostova",
    role: "Red Team Lead (Internal)",
    motivation: "Break into the bank's systems before real threat actors do, fulfilling the TLPT mandate.",
    icon: Crosshair,
    color: "bg-purple-400"
  }
];

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'terms' | 'characters'>('terms');

  const filteredGlossary = glossary.filter(item => 
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-yellow-400/90 backdrop-blur-sm">
      <div className="bg-white border-8 border-black w-full max-w-2xl max-h-[90vh] flex flex-col shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative">
        <div className="sticky top-0 bg-white border-b-4 border-black p-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-black uppercase tracking-tighter italic">DORA Glossary</h2>
          <button 
            onClick={onClose}
            className="text-black hover:text-red-500 font-black text-3xl px-2 leading-none"
          >
            &times;
          </button>
        </div>
        
        <div className="flex border-b-4 border-black">
          <button
            onClick={() => setActiveTab('terms')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 font-black uppercase tracking-widest border-r-4 border-black transition-colors ${activeTab === 'terms' ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'}`}
          >
            <BookA className="w-5 h-5" /> Terms
          </button>
          <button
            onClick={() => setActiveTab('characters')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 font-black uppercase tracking-widest transition-colors ${activeTab === 'characters' ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'}`}
          >
            <Contact2 className="w-5 h-5" /> Characters
          </button>
        </div>

        {activeTab === 'terms' && (
          <div className="p-4 border-b-4 border-black bg-gray-100 flex items-center gap-3">
            <Search className="w-6 h-6" />
            <input 
              type="text" 
              placeholder="Search terms..." 
              className="flex-1 bg-white border-2 border-black p-2 font-bold outline-none uppercase text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        )}

        <div className="p-8 overflow-y-auto flex-1">
          {activeTab === 'terms' ? (
            filteredGlossary.length === 0 ? (
              <p className="text-lg font-bold uppercase text-center text-gray-500">No terms found.</p>
            ) : (
              <div className="space-y-6">
                {filteredGlossary.map((item, index) => (
                  <div key={index} className="border-l-4 border-yellow-400 pl-4 py-1">
                    <h3 className="text-xl font-black uppercase mb-2">{item.term}</h3>
                    <p className="text-sm font-bold uppercase tracking-widest leading-relaxed">
                      {item.definition}
                    </p>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CHARACTERS.map((char, index) => {
                const Icon = char.icon;
                return (
                  <div key={index} className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative pt-8 p-4 mt-8">
                    <div className={`absolute -top-8 left-4 w-16 h-16 ${char.color} border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}>
                      <Icon className="w-8 h-8 text-black" />
                    </div>
                    <h3 className="text-xl font-black uppercase mb-1 leading-tight">{char.name}</h3>
                    <div className="text-xs font-black uppercase bg-black text-white px-2 py-1 inline-block mb-3">
                      {char.role}
                    </div>
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-700 leading-snug">
                      <span className="text-black">Motivator:</span> {char.motivation}
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </div>
        
        <div className="bg-white border-t-4 border-black p-6 text-center">
          <button 
            onClick={onClose}
            className="bg-black hover:bg-gray-800 text-white font-black uppercase tracking-widest border-4 border-black px-12 py-3 text-lg shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.4)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
          >
            CLOSE GLOSSARY
          </button>
        </div>
      </div>
    </div>
  );
};
