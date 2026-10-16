import React from 'react';

interface ComicPanelProps {
  children: React.ReactNode;
  title?: string;
  badge?: string;
  badgeBg?: string;
  className?: string;
  accentColor?: string;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({
  children,
  title,
  badge,
  badgeBg = 'bg-yellow-400 text-slate-950',
  className = '',
  accentColor = 'bg-white'
}) => {
  return (
    <div
      className={`relative rounded-2xl border-4 border-slate-950 p-5 md:p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] ${accentColor} ${className}`}
    >
      {/* Background Comic Texture Effect */}
      <div className="absolute inset-0 rounded-2xl opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px]" />

      {/* Top Banner Ribbon */}
      {(title || badge) && (
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2 border-b-2 border-slate-900 pb-3">
          {title && (
            <h2 className="text-lg md:text-xl font-black uppercase tracking-wider text-slate-950 flex items-center gap-2">
              <span className="inline-block w-3 h-3 bg-rose-500 border border-slate-950 -rotate-45" />
              {title}
            </h2>
          )}
          {badge && (
            <span
              className={`px-3 py-1 font-black text-xs uppercase tracking-widest rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] ${badgeBg}`}
            >
              {badge}
            </span>
          )}
        </div>
      )}

      {children}
    </div>
  );
};
