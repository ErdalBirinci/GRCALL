import React, { useState } from 'react';
import { Server, Shield, Cloud, Database, Lock, Globe, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';
import { Tooltip } from './Tooltip';
import { motion } from 'motion/react';
import { ThoughtBubble } from './ThoughtBubble';

interface Node {
  id: string;
  label: string;
  type: 'identity' | 'service' | 'third-party' | 'database';
  status: 'secure' | 'warning' | 'critical';
  x: number;
  y: number;
  description: string;
  thoughtBubbleText?: string;
}

interface Edge {
  source: string;
  target: string;
  label: string;
  status: 'secure' | 'warning' | 'critical';
}

const nodes: Node[] = [
  { id: 'entra', label: 'Azure AD (Entra)', type: 'identity', status: 'warning', x: 50, y: 15, description: 'Primary Identity Provider. Missing MFA for Global Admins.', thoughtBubbleText: 'No MFA for Admins?! Who approved this architecture? A toddler?' },
  { id: 'aws-s3', label: 'AWS S3 (legacy-logs)', type: 'service', status: 'critical', x: 20, y: 50, description: 'Storage bucket containing CI/CD logs. Public access enabled.', thoughtBubbleText: 'Ah, the classic public S3 bucket. A hacker\'s best friend.' },
  { id: 'analytics-pro', label: 'AnalyticsPro', type: 'third-party', status: 'critical', x: 80, y: 50, description: 'Third-party SaaS. Compromised vendor with active OAuth token.', thoughtBubbleText: 'Third-party risk is just a fancy term for "we let someone else ruin our day."' },
  { id: 'db-main', label: 'Customer DB', type: 'database', status: 'secure', x: 50, y: 85, description: 'PostgreSQL database. Encrypted at rest.', thoughtBubbleText: 'Finally, something that is actually secure! Wait, who has the keys?' },
  { id: 'iac-repo', label: 'IaC Repository', type: 'service', status: 'warning', x: 15, y: 15, description: 'GitHub repo for Terraform. Hardcoded secrets detected.', thoughtBubbleText: 'Hardcoded secrets... developers love to live dangerously.' },
  { id: 'k8s-cluster', label: 'EKS Cluster', type: 'service', status: 'secure', x: 85, y: 15, description: 'Production Kubernetes cluster.', thoughtBubbleText: 'Kubernetes: making simple things complicated since 2014.' },
];

const edges: Edge[] = [
  { source: 'entra', target: 'analytics-pro', label: 'OAuth (Read/Write)', status: 'critical' },
  { source: 'entra', target: 'aws-s3', label: 'IAM Role', status: 'secure' },
  { source: 'entra', target: 'k8s-cluster', label: 'OIDC', status: 'secure' },
  { source: 'analytics-pro', target: 'db-main', label: 'API Access', status: 'critical' },
  { source: 'iac-repo', target: 'aws-s3', label: 'Deploys', status: 'warning' },
  { source: 'aws-s3', target: 'db-main', label: 'Backups', status: 'secure' },
];

export function ControlMatrixView() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const getNodeIcon = (type: Node['type'], status: Node['status']) => {
    const colorClass = status === 'secure' ? 'text-emerald-500' : status === 'warning' ? 'text-amber-500' : 'text-rose-500';
    switch (type) {
      case 'identity': return <Shield className={`w-6 h-6 ${colorClass}`} />;
      case 'service': return <Cloud className={`w-6 h-6 ${colorClass}`} />;
      case 'third-party': return <Globe className={`w-6 h-6 ${colorClass}`} />;
      case 'database': return <Database className={`w-6 h-6 ${colorClass}`} />;
    }
  };

  const getStatusColor = (status: Node['status']) => {
    switch (status) {
      case 'secure': return 'bg-emerald-50 border-emerald-200';
      case 'warning': return 'bg-amber-50 border-amber-200';
      case 'critical': return 'bg-rose-50 border-rose-200';
    }
  };

  const getStrokeColor = (status: Edge['status']) => {
    switch (status) {
      case 'secure': return '#10b981'; // emerald-500
      case 'warning': return '#f59e0b'; // amber-500
      case 'critical': return '#e11d48'; // rose-600
    }
  };

  return (
    <div className="flex flex-col h-full comic-panel overflow-hidden min-h-[600px] animate-fade-in relative">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-yellow-50 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-black font-display">Control Matrix & Architecture</h2>
          <p className="text-sm text-gray-800">Interactive dependency mapping for OAuth connections and cloud resources.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-xs font-bold font-display tracking-wide text-gray-900">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div> Secure
          </div>
          <div className="flex items-center gap-2 text-xs font-bold font-display tracking-wide text-gray-900">
            <div className="w-3 h-3 rounded-full bg-amber-500"></div> Warning
          </div>
          <div className="flex items-center gap-2 text-xs font-bold font-display tracking-wide text-gray-900">
            <div className="w-3 h-3 rounded-full bg-rose-500"></div> Critical
          </div>
        </div>
      </div>

      <div className="flex-1 bg-slate-900/5 overflow-auto relative">
        <div className="min-w-[800px] min-h-[500px] w-full h-full relative">
        {/* SVG for connections */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <marker id="arrow-secure" viewBox="0 0 10 10" refX="28" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
            </marker>
            <marker id="arrow-warning" viewBox="0 0 10 10" refX="28" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
            </marker>
            <marker id="arrow-critical" viewBox="0 0 10 10" refX="28" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#e11d48" />
            </marker>
          </defs>
          {edges.map((edge, i) => {
            const sourceNode = nodes.find(n => n.id === edge.source);
            const targetNode = nodes.find(n => n.id === edge.target);
            if (!sourceNode || !targetNode) return null;
            
            const isHovered = hoveredNode === sourceNode.id || hoveredNode === targetNode.id;
            const opacity = hoveredNode ? (isHovered ? 1 : 0.2) : 0.6;
            const strokeWidth = isHovered ? 3 : 2;

            return (
              <g key={i} className="transition-all duration-300" style={{ opacity }}>
                <line 
                  x1={`${sourceNode.x}%`} 
                  y1={`${sourceNode.y}%`} 
                  x2={`${targetNode.x}%`} 
                  y2={`${targetNode.y}%`} 
                  stroke={getStrokeColor(edge.status)} 
                  strokeWidth={strokeWidth}
                  strokeDasharray={edge.status === 'warning' ? '5,5' : 'none'}
                  markerEnd={`url(#arrow-${edge.status})`}
                />
                <rect 
                  x={`${(sourceNode.x + targetNode.x) / 2}%`} 
                  y={`${(sourceNode.y + targetNode.y) / 2}%`} 
                  width="100" 
                  height="20" 
                  fill="white" 
                  rx="4"
                  className="transform -translate-x-[50px] -translate-y-[10px]"
                />
                <text 
                  x={`${(sourceNode.x + targetNode.x) / 2}%`} 
                  y={`${(sourceNode.y + targetNode.y) / 2}%`} 
                  textAnchor="middle" 
                  dominantBaseline="middle"
                  className="text-[10px] font-bold fill-slate-600 uppercase tracking-wider"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Nodes */}
        {nodes.map((node) => {
          const isHovered = hoveredNode === node.id;
          const opacity = hoveredNode ? (isHovered ? 1 : 0.4) : 1;

          return (
            <motion.div
              key={node.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 group`}
              style={{ left: `${node.x}%`, top: `${node.y}%`, opacity, zIndex: isHovered ? 10 : 1 }}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              {node.thoughtBubbleText && (
                <ThoughtBubble text={node.thoughtBubbleText} isVisible={isHovered} position={node.y < 30 ? 'bottom' : 'top'} />
              )}
              <div className={`w-40 bg-white rounded-xl shadow-lg border-2 ${isHovered ? 'border-blue-400 scale-105' : 'border-slate-200'} transition-transform overflow-hidden relative z-10`}>
                <div className={`p-3 border-b flex items-center justify-between ${getStatusColor(node.status)}`}>
                  <div className="flex items-center gap-2">
                    {getNodeIcon(node.type, node.status)}
                    <span className="text-[10px] font-bold uppercase tracking-wider text-black">{node.type}</span>
                  </div>
                  {node.status === 'secure' && <CheckCircle className="w-4 h-4 text-emerald-600" />}
                  {node.status === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-600" />}
                  {node.status === 'critical' && <AlertTriangle className="w-4 h-4 text-rose-600" />}
                </div>
                <div className="p-3 text-center">
                  <h3 className="font-bold text-black text-sm mb-1">{node.label}</h3>
                  {isHovered && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-[11px] text-gray-800 leading-tight mt-2"
                    >
                      {node.description}
                    </motion.p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
        </div>
      </div>
    </div>
  );
}
