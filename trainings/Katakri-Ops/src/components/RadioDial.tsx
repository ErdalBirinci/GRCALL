import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { clsx } from 'clsx';

interface RadioDialProps {
  value: number; // 0 to 1
  onChange: (value: number) => void;
  disabled?: boolean;
}

export function RadioDial({ value, onChange, disabled }: RadioDialProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  const handlePointerDown = (e: React.PointerEvent) => {
    if (disabled) return;
    setIsDragging(true);
    updateRotation(e.clientX, e.clientY);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || disabled) return;
    updateRotation(e.clientX, e.clientY);
  };
  
  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };
  
  const updateRotation = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    
    // Calculate angle in degrees (0 is straight right, 90 is straight down)
    // We want -135deg to be 0 and +135deg to be 1
    let angle = Math.atan2(dy, dx) * (180 / Math.PI);
    
    // Shift so 90 deg (down) is the center point for math
    angle = angle - 90;
    if (angle < -180) angle += 360;
    
    // Now -135 to 135 is our range
    let clamped = Math.max(-135, Math.min(135, angle));
    
    // Convert to 0-1
    const normalized = (clamped + 135) / 270;
    onChange(normalized);
  };
  
  // Convert 0-1 back to -135 to 135
  const rotation = (value * 270) - 135;

  return (
    <div 
      ref={containerRef}
      className={clsx("relative w-16 h-16 touch-none cursor-grab", disabled ? "opacity-50 pointer-events-none" : "", isDragging ? "cursor-grabbing" : "")}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible drop-shadow-[4px_4px_0px_#1a1a1a]">
        {/* Outer Ring */}
        <circle cx="50" cy="50" r="45" fill="#fdf6e3" stroke="#1a1a1a" strokeWidth="8" />
        
        {/* Volume markings */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const a = (i * (270 / 6) - 135) * (Math.PI / 180) - (Math.PI / 2);
          const x1 = 50 + Math.cos(a) * 35;
          const y1 = 50 + Math.sin(a) * 35;
          const x2 = 50 + Math.cos(a) * 45;
          const y2 = 50 + Math.sin(a) * 45;
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1a1a1a" strokeWidth={i % 2 === 0 ? "4" : "2"} />
          );
        })}
        
        {/* Rotating Knob */}
        <g transform={`rotate(${rotation} 50 50)`} className="transition-transform duration-75">
          <circle cx="50" cy="50" r="30" fill="#00a8ff" stroke="#1a1a1a" strokeWidth="6" />
          <circle cx="50" cy="50" r="22" fill="#00a8ff" stroke="#1a1a1a" strokeWidth="2" strokeDasharray="4 4" />
          {/* Indicator dot */}
          <circle cx="50" cy="28" r="6" fill="#ffde03" stroke="#1a1a1a" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}
