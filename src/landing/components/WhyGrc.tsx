import { motion } from 'motion/react';
import { Target, Zap, Lock } from 'lucide-react';

export function WhyGrc() {
  return (
    <section id="why-grchub" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Left Main Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="col-span-1 lg:col-span-7 bg-[#ffdc58] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl p-8 lg:p-12 relative group transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
      >
        <div className="relative z-10 flex flex-col h-full justify-center">
          <span className="text-black font-bold text-sm uppercase tracking-widest mb-4 block border-2 border-black inline-block px-3 py-1 bg-white w-max">
            Why GRCHUB?
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-black mb-6 font-heading leading-tight uppercase tracking-tight">
            Manage Complex Processes <br />
            From a Single Hub
          </h2>
          <p className="text-black/80 font-medium leading-relaxed max-w-lg mb-8 text-lg">
            In today's complex business world, managing GRC processes with manual and disconnected systems is no longer enough. Automate your processes with our AI-powered infrastructure.
          </p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-14 h-14 bg-[#2dd4bf] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center flex-shrink-0 rotate-[-3deg]">
                <Target className="w-8 h-8 text-black" />
              </div>
              <div>
                <h4 className="font-bold text-black mb-1 text-xl uppercase">Complex Regulations, Simple Solutions</h4>
                <p className="text-black/70 font-medium leading-snug">We simplify the complex language of different regulations and clarify them for your organization.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-14 h-14 bg-[#ff6b6b] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center flex-shrink-0 rotate-[3deg]">
                <Zap className="w-8 h-8 text-black" />
              </div>
              <div>
                <h4 className="font-bold text-black mb-1 text-xl uppercase">Silo-Breaking Approach</h4>
                <p className="text-black/70 font-medium leading-snug">We bridge the gap between governance and risk departments.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right Side Cards */}
      <div className="col-span-1 lg:col-span-5 flex flex-col gap-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex-1 bg-[#7c3aed] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl p-8 relative group transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="w-14 h-14 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center mb-6 rotate-[-2deg]">
                <Lock className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-3xl font-black text-white mb-3 uppercase tracking-tight">Proactive Security</h3>
              <p className="text-white/90 font-medium leading-relaxed text-lg">
                We help you establish preventive mechanisms before risks turn into crises.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex-1 bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl p-8 relative transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
        >
          <h3 className="text-2xl font-black text-black mb-3 uppercase tracking-tight">Our Vision</h3>
          <p className="text-black/80 font-medium leading-relaxed mb-6">
            Our goal is not just to provide software, but to train competent professionals who can integrate the GRC culture into the DNA of organizations.
          </p>
          <div className="mt-auto flex -space-x-3">
            <div className="w-12 h-12 rounded-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] overflow-hidden relative z-30">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100" alt="User" />
            </div>
            <div className="w-12 h-12 rounded-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] overflow-hidden relative z-20">
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100" alt="User" />
            </div>
            <div className="w-12 h-12 rounded-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] overflow-hidden relative z-10">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100" alt="User" />
            </div>
            <div className="w-12 h-12 rounded-full border-2 border-black bg-[#ffdc58] flex items-center justify-center text-sm font-black text-black relative z-0">
              +2k
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
