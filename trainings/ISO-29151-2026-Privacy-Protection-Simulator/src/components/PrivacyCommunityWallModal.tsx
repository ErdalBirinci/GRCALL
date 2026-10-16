import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  X,
  ThumbsUp,
  MessageSquarePlus,
  Sparkles,
  Search,
  Send,
  Award,
  Heart,
  MessageCircle,
  Filter,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { INITIAL_COMMUNITY_NOTES, CommunityNote } from '../data/communityNotesData';
import { soundManager } from '../utils/audioUtils';
import { RichComicText } from './RichComicText';

const STORAGE_KEY = 'iso_29151_community_wall_notes_v1';

interface PrivacyCommunityWallModalProps {
  onClose: () => void;
  userName?: string;
}

export const PrivacyCommunityWallModal: React.FC<PrivacyCommunityWallModalProps> = ({
  onClose,
  userName = 'Auditor Student',
}) => {
  const [notes, setNotes] = useState<CommunityNote[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_COMMUNITY_NOTES;
    } catch (e) {
      return INITIAL_COMMUNITY_NOTES;
    }
  });

  const [activeFilter, setActiveFilter] = useState<'all' | 'top' | 'exams'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Form state for adding user note
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [newNoteText, setNewNoteText] = useState<string>('');
  const [newChapterPassed, setNewChapterPassed] = useState<string>('Chapter 1: PII Identification');
  const [newIsoTip, setNewIsoTip] = useState<string>('');
  const [authorRole, setAuthorRole] = useState<string>('Privacy Student');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (e) {
      console.error('Failed to save community notes', e);
    }
  }, [notes]);

  const handleUpvote = (noteId: string) => {
    soundManager.playPop();
    setNotes((prev) =>
      prev.map((n) => {
        if (n.id === noteId) {
          const isUpvoted = n.userUpvoted;
          return {
            ...n,
            upvotes: isUpvoted ? n.upvotes - 1 : n.upvotes + 1,
            userUpvoted: !isUpvoted,
          };
        }
        return n;
      })
    );
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    soundManager.playSuccess();

    const createdNote: CommunityNote = {
      id: `user-note-${Date.now()}`,
      authorName: userName || 'Anonymous Student',
      authorRole: authorRole || 'Privacy Engineer',
      avatarBg: 'bg-yellow-400',
      avatarEmoji: '🌟',
      chapterPassed: newChapterPassed,
      noteText: newNoteText.trim(),
      isoClauseTip: newIsoTip.trim() || undefined,
      timeAgo: 'Just now',
      upvotes: 1,
      userUpvoted: true,
      isUserSubmission: true,
    };

    setNotes([createdNote, ...notes]);
    setNewNoteText('');
    setNewIsoTip('');
    setShowAddForm(false);
  };

  // Filtering
  const filteredNotes = notes
    .filter((n) => {
      if (activeFilter === 'exams') return n.chapterPassed.includes('Exam') || n.chapterPassed.includes('Certification');
      return true;
    })
    .filter((n) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        n.authorName.toLowerCase().includes(q) ||
        n.noteText.toLowerCase().includes(q) ||
        n.chapterPassed.toLowerCase().includes(q) ||
        (n.isoClauseTip && n.isoClauseTip.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => {
      if (activeFilter === 'top') return b.upvotes - a.upvotes;
      return 0; // default order (newest / initial)
    });

  return (
    <AnimatePresence>
      <motion.div
        key="community-wall-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          key="community-wall-card"
          initial={{ scale: 0.9, y: 35, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white border-4 border-black rounded-3xl shadow-[14px_14px_0px_0px_#FFE600] max-w-4xl w-full overflow-hidden flex flex-col my-auto max-h-[92vh]"
        >
          {/* Header */}
          <div className="bg-yellow-400 p-4 sm:p-5 border-b-4 border-black flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-black text-yellow-300 p-2.5 rounded-2xl border-2 border-black -skew-x-6 shadow-[3px_3px_0px_0px_#000]">
                <Users className="w-7 h-7 text-yellow-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-black text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                    GLOBAL AUDITOR COMMUNITY
                  </span>
                  <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                    SHARED LEARNING JOURNEY
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-black mt-0.5">
                  Privacy Community Wall & Peer Notes
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={() => {
                  soundManager.playPop();
                  setShowAddForm(!showAddForm);
                }}
                className="bg-purple-900 hover:bg-purple-950 text-yellow-300 font-black text-xs px-3.5 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-105"
              >
                <MessageSquarePlus className="w-4 h-4 text-yellow-300" />
                <span>{showAddForm ? 'CANCEL NOTE' : 'LEAVE A NOTE'}</span>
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

          {/* Subheader / Add Form */}
          <AnimatePresence>
            {showAddForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleAddNote}
                className="p-4 bg-purple-900 border-b-4 border-black text-white space-y-3"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                  <h3 className="text-sm font-black text-yellow-300">
                    Post an Encouraging Tip for Future Student Auditors
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-black uppercase text-yellow-200 block mb-1">
                      Module / Chapter Milestone Passed
                    </label>
                    <select
                      value={newChapterPassed}
                      onChange={(e) => setNewChapterPassed(e.target.value)}
                      className="w-full text-xs font-bold text-black bg-white border-2 border-black rounded-xl p-2 focus:outline-none"
                    >
                      <option value="Chapter 1: PII Identification">Chapter 1: PII Identification</option>
                      <option value="Chapter 2: Consent & Dark Patterns">Chapter 2: Consent & Dark Patterns</option>
                      <option value="Chapter 3: Purpose & Minimization">Chapter 3: Purpose & Minimization</option>
                      <option value="Chapter 4: Cryptographic Safeguards">Chapter 4: Cryptographic Safeguards</option>
                      <option value="Chapter 5: Incident Management">Chapter 5: Incident Management</option>
                      <option value="Chapter 6: Biometric & AI Privacy">Chapter 6: Biometric & AI Privacy</option>
                      <option value="ISO 29151 Lead Auditor Exam">ISO 29151 Lead Auditor Exam</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-black uppercase text-yellow-200 block mb-1">
                      Your Professional / Student Title
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Privacy Officer • New York"
                      value={authorRole}
                      onChange={(e) => setAuthorRole(e.target.value)}
                      className="w-full text-xs font-bold text-black bg-white border-2 border-black rounded-xl p-2 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-yellow-200 block mb-1">
                    Your Encouraging Message or Audit Advice
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Share what helped you pass this scenario or advice on avoiding common traps..."
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    required
                    className="w-full text-xs font-bold text-black bg-white border-2 border-black rounded-xl p-2 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-yellow-200 block mb-1">
                    Optional ISO Clause / Rule Referenced
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ISO 29151 Clause 7.1 — Data Minimization"
                    value={newIsoTip}
                    onChange={(e) => setNewIsoTip(e.target.value)}
                    className="w-full text-xs font-bold text-black bg-white border-2 border-black rounded-xl p-2 focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="text-xs font-black bg-purple-950 hover:bg-black text-white px-4 py-2 rounded-xl border-2 border-black cursor-pointer"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="text-xs font-black bg-yellow-300 hover:bg-yellow-400 text-black px-5 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>POST TO WALL</span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Search and Filters */}
          <div className="p-3 bg-amber-50 border-b-3 border-black flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 w-full sm:w-auto">
              {[
                { id: 'all', label: 'NEWEST NOTES' },
                { id: 'top', label: 'MOST UPVOTED' },
                { id: 'exams', label: 'EXAM PASSERS 🏆' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    soundManager.playPop();
                    setActiveFilter(f.id as any);
                  }}
                  className={`text-xs font-black px-3 py-1.5 rounded-xl border-2 border-black cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-all ${
                    activeFilter === f.id
                      ? 'bg-black text-yellow-300 scale-105'
                      : 'bg-white hover:bg-yellow-100 text-black'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center bg-white border-2 border-black rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_0px_#000] w-full sm:w-64">
              <Search className="w-4 h-4 text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search notes or names..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs font-bold text-black bg-transparent focus:outline-none w-full"
              />
            </div>
          </div>

          {/* Wall Grid of Sticky Notes */}
          <div className="p-4 sm:p-6 bg-amber-50/40 overflow-y-auto space-y-4 flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredNotes.map((note, idx) => (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_#000] space-y-3 relative flex flex-col justify-between transition-transform hover:-translate-y-1 ${
                    note.isUserSubmission
                      ? 'bg-yellow-100 border-yellow-900 ring-4 ring-yellow-400'
                      : 'bg-white'
                  }`}
                >
                  {/* Top Author Tag */}
                  <div className="flex items-start justify-between gap-2 border-b-2 border-black/10 pb-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-9 h-9 rounded-xl border-2 border-black flex items-center justify-center text-lg ${note.avatarBg} shadow-[1.5px_1.5px_0px_0px_#000]`}
                      >
                        {note.avatarEmoji}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-black text-black">{note.authorName}</h4>
                          {note.isUserSubmission && (
                            <span className="bg-purple-900 text-yellow-300 text-[8px] font-black px-1.5 py-0.5 rounded border border-black">
                              YOUR NOTE
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] font-bold text-gray-600">{note.authorRole}</p>
                      </div>
                    </div>

                    <span className="text-[10px] font-black bg-black text-white px-2 py-0.5 rounded-md border border-black">
                      {note.timeAgo}
                    </span>
                  </div>

                  {/* Milestone Badge */}
                  <div className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-purple-900 flex-shrink-0" />
                    <span className="text-[10px] font-black text-purple-950 bg-purple-100 px-2 py-0.5 rounded border border-purple-900">
                      PASSED: {note.chapterPassed}
                    </span>
                  </div>

                  {/* Note Body */}
                  <p className="text-xs sm:text-sm font-extrabold text-black leading-relaxed">
                    <RichComicText text={note.noteText} />
                  </p>

                  {/* Optional ISO Clause Tip */}
                  {note.isoClauseTip && (
                    <div className="bg-yellow-300/80 border-2 border-black p-2 rounded-xl text-[11px] font-black text-black flex items-center gap-1.5 shadow-[1px_1px_0px_0px_#000]">
                      <Sparkles className="w-3.5 h-3.5 text-purple-900 flex-shrink-0" />
                      <span>{note.isoClauseTip}</span>
                    </div>
                  )}

                  {/* Footer Upvote & Actions */}
                  <div className="pt-2 border-t border-black/10 flex items-center justify-between">
                    <span className="text-[10px] font-black text-gray-500 flex items-center gap-1">
                      <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                      Community Encouragement
                    </span>

                    <button
                      onClick={() => handleUpvote(note.id)}
                      className={`text-xs font-black px-3 py-1 rounded-xl border-2 border-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-transform active:scale-95 ${
                        note.userUpvoted
                          ? 'bg-rose-500 text-white'
                          : 'bg-white hover:bg-yellow-100 text-black'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${note.userUpvoted ? 'fill-white' : ''}`} />
                      <span>{note.upvotes}</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-white border-t-4 border-black flex items-center justify-between">
            <span className="text-xs font-black text-gray-700 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-yellow-500" />
              You are part of a global network of ISO 29151 privacy professionals!
            </span>

            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="bg-black hover:bg-gray-800 text-white font-black text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#FFE600] cursor-pointer transition-transform hover:scale-105"
            >
              CLOSE COMMUNITY WALL
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
