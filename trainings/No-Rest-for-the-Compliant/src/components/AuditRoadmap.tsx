import React from 'react';
import { CheckCircle2, LucideIcon, Lock, Cloud, Shield, Database, LayoutTemplate, Briefcase, FileText, AlertTriangle, PlayCircle } from 'lucide-react';

export interface Stage {
  id: string;
  name: string;
  nodes: string[];
  icon: LucideIcon;
}

export const AUDIT_STAGES: Stage[] = [
  { id: 'planning', name: 'Audit Planning', nodes: ['start_node', 'node_audit_charter'], icon: Briefcase },
  { id: 'governance', name: 'IT Governance', nodes: ['node_governance_review', 'node_quiz_1'], icon: LayoutTemplate },
  { id: 'asset_protection', name: 'Asset Protection', nodes: ['node_identity_access', 'node_network_security'], icon: Shield },
  { id: 'cloud_migration', name: 'Cloud Migration', nodes: ['node_cloud_migration', 'node_vendor_risk_management', 'node_agile_sdlc', 'node_quiz_2'], icon: Cloud },
  { id: 'resilience', name: 'Resilience & Ops', nodes: ['node_data_classification', 'node_bcp_review', 'node_vulnerability_management'], icon: Database },
  { id: 'incident', name: 'Incident Response', nodes: ['node_incident_response', 'node_forensics', 'node_physical_security', 'node_social_engineering', 'node_quiz_3'], icon: AlertTriangle },
  { id: 'cloud_sec', name: 'Cloud Security', nodes: ['node_cloud_security_assessment', 'node_cloud_cspm_implementation', 'node_cloud_breach_event'], icon: Cloud },
  { id: 'privacy', name: 'Data Privacy', nodes: ['node_data_privacy_compliance', 'node_privacy_impact_assessment', 'node_regulatory_audit'], icon: Lock },
  { id: 'bcp_deep', name: 'BCP Deep Dive', nodes: ['node_bcp_deep_dive', 'node_disaster_recovery_test', 'node_ransomware_attack'], icon: Database },
  { id: 'reporting', name: 'Final Reporting', nodes: ['node_final_reporting', 'node_board_presentation', 'victory_node'], icon: FileText }
];

interface AuditRoadmapProps {
  currentNodeId: string;
}

export const AuditRoadmap: React.FC<AuditRoadmapProps> = ({ currentNodeId }) => {
  const currentStageIndex = AUDIT_STAGES.findIndex(stage => stage.nodes.includes(currentNodeId));
  
  // If game is over, it might not be in the stages. So if -1, we can assume it's game over or end.
  const activeIndex = currentStageIndex === -1 ? AUDIT_STAGES.length : currentStageIndex;

  return (
    <div className="bg-white border-3 border-black rounded-xl p-5 shadow-[4px_4px_0px_0px_#000] mb-6 font-comic">
      <h3 className="text-sm font-bangers tracking-wider text-black uppercase mb-4 flex items-center justify-between">
        <span className="flex items-center gap-2">
          <PlayCircle className="w-5 h-5 text-teal-600 stroke-[2.5]" />
          ISSUE CHAPTER PROGRESS
        </span>
        <span className="bg-yellow-300 text-black border border-black text-[10px] px-2 py-0.5 rounded font-bangers">
          CH. {Math.min(activeIndex + 1, AUDIT_STAGES.length)} / {AUDIT_STAGES.length}
        </span>
      </h3>
      
      <div className="relative">
        <div className="absolute left-[15px] top-3 bottom-3 w-1 bg-black"></div>
        <div className="space-y-3">
          {AUDIT_STAGES.map((stage, index) => {
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;
            
            const Icon = stage.icon;

            return (
              <div key={stage.id} className={`relative flex items-center gap-3 transition-all ${isActive ? 'opacity-100 scale-[1.02]' : isCompleted ? 'opacity-85' : 'opacity-40'}`}>
                <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-lg border-2 border-black transition-colors ${isActive ? 'bg-yellow-400 text-black shadow-[2px_2px_0px_0px_#000]' : isCompleted ? 'bg-teal-400 text-black shadow-[2px_2px_0px_0px_#000]' : 'bg-stone-100 text-stone-400'}`}>
                  {isCompleted ? <CheckCircle2 className="w-5 h-5 stroke-[2.5] text-black" /> : <Icon className="w-4 h-4 stroke-[2.5]" />}
                </div>
                
                <div className="flex-1">
                  <div className={`text-sm font-bangers tracking-wide ${isActive ? 'text-black bg-yellow-200 border border-black px-2 py-0.5 rounded inline-block shadow-[2px_2px_0px_0px_#000]' : isCompleted ? 'text-stone-800' : 'text-stone-500'}`}>
                    {index + 1}. {stage.name}
                  </div>
                  {isActive && (
                    <span className="ml-2 text-[9px] font-bangers tracking-widest text-red-600 bg-red-100 px-1.5 py-0.5 border border-red-500 rounded uppercase animate-pulse">
                      ACTIVE NOW
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

