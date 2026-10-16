import { GameProvider, useGame } from './context/GameContext';
import { Dashboard } from './components/Dashboard';
import { ScenarioView } from './components/ScenarioView';
import { FeedbackView } from './components/FeedbackView';
import { GameOver } from './components/GameOver';
import { SidebarStatus } from './components/SidebarStatus';
import { PlayerProfile } from './components/PlayerProfile';
import { CompanySelect } from './components/CompanySelect';
import { RandomEventModal } from './components/RandomEventModal';
import { MissionsWidget } from './components/MissionsWidget';
import { FlashcardModal } from './components/FlashcardModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { useEffect } from 'react';
import { BADGES, getCurrentRank } from './utils/storage';
import { Award, FileText, X, BookOpen, Shield, AlertTriangle, Briefcase, Siren, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function BadgeToast() {
  const { state, dispatch } = useGame();
  
  useEffect(() => {
    if (state.newUnlockedBadges.length > 0) {
      const timer = setTimeout(() => {
        dispatch({ type: 'CLEAR_BADGE_NOTIFICATION' });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [state.newUnlockedBadges, dispatch]);

  if (state.newUnlockedBadges.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {state.newUnlockedBadges.map(id => {
        const badge = BADGES.find(b => b.id === id);
        if (!badge) return null;
        return (
          <div key={id} className="bg-yellow-300 border-4 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000] flex items-center gap-4 animate-bounce">
            <div className="bg-cyan-300 p-2 rounded-lg text-black border-2 border-black">
              <Award size={28} />
            </div>
            <div>
              <div className="text-xs uppercase font-extrabold font-bangers text-black tracking-wider text-sm">BADGE UNLOCKED!</div>
              <div className="font-extrabold text-black text-base font-neue">{badge.name}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RunLogModal() {
  const { state, dispatch } = useGame();

  if (!state.showRunLog) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-xs"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white hero-box-lg rounded-2xl shadow-[8px_8px_0px_0px_#000] w-full max-w-3xl max-h-[80vh] flex flex-col overflow-hidden"
        >
          <div className="p-5 border-b-4 border-black flex items-center justify-between bg-yellow-300">
            <h2 className="text-2xl font-black font-bangers tracking-wider text-black flex items-center gap-2">
              <FileText className="w-7 h-7 text-black stroke-[2.5]" />
              INCIDENT LOG DOSSIER
            </h2>
            <button 
              onClick={() => dispatch({ type: 'TOGGLE_RUN_LOG' })}
              className="bg-rose-500 hover:bg-rose-600 text-white font-black p-2 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-halftone">
            {state.history.length === 0 ? (
              <div className="text-center font-bold text-stone-600 py-12 text-lg font-neue">No actions recorded in current mission.</div>
            ) : (
              state.history.map((entry, idx) => (
                <div key={idx} className="bg-white border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000]">
                  <div className="text-xs font-black bg-cyan-300 text-black px-2.5 py-0.5 rounded border border-black inline-block uppercase tracking-wider mb-2 font-bangers">
                    SCENE #{idx + 1}
                  </div>
                  <h3 className="font-extrabold text-stone-900 text-lg mb-2 font-neue">{entry.scenario.title}</h3>
                  <div className="bg-yellow-100 p-3 rounded-lg border-2 border-black text-sm mb-3 font-bold text-stone-900">
                    <span className="text-rose-600 font-extrabold font-bangers mr-2 text-base">ACTION TAKEN:</span>
                    {entry.choice.text}
                  </div>
                  <div className="text-xs text-stone-800 flex flex-col gap-1">
                    <span className="text-black font-black uppercase text-xs tracking-wider font-bangers">CISM DEBRIEF</span>
                    <span className="leading-relaxed font-semibold">{entry.choice.rationale}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const KNOWLEDGE_BASE_DATA = [
  {
    domain: 'Information Security Governance',
    icon: Shield,
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
    borderColor: 'border-teal-200',
    description: 'Ensure that information security strategy is aligned with organizational goals, complies with legal and regulatory requirements, and provides a framework for managing risk effectively.',
    keyConcepts: ['Security Strategy Alignment', 'Resource Management', 'Regulatory Compliance', 'Metrics and Reporting', 'Board/Executive Buy-in']
  },
  {
    domain: 'Information Risk Management',
    icon: AlertTriangle,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    description: 'Identify, assess, and mitigate risks to acceptable levels. Establish continuous risk monitoring processes and communicate risk status clearly to stakeholders.',
    keyConcepts: ['Risk Assessment', 'Vulnerability Management', 'Risk Treatment', 'Threat Intelligence', 'Risk Tolerance/Appetite']
  },
  {
    domain: 'Information Security Program Development & Management',
    icon: Briefcase,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    description: 'Design, build, and oversee an effective information security program. Establish policies, standards, and training to embed security into the organizational culture.',
    keyConcepts: ['Security Policies', 'Security Architecture', 'Third-Party Risk', 'Security Awareness Training', 'SDLC Integration']
  },
  {
    domain: 'Information Security Incident Management',
    icon: Siren,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    description: 'Develop and maintain an incident response capability to quickly detect, respond to, and recover from security incidents while minimizing business impact.',
    keyConcepts: ['Incident Response Plan', 'Post-Incident Review', 'Business Continuity', 'Disaster Recovery', 'Forensics & Containment']
  }
];

function KnowledgeBaseModal() {
  const { state, dispatch } = useGame();

  if (!state.showKnowledgeBase) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-xs"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white hero-box-lg rounded-2xl shadow-[8px_8px_0px_0px_#000] w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden"
        >
          <div className="p-5 border-b-4 border-black flex items-center justify-between bg-cyan-300">
            <h2 className="text-2xl font-black font-bangers tracking-wider text-black flex items-center gap-2">
              <BookOpen className="w-7 h-7 text-black stroke-[2.5]" />
              CISM KNOWLEDGE BASE FIELD GUIDE
            </h2>
            <button 
              onClick={() => dispatch({ type: 'TOGGLE_KNOWLEDGE_BASE' })}
              className="bg-rose-500 hover:bg-rose-600 text-white font-black p-2 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto flex-1 bg-halftone">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {KNOWLEDGE_BASE_DATA.map((item, idx) => (
                <div key={idx} className="bg-white border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000] flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-yellow-300 p-3 rounded-xl text-black border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                      <item.icon size={28} />
                    </div>
                    <h3 className="font-black text-black text-xl font-bangers tracking-wide leading-tight">{item.domain}</h3>
                  </div>
                  <p className="text-sm font-semibold text-stone-800 leading-relaxed mb-6 flex-1 font-neue">
                    {item.description}
                  </p>
                  <div>
                    <div className="text-xs font-black text-black uppercase font-bangers tracking-widest mb-2">KEY CONCEPTS</div>
                    <div className="flex flex-wrap gap-2">
                      {item.keyConcepts.map((concept, i) => (
                        <span key={i} className="text-xs bg-amber-100 text-black px-2.5 py-1 rounded-md border-2 border-black font-bold shadow-[1px_1px_0px_0px_#000]">
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function GameRunner() {
  const { state, dispatch } = useGame();
  const currentRank = getCurrentRank(state.stats.totalXP);
  
  // Calculate Stress Level derived from metrics and history
  const stressLevel = Math.min(100, Math.max(0, Math.round((state.metrics.riskLevel * 0.6) + (state.history.length * 1.5) + ((100 - state.metrics.executiveBuyIn) * 0.3))));
  const getStressColor = (val: number) => {
    if (val > 80) return 'text-black bg-rose-400 border-black animate-pulse shadow-[2px_2px_0px_0px_#000]';
    if (val > 50) return 'text-black bg-amber-300 border-black shadow-[2px_2px_0px_0px_#000]';
    return 'text-black bg-emerald-300 border-black shadow-[2px_2px_0px_0px_#000]';
  };

  return (
    <div className="bg-halftone text-stone-900 min-h-screen flex flex-col font-neue overflow-hidden relative">
      <RandomEventModal />
      
      {/* Header Navigation */}
      <header className="h-20 shrink-0 border-b-4 border-black flex items-center justify-between px-6 bg-yellow-300 z-20 shadow-[0_4px_0_0_#000]">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center font-black text-white border-3 border-black shadow-[3px_3px_0px_0px_#000] text-xl font-bangers tracking-widest -rotate-2">
            BF
          </div>
          <div className="leading-none">
            <h1 className="text-2xl font-black tracking-wider text-black font-bangers flex items-center gap-2">
              BOARDROOM FIREWALL 
              <span className="text-black text-xs font-black bg-cyan-300 px-2.5 py-1 rounded-md border-2 border-black shadow-[2px_2px_0px_0px_#000] rotate-1">
                PRO-EDITION
              </span>
            </h1>
            <p className="text-xs text-black uppercase tracking-wider hidden md:block mt-1 font-extrabold font-neue">
              INFORMATION SECURITY MANAGER | SIMULATOR
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 md:space-x-4">
          {/* CISO Stress Meter */}
          {state.currentCompany && (
            <div className={`hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl border-2 font-black ${getStressColor(stressLevel)} transition-colors duration-500`}>
              <HeartPulse className="w-5 h-5 text-black stroke-[2.5]" />
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bangers tracking-wider text-black leading-none mb-0.5">STRESS METER</span>
                <span className="font-bangers font-black text-sm leading-none">{stressLevel}%</span>
              </div>
            </div>
          )}

          <div className="text-right hidden sm:block bg-white border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0px_0px_#000]">
            <div className="text-[10px] text-black font-bangers uppercase tracking-wider">RANK: LVL {currentRank.level}</div>
            <div className="font-bangers text-black font-black text-base leading-none text-teal-700">{currentRank.title.toUpperCase()}</div>
          </div>
          
          <button 
            onClick={() => dispatch({ type: 'TOGGLE_KNOWLEDGE_BASE' })}
            className="hero-btn bg-white hover:bg-cyan-200 px-3 py-1.5 rounded-xl text-xs font-black text-black uppercase flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4 stroke-[2.5]" />
            <span className="hidden md:inline font-bangers tracking-wider text-sm">FIELD GUIDE</span>
          </button>

          <button 
            onClick={() => dispatch({ type: 'TOGGLE_RUN_LOG' })}
            className="hero-btn bg-white hover:bg-yellow-200 px-3 py-1.5 rounded-xl text-xs font-black text-black uppercase flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4 stroke-[2.5]" />
            <span className="hidden md:inline font-bangers tracking-wider text-sm">RUN LOG</span>
          </button>
          
          <button 
            onClick={() => dispatch({ type: 'TOGGLE_PROFILE' })}
            className="hero-btn bg-cyan-300 hover:bg-cyan-400 px-3 py-1.5 rounded-xl text-xs font-black font-bangers tracking-wider text-sm text-black uppercase">
            {state.showProfile ? 'BACK TO SIM' : 'CAREER DOSSIER'}
          </button>

          <button 
            onClick={() => dispatch({ type: 'RESTART' })}
            className="hero-btn bg-rose-400 hover:bg-rose-500 text-black px-3 py-1.5 rounded-xl text-xs font-black font-bangers tracking-wider text-sm uppercase hidden md:block">
            ABORT SIM
          </button>
        </div>
      </header>

      {!state.showProfile && <Dashboard />}

      {/* Main Simulation Area */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 p-6 min-h-0 overflow-y-auto relative">
        {state.showProfile ? (
          <div className="md:col-span-12 max-w-5xl mx-auto w-full">
            <PlayerProfile />
          </div>
        ) : !state.currentCompany ? (
          <div className="md:col-span-12 w-full flex items-center justify-center">
            <CompanySelect />
          </div>
        ) : (
          <>
            {/* Sidebar Status */}
            <div className="md:col-span-3 space-y-4 flex flex-col">
              <SidebarStatus />
              <MissionsWidget />
            </div>

            {/* Scenario/Action Pane */}
            <div className="md:col-span-9 flex flex-col space-y-6">
              {state.isGameOver ? (
                <GameOver />
              ) : state.feedback ? (
                <FeedbackView />
              ) : (
                <ScenarioView />
              )}
            </div>
          </>
        )}
      </main>

      {/* Global Footer */}
      <footer className="h-10 shrink-0 bg-yellow-300 border-t-3 border-black flex items-center justify-between px-6 text-xs text-black font-black font-bangers tracking-wider relative z-10">
        <div>OPERATIONAL STATUS: <span className="text-emerald-700 bg-white px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000] ml-1">HERO MODE ACTIVE</span></div>
        <div className="flex items-center space-x-6 uppercase">
          <span className="hover:underline cursor-pointer hidden sm:block">FRAMEWORKS</span>
          <span className="hover:underline cursor-pointer hidden sm:block">AUDIT DOSSIER</span>
          <span className="hover:underline cursor-pointer">CISM COMMAND</span>
        </div>
        <div className="bg-black text-white px-2.5 py-0.5 rounded border border-black text-xs font-bangers">ISACA LICENSE #GRC-9942-X</div>
      </footer>
      
      <BadgeToast />
      <RunLogModal />
      <KnowledgeBaseModal />
      <FlashcardModal />
      <HowToPlayModal />
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <GameRunner />
    </GameProvider>
  );
}
