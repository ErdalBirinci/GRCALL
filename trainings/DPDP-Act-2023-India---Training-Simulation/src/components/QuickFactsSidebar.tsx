import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb, RefreshCw, Shield, AlertTriangle, User, Scale, Globe, Award, Sparkles, BookOpen } from 'lucide-react';
import { QUICK_FACTS, QuickFact, getRandomFacts } from '../data/quickFactsData';
import { comicAudio } from '../utils/audio';

export const QuickFactsSidebar: React.FC = () => {
  const [displayedFacts, setDisplayedFacts] = useState<QuickFact[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isRotating, setIsRotating] = useState(false);

  // Initialize random facts on component mount (refresh on page load)
  useEffect(() => {
    setDisplayedFacts(getRandomFacts(3));
  }, []);

  const handleRefresh = () => {
    comicAudio.playPop();
    setIsRotating(true);
    setTimeout(() => setIsRotating(false), 500);

    if (selectedCategory === 'All') {
      setDisplayedFacts(getRandomFacts(3));
    } else {
      const filtered = QUICK_FACTS.filter((f) => f.category === selectedCategory);
      const shuffled = [...filtered].sort(() => 0.5 - Math.random());
      setDisplayedFacts(shuffled.slice(0, 3));
    }
  };

  const handleCategorySelect = (cat: string) => {
    comicAudio.playPop();
    setSelectedCategory(cat);
    if (cat === 'All') {
      setDisplayedFacts(getRandomFacts(3));
    } else {
      const filtered = QUICK_FACTS.filter((f) => f.category === cat);
      const shuffled = [...filtered].sort(() => 0.5 - Math.random());
      setDisplayedFacts(shuffled.slice(0, 3));
    }
  };

  const renderIcon = (type: QuickFact['iconType']) => {
    switch (type) {
      case 'alert':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case 'shield':
        return <Shield className="w-5 h-5 text-cyan-600" />;
      case 'user':
        return <User className="w-5 h-5 text-emerald-600" />;
      case 'scale':
        return <Scale className="w-5 h-5 text-amber-600" />;
      case 'globe':
        return <Globe className="w-5 h-5 text-indigo-600" />;
      case 'award':
        return <Award className="w-5 h-5 text-purple-600" />;
      default:
        return <BookOpen className="w-5 h-5 text-black" />;
    }
  };

  const categories = ['All', 'Penalties', 'Rights', 'Obligations', 'Children', 'DPBI Board'];

  const getCategoryBadgeColor = (cat: string) => {
    switch (cat) {
      case 'Penalties':
        return 'bg-red-100 text-red-900 border-red-900';
      case 'Rights':
        return 'bg-emerald-100 text-emerald-900 border-emerald-900';
      case 'Obligations':
        return 'bg-cyan-100 text-cyan-900 border-cyan-900';
      case 'Children':
        return 'bg-purple-100 text-purple-900 border-purple-900';
      case 'DPBI Board':
        return 'bg-amber-100 text-amber-900 border-amber-900';
      case 'Cross-Border':
        return 'bg-indigo-100 text-indigo-900 border-indigo-900';
      default:
        return 'bg-slate-100 text-slate-900 border-slate-900';
    }
  };

  return (
    <div className="bg-white border-3 border-black p-5 rounded-2xl shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b-2 border-black pb-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-yellow-400 border-2 border-black flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <Lightbulb className="w-5 h-5 text-black fill-current animate-pulse" />
          </div>
          <div>
            <h3 className="font-black text-lg text-black uppercase tracking-tight flex items-center gap-1.5">
              Quick Legal Facts
            </h3>
            <p className="text-[11px] font-bold text-slate-600">
              Random DPDP Act 2023 Statutory Insights
            </p>
          </div>
        </div>

        {/* Shuffle Button */}
        <button
          onClick={handleRefresh}
          className="bg-yellow-300 hover:bg-yellow-400 text-black font-black text-xs uppercase px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-1.5 active:translate-y-0.5"
          title="Shuffle new random DPDP facts"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
          <span>Shuffle</span>
        </button>
      </div>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap gap-1.5 text-[11px]">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategorySelect(cat)}
            className={`font-black uppercase px-2.5 py-0.5 rounded-md border-2 transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-black text-yellow-300 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                : 'bg-slate-100 text-slate-700 border-slate-300 hover:border-black hover:bg-yellow-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Facts List */}
      <div className="space-y-3">
        <AnimatePresence mode="wait">
          {displayedFacts.map((fact, index) => {
            const isFeatured = index === 0;

            return (
              <motion.div
                key={fact.id + '-' + index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                className={`p-4 rounded-xl border-2 border-black transition-all ${
                  isFeatured
                    ? 'bg-gradient-to-br from-amber-200 via-yellow-100 to-amber-100 shadow-[4px_4px_0_0_rgba(0,0,0,1)] border-3'
                    : 'bg-slate-50 hover:bg-amber-50 shadow-[3px_3px_0_0_rgba(0,0,0,1)]'
                }`}
              >
                {/* Top Badge Row */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5">
                    {renderIcon(fact.iconType)}
                    <span className="font-black text-xs text-black uppercase tracking-tight">
                      {fact.section}
                    </span>
                  </div>

                  {isFeatured && (
                    <span className="bg-black text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded uppercase border border-black shadow-[1px_1px_0_0_rgba(0,0,0,1)] flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-yellow-300" /> FACT OF THE DAY
                    </span>
                  )}

                  {!isFeatured && (
                    <span
                      className={`font-bold text-[10px] px-2 py-0.5 rounded border uppercase ${getCategoryBadgeColor(
                        fact.category
                      )}`}
                    >
                      {fact.category}
                    </span>
                  )}
                </div>

                {/* Fact Title & Description */}
                <h4 className="font-black text-sm text-black uppercase leading-snug mb-1">
                  {fact.title}
                </h4>

                <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                  {fact.fact}
                </p>

                {/* Statutory Detail Box */}
                <div className="mt-2 pt-2 border-t border-black/20 text-[11px] font-bold text-slate-700 italic">
                  💡 <span className="not-italic">{fact.statutoryDetail}</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Footer / Total Counter */}
      <div className="pt-2 text-center text-[11px] font-bold text-slate-500 border-t border-slate-200 flex items-center justify-between">
        <span>📖 {QUICK_FACTS.length} Statutory Facts Loaded</span>
        <span className="text-black font-extrabold bg-yellow-200 border border-black px-2 py-0.5 rounded">
          Refreshed on Load
        </span>
      </div>
    </div>
  );
};
