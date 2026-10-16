import { motion } from 'motion/react';
import { ShieldCheck, Building2, Lock, FileKey, Database, CheckCircle } from 'lucide-react';

const companies = [
  { name: 'ShieldGuard', icon: ShieldCheck },
  { name: 'SecureCorp', icon: Building2 },
  { name: 'TrustBank', icon: Lock },
  { name: 'RiskZero', icon: FileKey },
  { name: 'AuditFlow', icon: Database },
  { name: 'Compliancy', icon: CheckCircle },
  { name: 'VaultTech', icon: ShieldCheck },
  { name: 'DefendIt', icon: Lock },
];

export function TrustedBy() {
  return (
    <section className="py-12 border-b-4 border-black relative overflow-hidden bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-2xl mx-4 sm:mx-0">
      <div className="absolute top-0 left-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
      <div className="absolute top-0 right-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
      
      <div className="text-center mb-8">
        <p className="text-sm font-black uppercase tracking-widest text-gray-500">Trusted by Industry Leaders</p>
      </div>

      <div className="flex overflow-hidden relative">
        <motion.div
          animate={{ x: [0, -1036] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20
          }}
          className="flex gap-16 whitespace-nowrap px-8"
        >
          {/* Double the array for seamless looping */}
          {[...companies, ...companies].map((company, index) => (
            <div key={index} className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
              <company.icon className="w-8 h-8 text-black" />
              <span className="text-2xl font-black text-black uppercase">{company.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
