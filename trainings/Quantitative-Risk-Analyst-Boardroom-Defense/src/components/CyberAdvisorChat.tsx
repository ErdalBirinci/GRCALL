import React, { useState } from 'react';
import { GameState } from '../types';
import { Bot, Send, X, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface CyberAdvisorChatProps {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export const CyberAdvisorChat: React.FC<CyberAdvisorChatProps> = ({ gameState, setGameState }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');

  const chatMessages = gameState.aiChat || [
    { id: '1', sender: 'advisor' as const, text: 'Hello! I am your AI GRC Risk Advisor. Ask me anything about FAIR modeling, NIST SP 800-30, or how to convince CFO Marcus Sterling.', timestamp: '12:00' }
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    soundManager.playClick(gameState.soundEnabled);

    const userMsg = {
      id: `${Date.now()}-u`,
      sender: 'user' as const,
      text: inputVal,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Generate intelligent response based on query keywords
    let replyText = "Remember that quantitative risk analysis replaces qualitative guesswork with empirical ranges. Always tie technical CVEs to downtime, regulatory fines, and churn!";
    const lower = inputVal.toLowerCase();
    if (lower.includes('cfo') || lower.includes('budget') || lower.includes('money')) {
      replyText = "CFO Marcus Sterling cares about capital efficiency and ROI. Show him how €100k mitigates €1.42M in annual loss expectancy (ALE).";
    } else if (lower.includes('fair') || lower.includes('formula') || lower.includes('lef')) {
      replyText = "The FAIR model breaks down risk into Loss Event Frequency (Threat Event Frequency × Vulnerability) multiplied by Probable Loss Magnitude (PLM).";
    } else if (lower.includes('nis2') || lower.includes('legal') || lower.includes('audit')) {
      replyText = "General Counsel Sarah Lin looks for defensible due care under NIS2 and GDPR. Probabilistic ranges prove rigorous governance.";
    }

    const advisorMsg = {
      id: `${Date.now()}-a`,
      sender: 'advisor' as const,
      text: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setGameState(prev => ({
      ...prev,
      aiChat: [...(prev.aiChat || chatMessages), userMsg, advisorMsg]
    }));
    setInputVal('');
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => {
            soundManager.playClick(gameState.soundEnabled);
            setIsOpen(true);
          }}
          className="fixed bottom-6 right-6 bg-black text-yellow-300 border-3 border-yellow-300 p-4 rounded-full shadow-[4px_4px_0_0_rgba(255,255,0,1)] hover:scale-110 transition-transform z-40 cursor-pointer flex items-center gap-2 font-black text-xs uppercase"
        >
          <Bot className="w-6 h-6 text-yellow-300 animate-pulse" />
          <span className="hidden sm:inline">Ask CyberAdvisor AI</span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 max-w-sm w-full bg-yellow-50 border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] z-50 flex flex-col h-[420px]">
          <div className="bg-black text-yellow-300 p-3 border-b-3 border-black flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span className="font-black text-xs uppercase">CyberAdvisor AI GRC Expert</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-yellow-300 hover:text-white font-black cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-white">
            {chatMessages.map(msg => (
              <div
                key={msg.id}
                className={`p-2.5 border-2 border-black text-xs font-bold ${
                  msg.sender === 'user' ? 'bg-yellow-200 text-black ml-6' : 'bg-blue-100 text-black mr-6'
                }`}
              >
                <div className="text-[9px] font-black uppercase text-gray-600 mb-0.5">
                  {msg.sender === 'user' ? 'You' : 'CyberAdvisor AI'} ({msg.timestamp})
                </div>
                {msg.text}
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="p-2 bg-yellow-100 border-t-3 border-black flex gap-2">
            <input
              type="text"
              placeholder="Ask about FAIR, CFO pitch, NIS2..."
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              className="flex-1 bg-white border-2 border-black p-2 text-xs font-bold text-black"
            />
            <button
              type="submit"
              className="bg-black text-yellow-300 px-3 py-2 border-2 border-black font-black hover:bg-gray-800 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
