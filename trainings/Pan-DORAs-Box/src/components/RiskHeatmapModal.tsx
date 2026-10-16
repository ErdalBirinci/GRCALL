import React, { useEffect, useRef } from "react";
import * as d3 from "d3";
import { X, Activity } from "lucide-react";
import { events } from "../events";
import { GameState, HistoryEntry } from "../types";

import { sideQuests } from "../sideQuests";
import { generatedDailyEvents } from "../dailyOperations";

interface Props {
  state: GameState;
  history: HistoryEntry[];
  onClose: () => void;
}

export function RiskHeatmapModal({ state, history, onClose }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || history.length === 0) return;

    // Simulate state to calculate risks at each turn
    let currentCompliance = 50; // Approximated starting points
    let currentMorale = 80;
    let currentBoard = 70;
    let currentBudget = 250000;

    const data: {
      turn: number;
      dimension: string;
      value: number;
      eventTitle: string;
      choiceText: string;
    }[] = [];

    history.forEach((h, i) => {
      const event =
        events[h.eventId] ||
        sideQuests[h.eventId] ||
        generatedDailyEvents[h.eventId];
      const choice = event?.choices?.find((c) => c.id === h.choiceId);

      if (choice && choice.consequence) {
        currentCompliance = Math.max(
          0,
          Math.min(
            100,
            currentCompliance + (choice.consequence.complianceChange || 0),
          ),
        );
        currentMorale = Math.max(
          0,
          Math.min(100, currentMorale + (choice.consequence.moraleChange || 0)),
        );
        currentBoard = Math.max(
          0,
          Math.min(
            100,
            (currentBoard + (choice.consequence.boardChange || 0)) as number,
          ),
        );
        currentBudget = Math.max(
          0,
          currentBudget + (choice.consequence.budgetChange || 0),
        );
      }

      const compRisk = Math.max(0, 100 - currentCompliance) / 100;
      const moraleRisk = Math.max(0, 100 - currentMorale) / 100;
      const boardRisk = Math.max(0, 100 - currentBoard) / 100;
      const budgetRisk =
        Math.max(0, Math.min(100, (500000 - currentBudget) / 5000)) / 100;

      const turn = i + 1;
      const eventTitle = event?.title || "Unknown Event";
      const choiceText = choice?.text || "No choice";

      data.push({
        turn,
        dimension: "Compliance Deficit",
        value: compRisk,
        eventTitle,
        choiceText,
      });
      data.push({
        turn,
        dimension: "Morale Strain",
        value: moraleRisk,
        eventTitle,
        choiceText,
      });
      data.push({
        turn,
        dimension: "Board Friction",
        value: boardRisk,
        eventTitle,
        choiceText,
      });
      data.push({
        turn,
        dimension: "Budget Depletion",
        value: budgetRisk,
        eventTitle,
        choiceText,
      });
    });

    const dimensions = [
      "Compliance Deficit",
      "Morale Strain",
      "Board Friction",
      "Budget Depletion",
    ];
    const turns = Array.from(new Set(data.map((d) => d.turn)));

    // Clear previous chart
    containerRef.current.innerHTML = "";

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    const margin = { top: 30, right: 30, bottom: 60, left: 120 };

    const svg = d3
      .select(containerRef.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Scales
    const xScale = d3
      .scaleBand()
      .range([0, innerWidth])
      .domain(turns.map(String))
      .padding(0.05);

    const yScale = d3
      .scaleBand()
      .range([innerHeight, 0])
      .domain(dimensions)
      .padding(0.05);

    // Color scale (green -> yellow -> red)
    const colorScale = d3
      .scaleSequential()
      .interpolator(d3.interpolateYlOrRd)
      .domain([0, 1]);

    // X Axis
    svg
      .append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale).tickFormat((d) => `T${d}`))
      .selectAll("text")
      .attr("font-size", "10px")
      .attr("font-weight", "600")
      .attr("fill", "#6b7280");

    // Y Axis
    svg
      .append("g")
      .call(d3.axisLeft(yScale))
      .selectAll("text")
      .attr("font-size", "11px")
      .attr("font-weight", "700")
      .attr("fill", "#4b5563");

    // Remove domain lines
    svg.selectAll(".domain").remove();
    svg.selectAll(".tick line").remove();

    // Tooltip
    const tooltip = d3.select(tooltipRef.current);

    // Draw cells
    svg
      .selectAll()
      .data(data, (d: any) => `${d.turn}:${d.dimension}`)
      .enter()
      .append("rect")
      .attr("x", (d) => xScale(String(d.turn))!)
      .attr("y", (d) => yScale(d.dimension)!)
      .attr("rx", 4)
      .attr("ry", 4)
      .attr("width", xScale.bandwidth())
      .attr("height", yScale.bandwidth())
      .style("fill", (d) => colorScale(d.value))
      .style("stroke", "#fff")
      .style("stroke-width", 2)
      .style("cursor", "pointer")
      .on("mouseover", function (event, d) {
        d3.select(this).style("stroke", "#000").style("stroke-width", 2);
        tooltip
          .style("opacity", 1)
          .html(
            `
            <div class="font-bold text-gray-900 text-sm mb-1">Turn ${d.turn}: ${d.eventTitle}</div>
            <div class="text-xs text-gray-600 mb-2 border-b border-gray-200 pb-2">Choice: <span class="italic font-medium text-gray-800">${d.choiceText}</span></div>
            <div class="flex justify-between items-center text-xs">
              <span class="font-bold text-gray-500 uppercase tracking-widest">${d.dimension}</span>
              <span class="font-mono font-bold ${d.value > 0.6 ? "text-red-600" : "text-gray-900"}">${Math.round(d.value * 100)}%</span>
            </div>
          `,
          )
          .style("left", event.pageX + 15 + "px")
          .style("top", event.pageY - 28 + "px");
      })
      .on("mousemove", function (event) {
        tooltip
          .style("left", event.pageX + 15 + "px")
          .style("top", event.pageY - 28 + "px");
      })
      .on("mouseleave", function () {
        d3.select(this).style("stroke", "#fff").style("stroke-width", 2);
        tooltip.style("opacity", 0);
      });
  }, [history, state]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-xl w-full max-w-5xl h-[85vh] flex flex-col shadow-2xl overflow-hidden relative">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 shrink-0">
          <div className="flex items-center gap-3">
            <Activity className="w-6 h-6 text-red-500" />
            <h2 className="text-xl font-heading font-extrabold text-gray-900 tracking-widest uppercase">
              Risk Exposure History
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {history.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-gray-400 font-bold tracking-widest uppercase text-sm">
            No history available to generate heatmap.
          </div>
        ) : (
          <div className="flex-1 p-4 bg-white relative flex flex-col min-h-0">
            <p className="text-xs text-gray-500 font-medium mb-4">
              This heatmap tracks the estimated risk exposure across four
              critical dimensions throughout your simulation. Darker red
              indicates higher risk. Hover over cells to see the event and
              choice made during that turn.
            </p>
            <div className="flex-1 min-h-0 w-full" ref={containerRef}></div>
          </div>
        )}
      </div>

      <div
        ref={tooltipRef}
        className="fixed z-[60] opacity-0 bg-white border border-gray-200 shadow-xl rounded-lg p-3 pointer-events-none transition-opacity duration-200 max-w-xs"
      ></div>
    </div>
  );
}
