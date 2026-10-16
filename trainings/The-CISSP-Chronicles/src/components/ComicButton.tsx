import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface ComicButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
}

export function ComicButton({ children, variant = 'primary', className = '', ...props }: ComicButtonProps) {
  const baseClasses = "font-bangers tracking-wider text-xl uppercase px-6 py-3 border-4 border-black rounded-lg transition-transform active:scale-95 comic-shadow";
  
  const variants = {
    primary: "bg-yellow-400 hover:bg-yellow-300 text-black",
    secondary: "bg-cyan-400 hover:bg-cyan-300 text-black",
    danger: "bg-pink-500 hover:bg-pink-400 text-white",
    success: "bg-green-400 hover:bg-green-300 text-black"
  };

  return (
    <motion.button
      whileHover={{ y: -2, x: -2 }}
      whileTap={{ y: 4, x: 4, boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)" }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
