import React, { useState } from 'react';
import { CharacterRole, UserProfile } from '../types';
import { Shield, Award, Briefcase, UserCheck, ArrowRight } from 'lucide-react';

interface OnboardingModalProps {
  onStartSimulation: (profile: Omit<UserProfile, 'startTime' | 'totalTimeSpentSeconds'>) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onStartSimulation }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState<CharacterRole>('compliance_officer');

  const roles: { id: CharacterRole; title: string; desc: string; icon: any }[] = [
    {
      id: 'compliance_officer',
      title: 'Captain Compliance',
      desc: 'Expert in ISO standards, audits, and governance oversight.',
      icon: Shield
    },
    {
      id: 'sustainability_director',
      title: 'Eco-Director Maya',
      desc: 'Champion of environmental stewardship and circular supply chains.',
      icon: Award
    },
    {
      id: 'ethical_cfo',
      title: 'Ethical CFO Leo',
      desc: 'Balances financial viability with rigorous corporate responsibility.',
      icon: Briefcase
    },
    {
      id: 'social_auditor',
      title: 'Social Auditor Sam',
      desc: 'Specializes in human rights due diligence and labor standards.',
      icon: UserCheck
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onStartSimulation({
      name: name.trim(),
      role,
      avatar: role,
      ethicalScore: 80, // starting ethical score
      completedChapters: [],
      currentChapterId: 'ch-1',
      quizScores: {},
      decisionsMade: {},
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        {/* Header */}
        <div className="bg-yellow-300 p-6 border-b-4 border-black text-center space-y-2">
          <span className="bg-black text-white text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest">
            Interactive Academy
          </span>
          <h2 className="text-3xl font-black text-gray-900">ISO 26001 Quest</h2>
          <p className="text-sm font-bold text-gray-800">
            Set up your professional profile before entering the simulation.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-900 uppercase">Your Name / Agent Callsign</label>
            <input
              type="text"
              required
              placeholder="e.g., Alex Vance or Inspector Jordan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 rounded-2xl border-3 border-black font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-black text-gray-900 uppercase">Select Your Professional Avatar</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {roles.map((r) => {
                const IconComponent = r.icon;
                const isSelected = role === r.id;
                return (
                  <div
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    className={`p-4 rounded-2xl border-3 border-black cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-yellow-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -translate-y-0.5'
                        : 'bg-white hover:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-xl border-2 border-black ${isSelected ? 'bg-black text-yellow-300' : 'bg-gray-100 text-black'}`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-black text-gray-900">{r.title}</h4>
                        <p className="text-xs font-medium text-gray-600 mt-1">{r.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={!name.trim()}
              className={`flex items-center space-x-2 px-8 py-4 font-black rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all ${
                name.trim()
                  ? 'bg-yellow-400 hover:bg-yellow-300 text-black cursor-pointer transform hover:-translate-y-0.5'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <span>Begin 45-Min ISO 26001 Journey</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
