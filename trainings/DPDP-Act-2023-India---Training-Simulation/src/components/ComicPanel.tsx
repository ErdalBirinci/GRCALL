import React from 'react';
import { motion } from 'motion/react';
import { ComicDialogue, Scenario, MiniGameNoticeAudit } from '../types';
import { CHARACTERS } from '../data/charactersData';
import { comicAudio } from '../utils/audio';
import { AlertCircle, CheckCircle, HelpCircle, Shield, Sparkles } from 'lucide-react';

interface ComicPanelProps {
  panelId: string;
  title?: string;
  dialogues: ComicDialogue[];
  scenario?: Scenario;
  noticeAuditGame?: MiniGameNoticeAudit;
  breachSim?: boolean;
  courtroomSim?: boolean;
  keyTakeaways?: {
    concept: string;
    description: string;
    actReference: string;
  }[];
  userChoiceState?: string;
  onMakeChoice?: (scenarioId: string, choiceId: string, isCorrect: boolean, impactScore: number) => void;
  onAuditComplete?: () => void;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({
  title,
  dialogues,
  scenario,
  noticeAuditGame,
  keyTakeaways,
  userChoiceState,
  onMakeChoice,
}) => {
  const [selectedAuditIssues, setSelectedAuditIssues] = React.useState<string[]>([]);
  const [auditSubmitted, setAuditSubmitted] = React.useState(false);

  const toggleAuditIssue = (issueId: string) => {
    comicAudio.playPop();
    if (selectedAuditIssues.includes(issueId)) {
      setSelectedAuditIssues(selectedAuditIssues.filter((id) => id !== issueId));
    } else {
      setSelectedAuditIssues([...selectedAuditIssues, issueId]);
    }
  };

  const handleAuditSubmit = () => {
    comicAudio.playKapow();
    setAuditSubmitted(true);
  };

  return (
    <div className="space-y-6">
      {/* Panel Header */}
      {title && (
        <div className="bg-yellow-400 border-3 border-black p-2.5 rounded-lg shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-center justify-between">
          <h3 className="font-black text-lg md:text-xl text-black uppercase tracking-tight flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-black fill-current" />
            {title}
          </h3>
          <span className="text-xs font-black bg-black text-white px-2 py-0.5 rounded uppercase tracking-widest">
            PANEL FRAME
          </span>
        </div>
      )}

      {/* Dialogue Cards in Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dialogues.map((dialogue, idx) => {
          const char = CHARACTERS[dialogue.characterId] || CHARACTERS.priya;
          const isLeft = dialogue.side === 'left';

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.1 }}
              className={`flex gap-3 ${isLeft ? 'flex-row' : 'flex-row-reverse'} items-start`}
            >
              {/* Avatar Box */}
              <div className="flex-shrink-0 flex flex-col items-center">
                <div
                  className={`w-14 h-14 rounded-xl ${char.avatarColor} flex items-center justify-center font-black text-xl shadow-[3px_3px_0_0_rgba(0,0,0,1)] border-3 border-black text-center leading-none p-1`}
                >
                  {char.name.charAt(0)}
                </div>
                <span className="text-[10px] font-black uppercase text-black mt-1 bg-white border border-black px-1.5 py-0.5 rounded shadow-[1px_1px_0_0_rgba(0,0,0,1)] text-center max-w-[80px] truncate">
                  {char.name.split(' ')[0]}
                </span>
              </div>

              {/* Speech Bubble Container */}
              <div className="flex-1 relative">
                {/* Sound Effect Tag */}
                {dialogue.soundEffect && (
                  <div className="absolute -top-3 left-3 z-10 bg-red-500 text-yellow-300 border-2 border-black font-black text-[11px] uppercase tracking-wider px-2 py-0.5 rounded shadow-[2px_2px_0_0_rgba(0,0,0,1)] transform -rotate-3 animate-pulse">
                    ⚡ {dialogue.soundEffect}
                  </div>
                )}

                {/* Speech Bubble Styling */}
                <div
                  className={`p-4 rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] relative ${
                    dialogue.bubbleType === 'shout'
                      ? 'bg-rose-100 border-red-600 font-extrabold'
                      : dialogue.bubbleType === 'legal'
                      ? 'bg-amber-100 border-amber-800 font-bold'
                      : 'bg-white'
                  }`}
                >
                  <p className="text-black font-semibold text-sm leading-relaxed">
                    "{dialogue.text}"
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Mini-Game: Dark Pattern Notice Audit */}
      {noticeAuditGame && (
        <div className="bg-cyan-50 border-3 border-black p-5 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] space-y-4">
          <div className="bg-cyan-300 border-2 border-black p-2 rounded-lg font-black text-sm uppercase text-black flex items-center gap-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <AlertCircle className="w-5 h-5 text-black" />
            {noticeAuditGame.title}
          </div>
          <p className="text-xs md:text-sm font-bold text-slate-800">
            {noticeAuditGame.description}
          </p>

          {/* Wireframe Box */}
          <div className="bg-slate-900 text-emerald-400 font-mono text-xs p-4 rounded-lg border-2 border-black whitespace-pre-line shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
            {noticeAuditGame.uiWireframeText}
          </div>

          {/* Issue Options */}
          <div className="space-y-2">
            {noticeAuditGame.options.map((opt) => {
              const isSelected = selectedAuditIssues.includes(opt.id);

              return (
                <button
                  key={opt.id}
                  onClick={() => toggleAuditIssue(opt.id)}
                  className={`w-full text-left p-3 rounded-lg border-2 border-black font-bold text-xs md:text-sm transition-all cursor-pointer flex items-start gap-3 shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${
                    isSelected ? 'bg-yellow-300 text-black' : 'bg-white text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 border-black flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      isSelected ? 'bg-black text-yellow-300 font-black' : 'bg-white'
                    }`}
                  >
                    {isSelected && '✓'}
                  </div>
                  <div className="flex-1">
                    <div>{opt.text}</div>
                    {auditSubmitted && (
                      <div
                        className={`text-[11px] font-extrabold mt-1 p-1.5 rounded border border-black ${
                          opt.isFlaw ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {opt.isFlaw ? '✅ VALID FLAW IDENTIFIED: ' : 'ℹ️ NOTE: '}
                        {opt.explanation}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {!auditSubmitted ? (
            <button
              onClick={handleAuditSubmit}
              disabled={selectedAuditIssues.length === 0}
              className="w-full bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 text-black font-black text-sm uppercase p-3 rounded-lg border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] cursor-pointer"
            >
              Submit Dark Pattern Audit
            </button>
          ) : (
            <div className="bg-emerald-200 border-2 border-black p-3 rounded-lg font-black text-xs text-emerald-950 uppercase text-center shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              🎉 Audit Complete! You successfully identified non-compliant elements under Section 5 & 6!
            </div>
          )}
        </div>
      )}

      {/* Scenario Decision Choice Frame */}
      {scenario && (
        <div className="bg-amber-50 border-3 border-black p-5 rounded-xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] space-y-4">
          {scenario.contextBanner && (
            <div className="bg-yellow-400 border-2 border-black px-3 py-1 rounded-md font-black text-xs uppercase tracking-wider text-black w-fit shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              {scenario.contextBanner}
            </div>
          )}

          <div className="space-y-1">
            <h4 className="font-black text-base md:text-lg text-black uppercase flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-600" />
              {scenario.title}
            </h4>
            <p className="text-xs md:text-sm font-semibold text-slate-800">
              {scenario.description}
            </p>
          </div>

          {/* Scenario Choices */}
          <div className="space-y-3">
            {scenario.choices.map((choice) => {
              const isSelected = userChoiceState === choice.id;

              return (
                <div key={choice.id} className="space-y-2">
                  <button
                    onClick={() => {
                      comicAudio.playKapow();
                      if (onMakeChoice) {
                        onMakeChoice(scenario.id, choice.id, !!choice.isCorrect, choice.impactScore);
                      }
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border-3 border-black font-extrabold text-xs md:text-sm transition-all cursor-pointer flex items-start gap-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)] active:translate-y-0.5 ${
                      isSelected
                        ? choice.isCorrect
                          ? 'bg-emerald-300 text-black border-emerald-950'
                          : 'bg-rose-200 text-black border-rose-950'
                        : 'bg-white text-slate-900 hover:bg-yellow-100'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-md bg-black text-yellow-300 font-black text-xs flex items-center justify-center flex-shrink-0 mt-0.5 shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
                      {choice.id.split('-').pop()?.toUpperCase()}
                    </div>
                    <div className="flex-1 leading-snug">{choice.label}</div>
                  </button>

                  {/* Feedback Card */}
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className={`p-4 rounded-xl border-2 border-black text-xs md:text-sm space-y-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${
                        choice.isCorrect ? 'bg-emerald-100 text-emerald-950' : 'bg-rose-100 text-rose-950'
                      }`}
                    >
                      <div className="font-black flex items-center gap-2 uppercase tracking-wide">
                        {choice.isCorrect ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-emerald-700" />
                            <span>Correct Action (+{choice.impactScore} XP)</span>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-4 h-4 text-rose-700" />
                            <span>Non-Compliant Action</span>
                          </>
                        )}
                      </div>
                      <p className="font-semibold">{choice.feedback}</p>
                      <div className="font-mono text-[11px] bg-white border border-black p-2 rounded text-slate-900">
                        ⚖️ <strong>Legal Citation:</strong> {choice.legalRationale}
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Key Takeaways Card */}
      {keyTakeaways && keyTakeaways.length > 0 && (
        <div className="bg-purple-50 border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_rgba(0,0,0,1)] space-y-3">
          <div className="font-black text-xs uppercase tracking-widest text-purple-900 flex items-center gap-2">
            <Shield className="w-4 h-4 text-purple-700" />
            Key Statutory Takeaways
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {keyTakeaways.map((takeaway, idx) => (
              <div key={idx} className="bg-white border-2 border-black p-3 rounded-lg shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                <div className="font-black text-xs text-black uppercase flex items-center justify-between">
                  <span>{takeaway.concept}</span>
                  <span className="bg-purple-200 border border-black text-[10px] px-1.5 py-0.5 rounded font-mono">
                    {takeaway.actReference}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-700 mt-1">
                  {takeaway.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
