import Markdown from 'react-markdown';
import React, { useState, useEffect, useRef } from 'react';
import { Zap, Activity, DollarSign, GraduationCap, FileText, Users, AlertTriangle, Briefcase, Tag } from 'lucide-react';
import { GameState, TurnResponse, GameChoice } from './types';
import { motion, AnimatePresence } from 'motion/react';

const INITIAL_STATE: GameState = {
  energy: 100,
  stress: 0,
  budget: 500,
  gpa: 50,
  cvScore: 0,
  networking: 0,
  turn: 1,
  phase: 1,
  timeLabel: "Day 1",
  playerName: "",
  playerMajor: ""
};

export default function App() {
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [playerMajor, setPlayerMajor] = useState('');
  
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [history, setHistory] = useState<{ text: string, turn: number, isBurnout?: boolean }[]>([]);
  const [currentOptions, setCurrentOptions] = useState<GameChoice[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');

  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, currentOptions]);

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSetupComplete(true);
    const startingState = { ...INITIAL_STATE, playerName, playerMajor, networking: gameState.networking || 0 };
    setGameState(startingState);
    await startGame(startingState);
  };

  const handleRestart = () => {
    const legacyBonus = Math.floor((gameState.networking || 0) * 0.1);
    setGameState({ ...INITIAL_STATE, networking: legacyBonus });
    setHistory([]);
    setCurrentOptions([]);
    setPlayerName('');
    setPlayerMajor('');
    setIsSetupComplete(false);
  };

  const startGame = async (startingState: GameState = gameState) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isInitial: true,
          playerProfile: { name: startingState.playerName, major: startingState.playerMajor },
          currentState: startingState,
          history: []
        })
      });
      const data: TurnResponse = await response.json();
      if (!response.ok) throw new Error(data.narrative || "Failed to start");
      
      setHistory([{ text: data.narrative, turn: startingState.turn }]);
      setCurrentOptions(data.choices);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // useEffect(() => {
  //   startGame();
  // }, []);

  const handleTextInputSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || !textInput.trim()) return;
    setIsLoading(true);
    setError(null);
    const answer = textInput.trim();
    setTextInput('');

    try {
      const userChoiceLog = `> You answered: ${answer}`;
      setHistory(prev => [...prev, { text: userChoiceLog, turn: gameState.turn }]);

      const response = await fetch('/api/turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lastChoice: answer,
          currentState: gameState,
          history: history.slice(-5).map(h => h.text)
        })
      });

      const data: TurnResponse = await response.json();
      if (!response.ok) throw new Error(data.narrative || "Failed to fetch turn");
      
      applyTurnResponse(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const applyTurnResponse = async (data: TurnResponse) => {
    // Apply stat changes
    let nextState = { ...gameState, turn: gameState.turn + 1 };
    let maxEnergy = 100;
    if (nextState.traits && nextState.traits.includes("The Gridiron Veteran")) {
      maxEnergy += 10;
    }
    if (nextState.acceptedAging && !nextState.hasPersonalTrainer && !nextState.reliesOnCaffeine) {
      maxEnergy = 80;
    }
    if (nextState.hasTennisClubMembership || nextState.declinedTennisClub) {
      maxEnergy += 5;
    }
    if (nextState.hasFastFoodDiet) {
      maxEnergy -= 10;
    }
    
    if (nextState.sufferingInsomnia) {
      if ((nextState.stress || 0) < 50) {
        nextState.sufferingInsomnia = false;
      } else {
        maxEnergy = Math.min(maxEnergy, 40);
      }
    }
    if (nextState.oscpFailPenaltyTurnsLeft && nextState.oscpFailPenaltyTurnsLeft > 0) {
      maxEnergy = 80;
      nextState.oscpFailPenaltyTurnsLeft -= 1;
    }
    if (nextState.hasSocialEngineeringCourse) {
      nextState.corporateInfluence = Math.min(100, (nextState.corporateInfluence || 0) + 1);
    }
    
    if (nextState.hasPersonalTrainer) {
      nextState.budget = Math.max(0, (nextState.budget || 0) - 300);
      nextState.stress = Math.max(0, (nextState.stress || 0) - 10);
    }
    if (nextState.hasTennisClubMembership) {
      nextState.budget = Math.max(0, (nextState.budget || 0) - 500);
      nextState.networking = Math.min(100, (nextState.networking || 0) + 15);
    }
    if (nextState.hasHealthyDiet) {
      nextState.budget = Math.max(0, (nextState.budget || 0) - 150);
      nextState.energy = Math.max(0, (nextState.energy || 0) - 10);
    }
    if (nextState.hasMealPrepService) {
      nextState.budget = Math.max(0, (nextState.budget || 0) - 400);
    }
    if (nextState.tookCheckupMedication) {
      nextState.budget = Math.max(0, (nextState.budget || 0) - 50);
    }
    if (nextState.hasCorporateTherapist) {
      nextState.budget = Math.max(0, (nextState.budget || 0) - 400);
      nextState.energy = Math.max(0, (nextState.energy || 0) - 10);
      if ((nextState.stress || 0) > 75) {
        nextState.stress = 75;
      }
    }
    
    // Note: Blue light glasses cost -250 one time, which can be handled by LLM response giving a -250 budget in statChanges.
    // So we don't necessarily need to drain -250 continuously here.

    if (nextState.publicSpeakingTurnsLeft && nextState.publicSpeakingTurnsLeft > 0) {
      nextState.energy = Math.max(0, (nextState.energy || 0) - 25);
      nextState.publicSpeakingTurnsLeft -= 1;
      if (nextState.publicSpeakingTurnsLeft === 0) {
        nextState.networking = Math.min(100, (nextState.networking || 0) + 30);
        nextState.hasPublicSpeakingSkill = true;
      }
    }

    if (nextState.learningGermanTurnsLeft && nextState.learningGermanTurnsLeft > 0) {
      nextState.learningGermanTurnsLeft -= 1;
      nextState.budget = Math.max(0, (nextState.budget || 0) - 500);
      nextState.energy = Math.max(0, (nextState.energy || 0) - 30);
      if (nextState.learningGermanTurnsLeft === 0) {
        nextState.hasFluentGerman = true;
      }
    }
    if (nextState.healingBackTurnsLeft && nextState.healingBackTurnsLeft > 0) {
      nextState.healingBackTurnsLeft -= 1;
    }
    if (nextState.ignoringBackPainTurnsLeft && nextState.ignoringBackPainTurnsLeft > 0) {
      nextState.ignoringBackPainTurnsLeft -= 1;
    }
    if (nextState.fluRecoveryTurnsLeft && nextState.fluRecoveryTurnsLeft > 0) {
      nextState.fluRecoveryTurnsLeft -= 1;
      nextState.energy = 0; // force rest
    }

    let energyChange = data.statChanges.energy;
    if (energyChange < 0 && nextState.ignoringBackPainTurnsLeft && nextState.ignoringBackPainTurnsLeft > 0) {
      energyChange *= 2;
    }
    nextState.energy = Math.max(0, Math.min(maxEnergy, nextState.energy + energyChange));
    nextState.stress = Math.max(0, Math.min(100, nextState.stress + data.statChanges.stress));

    if (nextState.stress > 85) {
      nextState.consecutiveHighStressTurns = (nextState.consecutiveHighStressTurns || 0) + 1;
    } else {
      nextState.consecutiveHighStressTurns = 0;
    }

    nextState.budget += data.statChanges.budget;
    nextState.gpa = Math.max(0, Math.min(100, nextState.gpa + data.statChanges.gpa));
    nextState.cvScore = Math.max(0, nextState.cvScore + data.statChanges.cvScore);
    nextState.networking = Math.max(0, nextState.networking + data.statChanges.networking);
    
    if (data.statChanges.corporateInfluence !== undefined) {
      if (nextState.corporateInfluence === undefined) {
        nextState.corporateInfluence = data.statChanges.corporateInfluence;
      } else {
        nextState.corporateInfluence = Math.max(0, Math.min(100, nextState.corporateInfluence + data.statChanges.corporateInfluence));
      }
    }
    
    if (data.statChanges.investmentPortfolio !== undefined) {
      if (nextState.investmentPortfolio === undefined) {
        nextState.investmentPortfolio = data.statChanges.investmentPortfolio;
      } else {
        nextState.investmentPortfolio = Math.max(0, nextState.investmentPortfolio + data.statChanges.investmentPortfolio);
      }
    }
    
    if (data.statChanges.isAngelInvestor !== undefined) {
      nextState.isAngelInvestor = data.statChanges.isAngelInvestor;
    }
    
    if (data.statChanges.ownsVehicle !== undefined) {
      nextState.ownsVehicle = data.statChanges.ownsVehicle;
    }
    
    if (data.statChanges.hasActiveSideProject !== undefined) {
      nextState.hasActiveSideProject = data.statChanges.hasActiveSideProject;
    }

    if (data.statChanges.ownsHouse !== undefined) {
      nextState.ownsHouse = data.statChanges.ownsHouse;
    }
    if (data.statChanges.hasActiveSideProject !== undefined) nextState.hasActiveSideProject = data.statChanges.hasActiveSideProject;
    if (data.statChanges.isActiveFootballCoach !== undefined) nextState.isActiveFootballCoach = data.statChanges.isActiveFootballCoach;
    if (data.statChanges.isMarried !== undefined) nextState.isMarried = data.statChanges.isMarried;
    if (data.statChanges.isCloudExpert !== undefined) nextState.isCloudExpert = data.statChanges.isCloudExpert;
    if (data.statChanges.hasExecutivePresence !== undefined) nextState.hasExecutivePresence = data.statChanges.hasExecutivePresence;
    if (data.statChanges.executivePresenceCapped !== undefined) nextState.executivePresenceCapped = data.statChanges.executivePresenceCapped;
    if (data.statChanges.hasOscp !== undefined) nextState.hasOscp = data.statChanges.hasOscp;
    if (data.statChanges.oscpFailPenaltyTurnsLeft !== undefined) nextState.oscpFailPenaltyTurnsLeft = data.statChanges.oscpFailPenaltyTurnsLeft;
    if (data.statChanges.hasFluentGerman !== undefined) nextState.hasFluentGerman = data.statChanges.hasFluentGerman;
    if (data.statChanges.reliesOnEnglish !== undefined) nextState.reliesOnEnglish = data.statChanges.reliesOnEnglish;
    if (data.statChanges.hasAiMasterclass !== undefined) nextState.hasAiMasterclass = data.statChanges.hasAiMasterclass;
    if (data.statChanges.ignoredAi !== undefined) nextState.ignoredAi = data.statChanges.ignoredAi;
    if (data.statChanges.retakingExam !== undefined) nextState.retakingExam = data.statChanges.retakingExam;
    if (data.statChanges.gaveUpOnExam !== undefined) nextState.gaveUpOnExam = data.statChanges.gaveUpOnExam;
    if (data.statChanges.disputedExam !== undefined) nextState.disputedExam = data.statChanges.disputedExam;
    if (data.statChanges.hasExecutiveMba !== undefined) nextState.hasExecutiveMba = data.statChanges.hasExecutiveMba;
    if (data.statChanges.mbaLockInYears !== undefined) nextState.mbaLockInYears = data.statChanges.mbaLockInYears;
    if (data.statChanges.debt !== undefined) nextState.debt = data.statChanges.debt;
    if (data.statChanges.hasSocialEngineeringCourse !== undefined) nextState.hasSocialEngineeringCourse = data.statChanges.hasSocialEngineeringCourse;
    if (data.statChanges.ignoredSocialEngineering !== undefined) nextState.ignoredSocialEngineering = data.statChanges.ignoredSocialEngineering;
    if (data.statChanges.hasPublicSpeakingSkill !== undefined) nextState.hasPublicSpeakingSkill = data.statChanges.hasPublicSpeakingSkill;
    if (data.statChanges.publicSpeakingTurnsLeft !== undefined) nextState.publicSpeakingTurnsLeft = data.statChanges.publicSpeakingTurnsLeft;
    if (data.statChanges.attendedPublicSpeakingWithoutSpeaking !== undefined) nextState.attendedPublicSpeakingWithoutSpeaking = data.statChanges.attendedPublicSpeakingWithoutSpeaking;
    if (data.statChanges.acceptedAging !== undefined) nextState.acceptedAging = data.statChanges.acceptedAging;
    if (data.statChanges.hasPersonalTrainer !== undefined) nextState.hasPersonalTrainer = data.statChanges.hasPersonalTrainer;
    if (data.statChanges.reliesOnCaffeine !== undefined) nextState.reliesOnCaffeine = data.statChanges.reliesOnCaffeine;
    if (data.statChanges.healingBackTurnsLeft !== undefined) nextState.healingBackTurnsLeft = data.statChanges.healingBackTurnsLeft;
    if (data.statChanges.ignoringBackPainTurnsLeft !== undefined) nextState.ignoringBackPainTurnsLeft = data.statChanges.ignoringBackPainTurnsLeft;
    if (data.statChanges.hasTennisClubMembership !== undefined) nextState.hasTennisClubMembership = data.statChanges.hasTennisClubMembership;
    if (data.statChanges.declinedTennisClub !== undefined) nextState.declinedTennisClub = data.statChanges.declinedTennisClub;
    if (data.statChanges.hasSleepingMedication !== undefined) nextState.hasSleepingMedication = data.statChanges.hasSleepingMedication;
    if (data.statChanges.hasDigitalDetox !== undefined) nextState.hasDigitalDetox = data.statChanges.hasDigitalDetox;
    if (data.statChanges.sufferingInsomnia !== undefined) nextState.sufferingInsomnia = data.statChanges.sufferingInsomnia;
    if (data.statChanges.fluRecoveryTurnsLeft !== undefined) nextState.fluRecoveryTurnsLeft = data.statChanges.fluRecoveryTurnsLeft;
    if (data.statChanges.calledInSick !== undefined) nextState.calledInSick = data.statChanges.calledInSick;
    if (data.statChanges.pushedThroughFlu !== undefined) nextState.pushedThroughFlu = data.statChanges.pushedThroughFlu;
    if (data.statChanges.delegatedProposal !== undefined) nextState.delegatedProposal = data.statChanges.delegatedProposal;
    if (data.statChanges.hasHealthyDiet !== undefined) nextState.hasHealthyDiet = data.statChanges.hasHealthyDiet;
    if (data.statChanges.hasFastFoodDiet !== undefined) nextState.hasFastFoodDiet = data.statChanges.hasFastFoodDiet;
    if (data.statChanges.hasMealPrepService !== undefined) nextState.hasMealPrepService = data.statChanges.hasMealPrepService;
    if (data.statChanges.hasBlueLightGlasses !== undefined) nextState.hasBlueLightGlasses = data.statChanges.hasBlueLightGlasses;
    if (data.statChanges.tookDayOffForMigraine !== undefined) nextState.tookDayOffForMigraine = data.statChanges.tookDayOffForMigraine;
    if (data.statChanges.workedThroughMigraine !== undefined) nextState.workedThroughMigraine = data.statChanges.workedThroughMigraine;
    if (data.statChanges.playedAmateurFootball !== undefined) nextState.playedAmateurFootball = data.statChanges.playedAmateurFootball;
    if (data.statChanges.coachedAmateurFootball !== undefined) nextState.coachedAmateurFootball = data.statChanges.coachedAmateurFootball;
    if (data.statChanges.declinedAmateurFootball !== undefined) nextState.declinedAmateurFootball = data.statChanges.declinedAmateurFootball;
    if (data.statChanges.tookCheckupMedication !== undefined) nextState.tookCheckupMedication = data.statChanges.tookCheckupMedication;
    if (data.statChanges.demandedFewerHours !== undefined) nextState.demandedFewerHours = data.statChanges.demandedFewerHours;
    if (data.statChanges.ignoredDoctor !== undefined) nextState.ignoredDoctor = data.statChanges.ignoredDoctor;
    if (data.statChanges.hasCorporateTherapist !== undefined) nextState.hasCorporateTherapist = data.statChanges.hasCorporateTherapist;
    if (data.statChanges.boughtSelfHelpBook !== undefined) nextState.boughtSelfHelpBook = data.statChanges.boughtSelfHelpBook;
    if (data.statChanges.refusedTherapy !== undefined) nextState.refusedTherapy = data.statChanges.refusedTherapy;
    if (data.statChanges.learningGermanTurnsLeft !== undefined) nextState.learningGermanTurnsLeft = data.statChanges.learningGermanTurnsLeft;


    if (data.statChanges.phase) nextState.phase = data.statChanges.phase;
    if (data.statChanges.timeLabel) nextState.timeLabel = data.statChanges.timeLabel;
    if ((data as any).triggerPhase2StartFlag) nextState.phase2StartTriggered = true;
    if ((data as any).triggerIsoAuditFlag) nextState.isoAuditTriggered = true;
    if ((data as any).triggerIsoAuditFollowUpFlag) nextState.isoAuditFollowUpTriggered = true;
    if ((data as any).triggerSaasIdeaFlag) nextState.saasIdeaTriggered = true;
    if ((data as any).triggerCommuteStressFlag) nextState.commuteStressTriggered = true;
    if ((data as any).triggerWeekendManagerFavorFlag) nextState.weekendManagerFavorTriggered = true;
    if ((data as any).triggerPerfReviewFlag) nextState.perfReviewTriggered = true;
    if ((data as any).triggerRivalFirmRecruiterFlag) nextState.rivalFirmRecruiterTriggered = true;
    if ((data as any).triggerPromotionOfferFlag) nextState.promotionOfferTriggered = true;
    if ((data as any).triggerLayoffRumorsFlag) nextState.layoffRumorsTriggered = true;
    if ((data as any).triggerRoadTripVacationFlag) nextState.roadTripVacationTriggered = true;
    if ((data as any).triggerFreelanceClientOfferFlag) nextState.freelanceClientOfferTriggered = true;
    if ((data as any).triggerVendorSecurityAssessmentFlag) nextState.vendorSecurityAssessmentTriggered = true;
    if ((data as any).triggerHackathonFlag) nextState.hackathonTriggered = true;
    if ((data as any).triggerLazyPartnerFlag) nextState.lazyPartnerTriggered = true;
    if ((data as any).triggerOpenSourceFlag) nextState.openSourceTriggered = true;
    if ((data as any).triggerLaptopCrashFlag) nextState.laptopCrashTriggered = true;
    if ((data as any).triggerAlumniMixerFlag) nextState.alumniMixerTriggered = true;
    if ((data as any).triggerBurnoutFlag) nextState.burnoutTriggered = true;
    if ((data as any).triggerWeekendGetawayFlag) nextState.weekendGetawayTriggered = true;
    if ((data as any).triggerUnpaidInternshipFlag) nextState.unpaidInternshipTriggered = true;
    if ((data as any).triggerTutoringFlag) nextState.tutoringTriggered = true;
    if ((data as any).triggerResearchAssistantFlag) nextState.researchAssistantTriggered = true;
    if ((data as any).triggerFinalsWeekFlag) nextState.finalsWeekTriggered = true;
    if ((data as any).triggerGrcInterviewFlag) nextState.grcInterviewTriggered = true;
    if ((data as any).triggerGrcManagerInterviewFlag) nextState.grcManagerInterviewTriggered = true;
    if ((data as any).triggerArchitectInterviewFlag) nextState.architectInterviewTriggered = true;
    if ((data as any).triggerComplianceOfficerInterviewFlag) nextState.complianceOfficerInterviewTriggered = true;
    if ((data as any).triggerHrFinalInterviewFlag) nextState.hrFinalInterviewTriggered = true;
    if ((data as any).triggerHrWeaknessInterviewFlag) nextState.hrWeaknessInterviewTriggered = true;
    if ((data as any).triggerStartupInterviewFlag) nextState.startupInterviewTriggered = true;
    if ((data as any).triggerDirectorInterviewFlag) nextState.directorInterviewTriggered = true;
    if ((data as any).triggerPerformanceReviewFlag) nextState.performanceReviewTriggered = true;
    if ((data as any).triggerResignCounterOfferFlag) nextState.resignCounterOfferTriggered = true;
    if ((data as any).triggerLegalCatastropheFlag) nextState.legalCatastropheTriggered = true;
    if ((data as any).triggerBankruptcyFlag) nextState.bankruptcyTriggered = true;
    if ((data as any).triggerBlacklistedFlag) nextState.blacklistedTriggered = true;
    if ((data as any).triggerVictoryTheExitFlag) nextState.victoryTheExitTriggered = true;
    if ((data as any).triggerVictoryPeacefulRetirementFlag) nextState.victoryPeacefulRetirementTriggered = true;
    if ((data as any).triggerVictoryConsultingKingFlag) nextState.victoryConsultingKingTriggered = true;
    if ((data as any).triggerVictoryNewLeashOnLifeFlag) nextState.victoryNewLeashOnLifeTriggered = true;
    if ((data as any).triggerVictoryTheProfessorFlag) nextState.victoryTheProfessorTriggered = true;
    if ((data as any).triggerProfessorshipOfferFlag) nextState.professorshipOfferTriggered = true;
    if ((data as any).triggerTier1InterviewFlag) nextState.tier1InterviewTriggered = true;
    if ((data as any).triggerBig4InterviewFlag) nextState.big4InterviewTriggered = true;
    if ((data as any).triggerMidTierOfferFlag) nextState.midTierOfferTriggered = true;
    if ((data as any).triggerFreelanceOfferFlag) nextState.freelanceOfferTriggered = true;
    if ((data as any).triggerJoblessWeek6Flag) nextState.joblessWeek6Triggered = true;
    if ((data as any).triggerStartupEquityFlag) nextState.startupEquityTriggered = true;
    if ((data as any).triggerRelocationOfferFlag) nextState.relocationOfferTriggered = true;
    if ((data as any).triggerTechnicalInterviewFlag) nextState.technicalInterviewTriggered = true;
    if ((data as any).triggerJobOfferAcceptedFlag) nextState.jobOfferAcceptedTriggered = true;
    if ((data as any).triggerPhase3StartFlag) nextState.phase3StartTriggered = true;
    if ((data as any).triggerFirstMonthAtCompanyFlag) nextState.firstMonthAtCompanyTriggered = true;
    if ((data as any).triggerStolenCreditFlag) nextState.stolenCreditTriggered = true;
    if ((data as any).triggerServerDownFlag) nextState.serverDownTriggered = true;
    if ((data as any).triggerBlogLmsFlag) nextState.blogLmsTriggered = true;
    if ((data as any).triggerBlogLmsApprovedFlag) nextState.blogLmsApproved = true;
    if ((data as any).triggerBlogLmsLaunchFlag) nextState.blogLmsLaunchTriggered = true;
    if ((data as any).triggerFinnishWinterFlag) nextState.finnishWinterTriggered = true;
    if ((data as any).triggerSickDogFlag) nextState.sickDogTriggered = true;
    if ((data as any).triggerGithubLeakFlag) nextState.githubLeakTriggered = true;
    if ((data as any).triggerDirectorPromotionFlag) nextState.directorPromotionTriggered = true;
    if ((data as any).triggerNewVpOperationsFlag) nextState.newVpOperationsTriggered = true;
    if ((data as any).triggerAether365PrototypeFlag) nextState.aether365PrototypeTriggered = true;
    if ((data as any).triggerCompanyAcquisitionFlag) nextState.companyAcquisitionTriggered = true;
    if ((data as any).triggerKeynoteSpeakerFlag) nextState.keynoteSpeakerTriggered = true;
    if ((data as any).triggerSabbaticalBurnoutFlag) nextState.sabbaticalBurnoutTriggered = true;
    if ((data as any).triggerHelsinkiVCPitchFlag) nextState.helsinkiVCPitchTriggered = true;
    if ((data as any).triggerFirstEmployeeFlag) nextState.firstEmployeeTriggered = true;
    if ((data as any).triggerTechGiantCloneFlag) nextState.techGiantCloneTriggered = true;
    if ((data as any).triggerAiLeapFlag) nextState.aiLeapTriggered = true;
    if ((data as any).triggerGlobalMarketCollapseFlag) nextState.globalMarketCollapseTriggered = true;
    if ((data as any).triggerTechTitanAcquisitionFlag) nextState.techTitanAcquisitionTriggered = true;
    if ((data as any).triggerZeroDayVulnerabilityFlag) nextState.zeroDayVulnerabilityTriggered = true;
    if ((data as any).triggerBurnoutCrisisFlag) nextState.burnoutCrisisTriggered = true;
    if ((data as any).triggerWhaleClientFlag) nextState.whaleClientTriggered = true;
    if ((data as any).triggerCofounderDisputeFlag) nextState.cofounderDisputeTriggered = true;
    if ((data as any).triggerInternationalExpansionFlag) nextState.internationalExpansionTriggered = true;
    if ((data as any).triggerEuPrivacyLawFlag) nextState.euPrivacyLawTriggered = true;
    if ((data as any).triggerMicrosoftDinnerFlag) nextState.microsoftDinnerTriggered = true;
    if ((data as any).triggerTheExitFlag) nextState.theExitTriggered = true;
    if ((data as any).triggerFootballCoachingFlag) nextState.footballCoachingTriggered = true;
    if ((data as any).triggerLeadershipClinicFlag) nextState.leadershipClinicTriggered = true;
    if ((data as any).triggerIllegalSideJobFlag) nextState.illegalSideJobTriggered = true;
    if ((data as any).triggerSalesTechCivilWarFlag) nextState.salesTechCivilWarTriggered = true;
    if ((data as any).triggerNephewNepotismFlag) nextState.nephewNepotismTriggered = true;
    if ((data as any).triggerManagerFiringLeakFlag) nextState.managerFiringLeakTriggered = true;
    if ((data as any).triggerWorkFriendDivorceFlag) nextState.workFriendDivorceTriggered = true;
    if ((data as any).triggerCfoFraudDiscoveryFlag) nextState.cfoFraudDiscoveryTriggered = true;
    if ((data as any).triggerHelsinkiBarIncidentFlag) nextState.helsinkiBarIncidentTriggered = true;
    if ((data as any).triggerMentorVPConflictFlag) nextState.mentorVPConflictTriggered = true;
    if ((data as any).triggerToxicSlackChannelFlag) nextState.toxicSlackChannelTriggered = true;
    if ((data as any).triggerMandatoryCrunchTimeFlag) nextState.mandatoryCrunchTimeTriggered = true;
    if ((data as any).triggerJuniorEngineerLeavesFlag) nextState.juniorEngineerLeavesTriggered = true;
    if ((data as any).triggerInsiderInvestmentFlag) nextState.insiderInvestmentTriggered = true;
    if ((data as any).triggerInterestRatesSpikeFlag) nextState.interestRatesSpikeTriggered = true;
    if ((data as any).triggerEuTaxCalculatorLicenseFlag) nextState.euTaxCalculatorLicenseTriggered = true;
    if ((data as any).triggerAngelInvestmentFlag) nextState.angelInvestmentTriggered = true;
    if ((data as any).triggerCarBatteryFailureFlag) nextState.carBatteryFailureTriggered = true;
    if ((data as any).triggerVeroAuditFlag) nextState.veroAuditTriggered = true;
    if ((data as any).triggerHomeOfficeSetupFlag) nextState.homeOfficeSetupTriggered = true;
    if ((data as any).triggerCryptoHypeFlag) nextState.cryptoHypeTriggered = true;
    if ((data as any).triggerFootballEquipmentFundFlag) nextState.footballEquipmentFundTriggered = true;
    if ((data as any).triggerSpouseInvestmentDisputeFlag) nextState.spouseInvestmentDisputeTriggered = true;
    if ((data as any).triggerGrcCertificationFlag) nextState.grcCertificationTriggered = true;
    if ((data as any).triggerCloudBootcampFlag) nextState.cloudBootcampTriggered = true;
    if ((data as any).triggerFootballEquipmentFundFlag) nextState.footballEquipmentFundTriggered = true;
    if ((data as any).triggerSpouseInvestmentDisputeFlag) nextState.spouseInvestmentDisputeTriggered = true;
    if ((data as any).triggerExecutivePresenceCoachingFlag) nextState.executivePresenceCoachingTriggered = true;
    if ((data as any).triggerOscpExamFlag) nextState.oscpExamTriggered = true;
    if ((data as any).triggerGermanLanguageEventFlag) nextState.germanLanguageEventTriggered = true;
    if ((data as any).triggerAiMasterclassFlag) nextState.aiMasterclassTriggered = true;
    if ((data as any).triggerFailedExamEventFlag) nextState.failedExamEventTriggered = true;
    if ((data as any).triggerExecutiveMbaOfferedFlag) nextState.executiveMbaOfferedTriggered = true;
    if ((data as any).triggerSocialEngineeringEventFlag) nextState.socialEngineeringEventTriggered = true;
    if ((data as any).triggerPublicSpeakingEventFlag) nextState.publicSpeakingEventTriggered = true;
    if ((data as any).triggerAgingEventFlag) nextState.agingEventTriggered = true;
    if ((data as any).triggerBackPainEventFlag) nextState.backPainEventTriggered = true;
    if ((data as any).triggerTennisClubEventFlag) nextState.tennisClubEventTriggered = true;
    if ((data as any).triggerInsomniaEventFlag) nextState.insomniaEventTriggered = true;
    if ((data as any).triggerFluEventFlag) nextState.fluEventTriggered = true;
    if ((data as any).triggerDietEventFlag) nextState.dietEventTriggered = true;
    if ((data as any).triggerMigraineEventFlag) nextState.migraineEventTriggered = true;
    if ((data as any).triggerAmateurFootballLeagueEventFlag) nextState.amateurFootballLeagueEventTriggered = true;
    if ((data as any).triggerCheckupEventFlag) nextState.checkupEventTriggered = true;
    if ((data as any).triggerTherapistEventFlag) nextState.therapistEventTriggered = true;
    if ((data as any).triggerHouseBuyingFlag) nextState.houseBuyingTriggered = true;
    if ((data as any).triggerToxicDogIncidentFlag) nextState.toxicDogIncidentTriggered = true;
    if ((data as any).triggerCarBreakdownFlag) nextState.carBreakdownTriggered = true;
    if ((data as any).triggerMarriageUltimatumFlag) nextState.marriageUltimatumTriggered = true;
    if ((data as any).triggerEuTaxCalculatorViralFlag) nextState.euTaxCalculatorViralTriggered = true;

    if (data.statChanges.griefTurnsLeft !== undefined) {
      nextState.griefTurnsLeft = data.statChanges.griefTurnsLeft;
    } else if (nextState.griefTurnsLeft && nextState.griefTurnsLeft > 0) {
      nextState.griefTurnsLeft -= 1;
    }
    
    if (nextState.griefTurnsLeft && nextState.griefTurnsLeft > 0) {
      if (nextState.energy > 50) {
        nextState.energy = 50;
      }
    }

    if (data.statChanges.devastatedTurnsLeft !== undefined) {
      nextState.devastatedTurnsLeft = data.statChanges.devastatedTurnsLeft;
    } else if (nextState.devastatedTurnsLeft && nextState.devastatedTurnsLeft > 0) {
      nextState.devastatedTurnsLeft -= 1;
    }
    
    if (nextState.devastatedTurnsLeft && nextState.devastatedTurnsLeft > 0) {
      nextState.energy = 10;
    }

    if (data.requireTextInput !== undefined) {
      nextState.isInterviewing = data.requireTextInput;
    }

    // Check for Burnout or Heart Event
    if (nextState.energy <= 0 && nextState.stress >= 100) {
      // Trigger heart event
      nextState.turn += 3;
      nextState.budget = Math.floor(nextState.budget * 0.60);
      nextState.energy = 30;
      nextState.stress = 20;
      nextState.consecutiveHighStressTurns = 0;
      nextState.heartEventTriggered = true;
      let extraMessage = "";
      if (nextState.phase === 3 && nextState.corporateInfluence !== undefined) {
         nextState.corporateInfluence = Math.max(0, nextState.corporateInfluence - 20);
         extraMessage = " You are demoted upon return.";
      } else if (nextState.phase === 4 && nextState.corporateInfluence !== undefined) {
         nextState.corporateInfluence = Math.floor(nextState.corporateInfluence * 0.70);
         extraMessage = " Your startup loses 30% Market Share.";
      }

      setHistory(prev => [
        ...prev, 
        { text: data.narrative, turn: gameState.turn + 1 },
        { 
          text: `🚨 SEVERE HEART EVENT 🚨\nYou collapsed at your desk due to a severe stress-induced heart event! You wake up in a hospital room in Helsinki. You are forced to take 3 months off. Your budget is slashed by 40% due to medical bills and lost wages.${extraMessage}`,
          turn: nextState.turn,
          isBurnout: true
        }
      ]);
      setGameState(nextState);

      // Fetch post-burnout recovery choices
      const burnoutResponse = await fetch('/api/turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isBurnout: true,
          currentState: nextState,
          history: history.slice(-3).map(h => h.text)
        })
      });
      const burnoutData: TurnResponse = await burnoutResponse.json();
      
      setHistory(prev => [...prev, { text: burnoutData.narrative, turn: nextState.turn }]);
      setCurrentOptions(burnoutData.choices || []);
      if (burnoutData.requireTextInput !== undefined) {
        nextState.isInterviewing = burnoutData.requireTextInput;
        setGameState(nextState);
      }
    } else if (nextState.energy <= 0 || nextState.stress >= 100) {
      nextState.burnoutCount = (nextState.burnoutCount || 0) + 1;

      if (nextState.burnoutCount >= 3) {
        setHistory(prev => [
          ...prev, 
          { text: data.narrative, turn: gameState.turn + 1 },
          { 
            text: "🚨 GAME OVER: CHRONIC BURNOUT 🚨\n\nYour body finally gives up. The relentless grinding, the sleepless nights, and the toxic stress have caused irreversible damage to your nervous system. Your doctor permanently forbids you from sitting in front of a computer screen or managing corporate projects. You are medically retired early with a minimal disability pension. Your career is permanently over.",
            turn: nextState.turn,
            isBurnout: true
          }
        ]);
        setGameState(nextState);
        setCurrentOptions([]);
        return;
      }

      // Trigger normal burnout
      nextState.turn += 2;
      nextState.budget = Math.floor(nextState.budget * 0.85);
      nextState.energy = 50;
      nextState.stress = 20;
      nextState.consecutiveHighStressTurns = 0;

      setHistory(prev => [
        ...prev, 
        { text: data.narrative, turn: gameState.turn + 1 },
        { 
          text: "🚨 BURNOUT EVENT TRIGGERED 🚨\nYour Energy reached 0 or Stress reached 100. You collapsed and lost 2 turns recovering. Your budget took a 15% hit due to medical and rest expenses.",
          turn: nextState.turn,
          isBurnout: true
        }
      ]);
      setGameState(nextState);

      // Fetch post-burnout recovery choices
      const burnoutResponse = await fetch('/api/turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isBurnout: true,
          currentState: nextState,
          history: history.slice(-3).map(h => h.text)
        })
      });
      const burnoutData: TurnResponse = await burnoutResponse.json();
      
      setHistory(prev => [...prev, { text: burnoutData.narrative, turn: nextState.turn }]);
      setCurrentOptions(burnoutData.choices || []);
      if (burnoutData.requireTextInput !== undefined) {
        nextState.isInterviewing = burnoutData.requireTextInput;
        setGameState(nextState);
      }
    } else {
      setGameState(nextState);
      setHistory(prev => [...prev, { text: data.narrative, turn: nextState.turn }]);
      setCurrentOptions(data.choices || []);
    }
  };

  const handleChoice = async (choice: GameChoice) => {
    if (isLoading) return;
    setIsLoading(true);
    setError(null);

    try {
      // Create a temporary history log for what the user clicked
      const userChoiceLog = `> You chose: ${choice.text}`;
      setHistory(prev => [...prev, { text: userChoiceLog, turn: gameState.turn }]);

      const response = await fetch('/api/turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lastChoice: choice.text,
          currentState: gameState,
          history: history.slice(-5).map(h => h.text) // Send last 5 items
        })
      });

      const data: TurnResponse = await response.json();
      if (!response.ok) throw new Error(data.narrative || "Failed to fetch turn");

      await applyTurnResponse(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatColor = (val: number, inverse: boolean = false) => {
    if (inverse) {
      if (val >= 80) return 'text-red-500';
      if (val >= 50) return 'text-yellow-500';
      return 'text-green-500';
    } else {
      if (val <= 20) return 'text-red-500';
      if (val <= 50) return 'text-yellow-500';
      return 'text-green-500';
    }
  };

  if (!isSetupComplete) {
    return (
      <div 
        className="w-full h-screen font-sans flex flex-col justify-center items-center p-6 relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://image.pollinations.ai/prompt/Hyper-detailed%20minimalist%20modern%20corporate%20office%20architecture,%20crisp%20clean%20lines,%20subtle%20halftone%20dots,%20monochrome%20blue%20tint,%20comic%20book%20style,%204k%20resolution?width=3840&height=2160&nologo=true')` }}
      >
        <div className="absolute inset-0 bg-indigo-900/30 mix-blend-multiply pointer-events-none"></div>
        <div className="absolute inset-0 halftone-cyan opacity-40 pointer-events-none mix-blend-overlay"></div>
        <div className="max-w-md w-full bg-white comic-panel p-8 relative z-10 transform -rotate-1">
          <h1 className="text-4xl font-black uppercase font-display text-black mb-8 flex items-center justify-center bg-yellow-400 border-4 border-black px-4 py-2 shadow-[4px_4px_0px_#000] transform rotate-2">
            <Activity className="w-8 h-8 text-black mr-2" />
            To Be A ....?
          </h1>
          {gameState.networking > 0 && (
            <div className="mb-6 p-4 bg-emerald-100 border-4 border-emerald-500 text-emerald-900 text-sm shadow-[4px_4px_0px_rgba(16,185,129,0.5)] transform -rotate-1">
              <span className="font-black font-display uppercase tracking-widest block mb-1 text-lg">Legacy Bonus</span>
              Your past connections carried over: +{gameState.networking} Networking
            </div>
          )}
          <form onSubmit={handleSetupSubmit} className="space-y-6">
            <div className="transform rotate-1">
              <label className="block text-[12px] font-black text-black uppercase font-display tracking-widest mb-2">Subject Name</label>
              <input 
                type="text" 
                required 
                value={playerName} 
                onChange={e => setPlayerName(e.target.value)} 
                className="w-full bg-white border-4 border-black rounded-none px-4 py-3 text-black focus:outline-none focus:ring-4 focus:ring-blue-500 font-mono text-sm shadow-[4px_4px_0px_#000]"
                placeholder="Enter your name"
              />
            </div>
            <div className="transform -rotate-1">
              <label className="block text-[12px] font-black text-black uppercase font-display tracking-widest mb-2">University Major</label>
              <input 
                type="text" 
                required 
                value={playerMajor} 
                onChange={e => setPlayerMajor(e.target.value)} 
                className="w-full bg-white border-4 border-black rounded-none px-4 py-3 text-black focus:outline-none focus:ring-4 focus:ring-blue-500 font-mono text-sm shadow-[4px_4px_0px_#000]"
                placeholder="e.g. Computer Science"
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-blue-500 hover:bg-blue-400 text-white font-black py-4 border-4 border-black shadow-[6px_6px_0px_#000] hover:shadow-[8px_8px_0px_#000] active:translate-y-1 active:shadow-[2px_2px_0px_#000] text-xl font-display uppercase tracking-widest transition-all mt-8 transform rotate-1"
            >
              Start Career
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-white text-slate-900 font-sans flex flex-col overflow-hidden halftone-bg">
      {/* TOP DASHBOARD: SYSTEM PARAMETERS */}
      <header className="bg-white border-b-4 border-slate-400 p-6 flex-shrink-0 relative overflow-hidden halftone-bg">
        <div className="absolute inset-0 halftone-cyan opacity-20 pointer-events-none"></div>
        <div className="flex justify-between items-center mb-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-blue-500 overflow-hidden bg-white shadow-[4px_4px_0px_rgba(6,182,212,0.4)] flex-shrink-0">
              <img src={`https://api.dicebear.com/9.x/micah/svg?seed=${gameState.playerName || 'Player'}&backgroundColor=transparent`} alt="Avatar" className="w-full h-full object-cover image-halftone-filter" />
            </div>
            <div>
              <h1 className="text-xl font-black uppercase font-display text-black tracking-widest flex items-center gap-2 bg-white px-3 py-1 shadow-[4px_4px_0px_#3b82f6] transform -rotate-1 inline-flex">
                <Activity className="w-5 h-5 text-blue-600" />
                Subject: {gameState.playerName}
              </h1>
              <div className="text-sm font-mono text-slate-700 mt-2 ml-2 font-bold uppercase tracking-widest">{gameState.playerMajor}</div>
            </div>
          </div>
          <div className="text-sm font-mono text-blue-600 bg-white px-4 py-2 border-2 border-slate-400 shadow-[4px_4px_0px_#3b82f6] transform rotate-1 font-bold hidden md:block">
            PHASE {gameState.phase} // {gameState.timeLabel} // TURN {gameState.turn}
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 relative z-10">
          <div className="space-y-1 comic-panel p-2 transform rotate-1">
            <div className="flex justify-between text-[12px] uppercase font-black font-display text-black">
              <span className="flex items-center gap-1 tracking-widest">
                <Zap className="w-4 h-4 text-yellow-400"/> 
                Energy {gameState.griefTurnsLeft && gameState.griefTurnsLeft > 0 ? '(Grief)' : ''}
                {gameState.devastatedTurnsLeft && gameState.devastatedTurnsLeft > 0 ? '(Devastated)' : ''}
              </span>
              <span>{gameState.energy}%</span>
            </div>
            <div className="h-4 bg-white border-2 border-slate-400 overflow-hidden relative">
              <div className={`h-full absolute left-0 top-0 transition-all duration-500 ${gameState.energy <= 20 ? 'bg-red-500' : gameState.energy <= 50 ? 'bg-yellow-500' : 'bg-blue-500'}`} style={{ width: `${gameState.energy}%` }}>
                 <div className="absolute inset-0 halftone-bg opacity-30 mix-blend-overlay"></div>
              </div>
            </div>
          </div>
          <div className="space-y-1 comic-panel p-2 transform -rotate-1">
            <div className="flex justify-between text-[12px] uppercase font-black font-display text-black">
              <span className="flex items-center gap-1 tracking-widest"><Activity className="w-4 h-4 text-rose-500"/> Stress</span>
              <span>{gameState.stress}%</span>
            </div>
            <div className="h-4 bg-white border-2 border-slate-400 overflow-hidden relative">
              <div className={`h-full absolute left-0 top-0 transition-all duration-500 ${gameState.stress >= 80 ? 'bg-red-500' : gameState.stress >= 50 ? 'bg-orange-500' : 'bg-purple-500'}`} style={{ width: `${gameState.stress}%` }}>
                 <div className="absolute inset-0 halftone-bg opacity-30 mix-blend-overlay"></div>
              </div>
            </div>
          </div>
          <div className="space-y-1 comic-panel p-2 bg-yellow-400/10">
            <div className="text-[12px] uppercase font-black font-display text-yellow-400 flex items-center gap-1 tracking-widest">
              <DollarSign className="w-4 h-4"/> {gameState.phase >= 4 ? 'Company Runway' : 'Budget'}
            </div>
            <div className="text-xl font-mono font-black text-black px-2">{gameState.phase >= 4 ? `${gameState.budget} Months` : `$${gameState.budget.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`}</div>
          </div>
          {gameState.debt && gameState.debt > 0 ? (
            <div className="space-y-1 comic-panel p-2 bg-red-500/10 transform rotate-1">
              <div className="text-[12px] uppercase font-black font-display text-red-500 flex items-center gap-1 tracking-widest">
                <DollarSign className="w-4 h-4"/> Debt
              </div>
              <div className="text-xl font-mono font-black text-black px-2">${gameState.debt.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
            </div>
          ) : null}
          <div className="space-y-1 comic-panel p-2 transform -rotate-1">
            <div className="text-[12px] uppercase font-black font-display text-black flex items-center gap-1 tracking-widest">
              <GraduationCap className="w-4 h-4 text-blue-400"/> GPA / Performance
            </div>
            <div className="text-xl font-mono font-black text-black px-2">{gameState.gpa.toFixed(1)}</div>
          </div>
          <div className="space-y-1 comic-panel p-2">
            <div className="text-[12px] uppercase font-black font-display text-black flex items-center gap-1 tracking-widest"><FileText className="w-4 h-4 text-emerald-400"/> CV Score</div>
            <div className="text-xl font-mono font-black text-black px-2">{gameState.cvScore}</div>
          </div>
          <div className="space-y-1 comic-panel p-2 transform rotate-1">
            <div className="text-[12px] uppercase font-black font-display text-black flex items-center gap-1 tracking-widest"><Users className="w-4 h-4 text-pink-500"/> Networking</div>
            <div className="text-xl font-mono font-black text-black px-2">{gameState.networking}</div>
          </div>
          {gameState.isAngelInvestor ? (
            <div className="space-y-1 comic-panel p-2 transform -rotate-1">
              <div className="text-[12px] uppercase font-black font-display text-black flex items-center gap-1 tracking-widest"><Briefcase className="w-4 h-4 text-emerald-400"/> Inv. Portfolio</div>
              <div className="text-xl font-mono font-black text-black px-2">{gameState.investmentPortfolio || 0}</div>
            </div>
          ) : (gameState.corporateInfluence !== undefined || gameState.phase >= 4) ? (
            <div className="space-y-1 comic-panel p-2 transform -rotate-1">
              <div className="text-[12px] uppercase font-black font-display text-black flex items-center gap-1 tracking-widest"><Briefcase className="w-4 h-4 text-emerald-400"/> {gameState.phase >= 4 ? 'Market Share' : 'Corp. Influence'}</div>
              <div className="text-xl font-mono font-black text-black px-2">{gameState.corporateInfluence || 0}%</div>
            </div>
          ) : null}
        </div>
      
        {gameState.traits && gameState.traits.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-300">
            <div className="text-[10px] uppercase font-bold text-slate-700 mb-2 flex items-center gap-1">
              <Tag className="w-3 h-3" /> Background Traits
            </div>
            <div className="flex gap-2 flex-wrap">
              {gameState.traits.map(t => (
                <span key={t} className="px-2 py-1 bg-yellow-100 text-black rounded-sm text-[11px] font-mono border-2 border-black font-bold shadow-[2px_2px_0px_#000] transform -rotate-1 inline-block">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
</header>

      {/* MAIN NARRATIVE VIEWPORT */}
      <main className="flex-1 flex overflow-hidden">
        {/* LEFT RAIL: LOGS */}
        <div className="w-64 md:w-80 border-r border-slate-300 bg-slate-50 p-4 font-mono text-[11px] text-slate-600 overflow-y-auto hidden md:block">
          <div className="mb-4 text-slate-800 border-b border-slate-300 pb-2">LOG_HISTORY</div>
          <div className="space-y-2">
            <AnimatePresence initial={false}>
              {history.slice(0, -1).map((log, index) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={index} 
                  className={`${log.isBurnout ? 'text-red-400' : log.text.startsWith('>') ? 'text-slate-700 italic' : 'opacity-60'} pb-2 border-b border-slate-300/50 last:border-0`}
                >
                  [{String(log.turn).padStart(2, '0')}:00] {log.text.substring(0, 80)}{log.text.length > 80 ? '...' : ''}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* CENTER: SCENARIO */}
        <div className="flex-1 p-6 md:p-12 flex flex-col justify-center overflow-y-auto">
          <div className="max-w-2xl mx-auto w-full">
            {history.length === 0 && !isLoading && (
              <div className="m-auto text-slate-600 animate-pulse font-mono text-sm">Initializing System...</div>
            )}
            
            <div className="space-y-8 w-full">
              <AnimatePresence mode="popLayout">
                {history.slice(-1).map((log, index) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    key={`latest-${log.turn}`} 
                    className="mb-8"
                  >
                    <div className="mb-8">
                      <span className="px-3 py-2 bg-yellow-400 text-black border-2 border-black text-[12px] font-black uppercase tracking-widest shadow-[4px_4px_0px_#000] -rotate-2 inline-block font-display">Current Situation</span>
                    </div>
                    {log.isBurnout && <AlertTriangle className="w-12 h-12 text-red-500 mb-4 animate-pulse" />}
                    <div className={`text-slate-100 font-comic text-xl md:text-2xl leading-relaxed mb-8 markdown-content ${log.isBurnout ? 'text-red-400 font-bold' : ''}`}>
                      <Markdown
                        components={{
                          h3: ({node, ...props}) => <h3 className="text-xl font-black font-display uppercase tracking-widest text-black mt-8 mb-4 border-b-4 border-slate-400 pb-2 inline-block bg-white px-4 py-1 -rotate-1 shadow-[4px_4px_0px_#3b82f6]" {...props} />,
                          ul: ({node, ...props}) => <ul className="list-disc pl-4 space-y-3 mb-6 text-slate-900 text-lg font-comic" {...props} />,
                          ol: ({node, ...props}) => <ol className="list-decimal pl-4 space-y-3 mb-6 text-slate-900 text-lg font-comic" {...props} />,
                          p: ({node, ...props}) => <p className="mb-6 font-comic comic-speech-bubble text-slate-900" {...props} />,
                          hr: ({node, ...props}) => <hr className="my-8 border-t-4 border-slate-400 border-dashed" {...props} />,
                          strong: ({node, ...props}) => <strong className="text-red-500 font-black uppercase text-2xl" {...props} />,
                          img: ({node, ...props}) => (
                            <span className="my-8 overflow-hidden comic-panel block transform rotate-1">
                              <span className="absolute inset-0 bg-blue-900/20 mix-blend-overlay halftone-cyan block z-10 pointer-events-none"></span>
                              <img className="w-full h-auto object-cover max-h-[450px] image-halftone-filter" {...props} />
                            </span>
                          ),
                          blockquote: ({node, ...props}) => (
                            <blockquote className="border-4 border-yellow-400 p-4 my-6 bg-white text-yellow-400 font-mono text-[14px] shadow-[6px_6px_0px_rgba(250,204,21,0.4)] transform -rotate-1" {...props} />
                          ),
                          code: ({node, inline, className, children, ...props}: any) => {
                            if (inline) {
                              return <code className="bg-blue-100 text-blue-900 px-1.5 py-0.5 border-2 border-black rounded-md font-mono text-[13px] font-bold" {...props}>{children}</code>;
                            }
                            return (
                              <span className="bg-slate-100 border-4 border-black rounded-lg p-5 my-6 overflow-x-auto shadow-[6px_6px_0px_#000] relative block">
                                <span className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/20 to-transparent block"></span>
                                <code className="text-black font-mono text-[13px] font-bold whitespace-pre-wrap leading-relaxed block" {...props}>
                                  {children}
                                </code>
                              </span>
                            );
                          }
                        }}
                      >
                        {log.text}
                      </Markdown>
                    </div>
                    <div className="h-px w-24 bg-gradient-to-r from-slate-600 to-transparent"></div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {isLoading && (
                <div className="flex items-center gap-2 text-slate-600 italic animate-pulse font-mono text-sm">
                  <Activity className="w-4 h-4" /> Processing narrative...
                </div>
              )}
              {error && (
                 <div className="bg-red-900/20 border border-red-500/30 text-red-400 p-4 rounded text-sm font-mono">
                  <p>SYSTEM ERROR: {error}</p>
                  <button 
                    onClick={() => startGame()} 
                    className="mt-2 px-4 py-2 bg-red-500 hover:bg-red-400 text-black font-black border-2 border-black shadow-[4px_4px_0px_#000] transition uppercase text-[10px] tracking-widest"
                  >
                    Reboot System
                  </button>
                </div>
              )}
              <div ref={logEndRef} />
            </div>
          </div>
        </div>
      </main>

      {/* ACTION PANEL */}
      <footer className="bg-white border-t border-slate-400 p-6 md:p-8 flex-shrink-0">
        <div className="max-w-5xl mx-auto">
          {gameState.isInterviewing ? (
            <form onSubmit={handleTextInputSubmit} className="flex gap-4">
              <input
                type="text"
                value={textInput}
                onChange={e => setTextInput(e.target.value)}
                disabled={isLoading}
                placeholder="Type your answer here..."
                className="flex-1 bg-white border border-slate-400 rounded px-4 py-3 text-slate-900 focus:outline-none focus:border-emerald-500 font-mono text-sm"
              />
              <button 
                type="submit" 
                disabled={isLoading || !textInput.trim()}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded uppercase tracking-widest text-xs transition disabled:opacity-50"
              >
                Submit
              </button>
            </form>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence>
                {currentOptions.map((choice, index) => {
                  // Determine color based on impact string simple regex matching
                  let impactColor = 'text-slate-700';
                  if (choice.estimatedImpact.includes('Energy -') || choice.estimatedImpact.includes('Stress +')) impactColor = 'text-orange-400';
                  if (choice.estimatedImpact.includes('Energy +') || choice.estimatedImpact.includes('Stress -')) impactColor = 'text-emerald-400';
                  if (choice.estimatedImpact.includes('Budget -')) impactColor = 'text-rose-400';
                  
                  return (
                    <motion.button
                      initial={{ opacity: 0, y: 10, rotate: index % 2 === 0 ? -1 : 1 }}
                      animate={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1 : 1 }}
                      whileHover={{ scale: 1.02, rotate: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.1 }}
                      key={choice.id}
                      onClick={() => handleChoice(choice)}
                      disabled={isLoading}
                      className="flex flex-col items-start p-5 bg-white border-4 border-black hover:border-blue-500 shadow-[6px_6px_0px_rgba(6,182,212,0.4)] hover:shadow-[8px_8px_0px_#3b82f6] transition-all group disabled:opacity-50 disabled:cursor-not-allowed text-left w-full relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity halftone-cyan"></div>
                      <div className="flex justify-between w-full mb-3 relative z-10">
                        <span className="text-[14px] font-black font-display text-black bg-white px-2 py-1 transform -rotate-2 shadow-[2px_2px_0px_#3b82f6] uppercase tracking-widest">Action 0{index + 1}</span>
                        <span className={`text-[12px] font-mono ${impactColor} font-bold bg-white px-2 py-1 border-2 border-slate-400 transform rotate-1`}>{choice.estimatedImpact}</span>
                      </div>
                      <div className="text-black font-black font-display text-xl tracking-wide relative z-10 leading-snug">{choice.text}</div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
              {currentOptions.length === 0 && !gameState.isInterviewing && (
                <button
                  onClick={handleRestart}
                  disabled={isLoading}
                  className="flex flex-col items-center justify-center p-4 bg-rose-900/20 border border-rose-500/50 hover:bg-rose-900/40 transition-colors rounded group disabled:opacity-50 disabled:cursor-not-allowed col-span-1 md:col-span-2"
                >
                  <div className="text-rose-200 font-bold uppercase text-sm tracking-widest mb-1">Play Again</div>
                  <div className="text-rose-400 text-[10px] font-mono uppercase">Initialize new timeline</div>
                </button>
              )}
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
