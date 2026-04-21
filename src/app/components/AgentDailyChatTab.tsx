import React, { useState } from "react";
import { Card } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  MoreHorizontal, 
  MessageSquare, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye, 
  TrendingUp,
  Users,
  Timer,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Filter
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine
} from "recharts";

export default function AgentDailyChatTab() {
  const [selectedDate, setSelectedDate] = useState("2025-09-12");
  const [statusFilter, setStatusFilter] = useState("all");
  const [chartType, setChartType] = useState("line");
  const [selectedAgents, setSelectedAgents] = useState<string[]>(["gibson1", "dasun1", "sarah.k"]);
  const [selectedHour, setSelectedHour] = useState<number | null>(null);
  const [showDetailedHistory, setShowDetailedHistory] = useState(false);
  const [viewMode, setViewMode] = useState("24h"); // "24h" or "business"

  // Agent hourly acceptance data - replace with real data
  const agentHourlyData = [
    { hour: 0, gibson1: 2, "dasun1": 1, "sarah.k": 0 },
    { hour: 1, gibson1: 1, "dasun1": 0, "sarah.k": 1 },
    { hour: 2, gibson1: 0, "dasun1": 1, "sarah.k": 0 },
    { hour: 3, gibson1: 1, "dasun1": 0, "sarah.k": 0 },
    { hour: 4, gibson1: 0, "dasun1": 2, "sarah.k": 1 },
    { hour: 5, gibson1: 3, "dasun1": 1, "sarah.k": 0 },
    { hour: 6, gibson1: 4, "dasun1": 2, "sarah.k": 2 },
    { hour: 7, gibson1: 6, "dasun1": 4, "sarah.k": 3 },
    { hour: 8, gibson1: 8, "dasun1": 6, "sarah.k": 5 },
    { hour: 9, gibson1: 12, "dasun1": 8, "sarah.k": 7 }, // Business hours start
    { hour: 10, gibson1: 15, "dasun1": 12, "sarah.k": 10 },
    { hour: 11, gibson1: 18, "dasun1": 14, "sarah.k": 12 },
    { hour: 12, gibson1: 20, "dasun1": 16, "sarah.k": 14 },
    { hour: 13, gibson1: 16, "dasun1": 18, "sarah.k": 15 },
    { hour: 14, gibson1: 22, "dasun1": 15, "sarah.k": 13 },
    { hour: 15, gibson1: 19, "dasun1": 20, "sarah.k": 16 },
    { hour: 16, gibson1: 17, "dasun1": 14, "sarah.k": 12 },
    { hour: 17, gibson1: 14, "dasun1": 11, "sarah.k": 9 }, // Business hours end
    { hour: 18, gibson1: 8, "dasun1": 6, "sarah.k": 4 },
    { hour: 19, gibson1: 5, "dasun1": 4, "sarah.k": 2 },
    { hour: 20, gibson1: 3, "dasun1": 2, "sarah.k": 1 },
    { hour: 21, gibson1: 2, "dasun1": 1, "sarah.k": 1 },
    { hour: 22, gibson1: 1, "dasun1": 0, "sarah.k": 0 },
    { hour: 23, gibson1: 0, "dasun1": 1, "sarah.k": 0 },
  ];

  // Agent colors from brand palette
  const agentColors = {
    gibson1: "var(--chart-1)", // Primary blue
    "dasun1": "var(--chart-2)", // Accent green  
    "sarah.k": "var(--chart-3)", // Orange
  };

  // Mock detailed chat data - replace with real data
  const dailyChats = [
    {
      id: "chat_001",
      customerName: "John Doe",
      customerEmail: "john.doe@example.com",
      agentName: "gibson1",
      startTime: "09:15 AM",
      endTime: "09:28 AM",
      duration: "13m 25s",
      status: "completed",
      priority: "high",
      subject: "Product inquiry",
      lastMessage: "Thank you for your help!",
      tags: ["product", "inquiry"],
      satisfaction: 5,
    },
    {
      id: "chat_002",
      customerName: "Jane Smith",
      customerEmail: "jane.smith@example.com",
      agentName: "dasun1",
      startTime: "10:30 AM",
      endTime: "10:45 AM",
      duration: "15m 12s",
      status: "completed",
      priority: "medium",
      subject: "Billing question",
      lastMessage: "Issue resolved successfully",
      tags: ["billing", "support"],
      satisfaction: 4,
    },
    {
      id: "chat_003",
      customerName: "Mike Johnson",
      customerEmail: "mike.j@example.com",
      agentName: "gibson1",
      startTime: "02:15 PM",
      endTime: "-",
      duration: "25m",
      status: "active",
      priority: "high",
      subject: "Technical support",
      lastMessage: "Let me check that for you...",
      tags: ["technical", "urgent"],
      satisfaction: null,
    },
    {
      id: "chat_004",
      customerName: "Sarah Wilson",
      customerEmail: "sarah.w@example.com",
      agentName: "sarah.k",
      startTime: "11:20 AM",
      endTime: "-",
      duration: "-",
      status: "missed",
      priority: "low",
      subject: "General inquiry",
      lastMessage: "Waiting for agent response",
      tags: ["general"],
      satisfaction: null,
    },
    {
      id: "chat_005",
      customerName: "Alex Chen",
      customerEmail: "alex.chen@example.com",
      agentName: "dasun1",
      startTime: "08:45 AM",
      endTime: "09:02 AM",
      duration: "17m 35s",
      status: "completed",
      priority: "medium",
      subject: "Account setup",
      lastMessage: "Perfect, everything is working now!",
      tags: ["account", "setup"],
      satisfaction: 5,
    },
    {
      id: "chat_006",
      customerName: "Maria Garcia",
      customerEmail: "maria.garcia@example.com",
      agentName: "gibson1",
      startTime: "01:30 PM",
      endTime: "01:42 PM",
      duration: "12m 18s",
      status: "completed",
      priority: "high",
      subject: "Urgent refund request",
      lastMessage: "Refund has been processed successfully",
      tags: ["refund", "urgent"],
      satisfaction: 4,
    },
    {
      id: "chat_007",
      customerName: "David Kim",
      customerEmail: "david.kim@example.com",
      agentName: "sarah.k",
      startTime: "03:45 PM",
      endTime: "-",
      duration: "-",
      status: "rejected",
      priority: "low",
      subject: "Product availability",
      lastMessage: "Customer inquiry about product stock",
      tags: ["product", "availability"],
      satisfaction: null,
    },
    {
      id: "chat_008",
      customerName: "Emma Thompson",
      customerEmail: "emma.t@example.com",
      agentName: "dasun1",
      startTime: "12:15 PM",
      endTime: "12:28 PM",
      duration: "13m 45s",
      status: "completed",
      priority: "medium",
      subject: "Order tracking",
      lastMessage: "Order status updated successfully",
      tags: ["order", "tracking"],
      satisfaction: 4,
    },
    {
      id: "chat_009",
      customerName: "Robert Brown",
      customerEmail: "robert.b@example.com",
      agentName: "gibson1",
      startTime: "04:20 PM",
      endTime: "-",
      duration: "-",
      status: "missed",
      priority: "medium",
      subject: "Technical issue",
      lastMessage: "Customer reporting login problems",
      tags: ["technical", "login"],
      satisfaction: null,
    },
    {
      id: "chat_010",
      customerName: "Lisa Wang",
      customerEmail: "lisa.wang@example.com",
      agentName: "dasun1",
      startTime: "07:30 AM",
      endTime: "07:48 AM",
      duration: "18m 22s",
      status: "completed",
      priority: "high",
      subject: "Payment issue",
      lastMessage: "Payment processed successfully, thank you!",
      tags: ["payment", "billing"],
      satisfaction: 5,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 hover:bg-green-200";
      case "active":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200";
      case "missed":
        return "bg-red-100 text-red-800 hover:bg-red-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "active":
        return <MessageSquare className="w-4 h-4" />;
      case "missed":
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const renderSatisfactionStars = (rating: number | null) => {
    if (rating === null) return <span className="text-xs text-brand-neutral-light">N/A</span>;
    
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`text-sm ${
              star <= rating ? "text-yellow-400" : "text-gray-300"
            }`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  const filteredChats = dailyChats.filter(chat => {
    if (statusFilter === "all") return true;
    return chat.status === statusFilter;
  });

  const statusCounts = {
    all: dailyChats.length,
    completed: dailyChats.filter(c => c.status === "completed").length,
    active: dailyChats.filter(c => c.status === "active").length,
    missed: dailyChats.filter(c => c.status === "missed").length,
  };

  // Calculate metrics from hourly data
  const calculateMetrics = () => {
    const totalAccepted = agentHourlyData.reduce((acc, hour) => {
      return acc + selectedAgents.reduce((agentAcc, agent) => {
        return agentAcc + (hour[agent] || 0);
      }, 0);
    }, 0);

    const peakHour = agentHourlyData.reduce((peak, hour) => {
      const hourTotal = selectedAgents.reduce((sum, agent) => sum + (hour[agent] || 0), 0);
      const peakTotal = selectedAgents.reduce((sum, agent) => sum + (peak[agent] || 0), 0);
      return hourTotal > peakTotal ? hour : peak;
    });

    const businessHoursTotal = agentHourlyData
      .filter(hour => hour.hour >= 9 && hour.hour <= 17)
      .reduce((acc, hour) => {
        return acc + selectedAgents.reduce((agentAcc, agent) => {
          return agentAcc + (hour[agent] || 0);
        }, 0);
      }, 0);

    const avgPerHour = Math.round(totalAccepted / 24);

    return {
      totalAccepted,
      peakHour: peakHour.hour,
      peakHourCount: selectedAgents.reduce((sum, agent) => sum + (peakHour[agent] || 0), 0),
      businessHoursTotal,
      afterHoursTotal: totalAccepted - businessHoursTotal,
      avgPerHour,
      activeAgents: selectedAgents.length
    };
  };

  const metrics = calculateMetrics();

  // Filter data based on view mode
  const filteredHourlyData = viewMode === "business" 
    ? agentHourlyData.filter(hour => hour.hour >= 9 && hour.hour <= 17)
    : agentHourlyData;

  // Handle chart click to filter detailed view
  const handleChartClick = (data: any) => {
    if (data && data.activeLabel !== undefined) {
      const hour = parseInt(data.activeLabel);
      setSelectedHour(selectedHour === hour ? null : hour);
      setShowDetailedHistory(true);
    }
  };

  // Filter detailed chats by selected hour
  const filteredDetailedChats = selectedHour !== null 
    ? dailyChats.filter(chat => {
        const chatHour = parseInt(chat.startTime.split(':')[0]);
        const adjustedHour = chat.startTime.includes('PM') && chatHour !== 12 
          ? chatHour + 12 
          : chat.startTime.includes('AM') && chatHour === 12 
          ? 0 
          : chatHour;
        return adjustedHour === selectedHour;
      })
    : filteredChats;

  // Format hour for display
  const formatHour = (hour: number) => {
    if (hour === 0) return "12 AM";
    if (hour === 12) return "12 PM";
    if (hour < 12) return `${hour} AM`;
    return `${hour - 12} PM`;
  };

  // Toggle agent visibility
  const toggleAgent = (agent: string) => {
    setSelectedAgents(prev => 
      prev.includes(agent) 
        ? prev.filter(a => a !== agent)
        : [...prev, agent]
    );
  };

  // Custom tooltip for chart
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-brand-neutral-dark">
            {formatHour(label)}
          </p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center space-x-2 mt-1">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm text-brand-neutral">
                {entry.dataKey}: {entry.value} chats
              </span>
            </div>
          ))}
          <p className="text-xs text-brand-neutral-light mt-2">
            Click to view details
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h3 className="text-xl font-semibold text-brand-neutral-dark">
            Agent Chat Analytics
          </h3>
          <p className="text-brand-neutral text-sm mt-1">
            Real-time visualization of agent chat acceptance patterns and performance metrics
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-brand-neutral-dark">Date:</label>
            <Select value={selectedDate} onValueChange={setSelectedDate}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025-09-12">Sep 12, 2025</SelectItem>
                <SelectItem value="2025-09-11">Sep 11, 2025</SelectItem>
                <SelectItem value="2025-09-10">Sep 10, 2025</SelectItem>
                <SelectItem value="2025-09-09">Sep 09, 2025</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-brand-neutral-dark">View:</label>
            <Select value={viewMode} onValueChange={setViewMode}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">24 Hours</SelectItem>
                <SelectItem value="business">Business Hours</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Quick Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <p className="text-sm text-brand-neutral">Total Accepted</p>
              <p className="text-xl font-semibold text-brand-neutral-dark">{metrics.totalAccepted}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-brand-accent/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-brand-accent" />
            </div>
            <div>
              <p className="text-sm text-brand-neutral">Peak Hour</p>
              <p className="text-xl font-semibold text-brand-neutral-dark">
                {formatHour(metrics.peakHour)} ({metrics.peakHourCount})
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-brand-neutral">Active Agents</p>
              <p className="text-xl font-semibold text-brand-neutral-dark">{metrics.activeAgents}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <Timer className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-brand-neutral">Avg/Hour</p>
              <p className="text-xl font-semibold text-brand-neutral-dark">{metrics.avgPerHour}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Chart Section */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 mb-6">
          <div>
            <h4 className="text-lg font-semibold text-brand-neutral-dark">
              Hourly Chat Acceptance Patterns
            </h4>
            <p className="text-sm text-brand-neutral mt-1">
              {selectedHour !== null 
                ? `Viewing details for ${formatHour(selectedHour)}` 
                : "Click on any hour to view detailed chat history"
              }
              {viewMode === "business" && " • Business hours only (9 AM - 6 PM)"}
            </p>
          </div>

          {/* Agent Legend/Filter */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-brand-neutral-dark">Agents:</span>
              {Object.keys(agentColors).map(agent => (
                <Button
                  key={agent}
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleAgent(agent)}
                  className={`h-8 px-3 ${
                    selectedAgents.includes(agent)
                      ? "bg-brand-primary/10 text-brand-primary"
                      : "text-brand-neutral-light"
                  }`}
                >
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: selectedAgents.includes(agent) ? agentColors[agent] : "#e2e8f0" }}
                  />
                  {agent}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={filteredHourlyData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              onClick={handleChartClick}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis 
                dataKey="hour" 
                stroke="var(--brand-neutral)"
                fontSize={12}
                tickFormatter={formatHour}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="var(--brand-neutral)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              
              {/* Business hours highlight */}
              {viewMode === "24h" && (
                <>
                  <ReferenceLine x={9} stroke="var(--brand-neutral-light)" strokeDasharray="2 2" />
                  <ReferenceLine x={17} stroke="var(--brand-neutral-light)" strokeDasharray="2 2" />
                </>
              )}
              
              {/* Agent lines */}
              {selectedAgents.map(agent => (
                <Line
                  key={agent}
                  type="monotone"
                  dataKey={agent}
                  stroke={agentColors[agent]}
                  strokeWidth={3}
                  dot={{ fill: agentColors[agent], strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: agentColors[agent] }}
                  connectNulls={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Business hours indicator */}
        {viewMode === "24h" && (
          <div className="flex items-center justify-center mt-4 space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-1 bg-brand-neutral-light rounded" />
              <span className="text-xs text-brand-neutral">Business Hours (9 AM - 6 PM)</span>
            </div>
            <div className="text-xs text-brand-neutral">
              Business: {metrics.businessHoursTotal} | After Hours: {metrics.afterHoursTotal}
            </div>
          </div>
        )}
      </Card>

      {/* Detailed Chat History - Collapsible */}
      <Card className="overflow-hidden">
        <div className="p-4 bg-brand-secondary/50">
          <Button
            variant="ghost"
            onClick={() => setShowDetailedHistory(!showDetailedHistory)}
            className="w-full flex items-center justify-between p-4 hover:bg-background/50"
          >
            <div className="flex items-center space-x-3">
              <BarChart3 className="w-5 h-5 text-brand-primary" />
              <div className="text-left">
                <h4 className="font-semibold text-brand-neutral-dark">
                  Detailed Chat History
                </h4>
                <p className="text-sm text-brand-neutral">
                  {selectedHour !== null 
                    ? `${filteredDetailedChats.length} chats at ${formatHour(selectedHour)}`
                    : `${filteredChats.length} total chats for ${selectedDate}`
                  }
                </p>
              </div>
            </div>
            {showDetailedHistory ? (
              <ChevronUp className="w-5 h-5 text-brand-neutral" />
            ) : (
              <ChevronDown className="w-5 h-5 text-brand-neutral" />
            )}
          </Button>
        </div>

        {showDetailedHistory && (
          <div className="p-6 pt-0">
            {/* Status Filter Tabs */}
            <div className="flex items-center space-x-2 border-b border-border pb-4 mb-6">
              {[
                { key: "all", label: "All Chats", count: filteredDetailedChats.length },
                { key: "completed", label: "Completed", count: filteredDetailedChats.filter(c => c.status === "completed").length },
                { key: "active", label: "Active", count: filteredDetailedChats.filter(c => c.status === "active").length },
                { key: "missed", label: "Missed", count: filteredDetailedChats.filter(c => c.status === "missed").length },
              ].map((filter) => (
                <Button
                  key={filter.key}
                  variant={statusFilter === filter.key ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setStatusFilter(filter.key)}
                  className={`relative ${
                    statusFilter === filter.key
                      ? "bg-brand-primary text-white hover:bg-brand-primary-dark"
                      : "text-brand-neutral hover:text-brand-primary hover:bg-brand-primary/5"
                  }`}
                >
                  {filter.label}
                  <Badge 
                    variant="secondary" 
                    className={`ml-2 ${
                      statusFilter === filter.key 
                        ? "bg-white/20 text-white" 
                        : "bg-brand-neutral/10 text-brand-neutral"
                    }`}
                  >
                    {filter.count}
                  </Badge>
                </Button>
              ))}
            </div>

            {/* Chat List */}
            <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-thin">
              {filteredDetailedChats.length === 0 ? (
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-brand-neutral-light/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="w-8 h-8 text-brand-neutral-light" />
                  </div>
                  <h4 className="text-lg font-medium text-brand-neutral-dark mb-2">
                    No chats found
                  </h4>
                  <p className="text-brand-neutral">
                    {selectedHour !== null 
                      ? `No chat interactions found for ${formatHour(selectedHour)}.`
                      : "No chat interactions match the selected filters for this date."
                    }
                  </p>
                </div>
              ) : (
                filteredDetailedChats.map((chat) => (
                  <Card key={chat.id} className="p-4 hover:shadow-md transition-all duration-200 border-0 bg-background/50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        {/* Compact Header Row */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <Avatar className="w-8 h-8">
                              <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${chat.customerName}`} />
                              <AvatarFallback className="bg-brand-primary/10 text-brand-primary text-xs">
                                {chat.customerName.split(' ').map(n => n[0]).join('').toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h5 className="font-medium text-brand-neutral-dark text-sm">
                                {chat.customerName}
                              </h5>
                              <p className="text-xs text-brand-neutral">{chat.subject}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Badge className={`${getStatusColor(chat.status)} text-xs`}>
                              {getStatusIcon(chat.status)}
                              <span className="ml-1 capitalize">{chat.status}</span>
                            </Badge>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                  <MoreHorizontal className="w-3 h-3" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <MessageSquare className="w-4 h-4 mr-2" />
                                  View Transcript
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>

                        {/* Compact Content Row */}
                        <div className="grid grid-cols-3 gap-4 text-xs">
                          <div>
                            <span className="text-brand-neutral">Agent:</span>
                            <span className="font-medium text-brand-neutral-dark ml-1">{chat.agentName}</span>
                          </div>
                          <div>
                            <span className="text-brand-neutral">Duration:</span>
                            <span className="font-medium text-brand-neutral-dark ml-1">{chat.duration}</span>
                          </div>
                          <div>
                            <span className="text-brand-neutral">Time:</span>
                            <span className="font-medium text-brand-neutral-dark ml-1">{chat.startTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>

            {/* Summary Footer for Detailed View */}
            {filteredDetailedChats.length > 0 && (
              <div className="mt-6 p-4 bg-brand-secondary/30 rounded-lg">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 text-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-1 sm:space-y-0 text-brand-neutral">
                    <span>
                      Showing: <span className="font-semibold text-brand-neutral-dark">{filteredDetailedChats.length}</span> chats
                    </span>
                    <span>
                      Avg Duration: <span className="font-semibold text-brand-neutral-dark">14m 18s</span>
                    </span>
                    <span>
                      Success Rate: <span className="font-semibold text-green-600">75%</span>
                    </span>
                  </div>
                  
                  <div className="text-brand-neutral-light text-xs">
                    Data refreshed at {new Date().toLocaleTimeString()}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      {selectedHour !== null && (
        <Card className="p-4 bg-brand-primary/5 border-brand-primary/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-brand-primary/20 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <h4 className="font-medium text-brand-neutral-dark">
                  Viewing {formatHour(selectedHour)} Details
                </h4>
                <p className="text-sm text-brand-neutral">
                  {filteredDetailedChats.length} chat interactions during this hour
                </p>
              </div>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedHour(null);
                setShowDetailedHistory(false);
              }}
              className="text-brand-primary border-brand-primary/30 hover:bg-brand-primary/10"
            >
              Clear Filter
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}