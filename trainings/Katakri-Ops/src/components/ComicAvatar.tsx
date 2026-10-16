import React from 'react';
import { User, ShieldAlert, ShieldCheck } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ComicAvatarProps {
  speaker: string;
  emotion?: 'neutral' | 'happy' | 'angry' | 'thinking' | 'alert';
}

export function ComicAvatar({ speaker, emotion = 'neutral' }: ComicAvatarProps) {
  const isInspector = speaker === 'Inspector K';
  
  let Icon = User;
  let bgClass = 'bg-[#00a8ff]';
  
  if (isInspector) {
    Icon = ShieldCheck;
    bgClass = 'bg-[#ff6b81]';
    if (emotion === 'angry' || emotion === 'alert') {
      Icon = ShieldAlert;
      bgClass = 'bg-[#ff4757]';
    }
  } else {
    if (emotion === 'thinking') {
      bgClass = 'bg-[#ffa502]';
    } else if (emotion === 'happy') {
      bgClass = 'bg-[#7bed9f]';
    }
  }

  return (
    <div className={twMerge(clsx(
      "w-16 h-16 md:w-20 md:h-20 border-4 border-[#1a1a1a] flex items-center justify-center shadow-[4px_4px_0px_#1a1a1a]",
      bgClass
    ))}>
      <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#1a1a1a]" strokeWidth={3} />
    </div>
  );
}
