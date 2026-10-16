import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, Download, ExternalLink, Library } from 'lucide-react';
import { nis2Resources } from '../data/nis2Data';

export function ResourceLibrary({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-x-4 top-[5%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-3xl z-50 bg-white rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col max-h-[90vh] border border-[#EFEFEF]"
          >
            
            <div className="flex items-center justify-between p-6 border-b border-[#EFEFEF] relative z-10 bg-[#FAF5F0]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white border border-[#EFEFEF] text-[#50CFC5] rounded-full flex items-center justify-center shadow-sm">
                  <Library className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-[#333333] tracking-tight">Resource Library</h2>
              </div>
              <button
                onClick={onClose}
                className="p-3 text-[#777777] hover:text-[#333333] hover:bg-white rounded-full transition-all border border-transparent hover:border-[#EFEFEF]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-8 relative z-10 custom-scrollbar bg-white">
              <div className="space-y-10">
                {nis2Resources.map((mod, idx) => (
                  <div key={idx} className="space-y-5">
                    <h3 className="text-lg font-bold text-[#333333] flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#50CFC5]"></span>
                      {mod.module}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {mod.items.map((item, itemIdx) => {
                        const isLink = item.type === 'link';
                        const Icon = isLink ? ExternalLink : Download;
                        
                        return (
                          <a
                            key={itemIdx}
                            href={item.url}
                            target={isLink ? "_blank" : undefined}
                            rel={isLink ? "noopener noreferrer" : undefined}
                            className="flex items-center p-5 rounded-2xl bg-[#FAF5F0] border border-[#EFEFEF] hover:border-[#50CFC5]/50 hover:bg-white hover:shadow-sm transition-all group"
                          >
                            <div className="w-12 h-12 rounded-xl bg-white border border-[#EFEFEF] text-[#999999] flex items-center justify-center group-hover:bg-[#50CFC5]/10 group-hover:text-[#50CFC5] group-hover:border-[#50CFC5]/20 transition-all shrink-0 shadow-sm">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div className="ml-4 flex-1">
                              <div className="text-sm font-bold text-[#333333] transition-colors line-clamp-2 pr-2">{item.title}</div>
                              <div className="text-[10px] text-[#999999] mt-1.5 uppercase tracking-widest font-bold flex items-center gap-1.5">
                                {item.type === 'pdf' ? 'PDF Guide' : item.type === 'template' ? 'Resource Template' : 'External Link'}
                              </div>
                            </div>
                            <div className="ml-2 text-[#BBBBBB] group-hover:text-[#50CFC5] transition-colors shrink-0">
                              <Icon className="w-5 h-5" />
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
