import { User, Star, Download } from 'lucide-react';
import { motion } from 'motion/react';

export function UserProfilePreview() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center justify-between md:justify-start gap-4 bg-white border-2 border-black px-4 py-2 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
    >
      <div className="flex items-center gap-2 pr-4 border-r-2 border-black/10">
        <div className="w-8 h-8 rounded-full bg-[#ffdc58] border-2 border-black flex items-center justify-center">
          <User className="w-4 h-4 text-black" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-black uppercase tracking-wider text-black">Jane Doe</span>
          <span className="text-[10px] font-bold text-gray-500 uppercase">Lvl 1 Analyst</span>
        </div>
      </div>
      
      <div className="flex items-center gap-3 w-32">
        <div className="flex flex-col w-full gap-1">
          <div className="flex justify-between items-center text-[10px] font-black uppercase">
            <span>XP</span>
            <span>450 / 1000</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full border border-black overflow-hidden relative">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '45%' }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute top-0 left-0 h-full bg-[#2dd4bf] border-r border-black"
            />
          </div>
        </div>
        <Star className="w-4 h-4 text-[#ffdc58] drop-shadow-[1px_1px_0px_rgba(0,0,0,1)] shrink-0" />
      </div>

      <button 
        onClick={() => window.print()}
        className="ml-2 w-8 h-8 rounded-full border-2 border-black bg-white hover:bg-black hover:text-white flex items-center justify-center transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none"
        title="Download Progress Report"
      >
        <Download className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
