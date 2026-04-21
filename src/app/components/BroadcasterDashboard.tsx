import React from "react";
import { motion } from "motion/react";
import {
  Send,
  Users,
  MessageSquare,
  FileText,
  Check,
  Clock,
  CheckCircle,
  Calendar,
} from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function BroadcasterDashboard() {
  const iconMap = {
    Send,
    MessageSquare,
    Users,
    FileText,
  };

  const summaryData = [
    {
      title: "Total Number of",
      subtitle: "Campaigns",
      count: 28,
      borderColor: "#50c878",
      shadowColors: [
        "rgba(80,200,120,0.15)",
        "rgba(80,200,120,0.08)",
      ],
      gradientColors: ["#50c878", "#40a060"],
      iconShadowColor: "rgba(80,200,120,0.25)",
      icon: "Send",
    },
    {
      title: "Total Number of",
      subtitle: "Messages Sent",
      count: "12.4K",
      borderColor: "#1e3a5f",
      shadowColors: [
        "rgba(0,100,137,0.15)",
        "rgba(0,100,137,0.08)",
      ],
      gradientColors: ["#006489", "#004d6b"],
      iconShadowColor: "rgba(0,100,137,0.25)",
      icon: "MessageSquare",
    },
    {
      title: "Total Number of",
      subtitle: "Groups",
      count: 15,
      borderColor: "#17a2b8",
      shadowColors: [
        "rgba(23,162,184,0.15)",
        "rgba(23,162,184,0.08)",
      ],
      gradientColors: ["#17a2b8", "#138496"],
      iconShadowColor: "rgba(23,162,184,0.25)",
      icon: "Users",
    },
    {
      title: "Total Number of",
      subtitle: "Contacts",
      count: "3.2K",
      borderColor: "#9aca3c",
      shadowColors: [
        "rgba(154,202,60,0.15)",
        "rgba(154,202,60,0.08)",
      ],
      gradientColors: ["#9aca3c", "#7ba428"],
      iconShadowColor: "rgba(154,202,60,0.25)",
      icon: "FileText",
    },
  ];

  const messagesSentData = [
    { date: "2025-08-11", messages: 320 },
    { date: "2025-08-12", messages: 450 },
    { date: "2025-08-13", messages: 380 },
    { date: "2025-08-14", messages: 520 },
    { date: "2025-08-15", messages: 680 },
    { date: "2025-08-16", messages: 420 },
    { date: "2025-08-17", messages: 350 },
    { date: "2025-08-18", messages: 480 },
    { date: "2025-08-19", messages: 590 },
    { date: "2025-08-20", messages: 720 },
    { date: "2025-08-21", messages: 650 },
    { date: "2025-08-22", messages: 380 },
    { date: "2025-08-23", messages: 290 },
    { date: "2025-08-24", messages: 460 },
    { date: "2025-08-25", messages: 580 },
    { date: "2025-08-26", messages: 720 },
    { date: "2025-08-27", messages: 830 },
    { date: "2025-08-28", messages: 490 },
    { date: "2025-08-29", messages: 340 },
    { date: "2025-08-30", messages: 420 },
    { date: "2025-08-31", messages: 380 },
    { date: "2025-09-01", messages: 520 },
    { date: "2025-09-02", messages: 680 },
    { date: "2025-09-03", messages: 750 },
    { date: "2025-09-04", messages: 620 },
    { date: "2025-09-05", messages: 450 },
    { date: "2025-09-06", messages: 390 },
    { date: "2025-09-07", messages: 480 },
    { date: "2025-09-08", messages: 560 },
    { date: "2025-09-09", messages: 640 },
  ];

  const recentCampaigns = [
    {
      id: 1,
      name: "Summer Sale Announcement",
      status: "Delivered",
      recipients: 2850,
      deliveryRate: "98.2%",
      sentAt: "2 hours ago",
      icon: Send,
    },
    {
      id: 2,
      name: "Product Launch Update",
      status: "Delivered",
      recipients: 1420,
      deliveryRate: "97.8%",
      sentAt: "1 day ago",
      icon: Send,
    },
    {
      id: 3,
      name: "Weekly Newsletter",
      status: "Scheduled",
      recipients: 3200,
      deliveryRate: "-",
      sentAt: "Tomorrow 9:00 AM",
      icon: Calendar,
    },
    {
      id: 4,
      name: "Customer Survey",
      status: "Draft",
      recipients: 0,
      deliveryRate: "-",
      sentAt: "Not scheduled",
      icon: FileText,
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800 border-green-200";
      case "Scheduled":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Draft":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const SummaryCard = ({ data }) => {
    const IconComponent = iconMap[data.icon];

    return (
      <div
        className="relative bg-background rounded-2xl  hover:shadow-xl transition-all duration-300 p-6 group overflow-hidden"
        style={{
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
        {/* <h3 className="text-brand-neutral-dark font-medium text-sm tracking-wide mb-1">
          {data.title}
        </h3> */}
        <h4 className="text-brand-neutral-dark font-semibold text-base mb-3">
          {data.subtitle}
        </h4>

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
      <div className="w-full relative z-10 space-y-8 p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-brand-neutral-dark mb-2">
            Dashboard
          </h1>
          <p className="text-brand-neutral">
            Access your dashboard analytics
          </p>
        </div>

        {/* Summary Section */}
        <div>
          <h3 className="text-xl font-semibold text-brand-neutral-dark mb-6">
            Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {summaryData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <SummaryCard data={item} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Analytics Section */}
        <div>
          <h3 className="text-xl font-semibold text-brand-neutral-dark mb-6">
            Analytics
          </h3>
          <Card className="p-6 shadow-lg border-0">
            <div className="mb-6">
              <h4 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                Messages Sent
              </h4>
              <p className="text-brand-neutral text-sm">
                From 2025-08-11 to 2025-09-09
              </p>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={messagesSentData}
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
                    dataKey="date"
                    stroke="#64748b"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => {
                      const date = new Date(value);
                      return date.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      });
                    }}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    stroke="#64748b"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    domain={[0, "dataMax + 100"]}
                    tickFormatter={(value) =>
                      value >= 1000
                        ? `${(value / 1000).toFixed(1)}k`
                        : value.toString()
                    }
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--background)",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      boxShadow:
                        "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    }}
                    labelFormatter={(value) => {
                      const date = new Date(value);
                      return date.toLocaleDateString("en-US", {
                        weekday: "short",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      });
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="messages"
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
            <div className="flex items-center justify-center mt-4">
              <div className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: "var(--brand-primary)",
                  }}
                ></div>
                <span className="text-sm text-brand-neutral-dark font-medium">
                  Messages Sent
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Campaigns Section */}
        <div>
          <h3 className="text-xl font-semibold text-brand-neutral-dark mb-6">
            Recent Campaigns
          </h3>
          <Card className="p-6 shadow-lg border-0">
            <div className="space-y-4">
              {recentCampaigns.map((campaign, index) => {
                const IconComponent = campaign.icon;
                return (
                  <motion.div
                    key={campaign.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 border border-border rounded-xl hover:bg-brand-secondary/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-brand-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-brand-neutral-dark">
                          {campaign.name}
                        </h4>
                        <p className="text-sm text-brand-neutral">
                          {campaign.sentAt}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-sm font-semibold text-brand-neutral-dark">
                          {campaign.recipients.toLocaleString()}
                        </p>
                        <p className="text-xs text-brand-neutral">
                          Recipients
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-semibold text-brand-neutral-dark">
                          {campaign.deliveryRate}
                        </p>
                        <p className="text-xs text-brand-neutral">
                          Delivery Rate
                        </p>
                      </div>
                      <div className="min-w-24">
                        <Badge
                          className={`text-xs font-medium ${getStatusColor(campaign.status)}`}
                        >
                          {campaign.status}
                        </Badge>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Upcoming Features Section */}
        <Card className="p-6 shadow-lg border-0">
          <div className="mb-6">
            <h4 className="text-xl font-semibold text-brand-neutral-dark mb-2">
              Upcoming features on Sprout Broadcaster
            </h4>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-brand-neutral-dark">
                  Detailed Reports (Read Receipts, Success Rate)
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-brand-neutral-dark">
                  More templates (Media, Location)
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}