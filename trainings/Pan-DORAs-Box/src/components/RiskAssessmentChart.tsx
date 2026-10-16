import React, { useEffect, useRef } from "react";
import * as d3 from "d3";
import { GameState } from "../types";

interface Props {
  state: GameState;
}

export function RiskAssessmentChart({ state }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Calculate risks
    const complianceRisk = Math.max(0, 100 - state.complianceScore);
    const moraleRisk = Math.max(0, 100 - state.staffMorale);
    const boardRisk = Math.max(0, 100 - state.boardApproval);
    const budgetRisk = Math.max(
      0,
      Math.min(100, (500000 - state.budget) / 5000),
    );

    const riskData = [
      { axis: "Compliance Deficit", value: complianceRisk / 100 },
      { axis: "Morale Strain", value: moraleRisk / 100 },
      { axis: "Board Friction", value: boardRisk / 100 },
      { axis: "Budget Depletion", value: budgetRisk / 100 },
    ];

    containerRef.current.innerHTML = "";

    const width = containerRef.current.clientWidth;
    const height = 240;
    const margin = { top: 30, right: 30, bottom: 30, left: 30 };
    const radius =
      Math.min(width, height) / 2 - Math.max(...Object.values(margin));

    const svg = d3
      .select(containerRef.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

    // Radar chart scales
    const angleScale = d3
      .scaleBand()
      .range([0, 2 * Math.PI])
      .domain(riskData.map((d) => d.axis));

    const radiusScale = d3.scaleLinear().range([0, radius]).domain([0, 1]);

    // Draw grid circles
    const ticks = [0.25, 0.5, 0.75, 1];
    svg
      .selectAll(".grid-circle")
      .data(ticks)
      .enter()
      .append("circle")
      .attr("class", "grid-circle")
      .attr("r", (d) => radiusScale(d))
      .style("fill", "none")
      .style("stroke", "#e5e7eb")
      .style("stroke-dasharray", "3,3");

    // Draw axes
    const axes = svg
      .selectAll(".axis")
      .data(riskData)
      .enter()
      .append("g")
      .attr("class", "axis");

    axes
      .append("line")
      .attr("x1", 0)
      .attr("y1", 0)
      .attr(
        "x2",
        (d) => radiusScale(1) * Math.cos(angleScale(d.axis)! - Math.PI / 2),
      )
      .attr(
        "y2",
        (d) => radiusScale(1) * Math.sin(angleScale(d.axis)! - Math.PI / 2),
      )
      .style("stroke", "#e5e7eb")
      .style("stroke-width", "1px");

    // Axis labels
    axes
      .append("text")
      .attr(
        "x",
        (d) => radiusScale(1.2) * Math.cos(angleScale(d.axis)! - Math.PI / 2),
      )
      .attr(
        "y",
        (d) => radiusScale(1.2) * Math.sin(angleScale(d.axis)! - Math.PI / 2),
      )
      .text((d) => d.axis)
      .style("text-anchor", "middle")
      .style("alignment-baseline", "middle")
      .style("font-size", "9px")
      .style("font-weight", "600")
      .style("font-family", "sans-serif")
      .style("fill", "#6b7280")
      .style("text-transform", "uppercase")
      .style("letter-spacing", "0.05em");

    // Draw area
    const line = d3
      .lineRadial<any>()
      .angle((d) => angleScale(d.axis)!)
      .radius((d) => radiusScale(d.value))
      .curve(d3.curveLinearClosed);

    svg
      .append("path")
      .datum(riskData)
      .attr("d", line)
      .style("fill", "#ef4444")
      .style("fill-opacity", 0.2)
      .style("stroke", "#ef4444")
      .style("stroke-width", 2);

    // Draw dots
    svg
      .selectAll(".dot")
      .data(riskData)
      .enter()
      .append("circle")
      .attr("class", "dot")
      .attr(
        "cx",
        (d) =>
          radiusScale(d.value) * Math.cos(angleScale(d.axis)! - Math.PI / 2),
      )
      .attr(
        "cy",
        (d) =>
          radiusScale(d.value) * Math.sin(angleScale(d.axis)! - Math.PI / 2),
      )
      .attr("r", 4)
      .style("fill", "#ef4444")
      .style("stroke", "#fff")
      .style("stroke-width", 1.5);

    // Center Risk Score text
    const totalRisk =
      riskData.reduce((acc, curr) => acc + curr.value, 0) / riskData.length;
    const totalRiskPct = Math.round(totalRisk * 100);

    svg
      .append("text")
      .attr("x", 0)
      .attr("y", -8)
      .text(`${totalRiskPct}%`)
      .style("text-anchor", "middle")
      .style("font-size", "24px")
      .style("font-weight", "800")
      .style(
        "fill",
        totalRiskPct > 60
          ? "#ef4444"
          : totalRiskPct > 30
            ? "#f59e0b"
            : "#10b981",
      );

    svg
      .append("text")
      .attr("x", 0)
      .attr("y", 12)
      .text("EXPOSURE")
      .style("text-anchor", "middle")
      .style("font-size", "9px")
      .style("font-weight", "700")
      .style("fill", "#6b7280")
      .style("letter-spacing", "0.1em");
  }, [state]);

  const estimatedLoss = Math.floor(
    Math.max(0, 100 - state.complianceScore) * 12500 +
      Math.max(0, 100 - state.boardApproval) * 5000,
  );
  const formattedLoss = new Intl.NumberFormat("en-EU", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(estimatedLoss);

  return (
    <div className="flex flex-col h-full">
      <div
        className="flex-1 w-full flex items-center justify-center relative bg-white border border-gray-200 rounded-xl mb-4 overflow-hidden"
        ref={containerRef}
      >
        {/* D3 chart */}
      </div>
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex flex-col items-center justify-center">
        <span className="text-[10px] font-bold uppercase tracking-widest text-red-800 mb-1">
          Estimated Future Liability
        </span>
        <span className="text-xl font-mono font-bold text-red-600">
          {formattedLoss}
        </span>
      </div>
    </div>
  );
}
