import React from 'react';
import { BookOpen, FileText, Lock } from 'lucide-react';

// Hardcoded library of evidence mapped to their secret IDs
export const EVIDENCE_DB: Record<string, { name: string, description: string, flavorText: string }> = {
  'sec-hacker-manifesto': {
    name: 'The Hacker Manifesto',
    description: 'A fragmented text file found in the honeypot.',
    flavorText: '"They think their perimeters are secure. But identity is the new perimeter, and humans always reuse passwords..."'
  },
  'sec-phishing-drafts': {
    name: 'Intercepted Drafts',
    description: 'Email templates meant for the CEO.',
    flavorText: '"URGENT: Payroll update required. Click here to verify your details... Classic, but it works every time on the new hires."'
  },
  'sec-legacy-auth-log': {
    name: 'Legacy Auth Logs',
    description: 'IMAP4 connection attempts from unknown IPs.',
    flavorText: 'An avalanche of failed logins, bypassing modern MFA requirements. The back door was left wide open.'
  },
  'sec-overprivileged-token': {
    name: 'Overprivileged Token',
    description: 'An OAuth token with directory read/write access.',
    flavorText: 'Why did the coffee machine app need permission to read all user emails? Someone didn\'t check the scopes.'
  }
};

export const SecurityLibrary: React.FC<{ unlockedSecrets: Record<string, boolean> }> = ({ unlockedSecrets }) => {
  const secretIds = Object.keys(EVIDENCE_DB);
  
  return (
    <section className="mt-2 bg-white border-[4px] border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex justify-between items-center border-b-2 border-black pb-2 mb-4">
        <h2 className="font-black uppercase italic flex items-center gap-2">
          <BookOpen size={20} className="text-[#00A4EF]" /> Security Library: Case Files
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {secretIds.map(id => {
          const isUnlocked = unlockedSecrets[id];
          const evidence = EVIDENCE_DB[id];
          
          return (
            <div 
              key={id} 
              className={`border-[3px] border-black p-4 flex flex-col relative transition-all ${isUnlocked ? 'bg-blue-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1' : 'bg-gray-100 opacity-60 grayscale'}`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 border-[2px] border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${isUnlocked ? 'bg-[#00A4EF] text-white' : 'bg-gray-400 text-gray-800'}`}>
                  {isUnlocked ? <FileText size={24} /> : <Lock size={24} />}
                </div>
                <h3 className="font-black uppercase tracking-wider text-sm md:text-base">
                  {isUnlocked ? evidence.name : 'Classified Evidence'}
                </h3>
              </div>
              
              {isUnlocked ? (
                <div className="mt-2 flex flex-col gap-2">
                  <p className="text-sm font-bold text-gray-700">{evidence.description}</p>
                  <div className="p-3 bg-white border-l-[4px] border-black italic text-sm font-medium">
                    {evidence.flavorText}
                  </div>
                </div>
              ) : (
                <div className="mt-2 text-sm font-bold text-gray-500 flex items-center gap-2">
                  Find the interactive secret in the simulation to unlock.
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
