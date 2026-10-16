import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ComicPanel } from "./ComicPanel";
import { BookOpen, History, Users } from "lucide-react";

interface EvidenceJournalProps {
  isOpen: boolean;
  onClose: () => void;
  history: string[];
}

export function EvidenceJournal({ isOpen, onClose, history }: EvidenceJournalProps) {
  const [activeTab, setActiveTab] = useState<"references" | "history" | "stakeholders">("references");

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto"
          >
            <ComicPanel className="bg-yellow-50 p-6 md:p-8">
              <div className="flex justify-between items-center mb-6 border-b-4 border-black pb-4">
                <h2 className="text-3xl font-bangers text-comic-blue uppercase drop-shadow-[2px_2px_0px_#000]">
                  GRC Audit & Intelligence Dossier
                </h2>
                <button
                  onClick={onClose}
                  className="border-4 border-black bg-comic-red text-white font-bangers text-xl px-4 py-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-red-700 cursor-pointer"
                >
                  X
                </button>
              </div>

              {/* Navigation Tabs */}
              <div className="flex flex-wrap gap-2 mb-6 border-b-4 border-black pb-4">
                <button
                  onClick={() => setActiveTab("references")}
                  className={`flex items-center gap-2 px-4 py-2 border-4 border-black font-bangers text-lg uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer ${
                    activeTab === "references" ? "bg-comic-blue text-white" : "bg-white text-black hover:bg-gray-100"
                  }`}
                >
                  <BookOpen className="w-5 h-5" />
                  Regulatory Frameworks
                </button>
                <button
                  onClick={() => setActiveTab("history")}
                  className={`flex items-center gap-2 px-4 py-2 border-4 border-black font-bangers text-lg uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer ${
                    activeTab === "history" ? "bg-comic-red text-white" : "bg-white text-black hover:bg-gray-100"
                  }`}
                >
                  <History className="w-5 h-5" />
                  Decision Audit Log ({history.length})
                </button>
                <button
                  onClick={() => setActiveTab("stakeholders")}
                  className={`flex items-center gap-2 px-4 py-2 border-4 border-black font-bangers text-lg uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer ${
                    activeTab === "stakeholders" ? "bg-comic-yellow text-black" : "bg-white text-black hover:bg-gray-100"
                  }`}
                >
                  <Users className="w-5 h-5" />
                  Stakeholder Psychology
                </button>
              </div>

              {/* Tab Content */}
              <div className="space-y-4 font-sans min-h-[300px]">
                {activeTab === "references" && (
                  <div className="space-y-4">
                    <div className="border-4 border-black bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      <h3 className="font-bangers text-xl text-comic-red uppercase mb-1">GDPR Article 33: Notification to Supervisory Authority</h3>
                      <p className="text-sm text-gray-800 leading-relaxed">
                        Controllers must notify the competent DPA without undue delay and, where feasible, not later than 72 hours after having become aware of it, unless the breach is unlikely to result in a risk to rights and freedoms. Phased reporting is permitted when complete scoping requires iterative forensic analysis.
                      </p>
                    </div>

                    <div className="border-4 border-black bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      <h3 className="font-bangers text-xl text-comic-blue uppercase mb-1">GDPR Article 34: Communication to Data Subjects</h3>
                      <p className="text-sm text-gray-800 leading-relaxed">
                        When the personal data breach is likely to result in a high risk to the rights and freedoms of natural persons, the controller shall communicate the breach to the data subject without undue delay in clear and plain language.
                      </p>
                    </div>

                    <div className="border-4 border-black bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      <h3 className="font-bangers text-xl text-comic-yellow uppercase mb-1 text-black">ISO/IEC 27037: Forensic Chain of Custody</h3>
                      <p className="text-sm text-gray-800 leading-relaxed">
                        Guidelines for identification, collection, acquisition, and preservation of digital evidence. Contamination of volatile RAM or lack of SHA-256 cryptographic hashes invalidates court admissibility.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "history" && (
                  <div className="border-4 border-black bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <h3 className="font-bangers text-xl uppercase mb-3">Immutable Decision Audit Trail</h3>
                    {history.length === 0 ? (
                      <p className="text-sm italic text-gray-500 py-8 text-center">No decisions recorded yet. Make choices in the crisis room to build your audit log.</p>
                    ) : (
                      <ul className="space-y-2">
                        {history.map((id, index) => (
                          <li key={index} className="flex items-center justify-between p-3 border-2 border-black bg-gray-50 font-mono text-sm">
                            <span>Milestone #{index + 1} Choice ID: <strong className="text-comic-blue">{id}</strong></span>
                            <span className="bg-green-100 text-green-800 px-2 py-0.5 text-xs font-bold border border-black uppercase">Verified</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {activeTab === "stakeholders" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border-4 border-black bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      <h4 className="font-bangers text-lg text-comic-blue uppercase">Dave (Technical Lead)</h4>
                      <p className="text-xs font-bold text-gray-500 mb-1">State: Stressed & Overworked</p>
                      <p className="text-sm text-gray-700">Wants to reboot servers immediately for speed; needs guidance on volatile memory preservation and containment protocols.</p>
                    </div>

                    <div className="border-4 border-black bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      <h4 className="font-bangers text-lg text-comic-red uppercase">Marcus (Legal Counsel)</h4>
                      <p className="text-xs font-bold text-gray-500 mb-1">State: Hyper-Vigilant</p>
                      <p className="text-sm text-gray-700">Obsessed with statutory deadlines, OFAC sanctions, and regulatory compliance. Opposes any cover-ups or premature statements.</p>
                    </div>

                    <div className="border-4 border-black bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      <h4 className="font-bangers text-lg text-pink-600 uppercase">Sarah (PR Director)</h4>
                      <p className="text-xs font-bold text-gray-500 mb-1">State: Brand Panic</p>
                      <p className="text-sm text-gray-700">Terrified of stock drops and Twitter backlash. Frequently tempted to use euphemisms and 'scheduled maintenance' spins.</p>
                    </div>

                    <div className="border-4 border-black bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      <h4 className="font-bangers text-lg text-purple-700 uppercase">CEO (Executive Board)</h4>
                      <p className="text-xs font-bold text-gray-500 mb-1">State: Bottom-Line Focused</p>
                      <p className="text-sm text-gray-700">Weighs extortion costs against regulatory fines and class-action exposure. Looks to you for authoritative risk posture.</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 text-center border-t-4 border-black pt-6">
                <button
                  onClick={onClose}
                  className="border-4 border-black bg-comic-yellow text-black font-bangers text-2xl uppercase px-8 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-300 cursor-pointer"
                >
                  Return to Crisis Room
                </button>
              </div>
            </ComicPanel>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
