import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, X, Coins, Star, Heart, Calendar } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0f172a]/75 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-[#fffdf0] rounded-2xl w-full max-w-2xl shadow-[8px_8px_0px_#0f172a] overflow-hidden border-[4px] border-[#0f172a] flex flex-col max-h-[85vh]"
          >
            <div className="p-5 border-b-[3px] border-[#0f172a] flex items-center justify-between bg-[#facc15]">
              <div className="flex items-center gap-3 text-[#0f172a]">
                <div className="w-9 h-9 bg-[#06b6d4] border-[2px] border-[#0f172a] rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#0f172a]">
                  <HelpCircle className="w-5 h-5 text-[#0f172a]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold font-heading uppercase text-[#0f172a]">PLAYER HANDBOOK</span>
                  <h2 className="text-xl font-bold font-heading uppercase text-[#0f172a]">HOW TO PLAY: CERTIF-AI-ED</h2>
                </div>
              </div>
              <button
                onClick={onClose}
                className="bg-white text-[#0f172a] border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a] hover:bg-[#ef4444] hover:text-white transition-colors p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6 overflow-y-auto font-sans">
              <div className="bg-white p-4 rounded-xl border-[3px] border-[#0f172a] shadow-[4px_4px_0px_#0f172a] space-y-1">
                <h3 className="text-lg font-bold font-heading text-[#0f172a]">MISSION BRIEFING</h3>
                <p className="text-sm text-[#0f172a] leading-relaxed font-medium">
                  You are the AI Management System (AIMS) Manager. Your objective is to implement the ISO 42001 standard across your organization, balance resources, manage risks, and successfully pass the external audit.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border-[3px] border-[#0f172a] shadow-[4px_4px_0px_#0f172a] space-y-1">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-[#f97316]" />
                    <h4 className="font-bold font-heading text-[#0f172a]">Level & XP</h4>
                  </div>
                  <p className="text-xs text-[#0f172a] font-medium">
                    Gain XP by completing tasks and making strategic decisions. Leveling up unlocks new chapter modules.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border-[3px] border-[#0f172a] shadow-[4px_4px_0px_#0f172a] space-y-1">
                  <div className="flex items-center gap-2">
                    <Coins className="w-5 h-5 text-[#16a34a]" />
                    <h4 className="font-bold font-heading text-[#0f172a]">Budget</h4>
                  </div>
                  <p className="text-xs text-[#0f172a] font-medium">
                    Implementing tasks and dealing with incidents costs money. Keep your budget above zero!
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border-[3px] border-[#0f172a] shadow-[4px_4px_0px_#0f172a] space-y-1">
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-[#ef4444]" />
                    <h4 className="font-bold font-heading text-[#0f172a]">Morale</h4>
                  </div>
                  <p className="text-xs text-[#0f172a] font-medium">
                    Keep your team motivated. Low morale triggers negative events and slows progress.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border-[3px] border-[#0f172a] shadow-[4px_4px_0px_#0f172a] space-y-1">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#06b6d4]" />
                    <h4 className="font-bold font-heading text-[#0f172a]">Time (Days)</h4>
                  </div>
                  <p className="text-xs text-[#0f172a] font-medium">
                    Days pass as you play. Unexpected events occur periodically to test your leadership.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-lg font-bold font-heading text-[#0f172a] uppercase">RULES & MECHANICS</h3>
                <ul className="space-y-2.5 text-sm text-[#0f172a]">
                  <li className="flex gap-2.5 bg-white p-3 rounded-lg border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a]">
                    <span className="font-bold text-[#ef4444] font-heading text-lg">01.</span>
                    <span><strong>Modules:</strong> Navigate sidebar chapters to implement ISO 42001 controls. Higher levels unlock advanced modules.</span>
                  </li>
                  <li className="flex gap-2.5 bg-white p-3 rounded-lg border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a]">
                    <span className="font-bold text-[#ef4444] font-heading text-lg">02.</span>
                    <span><strong>Tasks:</strong> Set task status to "Implemented" to earn XP and increase your compliance score.</span>
                  </li>
                  <li className="flex gap-2.5 bg-white p-3 rounded-lg border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a]">
                    <span className="font-bold text-[#ef4444] font-heading text-lg">03.</span>
                    <span><strong>Events:</strong> Manage random incidents wisely to balance Budget, XP, and Morale.</span>
                  </li>
                  <li className="flex gap-2.5 bg-white p-3 rounded-lg border-[2px] border-[#0f172a] shadow-[2px_2px_0px_#0f172a]">
                    <span className="font-bold text-[#ef4444] font-heading text-lg">04.</span>
                    <span><strong>External Audit:</strong> Reach Level 5 and achieve high compliance to earn official certification!</span>
                  </li>
                </ul>
              </div>

            </div>
            <div className="p-4 border-t-[3px] border-[#0f172a] bg-[#facc15] flex justify-end">
              <button 
                onClick={onClose}
                className="comic-btn-primary"
              >
                GOT IT, LETS GO!
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

