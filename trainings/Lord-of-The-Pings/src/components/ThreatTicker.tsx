import { useEffect, useState } from 'react';
import { AlertTriangle, Shield, Activity, Wifi, Zap } from 'lucide-react';
import * as motion from 'motion/react-client';

const NEWS_TICKERS = [
  { text: "💥 GLOBAL INTEL: State-sponsored actors launching supply chain strikes!", type: "warning", icon: AlertTriangle },
  { text: "🚨 CISA FLASH: Immediate patching required for VPN zero-day vulnerability!", type: "critical", icon: Shield },
  { text: "🔓 DARK WEB BULLETIN: Leaked credentials batch 'Midnight_Drop' intercepted!", type: "info", icon: Activity },
  { text: "🛡️ ZERO TRUST REVOLUTION: CISOs accelerating micro-segmentation defenses!", type: "info", icon: Wifi },
  { text: "⚡ ACTIVE THREAT: Deepfake voice campaign targeting financial execs!", type: "warning", icon: AlertTriangle },
  { text: "🏆 CYBER HEROES: Prominent ransomware botnet neutralised by Global Defense!", type: "success", icon: Shield },
];

export default function ThreatTicker() {
  const [items, setItems] = useState([...NEWS_TICKERS, ...NEWS_TICKERS]);

  return (
    <div className="h-10 bg-red-600 border-t-4 border-black flex items-center overflow-hidden relative z-50 shrink-0 font-comic">
      <div className="flex items-center px-4 shrink-0 bg-yellow-300 z-20 border-r-4 border-black h-full shadow-[2px_0_0_0_#000]">
        <span className="text-black font-black text-sm uppercase tracking-widest flex items-center gap-1.5 font-bangers">
          <Zap className="w-4 h-4 fill-black text-black animate-bounce" />
          NEWS FLASH!
        </span>
      </div>

      <div className="flex flex-1 overflow-hidden relative group bg-black text-white">
        <motion.div 
          className="flex items-center whitespace-nowrap gap-12 px-6"
          animate={{ x: [0, -1000] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-2">
                <Icon className={`w-4 h-4 ${item.type === 'warning' ? 'text-yellow-300' : item.type === 'critical' ? 'text-red-400' : item.type === 'success' ? 'text-emerald-400' : 'text-cyan-300'}`} />
                <span className="text-yellow-300 font-black text-xs font-bangers tracking-wider uppercase">
                  {item.text}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
