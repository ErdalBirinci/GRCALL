import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GitBranch,
  X,
  Lock,
  CheckCircle2,
  Sparkles,
  Zap,
  ShieldCheck,
  Search,
  Eye,
  Trash2,
  Key,
  Siren,
  Cpu,
  Award,
  Play,
  RotateCcw,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { soundManager } from '../utils/audioUtils';
import { RichComicText } from './RichComicText';

export interface SkillNode {
  id: string;
  chapterId: number;
  title: string;
  clause: string;
  iconName: string;
  description: string;
  powerUp: string;
  takeaway: string;
  flashcardQuestion: string;
  flashcardAnswer: string;
  prerequisiteNodeId?: string;
}

export interface SkillBranch {
  id: string;
  chapterId: number;
  branchTitle: string;
  category: string;
  badgeId: string;
  color: string;
  bgColor: string;
  borderColor: string;
  nodes: SkillNode[];
}

export const SKILL_BRANCHES: SkillBranch[] = [
  {
    id: 'b1',
    chapterId: 1,
    branchTitle: 'PII Identification & Asset Mapping',
    category: 'Foundations',
    badgeId: 'badge_pii_detective',
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
    borderColor: 'border-amber-500',
    nodes: [
      {
        id: 'node-1-1',
        chapterId: 1,
        title: 'Direct vs. Indirect PII Recognition',
        clause: 'ISO 29151 Clause 5.1',
        iconName: 'Search',
        description: 'Distinguish direct identifiers (SSN, Full Name) from indirect identifiers (IP Address, MAC, Device ID).',
        powerUp: '+15 XP Bonus on PII Classification Challenges',
        takeaway: 'Any data combination that narrows identity down to a single natural person is classified as PII.',
        flashcardQuestion: 'Is a dynamic IP address combined with a browser user-agent string considered PII under ISO 29151?',
        flashcardAnswer: 'Yes! Indirect identifiers that can be linked with reasonable effort to identify an individual constitute PII.',
      },
      {
        id: 'node-1-2',
        chapterId: 1,
        title: 'Special Category PII Safeguards',
        clause: 'ISO 29151 Clause 5.2',
        iconName: 'Eye',
        description: 'Identify high-risk data elements including health records, biometrics, financial history, and religious beliefs.',
        powerUp: 'Unlocks Special Category Radar in Minigames',
        takeaway: 'Special category PII requires explicit consent and heightened technical encryption controls.',
        flashcardQuestion: 'What additional obligation applies when processing special category PII like biometric hashes?',
        flashcardAnswer: 'Requires explicit unbundled consent, mandatory PIA (Privacy Impact Assessment), and field-level encryption at rest.',
      },
    ],
  },
  {
    id: 'b2',
    chapterId: 2,
    branchTitle: 'Consent & Transparency Architecture',
    category: 'Governance',
    badgeId: 'badge_consent_guardian',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    borderColor: 'border-purple-500',
    nodes: [
      {
        id: 'node-2-1',
        chapterId: 2,
        title: 'Unbundled Explicit Consent Toggles',
        clause: 'ISO 29151 Clause 6.1',
        iconName: 'ShieldCheck',
        description: 'Implement independent, non-pre-ticked opt-in controls for distinct processing purposes.',
        powerUp: '+20% Points on Consent Governance Scenarios',
        takeaway: 'Consent must be freely given, specific, informed, and unambiguous. Pre-checked boxes are strictly invalid.',
        flashcardQuestion: 'Why is bundling terms-of-service acceptance with marketing email opt-in prohibited?',
        flashcardAnswer: 'Consent must be freely given for each distinct purpose; bundling creates forced consent which violates ISO 29151.',
      },
      {
        id: 'node-2-2',
        chapterId: 2,
        title: 'Dark Pattern Detection & Neutral UI',
        clause: 'ISO 29151 Clause 6.2',
        iconName: 'Eye',
        description: 'Eliminate confirmshaming, trick wording, and asymmetric button styling in user interfaces.',
        powerUp: 'Unlocks Dark Pattern Inspector Magnifying Tool',
        takeaway: 'Privacy choices must offer equal visual prominence for "Accept" and "Reject" options.',
        flashcardQuestion: 'What constitutes a "confirmshame" dark pattern in privacy notices?',
        flashcardAnswer: 'Using emotionally manipulative text (e.g., "No thanks, I hate privacy") to discourage users from opting out.',
      },
    ],
  },
  {
    id: 'b3',
    chapterId: 3,
    branchTitle: 'Purpose Binding & Data Minimization',
    category: 'Data Lifecycle',
    badgeId: 'badge_purge_master',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
    borderColor: 'border-emerald-500',
    nodes: [
      {
        id: 'node-3-1',
        chapterId: 3,
        title: 'Automated Retention Clocks & Data Purge',
        clause: 'ISO 29151 Clause 7.1',
        iconName: 'Trash2',
        description: 'Establish automated TTL (Time-To-Live) retention expiration and cryptographic erasure routines.',
        powerUp: '+25 XP on Data Purge Minigames',
        takeaway: 'PII must be securely deleted or irreversibly anonymized as soon as the specified purpose expires.',
        flashcardQuestion: 'What is the difference between data deletion and cryptographic erasure (crypto-shredding)?',
        flashcardAnswer: 'Crypto-shredding destroys the encryption keys holding the data, rendering ciphertext permanently unrecoverable.',
      },
      {
        id: 'node-3-2',
        chapterId: 3,
        title: 'Anonymization & Pseudonymization Engine',
        clause: 'ISO 29151 Clause 7.2',
        iconName: 'Zap',
        description: 'Apply salt hashing, k-anonymity, and tokenization to preserve analytical value without identity leakage.',
        powerUp: 'Unlocks Pseudonymization Pipeline in Policy Sandbox',
        takeaway: 'Pseudonymized data remains PII if re-identification keys exist; anonymized data is no longer subject to PII laws.',
        flashcardQuestion: 'Why is raw MD5 hashing without salt insufficient for PII pseudonymization?',
        flashcardAnswer: 'Raw MD5 hashes are vulnerable to rainbow table attacks and dictionary lookups; salted hashing or HMAC is required.',
      },
    ],
  },
  {
    id: 'b4',
    chapterId: 4,
    branchTitle: 'Access Control & Cryptographic Safeguards',
    category: 'Security Controls',
    badgeId: 'badge_fortress_defender',
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-100',
    borderColor: 'border-cyan-500',
    nodes: [
      {
        id: 'node-4-1',
        chapterId: 4,
        title: 'Field-Level Encryption at Rest',
        clause: 'ISO 29151 Clause 10.1',
        iconName: 'Key',
        description: 'Enforce AES-256 field encryption for sensitive PII database columns and TLS 1.3 in transit.',
        powerUp: 'Reduces Security Breach Penalty Risk in Sandbox',
        takeaway: 'Database-level encryption protects against stolen storage media, while field-level protects against SQL leaks.',
        flashcardQuestion: 'Which encryption scheme protects PII even if an attacker executes an unauthorized SQL SELECT query?',
        flashcardAnswer: 'Application-layer field-level encryption (FLE), where data is encrypted before reaching the database.',
      },
      {
        id: 'node-4-2',
        chapterId: 4,
        title: 'RBAC & Masked Log Auditing',
        clause: 'ISO 29151 Clause 9.1',
        iconName: 'ShieldCheck',
        description: 'Restrict database access via Role-Based Access Controls and redact passwords/PII from log streams.',
        powerUp: '+15% Choice Accuracy in Auditor Inspections',
        takeaway: 'Developers and cloud admins should never see raw user PII in application telemetry logs.',
        flashcardQuestion: 'What is the primary risk of logging unredacted authorization tokens or emails in application logs?',
        flashcardAnswer: 'Log ingestion services (e.g. Datadog, CloudWatch) become unauthorized secondary PII repositories.',
      },
    ],
  },
  {
    id: 'b5',
    chapterId: 5,
    branchTitle: 'Incident Management & Breach Containment',
    category: 'Crisis Response',
    badgeId: 'badge_breach_slayer',
    color: 'text-rose-600',
    bgColor: 'bg-rose-100',
    borderColor: 'border-rose-500',
    nodes: [
      {
        id: 'node-5-1',
        chapterId: 5,
        title: '72-Hour Regulatory & DPO Escalation',
        clause: 'ISO 29151 Clause 16.1',
        iconName: 'Siren',
        description: 'Automate threat detection, ingress containment, and rapid Supervisory Authority notification.',
        powerUp: '+30s Bonus Time in Incident Simulator Challenges',
        takeaway: 'Notice to regulators must occur within 72 hours of becoming aware of a high-risk PII breach.',
        flashcardQuestion: 'What key details must be included in a regulatory breach notification under ISO 29151 / GDPR?',
        flashcardAnswer: 'Nature of breach, categories and approx. number of PII principals affected, DPO contact info, and mitigation measures taken.',
      },
    ],
  },
  {
    id: 'b6',
    chapterId: 6,
    branchTitle: 'Biometric & AI Privacy Governance',
    category: 'Advanced Frontier',
    badgeId: 'badge_pia_architect',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-100',
    borderColor: 'border-indigo-500',
    nodes: [
      {
        id: 'node-6-1',
        chapterId: 6,
        title: 'Edge Biometric Vector Storage & AI Lineage',
        clause: 'ISO 29151 Clause 11.1 & 12.1',
        iconName: 'Cpu',
        description: 'Ensure biometric facial/fingerprint vectors remain on-device and audit AI training data pipelines.',
        powerUp: 'Unlocks AI Lineage Radar in PIA Workbench',
        takeaway: 'Never send raw facial images or unhashed biometric templates to cloud AI servers without edge processing.',
        flashcardQuestion: 'How does edge processing enhance biometric privacy in AI-powered authentication?',
        flashcardAnswer: 'Raw biometrics are processed locally into non-invertible feature vectors on the device, so raw biometrics never leave the hardware.',
      },
    ],
  },
];

interface SkillTreeModalProps {
  currentChapterIndex: number; // 0-indexed
  unlockedBadgeIds: string[];
  onClose: () => void;
  onSelectChapter: (chapterNum: number) => void;
}

export const SkillTreeModal: React.FC<SkillTreeModalProps> = ({
  currentChapterIndex,
  unlockedBadgeIds,
  onClose,
  onSelectChapter,
}) => {
  const [selectedNode, setSelectedNode] = useState<SkillNode | null>(null);
  const [activeFlashcardNode, setActiveFlashcardNode] = useState<SkillNode | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState<boolean>(false);

  // Calculate overall skill progression metrics
  const totalNodes = SKILL_BRANCHES.reduce((acc, b) => acc + b.nodes.length, 0);

  const isBranchUnlocked = (chapterId: number, badgeId: string) => {
    // Unlocked if user has completed or is on that chapter, or possesses badge
    return currentChapterIndex >= chapterId - 1 || unlockedBadgeIds.includes(badgeId);
  };

  const isNodeUnlocked = (node: SkillNode, branch: SkillBranch) => {
    return isBranchUnlocked(node.chapterId, branch.badgeId);
  };

  const unlockedNodesCount = SKILL_BRANCHES.reduce((acc, b) => {
    const branchUnlocked = isBranchUnlocked(b.chapterId, b.badgeId);
    return acc + (branchUnlocked ? b.nodes.length : 0);
  }, 0);

  const masteryPercentage = Math.round((unlockedNodesCount / totalNodes) * 100);
  const totalSkillXP = unlockedNodesCount * 125;

  const handleNodeClick = (node: SkillNode, branch: SkillBranch) => {
    soundManager.playPop();
    setSelectedNode(node);
  };

  const handleOpenFlashcard = (node: SkillNode) => {
    soundManager.playSwoosh();
    setActiveFlashcardNode(node);
    setIsAnswerRevealed(false);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="skill-tree-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          key="skill-tree-card"
          initial={{ scale: 0.9, y: 35, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white border-4 border-black rounded-3xl shadow-[14px_14px_0px_0px_#8B5CF6] max-w-5xl w-full overflow-hidden flex flex-col my-auto max-h-[92vh]"
        >
          {/* Header Bar */}
          <div className="bg-purple-600 p-4 sm:p-5 border-b-4 border-black flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white">
            <div className="flex items-center gap-3">
              <div className="bg-black text-yellow-300 p-2.5 rounded-2xl border-2 border-black -skew-x-6 shadow-[3px_3px_0px_0px_#000]">
                <GitBranch className="w-7 h-7 text-yellow-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-yellow-300 text-black font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                    ISO 29151 KNOWLEDGE MATRIX
                  </span>
                  <span className="bg-black text-purple-300 font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#fff]">
                    PROGRESSION MAP
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                  Privacy Skill Tree
                </h2>
              </div>
            </div>

            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="bg-white hover:bg-gray-100 p-2 rounded-2xl border-3 border-black text-black cursor-pointer shadow-[3px_3px_0px_0px_#000] self-end sm:self-auto"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Skill Progress Stats Banner */}
          <div className="bg-amber-100 p-3 sm:p-4 border-b-3 border-black flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 sm:gap-6 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="bg-purple-900 text-yellow-300 p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-gray-600 uppercase block">Total Skill XP</span>
                  <span className="text-base sm:text-lg font-black text-black">{totalSkillXP} XP</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="bg-emerald-400 text-black p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-gray-600 uppercase block">Unlocked Abilities</span>
                  <span className="text-base sm:text-lg font-black text-black">
                    {unlockedNodesCount} / {totalNodes} Nodes ({masteryPercentage}%)
                  </span>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full sm:w-48 bg-white border-2 border-black rounded-xl p-1 shadow-[2px_2px_0px_0px_#000]">
              <div className="h-3 bg-gray-200 rounded-lg overflow-hidden border border-black relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${masteryPercentage}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-purple-500 to-amber-400"
                />
              </div>
              <p className="text-[9px] font-black text-center text-gray-700 mt-0.5 uppercase">
                ISO 29151 Mastery Level {currentChapterIndex + 1}
              </p>
            </div>
          </div>

          {/* Interactive Skill Tree Layout */}
          <div className="p-4 sm:p-6 bg-slate-100 overflow-y-auto space-y-8 flex-1">
            <p className="text-xs font-bold text-gray-700 bg-white border-2 border-black p-2.5 rounded-xl shadow-[2px_2px_0px_0px_#000] flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-600 shrink-0" />
              <span>
                Click on any unlocked skill node to inspect auditor key takeaways, ISO 29151 clauses, and test your knowledge with interactive flashcards!
              </span>
            </p>

            <div className="space-y-6 relative">
              {SKILL_BRANCHES.map((branch, bIdx) => {
                const isUnlocked = isBranchUnlocked(branch.chapterId, branch.badgeId);

                return (
                  <div key={branch.id} className="relative">
                    {/* Visual Connector Line between Branches */}
                    {bIdx > 0 && (
                      <div className="absolute -top-6 left-8 sm:left-12 w-1 h-6 bg-black z-0 flex items-center justify-center">
                        <div
                          className={`w-3 h-3 rounded-full border-2 border-black ${
                            isUnlocked ? 'bg-amber-400 animate-ping' : 'bg-gray-400'
                          }`}
                        />
                      </div>
                    )}

                    {/* Branch Container */}
                    <div
                      className={`border-3 border-black rounded-2xl p-4 sm:p-5 relative z-10 transition-all shadow-[4px_4px_0px_0px_#000] ${
                        isUnlocked
                          ? 'bg-white'
                          : 'bg-gray-100/90 border-gray-400 opacity-80 grayscale-[30%]'
                      }`}
                    >
                      {/* Branch Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b-2 border-black pb-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`p-2 rounded-xl border-2 border-black ${
                              isUnlocked ? branch.bgColor : 'bg-gray-200'
                            } shadow-[2px_2px_0px_0px_#000]`}
                          >
                            <span className="font-black text-xs text-black">CH {branch.chapterId}</span>
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <span className="bg-black text-yellow-300 font-black text-[9px] px-2 py-0.5 rounded uppercase">
                                {branch.category}
                              </span>
                              {isUnlocked ? (
                                <span className="bg-emerald-400 text-black font-black text-[9px] px-2 py-0.5 rounded border border-black flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3" /> UNLOCKED
                                </span>
                              ) : (
                                <span className="bg-rose-400 text-black font-black text-[9px] px-2 py-0.5 rounded border border-black flex items-center gap-1">
                                  <Lock className="w-3 h-3" /> LOCKED (PLAY CHAPTER {branch.chapterId})
                                </span>
                              )}
                            </div>
                            <h3 className="text-sm sm:text-base font-black text-black mt-0.5">
                              {branch.branchTitle}
                            </h3>
                          </div>
                        </div>

                        {!isUnlocked && (
                          <button
                            onClick={() => {
                              soundManager.playSwoosh();
                              onClose();
                              onSelectChapter(branch.chapterId);
                            }}
                            className="bg-black hover:bg-gray-800 text-yellow-300 text-xs font-black px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#8B5CF6] flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                          >
                            <Play className="w-3.5 h-3.5 fill-yellow-300" />
                            <span>Unlock in Chapter {branch.chapterId}</span>
                          </button>
                        )}
                      </div>

                      {/* Branch Nodes Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {branch.nodes.map((node) => {
                          const nodeUnlocked = isNodeUnlocked(node, branch);

                          return (
                            <motion.div
                              key={node.id}
                              whileHover={nodeUnlocked ? { scale: 1.02, y: -2 } : {}}
                              whileTap={nodeUnlocked ? { scale: 0.98 } : {}}
                              onClick={() => nodeUnlocked && handleNodeClick(node, branch)}
                              className={`border-3 border-black rounded-2xl p-3.5 flex flex-col justify-between transition-all ${
                                nodeUnlocked
                                  ? 'bg-amber-50 hover:bg-amber-100 border-black cursor-pointer shadow-[3px_3px_0px_0px_#000]'
                                  : 'bg-gray-200 border-gray-400 cursor-not-allowed opacity-75'
                              }`}
                            >
                              <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="bg-black text-amber-300 font-black text-[9px] px-2 py-0.5 rounded border border-black">
                                    {node.clause}
                                  </span>

                                  {nodeUnlocked ? (
                                    <span className="bg-emerald-400 text-black font-black text-[9px] px-1.5 py-0.5 rounded border border-black flex items-center gap-1">
                                      <CheckCircle2 className="w-3 h-3" /> Active
                                    </span>
                                  ) : (
                                    <Lock className="w-4 h-4 text-gray-500" />
                                  )}
                                </div>

                                <h4 className="text-xs sm:text-sm font-black text-black leading-tight">
                                  {node.title}
                                </h4>

                                <p className="text-[11px] font-bold text-gray-700 line-clamp-2">
                                  {node.description}
                                </p>
                              </div>

                              <div className="mt-3 pt-2 border-t border-black/15 flex items-center justify-between">
                                <span className="text-[10px] font-black text-purple-900 bg-white px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                                  ⚡ {node.powerUp}
                                </span>

                                {nodeUnlocked && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleOpenFlashcard(node);
                                    }}
                                    className="text-[10px] font-black text-black bg-yellow-300 hover:bg-yellow-400 px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000] flex items-center gap-1 cursor-pointer"
                                  >
                                    <BookOpen className="w-3 h-3" /> Quiz
                                  </button>
                                )}
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-white border-t-4 border-black flex items-center justify-between">
            <span className="text-xs font-black text-gray-700 flex items-center gap-1">
              <Award className="w-4 h-4 text-purple-600" />
              Complete all chapters to unlock the Apex ISO 29151 Master Auditor Certification!
            </span>

            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="bg-black hover:bg-gray-800 text-white font-black text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#8B5CF6] cursor-pointer"
            >
              CLOSE SKILL TREE
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Node Detail Inspector Modal */}
      {selectedNode && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedNode(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border-4 border-black rounded-3xl p-6 shadow-[12px_12px_0px_0px_#FF5500] max-w-lg w-full space-y-4 my-auto relative overflow-hidden"
          >
            {/* Header */}
            <div className="bg-amber-400 p-4 -mx-6 -mt-6 border-b-4 border-black flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-black text-amber-300 p-2 rounded-2xl border-2 border-black -skew-x-6 shadow-[2px_2px_0px_0px_#000]">
                  <Sparkles className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <span className="bg-black text-white font-black text-[9px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                    {selectedNode.clause}
                  </span>
                  <h3 className="text-lg font-black text-black leading-tight mt-0.5">
                    {selectedNode.title}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setSelectedNode(null)}
                className="bg-white hover:bg-gray-100 p-1.5 rounded-xl border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="space-y-3">
              <div className="bg-purple-50 border-2 border-black p-3.5 rounded-2xl space-y-1 shadow-[2px_2px_0px_0px_#000]">
                <h4 className="text-xs font-black uppercase text-purple-900 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-purple-700" />
                  Key Auditor Takeaway
                </h4>
                <p className="text-xs font-bold text-gray-800 leading-relaxed">
                  {selectedNode.takeaway}
                </p>
              </div>

              <div className="bg-amber-100 border-2 border-black p-3.5 rounded-2xl space-y-1 shadow-[2px_2px_0px_0px_#000]">
                <h4 className="text-xs font-black uppercase text-amber-900 flex items-center gap-1">
                  <Zap className="w-4 h-4 text-amber-700" />
                  Simulation Power-Up Ability
                </h4>
                <p className="text-xs font-black text-black">
                  {selectedNode.powerUp}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={() => {
                  setSelectedNode(null);
                  handleOpenFlashcard(selectedNode);
                }}
                className="flex-1 bg-yellow-300 hover:bg-yellow-400 text-black font-black text-xs py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>PRACTICE FLASHCARD</span>
              </button>

              <button
                onClick={() => setSelectedNode(null)}
                className="bg-black hover:bg-gray-800 text-white font-black text-xs px-5 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] cursor-pointer"
              >
                GOT IT
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Flashcard Quiz Modal */}
      {activeFlashcardNode && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveFlashcardNode(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border-4 border-black rounded-3xl p-6 shadow-[12px_12px_0px_0px_#8B5CF6] max-w-md w-full space-y-4 my-auto relative overflow-hidden"
          >
            {/* Header */}
            <div className="bg-purple-500 p-4 -mx-6 -mt-6 border-b-4 border-black flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-yellow-300" />
                <div>
                  <span className="bg-black text-yellow-300 font-black text-[9px] px-2 py-0.5 rounded border border-black uppercase">
                    SKILL FLASHCARD • {activeFlashcardNode.clause}
                  </span>
                  <h3 className="text-sm font-black text-white leading-tight">
                    {activeFlashcardNode.title}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setActiveFlashcardNode(null)}
                className="bg-white hover:bg-gray-100 p-1.5 rounded-xl border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Flashcard Box */}
            <div className="bg-amber-50 border-3 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_#000] space-y-3 min-h-[160px] flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-200 px-2 py-0.5 rounded border border-black inline-block mb-1">
                  AUDITOR QUESTION:
                </span>
                <p className="text-sm font-black text-black leading-snug">
                  {activeFlashcardNode.flashcardQuestion}
                </p>
              </div>

              {isAnswerRevealed ? (
                <div className="bg-emerald-100 border-2 border-black p-3 rounded-xl space-y-1">
                  <span className="text-[9px] font-black uppercase text-emerald-800 bg-emerald-300 px-2 py-0.5 rounded border border-black inline-block">
                    ✓ CORRECT EXPLANATION:
                  </span>
                  <p className="text-xs font-bold text-black leading-relaxed">
                    {activeFlashcardNode.flashcardAnswer}
                  </p>
                </div>
              ) : (
                <button
                  onClick={() => {
                    soundManager.playSuccess();
                    setIsAnswerRevealed(true);
                  }}
                  className="w-full bg-black hover:bg-gray-800 text-yellow-300 font-black text-xs py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-yellow-300" />
                  <span>REVEAL AUDITOR ANSWER</span>
                </button>
              )}
            </div>

            {/* Footer */}
            <div className="pt-2">
              <button
                onClick={() => setActiveFlashcardNode(null)}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-black text-xs py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] cursor-pointer"
              >
                CLOSE FLASHCARD
              </button>
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
