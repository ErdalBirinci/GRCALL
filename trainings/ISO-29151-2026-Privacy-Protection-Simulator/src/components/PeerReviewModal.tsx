import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  X,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Award,
  Sparkles,
  BarChart3,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { ScenarioChoice } from '../types';
import { getPeerReviewForStep, ChoicePeerStat } from '../data/peerReviewData';
import { soundManager } from '../utils/audioUtils';
import { RichComicText } from './RichComicText';

interface PeerReviewModalProps {
  stepId: string;
  stepTitle: string;
  choices: ScenarioChoice[];
  selectedChoice: ScenarioChoice | null;
  onClose: () => void;
}

export const PeerReviewModal: React.FC<PeerReviewModalProps> = ({
  stepId,
  stepTitle,
  choices,
  selectedChoice,
  onClose,
}) => {
  const peerData = getPeerReviewForStep(stepId, choices);
  const [expandedChoiceId, setExpandedChoiceId] = useState<string | null>(
    selectedChoice && !selectedChoice.isCorrect ? selectedChoice.id : null
  );

  return (
    <AnimatePresence>
      <motion.div
        key="peer-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          key="peer-modal-card"
          initial={{ scale: 0.9, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white border-4 border-black rounded-3xl shadow-[12px_12px_0px_0px_#FFE600] max-w-2xl w-full overflow-hidden flex flex-col my-auto max-h-[90vh]"
        >
          {/* Header */}
          <div className="bg-yellow-400 p-4 sm:p-5 border-b-4 border-black flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-black text-yellow-300 p-2 rounded-2xl border-2 border-black -skew-x-6 shadow-[3px_3px_0px_0px_#000]">
                <Users className="w-6 h-6 text-yellow-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-black text-white font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                    ANONYMOUS PEER BENCHMARK
                  </span>
                  <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                    {peerData.totalRespondents.toLocaleString()} STUDENT AUDITORS
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-black mt-0.5">
                  Peer Review & Decision Analytics
                </h2>
              </div>
            </div>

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

          {/* Scrollable Modal Body */}
          <div className="p-4 sm:p-6 space-y-5 overflow-y-auto bg-amber-50/40">
            {/* Common Mistake Alert Headline Banner */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-rose-50 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] space-y-2 relative overflow-hidden"
            >
              <div className="flex items-center gap-2">
                <span className="bg-rose-600 text-white p-1 rounded-lg border border-black shadow-[1px_1px_0px_0px_#000]">
                  <AlertTriangle className="w-4 h-4" />
                </span>
                <span className="text-xs font-black uppercase tracking-wider text-rose-900">
                  COMMON SIMULATION TRAP HIGHLIGHT
                </span>
              </div>
              <p className="text-sm font-black text-rose-950 leading-snug">
                "{peerData.commonMistakeHeadline}"
              </p>
            </motion.div>

            {/* Answer Distribution Breakdown */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-gray-700 flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-black" />
                  <span>Student Choice Distribution</span>
                </span>
                <span className="text-[11px] font-extrabold text-gray-500">
                  Step: {stepTitle}
                </span>
              </div>

              <div className="space-y-3">
                {choices.map((choice, idx) => {
                  const stat: ChoicePeerStat = peerData.choiceStats[choice.id] || {
                    choiceId: choice.id,
                    percentage: choice.isCorrect ? 68 : 16,
                    voteCount: Math.round((peerData.totalRespondents * (choice.isCorrect ? 68 : 16)) / 100),
                  };

                  const isUserSelection = selectedChoice?.id === choice.id;
                  const isExpanded = expandedChoiceId === choice.id;

                  return (
                    <motion.div
                      key={choice.id}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + idx * 0.08 }}
                      className={`border-3 border-black rounded-2xl p-4 transition-all shadow-[4px_4px_0px_0px_#000] ${
                        choice.isCorrect
                          ? 'bg-emerald-50'
                          : isUserSelection
                          ? 'bg-rose-50'
                          : 'bg-white'
                      }`}
                    >
                      {/* Top Info Bar */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="bg-black text-white font-black text-xs px-2.5 py-1 rounded-lg border border-black uppercase">
                            Option {String.fromCharCode(65 + idx)} ({choice.clauseReference})
                          </span>

                          {choice.isCorrect && (
                            <span className="bg-emerald-400 text-black font-black text-[10px] px-2 py-0.5 rounded-md border border-black shadow-[1px_1px_0px_0px_#000] flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-black" />
                              CORRECT CLAUSE
                            </span>
                          )}

                          {isUserSelection && (
                            <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2 py-0.5 rounded-md border border-black shadow-[1px_1px_0px_0px_#000]">
                              👈 YOUR SELECTION
                            </span>
                          )}
                        </div>

                        <div className="text-right flex-shrink-0">
                          <span className="text-lg font-black text-black">
                            {stat.percentage}%
                          </span>
                          <span className="block text-[10px] font-bold text-gray-600">
                            ({stat.voteCount.toLocaleString()} votes)
                          </span>
                        </div>
                      </div>

                      {/* Choice Text */}
                      <p className="text-xs sm:text-sm font-extrabold text-black my-2.5 leading-snug">
                        <RichComicText text={choice.text} />
                      </p>

                      {/* Percentage Bar */}
                      <div className="w-full h-3.5 bg-gray-200 border-2 border-black rounded-full overflow-hidden p-0.5 relative mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${stat.percentage}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 + idx * 0.1 }}
                          className={`h-full rounded-full border border-black ${
                            choice.isCorrect
                              ? 'bg-emerald-400'
                              : stat.isCommonMistake
                              ? 'bg-rose-500'
                              : 'bg-yellow-400'
                          }`}
                        />
                      </div>

                      {/* Expandable Mistake Deep Dive Analysis */}
                      {stat.mistakeAnalysis && (
                        <div className="mt-2 pt-2 border-t border-black/15">
                          <button
                            onClick={() => {
                              soundManager.playPop();
                              setExpandedChoiceId(isExpanded ? null : choice.id);
                            }}
                            className="text-xs font-black text-purple-900 hover:text-purple-950 flex items-center gap-1 cursor-pointer"
                          >
                            <span>Why did students pick this?</span>
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </button>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-2 p-3 bg-white border-2 border-black rounded-xl text-xs font-bold text-gray-900 space-y-1 shadow-[2px_2px_0px_0px_#000]"
                              >
                                <div className="flex items-center gap-1.5 text-rose-700 font-black">
                                  <AlertTriangle className="w-3.5 h-3.5" />
                                  <span>COMMON AUDITOR PITFALL ANALYSIS</span>
                                </div>
                                <p>{stat.mistakeAnalysis}</p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Auditor Takeaway Card */}
            <div className="bg-yellow-300 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] space-y-2">
              <div className="flex items-center gap-2 text-xs font-black text-black">
                <ShieldCheck className="w-4 h-4 text-black" />
                <span>ISO 29151 AUDITOR TAKEAWAY</span>
              </div>
              <p className="text-xs sm:text-sm font-extrabold text-black leading-snug">
                {peerData.keyTakeaway}
              </p>
              <div className="text-[11px] font-black bg-black text-yellow-300 p-2 rounded-xl border border-black mt-1">
                💡 Lead Auditor Tip: {peerData.auditorTip}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-white border-t-4 border-black flex items-center justify-between">
            <span className="text-xs font-black text-gray-600 flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-yellow-500" />
              Live Simulation Peer Database Updated Daily
            </span>

            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="bg-black hover:bg-gray-800 text-white font-black text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#FFE600] cursor-pointer transition-transform hover:scale-105"
            >
              CLOSE BENCHMARK
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
