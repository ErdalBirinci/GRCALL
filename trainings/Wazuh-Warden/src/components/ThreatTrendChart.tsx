import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface ThreatTrendChartProps {
  data: number[];
}

export const ThreatTrendChart: React.FC<ThreatTrendChartProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 240;
    const height = 110;
    const margin = { top: 15, right: 15, bottom: 20, left: 30 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Ensure at least 2 points for line
    const dataset = data.length > 0 ? data : [0];

    const xScale = d3.scaleLinear()
      .domain([0, Math.max(5, dataset.length - 1)])
      .range([0, innerWidth]);

    const yScale = d3.scaleLinear()
      .domain([0, 100])
      .range([innerHeight, 0]);

    // Comic grid lines
    g.append('g')
      .attr('class', 'grid')
      .attr('opacity', 0.15)
      .call(d3.axisLeft(yScale).ticks(3).tickSize(-innerWidth).tickFormat(() => ''));

    // X Axis
    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale).ticks(Math.min(5, dataset.length)).tickFormat(d => `t${Number(d)}`))
      .selectAll('text')
      .attr('font-size', '9px')
      .attr('font-family', 'monospace')
      .attr('font-weight', 'bold');

    // Y Axis
    g.append('g')
      .call(d3.axisLeft(yScale).ticks(3).tickFormat(d => `${Number(d)}%`))
      .selectAll('text')
      .attr('font-size', '9px')
      .attr('font-family', 'monospace')
      .attr('font-weight', 'bold');

    // Line generator
    const line = d3.line<number>()
      .x((_, i) => xScale(i))
      .y(d => yScale(d))
      .curve(d3.curveMonotoneX);

    // Area generator for comic flair
    const area = d3.area<number>()
      .x((_, i) => xScale(i))
      .y0(innerHeight)
      .y1(d => yScale(d))
      .curve(d3.curveMonotoneX);

    // Area fill
    g.append('path')
      .datum(dataset)
      .attr('fill', '#fca5a5')
      .attr('opacity', 0.4)
      .attr('d', area);

    // Path line
    g.append('path')
      .datum(dataset)
      .attr('fill', 'none')
      .attr('stroke', '#dc2626')
      .attr('stroke-width', 3)
      .attr('d', line);

    // Data points dots with black border
    g.selectAll('circle')
      .data(dataset)
      .enter()
      .append('circle')
      .attr('cx', (_, i) => xScale(i))
      .attr('cy', d => yScale(Number(d)))
      .attr('r', 4)
      .attr('fill', '#ffffff')
      .attr('stroke', '#000000')
      .attr('stroke-width', 2);

  }, [data]);

  return (
    <div className="bg-white border-2 border-black rounded p-2 shadow-[2px_2px_0px_#000] flex flex-col items-center">
      <div className="text-[10px] font-black uppercase tracking-widest text-black mb-1 flex items-center justify-between w-full px-1">
        <span>📈 Threat Trend (D3)</span>
        <span className="text-red-600 terminal-font">{data[data.length - 1] ?? 0}%</span>
      </div>
      <svg ref={svgRef} viewBox="0 0 240 110" className="w-full h-auto overflow-visible" />
    </div>
  );
};
