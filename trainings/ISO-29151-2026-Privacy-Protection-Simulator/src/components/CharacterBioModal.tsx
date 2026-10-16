import React, { useState } from 'react';
import { X, Users, Sparkles, Shield, Volume2, Lock, CheckCircle2, ChevronRight, Award } from 'lucide-react';
import { CharacterId, CharacterEmotion } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { CHARACTER_BIOS, CharacterBio } from '../data/characterBiosData';
import { soundManager } from '../utils/audioUtils';

interface CharacterBioModalProps {
  currentChapter: number;
  onClose: () => void;
}

export const CharacterBioModal: React.FC<CharacterBioModalProps> = ({ currentChapter, onClose }) => {
  const [selectedCharacterId, setSelectedCharacterId] = useState<CharacterId>('lexi');
  const [activeEmotion, setActiveEmotion] = useState<CharacterEmotion>('normal');

  const selectedBio: CharacterBio =
    CHARACTER_BIOS.find((b) => b.id === selectedCharacterId) || CHARACTER_BIOS[0];

  const isUnlocked = currentChapter >= selectedBio.unlockedAtChapter;

  const handleSelectCharacter = (bio: CharacterBio) => {
    soundManager.playPop();
    setSelectedCharacterId(bio.id);
    setActiveEmotion('normal');
  };

  const handlePlayVoice = () => {
    switch (selectedBio.signatureSound) {
      case 'chime': soundManager.playSuccess(); break;
      case 'swoosh': soundManager.playSwoosh(); break;
      case 'alert': soundManager.playAlert(); break;
      case 'success': soundManager.playSuccess(); break;
      default: soundManager.playPop(); break;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-[10px_10px_0px_0px_#FFE600] overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header Banner */}
        <div className="bg-yellow-300 text-black p-4 sm:p-5 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-300 p-2 rounded-xl border-2 border-black -skew-x-6 shadow-[2px_2px_0px_0px_#FF3366]">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="bg-black text-yellow-300 text-[10px] font-black px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                ISO 29151 PERSONA DIRECTORY
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-black mt-0.5">
                NOVA CORP PRIVACY TEAM & CAST
              </h2>
            </div>
          </div>
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-white hover:bg-gray-100 p-2 rounded-full border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-transform hover:scale-105"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Container */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          {/* Sidebar / Top Roster selector */}
          <div className="w-full md:w-80 bg-amber-50/80 border-b-4 md:border-b-0 md:border-r-4 border-black p-4 overflow-x-auto md:overflow-y-auto space-y-3 flex md:flex-col gap-3 md:gap-0 flex-shrink-0">
            <p className="text-xs font-black uppercase tracking-wider text-purple-900 hidden md:block mb-1">
              Select Character ({CHARACTER_BIOS.filter((b) => currentChapter >= b.unlockedAtChapter).length}/{CHARACTER_BIOS.length} Unlocked)
            </p>

            {CHARACTER_BIOS.map((bio) => {
              const unlocked = currentChapter >= bio.unlockedAtChapter;
              const isSelected = selectedCharacterId === bio.id;

              return (
                <button
                  key={bio.id}
                  onClick={() => handleSelectCharacter(bio)}
                  className={`w-full text-left p-3 rounded-2xl border-3 border-black transition-all cursor-pointer flex items-center gap-3 flex-shrink-0 relative overflow-hidden ${
                    isSelected
                      ? 'bg-yellow-300 shadow-[4px_4px_0px_0px_#000] scale-[1.02] ring-2 ring-black'
                      : unlocked
                      ? 'bg-white hover:bg-yellow-100 text-black shadow-[2px_2px_0px_0px_#000]'
                      : 'bg-gray-200 text-gray-600 opacity-75 shadow-[2px_2px_0px_0px_#000]'
                  }`}
                >
                  <CharacterAvatar character={bio.id} emotion="normal" size="sm" showName={false} />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h3 className="text-xs font-black text-black truncate">{bio.name}</h3>
                      {unlocked ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-[10px] font-bold text-gray-700 truncate">{bio.title}</p>
                    <span className="inline-block text-[9px] font-black uppercase text-purple-900 bg-purple-100 px-1.5 py-0.5 rounded border border-black mt-1">
                      {unlocked ? 'Unlocked' : `Ch ${bio.unlockedAtChapter} Required`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Selected Character Bio Detail Panel */}
          <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-6 bg-white">
            {/* Top Identity Banner */}
            <div className={`p-5 rounded-2xl border-3 border-black shadow-[6px_6px_0px_0px_#000] bg-gradient-to-r ${selectedBio.bgGradient} flex flex-col sm:flex-row items-center gap-5 relative overflow-hidden`}>
              <div className="flex flex-col items-center flex-shrink-0">
                <CharacterAvatar character={selectedBio.id} emotion={activeEmotion} size="lg" showName={false} />

                {/* Expression Selector */}
                <div className="mt-3 bg-white p-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex gap-1">
                  {(['normal', 'happy', 'thinking', 'shocked', 'confident', 'angry'] as CharacterEmotion[]).map((em) => (
                    <button
                      key={em}
                      onClick={() => {
                        soundManager.playPop();
                        setActiveEmotion(em);
                      }}
                      title={`Expression: ${em}`}
                      className={`px-1.5 py-0.5 text-[10px] font-black rounded border border-black uppercase cursor-pointer ${
                        activeEmotion === em ? 'bg-black text-yellow-300' : 'bg-gray-100 text-black hover:bg-gray-200'
                      }`}
                    >
                      {em.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left space-y-2">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className={`text-xs font-black px-2.5 py-0.5 rounded-md border border-black shadow-[2px_2px_0px_0px_#000] ${selectedBio.badgeTagBg}`}>
                    {selectedBio.title}
                  </span>
                  {!isUnlocked && (
                    <span className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded border border-black uppercase flex items-center gap-1">
                      <Lock className="w-3 h-3" />
                      Unlocks in Chapter {selectedBio.unlockedAtChapter}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-black text-black tracking-tight">{selectedBio.name}</h3>

                {/* Speech Bubble Quote */}
                <div className="bg-white border-3 border-black p-3 rounded-2xl shadow-[3px_3px_0px_0px_#000] relative">
                  <p className="text-xs font-extrabold text-black italic">
                    "{selectedBio.quote}"
                  </p>
                </div>

                <div className="pt-1 flex justify-center sm:justify-start">
                  <button
                    onClick={handlePlayVoice}
                    className="bg-black hover:bg-gray-800 text-yellow-300 text-xs font-black px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-105"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-yellow-300" />
                    <span>AUDIO AUDIO SIGNAL</span>
                  </button>
                </div>
              </div>
            </div>

            {/* ISO Specialty & Bio Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-purple-50 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] space-y-2">
                <div className="flex items-center gap-2 font-black text-xs text-purple-900 uppercase">
                  <Shield className="w-4 h-4 text-purple-700" />
                  <span>ISO 29151 CLAUSE SPECIALTY</span>
                </div>
                <p className="text-sm font-black text-black">{selectedBio.isoClauseSpecialty}</p>
                <p className="text-xs font-bold text-gray-700 leading-relaxed mt-1">{selectedBio.privacyRoleInIso29151}</p>
              </div>

              <div className="bg-cyan-50 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] space-y-2">
                <div className="flex items-center gap-2 font-black text-xs text-cyan-900 uppercase">
                  <Sparkles className="w-4 h-4 text-cyan-700" />
                  <span>CHARACTER BACKGROUND & ORIGIN</span>
                </div>
                <p className="text-xs font-bold text-black leading-relaxed">{selectedBio.bioSummary}</p>
                
                {/* Traits */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {selectedBio.personalityTraits.map((trait, idx) => (
                    <span key={idx} className="bg-white text-black font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                      ★ {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Key ISO 29151 Principles Handled */}
            <div className="bg-amber-50 border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_#000] space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-2">
                <Award className="w-4 h-4 text-yellow-600" />
                <span>CORE ISO/IEC 29151 GUIDING PRINCIPLES</span>
              </h4>

              <div className="space-y-2">
                {selectedBio.keyPrinciples.map((principle, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border-2 border-black flex items-start gap-2 text-xs font-extrabold text-black shadow-[2px_2px_0px_0px_#000]">
                    <ChevronRight className="w-4 h-4 text-purple-700 flex-shrink-0 mt-0.5" />
                    <span>{principle}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
