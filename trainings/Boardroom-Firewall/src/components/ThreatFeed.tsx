import { motion } from 'motion/react';
import { Globe, Zap } from 'lucide-react';

const NEWS_ITEMS = [
  "GLOBAL INTEL: New ransomware strain 'Lockbit 4.0' targeting healthcare sector!",
  "INDUSTRY TREND: 45% increase in spear-phishing attacks bypassing traditional MFA!",
  "REGULATORY UPDATE: GDPR fines reach record highs this quarter!",
  "ZERO-DAY ALERT: Critical vulnerability found in popular VPN gateway!",
  "BOARDROOM FOCUS: Cybersecurity insurance premiums rise by 20%!",
  "AI THREAT: AI-driven social engineering attacks on the rise!",
  "SUPPLY CHAIN: Major cloud provider experiences 4-hour outage!",
];

export function ThreatFeed() {
  return (
    <div className="bg-black text-white px-4 py-2 border-b-3 border-black flex items-center gap-3 overflow-hidden text-xs font-bangers tracking-wider shadow-[0_2px_0_0_#000]">
      <div className="flex items-center gap-1.5 shrink-0 bg-yellow-300 text-black px-2.5 py-0.5 rounded border border-black font-black uppercase z-10 shadow-[2px_2px_0px_0px_#000]">
        <Zap className="w-3.5 h-3.5 fill-black" />
        THREAT TICKER!
      </div>
      
      <div className="flex-1 overflow-hidden relative flex">
        <motion.div
          animate={{ x: [0, -1200] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 25,
            ease: "linear",
          }}
          className="flex whitespace-nowrap gap-12 font-bold text-yellow-200"
        >
          {NEWS_ITEMS.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 border border-white"></span>
              {item}
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {NEWS_ITEMS.map((item, i) => (
            <div key={`dup-${i}`} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 border border-white"></span>
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
