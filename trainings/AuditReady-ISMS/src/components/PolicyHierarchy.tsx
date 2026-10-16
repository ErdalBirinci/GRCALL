import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react';

interface HierarchyNode {
  name: string;
  type: 'core' | 'sub' | 'sop';
  children?: HierarchyNode[];
}

const data: HierarchyNode = {
  name: 'Information Security Policy',
  type: 'core',
  children: [
    {
      name: 'Access Control Policy',
      type: 'sub',
      children: [
        { name: 'User Access Mgt SOP', type: 'sop' },
        { name: 'Password Policy SOP', type: 'sop' }
      ]
    },
    {
      name: 'Asset Management Policy',
      type: 'sub',
      children: [
        { name: 'Acceptable Use SOP', type: 'sop' },
        { name: 'Clear Desk & Screen SOP', type: 'sop' }
      ]
    },
    {
      name: 'Incident Management Procedure',
      type: 'sub',
      children: [
        { name: 'Breach Response SOP', type: 'sop' },
        { name: 'Incident Logging SOP', type: 'sop' }
      ]
    },
    {
      name: 'Operations Security Policy',
      type: 'sub',
      children: [
        { name: 'Backup Procedure SOP', type: 'sop' },
        { name: 'Change Management SOP', type: 'sop' },
        { name: 'Malware Protection SOP', type: 'sop' }
      ]
    },
    {
      name: 'Communications Security Policy',
      type: 'sub',
      children: [
        { name: 'Network Security SOP', type: 'sop' },
        { name: 'Information Transfer SOP', type: 'sop' }
      ]
    },
    {
      name: 'Cryptography Policy',
      type: 'sub',
      children: [
        { name: 'Key Management SOP', type: 'sop' }
      ]
    },
    {
      name: 'Physical Security Policy',
      type: 'sub',
      children: [
        { name: 'Visitor Management SOP', type: 'sop' }
      ]
    }
  ]
};

export function PolicyHierarchy() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const zoomBehavior = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // Add background rect to catch zoom events properly
    svg.append('rect')
      .attr('width', width)
      .attr('height', height)
      .style('fill', 'none')
      .style('pointer-events', 'all');

    const g = svg.append('g');

    const root = d3.hierarchy(data);
    
    // We want a vertical or horizontal tree. Let's do horizontal.
    const treeLayout = d3.tree<HierarchyNode>().nodeSize([60, 250]);
    treeLayout(root);

    // Center the tree
    // Find min and max y to center
    let x0 = Infinity;
    let x1 = -x0;
    root.each(d => {
      if (d.x > x1) x1 = d.x;
      if (d.x < x0) x0 = d.x;
    });

    const initialTransform = d3.zoomIdentity
      .translate(100, height / 2 - (x0 + x1) / 2)
      .scale(0.85);

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.2, 3])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    zoomBehavior.current = zoom;
    svg.call(zoom);
    svg.call(zoom.transform, initialTransform);

    // Links
    const linkGenerator = d3.linkHorizontal<d3.HierarchyPointLink<HierarchyNode>, d3.HierarchyPointNode<HierarchyNode>>()
      .x(d => d.y)
      .y(d => d.x);

    g.selectAll('.link')
      .data(root.links())
      .enter()
      .append('path')
      .attr('class', 'link')
      .attr('d', linkGenerator as any)
      .style('fill', 'none')
      .style('stroke', '#cbd5e1')
      .style('stroke-width', 2)
      .style('stroke-dasharray', d => d.target.data.type === 'sop' ? '4,4' : 'none');

    // Nodes
    const node = g.selectAll('.node')
      .data(root.descendants())
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.y},${d.x})`);

    // Add a shadow filter
    const defs = svg.append("defs");
    const filter = defs.append("filter")
      .attr("id", "drop-shadow")
      .attr("height", "130%");
    filter.append("feGaussianBlur")
      .attr("in", "SourceAlpha")
      .attr("stdDeviation", 3);
    filter.append("feOffset")
      .attr("dx", 0)
      .attr("dy", 2)
      .attr("result", "offsetblur");
    filter.append("feComponentTransfer")
      .append("feFuncA")
      .attr("type", "linear")
      .attr("slope", 0.1);
    const feMerge = filter.append("feMerge");
    feMerge.append("feMergeNode");
    feMerge.append("feMergeNode").attr("in", "SourceGraphic");

    // Rectangles for nodes
    node.append('rect')
      .attr('width', 180)
      .attr('height', 44)
      .attr('x', 0)
      .attr('y', -22)
      .attr('rx', 6)
      .attr('ry', 6)
      .style('fill', d => {
        if (d.data.type === 'core') return '#1e293b'; // slate-800
        if (d.data.type === 'sub') return '#ffffff'; // white
        return '#f8fafc'; // slate-50
      })
      .style('stroke', d => {
        if (d.data.type === 'core') return '#0f172a';
        if (d.data.type === 'sub') return '#6366f1'; // indigo-500
        return '#cbd5e1'; // slate-300
      })
      .style('stroke-width', d => d.data.type === 'sub' ? 2 : 1)
      .style('filter', 'url(#drop-shadow)');

    // Text labels
    node.append('text')
      .attr('x', 90)
      .attr('y', 0)
      .attr('dy', '0.35em')
      .attr('text-anchor', 'middle')
      .text(d => d.data.name)
      .style('font-size', '11px')
      .style('font-family', 'Inter, sans-serif')
      .style('font-weight', d => d.data.type === 'core' || d.data.type === 'sub' ? '600' : '500')
      .style('fill', d => {
        if (d.data.type === 'core') return '#ffffff';
        if (d.data.type === 'sub') return '#1e293b';
        return '#475569';
      })
      // Truncate long text
      .each(function(d) {
        const textElement = d3.select(this);
        let text = d.data.name;
        if (text.length > 25) {
          textElement.text(text.substring(0, 23) + '...');
        }
      });

    // Add type badges
    node.append('rect')
      .attr('x', 6)
      .attr('y', -30)
      .attr('width', d => d.data.type === 'core' ? 36 : (d.data.type === 'sub' ? 56 : 32))
      .attr('height', 14)
      .attr('rx', 3)
      .style('fill', d => {
        if (d.data.type === 'core') return '#3b82f6';
        if (d.data.type === 'sub') return '#818cf8';
        return '#94a3b8';
      });

    node.append('text')
      .attr('x', d => d.data.type === 'core' ? 24 : (d.data.type === 'sub' ? 34 : 22))
      .attr('y', -20)
      .attr('text-anchor', 'middle')
      .text(d => {
        if (d.data.type === 'core') return 'CORE';
        if (d.data.type === 'sub') return 'POLICY';
        return 'SOP';
      })
      .style('font-size', '8px')
      .style('font-family', 'Inter, sans-serif')
      .style('font-weight', '700')
      .style('fill', '#ffffff');

  }, []);

  const handleZoomIn = () => {
    if (svgRef.current && zoomBehavior.current) {
      d3.select(svgRef.current).transition().call(zoomBehavior.current.scaleBy, 1.2);
    }
  };

  const handleZoomOut = () => {
    if (svgRef.current && zoomBehavior.current) {
      d3.select(svgRef.current).transition().call(zoomBehavior.current.scaleBy, 0.8);
    }
  };

  const handleResetZoom = () => {
    if (svgRef.current && zoomBehavior.current && containerRef.current) {
      const height = containerRef.current.clientHeight;
      const initialTransform = d3.zoomIdentity
        .translate(100, height / 2) // We can approximate center
        .scale(0.85);
      d3.select(svgRef.current).transition().duration(500).call(zoomBehavior.current.transform, initialTransform);
    }
  };

  return (
    <div className="w-full h-full bg-slate-50/50 relative flex flex-col rounded-xl overflow-hidden shadow-inner">
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 bg-white/80 backdrop-blur-sm p-1.5 rounded-lg border border-slate-200/80 shadow-sm">
        <button onClick={handleZoomIn} className="p-1.5 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-800 transition-colors" title="Zoom In">
          <ZoomIn className="w-4 h-4" />
        </button>
        <button onClick={handleZoomOut} className="p-1.5 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-800 transition-colors" title="Zoom Out">
          <ZoomOut className="w-4 h-4" />
        </button>
        <button onClick={handleResetZoom} className="p-1.5 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-800 transition-colors" title="Reset View">
          <Maximize className="w-4 h-4" />
        </button>
      </div>

      <div className="absolute top-4 left-4 z-10 pointer-events-none">
        <h3 className="text-sm font-bold text-slate-800 tracking-tight">Policy Hierarchy & Dependencies</h3>
        <p className="text-xs text-slate-500 mt-1">Information Security Management System documentation structure.</p>
        
        <div className="mt-4 flex gap-3 text-[10px] font-bold uppercase tracking-wider">
          <div className="flex items-center gap-1.5 text-slate-600">
            <div className="w-3 h-3 bg-slate-800 rounded"></div> Core
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <div className="w-3 h-3 bg-white border-2 border-indigo-500 rounded"></div> Sub-Policy
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <div className="w-3 h-3 bg-slate-50 border border-slate-300 rounded"></div> SOP
          </div>
        </div>
      </div>

      <div ref={containerRef} className="flex-1 w-full h-full cursor-grab active:cursor-grabbing">
        <svg ref={svgRef} className="w-full h-full" />
      </div>
    </div>
  );
}
