import React, { useState } from 'react';
import { X, User, Building, Save } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  companyName: string;
  onSave: (name: string, company: string) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  userName,
  companyName,
  onSave,
}) => {
  const [nameInput, setNameInput] = useState(userName);
  const [companyInput, setCompanyInput] = useState(companyName);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playCorrect();
    onSave(nameInput || 'Maya Tan', companyInput || 'Lion City Enterprise');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-amber-100 border-4 border-black rounded-2xl w-full max-w-md shadow-[10px_10px_0px_#000] overflow-hidden">
        <div className="bg-amber-400 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-6 h-6 stroke-[2.5]" />
            <h3 className="font-mono font-extrabold text-base text-black uppercase">
              TRAINEE CREDENTIAL PROFILE
            </h3>
          </div>
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="p-1 bg-red-500 text-white border-2 border-black rounded"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-mono font-extrabold text-black uppercase mb-1">
              FULL TRAINEE NAME (FOR CERTIFICATE)
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full bg-white border-2 border-black rounded-lg pl-9 pr-3 py-2 text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-[2px_2px_0_#000]"
                placeholder="e.g. Maya Tan / Johnathan Lim"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono font-extrabold text-black uppercase mb-1">
              COMPANY / ORGANIZATION NAME
            </label>
            <div className="relative">
              <Building className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={companyInput}
                onChange={(e) => setCompanyInput(e.target.value)}
                className="w-full bg-white border-2 border-black rounded-lg pl-9 pr-3 py-2 text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-[2px_2px_0_#000]"
                placeholder="e.g. Lion City Tech Pte Ltd"
              />
            </div>
          </div>

          <div className="bg-yellow-200 border-2 border-black p-3 rounded-lg text-xs font-medium text-black">
            💡 This name and company title will appear on your official <strong>PDPA Certified Data Protection Practitioner Certificate</strong> upon completing the assessment.
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-emerald-400 hover:bg-emerald-300 text-black font-mono font-extrabold text-sm py-2.5 rounded-lg border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center gap-2 active:translate-y-0.5 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>SAVE PROFILE CREDENTIALS</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
