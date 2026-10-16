import React, { useState } from 'react';
import { Shield, Award, Zap, Sparkles, ChevronRight } from 'lucide-react';
import { UserProfile } from '../types';
import { soundFX } from '../utils/sound';

interface WelcomeScreenProps {
  onStart: (profile: Partial<UserProfile>) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('🕵️‍♂️');
  const [title, setTitle] = useState('Data Detective');

  const avatars = ['🕵️‍♂️', '👩‍💻', '⚖️', '🦊', '🚀', '⭐'];
  const titles = ['Data Detective', 'Privacy Advocate', 'DPO Master', 'Cyber Guardian', 'Compliance Chief'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    soundFX.playTriumphant();
    onStart({ name: name.trim(), avatar, title });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-3xl w-full max-w-xl shadow-[10px_10px_0_0_rgba(0,0,0,1)] p-8 space-y-8 relative overflow-hidden">
        
        {/* Comic Header badge */}
        <div className="absolute top-0 right-0 bg-yellow-400 text-black font-black px-6 py-2 border-b-3 border-l-3 border-black rounded-bl-2xl text-xs uppercase tracking-wider rotate-3">
          LGPD Law 13.709 • Brazil
        </div>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-yellow-400 border-4 border-black rounded-2xl flex items-center justify-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] rotate-[-4deg]">
            <Shield className="w-9 h-9 text-black fill-yellow-200" />
          </div>
          <div>
            <div className="text-xs bg-black text-yellow-300 font-bold px-2.5 py-0.5 rounded uppercase tracking-widest inline-block mb-1">
              Interactive Comic Training
            </div>
            <h1 className="text-3xl font-black text-black font-mono uppercase tracking-tight">LGPD Hero Quest</h1>
          </div>
        </div>

        <p className="text-sm md:text-base font-bold text-gray-800 leading-relaxed">
          Welcome to SambaCorp! As the newly appointed Data Protection Officer (DPO), you must navigate extraterritorial jurisdiction, secure lawful bases, defend data subject rights, and survive high-stakes privacy crisis simulations.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-black uppercase tracking-wider">Your DPO Hero Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Inspector Silva"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border-3 border-black rounded-xl px-4 py-3 font-bold text-black focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-[3px_3px_0_0_rgba(0,0,0,1)] text-base"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-black uppercase tracking-wider">Choose Your Avatar</label>
            <div className="flex flex-wrap gap-3">
              {avatars.map(av => (
                <button
                  type="button"
                  key={av}
                  onClick={() => { soundFX.playClick(); setAvatar(av); }}
                  className={`w-12 h-12 rounded-xl border-3 border-black flex items-center justify-center text-2xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer transition-transform ${
                    avatar === av ? 'bg-yellow-300 scale-110' : 'bg-white hover:bg-amber-100'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-black uppercase tracking-wider">Professional DPO Title</label>
            <select
              value={title}
              onChange={(e) => { soundFX.playClick(); setTitle(e.target.value); }}
              className="w-full bg-white border-3 border-black rounded-xl px-4 py-3 font-bold text-black focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-[3px_3px_0_0_rgba(0,0,0,1)] text-sm cursor-pointer"
            >
              {titles.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-black py-4 px-6 rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all uppercase text-base flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Start Heroic Journey</span>
            <ChevronRight className="w-5 h-5 stroke-[3]" />
          </button>
        </form>

      </div>
    </div>
  );
};
