import React from 'react';
import { cn } from '../../lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  children?: React.ReactNode;
}

export function Badge({ className, variant = 'default', children, ...props }: BadgeProps) {
  const variants = {
    default: 'bg-[#facc15] text-[#0f172a] border-2 border-[#0f172a] shadow-[2px_2px_0px_#0f172a]',
    success: 'bg-[#22c55e] text-[#0f172a] border-2 border-[#0f172a] shadow-[2px_2px_0px_#0f172a]',
    warning: 'bg-[#f97316] text-[#0f172a] border-2 border-[#0f172a] shadow-[2px_2px_0px_#0f172a]',
    danger: 'bg-[#ef4444] text-white border-2 border-[#0f172a] shadow-[2px_2px_0px_#0f172a]',
    info: 'bg-[#3b82f6] text-white border-2 border-[#0f172a] shadow-[2px_2px_0px_#0f172a]',
  };

  return (
    <div className={cn("inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold font-heading tracking-wide uppercase", variants[variant], className)} {...props}>
      {children}
    </div>
  );
}

