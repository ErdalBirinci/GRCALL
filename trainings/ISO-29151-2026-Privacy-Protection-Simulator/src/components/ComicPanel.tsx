import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { StepForward, Sparkles, AlertCircle, CheckCircle2, Search, ShieldAlert, Eye, Volume2, VolumeX, Mic, Play, Square, Users } from 'lucide-react';
import { Chapter, ScenarioStep, ScenarioChoice, CharacterId } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { soundManager } from '../utils/audioUtils';
import { RichComicText } from './RichComicText';
import { getHotspotsForStep, InspectionHotspot } from '../data/inspectionHotspotsData';
import { PrivacyInspectionModal } from './PrivacyInspectionModal';
import { PrivacyMentorOverlay } from './PrivacyMentorOverlay';
import { PeerReviewModal } from './PeerReviewModal';
import { ttsService } from '../utils/ttsUtils';
import { ThoughtBubble } from './ThoughtBubble';
import { getCharacterMonologue } from '../data/characterMonologuesData';

import { PiiClassifier } from './minigames/PiiClassifier';
import { DarkPatternInspector } from './minigames/DarkPatternInspector';
import { DataPurgeGame } from './minigames/DataPurgeGame';
import { AccessControlMatrix } from './minigames/AccessControlMatrix';
import { IncidentSimulator } from './minigames/IncidentSimulator';
import { PiaWorkbench } from './minigames/PiaWorkbench';
import { AuditInspector } from './minigames/AuditInspector';

interface ComicPanelProps {
  chapter: Chapter;
  currentStepIndex: number;
  onNextStep: () => void;
  onPreviousStep: () => void;
  onChoiceSelected: (choice: ScenarioChoice) => void;
  onMinigameCompleted: (score: number) => void;
  onRewardXp?: (xp: number) => void;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({
  chapter,
  currentStepIndex,
  onNextStep,
  onPreviousStep,
  onChoiceSelected,
  onMinigameCompleted,
  onRewardXp,
}) => {
  const step: ScenarioStep = chapter.steps[currentStepIndex];
  const [selectedChoice, setSelectedChoice] = useState<ScenarioChoice | null>(null);
  const [activeHotspot, setActiveHotspot] = useState<InspectionHotspot | null>(null);
  const [showMentorOverlay, setShowMentorOverlay] = useState<boolean>(false);
  const [showPeerReviewModal, setShowPeerReviewModal] = useState<boolean>(false);
  const [hoveredCharacterDlgId, setHoveredCharacterDlgId] = useState<string | null>(null);

  // TTS State
  const [activeSpeakingId, setActiveSpeakingId] = useState<string | null>(null);
  const [autoNarrate, setAutoNarrate] = useState<boolean>(() => ttsService.isAutoNarrateEnabled());

  useEffect(() => {
    const unsubscribe = ttsService.subscribe(() => {
      setActiveSpeakingId(ttsService.getActiveId());
      setAutoNarrate(ttsService.isAutoNarrateEnabled());
    });
    return () => unsubscribe();
  }, []);

  // Stop TTS when step changes or unmounts, and auto-narrate if enabled
  useEffect(() => {
    ttsService.stop();
    if (autoNarrate && step.comicPanels.length > 0) {
      const allDialogues: { id: string; character: CharacterId; text: string }[] = [];
      step.comicPanels.forEach((panel) => {
        panel.dialogues.forEach((dlg) => {
          allDialogues.push({
            id: dlg.id,
            character: dlg.character,
            text: dlg.text,
          });
        });
      });
      if (allDialogues.length > 0) {
        ttsService.speakPanelSequence(`step-${step.id}`, allDialogues);
      }
    }
    return () => {
      ttsService.stop();
    };
  }, [step.id, currentStepIndex, autoNarrate]);

  // Track discovered hotspots
  const [discoveredHotspotIds, setDiscoveredHotspotIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('iso29151_discovered_hotspots');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('iso29151_discovered_hotspots', JSON.stringify(discoveredHotspotIds));
  }, [discoveredHotspotIds]);

  const stepHotspots = getHotspotsForStep(step.id);

  const handleChoiceClick = (choice: ScenarioChoice) => {
    soundManager.playPop();
    setSelectedChoice(choice);
    onChoiceSelected(choice);
    if (choice.isCorrect) {
      soundManager.playSuccess();
      setShowMentorOverlay(false);
    } else {
      soundManager.playAlert();
      setShowMentorOverlay(true);
    }
  };

  const handleNext = () => {
    soundManager.playSwoosh();
    setSelectedChoice(null);
    setShowMentorOverlay(false);
    onNextStep();
  };

  const handleHotspotClick = (hotspot: InspectionHotspot) => {
    soundManager.playAlert();
    setActiveHotspot(hotspot);
    if (!discoveredHotspotIds.includes(hotspot.id)) {
      setDiscoveredHotspotIds((prev) => [...prev, hotspot.id]);
    }
  };

  const handleToggleAutoNarrate = () => {
    const nextVal = !autoNarrate;
    setAutoNarrate(nextVal);
    ttsService.setAutoNarrate(nextVal);
    if (!nextVal) {
      ttsService.stop();
    }
  };

  const handleNarrateFullScene = () => {
    if (ttsService.isSpeaking()) {
      ttsService.stop();
      return;
    }
    const allDialogues: { id: string; character: CharacterId; text: string }[] = [];
    step.comicPanels.forEach((panel) => {
      panel.dialogues.forEach((dlg) => {
        allDialogues.push({
          id: dlg.id,
          character: dlg.character,
          text: dlg.text,
        });
      });
    });
    if (allDialogues.length > 0) {
      ttsService.speakPanelSequence(`step-${step.id}`, allDialogues);
    }
  };

  const handleSpeakDialogue = (dlgId: string, text: string, charId: CharacterId) => {
    const speakId = `dlg-${dlgId}`;
    if (activeSpeakingId === speakId) {
      ttsService.stop();
    } else {
      ttsService.speak(speakId, text, charId);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Chapter Title Banner */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-yellow-400 border-3 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_#000] flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <span className="bg-black text-yellow-300 font-black text-xs px-2.5 py-1 rounded border border-black uppercase tracking-wider">
            {chapter.title}
          </span>
          <h2 className="text-2xl font-black text-black mt-1">{chapter.subtitle}</h2>
          <p className="text-xs font-bold text-gray-800 mt-1">{step.title}</p>
        </div>

        {/* TTS Narration Controls Bar */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Narrate Scene Button */}
          <button
            onClick={handleNarrateFullScene}
            className={`text-xs font-black px-3 py-1.5 rounded-xl border-2 border-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-transform hover:scale-105 ${
              ttsService.isSpeaking()
                ? 'bg-rose-500 text-white animate-pulse'
                : 'bg-cyan-300 hover:bg-cyan-400 text-black'
            }`}
          >
            {ttsService.isSpeaking() ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>STOP NARRATION</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>NARRATE SCENE</span>
              </>
            )}
          </button>

          {/* Auto-Narrate Toggle */}
          <button
            onClick={handleToggleAutoNarrate}
            className={`text-xs font-black px-3 py-1.5 rounded-xl border-2 border-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-transform hover:scale-105 ${
              autoNarrate
                ? 'bg-emerald-400 text-black'
                : 'bg-white hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Mic className="w-3.5 h-3.5 text-black" />
            <span>AUTO-READ: {autoNarrate ? 'ON' : 'OFF'}</span>
          </button>

          <span className="text-xs font-black bg-white px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
            Step {currentStepIndex + 1} of {chapter.steps.length}
          </span>
        </div>
      </motion.div>

      {/* Animate Step Transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`step-${step.id}`}
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: -20 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="space-y-6"
        >
          {/* Comic Panels Container */}
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            {step.comicPanels.map((panel, panelIdx) => (
              <motion.div
                key={panelIdx}
                initial={{ opacity: 0, scale: 0.9, y: 30, rotate: panelIdx % 2 === 0 ? -0.5 : 0.5 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22, delay: panelIdx * 0.12 }}
                className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000] relative overflow-hidden space-y-4"
              >
                {/* Halftone Top Stripe */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-500 via-yellow-400 to-cyan-400 border-b border-black"></div>

                {/* Interactive Privacy Inspection Hotspots Banner & Pins */}
                {panelIdx === 0 && stepHotspots.length > 0 && (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-purple-900 text-yellow-300 p-3 rounded-2xl border-3 border-black flex flex-wrap items-center justify-between gap-3 shadow-[4px_4px_0px_0px_#000] mt-1"
                  >
                    <div className="flex items-center gap-2 text-xs font-black">
                      <div className="bg-yellow-300 text-black p-1.5 rounded-lg border border-black -skew-x-6">
                        <Search className="w-4 h-4 text-black animate-pulse" />
                      </div>
                      <div>
                        <span className="block text-yellow-300 text-[10px] uppercase font-extrabold tracking-wider">
                          PRIVACY SCENE INSPECTION MODE
                        </span>
                        <span className="text-white text-xs font-black">
                          Investigate {stepHotspots.length} hidden PII compliance hotspot{stepHotspots.length > 1 ? 's' : ''} in this scene!
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {stepHotspots.map((hs) => {
                        const isDiscovered = discoveredHotspotIds.includes(hs.id);
                        return (
                          <motion.button
                            key={hs.id}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.92 }}
                            onClick={() => handleHotspotClick(hs)}
                            className={`text-xs font-black px-3 py-1.5 rounded-xl border-2 border-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_#000] ${
                              isDiscovered
                                ? 'bg-emerald-400 text-black'
                                : 'bg-yellow-300 hover:bg-yellow-400 text-black animate-bounce'
                            }`}
                          >
                            <ShieldAlert className="w-3.5 h-3.5 text-black" />
                            <span>🔍 INSPECT: {hs.label}</span>
                            {isDiscovered ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                            ) : (
                              <span className="bg-black text-yellow-300 text-[9px] px-1 rounded font-black">
                                +{hs.xpBonus} XP
                              </span>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                <div className="space-y-6 mt-2">
                  {panel.dialogues.map((dlg, dlgIdx) => {
                    const speakKey = `step-${step.id}-${dlg.id}`;
                    const isCurrentlySpoken = activeSpeakingId === speakKey || activeSpeakingId === `dlg-${dlg.id}`;

                    return (
                      <motion.div
                        key={dlg.id}
                        initial={{ opacity: 0, x: -25, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 350, damping: 25, delay: panelIdx * 0.1 + dlgIdx * 0.08 }}
                        className="flex flex-col sm:flex-row items-start gap-4 p-2"
                      >
                        {/* Avatar with Thought Bubble Hover Wrapper */}
                        <div
                          className="relative group cursor-pointer flex-shrink-0"
                          onMouseEnter={() => {
                            if (hoveredCharacterDlgId !== dlg.id) {
                              soundManager.playPop();
                              setHoveredCharacterDlgId(dlg.id);
                            }
                          }}
                          onMouseLeave={() => setHoveredCharacterDlgId(null)}
                          onClick={() => {
                            soundManager.playPop();
                            setHoveredCharacterDlgId((prev) => (prev === dlg.id ? null : dlg.id));
                          }}
                          title="Hover or click to reveal character's inner thought!"
                        >
                          <CharacterAvatar
                            character={dlg.character}
                            emotion={dlg.emotion || 'normal'}
                            size="md"
                            showName={true}
                          />

                          {/* Hover Thought Indicator Badge */}
                          <div className="absolute -top-1 -right-1 bg-sky-300 text-black text-[9px] font-black px-1.5 py-0.5 rounded-full border border-black shadow-[1px_1px_0px_0px_#000] flex items-center gap-0.5 transition-transform group-hover:scale-110">
                            <span className="animate-pulse">💭</span>
                            <span className="hidden group-hover:inline text-[8px] uppercase font-extrabold">Thought</span>
                          </div>

                          <ThoughtBubble
                            character={dlg.character}
                            monologue={getCharacterMonologue(dlg.character, step.id, dlg.text)}
                            isVisible={hoveredCharacterDlgId === dlg.id}
                            position="top"
                          />
                        </div>

                        {/* Speech Bubble */}
                        <div className="flex-1 relative">
                          {dlg.caption && (
                            <span className="inline-block bg-yellow-300 text-black text-[11px] font-black uppercase px-2 py-0.5 border border-black mb-1.5 shadow-[2px_2px_0px_0px_#000]">
                              📍 {dlg.caption}
                            </span>
                          )}
                          <div
                            className={`bg-amber-50/90 border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_#000] relative transition-all ${
                              isCurrentlySpoken
                                ? 'ring-4 ring-yellow-400 bg-yellow-100 scale-[1.01]'
                                : ''
                            }`}
                          >
                            {/* Triangular bubble tail */}
                            <div className="hidden sm:block absolute -left-3 top-5 w-0 h-0 border-t-8 border-t-transparent border-r-12 border-r-black border-b-8 border-b-transparent"></div>

                            {/* Dialogue text + TTS trigger button */}
                            <div className="flex items-start justify-between gap-3">
                              <p className="text-base font-extrabold text-black leading-relaxed flex-1">
                                "<RichComicText text={dlg.text} />"
                              </p>

                              <button
                                onClick={() => handleSpeakDialogue(dlg.id, dlg.text, dlg.character)}
                                title="Read Dialogue Aloud"
                                className={`p-1.5 rounded-lg border border-black cursor-pointer shadow-[1px_1px_0px_0px_#000] transition-transform hover:scale-110 flex-shrink-0 ${
                                  isCurrentlySpoken
                                    ? 'bg-yellow-400 text-black animate-bounce'
                                    : 'bg-white hover:bg-gray-100 text-black'
                                }`}
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Minigame Render if applicable */}
          {step.minigameType && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="mt-6"
            >
              {step.minigameType === 'pii_classifier' && <PiiClassifier onComplete={onMinigameCompleted} />}
              {step.minigameType === 'dark_pattern' && <DarkPatternInspector onComplete={onMinigameCompleted} />}
              {step.minigameType === 'data_purge' && <DataPurgeGame onComplete={onMinigameCompleted} />}
              {step.minigameType === 'access_matrix' && <AccessControlMatrix onComplete={onMinigameCompleted} />}
              {step.minigameType === 'incident_simulator' && <IncidentSimulator onComplete={onMinigameCompleted} />}
              {step.minigameType === 'pia_workbench' && <PiaWorkbench onComplete={onMinigameCompleted} />}
              {step.minigameType === 'audit_inspector' && <AuditInspector onComplete={onMinigameCompleted} />}
            </motion.div>
          )}

          {/* Scenario Question & Choice Options */}
          {step.question && step.choices && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.25 }}
              className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000] space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-black/10 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-500 fill-yellow-400 flex-shrink-0" />
                  <h3 className="text-lg font-black text-black">
                    <RichComicText text={step.question} />
                  </h3>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    soundManager.playPop();
                    setShowPeerReviewModal(true);
                  }}
                  className="bg-purple-900 hover:bg-purple-950 text-yellow-300 font-black text-xs px-3.5 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-2 cursor-pointer self-start sm:self-auto flex-shrink-0"
                  title="View how peer auditors answered this scenario"
                >
                  <Users className="w-4 h-4 text-yellow-300 animate-pulse" />
                  <span>PEER BENCHMARK & TRAPS</span>
                </motion.button>
              </div>

              <div className="space-y-3">
                {step.choices.map((choice, choiceIdx) => {
                  const isSelected = selectedChoice?.id === choice.id;

                  return (
                    <motion.button
                      key={choice.id}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + choiceIdx * 0.08 }}
                      whileHover={{ scale: 1.015, x: 4 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => handleChoiceClick(choice)}
                      className={`w-full text-left p-4 rounded-xl border-3 border-black transition-all cursor-pointer shadow-[3px_3px_0px_0px_#000] ${
                        isSelected
                          ? choice.isCorrect
                            ? 'bg-emerald-100 border-emerald-600 ring-2 ring-emerald-500'
                            : 'bg-red-100 border-red-600 ring-2 ring-red-500'
                          : 'bg-yellow-50 hover:bg-yellow-100 text-black'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-black text-xs bg-black text-white px-2 py-1 rounded border border-black uppercase mt-0.5">
                          {choice.clauseReference}
                        </span>
                        <p className="font-extrabold text-sm text-black flex-1 leading-snug">
                          <RichComicText text={choice.text} />
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Feedback & Consequence Explanation */}
              <AnimatePresence>
                {selectedChoice && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.88, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                    className={`p-5 rounded-xl border-3 border-black space-y-3 ${
                      selectedChoice.isCorrect ? 'bg-emerald-100' : 'bg-red-100'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-black text-base">
                      {selectedChoice.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                          <span className="text-emerald-900">CORRECT COMPLIANCE STRATEGY! (+{selectedChoice.scoreImpact} pts)</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-6 h-6 text-red-700" />
                          <span className="text-red-900">NON-CONFORMITY RISK!</span>
                        </>
                      )}
                    </div>

                    <p className="text-sm font-bold text-black">
                      <RichComicText text={selectedChoice.explanation} />
                    </p>

                    {/* Button to summon Privacy Mentor if closed */}
                    {!selectedChoice.isCorrect && !showMentorOverlay && (
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          soundManager.playPop();
                          setShowMentorOverlay(true);
                        }}
                        className="bg-yellow-300 hover:bg-yellow-400 text-black font-black text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-2 cursor-pointer mt-2"
                      >
                        <Sparkles className="w-4 h-4 text-purple-900" />
                        <span>💡 ASK PRIVACY MENTOR LEXI FOR ISO GUIDANCE</span>
                      </motion.button>
                    )}

                    {/* Reaction Dialogues */}
                    {selectedChoice.reactionDialogue && (
                      <div className="mt-3 pt-3 border-t border-black space-y-2">
                        {selectedChoice.reactionDialogue.map((rd) => (
                          <motion.div
                            key={rd.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 relative"
                          >
                            <div
                              className="relative cursor-pointer group flex-shrink-0"
                              onMouseEnter={() => {
                                if (hoveredCharacterDlgId !== rd.id) {
                                  soundManager.playPop();
                                  setHoveredCharacterDlgId(rd.id);
                                }
                              }}
                              onMouseLeave={() => setHoveredCharacterDlgId(null)}
                              onClick={() => {
                                soundManager.playPop();
                                setHoveredCharacterDlgId((prev) => (prev === rd.id ? null : rd.id));
                              }}
                              title="Hover or click to reveal character's inner thought!"
                            >
                              <CharacterAvatar character={rd.character} emotion={rd.emotion} size="sm" showName={false} />
                              
                              <ThoughtBubble
                                character={rd.character}
                                monologue={getCharacterMonologue(rd.character, step.id, rd.text)}
                                isVisible={hoveredCharacterDlgId === rd.id}
                                position="top"
                              />
                            </div>
                            <p className="text-xs font-black text-black bg-white p-2.5 rounded-lg border border-black shadow-[2px_2px_0px_0px_#000] flex-1">
                              "<RichComicText text={rd.text} />"
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Footer Navigation Buttons */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          disabled={currentStepIndex === 0}
          onClick={onPreviousStep}
          className={`px-5 py-3 rounded-xl font-black text-sm border-2 border-black shadow-[3px_3px_0px_0px_#000] ${
            currentStepIndex === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-white hover:bg-gray-100 text-black cursor-pointer'
          }`}
        >
          ← PREVIOUS STEP
        </button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNext}
          className="bg-black hover:bg-gray-800 text-white font-black px-7 py-3.5 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_#FFE600] cursor-pointer flex items-center gap-2"
        >
          <span>{currentStepIndex < chapter.steps.length - 1 ? 'NEXT STEP' : 'COMPLETE CHAPTER'}</span>
          <StepForward className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Privacy Inspection Hotspot Modal */}
      {activeHotspot && (
        <PrivacyInspectionModal
          hotspot={activeHotspot}
          onClose={() => setActiveHotspot(null)}
          onRewardXp={onRewardXp}
        />
      )}

      {/* Privacy Mentor Persona Overlay */}
      {selectedChoice && !selectedChoice.isCorrect && showMentorOverlay && (
        <PrivacyMentorOverlay
          choice={selectedChoice}
          question={step.question}
          stepTitle={step.title}
          onClose={() => setShowMentorOverlay(false)}
          onRetry={() => {
            setSelectedChoice(null);
            setShowMentorOverlay(false);
          }}
        />
      )}

      {/* Peer Review & Decision Benchmark Modal */}
      {showPeerReviewModal && (
        <PeerReviewModal
          stepId={step.id}
          stepTitle={step.title}
          choices={step.choices || []}
          selectedChoice={selectedChoice}
          onClose={() => setShowPeerReviewModal(false)}
        />
      )}
    </div>
  );
};
