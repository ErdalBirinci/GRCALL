import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Domain } from '../types';

interface MindmapProps {
  domain: Domain;
}

interface Node extends d3.SimulationNodeDatum {
  id: string;
  group: number;
  label: string;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  source: string;
  target: string;
  value: number;
}

export function Mindmap({ domain }: MindmapProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // Clear previous
    d3.select(svgRef.current).selectAll('*').remove();

    const width = 800;
    const height = 600;

    const nodes: Node[] = [
      { id: 'root', group: 1, label: domain.title },
      ...domain.concepts.map((concept, idx) => ({
        id: `concept-${idx}`,
        group: 2,
        label: concept.term,
      }))
    ];

    const links: Link[] = domain.concepts.map((concept, idx) => ({
      source: 'root',
      target: `concept-${idx}`,
      value: 1,
    }));

    const color = d3.scaleOrdinal(d3.schemeCategory10);

    const simulation = d3.forceSimulation<Node>(nodes)
      .force('link', d3.forceLink<Node, Link>(links).id(d => d.id).distance(150))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide().radius(50));

    const svg = d3.select(svgRef.current)
      .attr('viewBox', [0, 0, width, height].join(' '))
      .style('width', '100%')
      .style('height', 'auto')
      .style('background', '#fff')
      .style('border', '4px solid #000')
      .style('border-radius', '1rem');

    const link = svg.append('g')
      .attr('stroke', '#000')
      .attr('stroke-opacity', 0.6)
      .attr('stroke-width', 2)
      .selectAll('line')
      .data(links)
      .join('line');

    const nodeGroup = svg.append('g')
      .selectAll('g')
      .data(nodes)
      .join('g')
      .call(d3.drag<SVGGElement, Node>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended) as any);

    nodeGroup.append('circle')
      .attr('r', d => d.group === 1 ? 30 : 20)
      .attr('fill', d => d.group === 1 ? '#ef4444' : '#3b82f6')
      .attr('stroke', '#000')
      .attr('stroke-width', 3);

    nodeGroup.append('text')
      .text(d => d.label)
      .attr('x', 0)
      .attr('y', d => d.group === 1 ? -40 : 30)
      .attr('text-anchor', 'middle')
      .attr('font-weight', 'bold')
      .attr('font-family', 'sans-serif')
      .attr('font-size', d => d.group === 1 ? '16px' : '12px')
      .attr('fill', '#000')
      .clone(true).lower()
      .attr('fill', 'none')
      .attr('stroke', 'white')
      .attr('stroke-width', 3);

    nodeGroup.append('title')
      .text(d => {
        if (d.group === 1) return d.label;
        const concept = domain.concepts.find(c => c.term === d.label);
        return concept ? concept.def : d.label;
      });

    simulation.on('tick', () => {
      link
        .attr('x1', d => (d.source as unknown as Node).x!)
        .attr('y1', d => (d.source as unknown as Node).y!)
        .attr('x2', d => (d.target as unknown as Node).x!)
        .attr('y2', d => (d.target as unknown as Node).y!);

      nodeGroup
        .attr('transform', d => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

    return () => {
      simulation.stop();
    };
  }, [domain]);

  return (
    <div className="relative w-full aspect-[4/3] comic-shadow-sm mb-6 bg-white border-4 border-black rounded-2xl overflow-hidden cursor-crosshair">
      <svg ref={svgRef} className="w-full h-full" />
      <div className="absolute top-2 right-2 bg-yellow-300 border-2 border-black rounded px-2 py-1 text-xs font-bold font-bangers">
        DRAG NODES
      </div>
    </div>
  );
}
