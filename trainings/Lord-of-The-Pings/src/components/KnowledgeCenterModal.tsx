import { useState } from 'react';
import { X, Search, BookOpen, Shield, Lock, AlertTriangle, Activity } from 'lucide-react';
import * as motion from 'motion/react-client';

const KNOWLEDGE_ITEMS = [
  {
    id: 'least_privilege',
    category: 'Zero Trust',
    icon: Lock,
    title: 'Principle of Least Privilege (PoLP)',
    content: 'Granting users and processes only the bare minimum permissions necessary to perform their required tasks. This minimizes the potential blast radius of a breach by limiting what an attacker can access if they compromise an account.'
  },
  {
    id: 'micro_segmentation',
    category: 'Network Security',
    icon: Activity,
    title: 'Micro-segmentation',
    content: 'Dividing the network into smaller, isolated segments down to the individual workload level. This restricts lateral movement, meaning if an attacker compromises one segment, they cannot easily move to others.'
  },
  {
    id: 'assume_breach',
    category: 'Zero Trust',
    icon: Shield,
    title: 'Assume Breach',
    content: 'Operating under the assumption that the network has already been compromised or will be compromised soon. This mindset drives continuous monitoring, verification, and defense-in-depth strategies rather than relying on a strong perimeter.'
  },
  {
    id: 'continuous_verification',
    category: 'Zero Trust',
    icon: Activity,
    title: 'Continuous Verification',
    content: 'Never trusting any connection by default. Always verifying identity, device health, and context (like location and time) for every single access request, continuously throughout the session.'
  },
  {
    id: 'mfa',
    category: 'Identity',
    icon: Lock,
    title: 'Multi-Factor Authentication (MFA)',
    content: 'Requiring two or more forms of verification to access a resource (e.g., a password and a code sent to a mobile device). A foundational element of Zero Trust identity security.'
  },
  {
    id: 'defense_in_depth',
    category: 'Architecture',
    icon: Shield,
    title: 'Defense in Depth',
    content: 'Implementing multiple layers of security controls throughout an IT system. If one defense mechanism fails, another layer is there to thwart an attack.'
  },
  {
    id: 'impossible_travel',
    category: 'Threat Detection',
    icon: AlertTriangle,
    title: 'Impossible Travel',
    content: 'A security alert triggered when a user logs in from two geographically distant locations in a timeframe shorter than it would take to travel between them. Often indicates compromised credentials.'
  },
  {
    id: 'rbac',
    category: 'Identity',
    icon: Lock,
    title: 'Role-Based Access Control (RBAC)',
    content: 'Restricting network access based on the roles of individual users within an enterprise. Permissions are assigned to specific roles rather than individuals.'
  }
];

interface Props {
  onClose: () => void;
}

export default function KnowledgeCenterModal({ onClose }: Props) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = KNOWLEDGE_ITEMS.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-comic">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-xs"
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-3xl bg-yellow-300 border-4 border-black rounded-3xl shadow-[10px_10px_0px_0px_#000] overflow-hidden flex flex-col max-h-[85vh]"
      >
        <div className="flex items-center justify-between p-6 border-b-4 border-black bg-yellow-400">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-cyan-300 border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_#000]">
              <BookOpen className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-black font-bangers uppercase">KNOWLEDGE ARCHIVE</h2>
              <p className="text-xs font-black uppercase text-black font-bangers">ZERO TRUST DEFENSE MANUAL</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-500 border-3 border-black text-white hover:bg-red-600 transition-colors shadow-[3px_3px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>
        
        <div className="p-4 border-b-4 border-black bg-yellow-200">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black stroke-[3]" />
            <input 
              type="text" 
              placeholder="SEARCH HERO CONCEPTS, TACTICS, OR CONCEPTS..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border-3 border-black rounded-xl text-sm font-black text-black placeholder:text-slate-500 shadow-[3px_3px_0px_0px_#000] focus:outline-none uppercase font-bangers tracking-wider text-base"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 bg-yellow-100 custom-scrollbar">
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white border-3 border-black flex items-center justify-center mb-4 shadow-[4px_4px_0px_0px_#000]">
                <Search className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-black font-bangers uppercase text-black mb-1">NO TACTICS FOUND!</h3>
              <p className="text-sm font-bold text-slate-900 max-w-sm">No knowledge matches "{searchQuery}". Try another search query!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="bg-white border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000]">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-300 border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000] text-black">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-black font-bangers text-black uppercase">{item.category}</div>
                        <h3 className="text-base font-black font-bangers text-black uppercase leading-tight">{item.title}</h3>
                      </div>
                    </div>
                    <p className="text-xs font-bold text-slate-900 leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
