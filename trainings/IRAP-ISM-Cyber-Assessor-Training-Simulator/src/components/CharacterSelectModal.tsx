import React, { useState } from 'react';
import { CHARACTERS } from '../data/charactersData';
import { Shield, ShieldAlert, FileCheck2, Building2, Skull, ArrowRight } from 'lucide-react';

interface CharacterSelectModalProps {
  onSelectCharacter: (characterId: string, userName: string, userRole: string) => void;
}

export const CharacterSelectModal: React.FC<CharacterSelectModalProps> = ({ onSelectCharacter }) => {
  const [selectedCharId, setSelectedCharId] = useState<string>('jack');
  const [name, setName] = useState<string>('Alex Cyber-Assessor');
  const [role, setRole] = useState<string>('Candidate IRAP Assessor');

  const renderIcon = (avatarId: string) => {
    switch (avatarId) {
      case 'maya':
        return <ShieldAlert className="w-8 h-8 text-cyan-600" />;
      case 'jack':
        return <FileCheck2 className="w-8 h-8 text-amber-600" />;
      case 'vance':
        return <Building2 className="w-8 h-8 text-blue-600" />;
      default:
        return <Skull className="w-8 h-8 text-rose-600" />;
    }
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectCharacter(selectedCharId, name || 'Candidate Assessor', role);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white comic-border-lg rounded-3xl max-w-2xl w-full p-6 md:p-8 relative shadow-2xl bg-halftone-yellow">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center mx-auto mb-3 font-black comic-border shadow-md">
            <Shield className="w-10 h-10" />
          </div>
          <span className="bg-slate-900 text-amber-300 text-xs font-black px-3 py-1 rounded uppercase tracking-wider comic-border">
            ASD / ACSC IRAP Training Simulator
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mt-2">
            SELECT YOUR CYBER PERSONA
          </h2>
          <p className="text-slate-600 text-xs md:text-sm font-medium mt-1">
            Choose your mentor persona and personalize your IRAP Assessor dossier.
          </p>
        </div>

        <form onSubmit={handleStart}>
          {/* User Dossier Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <div>
              <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-1">
                Your Assessor Name:
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border-2 border-slate-900 rounded-xl text-xs font-bold focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-1">
                Your Title / Agency Role:
              </label>
              <input
                type="text"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border-2 border-slate-900 rounded-xl text-xs font-bold focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Persona Cards Selection */}
          <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-2">
            Select Primary Mentor Persona:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {CHARACTERS.map((char) => {
              const isSelected = selectedCharId === char.id;

              return (
                <button
                  type="button"
                  key={char.id}
                  onClick={() => setSelectedCharId(char.id)}
                  className={`p-4 rounded-2xl border-3 text-left transition-all cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'bg-amber-400 border-slate-900 text-slate-950 font-black comic-border shadow-md'
                      : 'bg-white border-slate-900 hover:bg-slate-50 text-slate-800 shadow-[2px_2px_0px_#0f172a]'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-white border-2 border-slate-900 flex items-center justify-center shrink-0">
                    {renderIcon(char.id)}
                  </div>
                  <div>
                    <div className="text-sm font-black">{char.name}</div>
                    <div className="text-xs font-bold opacity-80">{char.role}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm md:text-base rounded-2xl border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] transition-all cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wide"
          >
            <span>Launch 45+ Minute IRAP Training Simulation 🚀</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
