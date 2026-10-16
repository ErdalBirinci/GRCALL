import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  History,
  X,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  Volume2,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Star,
  Award,
  Layers,
  Calendar,
  Globe,
  Sliders,
  Maximize2,
} from 'lucide-react';
import { PRIVACY_TIMELINE_MILESTONES, TimelineMilestone } from '../data/privacyTimelineData';
import { soundManager } from '../utils/audioUtils';
import { ttsService } from '../utils/ttsUtils';

interface PrivacyHistoryTimelineModalProps {
  onClose: () => void;
}

export const PrivacyHistoryTimelineModal: React.FC<PrivacyHistoryTimelineModalProps> = ({ onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMilestone, setSelectedMilestone] = useState<TimelineMilestone>(
    PRIVACY_TIMELINE_MILESTONES.find((m) => m.isFeaturedStandard) || PRIVACY_TIMELINE_MILESTONES[5]
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'timeline' | 'grid'>('timeline');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Filter milestones
  const filteredMilestones = PRIVACY_TIMELINE_MILESTONES.filter((m) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      (selectedCategory === 'iso' && m.category === 'iso_standard') ||
      (selectedCategory === 'legislation' && m.category === 'legislation') ||
      (selectedCategory === 'ai' && m.category === 'ai_era');

    const matchesSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.year.includes(searchQuery) ||
      m.shortSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.fullDescription.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleSelectMilestone = (m: TimelineMilestone) => {
    soundManager.playPop();
    setSelectedMilestone(m);
  };

  const handleSpeakMilestone = (m: TimelineMilestone) => {
    const speakId = `timeline-${m.id}`;
    if (ttsService.getActiveId() === speakId) {
      ttsService.stop();
      setIsSpeaking(false);
    } else {
      const speechText = `${m.year}: ${m.title}. ${m.shortSummary}. Relation to ISO 29151: ${m.relationToIso29151}`;
      ttsService.speak(speakId, speechText, 'lexi');
      setIsSpeaking(true);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        key="timeline-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          key="timeline-card"
          initial={{ scale: 0.9, y: 35, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white border-4 border-black rounded-3xl shadow-[14px_14px_0px_0px_#FFE600] max-w-5xl w-full overflow-hidden flex flex-col my-auto max-h-[92vh]"
        >
          {/* Top Header */}
          <div className="bg-yellow-400 p-4 sm:p-5 border-b-4 border-black flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-black text-yellow-300 p-2.5 rounded-2xl border-2 border-black -skew-x-6 shadow-[3px_3px_0px_0px_#000]">
                <History className="w-7 h-7 text-yellow-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-black text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                    EVOLUTION OF DATA PROTECTION
                  </span>
                  <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                    1970 — 2026+
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-black mt-0.5">
                  Global Privacy History & ISO 29151 Timeline
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={() => {
                  soundManager.playSwoosh();
                  setViewMode(viewMode === 'timeline' ? 'grid' : 'timeline');
                }}
                className="bg-purple-900 hover:bg-purple-950 text-yellow-300 font-black text-xs px-3 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 cursor-pointer"
              >
                <Sliders className="w-4 h-4 text-yellow-300" />
                <span>{viewMode === 'timeline' ? 'GRID VIEW' : 'TIMELINE TRACK'}</span>
              </button>

              <button
                onClick={() => {
                  soundManager.playPop();
                  onClose();
                }}
                className="bg-white hover:bg-gray-100 p-2 rounded-2xl border-3 border-black text-black cursor-pointer shadow-[3px_3px_0px_0px_#000] transition-transform hover:scale-105"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="p-3 sm:p-4 bg-amber-50 border-b-3 border-black flex flex-col md:flex-row items-center justify-between gap-3">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 flex-wrap w-full md:w-auto">
              {[
                { id: 'all', label: 'ALL MILESTONES', icon: Globe },
                { id: 'iso', label: 'ISO STANDARDS', icon: ShieldCheck },
                { id: 'legislation', label: 'LAWS & GDPR/CCPA', icon: BookOpen },
                { id: 'ai', label: 'AI ERA (2024+)', icon: Sparkles },
              ].map((cat) => {
                const IconComp = cat.icon;
                const isActive = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      soundManager.playPop();
                      setSelectedCategory(cat.id);
                    }}
                    className={`text-xs font-black px-3 py-1.5 rounded-xl border-2 border-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-all ${
                      isActive
                        ? 'bg-purple-900 text-yellow-300 scale-105'
                        : 'bg-white hover:bg-yellow-100 text-black'
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="flex items-center bg-white border-2 border-black rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_0px_#000] w-full md:w-64">
              <Search className="w-4 h-4 text-gray-600 mr-2" />
              <input
                type="text"
                placeholder="Search milestone or law..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs font-bold text-black bg-transparent focus:outline-none w-full"
              />
            </div>
          </div>

          {/* Scrollable Modal Content */}
          <div className="p-4 sm:p-6 bg-amber-50/30 overflow-y-auto space-y-6 flex-1">
            {/* Horizontal Timeline Track */}
            {viewMode === 'timeline' ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-black text-gray-700">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-purple-900" />
                    <span>CHRONOLOGICAL EVOLUTION TRACK (Click any node to inspect)</span>
                  </span>
                  <span className="bg-yellow-300 text-black px-2 py-0.5 rounded border border-black font-black text-[10px]">
                    {filteredMilestones.length} Milestones
                  </span>
                </div>

                <div className="overflow-x-auto pb-4 pt-2 px-2 scrollbar-thin scrollbar-thumb-black">
                  <div className="flex items-center gap-4 min-w-[850px] relative">
                    {/* Connecting Baseline Wire */}
                    <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-black -translate-y-1/2 z-0 rounded-full"></div>

                    {filteredMilestones.map((m) => {
                      const isSelected = selectedMilestone.id === m.id;
                      const isIso29151 = m.isFeaturedStandard;

                      return (
                        <motion.button
                          key={m.id}
                          whileHover={{ scale: 1.12, y: -4 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleSelectMilestone(m)}
                          className={`relative z-10 flex flex-col items-center p-2.5 rounded-2xl border-3 border-black cursor-pointer shadow-[4px_4px_0px_0px_#000] transition-all min-w-[125px] ${
                            isSelected
                              ? 'bg-purple-900 text-yellow-300 ring-4 ring-yellow-400 scale-105'
                              : isIso29151
                              ? 'bg-yellow-300 text-black font-black animate-pulse'
                              : 'bg-white hover:bg-yellow-50 text-black'
                          }`}
                        >
                          <span className="text-xl mb-1">{m.badgeIcon}</span>
                          <span
                            className={`text-xs font-black px-2 py-0.5 rounded border border-black uppercase ${
                              isSelected
                                ? 'bg-yellow-300 text-black'
                                : 'bg-black text-white'
                            }`}
                          >
                            {m.year}
                          </span>
                          <span className="text-[11px] font-extrabold text-center mt-1.5 line-clamp-1 max-w-[110px]">
                            {m.title}
                          </span>

                          {isIso29151 && (
                            <span className="absolute -top-3 bg-red-500 text-white font-black text-[8px] px-1.5 py-0.5 rounded-full border border-black uppercase tracking-tighter shadow-[1px_1px_0px_0px_#000]">
                              FEATURED
                            </span>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              /* Grid View Mode */
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {filteredMilestones.map((m) => {
                  const isSelected = selectedMilestone.id === m.id;

                  return (
                    <motion.button
                      key={m.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelectMilestone(m)}
                      className={`text-left p-3.5 rounded-2xl border-3 border-black cursor-pointer shadow-[3px_3px_0px_0px_#000] space-y-2 transition-all ${
                        isSelected
                          ? 'bg-purple-900 text-yellow-300'
                          : m.isFeaturedStandard
                          ? 'bg-yellow-300 text-black'
                          : 'bg-white text-black hover:bg-yellow-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg">{m.badgeIcon}</span>
                        <span className="text-xs font-black px-2 py-0.5 rounded border border-black bg-black text-white">
                          {m.year}
                        </span>
                      </div>
                      <h4 className="font-black text-xs sm:text-sm line-clamp-1">{m.title}</h4>
                      <p className="text-[11px] font-bold line-clamp-2 opacity-90">{m.shortSummary}</p>
                    </motion.button>
                  );
                })}
              </div>
            )}

            {/* Detailed Selected Milestone Inspector Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMilestone.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className={`border-4 border-black rounded-3xl p-5 sm:p-6 shadow-[8px_8px_0px_0px_#000] space-y-4 ${
                  selectedMilestone.isFeaturedStandard
                    ? 'bg-yellow-300 text-black'
                    : 'bg-white text-black'
                }`}
              >
                {/* Milestone Title Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-black/20 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-black text-yellow-300 text-2xl p-3 rounded-2xl border-2 border-black shadow-[3px_3px_0px_0px_#000]">
                      {selectedMilestone.badgeIcon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="bg-black text-white font-black text-xs px-2.5 py-0.5 rounded border border-black">
                          {selectedMilestone.year}
                        </span>
                        <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                          {selectedMilestone.category.replace('_', ' ')}
                        </span>
                        {selectedMilestone.isFeaturedStandard && (
                          <span className="bg-rose-600 text-white font-black text-[10px] px-2 py-0.5 rounded border border-black animate-pulse">
                            ⭐ FEATURED SIMULATOR SUBJECT
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-black mt-1">
                        {selectedMilestone.title}
                      </h3>
                    </div>
                  </div>

                  {/* Impact Rating Meter */}
                  <div className="bg-black/5 p-2.5 rounded-2xl border-2 border-black flex flex-col items-center sm:items-end flex-shrink-0">
                    <span className="text-[10px] font-black uppercase tracking-wider text-black">
                      HISTORICAL PRIVACY IMPACT
                    </span>
                    <div className="flex items-center gap-1 mt-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < selectedMilestone.impactScore
                              ? 'text-yellow-500 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Description & Historical Evolution Context */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/80 border-2 border-black p-4 rounded-2xl space-y-2 shadow-[2px_2px_0px_0px_#000]">
                    <span className="text-xs font-black uppercase text-purple-900 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-purple-900" />
                      Historical Background & Context
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-gray-900 leading-relaxed">
                      {selectedMilestone.fullDescription}
                    </p>
                  </div>

                  {/* Relation to ISO 29151 Bridge */}
                  <div className="bg-purple-900 text-yellow-300 border-2 border-black p-4 rounded-2xl space-y-2 shadow-[2px_2px_0px_0px_#000]">
                    <span className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5 text-yellow-300">
                      <Sparkles className="w-4 h-4 text-yellow-300" />
                      Direct Connection to ISO 29151
                    </span>
                    <p className="text-xs sm:text-sm font-extrabold text-white leading-relaxed">
                      {selectedMilestone.relationToIso29151}
                    </p>
                  </div>
                </div>

                {/* Key Controls Introduced */}
                <div className="bg-white/80 border-2 border-black p-4 rounded-2xl space-y-2.5 shadow-[2px_2px_0px_0px_#000]">
                  <span className="text-xs font-black uppercase text-black flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    Key Privacy Safeguards & Technical Controls Introduced
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {selectedMilestone.keyControlsIntroduced.map((ctrl, idx) => (
                      <div
                        key={idx}
                        className="bg-amber-50 p-2.5 rounded-xl border border-black text-xs font-extrabold text-black flex items-start gap-2 shadow-[1px_1px_0px_0px_#000]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{ctrl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* TTS Speech Trigger */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => handleSpeakMilestone(selectedMilestone)}
                    className="bg-black hover:bg-gray-800 text-yellow-300 font-black text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#9333EA] flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
                  >
                    <Volume2 className="w-4 h-4 text-yellow-300" />
                    <span>
                      {isSpeaking ? 'STOP AUDIO NARRATION' : 'READ HISTORICAL SUMMARY ALOUD'}
                    </span>
                  </button>

                  <span className="text-[11px] font-black text-gray-700">
                    Showing Milestone {PRIVACY_TIMELINE_MILESTONES.findIndex((m) => m.id === selectedMilestone.id) + 1} of {PRIVACY_TIMELINE_MILESTONES.length}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Modal Footer */}
          <div className="p-4 bg-white border-t-4 border-black flex items-center justify-between">
            <span className="text-xs font-black text-gray-700 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-purple-900" />
              Master ISO 29151 controls to bridge historical laws with modern AI compliance.
            </span>

            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="bg-black hover:bg-gray-800 text-white font-black text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#FFE600] cursor-pointer transition-transform hover:scale-105"
            >
              CLOSE TIMELINE
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
