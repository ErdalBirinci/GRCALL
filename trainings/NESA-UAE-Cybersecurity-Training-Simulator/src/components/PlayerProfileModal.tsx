import React, { useState } from 'react';
import { PlayerState } from '../types';
import { User, Award, Shield, Clock, RefreshCw, X, Save, Sparkles } from 'lucide-react';

interface Props {
  playerState: PlayerState;
  onUpdateProfile: (name: string, organization: string) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const PlayerProfileModal: React.FC<Props> = ({
  playerState,
  onUpdateProfile,
  onResetProgress,
  onClose,
}) => {
  const [name, setName] = useState(playerState.name);
  const [organization, setOrganization] = useState(playerState.organization);
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSave = () => {
    onUpdateProfile(name, organization);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2000);
  };

  const formatTime = (secs: number) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    return `${hrs} Hours ${mins} Minutes`;
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="app-panel bg-white p-6 rounded-2xl border-3 border-black max-w-lg w-full space-y-5 bg-halftone-dots app-pop shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b-3 border-black pb-3">
          <div className="flex items-center gap-2">
            <User className="w-7 h-7 text-yellow-500" />
            <h3 className="font-app-header text-2xl text-black">
              CYBER GUARDIAN PROFILE
            </h3>
          </div>
          <button
            onClick={onClose}
            className="app-btn bg-rose-500 text-white p-1 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Profile Inputs */}
        <div className="space-y-3">
          <div>
            <label className="font-app-header text-sm text-black block mb-1">
              Guardian Full Name:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full font-sans-ui p-2.5 rounded-xl border-2 border-black bg-white font-semibold text-sm shadow"
              placeholder="e.g. Captain Tariq Al-Mansoori"
            />
          </div>

          <div>
            <label className="font-app-header text-sm text-black block mb-1">
              Organization / Entity Name:
            </label>
            <input
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="w-full font-sans-ui p-2.5 rounded-xl border-2 border-black bg-white font-semibold text-sm shadow"
              placeholder="e.g. Emirates National Energy Authority"
            />
          </div>
        </div>

        {/* Player Stats Grid */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-yellow-100 p-3 rounded-xl border-2 border-black font-sans-ui text-xs">
            <span className="font-bold text-black block">Level & XP:</span>
            <span className="font-app-header text-base text-black">
              Level {playerState.level} ({playerState.xp} XP)
            </span>
          </div>

          <div className="bg-cyan-100 p-3 rounded-xl border-2 border-black font-sans-ui text-xs">
            <span className="font-bold text-black block">Assigned NESA Tier:</span>
            <span className="font-app-header text-base text-black">
              {playerState.assignedTier}
            </span>
          </div>

          <div className="bg-purple-100 p-3 rounded-xl border-2 border-black font-sans-ui text-xs">
            <span className="font-bold text-black block">Training Time Spent:</span>
            <span className="font-app-header text-base text-black">
              {formatTime(playerState.timeSpentSeconds)}
            </span>
          </div>

          <div className="bg-emerald-100 p-3 rounded-xl border-2 border-black font-sans-ui text-xs">
            <span className="font-bold text-black block">Unlocked Badges:</span>
            <span className="font-app-header text-base text-black">
              {playerState.unlockedBadgeIds.length} / 12 Badges
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-3 border-t-2 border-black/20">
          <button
            onClick={onResetProgress}
            className="app-btn bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-xl text-xs flex items-center gap-1 font-bold"
          >
            <RefreshCw className="w-4 h-4" /> Reset Progress
          </button>

          <button
            onClick={handleSave}
            className="app-btn bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-2 rounded-xl text-base flex items-center gap-2 font-bold"
          >
            <Save className="w-5 h-5" /> Save Changes
          </button>
        </div>

        {savedMessage && (
          <p className="text-center font-app-header text-sm text-emerald-600 bg-emerald-100 p-2 rounded-lg border border-emerald-400">
            ✓ Profile saved successfully!
          </p>
        )}
      </div>
    </div>
  );
};
