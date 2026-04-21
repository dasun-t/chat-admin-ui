import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { motion } from "motion/react";
import { 
  Building2, 
  Calendar, 
  MessageCircle, 
  ThumbsUp, 
  CheckCircle2,
  TrendingUp,
  Users,
  Bot,
  Smartphone,
  Clock,
  Star,
  BarChart3,
  Target,
  Lightbulb,
  Activity,
  Filter,
  Globe,
  Instagram,
  MessageSquare,
  Zap,
  ShoppingCart,
  Heart,
  AlertTriangle,
  Award,
  Sparkles,
  TrendingDown
} from "lucide-react";

export default function AnalyticsTab() {
  const [timeRange, setTimeRange] = useState("7days");
  const [selectedPersona, setSelectedPersona] = useState("all");
  const [selectedChannel, setSelectedChannel] = useState("all");
  const [selectedSegment, setSelectedSegment] = useState("all");

  // Enhanced mock data with persona profiles and channels (from MyChatbotsPage structure)
  const mockData = {
    enterprise: {
      name: "King's Bakery",
      totalConversations: 1247,
      positiveRate: 85,
      successRate: 98.2,
      activePersonas: 3
    },
    personas: [
      { 
        name: "Bakery Bot", 
        percentage: 85, 
        conversations: 561, 
        color: "#006489", 
        trend: "+12%",
        image: "https://images.unsplash.com/photo-1615843423179-bea071facf96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhdmF0YXIlMjByb2JvdHxlbnwxfHx8fDE3NTYyMDMyNzd8MA&ixlib=rb-4.1.0&q=80&w=400",
        channels: { whatsapp: true, web: true, messenger: true, instagram: false }
      },
      { 
        name: "Customer Service", 
        percentage: 72, 
        conversations: 437, 
        color: "#10b981", 
        trend: "+8%",
        image: "https://images.unsplash.com/photo-1593377202145-c5e97fd065f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyb2JvdCUyMGFzc2lzdGFudCUyMEFJfGVufDF8fHx8MTc1NjIwMzI4MHww&ixlib=rb-4.1.0&q=80&w=400",
        channels: { whatsapp: true, web: false, messenger: true, instagram: true }
      },
      { 
        name: "Sales Assistant", 
        percentage: 68, 
        conversations: 249, 
        color: "#f59e0b", 
        trend: "+5%",
        image: "https://images.unsplash.com/photo-1751448582395-27fc57293f1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGF0Ym90JTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTYyMDMyODR8MA&ixlib=rb-4.1.0&q=80&w=400",
        channels: { whatsapp: false, web: true, messenger: false, instagram: true }
      }
    ],
    // Dynamic insights from OpenAI - can be unordered list
    insights: [
      "Special orders trending +40% this week",
      "WhatsApp is preferred channel (65% of conversations)",
      "Customer satisfaction up 5% vs last week",
      "Peak hours: 2-4 PM daily",
      "Mobile app usage increased by 25%",
      "Average response time decreased to 2.3 minutes"
    ],
    // Dynamic recommendations from OpenAI - can be ordered list
    recommendations: [
      "Promote special order services more",
      "Expand custom design options", 
      "Optimize WhatsApp experience",
      "Add more staff during peak hours",
      "Implement automated responses for common queries",
      "Consider offering loyalty rewards program"
    ]
  };

  // Channel icon mapping
  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'whatsapp': return MessageCircle;
      case 'web': return Globe;
      case 'messenger': return MessageSquare;
      case 'instagram': return Instagram;
      default: return Globe;
    }
  };

  // Channel color mapping
  const getChannelColor = (channel: string) => {
    switch (channel) {
      case 'whatsapp': return 'bg-green-500';
      case 'web': return 'bg-blue-500';
      case 'messenger': return 'bg-purple-500';
      case 'instagram': return 'bg-pink-500';
      default: return 'bg-gray-500';
    }
  };

  // Simple Circular Progress Component
  const CircularProgress = ({ percentage, size = 60, strokeWidth = 6, color = "#006489" }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative inline-flex items-center justify-center">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-border"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold text-brand-neutral-dark">
            {percentage}%
          </span>
        </div>
      </div>
    );
  };

  const getOverviewCards = () => [
    {
      title: "Business",
      value: mockData.enterprise.name,
      icon: Building2,
      borderColor: "#e1f5fe",
      shadowColors: ["rgba(0,100,137,0.15)", "rgba(0,100,137,0.08)"],
      gradientColors: ["var(--brand-primary)", "var(--brand-primary-dark)"],
      subtitle: "Enterprise Account"
    },
    {
      title: "Conversations",
      value: mockData.enterprise.totalConversations.toLocaleString(),
      icon: MessageCircle,
      borderColor: "#d1fae5",
      shadowColors: ["rgba(16,185,129,0.15)", "rgba(16,185,129,0.08)"],
      gradientColors: ["var(--brand-accent)", "#059669"],
      subtitle: timeRange === "7days" ? "Last 7 Days" : "Last 30 Days"
    },
    {
      title: "Active Personas",
      value: mockData.enterprise.activePersonas.toString(),
      icon: Bot,
      borderColor: "#ede9fe",
      shadowColors: ["rgba(139,92,246,0.15)", "rgba(139,92,246,0.08)"],
      gradientColors: ["var(--chart-4)", "#7c3aed"],
      subtitle: "AI Assistants"
    },
    {
      title: "Period",
      value: timeRange === "7days" ? "Last 7 Days" : "Last 30 Days",
      icon: Calendar,
      borderColor: "#fef3c7",
      shadowColors: ["rgba(245,158,11,0.15)", "rgba(245,158,11,0.08)"],
      gradientColors: ["var(--chart-3)", "#d97706"],
      subtitle: "Analysis Period"
    },
    {
      title: "Sentiment",
      value: `${mockData.enterprise.positiveRate}% Positive`,
      icon: ThumbsUp,
      borderColor: "#dcfce7",
      shadowColors: ["rgba(34,197,94,0.15)", "rgba(34,197,94,0.08)"],
      gradientColors: ["#22c55e", "#16a34a"],
      subtitle: "Customer Feedback"
    },
    {
      title: "Success Rate",
      value: `${mockData.enterprise.successRate}%`,
      icon: CheckCircle2,
      borderColor: "#fce7f3",
      shadowColors: ["rgba(236,72,153,0.15)", "rgba(236,72,153,0.08)"],
      gradientColors: ["var(--chart-5)", "#db2777"],
      subtitle: "Resolution Rate"
    }
  ];

  const OverviewCard = ({ data, index }) => {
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
            <p className="text-xs text-brand-neutral">{data.subtitle}</p>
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
            <h3 className="font-semibold text-brand-neutral-dark">Analytics Filters</h3>
          </div>
          <Badge variant="secondary" className="bg-brand-primary/10 text-brand-primary text-xs">
            Active on Overview & Performance
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-neutral-dark">Time Range</label>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="bg-background border-border/50 hover:border-brand-primary/30 h-11 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                <SelectValue placeholder="Select time range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24 Hours</SelectItem>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-neutral-dark">Persona</label>
            <Select value={selectedPersona} onValueChange={setSelectedPersona}>
              <SelectTrigger className="bg-background border-border/50 hover:border-brand-primary/30 h-11 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                <SelectValue placeholder="Select persona" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Personas</SelectItem>
                <SelectItem value="bakery">Bakery Bot</SelectItem>
                <SelectItem value="customer">Customer Service</SelectItem>
                <SelectItem value="sales">Sales Assistant</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 sm:col-span-2 lg:col-span-1">
            <label className="text-sm font-medium text-brand-neutral-dark">Channel</label>
            <Select value={selectedChannel} onValueChange={setSelectedChannel}>
              <SelectTrigger className="bg-background border-border/50 hover:border-brand-primary/30 h-11 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                <SelectValue placeholder="Select channel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Channels</SelectItem>
                <SelectItem value="whatsapp">WhatsApp</SelectItem>
                <SelectItem value="sms">SMS</SelectItem>
                <SelectItem value="webchat">Web Chat</SelectItem>
                <SelectItem value="phone">Phone</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const EnterpriseOverview = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <Building2 className="w-6 h-6 text-brand-primary" />
          <h2 className="text-2xl font-bold text-brand-neutral-dark">Enterprise Overview</h2>
        </div>
        <Badge variant="secondary" className="bg-brand-accent/10 text-brand-accent">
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

  const PersonaPerformance = () => (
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
              <Bot className="w-6 h-6 text-brand-primary" />
              <CardTitle className="text-brand-neutral-dark">Persona Performance</CardTitle>
            </div>
            <Badge variant="secondary" className="bg-brand-primary/10 text-brand-primary">
              {mockData.personas.length} Active
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockData.personas.map((persona, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + (index * 0.1) }}
                className="bg-background rounded-xl p-6 border border-border/50 hover:shadow-md transition-all duration-300 group hover:border-brand-primary/20 relative"
              >
                {/* Persona Image - Top Left */}
                <div className="absolute top-4 left-4 w-12 h-12 rounded-full overflow-hidden border-2 border-background shadow-sm">
                  <img 
                    src={persona.image} 
                    alt={persona.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Trend Badge - Top Right */}
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-full">
                  <TrendingUp className="w-3 h-3 text-emerald-600" />
                  <span className="text-xs font-medium text-emerald-600">{persona.trend}</span>
                </div>

                {/* Main Content - Centered */}
                <div className="flex flex-col items-center pt-8 pb-4">
                  {/* Circular Progress - Center */}
                  <div className="mb-4">
                    <CircularProgress 
                      percentage={persona.percentage}
                      size={100}
                      strokeWidth={8}
                      color={persona.color}
                    />
                  </div>

                  {/* Persona Details */}
                  <div className="text-center mb-4">
                    <h4 className="font-semibold text-brand-neutral-dark mb-1">{persona.name}</h4>
                    <p className="text-sm text-brand-neutral">{persona.conversations} conversations</p>
                  </div>

                  {/* Channel Badges */}
                  <div className="flex items-center gap-1 flex-wrap justify-center">
                    {Object.entries(persona.channels).map(([channel, isActive]) => {
                      if (!isActive) return null;
                      const ChannelIcon = getChannelIcon(channel);
                      const channelColor = getChannelColor(channel);
                      
                      return (
                        <motion.div
                          key={channel}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.4 + (index * 0.1) }}
                          className={`${channelColor} text-white p-1.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 group-hover:scale-110`}
                          title={channel}
                        >
                          <ChannelIcon className="w-3 h-3" />
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const CustomerInsights = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mb-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-brand-accent to-emerald-600 p-2 rounded-xl">
            <Star className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-brand-neutral-dark">Customer Insights</h2>
        </div>
        <Badge variant="secondary" className="bg-brand-accent/10 text-brand-accent">
          AI Powered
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
              <BarChart3 className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-brand-neutral-dark">Key Insights</h4>
            <Badge variant="secondary" className="bg-brand-accent/10 text-brand-accent text-xs ml-auto">
              {mockData.insights.length} Items
            </Badge>
          </div>
          
          {/* Dynamic list content */}
          <ul className="space-y-3">
            {mockData.insights.map((insight, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + (index * 0.1) }}
                className="flex items-start gap-3 text-brand-neutral-dark"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2.5 flex-shrink-0" />
                <span className="leading-relaxed">{insight}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );

  const RecommendationsSection = () => (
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
          <h2 className="text-2xl font-bold text-brand-neutral-dark">AI Recommendations</h2>
        </div>
        <Badge variant="secondary" className="bg-gradient-to-r from-amber-500/10 to-orange-600/10 text-amber-600 border border-amber-500/20">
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
            <h4 className="font-semibold text-brand-neutral-dark">Recommended Actions</h4>
            <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 text-xs ml-auto">
              {mockData.recommendations.length} Items
            </Badge>
          </div>
          
          {/* Dynamic list content with dots */}
          <ul className="space-y-3">
            {mockData.recommendations.map((recommendation, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + (index * 0.1) }}
                className="flex items-start gap-3 text-brand-neutral-dark"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2.5 flex-shrink-0" />
                <span className="leading-relaxed">{recommendation}</span>
              </motion.li>
            ))}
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
              Enterprise Analytics
            </h1>
            <p className="text-brand-neutral">
              Enterprise-specific insights and performance metrics from OpenAI analytics
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-accent" />
            <Badge variant="secondary" className="bg-brand-accent/10 text-brand-accent">
              Live Data
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <FilterSection />

      {/* Enterprise Overview */}
      <EnterpriseOverview />

      {/* Persona Performance */}
      <PersonaPerformance />

      {/* Customer Insights */}
      <CustomerInsights />

      {/* Recommendations */}
      <RecommendationsSection />
    </div>
  );
}