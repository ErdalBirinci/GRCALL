import React, { useState, useEffect } from 'react';
import { User, Shield, Briefcase, Skull, ShieldCheck, Award, MessageSquare, Sparkles, ChevronRight, ChevronLeft, Zap, Flame, Eye, ThumbsUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface CharacterProfile {
  id: string;
  name: string;
  title: string;
  role: string;
  phase: number;
  mood: 'Focused' | 'Skeptical' | 'Aggressive' | 'Vigilant' | 'Demanding' | 'Triumphant';
  avatarBg: string;
  avatarBorder: string;
  avatarIcon: React.ElementType;
  iconColor: string;
  badge: string;
  badgeBg: string;
  quote: string;
  bio: string;
  stats: {
    authority: number;
    threatLevel: number;
    alignment: 'Ally' | 'Neutral' | 'Opponent' | 'Auditor';
  };
}

const CHARACTERS: Record<number, CharacterProfile[]> = {
  1: [
    {
      id: 'commander_shield',
      name: 'Commander Shield',
      title: 'Lead ISMS Architect',
      role: 'The Hero & Mentor',
      phase: 1,
      mood: 'Focused',
      avatarBg: 'bg-yellow-300',
      avatarBorder: 'border-black',
      avatarIcon: Shield,
      iconColor: 'text-rose-600',
      badge: 'COMMANDER',
      badgeBg: 'bg-rose-500 text-white',
      quote: 'Mastering ISO 27000 terminology is step one of building an impenetrable governance shield!',
      bio: 'Veteran cybersecurity strategist at Lumina HQ. Guides recruits through ISMS implementation.',
      stats: { authority: 95, threatLevel: 10, alignment: 'Ally' }
    },
    {
      id: 'cadet_nova',
      name: 'Cadet Nova',
      title: 'Junior Analyst',
      role: 'Bootcamp Trainee',
      phase: 1,
      mood: 'Focused',
      avatarBg: 'bg-cyan-200',
      avatarBorder: 'border-black',
      avatarIcon: User,
      iconColor: 'text-cyan-700',
      badge: 'RECRUIT',
      badgeBg: 'bg-cyan-500 text-white',
      quote: 'Matching CIA Triad and Risk Assessment terms now! Standing by for command.',
      bio: 'Eager junior analyst studying ISO standards to help defend corporate assets.',
      stats: { authority: 40, threatLevel: 5, alignment: 'Ally' }
    }
  ],
  2: [
    {
      id: 'director_sterling',
      name: 'Director Sterling',
      title: 'Chief Financial Officer',
      role: 'The Skeptical Exec',
      phase: 2,
      mood: 'Skeptical',
      avatarBg: 'bg-cyan-300',
      avatarBorder: 'border-black',
      avatarIcon: Briefcase,
      iconColor: 'text-black',
      badge: 'STAKEHOLDER',
      badgeBg: 'bg-cyan-500 text-black',
      quote: 'Cut the techno-babble! Show me how this ISMS budget protects our bottom line!',
      bio: 'Lumina CFO focused strictly on ROI, business continuity, and risk mitigation costs.',
      stats: { authority: 90, threatLevel: 60, alignment: 'Neutral' }
    },
    {
      id: 'commander_shield',
      name: 'Commander Shield',
      title: 'Lead ISMS Architect',
      role: 'The Hero',
      phase: 2,
      mood: 'Focused',
      avatarBg: 'bg-yellow-300',
      avatarBorder: 'border-black',
      avatarIcon: Shield,
      iconColor: 'text-rose-600',
      badge: 'DEFENDER',
      badgeBg: 'bg-rose-500 text-white',
      quote: 'Speak business outcomes, not obscure IT jargon! Frame security as an enabler.',
      bio: 'Translating complex ISO controls into boardroom ROI metrics.',
      stats: { authority: 95, threatLevel: 10, alignment: 'Ally' }
    }
  ],
  3: [
    {
      id: 'shadow_byte',
      name: 'Shadow Byte',
      title: 'Rogue Threat Actor',
      role: 'The Cyber Syndicate Boss',
      phase: 3,
      mood: 'Aggressive',
      avatarBg: 'bg-rose-500',
      avatarBorder: 'border-black',
      avatarIcon: Skull,
      iconColor: 'text-yellow-300',
      badge: 'THREAT VECTOR',
      badgeBg: 'bg-black text-rose-500',
      quote: 'Your unpatched customer database is wide open! Let us see if your risk treatment works!',
      bio: 'Infamous hacker syndicate attempting ransomware and unencrypted API exploits.',
      stats: { authority: 85, threatLevel: 95, alignment: 'Opponent' }
    },
    {
      id: 'commander_shield',
      name: 'Commander Shield',
      title: 'Lead ISMS Architect',
      role: 'Risk Tactical Lead',
      phase: 3,
      mood: 'Vigilant',
      avatarBg: 'bg-yellow-300',
      avatarBorder: 'border-black',
      avatarIcon: Shield,
      iconColor: 'text-rose-600',
      badge: 'TACTICIAN',
      badgeBg: 'bg-rose-500 text-white',
      quote: 'Deploy ISO 27005 treatment powers: Mitigate, Avoid, Transfer, or Accept!',
      bio: 'Monitoring the Risk Radar to safeguard Lumina HQ infrastructure.',
      stats: { authority: 95, threatLevel: 10, alignment: 'Ally' }
    }
  ],
  4: [
    {
      id: 'agent_vigil',
      name: 'Agent Vigil',
      title: 'Internal Compliance Officer',
      role: 'Policy Patrol Lead',
      phase: 4,
      mood: 'Vigilant',
      avatarBg: 'bg-amber-300',
      avatarBorder: 'border-black',
      avatarIcon: ShieldCheck,
      iconColor: 'text-black',
      badge: 'COMPLIANCE',
      badgeBg: 'bg-amber-500 text-black',
      quote: 'Security policies are useless if staff leak passwords over open Wi-Fi! Intercept violations!',
      bio: 'Strict policy auditor keeping Lumina staff vigilant against phishing and leaks.',
      stats: { authority: 88, threatLevel: 40, alignment: 'Ally' }
    },
    {
      id: 'careless_user',
      name: 'Employee Alex',
      title: 'Staff Associate',
      role: 'Unwitting Risk Source',
      phase: 4,
      mood: 'Skeptical',
      avatarBg: 'bg-slate-200',
      avatarBorder: 'border-black',
      avatarIcon: User,
      iconColor: 'text-slate-700',
      badge: 'STAFF',
      badgeBg: 'bg-slate-500 text-white',
      quote: 'Is it really that dangerous to write my passwords on sticky notes?',
      bio: 'Well-meaning Lumina employee requiring ISO policy training.',
      stats: { authority: 30, threatLevel: 50, alignment: 'Neutral' }
    }
  ],
  5: [
    {
      id: 'inspector_grim',
      name: 'Inspector Grim',
      title: 'Lead External ISO Auditor',
      role: 'The Boss Auditor',
      phase: 5,
      mood: 'Demanding',
      avatarBg: 'bg-emerald-300',
      avatarBorder: 'border-black',
      avatarIcon: Eye,
      iconColor: 'text-black',
      badge: 'ISO AUDITOR',
      badgeBg: 'bg-emerald-600 text-white',
      quote: 'Show me documented evidence for Clause 6.1 risk assessment procedures! No hand-waving!',
      bio: 'Rigorous accredited ISO/IEC 27001 auditor inspecting Lumina HQ for certification.',
      stats: { authority: 100, threatLevel: 80, alignment: 'Auditor' }
    },
    {
      id: 'commander_shield',
      name: 'Commander Shield',
      title: 'Lead ISMS Architect',
      role: 'The Hero Candidate',
      phase: 5,
      mood: 'Focused',
      avatarBg: 'bg-yellow-300',
      avatarBorder: 'border-black',
      avatarIcon: Shield,
      iconColor: 'text-rose-600',
      badge: 'CHAMPION',
      badgeBg: 'bg-rose-500 text-white',
      quote: 'Our ISMS documentation is complete and verified! Prepare for certification!',
      bio: 'Defending Lumina ISMS controls in the final accreditation audit.',
      stats: { authority: 95, threatLevel: 10, alignment: 'Ally' }
    }
  ],
  6: [
    {
      id: 'hero_champion',
      name: 'Certified ISMS Hero',
      title: 'Chief Information Security Officer',
      role: 'Certified Architect',
      phase: 6,
      mood: 'Triumphant',
      avatarBg: 'bg-purple-300',
      avatarBorder: 'border-black',
      avatarIcon: Award,
      iconColor: 'text-purple-800',
      badge: 'CERTIFIED HERO',
      badgeBg: 'bg-purple-600 text-white',
      quote: 'VICTORY! Lumina HQ has achieved official ISO/IEC 27001 ISMS Certification!',
      bio: 'Master of ISO 27000 terminology, stakeholder strategy, threat treatment, and audit compliance.',
      stats: { authority: 100, threatLevel: 0, alignment: 'Ally' }
    }
  ]
};

interface CharacterSidebarProps {
  currentPhase: number;
}

export function CharacterSidebar({ currentPhase }: CharacterSidebarProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeCharIndex, setActiveCharIndex] = useState(0);

  // Reset active character index when phase changes
  useEffect(() => {
    setActiveCharIndex(0);
  }, [currentPhase]);

  const profiles = CHARACTERS[currentPhase] || CHARACTERS[1];
  const activeChar = profiles[activeCharIndex] || profiles[0];
  const Icon = activeChar.avatarIcon;

  return (
    <div className={`shrink-0 transition-all duration-300 print-hidden ${isExpanded ? 'w-full lg:w-72' : 'w-full lg:w-16'}`}>
      <div className="bg-white comic-panel p-3.5 h-full flex flex-col justify-between relative">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-3">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-7 h-7 bg-rose-500 text-yellow-300 rounded-lg border-2 border-black flex items-center justify-center font-bangers shrink-0 shadow-[1px_1px_0px_0px_#000]">
              <User size={16} />
            </div>
            {isExpanded && (
              <h3 className="font-bangers text-base text-black tracking-wide uppercase truncate">
                EPISODE CAST & DIALOGUE
              </h3>
            )}
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-7 h-7 bg-yellow-300 hover:bg-yellow-400 border-2 border-black rounded-lg flex items-center justify-center text-black font-bold shadow-[1px_1px_0px_0px_#000] comic-button shrink-0"
            title={isExpanded ? 'Minimize Sidebar' : 'Expand Sidebar'}
          >
            {isExpanded ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
        </div>

        {/* Character Switcher Tabs */}
        {isExpanded && profiles.length > 1 && (
          <div className="flex items-center gap-1.5 mb-3 bg-slate-100 p-1 rounded-xl border-2 border-black">
            {profiles.map((char, idx) => (
              <button
                key={char.id}
                onClick={() => setActiveCharIndex(idx)}
                className={`flex-1 font-bangers text-xs py-1 rounded-lg border-2 border-black transition-all ${
                  activeCharIndex === idx
                    ? 'bg-rose-500 text-white shadow-[2px_2px_0px_0px_#000]'
                    : 'bg-white text-black hover:bg-yellow-200'
                }`}
              >
                {char.name.split(' ')[0]}
              </button>
            ))}
          </div>
        )}

        {/* Character Portrait Box */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeChar.id + currentPhase}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col items-center"
          >
            {/* Avatar Visual Icon Shield */}
            <div className="relative mb-3 group">
              <div className={`w-20 h-20 md:w-24 md:h-24 ${activeChar.avatarBg} rounded-2xl border-4 ${activeChar.avatarBorder} flex items-center justify-center shadow-[4px_4px_0px_0px_#000] relative overflow-hidden transition-transform group-hover:scale-105`}>
                {/* Background Rays Effect */}
                <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:8px_8px] opacity-10 pointer-events-none" />

                <Icon size={44} className={`${activeChar.iconColor} relative z-10 drop-shadow-[2px_2px_0px_#000]`} />
              </div>

              {/* Mood Indicator Chip */}
              <div className="absolute -bottom-2 -right-1 bg-black text-yellow-300 font-bangers text-[10px] px-2 py-0.5 rounded-full border-2 border-white uppercase shadow-[2px_2px_0px_0px_#000]">
                MOOD: {activeChar.mood}
              </div>
            </div>

            {/* Character Info */}
            {isExpanded && (
              <div className="w-full text-center space-y-1 mb-3">
                <span className={`inline-block font-bangers text-xs px-2.5 py-0.5 rounded-md border-2 border-black shadow-[1px_1px_0px_0px_#000] uppercase mb-1 ${activeChar.badgeBg}`}>
                  {activeChar.badge}
                </span>

                <h4 className="font-bangers text-xl text-black leading-none tracking-wide uppercase">
                  {activeChar.name}
                </h4>

                <p className="font-extrabold text-xs text-rose-600 uppercase">
                  {activeChar.title}
                </p>

                <p className="text-[11px] font-medium text-slate-600 leading-snug px-1">
                  {activeChar.bio}
                </p>
              </div>
            )}

            {/* Dialogue Bubble */}
            {isExpanded && (
              <div className="w-full bg-yellow-100 border-2 border-black p-3 rounded-2xl relative shadow-[3px_3px_0px_0px_#000] mb-3">
                {/* Speech Bubble Tail */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-yellow-100 border-t-2 border-l-2 border-black rotate-45" />

                <div className="flex items-center gap-1.5 mb-1 text-rose-600">
                  <MessageSquare size={14} className="fill-rose-600 text-rose-600" />
                  <span className="font-bangers text-xs uppercase tracking-wider text-black">
                    ACTIVE DIALOGUE:
                  </span>
                </div>

                <p className="font-bold text-xs text-black italic leading-snug">
                  "{activeChar.quote}"
                </p>
              </div>
            )}

            {/* Stats Breakdown Bar */}
            {isExpanded && (
              <div className="w-full bg-slate-50 border-2 border-black p-2.5 rounded-xl space-y-1.5 text-xs font-bangers">
                <div className="flex justify-between items-center text-slate-700">
                  <span>AUTHORITY:</span>
                  <div className="w-24 bg-slate-200 h-2 rounded-full overflow-hidden border border-black">
                    <div className="bg-rose-500 h-full" style={{ width: `${activeChar.stats.authority}%` }} />
                  </div>
                </div>

                <div className="flex justify-between items-center text-slate-700">
                  <span>ALIGNMENT:</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] border border-black ${
                    activeChar.stats.alignment === 'Ally' ? 'bg-emerald-300 text-black' :
                    activeChar.stats.alignment === 'Opponent' ? 'bg-rose-500 text-white' :
                    activeChar.stats.alignment === 'Auditor' ? 'bg-purple-300 text-black' :
                    'bg-cyan-300 text-black'
                  }`}>
                    {activeChar.stats.alignment}
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
