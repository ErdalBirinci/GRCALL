import React from 'react';
import { Scenario, StageType, Impact } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Users, CheckSquare, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { HistoryRecord } from '../types';
import { HighlightText } from './HighlightText';

interface Props {
  key?: string | number;
  scenario: Scenario;
  onChoice: (title: string, impacts: Impact, feedback: string, stageName: 'document' | 'committee' | 'evidence', isCorrect?: boolean) => void;
  onNext: () => void;
  stage: StageType;
  feedbackState: { feedback: string, impacts?: Impact, isCorrect?: boolean } | null;
  currentIndex: number;
  totalScenarios: number;
  timeLeft?: number;
  isTimedMode?: boolean;
  onOpenGlossary?: (term?: string) => void;
}

export function PhaseCard({
  scenario,
  onChoice,
  onNext,
  stage,
  feedbackState,
  currentIndex,
  totalScenarios,
  timeLeft,
  isTimedMode,
  onOpenGlossary
}: Props) {
  
  const getStageTitle = () => {
    switch(stage) {
      case 'document': return "CLASSIFIED DOSSIER DRAFT";
      case 'committee': return "COMMITTEE DEBATE PANEL";
      case 'evidence': return "AUDITOR EVIDENCE CHECK";
      case 'feedback': return "VERDICT & CONSEQUENCE";
    }
  };
  
  const renderDocumentStage = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col gap-6 mb-16 relative font-comic-body text-black"
    >
      <div className="w-full relative border-4 border-black rounded-2xl bg-white shadow-[8px_8px_0px_0px_#000] overflow-hidden">
         {/* Top Toolbar */}
         <div className="px-4 md:px-6 py-3 border-b-4 border-black bg-[#FFD000] flex flex-wrap gap-4 items-center justify-between font-comic text-sm text-black">
           <div className="flex items-center gap-2">
             <FileText className="w-5 h-5 stroke-[2.5]"/> 
             <span className="uppercase tracking-wider font-bold">TOP SECRET CORPORATE DOSSIER</span>
           </div>
           <div className="bg-[#FF2E93] text-white px-3 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_#000] uppercase font-bold text-xs">
             AWAITING APPROVAL
           </div>
         </div>

         {/* Document Body */}
         <div className="p-6 md:p-10 relative overflow-hidden bg-[#FFFDF5]">
           <FileText className="absolute -top-10 -left-10 w-64 h-64 text-black/5 pointer-events-none transform -rotate-12" />
           <div className="relative z-10">
             <h2 className="text-center font-comic text-2xl md:text-3xl mb-6 text-black tracking-wide uppercase bg-[#00E5FF] inline-block px-4 py-1 border-3 border-black shadow-[4px_4px_0px_0px_#000] transform -rotate-1">
               {scenario.documentDraft.title}
             </h2>
             <div className="bg-white p-6 border-3 border-black shadow-[4px_4px_0px_0px_#000] rounded-xl font-bold text-base md:text-lg text-slate-800 leading-relaxed max-w-3xl mx-auto whitespace-pre-wrap">
               <HighlightText text={scenario.documentDraft.content} onOpenGlossary={onOpenGlossary || (() => {})} />
             </div>
           </div>
         </div>
         
         {/* Hint Alert */}
         <div className="bg-[#FFF000] border-t-4 border-black p-4 px-6 text-sm font-bold text-black flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 text-[#FF2E93] stroke-[3]" />
            <span className="font-comic text-base tracking-wide uppercase">⚡ HINT: {scenario.documentDraft.flawHint}</span>
         </div>
      </div>

      {/* Decision Widget */}
      <DecisionWidget 
         title="Document Control Action"
         subtitle={scenario.name}
         options={scenario.documentDraft.options} 
         onChoice={(opt) => onChoice(opt.title, opt.impacts, opt.feedback, 'document')}
      />
    </motion.div>
  );

  const renderCommitteeStage = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col gap-6 mb-16 relative font-comic-body text-black"
    >
      <div className="w-full relative border-4 border-black rounded-2xl bg-[#FFFDF5] shadow-[8px_8px_0px_0px_#000] overflow-hidden">
         {/* Top Toolbar */}
         <div className="px-4 md:px-6 py-3 border-b-4 border-black bg-[#00E5FF] flex flex-wrap gap-4 items-center justify-between font-comic text-sm text-black">
           <div className="flex items-center gap-2">
             <Users className="w-5 h-5 stroke-[2.5]"/> 
             <span className="uppercase tracking-wider font-bold">STEERING COMMITTEE DEBATE PANEL</span>
           </div>
           <span className="bg-[#FFD000] text-black px-3 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_#000] uppercase font-bold text-xs">
             LIVE DISCUSSION
           </span>
         </div>

         {/* Body */}
         <div className="p-6 md:p-10 halftone-bg min-h-[300px] relative overflow-hidden">
            <div className="max-w-2xl mx-auto flex flex-col gap-6 relative z-10">
              <div className="text-center mb-2">
                <span className="font-comic text-xl text-black bg-[#FFD000] px-4 py-1 border-3 border-black shadow-[3px_3px_0px_0px_#000] uppercase inline-block transform rotate-1">
                  TOPIC: {scenario.committeeMeeting.topic}
                </span>
              </div>
              
              {scenario.committeeMeeting.dialogues.map((d, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.15, type: 'spring', stiffness: 200, damping: 20 }}
                  key={d.id} 
                  className="flex gap-4 items-start"
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-comic text-2xl text-white uppercase shrink-0 border-3 border-black shadow-[3px_3px_0px_0px_#000] transform -rotate-3 hover:rotate-0 transition-transform ${d.avatarColor}`}>
                    {d.name.charAt(0)}
                  </div>
                  <div className="bg-white border-4 border-black rounded-2xl rounded-tl-none p-4 sm:p-5 relative shadow-[5px_5px_0px_0px_#000] max-w-lg">
                    <div className="flex items-center gap-2 mb-2 pb-1 border-b-2 border-black">
                      <span className="font-comic text-lg text-black uppercase tracking-wider">{d.name}</span> 
                      <span className="text-xs font-bold bg-[#00E5FF] px-2 py-0.5 border border-black text-black uppercase">{d.role}</span>
                    </div>
                    <p className="text-base font-bold text-slate-900 leading-relaxed">
                      "<HighlightText text={d.text} onOpenGlossary={onOpenGlossary || (() => {})} />"
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
         </div>
      </div>

      <DecisionWidget 
         title="Committee Alignment Choice"
         subtitle="Respond to the committee arguments"
         options={scenario.committeeMeeting.options} 
         onChoice={(opt) => onChoice(opt.title, opt.impacts, opt.feedback, 'committee')}
      />
    </motion.div>
  );

  const renderEvidenceStage = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6 mb-16 relative font-comic-body text-black"
    >
      <div className="w-full relative border-4 border-black rounded-2xl bg-[#FFFDF5] shadow-[8px_8px_0px_0px_#000] overflow-hidden">
         <div className="px-4 md:px-6 py-3 border-b-4 border-black bg-[#FF2E93] text-white flex flex-wrap gap-4 items-center justify-between font-comic text-sm">
           <div className="flex items-center gap-2">
             <CheckSquare className="w-5 h-5 stroke-[2.5] text-white"/> 
             <span className="uppercase tracking-wider font-bold">EXTERNAL AUDITOR CROSS-EXAMINATION</span>
           </div>
           <div className="bg-[#FFD000] text-black px-3 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_#000] font-bold text-xs uppercase">
             EVIDENCE CHECK
           </div>
         </div>

         <div className="p-8 md:p-14 flex items-center justify-center relative halftone-bg">
            <div className="relative z-10 bg-white p-6 sm:p-8 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_#000] max-w-2xl text-center">
              <span className="font-comic text-lg bg-[#FFD000] border-2 border-black px-3 py-1 text-black uppercase inline-block mb-4 shadow-[2px_2px_0px_0px_#000]">
                AUDITOR QUESTION:
              </span>
              <h3 className="font-bold text-base md:text-xl text-black leading-relaxed">
                "<HighlightText text={scenario.evidenceCollection.question} onOpenGlossary={onOpenGlossary || (() => {})} />"
              </h3>
            </div>
         </div>
      </div>

      <DecisionWidget 
         title="Evidence Verification Step"
         subtitle="Select the correct compliance proof"
         options={scenario.evidenceCollection.options} 
         onChoice={(opt) => onChoice(opt.title, opt.impacts, opt.feedback, 'evidence', opt.isCorrect)}
      />
    </motion.div>
  );

  const renderFeedback = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-white border-4 border-black rounded-2xl shadow-[10px_10px_0px_0px_#000] max-w-2xl mx-auto font-comic-body text-black"
    >
      {feedbackState?.isCorrect !== undefined && (
        feedbackState.isCorrect ? (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-[#00E5FF] text-black border-4 border-black rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-[4px_4px_0px_0px_#000] transform -rotate-3">
            <CheckCircle className="w-12 h-12 stroke-[3]" />
          </motion.div>
        ) : (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-[#FF2E93] text-white border-4 border-black rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-[4px_4px_0px_0px_#000] transform rotate-3">
            <XCircle className="w-12 h-12 stroke-[3]" />
          </motion.div>
        )
      )}
      
      {!feedbackState?.isCorrect && feedbackState?.isCorrect === undefined && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-[#FFD000] text-black border-4 border-black rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-[4px_4px_0px_0px_#000] transform -rotate-2">
          <AlertTriangle className="w-12 h-12 stroke-[3]" />
        </motion.div>
      )}

      <h3 className="font-comic text-4xl text-black mb-2 uppercase tracking-wide">
        {feedbackState?.isCorrect ? "SPLENDID DECISION!" : "DECISION RECORDED!"}
      </h3>
      
      <div className="bg-[#FFFDF5] border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_#000] mb-6 max-w-lg">
        <p className="text-base font-bold text-slate-900 leading-relaxed">{feedbackState?.feedback}</p>
      </div>

      <div className="flex gap-4 justify-center w-full max-w-md mb-8">
        {feedbackState?.impacts && (
          <>
            <div className="flex flex-col items-center bg-[#FFD000] p-3 rounded-xl flex-1 border-3 border-black shadow-[3px_3px_0px_0px_#000]">
              <span className="font-comic text-sm text-black uppercase tracking-wider mb-1">Compliance</span>
              <span className="font-comic text-2xl font-bold text-black">
                {feedbackState.impacts.compliance > 0 ? '+' : ''}{feedbackState.impacts.compliance}
              </span>
            </div>
            <div className="flex flex-col items-center bg-[#00E5FF] p-3 rounded-xl flex-1 border-3 border-black shadow-[3px_3px_0px_0px_#000]">
              <span className="font-comic text-sm text-black uppercase tracking-wider mb-1">Budget</span>
              <span className="font-comic text-2xl font-bold text-black">
                {feedbackState.impacts.budget > 0 ? '+' : ''}${feedbackState.impacts.budget}
              </span>
            </div>
          </>
        )}
      </div>

      <button
        onClick={onNext}
        className="px-8 py-3.5 bg-[#FFD000] text-black font-comic text-2xl border-4 border-black shadow-[5px_5px_0px_0px_#000] hover:bg-[#FFE033] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0px_0px_#000] transition-all w-full max-w-xs uppercase tracking-wider"
      >
        CONTINUE HERO JOURNEY!
      </button>
    </motion.div>
  );

  return (
    <div className="w-full text-black pb-20 font-comic-body">
      {stage !== 'feedback' && (
        <div className="mb-6">
          <div className="inline-flex bg-[#FFD000] text-black border-2 border-black px-3 py-1 rounded-lg text-xs font-comic uppercase tracking-wider mb-4 items-center gap-2 shadow-[2px_2px_0px_0px_#000]">
             <FileText className="w-4 h-4 stroke-[2.5]" /> SCENARIO {currentIndex + 1}: {getStageTitle()}
          </div>

          <h1 className="font-comic text-4xl sm:text-5xl font-black tracking-wide mb-2 text-black uppercase drop-shadow-[2px_2px_0px_#FFD000]">{scenario.title}</h1>
          <p className="text-slate-800 font-bold mb-4 text-base sm:text-lg">EU AI Act Requirement: {scenario.description}</p>
          
          <div className="px-4 py-2 bg-[#00E5FF] text-black rounded-lg text-xs font-bold border-2 border-black shadow-[2px_2px_0px_0px_#000] w-fit max-w-full">
            <span className="font-comic text-sm uppercase mr-1">CONTEXT:</span> {scenario.name}
          </div>
        </div>
      )}

      {/* RENDER CURRENT STAGE */}
      <div className="mb-8 w-full relative">
        <AnimatePresence mode="wait">
          {stage === 'document' && <React.Fragment key="doc">{renderDocumentStage()}</React.Fragment>}
          {stage === 'committee' && <React.Fragment key="com">{renderCommitteeStage()}</React.Fragment>}
          {stage === 'evidence' && <React.Fragment key="evi">{renderEvidenceStage()}</React.Fragment>}
          {stage === 'feedback' && <React.Fragment key="feed">{renderFeedback()}</React.Fragment>}
        </AnimatePresence>
      </div>

    </div>
  );
}

const DecisionWidget = ({ title, subtitle, options, onChoice }: { title: string, subtitle: string, options: any[], onChoice: (opt: any) => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
    className="bg-white rounded-2xl border-4 border-black shadow-[8px_8px_0px_0px_#000] p-5 sm:p-6 w-full flex flex-col z-30 font-comic-body"
  >
     <div className="flex justify-between items-center mb-3 border-b-2 border-black pb-2">
       <div className="flex items-center gap-2 font-comic text-lg text-black uppercase tracking-wider">
         <div className="w-6 h-6 bg-[#FF2E93] text-white rounded flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_#000]">
            <CheckSquare className="w-4 h-4 stroke-[3]" />
         </div>
         HEROIC ACTION REQUIRED!
       </div>
       <span className="bg-[#FFD000] text-black font-comic text-xs px-2 py-0.5 border border-black shadow-[1px_1px_0px_0px_#000] uppercase">
         DECISION POINT
       </span>
     </div>

     <div className="bg-[#00E5FF] text-black px-4 py-2 border-2 border-black shadow-[2px_2px_0px_0px_#000] text-sm font-comic uppercase mb-4">
       {title}
     </div>
     
     <p className="text-sm font-bold text-slate-800 mb-4">{subtitle}</p>
     
     <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
       {options.map((opt: any, index: number) => (
         <motion.button 
           initial={{ opacity: 0, x: -10 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.2 + index * 0.1 }}
           key={opt.title}
           onClick={() => onChoice(opt)} 
           className="bg-[#FFFDF5] border-3 border-black p-4 rounded-xl text-left hover:bg-[#FFD000] shadow-[4px_4px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#000] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_0px_#000] transition-all w-full flex items-center justify-between group"
         >
            <div className="pr-4">
              <h4 className="font-comic text-xl text-black mb-1 uppercase tracking-wide group-hover:underline">{opt.title}</h4>
              {opt.description && <p className="text-xs font-bold text-slate-800 leading-snug">{opt.description}</p>}
            </div>
            <div className="w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center font-comic text-lg group-hover:bg-[#FF2E93] transition-colors shrink-0 border-2 border-black">
               ➜
            </div>
         </motion.button>
       ))}
     </div>
  </motion.div>
);
