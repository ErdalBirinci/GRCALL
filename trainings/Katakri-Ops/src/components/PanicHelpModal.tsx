import React from 'react';
import { motion } from 'framer-motion';
import { X, AlertTriangle, ShieldAlert, KeyRound, Server } from 'lucide-react';

interface PanicHelpModalProps {
  onClose: () => void;
}

export function PanicHelpModal({ onClose }: PanicHelpModalProps) {
  const pitfalls = [
    {
      title: "Subdivision T",
      icon: <ShieldAlert className="w-8 h-8 text-[#00a8ff]" strokeWidth={2.5} />,
      text: "Clearance does NOT mean Need-to-Know! You must have BOTH a valid clearance and a justified reason for access.",
    },
    {
      title: "Subdivision F",
      icon: <KeyRound className="w-8 h-8 text-[#ff4757]" strokeWidth={2.5} />,
      text: "Unescorted visitors are strictly forbidden in Secured Areas. The room itself acts as the safe if no safe is present.",
    },
    {
      title: "Subdivision I",
      icon: <Server className="w-8 h-8 text-[#7bed9f]" strokeWidth={2.5} />,
      text: "Default-deny is the rule for networks. Homemade crypto is banned. Wireless transmission is an EXIT from the protected area.",
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#1a1a1a]/80 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white border-[8px] border-[#ffde03] p-6 md:p-8 max-w-2xl w-full shadow-[16px_16px_0px_#1a1a1a] relative"
      >
        <button 
          onClick={onClose}
          className="absolute -top-6 -right-6 bg-[#ff4757] text-white p-3 border-4 border-[#1a1a1a] hover:bg-[#ff4757]/80 transition-colors shadow-[6px_6px_0px_#1a1a1a] z-50 cursor-pointer"
        >
          <X className="w-8 h-8" strokeWidth={3} />
        </button>
        
        <h2 className="text-3xl font-black uppercase mb-6 flex items-center gap-3 border-b-4 border-[#1a1a1a] pb-4 text-[#1a1a1a]">
          <AlertTriangle className="w-10 h-10 text-[#ffde03]" fill="#1a1a1a" strokeWidth={2} />
          Panic Button: Quick Reference
        </h2>
        
        <p className="font-bold text-lg mb-8 text-gray-700">
          Take a deep breath. The timer is paused. Here are the most critical Katakri principles you need to remember:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pitfalls.map((pitfall, idx) => (
            <div key={idx} className="border-4 border-[#1a1a1a] p-4 bg-[#fdf6e3] relative group shadow-[4px_4px_0px_#1a1a1a]">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-white border-4 border-[#1a1a1a] p-2 rounded-full z-10 shadow-[2px_2px_0px_#1a1a1a]">
                {pitfall.icon}
              </div>
              <h3 className="font-black uppercase text-[#1a1a1a] text-center mt-6 mb-3">{pitfall.title}</h3>
              <p className="text-sm font-medium leading-relaxed">{pitfall.text}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
