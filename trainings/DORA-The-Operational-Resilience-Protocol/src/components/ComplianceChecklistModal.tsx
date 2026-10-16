import React from 'react';
import { CheckSquare, Square, ShieldCheck } from 'lucide-react';

export const DORA_MILESTONES = [
  { id: 'm1', title: 'ICT Risk Management Framework', description: 'Establish governance and map all critical ICT assets.' },
  { id: 'm2', title: 'ICT-Related Incident Reporting', description: 'Implement processes for classifying and reporting major incidents to regulators.' },
  { id: 'm3', title: 'Digital Operational Resilience Testing', description: 'Plan and conduct basic and advanced (TLPT) resilience testing.' },
  { id: 'm4', title: 'ICT Third-Party Risk Management', description: 'Update contracts and establish exit strategies for critical third-party providers.' },
  { id: 'm5', title: 'Information Sharing', description: 'Establish intelligence sharing agreements respecting data privacy.' },
];

interface ComplianceChecklistModalProps {
  completedMilestones: string[];
  onToggleMilestone: (id: string) => void;
  onClose: () => void;
}

export const ComplianceChecklistModal: React.FC<ComplianceChecklistModalProps> = ({ 
  completedMilestones, 
  onToggleMilestone, 
  onClose 
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-yellow-400/90 backdrop-blur-sm">
      <div className="bg-white border-8 border-black w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col">
        <div className="sticky top-0 bg-white border-b-4 border-black p-4 flex justify-between items-center z-10">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8" />
            <h2 className="text-2xl font-black uppercase tracking-tighter italic">Compliance Checklist</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-black hover:text-red-500 font-black text-3xl px-2 leading-none"
          >
            &times;
          </button>
        </div>
        
        <div className="p-8">
          <p className="font-bold mb-6 text-gray-700">Track your progress towards DORA compliance across the five key pillars. Mark these off as you complete chapters and build your resilience framework.</p>
          
          <div className="space-y-4">
            {DORA_MILESTONES.map((milestone) => {
              const isCompleted = completedMilestones.includes(milestone.id);
              
              return (
                <div 
                  key={milestone.id}
                  onClick={() => onToggleMilestone(milestone.id)}
                  className={`border-4 border-black p-4 cursor-pointer transition-all flex gap-4 ${
                    isCompleted ? 'bg-green-100 shadow-none translate-y-1 translate-x-1' : 'bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-50'
                  }`}
                >
                  <div className="mt-1">
                    {isCompleted ? (
                      <CheckSquare className="w-6 h-6 text-green-600" />
                    ) : (
                      <Square className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <h3 className={`font-black uppercase text-lg ${isCompleted ? 'text-green-800 line-through' : 'text-black'}`}>
                      {milestone.title}
                    </h3>
                    <p className={`text-sm font-bold mt-1 ${isCompleted ? 'text-green-700' : 'text-gray-600'}`}>
                      {milestone.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t-4 border-black text-center">
            <button 
              onClick={onClose}
              className="bg-black hover:bg-gray-800 text-white font-black uppercase tracking-widest border-4 border-black px-8 py-3 text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.4)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
            >
              Close Checklist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
