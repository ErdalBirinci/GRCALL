import { motion } from "motion/react";
import { Role } from "../types";
import { ShieldAlert, Server, Scale, Megaphone, UserCheck, User, AlertOctagon } from "lucide-react";

interface SpeechBubbleProps {
  speaker: string;
  role: Role;
  text: string;
  isSystem?: boolean;
}

const roleColors: Record<Role, string> = {
  Tech: "bg-comic-lightblue text-black",
  Legal: "bg-comic-red text-white",
  PR: "bg-pink-400 text-black",
  CEO: "bg-purple-600 text-white",
  DPA: "bg-gray-900 text-white",
  System: "bg-black text-white",
  Player: "bg-comic-yellow text-black"
};

const roleIcons: Record<Role, React.ReactNode> = {
  Tech: <Server className="w-5 h-5" />,
  Legal: <Scale className="w-5 h-5" />,
  PR: <Megaphone className="w-5 h-5" />,
  CEO: <UserCheck className="w-5 h-5" />,
  DPA: <AlertOctagon className="w-5 h-5" />,
  System: <ShieldAlert className="w-5 h-5" />,
  Player: <User className="w-5 h-5" />
};

const roleSeeds: Record<Role, string> = {
  Tech: "dave_tech",
  Legal: "marcus_legal",
  PR: "sarah_pr",
  CEO: "ceo_board",
  DPA: "dpa_auditor",
  System: "system_alert",
  Player: "grc_commander"
};

export function SpeechBubble({ speaker, role, text, isSystem }: SpeechBubbleProps) {
  if (isSystem) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full bg-black text-comic-yellow p-5 font-bangers text-2xl tracking-wider text-center border-4 border-black shadow-[6px_6px_0px_0px_rgba(231,35,36,1)] mb-6 uppercase relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 bg-comic-red text-white px-3 py-1 font-sans text-xs font-bold border-b-2 border-l-2 border-black">
          CRITICAL INTEL
        </div>
        <div className="flex items-center justify-center gap-2 mb-1 text-white text-sm font-sans tracking-normal bg-comic-red px-3 py-0.5 inline-block border-2 border-black">
          CRISIS EVENT LOG
        </div>
        <div className="mt-2">{text}</div>
      </motion.div>
    );
  }

  const colorClass = roleColors[role] || "bg-white text-black";
  const icon = roleIcons[role] || <User className="w-5 h-5" />;
  const isPlayer = role === "Player";
  const seed = roleSeeds[role] || "default";

  return (
    <motion.div
      initial={{ opacity: 0, x: isPlayer ? 30 : -30, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
      className={`flex flex-col mb-6 relative ${isPlayer ? "items-end" : "items-start"}`}
    >
      <div className="flex items-center gap-3 mb-[-4px] z-10 px-2">
        <div className="w-10 h-10 rounded-full border-3 border-black bg-white overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shrink-0">
          <img 
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=ffde00`} 
            alt={speaker}
            className="w-full h-full object-cover"
          />
        </div>
        <div className={`flex items-center gap-2 font-bangers text-lg px-3 py-1 border-4 border-black uppercase shadow-[3px_-3px_0px_0px_rgba(0,0,0,1)] ${colorClass}`}>
          {icon}
          <span>{speaker}</span>
          <span className="text-xs font-sans font-bold opacity-85">({role})</span>
        </div>
      </div>

      <div className={`relative bg-white border-4 border-black p-5 text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-[90%] font-sans font-medium text-gray-900 leading-relaxed ${isPlayer ? "bg-amber-50" : "bg-white"}`}>
        {text}
        {/* Tail indicator */}
        <div className={`absolute bottom-[-14px] ${isPlayer ? "right-10" : "left-10"} w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[14px] border-t-black`}></div>
      </div>
    </motion.div>
  );
}

