import React, { useState, useEffect } from 'react';
import { Lightbulb, RefreshCw, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DAILY_TIPS = [
  "Enable Multi-Factor Authentication (MFA) for all users, especially global administrators. This blocks 99.9% of automated attacks.",
  "Implement Conditional Access policies to block legacy authentication protocols like POP3 and IMAP4.",
  "Configure SharePoint and OneDrive sharing settings to prevent accidental data leaks to anonymous users.",
  "Use Microsoft Defender for Office 365 to scan email attachments and links for malicious payloads.",
  "Regularly review role assignments in Entra ID. Adhere to the principle of least privilege.",
  "Enable audit logging in Microsoft 365 compliance center to track user and admin activities.",
  "Set up alert policies to notify admins of suspicious activities like unusual volume of file deletions.",
  "Require managed devices for accessing sensitive corporate data through Intune compliance policies.",
  "Review and configure Microsoft Secure Score recommendations weekly to improve your tenant's security posture.",
  "Use sensitivity labels to classify and protect documents and emails based on their content."
];

export const SecurityBriefing: React.FC = () => {
  const [tipIndex, setTipIndex] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(true);

  useEffect(() => {
    // Select a random tip on mount
    setTipIndex(Math.floor(Math.random() * DAILY_TIPS.length));
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full bg-[#FFB900] border-[4px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-4 relative"
      >
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center bg-white border-[2px] border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-black hover:bg-gray-100"
          aria-label="Dismiss Briefing"
        >
          X
        </button>
        <div className="flex items-start gap-4 pr-6">
          <div className="bg-white p-2 border-[3px] border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] shrink-0">
            <Lightbulb size={28} className="text-[#FFB900]" />
          </div>
          <div>
            <h3 className="font-black uppercase tracking-wider text-black flex items-center gap-2 mb-1">
              Daily Security Briefing
            </h3>
            <p className="font-bold text-gray-900 text-sm md:text-base leading-relaxed">
              {DAILY_TIPS[tipIndex]}
            </p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
