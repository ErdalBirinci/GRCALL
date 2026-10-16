import React, { useEffect, useRef } from 'react';
import { AmbientSoundscape } from '../lib/audio';

interface AudioVisualizerProps {
  audioEngine: AmbientSoundscape | null;
  enabled: boolean;
}

export function AudioVisualizer({ audioEngine, enabled }: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled || !audioEngine || !canvasRef.current) return;
    
    let animationId: number;
    let retryId: number;
    
    const startVisualizer = () => {
      if (!audioEngine.analyserNode) {
        retryId = window.setTimeout(startVisualizer, 100);
        return;
      }
      
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      
      const analyser = audioEngine.analyserNode;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      const draw = () => {
        animationId = requestAnimationFrame(draw);
        
        analyser.getByteFrequencyData(dataArray);
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const barWidth = (canvas.width / bufferLength) * 2;
        let x = 0;
        
        for(let i = 0; i < bufferLength; i++) {
          const barHeight = (dataArray[i] / 255) * canvas.height;
          
          ctx.fillStyle = '#1a1a1a';
          // Add a slight comic-book offset/jiggle
          const jiggle = (Math.random() - 0.5) * 2;
          ctx.fillRect(x, canvas.height - barHeight, barWidth - 2, barHeight + jiggle);
          
          x += barWidth;
        }
      };
      
      draw();
    };
    
    startVisualizer();
    
    return () => {
      cancelAnimationFrame(animationId);
      clearTimeout(retryId);
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    };
  }, [enabled, audioEngine]);

  if (!enabled) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 bg-white border-4 border-[#1a1a1a] p-2 shadow-[4px_4px_0px_#1a1a1a] flex flex-col items-center gap-1 w-24 h-20 origin-bottom-right rotate-[-2deg]">
       <span className="text-[8px] font-black uppercase text-[#ff4757]">Ambiance</span>
       <canvas 
         ref={canvasRef} 
         width={80} 
         height={40} 
         className="w-full h-full opacity-80"
       />
    </div>
  );
}
