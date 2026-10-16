import { motion, AnimatePresence } from 'motion/react';
import { Book, X } from 'lucide-react';
import { useSound } from '../hooks/useSound';

export function CodexModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { playBlip } = useSound();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white border-[6px] border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] w-full max-w-2xl max-h-[80vh] flex flex-col"
        >
          <div className="bg-[#4ECDC4] p-4 border-b-[4px] border-black flex justify-between items-center">
            <h2 className="text-2xl font-bangers flex items-center gap-2">
              <Book /> The NIST Codex
            </h2>
            <button 
              onClick={() => { playBlip(); onClose(); }}
              className="p-1 hover:bg-white border-2 border-transparent hover:border-black transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="p-6 overflow-y-auto custom-scrollbar flex flex-col gap-4">
            <div className="border-2 border-black p-4 bg-gray-50">
              <h3 className="font-bold text-lg text-[#FF6B6B] uppercase border-b-2 border-black pb-1 mb-2">Core RBAC (RBAC0)</h3>
              <p className="text-sm">The foundation of Role-Based Access Control. Users are assigned to Roles, and Roles are assigned Permissions. Users acquire permissions exclusively through their roles.</p>
            </div>
            
            <div className="border-2 border-black p-4 bg-gray-50">
              <h3 className="font-bold text-lg text-[#FF6B6B] uppercase border-b-2 border-black pb-1 mb-2">Hierarchical RBAC (RBAC1)</h3>
              <p className="text-sm">Roles can have a hierarchy. Senior roles (e.g., Manager) inherit the permissions of junior roles (e.g., Employee). This reduces the number of explicit role assignments needed.</p>
            </div>

            <div className="border-2 border-black p-4 bg-gray-50">
              <h3 className="font-bold text-lg text-[#FF6B6B] uppercase border-b-2 border-black pb-1 mb-2">Static Separation of Duty (SSD)</h3>
              <p className="text-sm">A constraint that prevents a user from being assigned to two conflicting roles. For example, a user cannot be both an 'Auditor' and a 'System Admin'.</p>
            </div>

            <div className="border-2 border-black p-4 bg-gray-50">
              <h3 className="font-bold text-lg text-[#FF6B6B] uppercase border-b-2 border-black pb-1 mb-2">Dynamic Separation of Duty (DSD)</h3>
              <p className="text-sm">A constraint that allows a user to be assigned conflicting roles, but prevents them from activating both roles simultaneously in the same session.</p>
            </div>

            <div className="border-2 border-black p-4 bg-gray-50">
              <h3 className="font-bold text-lg text-[#FF6B6B] uppercase border-b-2 border-black pb-1 mb-2">Attribute-Based Access Control (ABAC)</h3>
              <p className="text-sm">An extension where access is granted based on attributes of the User, Resource, Environment (like time of day or location), and Action (NIST SP 800-162).</p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
