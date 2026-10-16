import { motion } from 'motion/react';
import { Shield, Award, Star, Zap, Lock, BookOpen, Share2 } from 'lucide-react';

const achievements = [
  {
    title: 'Risk Analyst Level 1',
    description: 'Completed foundational risk management modules.',
    icon: Shield,
    color: 'bg-[#ffdc58]',
    earned: true
  },
  {
    title: 'Compliance Master',
    description: 'Aced the final GDPR and CCPA compliance exam.',
    icon: Award,
    color: 'bg-[#2dd4bf]',
    earned: true
  },
  {
    title: 'Audit Ready',
    description: 'Successfully prepared documentation for a simulated audit.',
    icon: Star,
    color: 'bg-[#ff6b6b]',
    earned: true
  },
  {
    title: 'Threat Hunter',
    description: 'Identified 10 critical vulnerabilities in practice scenarios.',
    icon: Zap,
    color: 'bg-[#7c3aed]',
    earned: false
  },
  {
    title: 'Data Guardian',
    description: 'Mastered data encryption and privacy protocols.',
    icon: Lock,
    color: 'bg-white',
    earned: false
  },
  {
    title: 'Policy Architect',
    description: 'Drafted a comprehensive corporate security policy.',
    icon: BookOpen,
    color: 'bg-[#2dd4bf]',
    earned: false
  }
];

export function Achievements({ onJoinClick }: { onJoinClick: () => void }) {
  return (
    <section id="achievements" className="flex flex-col gap-12 pt-16 pb-20">
      <div className="text-center max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          Your Milestones
        </h2>
        <p className="text-black font-bold text-xl bg-[#2dd4bf] border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Earn badges and track your progress as you level up your GRC expertise.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full px-4">
        {achievements.map((badge, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`border-4 border-black rounded-2xl p-6 flex flex-col items-center text-center transition-all ${
              badge.earned 
                ? `${badge.color} shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]` 
                : 'bg-gray-100 relative group overflow-hidden'
            }`}
          >
            {badge.earned ? (
              <>
                <div className="w-20 h-20 rounded-full border-4 border-black flex items-center justify-center mb-4 bg-white relative">
                  <badge.icon className="w-10 h-10 text-black" />
                </div>
                <h3 className="font-black text-lg uppercase leading-tight mb-2 text-black">
                  {badge.title}
                </h3>
                <p className="text-sm font-bold text-black/70 mb-4 flex-grow">
                  {badge.description}
                </p>
                <button
                  onClick={() => {
                    const text = encodeURIComponent(`I just earned the "${badge.title}" badge on GRCHub! Check out this awesome platform for mastering Governance, Risk, and Compliance.`);
                    const url = encodeURIComponent('https://grchub.eu');
                    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}&summary=${text}`, '_blank', 'noopener,noreferrer');
                  }}
                  className="mt-auto w-full py-2 bg-white text-black text-xs font-black uppercase rounded-xl border-2 border-black flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-colors"
                >
                  <Share2 className="w-4 h-4" /> Share on LinkedIn
                </button>
              </>
            ) : (
              <>
                <div className="w-20 h-20 rounded-full border-4 border-black flex items-center justify-center mb-4 bg-gray-300 opacity-50">
                  <badge.icon className="w-10 h-10 text-gray-500" />
                </div>
                <h3 className="font-black text-lg uppercase leading-tight mb-2 text-gray-400 blur-[2px]">
                  {badge.title}
                </h3>
                <p className="text-sm font-bold text-gray-400 blur-[2px]">
                  {badge.description}
                </p>
                <div className="absolute inset-0 bg-black/5 flex flex-col items-center justify-center p-4">
                  <Lock className="w-8 h-8 text-black mb-2" />
                  <p className="text-black font-black uppercase text-sm mb-3">Locked</p>
                  <button 
                    onClick={onJoinClick}
                    className="bg-[#7c3aed] text-white text-xs font-black uppercase px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none transition-all"
                  >
                    Join to Unlock
                  </button>
                </div>
              </>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
