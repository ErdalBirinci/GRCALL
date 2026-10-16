import { motion } from 'motion/react';
import { PlayCircle, CheckCircle2 } from 'lucide-react';

export function Learn({ onJoinClick }: { onJoinClick: () => void }) {
  return (
    <section id="learn" className="flex flex-col gap-6 pt-12">
      <div className="bg-[#2dd4bf] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl overflow-hidden relative transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        <div className="grid lg:grid-cols-2 relative z-10">
          <div className="p-8 lg:p-16 flex flex-col justify-center">
            <span className="text-black font-bold text-sm uppercase tracking-widest mb-4 block border-2 border-black inline-block px-3 py-1 bg-white w-max">
              Training Modules
            </span>
            <h3 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase leading-tight">
              Learn GRC in Detail <br /> Through Practice
            </h3>
            <ul className="space-y-5 mb-8">
              {[
                'Case studies based on real corporate scenarios',
                'Practice in simulated audit environments',
                'Step-by-step risk assessment methodologies',
                'Clause-by-clause analysis of current regulations',
              ].map((item, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-black shrink-0 mt-0.5" />
                  <span className="text-lg font-medium text-black/80">{item}</span>
                </motion.li>
              ))}
            </ul>
            <div>
               <button className="inline-flex items-center gap-2 px-8 py-4 bg-[#ff6b6b] text-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-black text-lg uppercase transition-transform hover:translate-y-1 hover:shadow-none active:translate-y-2 active:shadow-none">
                  <PlayCircle className="w-6 h-6" />
                  Watch a Sample Lesson
               </button>
            </div>
          </div>
          
          <div className="relative bg-[#ffdc58] lg:border-l-4 border-black min-h-[400px] border-t-4 lg:border-t-0 p-8 flex items-center justify-center">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center opacity-40 grayscale mix-blend-multiply"></div>
            
            <div className="w-full max-w-sm relative z-10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white border-4 border-black p-6 rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-3"
              >
                <div className="text-sm text-black font-black mb-2 uppercase tracking-wider border-b-2 border-black pb-2 inline-block">Module 1: Basic Concepts</div>
                <div className="text-2xl font-black text-black mb-6 uppercase leading-tight mt-2">Risk Management Frameworks and COSO</div>
                <div className="w-full bg-black/10 border-2 border-black rounded-full h-4 mb-2 overflow-hidden">
                  <div className="bg-[#7c3aed] border-r-2 border-black h-full relative" style={{ width: '45%' }}>
                    <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-20 mix-blend-overlay"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center text-sm text-black font-black">
                  <span className="uppercase">Progress</span>
                  <span className="">%45</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Footer Row */}
      <section className="bg-[#7c3aed] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl p-10 flex flex-col md:flex-row items-center justify-between text-white mt-6 transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        
        <div className="mb-6 md:mb-0 max-w-lg text-center md:text-left relative z-10">
          <h4 className="text-4xl md:text-5xl font-black tracking-tight mb-4 font-heading uppercase text-white">Ready for Security?</h4>
          <p className="text-lg font-medium text-white/90">Join the grchub.eu community today and lead your compliance processes with confidence.</p>
        </div>
        <button 
          onClick={onJoinClick}
          className="px-10 py-5 bg-[#ffdc58] text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] font-black text-xl uppercase transition-transform hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-2 active:shadow-none shrink-0 relative z-10"
        >
          Get Started Now
        </button>
      </section>
    </section>
  );
}
