import React from "react";
import { Card } from "./ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", sessions: 2400, visitors: 1800 },
  { name: "Feb", sessions: 1398, visitors: 1200 },
  { name: "Mar", sessions: 9800, visitors: 7200 },
  { name: "Apr", sessions: 3908, visitors: 2800 },
  { name: "May", sessions: 4800, visitors: 3600 },
  { name: "Jun", sessions: 3800, visitors: 2900 },
  { name: "Jul", sessions: 4300, visitors: 3200 },
];

export default function AnalyticsChart() {
  return (
    <Card className="p-6 shadow-lg border-0 flex-1">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-brand-neutral-dark mb-2">
          Analytics Overview
        </h3>
        <p className="text-brand-neutral text-sm">
          Sessions and visitor trends over the last 7 months
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
            />
            <XAxis
              dataKey="name"
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                boxShadow:
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
              }}
            />
            <Line
              type="monotone"
              dataKey="sessions"
              stroke="var(--brand-primary)"
              strokeWidth={3}
              dot={{
                fill: "var(--brand-primary)",
                strokeWidth: 2,
                r: 4,
              }}
              activeDot={{ r: 6, fill: "var(--brand-primary)" }}
            />
            <Line
              type="monotone"
              dataKey="visitors"
              stroke="var(--brand-accent)"
              strokeWidth={3}
              dot={{
                fill: "var(--brand-accent)",
                strokeWidth: 2,
                r: 4,
              }}
              activeDot={{ r: 6, fill: "var(--brand-accent)" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center mt-4 space-x-6">
        <div className="flex items-center space-x-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: "var(--brand-primary)" }}
          ></div>
          <span className="text-sm text-brand-neutral-dark font-medium">
            Sessions
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: "var(--brand-accent)" }}
          ></div>
          <span className="text-sm text-brand-neutral-dark font-medium">
            Visitors
          </span>
        </div>
      </div>
    </Card>
  );
}