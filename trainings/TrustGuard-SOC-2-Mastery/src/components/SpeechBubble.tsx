import { cn } from "../lib/utils";
import { Bot, User, Scale, AlertTriangle, ShieldCheck } from "lucide-react";

interface SpeechBubbleProps {
  text: string;
  character: string;
  direction?: "left" | "right";
  isSpeaking?: boolean;
  key?: string | number;
}

export function SpeechBubble({ text, character, direction = "left", isSpeaking = false }: SpeechBubbleProps) {
  const isLeft = direction === "left";
  
  const getIcon = () => {
    switch (character.toLowerCase()) {
      case "audit-tron": return <Bot size={40} className="text-black" strokeWidth={2} />;
      case "lex": return <Scale size={40} className="text-black" strokeWidth={2} />;
      case "byte": return <ShieldCheck size={40} className="text-black" strokeWidth={2} />;
      default: return <User size={40} className="text-black" strokeWidth={2} />;
    }
  };

  const getBgColor = () => {
    switch (character.toLowerCase()) {
      case "audit-tron": return "bg-[#A2D2FF]";
      case "lex": return "bg-[#FF7BB0]";
      case "byte": return "bg-[#6DFF8A]";
      default: return "bg-[#FFFDE7]";
    }
  }

  return (
    <div className={cn("flex items-end gap-4 mb-8 relative", isLeft ? "flex-row" : "flex-row-reverse")}>
      <div className="flex flex-col items-center gap-2 z-10 shrink-0">
        <div className={cn(
          "w-20 h-20 border-4 border-black rounded-full flex items-center justify-center overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]", 
          getBgColor(),
          isSpeaking && "animate-bounce"
        )}>
          {getIcon()}
        </div>
        <span className="font-black tracking-widest text-xs uppercase bg-black text-white px-2 py-1 border-2 border-black -mt-4 z-10">
          {character}
        </span>
      </div>
      
      <div className={cn(
        "relative bg-yellow-100 border-4 border-black p-4 md:p-5 text-sm md:text-base font-bold shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
        "before:absolute before:border-[12px] before:border-transparent",
        isLeft 
          ? "before:border-r-black before:-left-[28px] before:bottom-6" 
          : "before:border-l-black before:-right-[28px] before:bottom-6"
      )}>
        <div className={cn(
          "absolute w-0 h-0 border-[8px] border-transparent bottom-[24px] z-10",
          isLeft
            ? "border-r-yellow-100 -left-[16px]"
            : "border-l-yellow-100 -right-[16px]"
        )} />
        <p className="relative z-20 leading-snug italic uppercase">"{text}"</p>
      </div>
    </div>
  );
}
