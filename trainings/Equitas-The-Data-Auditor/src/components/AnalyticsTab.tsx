import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { GameState } from '../types';

interface AnalyticsTabProps {
  gameState: GameState;
}

export const AnalyticsTab: React.FC<AnalyticsTabProps> = ({ gameState }) => {
  const chartRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!chartRef.current || gameState.history.length === 0) return;

    const svg = d3.select(chartRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 40, right: 60, bottom: 40, left: 60 };
    const width = 800 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    const g = svg
      .attr("viewBox", `0 0 800 400`)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const data = gameState.history;

    const x = d3.scaleLinear()
      .domain([1, Math.max(d3.max(data, d => Number((d as any).sprintId)) || 1, 12)])
      .range([0, width]);

    const yScore = d3.scaleLinear()
      .domain([0, 100])
      .range([height, 0]);

    const yCount = d3.scaleLinear()
      .domain([0, Math.max(d3.max(data, d => Number((d as any).staffCount)) || 10, 10)])
      .range([height, 0]);

    // X Axis
    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(data.length))
      .attr("color", "#000000")
      .attr("stroke-width", 2);

    g.append("text")
      .attr("x", width / 2)
      .attr("y", height + margin.bottom - 5)
      .attr("text-anchor", "middle")
      .attr("class", "text-sm fill-black font-bangers tracking-widest")
      .text("SPRINT CHAPTER");

    // Y Axis (Scores & Morale)
    g.append("g")
      .call(d3.axisLeft(yScore))
      .attr("color", "#000000")
      .attr("stroke-width", 2);

    g.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", -margin.left + 15)
      .attr("x", -height / 2)
      .attr("text-anchor", "middle")
      .attr("class", "text-sm fill-black font-bangers tracking-widest")
      .text("SCORE / MORALE (%)");

    // Y Axis (Staff Count)
    g.append("g")
      .attr("transform", `translate(${width},0)`)
      .call(d3.axisRight(yCount))
      .attr("color", "#000000")
      .attr("stroke-width", 2);

    g.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", width + margin.right - 15)
      .attr("x", -height / 2)
      .attr("text-anchor", "middle")
      .attr("class", "text-sm fill-black font-bangers tracking-widest")
      .text("AUDITOR SQUAD COUNT");

    // Line Generators
    const linePrivacy = d3.line<any>()
      .x(d => x(d.sprintId))
      .y(d => yScore(d.privacyScore))
      .curve(d3.curveMonotoneX);

    const lineMorale = d3.line<any>()
      .x(d => x(d.sprintId))
      .y(d => yScore(d.staffMorale))
      .curve(d3.curveMonotoneX);
      
    const lineCount = d3.line<any>()
      .x(d => x(d.sprintId))
      .y(d => yCount(d.staffCount))
      .curve(d3.curveStepAfter);

    // Draw lines with bold comic strokes
    g.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#0d9488") // teal
      .attr("stroke-width", 3.5)
      .attr("d", linePrivacy);

    g.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#e11d48") // rose
      .attr("stroke-width", 3.5)
      .attr("d", lineMorale);

    g.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#2563eb") // blue
      .attr("stroke-width", 3.5)
      .attr("stroke-dasharray", "6,6")
      .attr("d", lineCount);

    // Draw points with comic black outlines
    g.selectAll(".dot-privacy")
      .data<any>(data)
      .enter().append("circle")
      .attr("cx", d => x(d.sprintId))
      .attr("cy", d => yScore(d.privacyScore))
      .attr("r", 6)
      .attr("fill", "#14b8a6")
      .attr("stroke", "#000000")
      .attr("stroke-width", 2);

    g.selectAll(".dot-morale")
      .data<any>(data)
      .enter().append("circle")
      .attr("cx", d => x(d.sprintId))
      .attr("cy", d => yScore(d.staffMorale))
      .attr("r", 6)
      .attr("fill", "#f43f5e")
      .attr("stroke", "#000000")
      .attr("stroke-width", 2);
      
    g.selectAll(".dot-count")
      .data<any>(data)
      .enter().append("circle")
      .attr("cx", d => x(d.sprintId))
      .attr("cy", d => yCount(d.staffCount))
      .attr("r", 6)
      .attr("fill", "#3b82f6")
      .attr("stroke", "#000000")
      .attr("stroke-width", 2);

    // Legend
    const legend = svg.append("g")
      .attr("transform", `translate(${margin.left}, 10)`);

    legend.append("rect").attr("x", 0).attr("y", 0).attr("width", 12).attr("height", 12).attr("fill", "#14b8a6").attr("stroke", "#000").attr("stroke-width", 1.5);
    legend.append("text").attr("x", 18).attr("y", 10).text("PRIVACY SCORE").attr("class", "text-xs fill-black font-bangers tracking-wider");

    legend.append("rect").attr("x", 140).attr("y", 0).attr("width", 12).attr("height", 12).attr("fill", "#f43f5e").attr("stroke", "#000").attr("stroke-width", 1.5);
    legend.append("text").attr("x", 158).attr("y", 10).text("STAFF MORALE").attr("class", "text-xs fill-black font-bangers tracking-wider");

    legend.append("line").attr("x1", 270).attr("y1", 6).attr("x2", 290).attr("y2", 6).attr("stroke", "#2563eb").attr("stroke-width", 3).attr("stroke-dasharray", "3,3");
    legend.append("text").attr("x", 298).attr("y", 10).text("AUDITOR COUNT").attr("class", "text-xs fill-black font-bangers tracking-wider");

  }, [gameState.history]);

  return (
    <div className="comic-panel-lg p-6 bg-amber-50">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b-4 border-black pb-4">
        <div>
          <span className="comic-header-banner text-lg mb-2 inline-block">PANEL #4: STRATEGIC INTEL</span>
          <h2 className="text-3xl font-bangers tracking-wide text-black uppercase drop-shadow-[2px_2px_0px_#fff]">
            LONG-TERM AUDIT ANALYTICS!
          </h2>
          <p className="text-sm font-comic font-bold text-stone-800 mt-1">
            Track squad performance, privacy protection, and auditor morale across all active chapters!
          </p>
        </div>
        <div className="comic-badge bg-yellow-400 text-black px-4 py-2 text-sm font-bangers rotate-1">
          📊 TACTICAL RADAR ACTIVE
        </div>
      </div>
      
      {gameState.history.length === 0 ? (
        <div className="h-64 flex flex-col items-center justify-center border-4 border-dashed border-black bg-yellow-100/60 rounded p-6 text-center">
          <div className="font-bangers text-2xl text-black mb-2 animate-bounce">POW! NO DATA YET!</div>
          <p className="text-stone-800 font-comic font-bold">Complete your first sprint chapter to unlock real-time tactical graphs!</p>
        </div>
      ) : (
        <div className="w-full overflow-hidden bg-white border-3 border-black shadow-[4px_4px_0px_0px_#000] rounded p-4 bg-halftone-yellow">
          <svg ref={chartRef} className="w-full h-auto" />
        </div>
      )}
    </div>
  );
};
