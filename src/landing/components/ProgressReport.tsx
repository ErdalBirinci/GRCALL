import { Shield, Award, Star } from 'lucide-react';

export function ProgressReport({ isLoggedIn }: { isLoggedIn: boolean }) {
  if (!isLoggedIn) return null;

  return (
    <div className="hidden print:block w-full bg-white p-8">
      <div className="border-8 border-black p-10 rounded-3xl">
        <h1 className="text-5xl font-black uppercase mb-2">GRC Progress Report</h1>
        <h2 className="text-2xl font-bold mb-10 text-gray-600">User: Jane Doe | Level 1 Analyst</h2>
        
        <div className="mb-12">
          <h3 className="text-2xl font-black uppercase mb-6 border-b-4 border-black pb-2 inline-block">Learning Journey</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-black"></div>
              <p className="font-bold text-xl flex-grow">Foundational Risk Management</p>
              <span className="font-black uppercase text-[#2dd4bf] border-2 border-black px-3 py-1 rounded-full text-sm">Completed</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-black"></div>
              <p className="font-bold text-xl flex-grow">GDPR & CCPA Basics</p>
              <span className="font-black uppercase text-[#2dd4bf] border-2 border-black px-3 py-1 rounded-full text-sm">Completed</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-black"></div>
              <p className="font-bold text-xl flex-grow">Audit Documentation Prep</p>
              <span className="font-black uppercase text-[#2dd4bf] border-2 border-black px-3 py-1 rounded-full text-sm">Completed</span>
            </div>
            <div className="flex items-center gap-4 opacity-50">
              <div className="w-6 h-6 rounded-full border-4 border-black"></div>
              <p className="font-bold text-xl flex-grow">Advanced Threat Modeling</p>
              <span className="font-black uppercase text-gray-500 border-2 border-gray-500 px-3 py-1 rounded-full text-sm">In Progress</span>
            </div>
          </div>
        </div>
        
        <div className="mb-12">
          <h3 className="text-2xl font-black uppercase mb-6 border-b-4 border-black pb-2 inline-block">Earned Badges</h3>
          <div className="flex gap-8">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-[#ffdc58] border-4 border-black flex items-center justify-center mb-4">
                <Shield className="w-12 h-12 text-black" />
              </div>
              <span className="font-black text-center uppercase max-w-[120px]">Risk Analyst 1</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-[#2dd4bf] border-4 border-black flex items-center justify-center mb-4">
                <Award className="w-12 h-12 text-black" />
              </div>
              <span className="font-black text-center uppercase max-w-[120px]">Compliance Master</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-[#ff6b6b] border-4 border-black flex items-center justify-center mb-4">
                <Star className="w-12 h-12 text-black" />
              </div>
              <span className="font-black text-center uppercase max-w-[120px]">Audit Ready</span>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t-4 border-black flex justify-between items-center">
          <div>
            <span className="font-black text-3xl block">GRCHUB.EU</span>
            <span className="font-bold text-gray-500 text-lg">Next-Gen Compliance Platform</span>
          </div>
          <span className="font-bold text-gray-500">Generated on {new Date().toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}
