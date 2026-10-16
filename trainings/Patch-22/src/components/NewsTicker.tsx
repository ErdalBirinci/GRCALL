import { useEffect, useState } from 'react';
import { Radio, AlertCircle } from 'lucide-react';

const NEWS_HEADLINES = [
  "⚡ GLOBAL SUPPLY CHAIN ATTACK TARGETS MAJOR VENDORS!",
  "💥 NEW ZERO-DAY VULNERABILITY DISCOVERED IN FIREWALL APPLIANCES!",
  "⚠️ RANSOMWARE GROUP 'DARKHATS' EXPLOITING UNPATCHED ENDPOINTS!",
  "🚨 PHISHING CAMPAIGNS USING AI DEEPFAKES ON THE RISE!",
  "🔥 REGULATORY COMPLIANCE FINES INCREASE BY 200% NEXT QUARTER!",
  "🌐 MAJOR CLOUD PROVIDER REPORTS PARTIAL OUTAGE IN REGION!",
  "🔒 INSIDER THREAT INCIDENT EXPOSES CONFIDENTIAL TENANT DATA!"
];

export default function NewsTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % NEWS_HEADLINES.length);
    }, 12000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-9 bg-black text-yellow-300 flex items-center px-4 shrink-0 overflow-hidden relative border-t-4 border-black">
      <div className="flex items-center gap-1.5 font-comic text-sm uppercase shrink-0 mr-4 z-10 bg-red-600 text-white px-2 py-0.5 rounded border border-black shadow-comic-sm">
        <Radio className="w-4 h-4 animate-pulse" />
        THREAT WIRE
      </div>
      
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <div 
          key={currentIndex}
          className="absolute font-comic text-sm uppercase tracking-wider text-yellow-300 whitespace-nowrap animate-in fade-in slide-in-from-bottom-2 duration-500"
        >
          {NEWS_HEADLINES[currentIndex]}
        </div>
      </div>
    </div>
  );
}
