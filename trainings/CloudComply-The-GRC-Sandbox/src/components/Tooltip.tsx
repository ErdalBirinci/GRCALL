import React, { ReactNode, useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  className?: string;
  key?: React.Key;
}

export function Tooltip({ content, children, position = 'top', delay = 200, className = '' }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0, height: 0, centerX: 0, centerY: 0 });

  const updateCoords = () => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setCoords({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        centerX: rect.left + rect.width / 2,
        centerY: rect.top + rect.height / 2,
      });
    }
  };

  const showTooltip = () => {
    updateCoords();
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  useEffect(() => {
    if (isVisible) {
      updateCoords();
      window.addEventListener('scroll', updateCoords, true);
      window.addEventListener('resize', updateCoords);
      return () => {
        window.removeEventListener('scroll', updateCoords, true);
        window.removeEventListener('resize', updateCoords);
      };
    }
  }, [isVisible]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const getPortalPosition = (): React.CSSProperties => {
    switch (position) {
      case 'top':
        return { bottom: window.innerHeight - coords.top + 8, left: coords.centerX, transform: 'translateX(-50%)' };
      case 'bottom':
        return { top: coords.top + coords.height + 8, left: coords.centerX, transform: 'translateX(-50%)' };
      case 'left':
        return { top: coords.centerY, right: window.innerWidth - coords.left + 8, transform: 'translateY(-50%)' };
      case 'right':
        return { top: coords.centerY, left: coords.left + coords.width + 8, transform: 'translateY(-50%)' };
    }
  };

  const getArrowClasses = () => {
    switch (position) {
      case 'top': return 'bottom-[-4px] left-1/2 -translate-x-1/2 border-b border-r';
      case 'bottom': return 'top-[-4px] left-1/2 -translate-x-1/2 border-t border-l';
      case 'left': return 'right-[-4px] top-1/2 -translate-y-1/2 border-t border-r';
      case 'right': return 'left-[-4px] top-1/2 -translate-y-1/2 border-b border-l';
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`relative inline-flex ${className}`}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
    >
      {children}
      
      {isVisible && createPortal(
        <div 
          className={`fixed z-[9999] px-2.5 py-1.5 text-xs font-medium text-white bg-slate-900 rounded-md whitespace-nowrap shadow-xl border border-slate-700 pointer-events-none transition-opacity duration-200 opacity-100`}
          style={getPortalPosition()}
        >
          {content}
          <div 
            className={`absolute w-2 h-2 bg-slate-900 border-slate-700 rotate-45 ${getArrowClasses()}`} 
          />
        </div>,
        document.body
      )}
    </div>
  );
}
