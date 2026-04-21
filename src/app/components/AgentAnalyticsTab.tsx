import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { PieChart } from "@mui/x-charts/PieChart";
import {
  MessageCircle,
  Clock,
  TrendingUp,
  ThumbsUp,
  CheckCircle2,
  Users,
  Bot,
  BarChart3,
  Target,
  Lightbulb,
  Filter,
  Activity,
  Zap,
  Star,
  Calendar,
  Smile,
} from "lucide-react";

interface AgentAnalyticsTabProps {
  agentId: string;
  agentName: string;
  agentType: string;
}

export default function AgentAnalyticsTab({
  agentId,
  agentName,
  agentType,
}: AgentAnalyticsTabProps) {
  const [timeRange, setTimeRange] = useState("7days");
  const [selectedChannel, setSelectedChannel] = useState("all");

  // Mock data specific to the agent
  const getAgentAnalyticsData = () => {
    // Different data based on agent type
    const baseData = {
      manual: {
        conversations: 342,
        avgResponseTime: "1.2s",
        successRate: 94.5,
        sentiment: 87,
        satisfaction: 4.7,
        peakHours: "2-4 PM",
        topicsData: [
          {
            id: 0,
            label: "Product Inquiries",
            value: 35,
            color: "#006489",
          },
          {
            id: 1,
            label: "Support Requests",
            value: 28,
            color: "#10b981",
          },
          {
            id: 2,
            label: "Order Status",
            value: 22,
            color: "#f59e0b",
          },
          {
            id: 3,
            label: "General Info",
            value: 15,
            color: "#8b5cf6",
          },
        ],
        insights: [
          "Peak activity during business hours (2-4 PM)",
          "High success rate for product inquiries (98%)",
          "Average conversation length: 3.2 minutes",
          "Customer satisfaction increased by 8% this week",
          "Most common inquiry: Product specifications",
        ],
        recommendations: [
          "Add more product FAQ responses to reduce response time",
          "Consider automated responses for common inquiries",
          "Expand knowledge base with recent product updates",
          "Implement quick reply buttons for faster interactions",
        ],
      },
      menu: {
        conversations: 156,
        avgResponseTime: "0.8s",
        successRate: 97.2,
        sentiment: 91,
        satisfaction: 4.9,
        peakHours: "12-2 PM",
        topicsData: [
          {
            id: 0,
            label: "Menu Navigation",
            value: 45,
            color: "#006489",
          },
          {
            id: 1,
            label: "Service Selection",
            value: 30,
            color: "#10b981",
          },
          {
            id: 2,
            label: "Information Requests",
            value: 15,
            color: "#f59e0b",
          },
          {
            id: 3,
            label: "Contact Info",
            value: 10,
            color: "#8b5cf6",
          },
        ],
        insights: [
          "Menu-driven conversations are highly efficient",
          "Users prefer structured navigation (89%)",
          "Low abandonment rate during menu selection",
          "Quick resolution for service requests",
          "High user satisfaction with menu clarity",
        ],
        recommendations: [
          "Add more menu options for edge cases",
          "Implement breadcrumb navigation for complex menus",
          "Consider dynamic menu based on user history",
          "Add voice menu option for accessibility",
        ],
      },
      websiteScraping: {
        conversations: 289,
        avgResponseTime: "2.1s",
        successRate: 92.8,
        sentiment: 84,
        satisfaction: 4.5,
        peakHours: "3-5 PM",
        topicsData: [
          {
            id: 0,
            label: "Website Content",
            value: 40,
            color: "#006489",
          },
          {
            id: 1,
            label: "Page Information",
            value: 25,
            color: "#10b981",
          },
          {
            id: 2,
            label: "Navigation Help",
            value: 20,
            color: "#f59e0b",
          },
          {
            id: 3,
            label: "Technical Issues",
            value: 15,
            color: "#8b5cf6",
          },
        ],
        insights: [
          "Website content queries are most common",
          "Users need help finding specific information",
          "Response time varies based on content complexity",
          "High success rate for page-specific questions",
          "Some outdated content detected in responses",
        ],
        recommendations: [
          "Update website scraping schedule to daily",
          "Improve content categorization for faster retrieval",
          "Add fallback responses for missing content",
          "Implement content freshness indicators",
        ],
      },
      knowledge: {
        conversations: 198,
        avgResponseTime: "1.8s",
        successRate: 96.1,
        sentiment: 89,
        satisfaction: 4.8,
        peakHours: "1-3 PM",
        topicsData: [
          {
            id: 0,
            label: "Knowledge Base",
            value: 50,
            color: "#006489",
          },
          {
            id: 1,
            label: "Document Search",
            value: 25,
            color: "#10b981",
          },
          {
            id: 2,
            label: "Detailed Queries",
            value: 15,
            color: "#f59e0b",
          },
          {
            id: 3,
            label: "Clarifications",
            value: 10,
            color: "#8b5cf6",
          },
        ],
        insights: [
          "Knowledge base provides comprehensive answers",
          "Document-based responses are highly accurate",
          "Users appreciate detailed explanations",
          "Low follow-up question rate indicates satisfaction",
          "Knowledge base covers 94% of common queries",
        ],
        recommendations: [
          "Add more documents to knowledge base",
          "Implement semantic search for better accuracy",
          "Create summary responses for long documents",
          "Add document versioning for updated content",
        ],
      },
    };

    return (
      baseData[agentType as keyof typeof baseData] ||
      baseData.manual
    );
  };

  const agentData = getAgentAnalyticsData();

  const getOverviewCards = () => [
    {
      title: "Persona Name",
      value: agentName,
      icon: Bot,
      borderColor: "#e1f5fe",
      shadowColors: [
        "rgba(0,100,137,0.15)",
        "rgba(0,100,137,0.08)",
      ],
      gradientColors: [
        "var(--brand-primary)",
        "var(--brand-primary-dark)",
      ],
      subtitle:
        agentType.charAt(0).toUpperCase() +
        agentType.slice(1) +
        " Agent",
    },
    {
      title: "Conversations",
      value: agentData.conversations.toLocaleString(),
      icon: MessageCircle,
      borderColor: "#d1fae5",
      shadowColors: [
        "rgba(16,185,129,0.15)",
        "rgba(16,185,129,0.08)",
      ],
      gradientColors: ["var(--brand-accent)", "#059669"],
      subtitle: "Total Conversations",
    },
    {
      title: "Avg Response Time",
      value: agentData.avgResponseTime,
      icon: Zap,
      borderColor: "#fce7f3",
      shadowColors: [
        "rgba(236,72,153,0.15)",
        "rgba(236,72,153,0.08)",
      ],
      gradientColors: ["var(--chart-5)", "#db2777"],
      subtitle: "Average Response",
    },
    {
      title: "Filter Period",
      value:
        timeRange === "7days"
          ? "Last 7 Days"
          : timeRange === "30days"
            ? "Last 30 Days"
            : timeRange === "24h"
              ? "Last 24 Hours"
              : "Custom Range",
      icon: Calendar,
      borderColor: "#dcfce7",
      shadowColors: [
        "rgba(34,197,94,0.15)",
        "rgba(34,197,94,0.08)",
      ],
      gradientColors: ["#22c55e", "#16a34a"],
      subtitle: "Active Period",
    },
    {
      title: "Sentiment",
      value: `${agentData.sentiment}%`,
      icon: Smile,
      borderColor: "#fef3c7",
      shadowColors: [
        "rgba(245,158,11,0.15)",
        "rgba(245,158,11,0.08)",
      ],
      gradientColors: ["var(--chart-3)", "#d97706"],
      subtitle: "Positive Sentiment",
    },
    {
      title: "Success Rate",
      value: `${agentData.successRate}%`,
      icon: CheckCircle2,
      borderColor: "#ede9fe",
      shadowColors: [
        "rgba(139,92,246,0.15)",
        "rgba(139,92,246,0.08)",
      ],
      gradientColors: ["var(--chart-4)", "#7c3aed"],
      subtitle: "Resolution Success",
    },
  ];

  const OverviewCard = ({
    data,
    index,
  }: {
    data: any;
    index: number;
  }) => {
    const IconComponent = data.icon;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="relative bg-background rounded-2xl border-2 hover:shadow-xl transition-all duration-300 p-6 group overflow-hidden"
        style={{
          borderColor: data.borderColor,
          boxShadow: `0px 4px 16px 0px ${data.shadowColors[0]}, 0px 1px 4px 0px ${data.shadowColors[1]}`,
        }}
      >
        {/* Icon with gradient background - Top Right */}
        <div className="absolute top-6 right-6 w-15 h-15 rounded-2xl flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 rounded-2xl"
            style={{
              background: `linear-gradient(to bottom right, ${data.gradientColors[0]}, ${data.gradientColors[1]})`,
            }}
          />
          <div className="rounded p-1 flex items-center justify-center relative z-10">
            <IconComponent
              size={30}
              style={{ color: data.gradientColors[0] }}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-brand-neutral-dark font-medium text-sm tracking-wide mb-3">
            {data.title}
          </h3>
          <div className="mb-2">
            <div className="text-3xl font-bold text-brand-neutral-dark leading-none mb-1 group-hover:scale-105 transition-transform duration-300">
              {data.value}
            </div>
            <p className="text-xs text-brand-neutral">
              {data.subtitle}
            </p>
          </div>
        </div>
      </motion.div>
    );
  };

  const FilterSection = () => (
    <Card className="mb-8 border-brand-primary/20 bg-gradient-to-r from-brand-secondary/50 to-background">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-brand-primary" />
            <h3 className="font-semibold text-brand-neutral-dark">
              Analytics Filters
            </h3>
          </div>
          <Badge
            variant="secondary"
            className="bg-brand-primary/10 text-brand-primary text-xs"
          >
            Active on Overview & Topics
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-neutral-dark">
              Time Range
            </label>
            <Select
              value={timeRange}
              onValueChange={setTimeRange}
            >
              <SelectTrigger className="bg-background border-border/50 hover:border-brand-primary/30 h-11 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                <SelectValue placeholder="Select time range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">
                  Last 24 Hours
                </SelectItem>
                <SelectItem value="7days">
                  Last 7 Days
                </SelectItem>
                <SelectItem value="30days">
                  Last 30 Days
                </SelectItem>
                <SelectItem value="custom">
                  Custom Range
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-neutral-dark">
              Channel
            </label>
            <Select
              value={selectedChannel}
              onValueChange={setSelectedChannel}
            >
              <SelectTrigger className="bg-background border-border/50 hover:border-brand-primary/30 h-11 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                <SelectValue placeholder="Select channel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  All Channels
                </SelectItem>
                <SelectItem value="whatsapp">
                  WhatsApp
                </SelectItem>
                <SelectItem value="webchat">
                  Web Chat
                </SelectItem>
                <SelectItem value="messenger">
                  Messenger
                </SelectItem>
                <SelectItem value="instagram">
                  Instagram
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const AgentOverview = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <Bot className="w-6 h-6 text-brand-primary" />
          <h2 className="text-2xl font-bold text-brand-neutral-dark">
            {agentName} Analytics
          </h2>
        </div>
        <Badge
          variant="secondary"
          className="bg-brand-accent/10 text-brand-accent"
        >
          Real-time Data
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {getOverviewCards().map((card, index) => (
          <OverviewCard key={index} data={card} index={index} />
        ))}
      </div>
    </motion.div>
  );

  const ConversationTopics = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mb-8"
    >
      <Card className="border-0 shadow-lg bg-gradient-to-br from-background to-brand-secondary/30">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-brand-primary" />
              <CardTitle className="text-brand-neutral-dark">
                Conversation Topics
              </CardTitle>
            </div>
            <Badge
              variant="secondary"
              className="bg-brand-primary/10 text-brand-primary"
            >
              By Percentage
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Pie Chart */}
            <div className="flex justify-center">
              <div className="h-80 flex items-center justify-center">
                <PieChart
                  series={[
                    {
                      data: agentData.topicsData,
                      innerRadius: 40,
                      outerRadius: 120,
                      paddingAngle: 3,
                      cornerRadius: 8,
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
            </div>

            {/* Legend */}
            <div className="space-y-4">
              {agentData.topicsData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-background rounded-lg border border-border/30 hover:border-brand-primary/20 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="font-medium text-brand-neutral-dark">
                      {item.label}
                    </span>
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-brand-primary/10 text-brand-primary"
                  >
                    {item.value}%
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const ConsumerBehavior = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mb-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-brand-accent to-emerald-600 p-2 rounded-xl">
            <Users className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-brand-neutral-dark">
            Consumer Behavior
          </h2>
        </div>
        <Badge
          variant="secondary"
          className="bg-brand-accent/10 text-brand-accent"
        >
          AI Insights
        </Badge>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-background rounded-xl p-6 border border-border/50 hover:shadow-md transition-all duration-300 group hover:border-brand-primary/20 relative overflow-hidden"
      >
        {/* Subtle colored left border */}
        <div className="absolute left-0 top-0 w-1 h-full rounded-l-xl bg-gradient-to-b from-brand-accent to-emerald-600" />

        {/* Subtle background accent */}
        <div className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-5 bg-brand-accent -translate-y-10 translate-x-10" />

        <div className="relative z-10">
          {/* Icon and title */}
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-brand-accent/10 to-emerald-600/10 text-brand-accent rounded-xl p-2 border border-brand-accent/20 group-hover:scale-105 transition-transform duration-300">
              <Activity className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-brand-neutral-dark">
              Behavioral Insights
            </h4>
            <Badge
              variant="secondary"
              className="bg-brand-accent/10 text-brand-accent text-xs ml-auto"
            >
              {agentData.insights.length} Items
            </Badge>
          </div>

          {/* Dynamic list content */}
          <ul className="space-y-3">
            {agentData.insights.map((insight, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-start gap-3 text-brand-neutral-dark"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2.5 flex-shrink-0" />
                <span className="leading-relaxed">
                  {insight}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );

  const OptimizationSuggestions = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-2 rounded-xl">
            <Lightbulb className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-brand-neutral-dark">
            Optimization Suggestions
          </h2>
        </div>
        <Badge
          variant="secondary"
          className="bg-gradient-to-r from-amber-500/10 to-orange-600/10 text-amber-600 border border-amber-500/20"
        >
          AI Powered
        </Badge>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7 }}
        className="bg-background rounded-xl p-6 border border-border/50 hover:shadow-md transition-all duration-300 group hover:border-brand-primary/20 relative overflow-hidden"
      >
        {/* Subtle colored left border */}
        <div className="absolute left-0 top-0 w-1 h-full rounded-l-xl bg-gradient-to-b from-amber-500 to-orange-600" />

        {/* Subtle background accent */}
        <div className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-5 bg-amber-500 -translate-y-10 translate-x-10" />

        <div className="relative z-10">
          {/* Icon and title */}
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-amber-500/10 to-orange-600/10 text-amber-600 rounded-xl p-2 border border-amber-500/20 group-hover:scale-105 transition-transform duration-300">
              <Target className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-brand-neutral-dark">
              Recommended Actions
            </h4>
            <Badge
              variant="secondary"
              className="bg-amber-500/10 text-amber-600 text-xs ml-auto"
            >
              {agentData.recommendations.length} Items
            </Badge>
          </div>

          {/* Dynamic list content with dots */}
          <ul className="space-y-3">
            {agentData.recommendations.map(
              (recommendation, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-start gap-3 text-brand-neutral-dark"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2.5 flex-shrink-0" />
                  <span className="leading-relaxed">
                    {recommendation}
                  </span>
                </motion.li>
              ),
            )}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-brand-neutral-dark mb-2">
              Agent Analytics
            </h1>
            <p className="text-brand-neutral">
              Performance insights and metrics for {agentName}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-accent" />
            <Badge
              variant="secondary"
              className="bg-brand-accent/10 text-brand-accent"
            >
              Live Data
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <FilterSection />

      {/* Agent Overview */}
      <AgentOverview />

      {/* Conversation Topics */}
      <ConversationTopics />

      {/* Consumer Behavior */}
      <ConsumerBehavior />

      {/* Optimization Suggestions */}
      <OptimizationSuggestions />
    </div>
  );
}