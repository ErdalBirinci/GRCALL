import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, X, Save, RotateCcw } from 'lucide-react';
import { User } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  onSaveUser: (user: User) => void;
  onResetGame: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  user,
  onSaveUser,
  onResetGame
}) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [role, setRole] = useState(user.role);

  const handleSave = () => {
    onSaveUser({ firstName, lastName, role });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0f172a]/75 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-[#fffdf0] rounded-2xl w-full max-w-md shadow-[8px_8px_0px_#0f172a] overflow-hidden border-[4px] border-[#0f172a]"
          >
            <div className="p-5 border-b-[3px] border-[#0f172a] bg-[#facc15] flex items-center justify-between">
              <div className="flex items-center gap-3 text-[#0f172a]">
                <div className="w-8 h-8 bg-white border-[2px] border-[#0f172a] rounded-lg flex items-center justify-center shadow-[2px_2px_0px_#0f172a]">
                  <Settings className="w-5 h-5 text-[#0f172a]" />
                </div>
                <h2 className="text-xl font-bold font-heading uppercase text-[#0f172a]">HERO CONFIGURATION</h2>
              </div>
              <button
                onClick={onClose}
                className="bg-white text-[#0f172a] border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a] hover:bg-[#ef4444] hover:text-white transition-colors p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-bold font-heading text-white bg-[#06b6d4] border border-[#0f172a] px-2 py-0.5 rounded uppercase">
                  AGENT PROFILE
                </span>
                
                <div>
                  <label className="block text-xs font-bold font-heading text-[#0f172a] uppercase mb-1">First Name</label>
                  <input 
                    type="text" 
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border-[2.5px] border-[#0f172a] bg-white shadow-[2px_2px_0px_#0f172a] font-semibold focus:outline-none focus:bg-[#fef08a] transition-all text-[#0f172a]"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold font-heading text-[#0f172a] uppercase mb-1">Last Name</label>
                  <input 
                    type="text" 
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border-[2.5px] border-[#0f172a] bg-white shadow-[2px_2px_0px_#0f172a] font-semibold focus:outline-none focus:bg-[#fef08a] transition-all text-[#0f172a]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold font-heading text-[#0f172a] uppercase mb-1">Hero Title / Role</label>
                  <input 
                    type="text" 
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border-[2.5px] border-[#0f172a] bg-white shadow-[2px_2px_0px_#0f172a] font-semibold focus:outline-none focus:bg-[#fef08a] transition-all text-[#0f172a]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t-[3px] border-[#0f172a] space-y-3">
                <span className="text-xs font-bold font-heading text-white bg-[#ef4444] border border-[#0f172a] px-2 py-0.5 rounded uppercase">
                  RESET DATA
                </span>
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure you want to reset all game progress? This action cannot be undone.")) {
                      onResetGame();
                      onClose();
                    }
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#fee2e2] text-[#ef4444] border-[2.5px] border-[#0f172a] shadow-[3px_3px_0px_#0f172a] hover:bg-[#ef4444] hover:text-white py-2.5 rounded-xl font-bold font-heading uppercase transition-all cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  RESET GAME PROGRESS
                </button>
              </div>
            </div>

            <div className="p-4 border-t-[3px] border-[#0f172a] bg-white flex justify-end gap-3">
              <button 
                onClick={onClose}
                className="comic-btn-secondary text-xs py-2 px-4"
              >
                CANCEL
              </button>
              <button 
                onClick={handleSave}
                className="comic-btn-primary text-xs py-2 px-4 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                SAVE PROFILE
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

