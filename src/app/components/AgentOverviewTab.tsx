import React, { useState } from "react";
import { Card } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Users, MessageSquare, Clock, Timer } from "lucide-react";
import AgentDetailsPanelRedesign from "./AgentDetailsPanelRedesign";

export default function AgentOverviewTab() {
  const [timePeriod, setTimePeriod] = useState("weekly");

  // Agent metrics data with same design pattern as other tabs
  const agentMetrics = [
    {
      title: "Online Agents",
      count: "2/3",
      borderColor: "#e1f5fe",
      shadowColors: [
        "rgba(0,100,137,0.15)",
        "rgba(0,100,137,0.08)",
      ],
      gradientColors: ["#006489", "#004d6b"],
      iconShadowColor: "rgba(0,100,137,0.25)",
      icon: "Users",
    },
    {
      title: "Active Chats",
      count: 7,
      borderColor: "#d1fae5",
      shadowColors: [
        "rgba(16,185,129,0.15)",
        "rgba(16,185,129,0.08)",
      ],
      gradientColors: ["#10b981", "#059669"],
      iconShadowColor: "rgba(16,185,129,0.25)",
      icon: "MessageSquare",
    },
    {
      title: "Avg Response Time",
      count: "4.2s",
      borderColor: "#dbeafe",
      shadowColors: [
        "rgba(59,130,246,0.15)",
        "rgba(59,130,246,0.08)",
      ],
      gradientColors: ["#3b82f6", "#2563eb"],
      iconShadowColor: "rgba(59,130,246,0.25)",
      icon: "Clock",
    },
    {
      title: "Total Chats Today",
      count: 23,
      borderColor: "#fef3c7",
      shadowColors: [
        "rgba(245,158,11,0.15)",
        "rgba(245,158,11,0.08)",
      ],
      gradientColors: ["#f59e0b", "#d97706"],
      iconShadowColor: "rgba(245,158,11,0.25)",
      icon: "Timer",
    },
  ];

  const iconMap = {
    Users,
    MessageSquare,
    Clock,
    Timer,
  };

  const performanceData = [
    { agent: "gibson1", accepted: 15, missed: 3, rejected: 5, total: 23 },
    { agent: "dasun1", accepted: 18, missed: 2, rejected: 4, total: 24 },
    { agent: "sarah.k", accepted: 12, missed: 4, rejected: 2, total: 18 },
  ];

  const responseTimeData = [
    { agent: "gibson1", time: 4.2 },
    { agent: "dasun1", time: 3.8 },
    { agent: "sarah.k", time: 5.1 },
  ];

  const handleTimeData = [
    { agent: "gibson1", time: 145 },
    { agent: "dasun1", time: 132 },
    { agent: "sarah.k", time: 178 },
  ];

  // Chart data for different time periods
  const getChartData = (period: string) => {
    const baseData = {
      weekly: [
        { name: "Mon", accepted: 18, missed: 3, rejected: 5 },
        { name: "Tue", accepted: 22, missed: 2, rejected: 4 },
        { name: "Wed", accepted: 25, missed: 4, rejected: 3 },
        { name: "Thu", accepted: 20, missed: 3, rejected: 6 },
        { name: "Fri", accepted: 28, missed: 1, rejected: 2 },
        { name: "Sat", accepted: 15, missed: 2, rejected: 3 },
        { name: "Sun", accepted: 12, missed: 1, rejected: 2 },
      ],
      monthly: [
        { name: "Week 1", accepted: 145, missed: 15, rejected: 28 },
        { name: "Week 2", accepted: 168, missed: 12, rejected: 22 },
        { name: "Week 3", accepted: 152, missed: 18, rejected: 25 },
        { name: "Week 4", accepted: 175, missed: 8, rejected: 18 },
      ],
      yearly: [
        { name: "Q1", accepted: 1850, missed: 145, rejected: 245 },
        { name: "Q2", accepted: 2120, missed: 125, rejected: 198 },
        { name: "Q3", accepted: 1965, missed: 158, rejected: 235 },
        { name: "Q4", accepted: 2245, missed: 98, rejected: 165 },
      ],
    };
    return baseData[period] || baseData.weekly;
  };

  const SummaryCard = ({ data }) => {
    const IconComponent = iconMap[data.icon];

    return (
      <div
        className="relative bg-white rounded-2xl border-2 hover:shadow-xl transition-all duration-300 p-6 group overflow-hidden"
        style={{
          borderColor: data.borderColor,
          boxShadow: `0px 4px 16px 0px ${data.shadowColors[0]}, 0px 1px 4px 0px ${data.shadowColors[1]}`,
        }}
      >
        {/* Small Icon with 5% opacity background and gradient color - Top Right */}
        <div className="absolute top-6 right-6 w-15 h-15 rounded-2xl flex items-center justify-center overflow-hidden">
          {/* 5% opacity gradient background */}
          <div
            className="absolute inset-0 opacity-10 rounded-2xl"
            style={{
              background: `linear-gradient(to bottom right, ${data.gradientColors[0]}, ${data.gradientColors[1]})`,
            }}
          />
          {/* Icon with gradient color */}
          <div className="rounded p-1 flex items-center justify-center relative z-10">
            <IconComponent
              size={30}
              style={{
                color: data.gradientColors[0],
              }}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Header */}
        <h3 className="text-brand-neutral-dark font-medium text-sm tracking-wide mb-3">
          {data.title}
        </h3>

        {/* Primary Value - Focus Point */}
        <div className="mb-2">
          <div className="text-5xl font-bold text-brand-neutral-dark leading-none mb-1 group-hover:scale-105 transition-transform duration-300">
            {data.count}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div>
        <h3 className="text-xl font-semibold text-brand-neutral-dark mb-6">
          Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {agentMetrics.map((item, index) => (
            <SummaryCard key={index} data={item} />
          ))}
        </div>
      </div>

      {/* Analytics Section */}
      <div className="space-y-6">
        {/* Performance Analytics */}
        <Card className="p-6 shadow-lg border-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-4 sm:space-y-0">
            <div>
              <h4 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                Performance Analytics
              </h4>
              <div className="flex items-center space-x-4 text-sm text-brand-neutral">
                <span>Last 7 Days</span>
                <span>9/6/2025 - 9/12/2025</span>
              </div>
              <p className="text-sm text-brand-neutral-light mt-1">
                Past week including today
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-brand-neutral mr-2">View:</span>
              <Select value={timePeriod} onValueChange={setTimePeriod}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-xs text-brand-neutral-light ml-2">
                Data updated in real time
              </span>
            </div>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={getChartData(timePeriod)} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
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
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  }}
                />
                <Bar dataKey="accepted" fill="#0ea5e9" name="Accepted Chats" radius={[2, 2, 0, 0]} />
                <Bar dataKey="missed" fill="#f59e0b" name="Missed Chats" radius={[2, 2, 0, 0]} />
                <Bar dataKey="rejected" fill="#ef4444" name="Rejected Chats" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center mt-6 space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#0ea5e9]"></div>
              <span className="text-sm text-brand-neutral-dark font-medium">Accepted Chats</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#f59e0b]"></div>
              <span className="text-sm text-brand-neutral-dark font-medium">Missed Chats</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#ef4444]"></div>
              <span className="text-sm text-brand-neutral-dark font-medium">Rejected Chats</span>
            </div>
          </div>
        </Card>

        {/* Chat Performance by Agent */}
        <Card className="p-6 shadow-lg border-0">
          <div className="mb-6">
            <h4 className="text-xl font-semibold text-brand-neutral-dark mb-2">
              Chat Performance by Agent
            </h4>
            <div className="flex items-center space-x-4 text-sm text-brand-neutral">
              <span>Last 7 Days</span>
              <span>(9/6/2025 - 9/12/2025)</span>
            </div>
            <p className="text-sm text-brand-neutral-light mt-1">
              Shows accepted, missed, and rejected chats per agent
            </p>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={performanceData} 
                layout="horizontal"
                margin={{ top: 20, right: 30, left: 60, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis 
                  type="category" 
                  dataKey="agent" 
                  stroke="#64748b" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  width={50}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  }}
                />
                <Bar dataKey="accepted" fill="#0ea5e9" name="Accepted" radius={[0, 2, 2, 0]} />
                <Bar dataKey="missed" fill="#f59e0b" name="Missed" radius={[0, 2, 2, 0]} />
                <Bar dataKey="rejected" fill="#ef4444" name="Rejected" radius={[0, 2, 2, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Agent Metrics Legend */}
          <div className="flex items-center justify-center mt-6 space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#0ea5e9]"></div>
              <span className="text-sm text-brand-neutral-dark font-medium">Accepted Chats</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#f59e0b]"></div>
              <span className="text-sm text-brand-neutral-dark font-medium">Missed Chats</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#ef4444]"></div>
              <span className="text-sm text-brand-neutral-dark font-medium">Rejected Chats</span>
            </div>
          </div>
        </Card>

        {/* Response Time Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Average Response Time */}
          <Card className="p-6 shadow-lg border-0">
            <div className="mb-6">
              <h4 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                Average Response Time (seconds)
              </h4>
              <div className="flex items-center space-x-4 text-sm text-brand-neutral">
                <span>Last 7 Days</span>
                <span>(9/6/2025 - 9/12/2025)</span>
              </div>
              <p className="text-sm text-brand-neutral-light mt-1">
                Time from agent request to accept/reject response
              </p>
            </div>

            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={responseTimeData} 
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="agent" 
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
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    }}
                    formatter={(value) => [`${value}s`, "Response Time"]}
                  />
                  <Bar 
                    dataKey="time" 
                    fill="#0ea5e9" 
                    name="Average Response Time (seconds)" 
                    radius={[4, 4, 0, 0]} 
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Agent Metrics */}
            <div className="mt-4 text-center">
              <div className="inline-flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-[#0ea5e9]"></div>
                <span className="text-sm text-brand-neutral-dark font-medium">
                  Average Response Time (seconds)
                </span>
              </div>
            </div>
          </Card>

          {/* Average Chat Handle Time */}
          <Card className="p-6 shadow-lg border-0">
            <div className="mb-6">
              <h4 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                Average Chat Handle Time (seconds)
              </h4>
              <div className="flex items-center space-x-4 text-sm text-brand-neutral">
                <span>Last 7 Days</span>
                <span>(9/6/2025 - 9/12/2025)</span>
              </div>
              <p className="text-sm text-brand-neutral-light mt-1">
                Duration from agent acceptance to chat closure
              </p>
            </div>

            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={handleTimeData} 
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="agent" 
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
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    }}
                    formatter={(value) => [`${value}s`, "Handle Time"]}
                  />
                  <Bar 
                    dataKey="time" 
                    fill="#10b981" 
                    name="Average Chat Handle Time (seconds)" 
                    radius={[4, 4, 0, 0]} 
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Agent Metrics */}
            <div className="mt-4 text-center">
              <div className="inline-flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-[#10b981]"></div>
                <span className="text-sm text-brand-neutral-dark font-medium">
                  Average Chat Handle Time (seconds)
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Agent Status & Activity */}
        <AgentStatusSection />
      </div>
    </div>
  );
}

// Agent Status Section Component
function AgentStatusSection() {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [isAgentDetailOpen, setIsAgentDetailOpen] = useState(false);

  const agents = [
    {
      id: "gibson1",
      name: "gibson1",
      email: "gibson@insandmobile.com",
      status: "online",
      lastActive: "Active now",
      totalChats: 23,
      acceptedChats: 15,
      rejectedChats: 5,
      missedChats: 3,
      avgResponseTime: "4.2s",
      avgHandleTime: "2m 25s",
      satisfaction: 4.7,
      joiningDate: "2024-01-20",
    },
    {
      id: "dasun1",
      name: "dasun.t",
      email: "dasun.t@insandmobile.com",
      status: "online",
      lastActive: "Active now",
      totalChats: 24,
      acceptedChats: 18,
      rejectedChats: 4,
      missedChats: 2,
      avgResponseTime: "3.8s",
      avgHandleTime: "2m 12s",
      satisfaction: 4.8,
      joiningDate: "2024-03-15",
    },
    {
      id: "sarah.k",
      name: "sarah.k",
      email: "sarah.k@insandmobile.com",
      status: "offline",
      lastActive: "1 hour ago",
      totalChats: 18,
      acceptedChats: 12,
      rejectedChats: 2,
      missedChats: 4,
      avgResponseTime: "5.1s",
      avgHandleTime: "2m 58s",
      satisfaction: 4.5,
      joiningDate: "2024-02-10",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500";
      case "offline":
        return "bg-gray-400";
      case "busy":
        return "bg-red-500";
      case "away":
        return "bg-yellow-500";
      default:
        return "bg-gray-400";
    }
  };

  const handleMoreDetails = (agent: any) => {
    setSelectedAgent(agent);
    setIsAgentDetailOpen(true);
  };

  return (
    <>
      <Card className="p-6 shadow-lg border-0">
        <div className="mb-6">
          <h4 className="text-xl font-semibold text-brand-neutral-dark mb-2">
            Agent Status & Activity
          </h4>
          <div className="flex items-center space-x-4 text-sm text-brand-neutral">
            <span>Real-time Status</span>
            <span>•</span>
            <span>Last Updated: {new Date().toLocaleTimeString()}</span>
          </div>
          <p className="text-sm text-brand-neutral-light mt-1">
            Monitor all agent performance and availability
          </p>
        </div>

        <div className="space-y-4">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="flex items-center justify-between p-4 bg-brand-secondary/30 rounded-xl hover:bg-brand-secondary/50 transition-all duration-300 border border-border/50"
            >
              <div className="flex items-center space-x-4">
                {/* Agent Avatar & Status */}
                <div className="relative">
                  <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-brand-primary font-semibold">
                      {agent.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div
                    className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(
                      agent.status
                    )} rounded-full border-2 border-white`}
                  />
                </div>

                {/* Agent Info */}
                <div>
                  <h5 className="font-semibold text-brand-neutral-dark">
                    {agent.name}
                  </h5>
                  <p className="text-sm text-brand-neutral">{agent.email}</p>
                  <div className="flex items-center space-x-3 mt-1">
                    <span
                      className={`text-xs px-2 py-1 rounded-full capitalize ${
                        agent.status === "online"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {agent.status}
                    </span>
                    <span className="text-xs text-brand-neutral-light">
                      {agent.lastActive}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-lg font-semibold text-brand-neutral-dark">
                    {agent.totalChats}
                  </div>
                  <div className="text-xs text-brand-neutral">Total Chats</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-green-600">
                    {agent.acceptedChats}
                  </div>
                  <div className="text-xs text-brand-neutral">Accepted</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-red-500">
                    {agent.rejectedChats}
                  </div>
                  <div className="text-xs text-brand-neutral">Rejected</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-yellow-600">
                    {agent.missedChats}
                  </div>
                  <div className="text-xs text-brand-neutral">Missed</div>
                </div>

                {/* More Details Button */}
                <button
                  onClick={() => handleMoreDetails(agent)}
                  className="flex items-center space-x-2 px-4 py-2 bg-brand-primary text-white rounded-lg hover:bg-brand-primary-dark transition-colors duration-200"
                >
                  <span className="text-sm font-medium">More Details</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Footer */}
        <div className="mt-6 pt-4 border-t border-border">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-brand-neutral-dark">
                {agents.length}
              </div>
              <div className="text-sm text-brand-neutral">Total Agents</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-green-600">
                {agents.filter(a => a.status === "online").length}
              </div>
              <div className="text-sm text-brand-neutral">Online</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-gray-600">
                {agents.filter(a => a.status === "offline").length}
              </div>
              <div className="text-sm text-brand-neutral">Offline</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-brand-primary">
                {(agents.reduce((acc, agent) => acc + agent.satisfaction, 0) / agents.length).toFixed(1)}
              </div>
              <div className="text-sm text-brand-neutral">Avg Rating</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Agent Details Panel */}
      <AgentDetailsPanelRedesign
        agent={selectedAgent}
        isOpen={isAgentDetailOpen}
        onClose={() => setIsAgentDetailOpen(false)}
        enterpriseId="default-enterprise"
      />
    </>
  );
}