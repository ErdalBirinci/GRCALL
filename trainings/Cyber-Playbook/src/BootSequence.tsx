import React, { useState, useEffect } from 'react';

const ASCII_LOGO = `
   ______      __               ____  __             __                __  
  / ____/_  __/ /_  ___  _____ / __ \\/ /____ ___  __/ /_  ____  ____  / /__
 / /   / / / / __ \\/ _ \\/ ___// /_/ / / __ \`/ / / / __ \\/ __ \\/ __ \\/ //_/
/ /___/ /_/ / /_/ /  __/ /   / ____/ / /_/ / /_/ / /_/ / /_/ / /_/ / ,<   
\\____/\\__, /_.___/\\___/_/   /_/   /_/\\__,_/\\__, /_.___/\\____/\\____/_/|_|  
     /____/                               /____/                          
`;

const BOOT_LINES = [
  "INITIALIZING GRC DEFENSE GRID... OK",
  "LOADING ASSETS... OK",
  "ESTABLISHING SECURE CONNECTION... OK",
  "WARNING: UNAUTHORIZED LATERAL MOVEMENT DETECTED IN SECTOR 7.",
  "INITIATING CYBER PLAYBOOK TACTICAL UI..."
];

export function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [currentText, setCurrentText] = useState('');
  const [lineIndex, setLineIndex] = useState(0);
  const [showLogo, setShowLogo] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (isTransitioning || showLogo) return;

    if (lineIndex < BOOT_LINES.length) {
      const fullLine = BOOT_LINES[lineIndex];
      if (currentText.length < fullLine.length) {
        const timeout = setTimeout(() => {
          setCurrentText(fullLine.slice(0, currentText.length + 1));
        }, Math.random() * 20 + 10); // typing speed
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setVisibleLines(prev => [...prev, fullLine]);
          setCurrentText('');
          setLineIndex(i => i + 1);
        }, 250); // delay before next line
        return () => clearTimeout(timeout);
      }
    } else {
      const timeout = setTimeout(() => {
        setShowLogo(true);
        setTimeout(() => {
          startTransition();
        }, 1500); // hold on logo before transition
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [currentText, lineIndex, isTransitioning, showLogo]);

  const startTransition = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIsDone(true);
      onComplete();
    }, 600); // duration matches css animation
  };

  const handleSkip = () => {
    if (!isTransitioning && !isDone) {
      startTransition();
    }
  };

  useEffect(() => {
    const handleKeyDown = () => handleSkip();
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTransitioning, isDone]);

  if (isDone) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 bg-black overflow-hidden flex flex-col p-8 cursor-pointer ${isTransitioning ? 'animate-crt-off' : ''}`}
      onClick={handleSkip}
      style={{
        fontFamily: '"JetBrains Mono", "Fira Code", monospace',
        color: '#00FF41',
        textShadow: '0 0 5px rgba(0, 255, 65, 0.8)',
      }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(0, 255, 65, 0.05) 1px, transparent 1px)',
        backgroundSize: '100% 3px',
        animation: 'scanlines 8s linear infinite',
      }}></div>
      
      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none opacity-60" style={{
        background: 'radial-gradient(circle, transparent 50%, black 100%)',
      }}></div>

      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full">
        <div className="space-y-2 mb-8 text-sm md:text-base">
          {visibleLines.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
          {!showLogo && <div>{currentText}<span className="animate-pulse">_</span></div>}
        </div>
        
        {showLogo && (
          <pre className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm whitespace-pre font-bold animate-pulse text-[#00FF41] drop-shadow-[0_0_10px_rgba(0,255,65,1)]">
            {ASCII_LOGO}
          </pre>
        )}
      </div>

      <div className="absolute bottom-6 right-8 text-xs opacity-60 animate-pulse">
        PRESS ANY KEY OR CLICK TO SKIP BOOT
      </div>
    </div>
  );
}
