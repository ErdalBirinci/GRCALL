import React, { useRef, useEffect, useState } from 'react';
import { soundFx } from '../utils/audioSynth';

interface SocialMediaCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  onUpdateUserName: (name: string) => void;
  examScore?: number;
  completedAt?: string;
}

export const SocialMediaCardModal: React.FC<SocialMediaCardModalProps> = ({
  isOpen,
  onClose,
  userName,
  onUpdateUserName,
  examScore = 95,
  completedAt,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [nameInput, setNameInput] = useState<string>(userName || 'Cyber Security Guardian');
  const [handleInput, setHandleInput] = useState<string>('@CloudGuardian');
  const [copied, setCopied] = useState<boolean>(false);

  const dateStr = completedAt || new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const certId = `ISO-MASTER-${Math.abs(
    nameInput.split('').reduce((acc, char) => acc + char.charCodeAt(0), 101)
  )}-2026`;

  // Draw card on HTML5 canvas whenever inputs change
  const renderCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Dimensions: 1200 x 630 (Standard Twitter/LinkedIn/OG ratio)
    const width = 1200;
    const height = 630;
    canvas.width = width;
    canvas.height = height;

    // 1. Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#FFFBEB'); // Amber 50
    bgGrad.addColorStop(0.5, '#FEF3C7'); // Amber 100
    bgGrad.addColorStop(1, '#FDE68A'); // Amber 200
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Halftone Dots Texture Pattern
    ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
    for (let x = 15; x < width; x += 30) {
      for (let y = 15; y < height; y += 30) {
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 3. Thick Outer Pop-Art Frame
    ctx.lineWidth = 16;
    ctx.strokeStyle = '#000000';
    ctx.strokeRect(16, 16, width - 32, height - 32);

    // Inner Accent Border Offset
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#000000';
    ctx.strokeRect(28, 28, width - 56, height - 56);

    // 4. Header Badge Banner
    ctx.fillStyle = '#FACC15'; // Yellow 400
    ctx.fillRect(50, 45, width - 100, 75);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#000000';
    ctx.strokeRect(50, 45, width - 100, 75);

    // Header Text
    ctx.fillStyle = '#000000';
    ctx.font = '900 34px "Bangers", "Bebas Neue", Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🏆 OFFICIAL ISO 27017 & 27018 CERTIFIED PROFESSIONAL', width / 2, 82.5);

    // 5. Main Recipient Name
    // Shadow for Name
    ctx.fillStyle = '#000000';
    ctx.font = '900 68px "Bangers", "Plus Jakarta Sans", Impact, sans-serif';
    ctx.fillText(nameInput.toUpperCase(), width / 2 + 5, 205);

    ctx.fillStyle = '#E11D48'; // Rose 600
    ctx.fillText(nameInput.toUpperCase(), width / 2, 200);

    // Handle / Tagline below name
    if (handleInput.trim()) {
      ctx.fillStyle = '#1E293B';
      ctx.font = 'bold 24px "Nunito", sans-serif';
      ctx.fillText(handleInput.startsWith('@') ? handleInput : `@${handleInput}`, width / 2, 245);
    }

    // 6. Score & Status Pill Box
    const scoreY = 300;
    const boxW = 580;
    const boxH = 65;
    const boxX = (width - boxW) / 2;

    // Box shadow
    ctx.fillStyle = '#000000';
    ctx.fillRect(boxX + 6, scoreY + 6, boxW, boxH);

    ctx.fillStyle = '#34D399'; // Emerald 400
    ctx.fillRect(boxX, scoreY, boxW, boxH);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#000000';
    ctx.strokeRect(boxX, scoreY, boxW, boxH);

    ctx.fillStyle = '#000000';
    ctx.font = '900 32px "Bangers", Impact, sans-serif';
    ctx.fillText(`EXAM SCORE: ${examScore}% - PASSED WITH HONORS 🎖️`, width / 2, scoreY + 34);

    // 7. Standard Competency Badges
    const badgeY = 415;

    // Badge 1: ISO 27017
    ctx.fillStyle = '#000000';
    ctx.fillRect(106, badgeY + 6, 460, 75);
    ctx.fillStyle = '#67E8F9'; // Cyan 300
    ctx.fillRect(100, badgeY, 460, 75);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#000000';
    ctx.strokeRect(100, badgeY, 460, 75);

    ctx.fillStyle = '#000000';
    ctx.font = '900 24px "Bangers", Impact, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('⚡ ISO/IEC 27017:2015', 120, badgeY + 30);
    ctx.font = 'bold 17px "Nunito", sans-serif';
    ctx.fillText('Cloud Security & Virtualization Architecture', 120, badgeY + 54);

    // Badge 2: ISO 27018
    ctx.fillStyle = '#000000';
    ctx.fillRect(646, badgeY + 6, 460, 75);
    ctx.fillStyle = '#A7F3D0'; // Emerald 200
    ctx.fillRect(640, badgeY, 460, 75);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#000000';
    ctx.strokeRect(640, badgeY, 460, 75);

    ctx.fillStyle = '#000000';
    ctx.font = '900 24px "Bangers", Impact, sans-serif';
    ctx.fillText('🛡️ ISO/IEC 27018:2019', 660, badgeY + 30);
    ctx.font = 'bold 17px "Nunito", sans-serif';
    ctx.fillText('Cloud PII Protection & Privacy Governance', 660, badgeY + 54);

    // 8. Footer Info Row
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000000';
    ctx.font = '900 20px "Bebas Neue", sans-serif';
    ctx.fillText(`DATE ISSUED: ${dateStr.toUpperCase()}  |  ID: ${certId}`, width / 2, 535);

    // Verification Footer Tag
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 16px "Nunito", sans-serif';
    ctx.fillText('Verified via ISO 27017 & 27018 Interactive Masterclass Simulation', width / 2, 570);
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(renderCanvas, 50);
    }
  }, [isOpen, nameInput, handleInput, examScore, dateStr]);

  if (!isOpen) return null;

  const handleDownloadImage = () => {
    soundFx.playFanfare();
    const canvas = canvasRef.current;
    if (!canvas) return;

    const imageURI = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = imageURI;
    link.download = `ISO_Certified_Professional_${nameInput.replace(/\s+/g, '_')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyToClipboard = async () => {
    soundFx.playPop();
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      });
    } catch {
      // Fallback
      handleDownloadImage();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto pointer-events-auto">
      {/* Backdrop */}
      <div
        onClick={() => {
          soundFx.playPop();
          onClose();
        }}
        className="fixed inset-0 bg-black/80 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Main Container */}
      <div className="relative bg-white border-4 border-black rounded-3xl p-5 sm:p-7 max-w-4xl w-full shadow-bold-xl z-10 overflow-hidden bg-halftone animate-scale-up max-h-[92vh] flex flex-col justify-between">
        
        {/* Header Burst */}
        <div className="bg-gradient-to-r from-cyan-400 via-yellow-300 to-cyan-400 border-4 border-black rounded-2xl p-4 mb-4 text-center shadow-bold-md relative shrink-0">
          <button
            onClick={() => {
              soundFx.playPop();
              onClose();
            }}
            className="absolute top-2 right-2 bg-rose-500 hover:bg-rose-600 text-white border-2 border-black h-8 w-8 rounded-lg font-bangers text-base shadow-bold-sm flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>

          <div className="inline-block bg-black text-white px-3 py-0.5 rounded-full font-bebas text-xs font-bold uppercase tracking-wider mb-1">
            📱 SOCIAL MEDIA CERTIFICATION CARD
          </div>

          <h2 className="font-bangers text-3xl sm:text-4xl text-black tracking-wide leading-tight uppercase">
            SHARE YOUR ISO MASTERY ACHIEVEMENT
          </h2>

          <p className="font-body font-bold text-xs sm:text-sm text-slate-900 mt-1 max-w-xl mx-auto">
            Generate and download your high-resolution 1200x630 'Certified Professional' graphic for LinkedIn, X (Twitter), and your portfolio!
          </p>
        </div>

        {/* Customization Inputs Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-amber-100 border-3 border-black rounded-2xl p-3 mb-4 shadow-bold-sm shrink-0">
          <div>
            <label className="font-bebas text-xs font-bold text-slate-900 block mb-1">
              ✏️ RECIPIENT NAME ON CARD:
            </label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                onUpdateUserName(e.target.value);
              }}
              className="w-full font-body font-bold text-sm bg-white border-2 border-black px-3 py-1.5 rounded-xl outline-none focus:ring-2 focus:ring-black"
              placeholder="e.g. Alex Rivera"
            />
          </div>

          <div>
            <label className="font-bebas text-xs font-bold text-slate-900 block mb-1">
              🌐 HANDLE / TAGLINE:
            </label>
            <input
              type="text"
              value={handleInput}
              onChange={(e) => setHandleInput(e.target.value)}
              className="w-full font-body font-bold text-sm bg-white border-2 border-black px-3 py-1.5 rounded-xl outline-none focus:ring-2 focus:ring-black"
              placeholder="e.g. @CyberGuardian"
            />
          </div>
        </div>

        {/* Canvas Render Preview Box */}
        <div className="bg-slate-900 border-4 border-black rounded-2xl p-2 sm:p-4 mb-4 shadow-bold-md flex items-center justify-center overflow-hidden">
          <canvas
            ref={canvasRef}
            className="w-full h-auto max-h-[380px] rounded-xl object-contain shadow-bold-sm bg-white"
          />
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-3 border-black pt-3 shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyToClipboard}
              className="font-bebas text-sm sm:text-base bg-white hover:bg-slate-100 text-black border-2 border-black px-4 py-2 rounded-xl font-bold shadow-bold-sm transition-transform active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <span>{copied ? '✅ COPIED TO CLIPBOARD!' : '📋 COPY IMAGE'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadImage}
              className="font-bangers text-xl bg-yellow-300 hover:bg-yellow-200 text-black border-3 border-black px-6 py-2 rounded-xl shadow-bold transition-transform active:scale-95 cursor-pointer flex items-center gap-2 animate-bounce"
            >
              <span>🖼️ DOWNLOAD PNG CARD (1200x630)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
