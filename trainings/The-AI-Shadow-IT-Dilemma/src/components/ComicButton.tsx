import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface ComicButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'danger';
}

export function ComicButton({ onClick, children, variant = 'primary', className = '', ...props }: ComicButtonProps) {
  let bgColor = 'bg-yellow-400';
  let hoverColor = 'hover:bg-yellow-300';
  let hoverRotate = -2;
  
  if (variant === 'secondary') {
    bgColor = 'bg-blue-400';
    hoverColor = 'hover:bg-blue-300';
    hoverRotate = 2;
  } else if (variant === 'danger') {
    bgColor = 'bg-red-400';
    hoverColor = 'hover:bg-red-300';
    hoverRotate = -3;
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05, rotate: hoverRotate }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative px-6 py-3 font-bold text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all rounded-xl text-left ${bgColor} ${hoverColor} ${className}`}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}
