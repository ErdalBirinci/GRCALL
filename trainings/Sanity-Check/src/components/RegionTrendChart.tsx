import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useGame } from "../context/GameContext";

export default function RegionTrendChart() {
  const { state } = useGame();

  const data = state.complianceHistory.US.map((_, index) => {
    const isCurrentTurn = index === state.complianceHistory.US.length - 1;
    return {
      turn: `Turn ${index + 1}`,
      US: isCurrentTurn ? state.regions.US.complianceScore : state.complianceHistory.US[index],
      EU: isCurrentTurn ? state.regions.EU.complianceScore : state.complianceHistory.EU[index],
      APAC: isCurrentTurn ? state.regions.APAC.complianceScore : state.complianceHistory.APAC[index],
    };
  });

  return (
    <div className="bg-[#f8fafc] border-[6px] border-black p-6 h-80 flex flex-col shadow-[8px_8px_0_0_#000]">
      <h3 className="text-3xl font-[Bangers] text-black mb-4 uppercase tracking-wide">
        Compliance Risk Trend
      </h3>
      <div className="flex-1 min-h-0 bg-white border-[3px] border-black p-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#000" />
            <XAxis dataKey="turn" stroke="#000" fontSize={14} fontFamily="Bangers" />
            <YAxis
              domain={[0, 100]}
              stroke="#000"
              fontSize={14}
              fontFamily="Bangers"
              tickFormatter={(val) => `${val}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fef08a",
                border: "3px solid #000",
                boxShadow: "4px 4px 0 0 #000",
                color: "#000",
                fontFamily: "Comic Neue, cursive",
                fontWeight: "bold"
              }}
              itemStyle={{ color: "#000" }}
            />
            <Legend wrapperStyle={{ fontFamily: "Bangers", fontSize: "16px", color: "#000" }} />
            <Line
              type="step"
              dataKey="US"
              stroke="#3b82f6"
              strokeWidth={4}
              dot={{ r: 4, fill: "#fff", stroke: "#000", strokeWidth: 2 }}
              activeDot={{ r: 6, fill: "#3b82f6", stroke: "#000", strokeWidth: 2 }}
            />
            <Line
              type="step"
              dataKey="EU"
              stroke="#f59e0b"
              strokeWidth={4}
              dot={{ r: 4, fill: "#fff", stroke: "#000", strokeWidth: 2 }}
              activeDot={{ r: 6, fill: "#f59e0b", stroke: "#000", strokeWidth: 2 }}
            />
            <Line
              type="step"
              dataKey="APAC"
              stroke="#10b981"
              strokeWidth={4}
              dot={{ r: 4, fill: "#fff", stroke: "#000", strokeWidth: 2 }}
              activeDot={{ r: 6, fill: "#10b981", stroke: "#000", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
