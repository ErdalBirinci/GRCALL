import React, { useState, useEffect } from 'react';
import { BookOpen, X, Search, ChevronRight, Bookmark, BookmarkCheck, Trash2, FolderHeart, Tag, Edit3, Save, Sparkles, Check } from 'lucide-react';
import { ISO_GLOSSARY, ISO_29151_CLAUSES } from '../data/isoContent';
import { soundManager } from '../utils/audioUtils';

interface GlossaryModalProps {
  onClose: () => void;
}

export interface VaultItem {
  id: string;
  type: 'clause' | 'term';
  title: string;
  subtitle?: string;
  content: string;
  details?: string;
  category: 'Exam Prep' | 'Audit Checklist' | 'Workplace Implementation' | 'General';
  notes?: string;
  savedAt: string;
}

const VAULT_CATEGORIES = ['All', 'Exam Prep', 'Audit Checklist', 'Workplace Implementation', 'General'] as const;

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'clauses' | 'glossary' | 'vault'>('clauses');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [tempNote, setTempNote] = useState('');

  // Load vault items from localStorage
  const [vaultItems, setVaultItems] = useState<VaultItem[]>(() => {
    const saved = localStorage.getItem('iso29151_knowledge_vault');
    return saved ? JSON.parse(saved) : [];
  });

  // Save vault items to localStorage
  useEffect(() => {
    localStorage.setItem('iso29151_knowledge_vault', JSON.stringify(vaultItems));
  }, [vaultItems]);

  const isItemSaved = (id: string) => vaultItems.some((v) => v.id === id);

  const handleToggleVaultClause = (clause: typeof ISO_29151_CLAUSES[0], category: VaultItem['category'] = 'General') => {
    const existingIndex = vaultItems.findIndex((v) => v.id === clause.id);
    if (existingIndex >= 0) {
      soundManager.playSwoosh();
      setVaultItems((prev) => prev.filter((v) => v.id !== clause.id));
    } else {
      soundManager.playSuccess();
      const newItem: VaultItem = {
        id: clause.id,
        type: 'clause',
        title: `Clause ${clause.number} - ${clause.title}`,
        subtitle: clause.relatedIso27002,
        content: clause.summary,
        details: clause.controlObjective,
        category: category,
        notes: '',
        savedAt: new Date().toLocaleDateString(),
      };
      setVaultItems((prev) => [newItem, ...prev]);
    }
  };

  const handleToggleVaultTerm = (termItem: typeof ISO_GLOSSARY[0], category: VaultItem['category'] = 'General') => {
    const itemId = `term-${termItem.term.toLowerCase().replace(/\s+/g, '-')}`;
    const existingIndex = vaultItems.findIndex((v) => v.id === itemId);
    if (existingIndex >= 0) {
      soundManager.playSwoosh();
      setVaultItems((prev) => prev.filter((v) => v.id !== itemId));
    } else {
      soundManager.playSuccess();
      const newItem: VaultItem = {
        id: itemId,
        type: 'term',
        title: termItem.term,
        subtitle: 'ISO 29151 Terminology',
        content: termItem.definition,
        category: category,
        notes: '',
        savedAt: new Date().toLocaleDateString(),
      };
      setVaultItems((prev) => [newItem, ...prev]);
    }
  };

  const handleRemoveFromVault = (id: string) => {
    soundManager.playSwoosh();
    setVaultItems((prev) => prev.filter((v) => v.id !== id));
  };

  const handleChangeCategory = (id: string, newCategory: VaultItem['category']) => {
    soundManager.playPop();
    setVaultItems((prev) =>
      prev.map((v) => (v.id === id ? { ...v, category: newCategory } : v))
    );
  };

  const handleSaveNote = (id: string) => {
    soundManager.playPop();
    setVaultItems((prev) =>
      prev.map((v) => (v.id === id ? { ...v, notes: tempNote } : v))
    );
    setEditingNoteId(null);
    setTempNote('');
  };

  const filteredClauses = ISO_29151_CLAUSES.filter(
    (c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.number.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredGlossary = ISO_GLOSSARY.filter(
    (g) =>
      g.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredVault = vaultItems.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.notes && item.notes.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border-4 border-black rounded-3xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-[8px_8px_0px_0px_#FF3366] overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-purple-900 text-yellow-300 p-5 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-300 p-2 rounded-lg border-2 border-black text-black">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-wide">ISO/IEC 29151:2026 HANDBOOK</h2>
              <p className="text-xs font-bold text-purple-200">Code of Practice PII Protection Controls & Terminology</p>
            </div>
          </div>
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-yellow-300 hover:bg-yellow-400 p-2 rounded-full border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Navigation Controls */}
        <div className="bg-amber-50 p-4 border-b-2 border-black flex flex-col md:flex-row gap-3 items-center justify-between">
          {/* Search Box */}
          <div className="flex items-center bg-white border-2 border-black rounded-xl px-3 py-2 w-full md:w-72 shadow-[2px_2px_0px_0px_#000]">
            <Search className="w-4 h-4 text-gray-500 mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search clause, term or saved notes..."
              className="text-xs font-black text-black bg-transparent border-none focus:outline-none w-full"
            />
          </div>

          {/* View Toggle Tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                soundManager.playPop();
                setActiveTab('clauses');
              }}
              className={`px-3 py-2 rounded-xl border-2 border-black font-black text-xs cursor-pointer shadow-[2px_2px_0px_0px_#000] ${
                activeTab === 'clauses' ? 'bg-yellow-400 text-black' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              ISO CLAUSES ({ISO_29151_CLAUSES.length})
            </button>
            <button
              onClick={() => {
                soundManager.playPop();
                setActiveTab('glossary');
              }}
              className={`px-3 py-2 rounded-xl border-2 border-black font-black text-xs cursor-pointer shadow-[2px_2px_0px_0px_#000] ${
                activeTab === 'glossary' ? 'bg-cyan-400 text-black' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              GLOSSARY TERMS ({ISO_GLOSSARY.length})
            </button>
            <button
              onClick={() => {
                soundManager.playPop();
                setActiveTab('vault');
              }}
              className={`px-3 py-2 rounded-xl border-2 border-black font-black text-xs cursor-pointer shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 ${
                activeTab === 'vault' ? 'bg-purple-600 text-yellow-300' : 'bg-white text-purple-950 hover:bg-purple-100'
              }`}
            >
              <FolderHeart className="w-4 h-4" />
              <span>VAULT ({vaultItems.length})</span>
            </button>
          </div>
        </div>

        {/* Content List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {activeTab === 'clauses' && (
            <div className="space-y-4">
              {filteredClauses.map((clause) => {
                const saved = isItemSaved(clause.id);
                return (
                  <div
                    key={clause.id}
                    className="bg-yellow-50 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000] space-y-2 relative"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-black text-yellow-300 text-xs font-black px-2.5 py-1 rounded border border-black uppercase">
                          Clause {clause.number}
                        </span>
                        <h3 className="text-base font-black text-black">{clause.title}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-purple-900 bg-purple-100 px-2 py-0.5 rounded border border-black hidden sm:inline-block">
                          {clause.relatedIso27002}
                        </span>
                        <button
                          onClick={() => handleToggleVaultClause(clause)}
                          title={saved ? 'Remove from Knowledge Vault' : 'Save to Knowledge Vault'}
                          className={`p-2 rounded-xl border-2 border-black cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-transform hover:scale-105 ${
                            saved ? 'bg-amber-400 text-black' : 'bg-white text-gray-700 hover:bg-yellow-200'
                          }`}
                        >
                          {saved ? <BookmarkCheck className="w-4 h-4 fill-black" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <p className="text-xs font-extrabold text-gray-800 leading-relaxed">{clause.summary}</p>

                    <div className="bg-white p-3 rounded-xl border-2 border-black space-y-1.5 mt-2">
                      <p className="text-xs font-black text-purple-900">🎯 Control Objective:</p>
                      <p className="text-xs font-bold text-gray-700">{clause.controlObjective}</p>
                      <p className="text-xs font-black text-emerald-800 pt-1">💡 Implementation Guidance:</p>
                      <p className="text-xs font-bold text-gray-700">{clause.implementationGuideline}</p>
                    </div>
                  </div>
                );
              })}
              {filteredClauses.length === 0 && (
                <p className="text-center font-black text-gray-500 py-8">No clauses matched your query.</p>
              )}
            </div>
          )}

          {activeTab === 'glossary' && (
            <div className="space-y-4">
              {filteredGlossary.map((item, idx) => {
                const itemId = `term-${item.term.toLowerCase().replace(/\s+/g, '-')}`;
                const saved = isItemSaved(itemId);
                return (
                  <div
                    key={idx}
                    className="bg-cyan-50 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000] space-y-2 relative"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-black text-black flex items-center gap-2">
                        <ChevronRight className="w-4 h-4 text-purple-700" />
                        {item.term}
                      </h3>
                      <button
                        onClick={() => handleToggleVaultTerm(item)}
                        title={saved ? 'Remove from Knowledge Vault' : 'Save to Knowledge Vault'}
                        className={`p-2 rounded-xl border-2 border-black cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-transform hover:scale-105 ${
                          saved ? 'bg-amber-400 text-black' : 'bg-white text-gray-700 hover:bg-cyan-200'
                        }`}
                      >
                        {saved ? <BookmarkCheck className="w-4 h-4 fill-black" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-xs font-extrabold text-gray-800 leading-relaxed pl-6">{item.definition}</p>
                  </div>
                );
              })}
              {filteredGlossary.length === 0 && (
                <p className="text-center font-black text-gray-500 py-8">No glossary terms matched your query.</p>
              )}
            </div>
          )}

          {activeTab === 'vault' && (
            <div className="space-y-4">
              {/* Vault Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-2 bg-purple-50 p-3 rounded-xl border-2 border-black">
                <span className="text-xs font-black uppercase text-purple-900 flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" /> Filter Category:
                </span>
                {VAULT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      soundManager.playPop();
                      setSelectedCategory(cat);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-black border border-black cursor-pointer transition-transform ${
                      selectedCategory === cat ? 'bg-purple-900 text-yellow-300 shadow-[2px_2px_0px_0px_#000]' : 'bg-white text-black hover:bg-gray-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filteredVault.map((vItem) => (
                <div
                  key={vItem.id}
                  className="bg-purple-50 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000] space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b-2 border-black/10 pb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="bg-purple-900 text-yellow-300 text-[10px] font-black px-2 py-0.5 rounded border border-black uppercase">
                          {vItem.type.toUpperCase()}
                        </span>
                        <h3 className="text-base font-black text-black">{vItem.title}</h3>
                      </div>
                      {vItem.subtitle && (
                        <p className="text-[11px] font-bold text-gray-600 mt-0.5">{vItem.subtitle}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Category Switcher dropdown/pills */}
                      <select
                        value={vItem.category}
                        onChange={(e) => handleChangeCategory(vItem.id, e.target.value as VaultItem['category'])}
                        className="bg-white border-2 border-black text-xs font-black rounded-lg px-2 py-1 cursor-pointer focus:outline-none shadow-[1px_1px_0px_0px_#000]"
                      >
                        <option value="General">General</option>
                        <option value="Exam Prep">Exam Prep</option>
                        <option value="Audit Checklist">Audit Checklist</option>
                        <option value="Workplace Implementation">Workplace Implementation</option>
                      </select>

                      <button
                        onClick={() => handleRemoveFromVault(vItem.id)}
                        title="Remove from vault"
                        className="bg-red-400 hover:bg-red-500 text-black p-1.5 rounded-lg border-2 border-black cursor-pointer shadow-[1px_1px_0px_0px_#000]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs font-extrabold text-black leading-relaxed">{vItem.content}</p>

                  {vItem.details && (
                    <div className="bg-white p-2.5 rounded-xl border border-black text-xs font-bold text-gray-700">
                      🎯 {vItem.details}
                    </div>
                  )}

                  {/* Study Notes Section */}
                  <div className="bg-white p-3 rounded-xl border-2 border-black space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-black text-purple-900 uppercase flex items-center gap-1">
                        <Edit3 className="w-3.5 h-3.5" /> Personal Study Notes
                      </span>
                      {editingNoteId !== vItem.id && (
                        <button
                          onClick={() => {
                            setEditingNoteId(vItem.id);
                            setTempNote(vItem.notes || '');
                          }}
                          className="text-[10px] font-black underline text-purple-900 hover:text-black cursor-pointer"
                        >
                          {vItem.notes ? 'Edit Note' : '+ Add Note'}
                        </button>
                      )}
                    </div>

                    {editingNoteId === vItem.id ? (
                      <div className="space-y-2">
                        <textarea
                          value={tempNote}
                          onChange={(e) => setTempNote(e.target.value)}
                          placeholder="Write key memory triggers or action items..."
                          rows={2}
                          className="w-full bg-amber-50 border border-black rounded-lg p-2 text-xs font-bold text-black focus:outline-none"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setEditingNoteId(null)}
                            className="bg-gray-200 text-black text-xs font-black px-2.5 py-1 rounded border border-black cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleSaveNote(vItem.id)}
                            className="bg-yellow-300 text-black text-xs font-black px-3 py-1 rounded border border-black shadow-[1px_1px_0px_0px_#000] cursor-pointer flex items-center gap-1"
                          >
                            <Save className="w-3 h-3" /> Save Note
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs font-bold text-gray-800 italic">
                        {vItem.notes ? `"${vItem.notes}"` : 'No study notes added yet.'}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {filteredVault.length === 0 && (
                <div className="text-center bg-purple-50 border-3 border-black rounded-2xl p-8 space-y-3 shadow-[4px_4px_0px_0px_#000]">
                  <FolderHeart className="w-12 h-12 text-purple-700 mx-auto" />
                  <h3 className="text-lg font-black text-black">Your Knowledge Vault is Empty!</h3>
                  <p className="text-xs font-bold text-gray-700 max-w-md mx-auto">
                    Browse the <span className="font-black text-black">ISO CLAUSES</span> or <span className="font-black text-black">GLOSSARY TERMS</span> tabs and click the <Bookmark className="w-3.5 h-3.5 inline mx-1" /> icon to save important standards to your personal vault.
                  </p>
                  <button
                    onClick={() => {
                      soundManager.playPop();
                      setActiveTab('clauses');
                    }}
                    className="bg-yellow-300 hover:bg-yellow-400 text-black font-black text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4" /> Browse ISO Clauses
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

