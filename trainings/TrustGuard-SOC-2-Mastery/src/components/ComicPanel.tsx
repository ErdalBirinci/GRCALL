import { cn } from "../lib/utils";
import React from "react";

interface ComicPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  title?: string;
  className?: string;
  key?: string | number;
}

export function ComicPanel({ children, title, className, ...props }: ComicPanelProps) {
  return (
    <div 
      className={cn(
        "relative bg-white border-b-4 border-black p-6 md:p-8 flex-1 overflow-hidden",
        className
      )}
      {...props}
    >
      {title && (
        <div className="absolute top-2 left-2 bg-black text-white px-3 py-1 font-black text-xs uppercase z-20">
          {title}
        </div>
      )}
      <div className={cn("pt-4 h-full", title ? "pt-6" : "")}>
        {children}
      </div>
    </div>
  );
}
