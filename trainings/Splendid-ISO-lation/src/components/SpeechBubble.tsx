import React from "react";

interface SpeechBubbleProps {
  text: React.ReactNode;
  direction?: "left" | "right";
  className?: string;
  speakerName?: string;
  key?: React.Key | number | string;
}

export default function SpeechBubble({ text, direction = "left", className = "", speakerName }: SpeechBubbleProps) {
  return (
    <div className={`relative flex flex-col font-comic text-black ${className} ${direction === "left" ? "items-start" : "items-end"}`}>
      {speakerName && (
        <div className={`text-sm font-bold uppercase tracking-widest bg-yellow-400 px-2 comic-border mb-[-10px] relative z-20 ${direction === "left" ? "ml-4" : "mr-4"}`}>
          {speakerName}
        </div>
      )}
      <div className={`bg-white comic-border p-5 rounded-3xl comic-shadow-sm relative z-10 inline-block w-full max-w-[85%] ${direction === "right" ? "bg-cyan-100" : "bg-white"}`}>
        <div className="text-xl leading-relaxed">{text}</div>
        
        {/* Tail SVG */}
        <svg
          className={`absolute bottom-[-18px] w-8 h-8 z-[-1] ${
            direction === "left" ? "left-6" : "right-6 transform scale-x-[-1]"
          }`}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Black border triangle */}
          <polygon points="0,0 24,0 0,32" fill="#000" />
          {/* Inner triangle based on direction color */}
          <polygon points="3,0 21,0 4,25" fill={direction === "right" ? "#cffafe" : "#fff"} />
        </svg>
      </div>
    </div>
  );
}
