import { Shield, ChevronDown, Zap } from 'lucide-react';
import { useState } from 'react';
import { getRankForXP } from '../data/achievements';

interface Props {
  activeModule: string | null;
  onSelect: (module: string) => void;
  totalXP: number;
}

const CATEGORIES = [
  {
    id: 'm365',
    title: '⚡ M365 SECURITY MISSIONS',
    bgColor: 'bg-cyan-300',
    items: [
      { id: 'midnight_leak', name: 'M365 Midnight Leak' },
      { id: 'm365_admin_hijack', name: 'Global Admin Hijack' },
      { id: 'm365_ransomware', name: 'SharePoint Ransomware' },
      { id: 'm365_impossible_travel', name: 'Impossible Travel Alert' },
      { id: 'm365_malicious_app', name: 'Malicious OAuth App' },
      { id: 'm365_teams_guest', name: 'Teams Guest Misconfiguration' },
      { id: 'm365_email_forwarding', name: 'Mass Email Forwarding' },
      { id: 'm365_brute_force', name: 'Legacy Auth Brute Force' },
      { id: 'm365_overprivileged', name: 'Overprivileged Helpdesk' },
      { id: 'm365_dlp_evasion', name: 'DLP Evasion Tactics' }
    ]
  },
  {
    id: 'iso27001',
    title: '🛡️ ISO 27001 AUDIT QUESTS',
    bgColor: 'bg-purple-300',
    items: [
      { id: 'iso_27001', name: 'Vendor Risk Management' },
      { id: 'iso_asset_mgmt', name: 'A.8 Asset Inventory Gap' },
      { id: 'iso_access_review', name: 'A.9 Access Review Failure' },
      { id: 'iso_crypto', name: 'A.10 Cryptography Weakness' },
      { id: 'iso_phys_sec', name: 'A.11 Physical Breach Alarm' },
      { id: 'iso_ops_sec', name: 'A.12 Malware Outbreak Test' },
      { id: 'iso_network_sec', name: 'A.13 Network Assessment' },
      { id: 'iso_sdlc', name: 'A.14 Secure Development' },
      { id: 'iso_incident', name: 'A.16 IR Plan Test' },
      { id: 'iso_bcp', name: 'A.17 Business Continuity Drill' }
    ]
  },
  {
    id: 'nis2',
    title: '💥 NIS2 GAP BATTLES',
    bgColor: 'bg-orange-300',
    items: [
      { id: 'nis2_gap', name: '24-hour Early Warning' },
      { id: 'nis2_supply_chain', name: 'Supply Chain Defense' },
      { id: 'nis2_reporting', name: 'Significant Incident Reporting' },
      { id: 'nis2_risk_mgmt', name: 'Risk Management Strategy' },
      { id: 'nis2_cyber_hygiene', name: 'Basic Cyber Hygiene Check' },
      { id: 'nis2_exec_accountability', name: 'Exec Accountability Audit' },
      { id: 'nis2_vulnerability', name: 'Vulnerability Disclosure' },
      { id: 'nis2_crypto', name: 'Cryptography Requirements' },
      { id: 'nis2_dr', name: 'Disaster Recovery Plan' },
      { id: 'nis2_training', name: 'Mandatory Awareness Training' }
    ]
  }
];

export default function Sidebar({ activeModule, onSelect, totalXP }: Props) {
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({
    m365: true,
    iso27001: true,
    nis2: true
  });

  const toggleCategory = (id: string) => {
    setExpandedCats(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const rank = getRankForXP(totalXP);

  return (
    <aside className="w-72 border-r-4 border-black flex flex-col shrink-0 bg-yellow-50 z-20 font-comic">
      <div 
        className="p-5 flex flex-col gap-1 border-b-4 border-black bg-yellow-400 cursor-pointer hover:bg-yellow-300 transition-colors shadow-[0_4px_0_0_#000]" 
        onClick={() => onSelect('dashboard')}
      >
        <div className="flex items-center justify-between">
          <div className="text-[11px] font-black text-black tracking-widest uppercase font-bangers bg-white px-2 py-0.5 rounded border border-black shadow-[2px_2px_0_0_#000]">
            LORD OF THE PINGS
          </div>
          <span className="text-xs font-black bg-red-500 text-white px-1.5 py-0.5 rounded border border-black font-bangers">ISSUE #1</span>
        </div>
        <h1 className="font-black text-2xl tracking-tight text-black font-bangers mt-1">SECURITY ROADMAP</h1>
      </div>
      
      <nav className="flex-1 overflow-y-auto p-3 space-y-5 custom-scrollbar bg-yellow-50/80">
        {CATEGORIES.map(category => (
          <div key={category.id} className="space-y-1 relative">
            <div 
              className="group flex flex-col gap-0.5 sticky top-0 bg-yellow-50 z-10 pb-1 cursor-pointer pt-1"
              onClick={() => toggleCategory(category.id)}
            >
              <div className={`flex items-center justify-between p-2 rounded-xl border-2 border-black ${category.bgColor} shadow-[2px_2px_0px_0px_#000]`}>
                 <div className="text-[12px] font-black uppercase tracking-wide text-black font-bangers">{category.title}</div>
                 <ChevronDown className={`w-4 h-4 text-black transition-transform ${expandedCats[category.id] ? '' : '-rotate-90'}`} />
              </div>
            </div>
            
            <div className={`space-y-1.5 pt-1 ${expandedCats[category.id] ? 'block' : 'hidden'}`}>
              {category.items.map(item => {
                const isActive = activeModule === item.id;
                
                return (
                  <button 
                    key={item.id}
                    onClick={() => onSelect(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all ${isActive ? 'bg-amber-300 text-black border-2 border-black font-black shadow-[3px_3px_0px_0px_#000] translate-x-1' : 'text-slate-900 bg-white border border-black/30 hover:border-black hover:bg-yellow-100 font-bold hover:shadow-[2px_2px_0px_0px_#000]'}`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 border border-black ${isActive ? 'bg-red-500' : 'bg-slate-300'}`}></span>
                    <span className="text-[13px] text-left truncate font-bold">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t-4 border-black bg-white">
        <div className="flex items-center gap-3 p-2 rounded-xl border-2 border-black bg-cyan-100 shadow-[2px_2px_0px_0px_#000]">
          <div className="w-10 h-10 rounded-xl bg-yellow-300 border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000]">
            <span className="text-sm font-black text-black font-bangers">CISO</span>
          </div>
          <div className="overflow-hidden">
            <div className={`text-sm font-black truncate font-bangers uppercase text-black`}>{rank.title}</div>
            <div className="text-[11px] font-black text-black font-comic">{totalXP.toLocaleString()} XP EARNED</div>
          </div>
        </div>
        <div className="mt-2 flex gap-2 flex-wrap">
          <div className="px-2 py-0.5 bg-yellow-300 border-2 border-black text-black rounded-lg text-[10px] font-black uppercase font-bangers shadow-[2px_2px_0px_0px_#000]">
            HERO STATUS: ACTIVE
          </div>
        </div>
      </div>
    </aside>
  );
}
