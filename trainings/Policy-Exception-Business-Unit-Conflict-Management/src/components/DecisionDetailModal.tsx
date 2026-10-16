import React, { useEffect } from 'react';
import { DecisionHistoryItem } from '../types';
import { getScenarioStage } from '../utils/scenarioLookup';
import { CharacterAvatar } from './CharacterAvatar';
import { soundFX } from '../utils/soundEffects';
import { X, Scale, AlertTriangle, ShieldCheck, FileText, CheckCircle, Info, Sparkles } from 'lucide-react';
import { highlightGRCTerms } from './GRCTermHighlighter';

interface DecisionDetailModalProps {
  item: DecisionHistoryItem;
  onClose: () => void;
}

export const DecisionDetailModal: React.FC<DecisionDetailModalProps> = ({ item, onClose }) => {
  const stage = getScenarioStage(item.moduleId, item.stageId);

  useEffect(() => {
    soundFX.playSound('PAGE_FLIP');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const getApproachBadge = (type: DecisionHistoryItem['approachType']) => {
    switch (type) {
      case 'diplomatic':
        return { label: '🤝 STRATEGIC PARTNER', bg: 'bg-emerald-500 text-white' };
      case 'strict':
        return { label: '🛑 HARDLINE BLOCKER', bg: 'bg-red-600 text-white' };
      case 'capitulating':
        return { label: '⚠️ RUBBER STAMP', bg: 'bg-amber-500 text-black' };
      case 'innovative':
        return { label: '💡 INNOVATIVE GRC', bg: 'bg-cyan-500 text-black' };
      default:
        return { label: '📋 STANDARD ADVISORY', bg: 'bg-zinc-800 text-white' };
    }
  };

  const badge = getApproachBadge(item.approachType);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <div className="bg-yellow-300 border-4 border-black p-5 md:p-7 max-w-4xl w-full shadow-[12px_12px_0px_#000] relative my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header / Close Bar */}
        <div className="flex items-center justify-between pb-3 border-b-3 border-black mb-5">
          <div className="flex items-center gap-2">
            <span className="bg-black text-yellow-300 font-black px-3 py-1 text-xs uppercase tracking-wider border border-yellow-300 shadow-[2px_2px_0px_#000]">
              {stage?.chapterTitle || `STAGE REPLAY: ${item.stageId}`}
            </span>
            <span className={`text-xs font-black uppercase px-2.5 py-1 border border-black shadow-[1px_1px_0px_#000] ${badge.bg}`}>
              {badge.label}
            </span>
          </div>

          <button
            onClick={() => {
              soundFX.playSound('CLICK');
              onClose();
            }}
            className="bg-red-600 hover:bg-red-700 text-white font-black px-3 py-1 border-2 border-black text-xs shadow-[2px_2px_0px_#000] active:translate-y-0.5 transition-transform flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            <span>CLOSE (ESC)</span>
          </button>
        </div>

        {/* Panel Location Subtitle */}
        {stage?.panelSubtitle && (
          <div className="font-black text-xs text-black uppercase tracking-wide mb-4 flex items-center gap-2 bg-white/80 p-2 border-2 border-black inline-block">
            <span>📍 {stage.panelSubtitle}</span>
            <span className="text-zinc-400">|</span>
            <span className="text-zinc-600">Module: {item.moduleId.toUpperCase()}</span>
          </div>
        )}

        {/* Context Banner */}
        {stage?.contextBanner && (
          <div className="bg-cyan-100 border-3 border-black p-3 mb-5 shadow-[3px_3px_0px_#000] flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-cyan-800 shrink-0 mt-0.5" />
            <p className="text-xs font-extrabold text-cyan-950 leading-relaxed">
              {stage.contextBanner}
            </p>
          </div>
        )}

        {/* Recreated Comic Panel Grid */}
        <div className="bg-amber-50/60 border-3 border-black p-4 md:p-6 shadow-[5px_5px_0px_#000] mb-6 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:10px_10px]">
          {stage ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              {/* Speaker Avatar Box */}
              <div className="md:col-span-4 bg-white border-3 border-black p-3 shadow-[3px_3px_0px_#000] flex flex-col items-center">
                <CharacterAvatar
                  name={stage.speaker.name}
                  department={stage.speaker.department}
                  avatarColor={stage.speaker.avatarColor}
                  mood={stage.speakerMood}
                  size="md"
                />
              </div>

              {/* Comic Speech Bubble */}
              <div className="md:col-span-8 relative">
                <div className="bg-white border-3 border-black p-4 md:p-5 rounded-2xl shadow-[4px_4px_0px_#000] relative">
                  {/* Tail */}
                  <div className="hidden md:block absolute -left-4 top-8 w-0 h-0 border-t-[10px] border-t-transparent border-r-[16px] border-r-black border-b-[10px] border-b-transparent" />
                  <div className="hidden md:block absolute -left-2.5 top-8 w-0 h-0 border-t-[8px] border-t-transparent border-r-[14px] border-r-white border-b-[8px] border-b-transparent" />

                  <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-zinc-200">
                    <span className="font-black text-xs uppercase text-black bg-yellow-300 px-2 py-0.5 border border-black">
                      {stage.speaker.name} ({stage.speaker.title})
                    </span>
                    <span className="text-[10px] font-black uppercase text-zinc-500">
                      MOOD: {stage.speakerMood.toUpperCase()}
                    </span>
                  </div>

                  <div className="font-extrabold text-sm md:text-base text-black leading-relaxed italic">
                    "{highlightGRCTerms(stage.speechText)}"
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 text-center font-bold text-xs text-zinc-700">
              Scenario stage metadata logged for Stage ID: <span className="font-black">{item.stageId}</span>
            </div>
          )}
        </div>

        {/* Selected Response & Outcome Box */}
        <div className="bg-white border-3 border-black p-5 shadow-[5px_5px_0px_#000] mb-6">
          <div className="flex items-center gap-2 mb-2 pb-2 border-b-2 border-black">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <h4 className="font-black text-xs md:text-sm uppercase text-black tracking-wider">
              YOUR SELECTED ADVISORY RESPONSE
            </h4>
          </div>

          <div className="font-extrabold text-sm md:text-base text-black mb-3 leading-snug">
            "{highlightGRCTerms(item.choiceText)}"
          </div>

          {/* Metric Impacts Row */}
          <div className="bg-zinc-100 p-3 border-2 border-black mb-3 flex flex-wrap items-center gap-4 text-xs font-black">
            <span className="text-zinc-600 uppercase text-[10px] tracking-wider">Impact Delta:</span>
            <span className={item.impact.businessScore >= 0 ? 'text-emerald-700' : 'text-red-700'}>
              Business: {item.impact.businessScore >= 0 ? `+${item.impact.businessScore}` : item.impact.businessScore}%
            </span>
            <span className={item.impact.securityScore >= 0 ? 'text-emerald-700' : 'text-red-700'}>
              Security: {item.impact.securityScore >= 0 ? `+${item.impact.securityScore}` : item.impact.securityScore}%
            </span>
            <span className={item.impact.auditScore >= 0 ? 'text-emerald-700' : 'text-red-700'}>
              Audit: {item.impact.auditScore >= 0 ? `+${item.impact.auditScore}` : item.impact.auditScore}%
            </span>
            <span className={item.impact.trustScore >= 0 ? 'text-emerald-700' : 'text-red-700'}>
              Board Trust: {item.impact.trustScore >= 0 ? `+${item.impact.trustScore}` : item.impact.trustScore}%
            </span>
          </div>

          {/* Outcome Feedback */}
          <div className="bg-yellow-50 border-2 border-black p-3 text-xs font-bold text-zinc-900 mb-3">
            <span className="font-black text-black uppercase block mb-1">💬 Scenario Outcome Feedback:</span>
            <div>{highlightGRCTerms(item.feedback)}</div>
          </div>

          {/* Framework Note */}
          <div className="bg-cyan-50 border-2 border-cyan-800 p-3 text-xs font-semibold text-cyan-950">
            <span className="font-black text-cyan-900 uppercase block mb-1">📚 Framework Reference (NIST / ISO / ISACA):</span>
            <div className="italic">{highlightGRCTerms(item.frameworkNote)}</div>
          </div>
        </div>

        {/* All Available Alternatives in this Stage */}
        {stage && stage.choices && stage.choices.length > 1 && (
          <div className="bg-zinc-900 text-white border-3 border-black p-4 shadow-[4px_4px_0px_#000]">
            <h5 className="font-black text-xs uppercase text-yellow-300 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>ALL ADVISORY OPTIONS THAT WERE AVAILABLE AT THIS STAGE:</span>
            </h5>
            <div className="space-y-2">
              {stage.choices.map((c) => {
                const isSelected = c.id === item.choiceId || c.text === item.choiceText;
                return (
                  <div
                    key={c.id}
                    className={`p-2.5 border-2 text-xs font-bold rounded ${
                      isSelected
                        ? 'bg-yellow-300 text-black border-yellow-400 font-extrabold'
                        : 'bg-zinc-800 text-zinc-200 border-zinc-700'
                    }`}
                  >
                    <div className="flex justify-between items-center text-[10px] uppercase font-black mb-1">
                      <span>{c.subtitle || c.approachType.toUpperCase()}</span>
                      {isSelected ? (
                        <span className="bg-black text-yellow-300 px-1.5 py-0.5 border border-black">SELECTED CHOICE</span>
                      ) : (
                        <span className="text-zinc-400">ALTERNATIVE PATH</span>
                      )}
                    </div>
                    <p>{c.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Close Button */}
        <div className="mt-5 text-right">
          <button
            onClick={() => {
              soundFX.playSound('CLICK');
              onClose();
            }}
            className="bg-black text-yellow-300 hover:bg-zinc-800 font-black text-xs uppercase px-5 py-2.5 border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 transition-transform"
          >
            RETURN TO REPORT CARD
          </button>
        </div>
      </div>
    </div>
  );
};
