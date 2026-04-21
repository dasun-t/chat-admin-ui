import React from "react";
import { Card } from "./ui/card";
import { Bot, Users, Eye, UserCheck } from "lucide-react";

interface StatCard {
  id: string;
  title: string;
  value: string;
  icon: React.ComponentType<any>;
  bgColor: string;
  color: string;
  borderColor: string;
  shadowStyle: string;
  iconShadowStyle: string;
  glowStyle: string; // Added glow style property
}

export default function StatsCards() {
  const stats: StatCard[] = [
    {
      id: "agents",
      title: "AI Agents",
      value: "12",
      icon: Bot,
      bgColor: "bg-gradient-to-br from-[#006489] to-[#004d6b]",
      color: "text-[#006489]",
      borderColor: "border-[#e1f5fe]",
      shadowStyle:
        "shadow-[0px_4px_16px_0px_rgba(0,100,137,0.15),0px_1px_4px_0px_rgba(0,100,137,0.08)]",
      iconShadowStyle:
        "shadow-[0px_4px_12px_0px_rgba(0,100,137,0.25)]",
      glowStyle:
        "0px 4px 16px 0px rgba(0,100,137,0.15), 0px 1px 4px 0px rgba(0,100,137,0.08)",
    },
    {
      id: "sessions",
      title: "Active Sessions",
      value: "2,847",
      icon: Users,
      bgColor: "bg-gradient-to-br from-[#10b981] to-[#059669]",
      color: "text-[#10b981]",
      borderColor: "border-[#d1fae5]",
      shadowStyle:
        "shadow-[0px_4px_16px_0px_rgba(16,185,129,0.15),0px_1px_4px_0px_rgba(16,185,129,0.08)]",
      iconShadowStyle:
        "shadow-[0px_4px_12px_0px_rgba(16,185,129,0.25)]",
      glowStyle:
        "0px 4px 16px 0px rgba(16,185,129,0.15), 0px 1px 4px 0px rgba(16,185,129,0.08)",
    },
    {
      id: "visitors",
      title: "Unique Visitors",
      value: "18,429",
      icon: Eye,
      bgColor: "bg-gradient-to-br from-[#8b5cf6] to-[#7c3aed]",
      color: "text-[#8b5cf6]",
      borderColor: "border-[#ede9fe]",
      shadowStyle:
        "shadow-[0px_4px_16px_0px_rgba(139,92,246,0.15),0px_1px_4px_0px_rgba(139,92,246,0.08)]",
      iconShadowStyle:
        "shadow-[0px_4px_12px_0px_rgba(139,92,246,0.25)]",
      glowStyle:
        "0px 4px 16px 0px rgba(139,92,246,0.15), 0px 1px 4px 0px rgba(139,92,246,0.08)",
    },
    {
      id: "live-agents",
      title: "Live Agents",
      value: "8",
      icon: UserCheck,
      bgColor: "bg-gradient-to-br from-[#f59e0b] to-[#d97706]",
      color: "text-[#f59e0b]",
      borderColor: "border-[#fef3c7]",
      shadowStyle:
        "shadow-[0px_4px_16px_0px_rgba(245,158,11,0.15),0px_1px_4px_0px_rgba(245,158,11,0.08)]",
      iconShadowStyle:
        "shadow-[0px_4px_12px_0px_rgba(245,158,11,0.25)]",
      glowStyle:
        "0px 4px 16px 0px rgba(245,158,11,0.15), 0px 1px 4px 0px rgba(245,158,11,0.08)",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.id}
            className="relative bg-background rounded-2xl border border-border hover:shadow-xl transition-all duration-300 p-6 group"
            style={{
              boxShadow: stat.glowStyle, // Apply the subtle glow effect
            }}
          >
            {/* Small Icon with 5% opacity background and gradient color */}
            <div className="absolute top-6 right-6 w-15 h-15 rounded-2xl flex items-center justify-center overflow-hidden">
              {/* 5% opacity gradient background */}
              <div
                className={`absolute inset-0 ${stat.bgColor} opacity-10`}
              />
              {/* Icon with gradient color */}
              <div className="rounded p-1 flex items-center justify-center">
                <Icon
                  size={30}
                  className={`${stat.color} w-full h-full`}
                />
              </div>
            </div>
            {/* Header */}
            <h3 className="text-brand-neutral-dark font-medium text-sm tracking-wide mb-3">
              {stat.title}
            </h3>
            {/* Primary Value - Focus Point */}
            <div className="mb-2">
              <div className="text-5xl font-bold text-brand-neutral-dark leading-none mb-1 group-hover:scale-105 transition-transform duration-300">
                {stat.value}
              </div>
            </div>
            {/* Subtle Progress Indicator */}
            {/* <div className="w-full h-1 bg-border rounded-full overflow-hidden">
              <div
                className={`h-full ${stat.bgColor} rounded-full transition-all duration-500 group-hover:w-full`}
                style={{ width: "60%" }}
              />
            </div> */}
          </div>
        );
      })}
    </div>
  );
}