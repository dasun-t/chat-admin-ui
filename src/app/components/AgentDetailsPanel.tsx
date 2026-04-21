import React, { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Separator } from "./ui/separator";
import { Progress } from "./ui/progress";
import { 
  User, 
  Mail, 
  Calendar as CalendarIcon, 
  Clock, 
  MessageSquare, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  TrendingUp,
  Star,
  Phone,
  MapPin,
  Activity
} from "lucide-react";
// Simple date formatting utility
const formatDate = (date: Date) => {
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: '2-digit', 
    year: 'numeric' 
  });
};

const formatDateShort = (date: Date) => {
  return date.toLocaleDateString('en-US', { 
    month: '2-digit', 
    day: '2-digit', 
    year: 'numeric' 
  });
};

interface AgentDetailsPanelProps {
  agent: any;
  isOpen: boolean;
  onClose: () => void;
}

export default function AgentDetailsPanel({ agent, isOpen, onClose }: AgentDetailsPanelProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [datePickerOpen, setDatePickerOpen] = useState(false);

  if (!agent) return null;

  // Mock chat history for the selected date
  const getChatHistoryForDate = (date: Date) => {
    const mockChats = [
      {
        id: "chat_001",
        sessionId: "7304cBaff-e0c7-43d4-9738-366bf87834b19",
        consumerId: "bharathcb.2032.4734.4ea1f.9d8bf738f3af",
        customerName: "Bharath Kumar",
        phone: "9876543210",
        email: "bharath.k@example.com",
        channel: "Web",
        timestamp: "9/12/2025, 11:42:22 AM",
        status: "rejected",
        responseTime: "N/A",
        reason: "Agent was busy with another customer",
        priority: "medium",
      },
      {
        id: "chat_002",
        sessionId: "8405dBcgg-f1d8-44e5-a849-477cg98945c20",
        consumerId: "anitha.sp.3143.5845.5fb2f.ae9cg849f4bg",
        customerName: "Anitha Priya",
        phone: "9123456789",
        email: "anitha.p@example.com",
        channel: "WhatsApp",
        timestamp: "9/12/2025, 10:15:33 AM",
        status: "accepted",
        responseTime: "4.2s",
        duration: "5m 30s",
        satisfaction: 5,
        priority: "high",
      },
      {
        id: "chat_003",
        sessionId: "9506eCdhh-g2e9-45f6-b95a-588dh00a56d31",
        consumerId: "rajesh.m.4254.6956.6gc3g.bf0dh95af5ch",
        customerName: "Rajesh Malhotra",
        phone: "9987654321",
        email: "rajesh.m@example.com",
        channel: "Mobile App",
        timestamp: "9/12/2025, 2:30:15 PM",
        status: "missed",
        responseTime: "N/A",
        reason: "Agent was offline",
        priority: "low",
      },
      {
        id: "chat_004",
        sessionId: "a617fDejj-h3fa-46g7-c06b-699ei11b67e42",
        consumerId: "sarah.w.5365.7067.7hd4h.cg1ei06bg6di",
        customerName: "Sarah Wilson",
        phone: "9765432109",
        email: "sarah.wilson@example.com",
        channel: "Web",
        timestamp: "9/12/2025, 9:15:44 AM",
        status: "accepted",
        responseTime: "3.8s",
        duration: "8m 15s",
        satisfaction: 4,
        priority: "medium",
      },
      {
        id: "chat_005",
        sessionId: "b728gEfkk-i4gb-47h8-d17c-700fj22c78f53",
        consumerId: "alex.c.6476.8178.8ie5i.dh2fj17ch7ej",
        customerName: "Alex Chen",
        phone: "9654321098",
        email: "alex.chen@example.com",
        channel: "Mobile App",
        timestamp: "9/12/2025, 1:45:12 PM",
        status: "accepted",
        responseTime: "5.1s",
        duration: "12m 45s",
        satisfaction: 5,
        priority: "high",
      },
      {
        id: "chat_006",
        sessionId: "c839hFgll-j5hc-48i9-e28d-811gk33d89g64",
        consumerId: "maria.g.7587.9289.9jf6j.ei3gk28dh8fk",
        customerName: "Maria Garcia",
        phone: "9543210987",
        email: "maria.garcia@example.com",
        channel: "WhatsApp",
        timestamp: "9/12/2025, 3:20:35 PM",
        status: "accepted",
        responseTime: "2.9s",
        duration: "6m 20s",
        satisfaction: 5,
        priority: "high",
      },
    ];

    return mockChats;
  };

  const chatHistory = getChatHistoryForDate(selectedDate);
  const acceptedChats = chatHistory.filter(chat => chat.status === "accepted");
  const rejectedChats = chatHistory.filter(chat => chat.status === "rejected");
  const missedChats = chatHistory.filter(chat => chat.status === "missed");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800 border-green-200";
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200";
      case "missed":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "accepted":
        return <CheckCircle className="w-4 h-4" />;
      case "rejected":
        return <XCircle className="w-4 h-4" />;
      case "missed":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <MessageSquare className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-50";
      case "medium":
        return "text-yellow-600 bg-yellow-50";
      case "low":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const renderSatisfactionStars = (rating: number | null) => {
    if (rating === null) return <span className="text-xs text-brand-neutral-light">N/A</span>;
    
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-3 h-3 ${
              star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
        <span className="text-xs text-brand-neutral-light ml-1">({rating})</span>
      </div>
    );
  };

  const successRate = agent ? Math.round((agent.acceptedChats / agent.totalChats) * 100) : 0;
  const responseTimeRating = parseFloat(agent?.avgResponseTime || "0");

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-2xl overflow-auto scrollbar-thin">
        <SheetHeader className="border-b border-border pb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${agent.name}`} />
                <AvatarFallback className="bg-brand-primary text-white text-xl">
                  {agent.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <SheetTitle className="text-2xl text-brand-neutral-dark mb-1">
                  Agent: {agent.name}
                </SheetTitle>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-brand-neutral-light" />
                  <span className="text-brand-neutral">{agent.email}</span>
                </div>
                <div className="flex items-center space-x-2 mt-1">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      agent.status === "online" ? "bg-green-500" : "bg-gray-400"
                    }`}
                  />
                  <span className="text-sm capitalize text-brand-neutral">
                    {agent.status} • {agent.lastActive}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </SheetHeader>

        <div className="py-4 px-3 space-y-8">
          {/* Agent Performance Overview */}
          <div>
            <h3 className="text-lg font-semibold text-brand-neutral-dark mb-4">
              Performance Overview
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-brand-neutral-dark">
                      {successRate}%
                    </div>
                    <div className="text-sm text-brand-neutral">Success Rate</div>
                  </div>
                </div>
                <Progress value={successRate} className="mt-3" />
              </Card>

              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Star className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-brand-neutral-dark">
                      {agent.satisfaction}
                    </div>
                    <div className="text-sm text-brand-neutral">Avg Rating</div>
                  </div>
                </div>
                <div className="mt-3">
                  {renderSatisfactionStars(agent.satisfaction)}
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-brand-neutral-dark">
                      {agent.avgResponseTime}
                    </div>
                    <div className="text-sm text-brand-neutral">Avg Response</div>
                  </div>
                </div>
                <div className="mt-3 text-xs text-brand-neutral-light">
                  {responseTimeRating < 5 ? "Excellent" : responseTimeRating < 10 ? "Good" : "Needs Improvement"}
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Activity className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-brand-neutral-dark">
                      {agent.avgHandleTime}
                    </div>
                    <div className="text-sm text-brand-neutral">Avg Handle Time</div>
                  </div>
                </div>
                <div className="mt-3 text-xs text-brand-neutral-light">
                  Time to resolution
                </div>
              </Card>
            </div>
          </div>

          {/* Date Filter */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-brand-neutral-dark">
              Chat History
            </h3>
            <div className="flex items-center space-x-2">
              <CalendarIcon className="w-4 h-4 text-brand-neutral" />
              <span className="text-sm font-medium text-brand-neutral-dark">Filter by Date:</span>
              <Popover open={datePickerOpen} onOpenChange={setDatePickerOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="justify-start text-left font-normal">
                    {formatDate(selectedDate)}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => {
                      if (date) {
                        setSelectedDate(date);
                        setDatePickerOpen(false);
                      }
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Date Summary Stats */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{acceptedChats.length}</div>
              <div className="text-sm text-brand-neutral">Accepted</div>
              <div className="text-xs text-brand-neutral-light mt-1">
                {chatHistory.length > 0 ? Math.round((acceptedChats.length / chatHistory.length) * 100) : 0}% of total
              </div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-red-500">{rejectedChats.length}</div>
              <div className="text-sm text-brand-neutral">Rejected</div>
              <div className="text-xs text-brand-neutral-light mt-1">
                {chatHistory.length > 0 ? Math.round((rejectedChats.length / chatHistory.length) * 100) : 0}% of total
              </div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600">{missedChats.length}</div>
              <div className="text-sm text-brand-neutral">Missed</div>
              <div className="text-xs text-brand-neutral-light mt-1">
                {chatHistory.length > 0 ? Math.round((missedChats.length / chatHistory.length) * 100) : 0}% of total
              </div>
            </Card>
          </div>

          {/* Chat History for Selected Date */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-brand-neutral-dark">
                Chat History for {formatDate(selectedDate)}
              </h4>
              <Badge variant="secondary" className="bg-brand-primary/10 text-brand-primary">
                📊 Showing chats for: {formatDateShort(selectedDate)}
              </Badge>
            </div>

            <div className="space-y-4">
              {chatHistory.length === 0 ? (
                <Card className="p-8 text-center">
                  <MessageSquare className="w-12 h-12 text-brand-neutral-light mx-auto mb-4" />
                  <h4 className="font-medium text-brand-neutral-dark mb-2">No chats found</h4>
                  <p className="text-brand-neutral text-sm">
                    No chat interactions recorded for this date.
                  </p>
                </Card>
              ) : (
                chatHistory.map((chat) => (
                  <Card key={chat.id} className="p-6 hover:shadow-lg transition-all duration-300">
                    <div className="space-y-4">
                      {/* Chat Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <Badge className={getStatusColor(chat.status)}>
                            {getStatusIcon(chat.status)}
                            <span className="ml-1 capitalize">{chat.status}</span>
                          </Badge>
                          <Badge variant="outline" className={getPriorityColor(chat.priority)}>
                            {chat.priority.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="text-sm text-brand-neutral-light">
                          {chat.timestamp}
                        </div>
                      </div>

                      {/* Chat Request Details */}
                      <div className="bg-brand-secondary/30 rounded-lg p-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium text-brand-neutral-dark">Session ID:</span>
                            <span className="text-brand-neutral ml-2 font-mono text-xs">
                              {chat.sessionId}
                            </span>
                          </div>
                          <div>
                            <span className="font-medium text-brand-neutral-dark">Channel:</span>
                            <span className="text-brand-neutral ml-2">{chat.channel}</span>
                          </div>
                          <div>
                            <span className="font-medium text-brand-neutral-dark">Consumer ID:</span>
                            <span className="text-brand-neutral ml-2 font-mono text-xs">
                              {chat.consumerId}
                            </span>
                          </div>
                          <div>
                            <span className="font-medium text-brand-neutral-dark">Response Time:</span>
                            <span className="text-brand-neutral ml-2">
                              {chat.responseTime || "N/A"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Customer Information */}
                      <div>
                        <h5 className="font-medium text-brand-neutral-dark mb-3">Customer Information</h5>
                        <div className="flex items-center space-x-6">
                          <div className="flex items-center space-x-2">
                            <User className="w-4 h-4 text-brand-neutral-light" />
                            <span className="text-sm text-brand-neutral-dark">{chat.customerName}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4 text-brand-neutral-light" />
                            <span className="text-sm text-brand-neutral">{chat.phone}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Mail className="w-4 h-4 text-brand-neutral-light" />
                            <span className="text-sm text-brand-neutral">{chat.email}</span>
                          </div>
                        </div>
                      </div>

                      {/* Additional Details */}
                      {chat.status === "accepted" && (
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <div className="flex items-center space-x-4">
                            <div className="text-sm">
                              <span className="font-medium text-brand-neutral-dark">Duration:</span>
                              <span className="text-brand-neutral ml-2">{chat.duration}</span>
                            </div>
                            <div className="text-sm">
                              <span className="font-medium text-brand-neutral-dark">Satisfaction:</span>
                              <span className="ml-2">{renderSatisfactionStars(chat.satisfaction)}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {(chat.status === "rejected" || chat.status === "missed") && chat.reason && (
                        <div className="pt-4 border-t border-border">
                          <div className="text-sm">
                            <span className="font-medium text-brand-neutral-dark">Reason:</span>
                            <span className="text-brand-neutral ml-2">{chat.reason}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>

          {/* Quick Stats Summary */}
          <Card className="p-4 bg-brand-secondary/30">
            <div className="flex items-center justify-between text-sm">
              <div className="space-x-6 text-brand-neutral">
                <span>
                  Total Sessions: <span className="font-semibold text-brand-neutral-dark">{chatHistory.length}</span>
                </span>
                <span>
                  Success Rate: <span className="font-semibold text-green-600">
                    {chatHistory.length > 0 ? Math.round((acceptedChats.length / chatHistory.length) * 100) : 0}%
                  </span>
                </span>
                <span>
                  Avg Response: <span className="font-semibold text-brand-neutral-dark">
                    {acceptedChats.length > 0 ? "4.2s" : "N/A"}
                  </span>
                </span>
              </div>
              
              <div className="text-brand-neutral-light">
                Data for {formatDate(selectedDate)}
              </div>
            </div>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
}