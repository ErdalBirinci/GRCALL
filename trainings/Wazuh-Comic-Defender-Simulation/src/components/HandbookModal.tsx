import React, { useState } from 'react';
import { X, BookOpen, Search, Users } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { terms } from '../data/terms';
import { CHARACTERS } from '../data/chapters';

interface HandbookModalProps {
  onClose: () => void;
}

type Tab = 'terms' | 'characters';

export const HandbookModal: React.FC<HandbookModalProps> = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('terms');

  const filteredTerms = terms.filter(
    (t) =>
      t.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const charactersArray = Object.values(CHARACTERS);
  const filteredCharacters = charactersArray.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-white border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="bg-[#00D1FF] border-b-8 border-black p-4 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <BookOpen size={32} />
            <h2 className="text-2xl font-black uppercase italic tracking-widest">Agent's Handbook</h2>
          </div>
          
          <div className="flex items-center gap-4 flex-1 justify-end">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input
                type="text"
                placeholder="Search handbook..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-4 border-black font-bold uppercase placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-yellow-400 focus:border-black"
              />
            </div>
            
            <button 
              onClick={onClose}
              className="hover-pop bg-[#FF3E3E] text-white border-4 border-black p-1 hover:bg-red-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-shrink-0"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b-4 border-black bg-white">
          <button 
            onClick={() => setActiveTab('terms')}
            className={`hover-pop flex-1 p-3 font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-colors ${activeTab === 'terms' ? 'bg-[#FFD600] border-b-4 border-black' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            <BookOpen size={18} /> Technical Terms
          </button>
          <div className="w-1 bg-black"></div>
          <button 
            onClick={() => setActiveTab('characters')}
            className={`hover-pop flex-1 p-3 font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-colors ${activeTab === 'characters' ? 'bg-[#FFD600] border-b-4 border-black' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            <Users size={18} /> Characters
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#FFF9E6]">
          {activeTab === 'terms' && (
            filteredTerms.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTerms.map((t, idx) => (
                  <div key={idx} className="hover-pop bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <h3 className="font-black uppercase text-lg mb-2 bg-[#FFD600] inline-block px-2 border-2 border-black -rotate-2">{t.term}</h3>
                    <p className="font-bold text-sm leading-relaxed">{t.definition}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <BookOpen size={48} className="text-gray-400 mb-4" />
                <p className="text-xl font-bold uppercase text-gray-500">No definitions found for "{searchQuery}"</p>
              </div>
            )
          )}

          {activeTab === 'characters' && (
            filteredCharacters.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredCharacters.map((char) => {
                  // @ts-ignore
                  const IconComponent = LucideIcons[char.icon] || LucideIcons.User;
                  return (
                    <div key={char.id} className="hover-pop bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 relative flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
                      <div className="absolute top-0 right-0 bg-[#00D1FF] border-b-4 border-l-4 border-black px-3 py-1 font-black uppercase text-xs z-10 shadow-[-2px_2px_0px_0px_rgba(0,0,0,1)]">
                        {char.role}
                      </div>
                      
                      <div className={`flex-shrink-0 w-24 h-24 md:w-32 md:h-32 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center ${char.color} -rotate-3 hover:rotate-0 transition-transform`}>
                        <IconComponent size={64} className="text-white" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-black uppercase text-xl md:text-2xl mb-1 tracking-tighter leading-tight bg-[#FFD600] inline-block px-2 border-2 border-black rotate-1">{char.name}</h3>
                        <p className="font-bold text-gray-800 leading-relaxed mt-4">{char.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <Users size={48} className="text-gray-400 mb-4" />
                <p className="text-xl font-bold uppercase text-gray-500">No characters found for "{searchQuery}"</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
