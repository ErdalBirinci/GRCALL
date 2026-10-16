import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useGame } from "../context/GameContext";

export default function ComplianceBarChart() {
  const { state } = useGame();

  const data = [
    {
      name: "US",
      compliance: state.regions.US.complianceScore,
      fill: "#3b82f6", // Blue
    },
    {
      name: "EU",
      compliance: state.regions.EU.complianceScore,
      fill: "#f59e0b", // Amber
    },
    {
      name: "APAC",
      compliance: state.regions.APAC.complianceScore,
      fill: "#10b981", // Emerald
    },
  ];

  return (
    <div className="bg-[#f8fafc] border-[6px] border-black p-6 h-80 flex flex-col shadow-[8px_8px_0_0_#000]">
      <h3 className="text-3xl font-[Bangers] text-black mb-4 uppercase tracking-wide">
        Current Compliance Levels
      </h3>
      <div className="flex-1 min-h-0 bg-white border-[3px] border-black p-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: -20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#000" vertical={false} />
            <XAxis dataKey="name" stroke="#000" fontSize={16} fontFamily="Bangers" tickLine={false} axisLine={true} />
            <YAxis
              domain={[0, 100]}
              stroke="#000"
              fontSize={14}
              fontFamily="Bangers"
              tickLine={false}
              axisLine={true}
            />
            <Tooltip
              cursor={{ fill: "#000", opacity: 0.1 }}
              contentStyle={{
                backgroundColor: "#fef08a",
                border: "3px solid #000",
                boxShadow: "4px 4px 0 0 #000",
                color: "#000",
                borderRadius: "0px",
                fontFamily: "Comic Neue, cursive",
                fontWeight: "bold"
              }}
              itemStyle={{ color: "#000" }}
            />
            <Bar dataKey="compliance" radius={[0, 0, 0, 0]} maxBarSize={60} stroke="#000" strokeWidth={3}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
