import React, { useState } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import { useNavbar } from "./NavbarContext";
import { cn } from "./ui/utils";
import StatsCards from "./StatsCards";
import AnalyticsChart from "./AnalyticsChart";
import RequestChart from "./RequestChart";
import AgentOverviewTab from "./AgentOverviewTab";
import AgentDailyChatTab from "./AgentDailyChatTab";
import EnterpriseAnalyticsTab from "./EnterpriseAnalyticsTab";
import { Card } from "./ui/card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { PieChart } from "@mui/x-charts/PieChart";
import {
  Inbox,
  FileText,
  Clock,
  UserCheck,
  CheckCircle,
} from "lucide-react";

export default function Dashboard() {
  const { hideNavbar } = useNavbar();
  const [activeTab, setActiveTab] = useState("central");

  const inquiryStatusData = [
    { id: 0, label: "Assigned", value: 45, color: "#006489" },
    { id: 1, label: "New", value: 30, color: "#10b981" },
    {
      id: 2,
      label: "In Progress",
      value: 15,
      color: "#f59e0b",
    },
    { id: 3, label: "Completed", value: 10, color: "#8b5cf6" },
  ];

  const iconMap = {
    Inbox,
    FileText,
    Clock,
    UserCheck,
    CheckCircle,
  };

  const summaryData = [
    {
      title: "Inquiries Received",
      count: 20,
      borderColor: "#e1f5fe",
      shadowColors: [
        "rgba(0,100,137,0.15)",
        "rgba(0,100,137,0.08)",
      ],
      gradientColors: ["#006489", "#004d6b"],
      iconShadowColor: "rgba(0,100,137,0.25)",
      icon: "Inbox",
    },
    {
      title: "New Inquiries",
      count: 20,
      borderColor: "#d1fae5",
      shadowColors: [
        "rgba(16,185,129,0.15)",
        "rgba(16,185,129,0.08)",
      ],
      gradientColors: ["#10b981", "#059669"],
      iconShadowColor: "rgba(16,185,129,0.25)",
      icon: "FileText",
    },
    {
      title: "In Progress",
      count: 0,
      borderColor: "#ede9fe",
      shadowColors: [
        "rgba(139,92,246,0.15)",
        "rgba(139,92,246,0.08)",
      ],
      gradientColors: ["#8b5cf6", "#7c3aed"],
      iconShadowColor: "rgba(139,92,246,0.25)",
      icon: "Clock",
    },
    {
      title: "Assigned",
      count: 0,
      borderColor: "#fef3c7",
      shadowColors: [
        "rgba(245,158,11,0.15)",
        "rgba(245,158,11,0.08)",
      ],
      gradientColors: ["#f59e0b", "#d97706"],
      iconShadowColor: "rgba(245,158,11,0.25)",
      icon: "UserCheck",
    },
    {
      title: "Completed",
      count: 0,
      borderColor: "#fce7f3",
      shadowColors: [
        "rgba(236,72,153,0.15)",
        "rgba(236,72,153,0.08)",
      ],
      gradientColors: ["#ec4899", "#db2777"],
      iconShadowColor: "rgba(236,72,153,0.25)",
      icon: "CheckCircle",
    },
  ];

  const SummaryCard = ({ data }) => {
    const IconComponent = iconMap[data.icon];

    return (
      <div
        className="relative bg-background rounded-2xl border-2 hover:shadow-xl transition-all duration-300 p-6 group overflow-hidden"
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
    <div className="flex-1 w-full h-full relative">
      {/* Content Layer */}
      <div className="w-full relative z-10">
        {/* Tabs */}
        <div className={cn("p-4 pb-0 sm:p-6 lg:p-8", hideNavbar && "pt-0")}>
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="mb-8 bg-background ">
              <TabsTrigger value="central">
                Central Dashboard
              </TabsTrigger>
              <TabsTrigger value="requests">
                Request Center
              </TabsTrigger>
              <TabsTrigger value="agents">
                Agent Dashboard
              </TabsTrigger>
              <TabsTrigger value="analytics">
                Analytics
              </TabsTrigger>
            </TabsList>

            {/* Central Dashboard Tab */}
            <TabsContent value="central" className="space-y-8">
              {/* Header */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-brand-neutral-dark mb-2">
                  Dashboard
                </h1>
                <p className="text-brand-neutral">
                  Monitor your AI chatbot performance and
                  analytics
                </p>
              </div>
              <StatsCards />
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2 h-full flex">
                  <AnalyticsChart />
                </div>
                <div className="xl:col-span-1">
                  <RequestChart />
                </div>
              </div>
            </TabsContent>

            {/* Request Center Tab */}
            <TabsContent value="requests" className="space-y-8">
              {/* Header */}
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-brand-neutral-dark mb-2">
                  Request Center - Inquiry Manager
                </h2>
                <p className="text-brand-neutral">
                  Gain insights and manage your inquiry
                  dashboard efficiently
                </p>
              </div>

              {/* Summary Section */}
              <div>
                <h3 className="text-xl font-semibold text-brand-neutral-dark mb-6">
                  Summary
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                  {summaryData.map((item, index) => (
                    <SummaryCard key={index} data={item} />
                  ))}
                </div>
              </div>

              {/* Analytics Section */}
              <div>
                <h3 className="text-xl font-semibold text-brand-neutral-dark mb-6">
                  Analytics
                </h3>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  {/* Traffic Analysis */}
                  <Card className="p-6 shadow-lg border-0">
                    <div className="mb-6">
                      <h4 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                        Traffic Analysis
                      </h4>
                      <p className="text-brand-neutral text-sm">
                        inquiries and visitor trends over the
                        last 7 months
                      </p>
                    </div>
                    <div className="h-80">
                      <ResponsiveContainer
                        width="100%"
                        height="100%"
                      >
                        <LineChart
                          data={[
                            { name: "Jan", inquiries: 50 },
                            { name: "Feb", inquiries: 75 },
                            { name: "Mar", inquiries: 150 },
                            { name: "Apr", inquiries: 200 },
                            { name: "May", inquiries: 170 },
                            { name: "Jun", inquiries: 210 },
                            { name: "Jul", inquiries: 190 },
                          ]}
                          margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5,
                          }}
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
                            tickFormatter={(value) =>
                              `${value}`
                            }
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor:
                                "var(--background)",
                              border: "1px solid #e2e8f0",
                              borderRadius: "12px",
                              boxShadow:
                                "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                            }}
                          />
                          <Line
                            type="monotone"
                            dataKey="inquiries"
                            stroke="var(--brand-primary)"
                            strokeWidth={3}
                            dot={{
                              fill: "var(--brand-primary)",
                              strokeWidth: 2,
                              r: 4,
                            }}
                            activeDot={{
                              r: 6,
                              fill: "var(--brand-primary)",
                            }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex items-center justify-center mt-4 space-x-6">
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor:
                              "var(--brand-primary)",
                          }}
                        ></div>
                        <span className="text-sm text-brand-neutral-dark font-medium">
                          Inquiries
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor:
                              "var(--brand-accent)",
                          }}
                        ></div>
                        <span className="text-sm text-brand-neutral-dark font-medium">
                          Visitors
                        </span>
                      </div>
                    </div>
                  </Card>

                  {/* Inquiry Status Distribution */}
                  <Card className="p-6 shadow-lg border-0">
                    <div className="mb-6">
                      <h4 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                        Inquiry Status Distribution
                      </h4>
                    </div>
                    <div className="h-80 flex items-center justify-center">
                      <PieChart
                        series={[
                          {
                            data: inquiryStatusData,
                            innerRadius: 30,
                            outerRadius: 100,
                            paddingAngle: 5,
                            cornerRadius: 5,
                            startAngle: 0,
                            endAngle: 360,
                            cx: 150,
                            cy: 150,
                          },
                        ]}
                        width={300}
                        height={300}
                        margin={{
                          top: 20,
                          bottom: 20,
                          left: 20,
                          right: 20,
                        }}
                        slotProps={{
                          legend: {
                            hidden: true,
                          },
                        }}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      {inquiryStatusData.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{
                              backgroundColor: item.color,
                            }}
                          ></div>
                          <span className="text-sm text-brand-neutral-dark font-medium truncate">
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>

              {/* Common Words in Inquiries */}
              <Card className="p-6 shadow-lg border-0">
                <div className="mb-6">
                  <h4 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                    Common Words in Inquiries
                  </h4>
                  <p className="text-brand-neutral text-sm">
                    Most frequently mentioned terms in customer
                    inquiries
                  </p>
                </div>
                <div className="bg-gradient-to-br from-brand-secondary to-background rounded-xl p-8 border border-border/50">
                  <div className="flex flex-wrap items-center justify-center gap-4 leading-relaxed">
                    <span className="inline-block px-4 py-2 bg-brand-primary text-white rounded-full text-xl font-semibold shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      dental-implants
                    </span>
                    <span className="inline-block px-3 py-1.5 bg-blue-500 text-white rounded-full text-lg font-medium shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      dr-shenal-perera
                    </span>
                    <span className="inline-block px-5 py-3 bg-brand-primary-dark text-white rounded-full text-2xl font-bold shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                      batticaloa
                    </span>
                    <span className="inline-block px-3 py-1 bg-brand-accent text-white rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      appointments
                    </span>
                    <span className="inline-block px-4 py-2 bg-brand-primary text-white rounded-full text-2xl font-bold shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      teeth-cleaning
                    </span>
                    <span className="inline-block px-3 py-1.5 bg-emerald-500 text-white rounded-full text-base font-medium shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      kandy
                    </span>
                    <span className="inline-block px-4 py-2 bg-blue-600 text-white rounded-full text-lg font-semibold shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      teeth-whitening
                    </span>
                    <span className="inline-block px-3 py-1.5 bg-teal-500 text-white rounded-full text-lg font-semibold shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      dr-lahiru-rajakaruna
                    </span>
                    <span className="inline-block px-3 py-1 bg-slate-500 text-white rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      anuradhapura
                    </span>
                    <span className="inline-block px-3 py-1.5 bg-purple-500 text-white rounded-full text-base font-medium shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      colombo
                    </span>
                    <span className="inline-block px-3 py-1 bg-gray-500 text-white rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      jaffna
                    </span>
                    <span className="inline-block px-4 py-2 bg-amber-500 text-white rounded-full text-lg font-semibold shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      fillings
                    </span>
                    <span className="inline-block px-4 py-2 bg-cyan-600 text-white rounded-full text-xl font-bold shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      deep-cleaning
                    </span>
                    <span className="inline-block px-3 py-1 bg-indigo-500 text-white rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      nuwara-eliya
                    </span>
                    <span className="inline-block px-3 py-1.5 bg-rose-500 text-white rounded-full text-base font-medium shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      gampaha
                    </span>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Agent Dashboard Tab */}
            <TabsContent value="agents" className="space-y-8">
              {/* Header */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-brand-neutral-dark mb-2">
                  Agent Dashboard
                </h1>
                <p className="text-brand-neutral">
                  Monitor agent performance and activity metrics
                </p>
              </div>

              {/* Sub-navigation for Agent Dashboard */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="mb-8 bg-background">
                  <TabsTrigger value="overview">
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="daily-chats">
                    Daily Chats
                  </TabsTrigger>
                </TabsList>

                {/* Overview Tab */}
                <TabsContent
                  value="overview"
                  className="space-y-8"
                >
                  <AgentOverviewTab />
                </TabsContent>

                {/* Daily Chats Tab */}
                <TabsContent
                  value="daily-chats"
                  className="space-y-8"
                >
                  <AgentDailyChatTab />
                </TabsContent>
              </Tabs>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-8">
              <EnterpriseAnalyticsTab 
                enterpriseId="current"
                enterpriseName="Mamaearth Customer Care"
                isCurrentEnterprise={true}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}