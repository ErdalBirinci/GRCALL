import React, { useEffect, useRef } from "react";
import { GameState, HistoryEntry } from "../types";
import { events } from "../events";
import { sideQuests } from "../sideQuests";
import { generatedDailyEvents } from "../dailyOperations";
import * as d3 from "d3";
import { X, Map as MapIcon } from "lucide-react";

interface Props {
  state: GameState;
  history: HistoryEntry[];
  onClose: () => void;
}

export function FlowMapModal({ state, history, onClose }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Build graph data
    const nodes: any[] = [];
    const links: any[] = [];
    const nodeIds = new Set<string>();

    const traversedEdges = new Set<string>();
    for (let i = 0; i < history.length - 1; i++) {
      traversedEdges.add(`${history[i].eventId}->${history[i + 1].eventId}`);
    }
    if (
      history.length > 0 &&
      state.currentEventId !== history[history.length - 1].eventId
    ) {
      traversedEdges.add(
        `${history[history.length - 1].eventId}->${state.currentEventId}`,
      );
    }

    const historyIds = new Set(history.map((h) => h.eventId));
    historyIds.add(state.currentEventId);

    const allEvents = { ...events, ...sideQuests, ...generatedDailyEvents };
    Object.values(allEvents).forEach((ev) => {
      nodeIds.add(ev.id);
      nodes.push({
        id: ev.id,
        title: ev.title,
        isCompleted: historyIds.has(ev.id) && ev.id !== state.currentEventId,
        isCurrent: ev.id === state.currentEventId,
        isFuture: !historyIds.has(ev.id) && ev.id !== state.currentEventId,
      });

      ev.choices.forEach((choice) => {
        let nextId = choice.nextEventId;
        if (ev.id === "end_game_trigger") {
          // manually add links to all endings
          [
            "ending_fired",
            "ending_success",
            "ending_partial_success",
            "ending_failure",
          ].forEach((endId) => {
            links.push({
              source: ev.id,
              target: endId,
              isTraversed: traversedEdges.has(`${ev.id}->${endId}`),
            });
          });
        } else if (nextId && nextId !== "dummy" && allEvents[nextId]) {
          links.push({
            source: ev.id,
            target: nextId,
            isTraversed: traversedEdges.has(`${ev.id}->${nextId}`),
          });
        }
      });
    });

    // Also add traversed edges from history to sidequests where "RETURN_TO_MAIN" is used
    history.forEach((h, i) => {
      const prevEvent = allEvents[h.eventId];
      if (
        prevEvent &&
        (sideQuests[h.eventId] || generatedDailyEvents[h.eventId])
      ) {
        // It's a side quest. The edge back is already in traversedEdges but we need a generic link if not present
        const nextH = history[i + 1];
        if (nextH) {
          links.push({
            source: h.eventId,
            target: nextH.eventId,
            isTraversed: true,
          });
        } else {
          links.push({
            source: h.eventId,
            target: state.currentEventId,
            isTraversed: true,
          });
        }
      }
    });

    // Cleanup container
    containerRef.current.innerHTML = "";

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const svg = d3
      .select(containerRef.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .call(
        d3.zoom<SVGSVGElement, unknown>().on("zoom", (event) => {
          g.attr("transform", event.transform);
        }),
      )
      .append("g");

    const g = svg; // zoom target

    // Define arrow markers
    svg
      .append("defs")
      .selectAll("marker")
      .data(["traversed", "future"])
      .join("marker")
      .attr("id", (d) => `arrow-${d}`)
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 22) // pushed out a bit to clear node circle
      .attr("refY", 0)
      .attr("markerWidth", 5)
      .attr("markerHeight", 5)
      .attr("orient", "auto")
      .append("path")
      .attr("fill", (d) => (d === "traversed" ? "#0d9488" : "#e5e7eb")) // teal-600 vs gray-200
      .attr("d", "M0,-5L10,0L0,5");

    // DAG-like forces by adding an x-force based on depth or just let force layout do it
    // We can just rely on standard forces. To make it read left to right, we can add a subtle X force based on some derived "rank".
    // Let's do a simple rank calculation if it's a DAG.
    // For simplicity, just standard force layout.
    const simulation = d3
      .forceSimulation(nodes)
      .force(
        "link",
        d3
          .forceLink(links)
          .id((d: any) => d.id)
          .distance(60),
      )
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("x", d3.forceX().strength(0.05))
      .force("y", d3.forceY().strength(0.05));

    const link = g
      .append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", (d: any) => (d.isTraversed ? "#0d9488" : "#e5e7eb"))
      .attr("stroke-width", (d: any) => (d.isTraversed ? 2 : 1))
      .attr(
        "marker-end",
        (d: any) => `url(#arrow-${d.isTraversed ? "traversed" : "future"})`,
      );

    const node = g
      .append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .call(
        d3
          .drag<SVGGElement, any>()
          .on("start", dragstarted)
          .on("drag", dragged)
          .on("end", dragended),
      );

    node
      .append("circle")
      .attr("r", 12)
      .attr("fill", (d: any) =>
        d.isCurrent ? "#f59e0b" : d.isCompleted ? "#14b8a6" : "#ffffff",
      ) // amber-500, teal-500, white
      .attr("stroke", (d: any) =>
        d.isCurrent ? "#b45309" : d.isCompleted ? "#0f766e" : "#d1d5db",
      )
      .attr("stroke-width", 2);

    node
      .append("text")
      .text((d: any) => d.title)
      .attr("x", 16)
      .attr("y", 4)
      .attr("font-size", "11px")
      .attr("font-family", "ui-sans-serif, system-ui, sans-serif")
      .attr("font-weight", (d: any) =>
        d.isCurrent || d.isCompleted ? "700" : "500",
      )
      .attr("fill", (d: any) =>
        d.isCurrent || d.isCompleted ? "#111827" : "#9ca3af",
      ) // gray-900 vs gray-400
      .style("pointer-events", "none")
      .style("user-select", "none");

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node.attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: any, d: any) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    return () => {
      simulation.stop();
    };
  }, [state, history]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-xl w-full max-w-5xl h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 shrink-0">
          <div className="flex items-center gap-3">
            <MapIcon className="w-6 h-6 text-teal-500" />
            <h2 className="text-xl font-heading font-extrabold text-gray-900 tracking-widest uppercase">
              Narrative Flow Map
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 flex gap-4 text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100 bg-white shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-teal-500 border border-teal-700"></div>
            <span>Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-500 border border-amber-700"></div>
            <span>Current</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-white border border-gray-300"></div>
            <span>Undiscovered</span>
          </div>
        </div>

        <div
          className="flex-1 bg-gray-50 relative cursor-grab active:cursor-grabbing overflow-hidden min-h-0"
          ref={containerRef}
        >
          {/* D3 canvas goes here */}
        </div>
      </div>
    </div>
  );
}
