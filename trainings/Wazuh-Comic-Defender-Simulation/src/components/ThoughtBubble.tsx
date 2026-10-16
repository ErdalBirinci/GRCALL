import React, { useState, useEffect } from 'react';
import { Lightbulb, X } from 'lucide-react';
import { TooltipText } from './TooltipText';

const TIPS = [
  "Did you know? Wazuh agents should be grouped to easily apply different configurations based on server roles.",
  "Pro Tip: Regularly update your Wazuh ruleset to stay protected against the latest CVEs.",
  "Best Practice: Use Wazuh's Active Response cautiously. Test scripts in a safe environment before enabling them in production.",
  "Remember: Fine-tuning decoders and rules reduces false positives, keeping your SOC team focused on real threats.",
  "Did you know? You can integrate Wazuh with VirusTotal to automatically scan file hashes detected by FIM.",
  "Pro Tip: Enable vulnerability detection on your agents to find unpatched software automatically.",
  "Best Practice: Forward Wazuh alerts to a SIEM or long-term storage for compliance and historical analysis.",
  "Remember: MITRE ATT&CK mapping in Wazuh helps you understand the tactics and techniques of an ongoing attack."
];

export const ThoughtBubble: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTip, setCurrentTip] = useState('');

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const scheduleNextTip = (delay: number) => {
      timeoutId = setTimeout(() => {
        const randomTip = TIPS[Math.floor(Math.random() * TIPS.length)];
        setCurrentTip(randomTip);
        setIsVisible(true);
        
        // Hide after 8 seconds, then schedule next
        timeoutId = setTimeout(() => {
          setIsVisible(false);
          scheduleNextTip(Math.random() * 20000 + 30000); // 30-50 seconds
        }, 8000);

      }, delay);
    };

    // Initial tip after 15-25 seconds
    scheduleNextTip(Math.random() * 10000 + 15000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 max-w-sm animate-[slideIn_0.5s_ease-out]">
      <div className="hover-pop relative bg-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-3xl rounded-br-none">
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute -top-3 -right-3 bg-[#FF3E3E] border-2 border-black text-white rounded-full p-1 hover:scale-110 transition-transform"
        >
          <X size={16} />
        </button>
        <div className="flex gap-3 items-start relative z-10">
          <div className="bg-[#FFD600] border-2 border-black p-2 rounded-full flex-shrink-0 animate-pulse">
            <Lightbulb size={24} className="text-black" />
          </div>
          <div>
            <h4 className="font-black uppercase text-sm mb-1">Alex's Pro Tip</h4>
            <p className="font-bold text-sm text-gray-800 leading-tight">
              <TooltipText text={currentTip} />
            </p>
          </div>
        </div>
        
        {/* Thought Bubble Tail Circles */}
        <div className="absolute -bottom-6 right-2 w-4 h-4 bg-white border-4 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"></div>
        <div className="absolute -bottom-10 right-0 w-2 h-2 bg-white border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"></div>
      </div>
    </div>
  );
};
