import React, { useEffect, useState } from 'react';

interface ActionBurstOverlayProps {
  text: string | null;
  type?: 'objection' | 'victory' | 'alarm' | 'neutral';
  onComplete?: () => void;
}

export const ActionBurstOverlay: React.FC<ActionBurstOverlayProps> = ({
  text,
  type = 'objection',
  onComplete,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (text) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        if (onComplete) onComplete();
      }, 1200);
      return () => clearTimeout(timer);
    } else {
      setVisible(false);
    }
  }, [text]);

  if (!visible || !text) return null;

  let bgGradient = 'from-rose-500 via-red-600 to-amber-500';
  let textColor = 'text-yellow-300';

  if (type === 'victory') {
    bgGradient = 'from-emerald-400 via-teal-500 to-cyan-500';
    textColor = 'text-white';
  } else if (type === 'alarm') {
    bgGradient = 'from-purple-600 via-rose-600 to-red-600';
    textColor = 'text-yellow-300';
  } else if (type === 'neutral') {
    bgGradient = 'from-amber-400 via-yellow-400 to-orange-400';
    textColor = 'text-slate-950';
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center p-4">
      <div className="animate-bounce">
        <div
          className={`bg-gradient-to-r ${bgGradient} p-6 md:p-10 rounded-3xl border-8 border-slate-950 shadow-[12px_12px_0px_0px_rgba(15,23,42,1)] -rotate-3 transform scale-110 transition-transform`}
        >
          <div className="text-3xl md:text-6xl font-black uppercase tracking-widest text-center stroke-black drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] text-white">
            {text}
          </div>
        </div>
      </div>
    </div>
  );
};
