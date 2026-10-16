import React, { useState, useEffect, useMemo } from 'react';
import { GLOSSARY_DATA } from '../data/glossaryData';
import { GlossaryCategory, GlossaryItem } from '../types';
import { Search, X, BookOpen, Star, Copy, Check, Filter, Sparkles, Tag, ExternalLink, BookmarkCheck } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryDrawer: React.FC<Props> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('iso_glossary_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showOnlyBookmarks, setShowOnlyBookmarks] = useState(false);
  const [copiedTermId, setCopiedTermId] = useState<string | null>(null);

  // Save bookmarks to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('iso_glossary_bookmarks', JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [bookmarkedIds]);

  // Handle ESC key press to close drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((bId) => bId !== id) : [...prev, id]
    );
  };

  const handleCopyDefinition = (item: GlossaryItem) => {
    const textToCopy = `${item.acronym ? `${item.acronym} - ` : ''}${item.term} (${item.clauseRef}): ${item.definition}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedTermId(item.id);
    setTimeout(() => setCopiedTermId(null), 2000);
  };

  const categories: string[] = [
    'All',
    'General & Governance',
    'Service Delivery',
    'Relationship & Agreement',
    'Resolution & Control',
    'Risk & Audit',
  ];

  const filteredItems = useMemo(() => {
    return GLOSSARY_DATA.filter((item) => {
      // Search query match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        item.term.toLowerCase().includes(query) ||
        (item.acronym && item.acronym.toLowerCase().includes(query)) ||
        item.definition.toLowerCase().includes(query) ||
        item.clauseRef.toLowerCase().includes(query) ||
        (item.auditTip && item.auditTip.toLowerCase().includes(query));

      // Category match
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      // Bookmark filter match
      const matchesBookmark = !showOnlyBookmarks || bookmarkedIds.includes(item.id);

      return matchesSearch && matchesCategory && matchesBookmark;
    });
  }, [searchQuery, selectedCategory, showOnlyBookmarks, bookmarkedIds]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-out Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md md:max-w-lg bg-white border-l-4 border-black shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col h-full relative z-10">
          
          {/* Drawer Top Header */}
          <div className="p-5 bg-yellow-400 border-b-4 border-black flex items-center justify-between shrink-0 shadow-pop-sm">
            <div className="flex items-center gap-3">
              <div className="bg-black text-yellow-400 p-2.5 rounded-xl border-2 border-black shadow-pop-sm">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="bg-black text-white text-[9px] font-black px-2 py-0.5 rounded uppercase">
                    Quick Reference
                  </span>
                  <span className="text-xs font-black text-black">ISO 20000-1:2018</span>
                </div>
                <h2 className="text-xl font-black text-black leading-tight">
                  ITSM Glossary & Terms
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="bg-white hover:bg-gray-100 text-black font-black p-2 rounded-xl border-2 border-black shadow-pop-sm transition-transform active:translate-y-0.5"
              title="Close Drawer (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search & Filter Section */}
          <div className="p-4 bg-slate-50 border-b-3 border-black space-y-3 shrink-0">
            {/* Search Input Box */}
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3.5 top-3 text-gray-500" />
              <input
                type="text"
                placeholder="Search terms, acronyms (SLA, CAB, RPO), or clause..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border-3 border-black rounded-xl pl-10 pr-9 py-2.5 text-sm font-bold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-pop-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-gray-400 hover:text-black font-bold text-xs"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg border-2 font-black whitespace-nowrap transition-all text-[11px] ${
                      isSelected
                        ? 'bg-black text-yellow-300 border-black shadow-pop-sm'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-black hover:bg-gray-100'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Pinned / Favorites Filter Toggle & Counter */}
            <div className="flex items-center justify-between text-xs font-bold pt-1 border-t border-gray-200">
              <span className="text-gray-600 font-bold">
                Showing <span className="text-black font-black">{filteredItems.length}</span> of {GLOSSARY_DATA.length} Terms
              </span>

              <button
                onClick={() => setShowOnlyBookmarks(!showOnlyBookmarks)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-black transition-all ${
                  showOnlyBookmarks
                    ? 'bg-amber-400 text-black border-black shadow-pop-sm'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-black'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${showOnlyBookmarks ? 'fill-black' : ''}`} />
                <span>Saved ({bookmarkedIds.length})</span>
              </button>
            </div>
          </div>

          {/* Glossary Terms Scrollable List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {filteredItems.length === 0 ? (
              <div className="text-center py-12 px-4 bg-yellow-50 rounded-2xl border-3 border-dashed border-black space-y-2">
                <BookOpen className="w-10 h-10 text-gray-400 mx-auto" />
                <h3 className="font-black text-black text-base">No Matching ITSM Terms</h3>
                <p className="text-xs text-gray-600 font-medium">
                  Try clearing your search query or switching categories.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setShowOnlyBookmarks(false);
                  }}
                  className="mt-2 bg-black text-yellow-300 font-black text-xs px-4 py-2 rounded-xl border border-black shadow-pop-sm hover:bg-gray-800"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              filteredItems.map((item) => {
                const isBookmarked = bookmarkedIds.includes(item.id);
                const isCopied = copiedTermId === item.id;

                return (
                  <div
                    key={item.id}
                    className="bg-white border-3 border-black rounded-2xl p-4 shadow-pop-sm hover:shadow-pop transition-all relative space-y-2.5"
                  >
                    {/* Header Row: Acronym & Term Title */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          {item.acronym && (
                            <span className="bg-yellow-400 text-black border-2 border-black font-black text-xs px-2 py-0.5 rounded-md shadow-[1px_1px_0px_0px_#000]">
                              {item.acronym}
                            </span>
                          )}
                          <h3 className="font-black text-black text-base leading-snug">
                            {item.term}
                          </h3>
                        </div>
                        <div className="flex items-center gap-2 pt-0.5">
                          <span className="text-[10px] font-black uppercase text-cyan-800 bg-cyan-100 px-2 py-0.5 rounded border border-cyan-400">
                            {item.clauseRef}
                          </span>
                          <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            {item.category}
                          </span>
                        </div>
                      </div>

                      {/* Action Buttons: Bookmark & Copy */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => handleCopyDefinition(item)}
                          className="p-1.5 text-gray-500 hover:text-black hover:bg-gray-100 rounded-lg border border-transparent hover:border-black transition-all"
                          title="Copy Definition"
                        >
                          {isCopied ? (
                            <Check className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          onClick={() => toggleBookmark(item.id)}
                          className={`p-1.5 rounded-lg border transition-all ${
                            isBookmarked
                              ? 'bg-amber-100 border-black text-amber-600'
                              : 'text-gray-400 hover:text-black hover:bg-gray-100 border-transparent hover:border-black'
                          }`}
                          title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Term'}
                        >
                          <Star className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {/* Definition Body */}
                    <p className="text-xs text-gray-800 font-medium leading-relaxed bg-slate-50 p-3 rounded-xl border border-gray-200">
                      {item.definition}
                    </p>

                    {/* Audit Tip Box */}
                    {item.auditTip && (
                      <div className="bg-amber-50 border-2 border-amber-300 p-2.5 rounded-xl text-xs space-y-1">
                        <span className="font-black text-amber-900 uppercase text-[10px] flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                          Audit Pro-Tip
                        </span>
                        <p className="text-amber-950 font-medium text-[11px] leading-snug">
                          {item.auditTip}
                        </p>
                      </div>
                    )}

                    {/* Related Terms Pills */}
                    {item.relatedTerms && item.relatedTerms.length > 0 && (
                      <div className="flex items-center gap-1.5 pt-1">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Related:</span>
                        <div className="flex flex-wrap gap-1">
                          {item.relatedTerms.map((relTerm) => (
                            <button
                              key={relTerm}
                              onClick={() => setSearchQuery(relTerm)}
                              className="text-[10px] font-bold text-gray-700 bg-gray-100 hover:bg-yellow-200 hover:text-black px-1.5 py-0.5 rounded border border-gray-300 transition-colors"
                            >
                              {relTerm}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Drawer Footer Tip */}
          <div className="p-3 bg-slate-100 border-t-3 border-black text-center shrink-0">
            <p className="text-[11px] text-gray-600 font-bold">
              💡 Tip: Open this ITSM Glossary drawer anytime while taking exams or playing Graphic Quest!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
