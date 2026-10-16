import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { ScoreHistoryPoint } from '../types';
import { ShieldCheck, Zap } from 'lucide-react';

interface ScoreTrendChartProps {
  scoreHistory: ScoreHistoryPoint[];
  currentSecurityScore: number;
  currentVelocityScore: number;
}

export const ScoreTrendChart: React.FC<ScoreTrendChartProps> = ({
  scoreHistory,
  currentSecurityScore,
  currentVelocityScore,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<{
    point: ScoreHistoryPoint;
    x: number;
    ySecurity: number;
    yVelocity: number;
  } | null>(null);

  // Ensure we have a default 6-stage timeline dataset if history is sparse
  const chartData: ScoreHistoryPoint[] = React.useMemo(() => {
    const defaultStages: { stageId: string; stageName: string; shortLabel: string }[] = [
      { stageId: 'baseline', stageName: '0. Initial Baseline', shortLabel: 'Start' },
      { stageId: 'module1', stageName: '1. SIG Questionnaire Audit', shortLabel: 'M1: SIG' },
      { stageId: 'module2', stageName: '2. SOC 2 Type II Detective', shortLabel: 'M2: SOC2' },
      { stageId: 'module3', stageName: '3. Cloud KMS & Data Residency', shortLabel: 'M3: Cloud' },
      { stageId: 'module4', stageName: '4. NIST SP 800-161 Risk Matrix', shortLabel: 'M4: Risk' },
      { stageId: 'module5', stageName: '5. DPA Contract Negotiation', shortLabel: 'M5: DPA' },
    ];

    const historyMap = new Map<string, ScoreHistoryPoint>();
    if (scoreHistory && scoreHistory.length > 0) {
      scoreHistory.forEach((p) => historyMap.set(p.stageId, p));
    }

    let runningSec = 65;
    let runningVel = 70;

    return defaultStages.map((st, idx) => {
      if (idx === 0) {
        return {
          stageId: st.stageId,
          stageName: st.stageName,
          shortLabel: st.shortLabel,
          securityScore: 65,
          velocityScore: 70,
        };
      }

      const existing = historyMap.get(st.stageId);
      if (existing) {
        runningSec = existing.securityScore;
        runningVel = existing.velocityScore;
        return existing;
      }

      // If last stage (M5 or current final), use live current scores
      if (idx === defaultStages.length - 1) {
        return {
          stageId: st.stageId,
          stageName: st.stageName,
          shortLabel: st.shortLabel,
          securityScore: currentSecurityScore,
          velocityScore: currentVelocityScore,
        };
      }

      return {
        stageId: st.stageId,
        stageName: st.stageName,
        shortLabel: st.shortLabel,
        securityScore: runningSec,
        velocityScore: runningVel,
      };
    });
  }, [scoreHistory, currentSecurityScore, currentVelocityScore]);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 720;
    const height = 320;
    const margin = { top: 40, right: 35, bottom: 55, left: 55 };

    // Scales
    const xScale = d3
      .scalePoint<string>()
      .domain(chartData.map((d) => d.shortLabel))
      .range([margin.left, width - margin.right])
      .padding(0.4);

    const yScale = d3
      .scaleLinear()
      .domain([0, 100])
      .nice()
      .range([height - margin.bottom, margin.top]);

    // Defs for Gradients
    const defs = svg.append('defs');

    // Security Area Gradient
    const secGrad = defs
      .append('linearGradient')
      .attr('id', 'secGradient')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');
    secGrad.append('stop').attr('offset', '0%').attr('stop-color', '#f43f5e').attr('stop-opacity', 0.25);
    secGrad.append('stop').attr('offset', '100%').attr('stop-color', '#f43f5e').attr('stop-opacity', 0.0);

    // Velocity Area Gradient
    const velGrad = defs
      .append('linearGradient')
      .attr('id', 'velGradient')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');
    velGrad.append('stop').attr('offset', '0%').attr('stop-color', '#2563eb').attr('stop-opacity', 0.2);
    velGrad.append('stop').attr('offset', '100%').attr('stop-color', '#2563eb').attr('stop-opacity', 0.0);

    // Grid Lines (Horizontal)
    const yTicks = [0, 25, 50, 75, 100];
    yTicks.forEach((tickVal) => {
      const yPos = yScale(tickVal);
      svg
        .append('line')
        .attr('x1', margin.left)
        .attr('x2', width - margin.right)
        .attr('y1', yPos)
        .attr('y2', yPos)
        .attr('stroke', tickVal === 75 ? '#eab308' : '#e5e7eb')
        .attr('stroke-dasharray', tickVal === 75 ? '5,5' : '3,3')
        .attr('stroke-width', tickVal === 75 ? 2 : 1);

      if (tickVal === 75) {
        svg
          .append('text')
          .attr('x', width - margin.right - 5)
          .attr('y', yPos - 5)
          .attr('text-anchor', 'end')
          .attr('fill', '#ca8a04')
          .attr('font-size', '10px')
          .attr('font-weight', 'bold')
          .attr('font-family', 'monospace')
          .text('Target Threshold (75%)');
      }
    });

    // Area Generators
    const secArea = d3
      .area<ScoreHistoryPoint>()
      .x((d) => xScale(d.shortLabel) || 0)
      .y0(height - margin.bottom)
      .y1((d) => yScale(d.securityScore))
      .curve(d3.curveMonotoneX);

    const velArea = d3
      .area<ScoreHistoryPoint>()
      .x((d) => xScale(d.shortLabel) || 0)
      .y0(height - margin.bottom)
      .y1((d) => yScale(d.velocityScore))
      .curve(d3.curveMonotoneX);

    // Append Area paths
    svg
      .append('path')
      .datum(chartData)
      .attr('fill', 'url(#secGradient)')
      .attr('d', secArea);

    svg
      .append('path')
      .datum(chartData)
      .attr('fill', 'url(#velGradient)')
      .attr('d', velArea);

    // Line Generators
    const secLine = d3
      .line<ScoreHistoryPoint>()
      .x((d) => xScale(d.shortLabel) || 0)
      .y((d) => yScale(d.securityScore))
      .curve(d3.curveMonotoneX);

    const velLine = d3
      .line<ScoreHistoryPoint>()
      .x((d) => xScale(d.shortLabel) || 0)
      .y((d) => yScale(d.velocityScore))
      .curve(d3.curveMonotoneX);

    // Draw Velocity Line
    svg
      .append('path')
      .datum(chartData)
      .attr('fill', 'none')
      .attr('stroke', '#2563eb')
      .attr('stroke-width', 3.5)
      .attr('stroke-linecap', 'round')
      .attr('d', velLine);

    // Draw Security Line
    svg
      .append('path')
      .datum(chartData)
      .attr('fill', 'none')
      .attr('stroke', '#f43f5e')
      .attr('stroke-width', 3.5)
      .attr('stroke-linecap', 'round')
      .attr('d', secLine);

    // X Axis
    const xAxisGroup = svg
      .append('g')
      .attr('transform', `translate(0, ${height - margin.bottom})`);

    xAxisGroup
      .append('line')
      .attr('x1', margin.left)
      .attr('x2', width - margin.right)
      .attr('y1', 0)
      .attr('y2', 0)
      .attr('stroke', '#000000')
      .attr('stroke-width', 2.5);

    chartData.forEach((d) => {
      const cx = xScale(d.shortLabel) || 0;
      xAxisGroup
        .append('text')
        .attr('x', cx)
        .attr('y', 20)
        .attr('text-anchor', 'middle')
        .attr('fill', '#000000')
        .attr('font-size', '11px')
        .attr('font-weight', 'bold')
        .attr('font-family', 'sans-serif')
        .text(d.shortLabel);
    });

    // Y Axis
    const yAxisGroup = svg.append('g').attr('transform', `translate(${margin.left}, 0)`);

    yAxisGroup
      .append('line')
      .attr('x1', 0)
      .attr('x2', 0)
      .attr('y1', margin.top)
      .attr('y2', height - margin.bottom)
      .attr('stroke', '#000000')
      .attr('stroke-width', 2.5);

    yTicks.forEach((tickVal) => {
      const cy = yScale(tickVal);
      yAxisGroup
        .append('text')
        .attr('x', -8)
        .attr('y', cy + 4)
        .attr('text-anchor', 'end')
        .attr('fill', '#000000')
        .attr('font-size', '11px')
        .attr('font-weight', 'bold')
        .attr('font-family', 'monospace')
        .text(`${tickVal}%`);
    });

    // Draw Data Nodes & Hover Interactivity
    chartData.forEach((d) => {
      const cx = xScale(d.shortLabel) || 0;
      const cySec = yScale(d.securityScore);
      const cyVel = yScale(d.velocityScore);

      // Velocity Nodes (Square)
      const velNode = svg
        .append('rect')
        .attr('x', cx - 6)
        .attr('y', cyVel - 6)
        .attr('width', 12)
        .attr('height', 12)
        .attr('fill', '#2563eb')
        .attr('stroke', '#000000')
        .attr('stroke-width', 2)
        .attr('rx', 2)
        .attr('class', 'cursor-pointer transition-transform hover:scale-125');

      // Security Nodes (Circle)
      const secNode = svg
        .append('circle')
        .attr('cx', cx)
        .attr('cy', cySec)
        .attr('r', 6)
        .attr('fill', '#f43f5e')
        .attr('stroke', '#000000')
        .attr('stroke-width', 2)
        .attr('class', 'cursor-pointer transition-transform hover:scale-125');

      // Vertical guideline on node hover
      const hoverArea = svg
        .append('rect')
        .attr('x', cx - 25)
        .attr('y', margin.top)
        .attr('width', 50)
        .attr('height', height - margin.top - margin.bottom)
        .attr('fill', 'transparent')
        .attr('class', 'cursor-pointer');

      hoverArea.on('mouseenter', () => {
        setHoveredPoint({
          point: d,
          x: cx,
          ySecurity: cySec,
          yVelocity: cyVel,
        });
      });

      hoverArea.on('mouseleave', () => {
        setHoveredPoint(null);
      });
    });
  }, [chartData]);

  return (
    <div className="bg-white rounded-2xl border-4 border-black p-4 sm:p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
      
      {/* Header & Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-black/10 pb-3">
        <div>
          <span className="px-2 py-0.5 bg-black text-yellow-300 font-mono font-black text-[10px] uppercase rounded border border-black inline-block mb-1">
            D3.JS PERFORMANCE ANALYTICS
          </span>
          <h3 className="font-black text-base sm:text-lg uppercase text-black tracking-tight">
            Score Trajectory Across Audit Sprint
          </h3>
        </div>

        {/* Legend Pills */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-rose-100 text-rose-950 px-2.5 py-1 rounded-lg border-2 border-black font-black text-xs">
            <ShieldCheck size={16} className="text-rose-600" />
            <span>Security Score</span>
          </div>

          <div className="flex items-center gap-1.5 bg-blue-100 text-blue-950 px-2.5 py-1 rounded-lg border-2 border-black font-black text-xs">
            <Zap size={16} className="text-blue-600" />
            <span>Velocity Index</span>
          </div>
        </div>
      </div>

      {/* D3 SVG Container with Speech Bubble Tooltip overlay */}
      <div className="relative">
        <svg
          ref={svgRef}
          viewBox="0 0 720 320"
          className="w-full h-auto overflow-visible"
        />

        {/* Hover Speech Bubble */}
        {hoveredPoint && (
          <div
            className="absolute z-20 pointer-events-none transform -translate-x-1/2 -translate-y-full mb-3"
            style={{
              left: `${(hoveredPoint.x / 720) * 100}%`,
              top: `${(Math.min(hoveredPoint.ySecurity, hoveredPoint.yVelocity) / 320) * 100}%`,
            }}
          >
            <div className="bg-black text-yellow-300 p-3 rounded-xl border-2 border-yellow-400 shadow-[4px_4px_0_0_rgba(255,255,255,1)] space-y-1 w-48 text-left">
              <div className="text-[10px] font-mono font-black uppercase text-yellow-400 border-b border-yellow-400/30 pb-0.5">
                {hoveredPoint.point.stageName}
              </div>
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-rose-400">🛡️ Security:</span>
                <span className="text-white">{hoveredPoint.point.securityScore}%</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-blue-400">⚡ Velocity:</span>
                <span className="text-white">{hoveredPoint.point.velocityScore}%</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chart Footer Insight */}
      <div className="bg-amber-50 p-3 rounded-xl border-2 border-black flex items-center justify-between gap-3 text-xs font-bold text-black">
        <div className="flex items-center gap-2">
          <span className="text-lg">📈</span>
          <span>
            <strong>Audit Trajectory Insight:</strong> Initial baseline began at 65% Security & 70% Velocity. The final state reached <strong>{currentSecurityScore}% Security</strong> and <strong>{currentVelocityScore}% Velocity</strong>.
          </span>
        </div>
      </div>

    </div>
  );
};
