import { motion } from 'motion/react';
import { BookOpen, Shield, LayoutDashboard, LineChart, Users, FileCheck } from 'lucide-react';

const features = [
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: 'Comprehensive Training Modules',
    description: 'Interactive and scenario-based training explaining GRC concepts from basics to advanced levels.',
    tooltip: 'Master real-world compliance scenarios'
  },
  {
    icon: <LayoutDashboard className="w-5 h-5" />,
    title: 'Central Management Dashboard',
    description: 'Monitor, report, and manage all your compliance and risk processes from a single screen.',
    tooltip: 'Single source of truth for GRC'
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'Up-to-Date Regulations',
    description: 'Stay instantly informed about changes in GDPR, CCPA, ISO standards, and local regulations.',
    tooltip: 'Never miss a regulatory update'
  },
  {
    icon: <LineChart className="w-5 h-5" />,
    title: 'Risk Analysis and Scoring',
    description: 'Map out your organization\'s risk profile, identify potential threats in advance, and score them.',
    tooltip: 'Proactive threat identification'
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: 'Expert Community',
    description: 'Connect with GRC professionals, share experiences, and learn best practices.',
    tooltip: 'Learn from industry peers'
  },
  {
    icon: <FileCheck className="w-5 h-5" />,
    title: 'Audit Preparation',
    description: 'Easily organize necessary documentation and evidence for internal and external audits.',
    tooltip: 'Streamline your audit workflows'
  },
];

export function Features() {
  const bgColors = ['bg-white', 'bg-[#ffdc58]', 'bg-[#ff6b6b]', 'bg-[#2dd4bf]', 'bg-white', 'bg-[#7c3aed]'];
  const textColors = ['text-black', 'text-black', 'text-white', 'text-black', 'text-black', 'text-white'];
  const descColors = ['text-gray-700', 'text-gray-900', 'text-white', 'text-gray-900', 'text-gray-700', 'text-purple-100'];

  return (
    <section id="features" className="flex flex-col gap-12 pt-16">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          What's Inside the Platform?
        </h2>
        <p className="text-gray-800 font-bold text-xl bg-white border-2 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          A comprehensive ecosystem that goes beyond theoretical knowledge, showing you how to apply GRC processes in practice.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => {
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className={`relative ${bgColors[index]} ${textColors[index]} border-4 border-black rounded-[2rem] p-8 flex flex-col justify-between group shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all`}
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 -translate-y-full opacity-0 group-hover:opacity-100 group-hover:-translate-y-full transition-all duration-300 pointer-events-none z-50 w-max max-w-[220px]">
                <div className="bg-black text-white text-xs font-bold py-2 px-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] border-2 border-white relative text-center">
                  {feature.tooltip}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-black border-b-2 border-r-2 border-white rotate-45"></div>
                </div>
              </div>
              
              <div>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 bg-white border-4 border-black text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-black text-2xl mb-4 uppercase leading-tight">{feature.title}</h3>
                <p className={`font-bold text-base leading-relaxed mb-8 ${descColors[index]}`}>
                  {feature.description}
                </p>
              </div>
              <div className="pt-4 border-t-4 border-black/10">
                <span className="font-black text-sm inline-flex items-center gap-2 group-hover:gap-4 transition-all uppercase">
                  Learn More &rarr;
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
