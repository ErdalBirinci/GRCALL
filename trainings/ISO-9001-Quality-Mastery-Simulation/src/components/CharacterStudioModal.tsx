import React, { useState } from 'react';
import { X, Volume2, UserCheck, Shield, Award, Sparkles } from 'lucide-react';
import { CHARACTERS } from '../data/charactersAndBadges';
import { CharacterAvatar } from './CharacterAvatar';
import { playComicPop, playZapSound } from '../utils/audio';

interface CharacterStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CharacterDetails {
  id: string;
  bio: string;
  catchphrase: string;
  isoClauseAffiliation: string;
  personalityTraits: string[];
  soundType: 'hero' | 'strict' | 'thoughtful' | 'happy' | 'determined';
}

const EXTENDED_CHARACTER_DETAILS: Record<string, CharacterDetails> = {
  nova: {
    id: 'nova',
    bio: 'Inspector Nova is a seasoned IRCA Certified ISO 9001 Lead Auditor with 15+ years evaluating aerospace and high-tech manufacturing plants. Known for discovering hidden nonconformities with laser precision.',
    catchphrase: 'Show me the objective evidence or step aside!',
    isoClauseAffiliation: 'Clause 9.2 (Internal Audit) & Clause 10.2 (CAPA)',
    personalityTraits: ['Uncompromising', 'Methodical', 'Sharp-Eyed', 'Fair'],
    soundType: 'hero',
  },
  victor: {
    id: 'victor',
    bio: 'CEO Victor Vance leads Titan Dynamics Inc. Formerly skeptical of ISO bureaucracy, Victor experienced a quality transformation after learning how Clause 5 drives executive strategy.',
    catchphrase: 'Quality is not an expense—it is our growth engine!',
    isoClauseAffiliation: 'Clause 5.1 (Leadership & Top Management Commitment)',
    personalityTraits: ['Visionary', 'Decisive', 'Results-Driven', 'Strategic'],
    soundType: 'determined',
  },
  maya: {
    id: 'maya',
    bio: 'Operations & Process Manager Maya Lin manages the main assembly line. She mastered Clause 8.1 process controls and reduced shop floor scrap rates by 40%.',
    catchphrase: 'If the process interaction isn’t mapped, the output won’t hold.',
    isoClauseAffiliation: 'Clause 8.1 (Operational Planning & Control)',
    personalityTraits: ['Analytical', 'Pragmatic', 'Calm Under Pressure', 'Process-Minded'],
    soundType: 'thoughtful',
  },
  kai: {
    id: 'kai',
    bio: 'Dr. Kai Thorne oversees R&D. He created Titan Dynamics’ design control gate system, balancing rapid innovation with strict Clause 8.3 verification standards.',
    catchphrase: 'Verification asks if we built it right; Validation proves it works in space.',
    isoClauseAffiliation: 'Clause 8.3 (Design & Development of Products)',
    personalityTraits: ['Innovative', 'Scientific', 'Meticulous', 'Creative'],
    soundType: 'thoughtful',
  },
  sam: {
    id: 'sam',
    bio: 'Supply Chain Director Sam Sterling keeps vendors accountable under Clause 8.4. He built Titan Dynamics’ Approved Supplier List and penalty rubric.',
    catchphrase: 'A single non-conforming screw can bring down an entire rocket.',
    isoClauseAffiliation: 'Clause 8.4 (Control of Externally Provided Processes)',
    personalityTraits: ['Strict', 'Vigilant', 'Cost-Conscious', 'Direct'],
    soundType: 'strict',
  },
  sarah: {
    id: 'sarah',
    bio: 'Director Sarah Vance is the Senior Registrar Assessor from the National Accreditation Board. She conducts external surveillance audits to grant ISO 9001 certificates.',
    catchphrase: 'Conformity is proven through documented records, not empty promises.',
    isoClauseAffiliation: 'Clause 9.3 (Management Review & Surveillance)',
    personalityTraits: ['Dignified', 'Objective', 'Insightful', 'Authoritative'],
    soundType: 'happy',
  },
};

export const CharacterStudioModal: React.FC<CharacterStudioModalProps> = ({ isOpen, onClose }) => {
  const [selectedId, setSelectedId] = useState<string>('nova');

  if (!isOpen) return null;

  const activeChar = CHARACTERS[selectedId] || CHARACTERS['nova'];
  const activeDetails = EXTENDED_CHARACTER_DETAILS[selectedId] || EXTENDED_CHARACTER_DETAILS['nova'];

  const handlePlayVoice = () => {
    playZapSound();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-amber-100 border-4 border-black rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        {/* Modal Header */}
        <div className="bg-amber-300 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black text-yellow-300 border-2 border-black flex items-center justify-center font-black">
              🎭
            </div>
            <div>
              <h2 className="text-xl font-black text-black tracking-tight uppercase">
                TITAN DYNAMICS ISO 9001 CAST GALLERY
              </h2>
              <p className="text-xs font-bold text-gray-800">
                Explore Character Bios, Catchphrases & ISO Clause Affiliations
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              playComicPop();
              onClose();
            }}
            className="w-10 h-10 rounded-xl bg-rose-400 hover:bg-rose-300 border-2 border-black flex items-center justify-center font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 md:p-6 flex-1 overflow-y-auto space-y-6">
          {/* Character Avatar Picker Row */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {Object.values(CHARACTERS).map((char) => {
              const isSelected = char.id === selectedId;
              return (
                <button
                  key={char.id}
                  onClick={() => {
                    playComicPop();
                    setSelectedId(char.id);
                  }}
                  className={`p-2 rounded-xl border-3 border-black flex flex-col items-center gap-1.5 transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                    isSelected
                      ? 'bg-yellow-300 scale-105 ring-4 ring-black z-10'
                      : 'bg-white hover:bg-amber-50'
                  }`}
                >
                  <CharacterAvatar characterId={char.id} expression="hero" size="sm" />
                  <span className="font-black text-xs text-black text-center line-clamp-1">
                    {char.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Character Profile Display */}
          <div className="bg-white border-4 border-black rounded-2xl p-5 md:p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row gap-6">
            {/* Left Avatar Showcase */}
            <div className="flex flex-col items-center justify-center p-4 bg-amber-50 border-3 border-black rounded-xl text-center md:w-1/3">
              <div className="mb-3 transform hover:scale-105 transition-transform">
                <CharacterAvatar characterId={activeChar.id} expression="hero" size="lg" />
              </div>
              <h3 className="text-xl font-black text-black">{activeChar.name}</h3>
              <p className="text-xs font-bold text-gray-700 mt-1">{activeChar.role}</p>

              <button
                onClick={handlePlayVoice}
                className="mt-4 px-3 py-1.5 bg-yellow-400 hover:bg-yellow-300 rounded-xl border-2 border-black font-black text-xs text-black flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
              >
                <Volume2 className="w-4 h-4 text-black" />
                <span>Play Catchphrase Sound</span>
              </button>
            </div>

            {/* Right Details & Bio */}
            <div className="flex-1 space-y-4">
              {/* Catchphrase Speech Bubble */}
              <div className="bg-yellow-200 border-3 border-black rounded-xl p-4 relative shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <span className="font-black text-[10px] text-amber-900 uppercase tracking-widest block mb-1">
                  CHARACTER CATCHPHRASE:
                </span>
                <p className="text-sm md:text-base font-black text-black italic">
                  "{activeDetails.catchphrase}"
                </p>
              </div>

              {/* Bio */}
              <div>
                <h4 className="font-black text-xs text-gray-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <UserCheck className="w-4 h-4 text-black" /> Background & ISO Role
                </h4>
                <p className="text-sm font-bold text-black leading-relaxed bg-amber-50 p-3 rounded-xl border-2 border-black">
                  {activeDetails.bio}
                </p>
              </div>

              {/* ISO Affiliation & Traits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-cyan-50 border-2 border-black rounded-xl p-3">
                  <span className="font-black text-[10px] text-cyan-900 uppercase tracking-widest block mb-1 flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5" /> ISO 9001 Specialty:
                  </span>
                  <p className="text-xs font-black text-black">
                    {activeDetails.isoClauseAffiliation}
                  </p>
                </div>

                <div className="bg-emerald-50 border-2 border-black rounded-xl p-3">
                  <span className="font-black text-[10px] text-emerald-900 uppercase tracking-widest block mb-1 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Key Traits:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {activeDetails.personalityTraits.map((trait, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-black px-2 py-0.5 rounded bg-white border border-black text-black"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
