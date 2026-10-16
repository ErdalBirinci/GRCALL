import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Terminal, FileCode, Search, ChevronRight } from 'lucide-react';
import { Vulnerability } from '../types';
import { ThoughtBubble } from './ThoughtBubble';

interface Props {
  vulnerabilities: Vulnerability[];
  onNavigateToRisk: (tab: 'terminal' | 'editor' | 'logs') => void;
}

export function RiskExplorer({ vulnerabilities, onNavigateToRisk }: Props) {
  const [hoveredVulnId, setHoveredVulnId] = useState<string | null>(null);

  const getTabForVulnerability = (title: string): 'terminal' | 'editor' | 'logs' => {
    const t = title.toLowerCase();
    if (t.includes('mfa') || t.includes('oauth') || t.includes('exposed in ci/cd')) {
      return 'terminal';
    }
    if (t.includes('public access') || t.includes('iac') || t.includes('legacy auth') || t.includes('encryption')) {
      return 'editor';
    }
    return 'terminal';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-rose-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-amber-500';
      default: return 'bg-blue-500';
    }
  };

  const getSeverityText = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-rose-600 bg-rose-50';
      case 'High': return 'text-orange-600 bg-orange-50';
      case 'Medium': return 'text-amber-600 bg-amber-50';
      default: return 'text-blue-600 bg-blue-50';
    }
  };

  const getThoughtForSeverity = (severity: string) => {
    switch (severity) {
      case 'Critical': return "Is it too late to pivot to goat farming?";
      case 'High': return "My coffee isn't strong enough for this.";
      case 'Medium': return "I'll put it on the backlog. Right at the top.";
      default: return "Probably just a feature.";
    }
  };

  // Build a simple tree by severity
  const tree = {
    Critical: vulnerabilities.filter(v => v.severity === 'Critical' && v.status === 'Discovered'),
    High: vulnerabilities.filter(v => v.severity === 'High' && v.status === 'Discovered'),
    Medium: vulnerabilities.filter(v => v.severity === 'Medium' && v.status === 'Discovered'),
    Low: vulnerabilities.filter(v => v.severity === 'Low' && v.status === 'Discovered'),
  };

  return (
    <div className="flex flex-col h-full comic-panel p-6 overflow-y-auto w-full min-h-[600px]">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Search className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-black font-display">Risk Explorer</h2>
          <p className="text-sm text-gray-800">Hierarchical view of active vulnerabilities across the environment.</p>
        </div>
      </div>

      <div className="flex-1 space-y-6">
        {Object.entries(tree).map(([severity, vulns]) => {
          if (vulns.length === 0) return null;
          return (
            <div key={severity} className="space-y-2">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2 h-2 rounded-full ${getSeverityColor(severity)}`} />
                <h3 className="font-bold text-black">{severity} Risks</h3>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-gray-800">
                  {vulns.length}
                </span>
              </div>
              
              <div className="pl-4 border-l-2 border-slate-100 space-y-3">
                {vulns.map((vuln, i) => {
                  const targetTab = getTabForVulnerability(vuln.title);
                  const isHovered = hoveredVulnId === vuln.id;
                  return (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={vuln.id}
                      onClick={() => onNavigateToRisk(targetTab)}
                      onMouseEnter={() => setHoveredVulnId(vuln.id)}
                      onMouseLeave={() => setHoveredVulnId(null)}
                      className="relative group flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-md hover:shadow-blue-50 transition-all cursor-pointer"
                    >
                      {isHovered && (
                        <ThoughtBubble text={getThoughtForSeverity(severity)} isVisible={isHovered} position="top" />
                      )}
                      <div className="flex items-start gap-3 mb-3 sm:mb-0 min-w-0 flex-1 relative z-10">
                        <div className="mt-0.5 shrink-0">
                          <AlertTriangle className={`w-4 h-4 ${severity === 'Critical' ? 'text-rose-500' : severity === 'High' ? 'text-orange-500' : 'text-amber-500'}`} />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold font-display tracking-wide text-black text-sm group-hover:text-blue-700 transition-colors break-words">
                            {vuln.title}
                          </h4>
                          <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className="text-[10px] font-mono text-gray-800">ID: {vuln.id}</span>
                            <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${getSeverityText(vuln.severity)}`}>
                              {vuln.severity}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 pl-7 sm:pl-0 shrink-0 relative z-10">
                        <span className="text-xs font-medium text-gray-800 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                          {targetTab === 'terminal' ? <Terminal className="w-3 h-3" /> : <FileCode className="w-3 h-3" />}
                          Open in {targetTab === 'terminal' ? 'Terminal' : 'Editor'}
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
        
        {vulnerabilities.filter(v => v.status === 'Discovered').length === 0 && (
          <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-slate-200 rounded-2xl">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-black">No Active Risks</h3>
            <p className="text-gray-800 mt-1 max-w-sm">All identified vulnerabilities have been remediated in this scenario.</p>
          </div>
        )}
      </div>
    </div>
  );
}
