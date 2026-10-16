import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert, UserCog, Ghost } from 'lucide-react';

interface CharacterOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CharacterOverlay: React.FC<CharacterOverlayProps> = ({ isOpen, onClose }) => {
  const characters = [
    {
      name: 'Captain Security',
      role: 'Defender of the Tenant',
      description: 'Your mentor and guide. An expert in Zero Trust, Conditional Access, and Microsoft 365 security architecture. Leads the charge against external threats.',
      icon: <ShieldAlert size={64} />,
      bgColor: 'bg-[#00A4EF]',
      textColor: 'text-white'
    },
    {
      name: 'SysAdmin Sam',
      role: 'IT Operations & Response',
      description: 'The boots-on-the-ground administrator. Deals with user complaints, misconfigurations, and real-time security alerts. Relies on you for strategic decisions.',
      icon: <UserCog size={64} />,
      bgColor: 'bg-[#7FBA00]',
      textColor: 'text-white'
    },
    {
      name: 'The Hacker',
      role: 'Primary Antagonist',
      description: 'Relentless and adaptable. Uses phishing, credential stuffing, ransomware, and insider threats to compromise tenants. Never stops looking for an open door.',
      icon: <Ghost size={64} />,
      bgColor: 'bg-[#F25022]',
      textColor: 'text-white'
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="w-full max-w-4xl bg-[#FFF9E6] border-[4px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundImage: 'radial-gradient(#E5D9B6 2px, transparent 2px)', backgroundSize: '24px 24px' }}
          >
            <div className="bg-white border-b-[4px] border-black p-4 flex justify-between items-center">
              <h2 className="text-2xl font-black uppercase italic tracking-wider">Security Agents Roster</h2>
              <button 
                onClick={onClose}
                className="bg-white border-[3px] border-black p-1 hover:bg-gray-200 transition-colors shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1"
              >
                <X size={24} strokeWidth={3} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex flex-col gap-6">
              {characters.map((char, i) => (
                <div key={i} className="bg-white border-[4px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row">
                  <div className={`p-6 border-b-[4px] md:border-b-0 md:border-r-[4px] border-black flex flex-col items-center justify-center min-w-[200px] ${char.bgColor} ${char.textColor}`}>
                    {char.icon}
                    <div className="mt-2 font-black uppercase tracking-widest text-sm bg-black text-white px-2 py-1 skew-x-[-12deg]">
                      {char.role}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col justify-center bg-white">
                    <h3 className="text-2xl font-black uppercase italic mb-2">{char.name}</h3>
                    <p className="font-bold text-gray-700 leading-relaxed">{char.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
