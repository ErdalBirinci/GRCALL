import React, { useState, useRef } from 'react';
import { NetworkTopology, NetworkNode } from '../types';

interface NetworkCanvasProps {
  topology: NetworkTopology;
  onNodeClick: (id: string) => void;
  onEdgeClick: (source: string, target: string) => void;
}

export function NetworkCanvas({ topology, onNodeClick, onEdgeClick }: NetworkCanvasProps) {
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [tooltipNode, setTooltipNode] = useState<NetworkNode | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLElement>(null);

  const handleNodeMouseEnter = (e: React.MouseEvent, node: NetworkNode) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setTooltipNode(node);
    setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleNodeMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleNodeMouseLeave = () => {
    setTooltipNode(null);
  };

  return (
    <section ref={containerRef} className="flex-1 relative bg-transparent overflow-hidden border-r-4 border-black">
      {/* Tooltip Overlay */}
      {tooltipNode && (
        <div 
          className="absolute z-50 bg-white text-black p-3 rounded shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-4 border-black pointer-events-none transform -translate-x-1/2 translate-y-4"
          style={{ left: tooltipPos.x, top: tooltipPos.y }}
        >
          <div className="font-bold font-['Bangers'] text-lg mb-1">{tooltipNode.label}</div>
          <div className="text-sm font-bold grid grid-cols-2 gap-x-4 gap-y-1">
            <span>Type:</span>
            <span className="capitalize">{tooltipNode.type}</span>
            <span>Status:</span>
            <span className={`capitalize ${
              tooltipNode.status === 'infected' ? 'text-red-500' : 
              tooltipNode.status === 'isolated' ? 'text-slate-500' : 'text-blue-500'
            }`}>
              {tooltipNode.status}
            </span>
            <span>Business Val:</span>
            <span>{tooltipNode.businessValue}</span>
          </div>
        </div>
      )}

      {/* Heatmap Toggle Button */}
      <div className="absolute top-4 right-4 z-20">
        <button 
          onClick={() => setShowHeatmap(!showHeatmap)}
          className={`comic-button px-3 py-1.5 text-xs font-bold ${showHeatmap ? 'comic-button-primary' : ''}`}
        >
          {showHeatmap ? 'Heatmap: ON' : 'Heatmap: OFF'}
        </button>
      </div>

      <div className="flex-1 w-full h-full relative z-10 overflow-auto flex items-center justify-center">
        <svg width="100%" height="100%" style={{ minWidth: 800, minHeight: 600 }} className="block" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet">
          <defs>
            <filter id="heatmap-blur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="35" />
            </filter>
          </defs>

          {/* Render Heatmap Layer */}
          {showHeatmap && topology.nodes.map(node => {
            let tempColor = 'transparent';
            if (node.status === 'infected') {
              tempColor = 'rgba(239, 68, 68, 0.5)'; // High risk - Red
            } else if (node.status === 'healthy') {
              const isAdjacentToInfected = topology.edges.some(e => 
                e.status === 'active' && 
                (
                  (e.source === node.id && topology.nodes.find(n => n.id === e.target)?.status === 'infected') ||
                  (e.target === node.id && topology.nodes.find(n => n.id === e.source)?.status === 'infected')
                )
              );
              if (isAdjacentToInfected) {
                tempColor = 'rgba(249, 115, 22, 0.35)'; // Elevated risk - Orange
              } else {
                tempColor = 'rgba(59, 130, 246, 0.15)'; // Normal - Blue
              }
            } else {
               tempColor = 'rgba(148, 163, 184, 0.2)'; // Offline/Isolated - Slate
            }

            return (
              <circle 
                key={`heat-${node.id}`} 
                cx={node.x} 
                cy={node.y} 
                r="90" 
                fill={tempColor} 
                filter="url(#heatmap-blur)" 
                className="transition-all duration-1000 pointer-events-none" 
              />
            );
          })}

          {/* Render Edges */}
          {topology.edges.map((edge, i) => {
            const sourceNode = topology.nodes.find(n => n.id === edge.source);
            const targetNode = topology.nodes.find(n => n.id === edge.target);
            if (!sourceNode || !targetNode) return null;

            let edgeClass = 'edge-active';
            if (edge.status === 'compromised') edgeClass = 'edge-compromised animate-pulse';
            if (edge.status === 'offline') edgeClass = 'edge-cut';

            return (
              <g key={`edge-${i}`} onClick={() => onEdgeClick(edge.source, edge.target)} className="cursor-pointer group">
                <line
                  x1={sourceNode.x}
                  y1={sourceNode.y}
                  x2={targetNode.x}
                  y2={targetNode.y}
                  strokeWidth="2"
                  className={`transition-all duration-300 ${edgeClass} group-hover:stroke-blue-400 group-hover:stroke-[3px]`}
                />
                <line
                  x1={sourceNode.x}
                  y1={sourceNode.y}
                  x2={targetNode.x}
                  y2={targetNode.y}
                  strokeWidth="16"
                  stroke="transparent"
                />
              </g>
            );
          })}

          {/* Render Nodes */}
          {topology.nodes.map(node => {
            let nodeClass = 'node-healthy';
            if (node.status === 'infected') nodeClass = 'node-infected';
            if (node.status === 'isolated') nodeClass = 'node-isolated';

            const isCritical = node.type === 'critical';
            const isEdge = node.type === 'edge';

            // Critical nodes get a subtle blue glow when healthy
            if (isCritical && node.status === 'healthy') {
               nodeClass += ' node-critical-glow';
            }

            return (
              <g 
                key={node.id} 
                transform={`translate(${node.x}, ${node.y})`} 
                className="transition-all duration-500 cursor-pointer group" 
                onClick={() => onNodeClick(node.id)}
                onMouseEnter={(e) => handleNodeMouseEnter(e, node)}
                onMouseMove={handleNodeMouseMove}
                onMouseLeave={handleNodeMouseLeave}
              >
                {isCritical ? (
                  <>
                    <rect x="-30" y="-30" width="60" height="60" strokeWidth="4" className={`${nodeClass}`} />
                    <text x="0" y="8" textAnchor="middle" style={{fontFamily: "'Bangers', cursive", fontSize: "20px"}} className={`${node.status === 'infected' ? 'fill-red-600' : (node.status === 'isolated' ? 'fill-slate-400' : 'fill-blue-600')}`}>$$$</text>
                  </>
                ) : (
                  <circle r={isEdge ? 24 : 20} strokeWidth="4" className={`${nodeClass}`} />
                )}
                
                {node.status === 'infected' && (
                  <>
                    <circle r="12" className="fill-red-600 animate-ping opacity-25" />
                    <path d="M-6 -6 L6 6 M6 -6 L-6 6" stroke="#000" strokeWidth="4" />
                  </>
                )}

                <text y={isCritical ? 50 : (isEdge ? 40 : 35)} textAnchor="middle" style={{fontFamily: "'Bangers', cursive", fontSize: "14px"}} className={`uppercase ${node.status === 'isolated' ? 'fill-slate-400' : (node.status === 'infected' ? 'fill-red-600' : 'fill-black')}`}>
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Floating Schema Definition Overlay */}
      <div className="absolute bottom-6 left-6 comic-panel p-4 w-80 text-[12px] font-mono leading-relaxed opacity-90">
        <div className="flex justify-between border-b-2 border-black pb-2 mb-2 font-bold">
          <span className="text-blue-600 font-['Bangers'] text-lg">NETWORK_SCHEMA.JSON</span>
          <span className="text-black">v1.4</span>
        </div>
        <pre className="whitespace-pre-wrap font-bold text-black">
{`{
  "nodes": [
    { "id": "str", "label": "str", "type": "crit|std|edge", "val": "int" }
  ],
  "edges": [
    { "src": "id", "tgt": "id", "status": "clean|infected" }
  ]
}`}
        </pre>
      </div>
    </section>
  );
}
