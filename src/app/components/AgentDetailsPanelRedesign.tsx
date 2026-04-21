/*
 * (C) Copyright 2010-2024 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 *  These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

/**
 * Agent Details Panel Redesign
 * 
 * A modern, comprehensive agent dashboard showing chat history, consumer details, and statistics.
 * Displayed in a Sheet (side panel) when clicking "More Details" on an agent in the Agent Dashboard.
 * 
 * Features:
 * - Interactive stats cards (click to filter by action type)
 * - Date range filtering (from/to dates)
 * - Channel and action filters with active filter badges
 * - Export to CSV functionality
 * - Infinite scroll for chat history
 * - Collapsible consumer details per chat
 * - Response time highlighting (>5 min shows warning)
 * - Click to copy session/consumer IDs
 * - Manual refresh button
 * - Full dark mode support
 * 
 * Usage:
 * <AgentDetailsPanelRedesign
 *   agent={agentObject}
 *   isOpen={boolean}
 *   onClose={() => void}
 *   enterpriseId="enterprise-id"
 * />
 */

"use client";

import React, { useEffect, useState, useMemo, useCallback, useRef } from "react";
import useSWR from 'swr';
import { motion, AnimatePresence } from "motion/react";
import { 
  Check,
  CheckCircle, 
  XCircle, 
  Clock, 
  User, 
  Calendar as CalendarIcon,
  Mail, 
  Phone, 
  Filter, 
  X,
  Download,
  Copy,
  ChevronDown,
  MessageCircle,
  Globe,
  Instagram,
  Send,
  AlertCircle,
  RefreshCw,
  Loader2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { Skeleton } from "./ui/skeleton";
import { ScrollArea } from "./ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { toast } from "sonner";
import { format, startOfDay, endOfDay } from "date-fns";

/**
 * Generate mock chat history data for testing
 */
const generateMockChatHistory = (): ChatHistory[] => {
    const channels = ['WhatsApp', 'Web', 'Instagram', 'Messenger', 'Mobile App'];
    const actions: Array<'accepted' | 'rejected' | 'missed'> = ['accepted', 'rejected', 'missed'];
    const statuses = ['active', 'completed', 'pending', 'closed'];
    
    const mockData: ChatHistory[] = [];
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    
    // Generate 50 chat sessions across different dates (last 30 days)
    for (let i = 0; i < 50; i++) {
        const daysAgo = Math.floor(Math.random() * 30);
        const hoursAgo = Math.floor(Math.random() * 24);
        const minutesAgo = Math.floor(Math.random() * 60);
        
        const createdAt = now - (daysAgo * oneDay) - (hoursAgo * 60 * 60 * 1000) - (minutesAgo * 60 * 1000);
        const action = actions[Math.floor(Math.random() * actions.length)];
        
        mockData.push({
            sessionId: `session-${1000 + i}-${Math.random().toString(36).substring(7)}`,
            consumerId: `consumer-${2000 + i}-${Math.random().toString(36).substring(7)}`,
            channel: channels[Math.floor(Math.random() * channels.length)],
            status: statuses[Math.floor(Math.random() * statuses.length)],
            createdAt: createdAt,
            lastUpdated: createdAt + (Math.floor(Math.random() * 3600) * 1000),
            responseTime: action === 'accepted' ? Math.floor(Math.random() * 600) + 1 : undefined, // 1-600 seconds
            agentAction: action
        });
    }
    
    // Sort by createdAt descending (newest first)
    return mockData.sort((a, b) => b.createdAt - a.createdAt);
};

/**
 * Generate mock consumer details
 */
const generateMockConsumerDetails = (consumerIds: string[]): { [key: string]: ConsumerDetails } => {
    const firstNames = ['John', 'Sarah', 'Michael', 'Emma', 'David', 'Lisa', 'James', 'Maria', 'Robert', 'Anna', 'William', 'Jennifer'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
    const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'company.com', 'business.com'];
    const categories = ['Premium', 'VIP', 'Regular', 'New Customer', 'Returning', 'Support', 'Sales', 'Inquiry'];
    
    const consumers: { [key: string]: ConsumerDetails } = {};
    
    consumerIds.forEach((consumerId, index) => {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domains[Math.floor(Math.random() * domains.length)]}`;
        const phone = `+1${Math.floor(Math.random() * 9000000000 + 1000000000)}`;
        
        // Random number of categories (0-3)
        const numCategories = Math.floor(Math.random() * 4);
        const consumerCategories = [];
        for (let i = 0; i < numCategories; i++) {
            const category = categories[Math.floor(Math.random() * categories.length)];
            if (!consumerCategories.includes(category)) {
                consumerCategories.push(category);
            }
        }
        
        consumers[consumerId] = {
            id: consumerId,
            name: `${firstName} ${lastName}`,
            email: email,
            phoneNumber: phone,
            channel: 'WhatsApp',
            channelIdentifier: phone,
            categories: consumerCategories,
            labelIds: [],
            createdOn: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
            lastUpdatedOn: new Date().toISOString(),
            customFields: null,
            notFound: false
        };
    });
    
    return consumers;
};

const fetcher = async (url: string) => {
    // USE MOCK DATA FOR TESTING - Comment this block to use real API
    const mockChats = generateMockChatHistory();
    return { chats: mockChats };
    
    // UNCOMMENT BELOW TO USE REAL API
    /*
    const res = await fetch(url);
    const text = await res.text();
    
    // Handle empty or "Not Found" responses
    if (!text || text === "Not Found" || text.trim() === "") {
        return { chats: [] };
    }
    
    try {
        return JSON.parse(text);
    } catch (error) {
        console.error("Failed to parse JSON:", text);
        return { chats: [] };
    }
    */
};

// ============================================================================
// INTERFACES
// ============================================================================

interface AgentDetailsPanelProps {
    agent: any;
    isOpen: boolean;
    onClose: () => void;
    enterpriseId: string;
}

interface ChatHistory {
    sessionId: string;
    consumerId: string;
    channel: string;
    status: string;
    createdAt: number;
    lastUpdated: number;
    responseTime?: number;
    agentAction: 'accepted' | 'rejected' | 'missed';
}

interface ConsumerDetails {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    channel: string;
    channelIdentifier: string;
    categories: string[];
    labelIds: string[];
    createdOn: string | null;
    lastUpdatedOn: string | null;
    customFields: string | null;
    notFound?: boolean;
}

interface DateRange {
    from: Date | undefined;
    to: Date | undefined;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Get color and icon configuration for agent action
 */
const getAgentActionConfig = (action: 'accepted' | 'rejected' | 'missed') => {
    switch (action) {
        case 'accepted':
            return {
                icon: Check,
                label: 'Accepted',
                bgColor: 'bg-green-600/10 dark:bg-green-600/10',
                textColor: 'text-green-700 dark:text-green-400',
                borderColor: 'border-green-600/20 dark:border-green-600/20',
                hoverBg: 'hover:bg-green-600/20',
                // For stat cards
                gradientColors: ['#10b981', '#059669'],
                shadowColors: ['rgba(16,185,129,0.15)', 'rgba(16,185,129,0.08)'],
                borderColorHex: '#d1fae5'
            };
        case 'rejected':
            return {
                icon: XCircle,
                label: 'Rejected',
                bgColor: 'bg-red-600/10 dark:bg-red-600/10',
                textColor: 'text-red-700 dark:text-red-400',
                borderColor: 'border-red-600/20 dark:border-red-600/20',
                hoverBg: 'hover:bg-red-600/20',
                // For stat cards
                gradientColors: ['#ef4444', '#dc2626'],
                shadowColors: ['rgba(239,68,68,0.15)', 'rgba(239,68,68,0.08)'],
                borderColorHex: '#fecaca'
            };
        case 'missed':
            return {
                icon: Clock,
                label: 'Missed',
                bgColor: 'bg-orange-600/10 dark:bg-orange-600/10',
                textColor: 'text-orange-700 dark:text-orange-400',
                borderColor: 'border-orange-600/20 dark:border-orange-600/20',
                hoverBg: 'hover:bg-orange-600/20',
                // For stat cards
                gradientColors: ['#f59e0b', '#d97706'],
                shadowColors: ['rgba(245,158,11,0.15)', 'rgba(245,158,11,0.08)'],
                borderColorHex: '#fef3c7'
            };
    }
};

/**
 * Get channel icon
 */
const getChannelIcon = (channel: string) => {
    const lowerChannel = channel.toLowerCase();
    if (lowerChannel.includes('whatsapp')) return MessageCircle;
    if (lowerChannel.includes('instagram')) return Instagram;
    if (lowerChannel.includes('messenger') || lowerChannel.includes('facebook')) return Send;
    if (lowerChannel.includes('web')) return Globe;
    return MessageCircle;
};

/**
 * Format date and time
 */
const formatDateTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return format(date, 'MMM dd, yyyy hh:mm a');
};

/**
 * Format response time
 */
const formatResponseTime = (seconds: number) => {
    if (seconds < 60) {
        return `${seconds}s`;
    } else if (seconds < 3600) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}m ${remainingSeconds}s`;
    } else {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        return `${hours}h ${minutes}m`;
    }
};

/**
 * Check if response time is slow (> 5 minutes)
 */
const isSlowResponse = (seconds?: number) => {
    return seconds && seconds > 300; // 5 minutes = 300 seconds
};

/**
 * Export chat history to CSV
 */
const exportToCSV = (
    chats: ChatHistory[], 
    consumers: { [key: string]: ConsumerDetails },
    agentName: string
) => {
    if (chats.length === 0) {
        toast.error("No data to export");
        return;
    }

    // CSV Headers
    const headers = [
        'Session ID',
        'Agent Action',
        'Status',
        'Channel',
        'Created At',
        'Response Time',
        'Consumer Name',
        'Consumer Email',
        'Consumer Phone',
        'Consumer Categories'
    ];

    // CSV Rows
    const rows = chats.map(chat => {
        const consumer = consumers[chat.consumerId];
        return [
            chat.sessionId,
            chat.agentAction,
            chat.status,
            chat.channel,
            formatDateTime(chat.createdAt),
            chat.responseTime ? formatResponseTime(chat.responseTime) : 'N/A',
            consumer?.name || 'Unknown',
            consumer?.email || 'N/A',
            consumer?.phoneNumber || 'N/A',
            consumer?.categories?.join('; ') || 'N/A'
        ];
    });

    // Create CSV content
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    // Download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${agentName}_chat_history_${format(new Date(), 'yyyy-MM-dd')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("Chat history exported successfully!");
};

/**
 * Copy text to clipboard
 */
const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
        toast.success(`${label} copied to clipboard!`);
    }).catch(() => {
        toast.error("Failed to copy to clipboard");
    });
};

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

/**
 * Stats Card Component
 */
interface StatsCardProps {
    action: 'accepted' | 'rejected' | 'missed';
    count: number;
    isActive: boolean;
    onClick: () => void;
}

const StatsCard: React.FC<StatsCardProps> = ({ action, count, isActive, onClick }) => {
    const config = getAgentActionConfig(action);
    const Icon = config.icon;

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
            <div
                className={`relative bg-white dark:bg-gray-800 rounded-2xl border-2 hover:shadow-xl transition-all duration-300 p-6 cursor-pointer overflow-hidden ${
                    isActive ? 'ring-2 ring-brand-primary ring-offset-2' : ''
                }`}
                style={{
                    borderColor: config.borderColorHex,
                    boxShadow: `0px 4px 16px 0px ${config.shadowColors[0]}, 0px 1px 4px 0px ${config.shadowColors[1]}`,
                }}
                onClick={onClick}
            >
                {/* Icon with gradient background - Top Right */}
                <div className="absolute top-6 right-6 w-15 h-15 rounded-2xl flex items-center justify-center overflow-hidden">
                    {/* 10% opacity gradient background */}
                    <div
                        className="absolute inset-0 opacity-10 rounded-2xl"
                        style={{
                            background: `linear-gradient(to bottom right, ${config.gradientColors[0]}, ${config.gradientColors[1]})`,
                        }}
                    />
                    {/* Icon with gradient color */}
                    <div className="rounded p-1 flex items-center justify-center relative z-10">
                        <Icon
                            size={30}
                            style={{
                                color: config.gradientColors[0],
                            }}
                            className="w-full h-full"
                        />
                    </div>
                </div>

                {/* Label */}
                <h3 className="text-brand-neutral-dark dark:text-brand-neutral font-medium text-sm tracking-wide mb-3">
                    {config.label}
                </h3>

                {/* Count Value */}
                <div className="mb-2">
                    <div 
                        className="text-5xl font-bold leading-none mb-1 transition-transform duration-300 hover:scale-105"
                        style={{ color: config.gradientColors[0] }}
                    >
                        {count}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

/**
 * Chat History Card Component
 */
interface ChatHistoryCardProps {
    chat: ChatHistory;
    consumer: ConsumerDetails | undefined;
    index: number;
}

const ChatHistoryCard: React.FC<ChatHistoryCardProps> = ({ chat, consumer, index }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const config = getAgentActionConfig(chat.agentAction);
    const ActionIcon = config.icon;
    const ChannelIcon = getChannelIcon(chat.channel);
    const isSlowResponseTime = isSlowResponse(chat.responseTime);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
        >
            <Card className="hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-6">
                    {/* Header Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2">
                            <Badge 
                                className={`${config.bgColor} ${config.textColor} ${config.borderColor} border`}
                            >
                                <ActionIcon className="w-3 h-3 mr-1" />
                                {config.label}
                            </Badge>
                            <Badge variant="outline">{chat.status}</Badge>
                        </div>
                        <span className="text-sm text-brand-neutral">
                            {formatDateTime(chat.createdAt)}
                        </span>
                    </div>

                    <Separator className="mb-4" />

                    {/* Info Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="text-brand-neutral">Session:</span>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-auto p-1 font-mono text-xs hover:text-brand-primary"
                                onClick={() => copyToClipboard(chat.sessionId, 'Session ID')}
                            >
                                {chat.sessionId.substring(0, 12)}...
                                <Copy className="w-3 h-3 ml-1" />
                            </Button>
                        </div>

                        <div className="flex items-center gap-2">
                            <ChannelIcon className="w-4 h-4 text-brand-neutral" />
                            <span className="text-brand-neutral-dark">{chat.channel}</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-brand-neutral" />
                            <span className="text-brand-neutral">Consumer:</span>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-auto p-1 font-mono text-xs hover:text-brand-primary"
                                onClick={() => copyToClipboard(chat.consumerId, 'Consumer ID')}
                            >
                                #{chat.consumerId.substring(0, 8)}...
                                <Copy className="w-3 h-3 ml-1" />
                            </Button>
                        </div>

                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-brand-neutral" />
                            <span className="text-brand-neutral">Response:</span>
                            {chat.responseTime ? (
                                <span className={isSlowResponseTime ? 'text-orange-600 dark:text-orange-400 flex items-center gap-1' : 'text-brand-neutral-dark'}>
                                    {formatResponseTime(chat.responseTime)}
                                    {isSlowResponseTime && <AlertCircle className="w-3 h-3" />}
                                </span>
                            ) : (
                                <span className="text-brand-neutral">N/A</span>
                            )}
                        </div>
                    </div>

                    {/* Consumer Details Collapsible */}
                    {consumer && !consumer.notFound && (
                        <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
                            <CollapsibleTrigger asChild>
                                <Button 
                                    variant="ghost" 
                                    className="w-full justify-between hover:bg-brand-secondary"
                                >
                                    <span className="text-sm">Consumer Details</span>
                                    <ChevronDown 
                                        className={`w-4 h-4 transition-transform duration-200 ${
                                            isExpanded ? 'rotate-180' : ''
                                        }`} 
                                    />
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent className="mt-3">
                                <div className="bg-brand-secondary rounded-lg p-4 space-y-3">
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4 text-brand-neutral" />
                                        <span className="text-brand-neutral-dark">{consumer.name}</span>
                                    </div>
                                    
                                    {consumer.email && consumer.email !== 'N/A' && (
                                        <div className="flex items-center gap-2">
                                            <Mail className="w-4 h-4 text-brand-neutral" />
                                            <span className="text-sm text-brand-neutral-dark">{consumer.email}</span>
                                        </div>
                                    )}
                                    
                                    {consumer.phoneNumber && consumer.phoneNumber !== 'N/A' && (
                                        <div className="flex items-center gap-2">
                                            <Phone className="w-4 h-4 text-brand-neutral" />
                                            <span className="text-sm text-brand-neutral-dark">{consumer.phoneNumber}</span>
                                        </div>
                                    )}

                                    {consumer.categories && consumer.categories.length > 0 && (
                                        <div className="pt-2">
                                            <p className="text-sm text-brand-neutral mb-2">Categories:</p>
                                            <div className="flex flex-wrap gap-2">
                                                {consumer.categories.map((category, idx) => (
                                                    <Badge 
                                                        key={idx} 
                                                        variant="outline"
                                                        className="text-xs"
                                                    >
                                                        {category}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </CollapsibleContent>
                        </Collapsible>
                    )}
                </CardContent>
            </Card>
        </motion.div>
    );
};

/**
 * Loading Skeleton
 */
const LoadingSkeleton = () => (
    <div className="space-y-4">
        {[1, 2, 3].map((i) => (
            <Card key={i}>
                <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <Skeleton className="h-6 w-24" />
                        <Skeleton className="h-4 w-32" />
                    </div>
                    <Skeleton className="h-px w-full mb-4" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                </CardContent>
            </Card>
        ))}
    </div>
);

/**
 * Empty State Component
 */
const EmptyState: React.FC<{ message: string }> = ({ message }) => (
    <Card className="mt-6">
        <CardContent className="p-12 text-center">
            <User className="w-12 h-12 text-brand-neutral mx-auto mb-4 opacity-50" />
            <p className="text-brand-neutral">{message}</p>
        </CardContent>
    </Card>
);

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const AgentDetailsPanelRedesign: React.FC<AgentDetailsPanelProps> = ({ 
    agent,
    isOpen,
    onClose,
    enterpriseId 
}) => {
    // Return early if no agent
    if (!agent) return null;

    const agentId = agent.email || agent.id;
    const agentName = agent.name;
    // ========================================================================
    // STATE MANAGEMENT
    // ========================================================================
    
    const [chatHistory, setChatHistory] = useState<ChatHistory[]>([]);
    const [consumerDetails, setConsumerDetails] = useState<{ [key: string]: ConsumerDetails }>({});
    const [isLoadingConsumers, setIsLoadingConsumers] = useState(false);
    
    // Filter states - Default to last 30 days to show mock data
    const [dateRange, setDateRange] = useState<DateRange>({
        from: startOfDay(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)),
        to: endOfDay(new Date())
    });
    const [actionFilter, setActionFilter] = useState<'all' | 'accepted' | 'rejected' | 'missed'>('all');
    const [channelFilter, setChannelFilter] = useState<string>('all');
    
    // Infinite scroll state
    const [displayedCount, setDisplayedCount] = useState(20);
    const scrollObserverRef = useRef<HTMLDivElement>(null);

    // ========================================================================
    // DATA FETCHING
    // ========================================================================
    
    const swrKey = enterpriseId ? 
        `/adminv4/api/${enterpriseId}/agent-chat-history?agentId=${agentId}` : null;
    
    const { data: agentChatData, error: agentChatError, isLoading: swrLoading, mutate } = useSWR(
        swrKey,
        fetcher,
        {
            revalidateOnFocus: false,
            revalidateOnReconnect: false,
            dedupingInterval: 0,
            refreshInterval: 0,
            shouldRetryOnError: false
        }
    );

    // Update chat history when data changes
    useEffect(() => {
        if (agentChatData) {
            setChatHistory(agentChatData.chats || []);
            // Show toast notification for mock data
            if (agentChatData.chats && agentChatData.chats.length > 0) {
                toast.success(`Loaded ${agentChatData.chats.length} chat sessions (Mock Data)`, {
                    description: "Test all features: date filtering, channel filtering, and CSV export!"
                });
            }
        }
        if (agentChatError) {
            setChatHistory([]);
        }
    }, [agentChatData, agentChatError]);

    // ========================================================================
    // FILTERING LOGIC
    // ========================================================================
    
    const filteredChats = useMemo(() => {
        let filtered = [...chatHistory];

        // Filter by date range
        if (dateRange.from && dateRange.to) {
            const fromTime = dateRange.from.getTime();
            const toTime = dateRange.to.getTime();
            filtered = filtered.filter(chat => 
                chat.createdAt >= fromTime && chat.createdAt <= toTime
            );
        }

        // Filter by action
        if (actionFilter !== 'all') {
            filtered = filtered.filter(chat => chat.agentAction === actionFilter);
        }

        // Filter by channel
        if (channelFilter !== 'all') {
            filtered = filtered.filter(chat => 
                chat.channel.toLowerCase() === channelFilter.toLowerCase()
            );
        }

        return filtered;
    }, [chatHistory, dateRange, actionFilter, channelFilter]);

    // Get unique channels for filter dropdown
    const uniqueChannels = useMemo(() => {
        return Array.from(new Set(chatHistory.map(chat => chat.channel)));
    }, [chatHistory]);

    // Calculate stats from filtered chats
    const stats = useMemo(() => ({
        accepted: filteredChats.filter(c => c.agentAction === 'accepted').length,
        rejected: filteredChats.filter(c => c.agentAction === 'rejected').length,
        missed: filteredChats.filter(c => c.agentAction === 'missed').length,
    }), [filteredChats]);

    // ========================================================================
    // INFINITE SCROLL
    // ========================================================================
    
    const displayedChats = useMemo(() => {
        return filteredChats.slice(0, displayedCount);
    }, [filteredChats, displayedCount]);

    const hasMore = displayedCount < filteredChats.length;

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !swrLoading) {
                    setDisplayedCount(prev => Math.min(prev + 20, filteredChats.length));
                }
            },
            { threshold: 0.1 }
        );

        const currentRef = scrollObserverRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [hasMore, swrLoading, filteredChats.length]);

    // Reset displayed count when filters change
    useEffect(() => {
        setDisplayedCount(20);
    }, [dateRange, actionFilter, channelFilter]);

    // ========================================================================
    // FETCH CONSUMER DETAILS
    // ========================================================================
    
    useEffect(() => {
        const fetchConsumerDetails = async () => {
            if (displayedChats.length === 0) {
                setConsumerDetails({});
                return;
            }

            const uniqueConsumerIds = Array.from(
                new Set(displayedChats.map(chat => chat.consumerId))
            );
            
            if (uniqueConsumerIds.length === 0) return;

            setIsLoadingConsumers(true);

            try {
                // USE MOCK DATA FOR TESTING - Comment this block to use real API
                await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
                const mockConsumers = generateMockConsumerDetails(uniqueConsumerIds);
                setConsumerDetails(mockConsumers);
                setIsLoadingConsumers(false);
                return;
                
                // UNCOMMENT BELOW TO USE REAL API
                /*
                const consumerIdsParam = uniqueConsumerIds.join(',');
                const response = await fetch(
                    `/adminv4/api/${enterpriseId}/consumer-details?consumerIds=${consumerIdsParam}`
                );
                
                if (response.ok) {
                    const data = await response.json();
                    setConsumerDetails(data.consumers || {});
                } else {
                    // Create placeholder details for failed fetch
                    const placeholderDetails: { [key: string]: ConsumerDetails } = {};
                    uniqueConsumerIds.forEach(consumerId => {
                        placeholderDetails[consumerId] = {
                            id: consumerId,
                            name: 'Unknown Consumer',
                            email: 'N/A',
                            phoneNumber: 'N/A',
                            channel: 'N/A',
                            channelIdentifier: 'N/A',
                            categories: [],
                            labelIds: [],
                            createdOn: null,
                            lastUpdatedOn: null,
                            customFields: null,
                            notFound: true
                        };
                    });
                    setConsumerDetails(placeholderDetails);
                }
                */
            } catch (error) {
                console.error('Error fetching consumer details:', error);
            } finally {
                setIsLoadingConsumers(false);
            }
        };

        fetchConsumerDetails();
    }, [displayedChats, enterpriseId]);

    // ========================================================================
    // FILTER HANDLERS
    // ========================================================================
    
    const handleStatsCardClick = (action: 'accepted' | 'rejected' | 'missed') => {
        setActionFilter(prev => prev === action ? 'all' : action);
    };

    const handleClearFilters = () => {
        setDateRange({
            from: startOfDay(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)),
            to: endOfDay(new Date())
        });
        setActionFilter('all');
        setChannelFilter('all');
    };

    const handleExport = () => {
        exportToCSV(filteredChats, consumerDetails, agentName);
    };

    const handleRefresh = () => {
        mutate();
        toast.success("Refreshing data...");
    };

    const hasActiveFilters = actionFilter !== 'all' || channelFilter !== 'all';

    // ========================================================================
    // RENDER: MAIN UI
    // ========================================================================
    
    return (
        <Sheet open={isOpen} onOpenChange={onClose}>
            <SheetContent className="w-full sm:max-w-3xl overflow-auto scrollbar-thin">
                <SheetHeader className="border-b border-border pb-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <Avatar className="w-16 h-16">
                                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${agentName}`} />
                                <AvatarFallback className="bg-brand-primary text-white text-xl">
                                    {agentName.charAt(0).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-1">
                                    <SheetTitle className="text-2xl text-brand-neutral-dark">
                                        Agent: {agentName}
                                    </SheetTitle>
                                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                        📊 Demo Mode
                                    </Badge>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Mail className="w-4 h-4 text-brand-neutral" />
                                    <span className="text-sm text-brand-neutral">{agentId}</span>
                                </div>
                                <div className="flex items-center space-x-2 mt-1">
                                    <div
                                        className={`w-2 h-2 rounded-full ${
                                            agent.status === "online" ? "bg-green-500 animate-pulse" : "bg-gray-400"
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

                {swrLoading && chatHistory.length === 0 ? (
                    <div className="space-y-6 p-6">
                        <Skeleton className="h-20 w-full" />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Skeleton className="h-32 w-full" />
                            <Skeleton className="h-32 w-full" />
                            <Skeleton className="h-32 w-full" />
                        </div>
                        <Skeleton className="h-16 w-full" />
                        <LoadingSkeleton />
                    </div>
                ) : agentChatError ? (
                    <div className="flex flex-col items-center justify-center h-96 gap-4 p-6">
                        <AlertCircle className="w-16 h-16 text-red-500" />
                        <h3 className="text-xl">Failed to load agent details</h3>
                        <p className="text-brand-neutral text-center">{agentChatError.message || 'Unknown error occurred'}</p>
                        <Button onClick={handleRefresh} variant="outline">
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Retry
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-6 p-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatsCard 
                    action="accepted" 
                    count={stats.accepted}
                    isActive={actionFilter === 'accepted'}
                    onClick={() => handleStatsCardClick('accepted')}
                />
                <StatsCard 
                    action="rejected" 
                    count={stats.rejected}
                    isActive={actionFilter === 'rejected'}
                    onClick={() => handleStatsCardClick('rejected')}
                />
                <StatsCard 
                    action="missed" 
                    count={stats.missed}
                    isActive={actionFilter === 'missed'}
                    onClick={() => handleStatsCardClick('missed')}
                />
            </div>

            {/* Filters Bar */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-4">
                        {/* Date Range Picker */}
                        <div className="flex flex-col sm:flex-row gap-2 flex-1">
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" className="justify-start">
                                        <CalendarIcon className="w-4 h-4 mr-2" />
                                        {dateRange.from ? format(dateRange.from, 'MMM dd, yyyy') : 'From date'}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={dateRange.from}
                                        onSelect={(date) => setDateRange(prev => ({ ...prev, from: date ? startOfDay(date) : undefined }))}
                                        disabled={(date) => date > new Date()}
                                    />
                                </PopoverContent>
                            </Popover>

                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" className="justify-start">
                                        <CalendarIcon className="w-4 h-4 mr-2" />
                                        {dateRange.to ? format(dateRange.to, 'MMM dd, yyyy') : 'To date'}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={dateRange.to}
                                        onSelect={(date) => setDateRange(prev => ({ ...prev, to: date ? endOfDay(date) : undefined }))}
                                        disabled={(date) => date > new Date() || (dateRange.from ? date < dateRange.from : false)}
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>

                        {/* Channel Filter */}
                        <Select value={channelFilter} onValueChange={setChannelFilter}>
                            <SelectTrigger className="w-full sm:w-48">
                                <SelectValue placeholder="All Channels" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Channels</SelectItem>
                                {uniqueChannels.map(channel => (
                                    <SelectItem key={channel} value={channel}>
                                        {channel}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                            {hasActiveFilters && (
                                <Button 
                                    variant="outline" 
                                    onClick={handleClearFilters}
                                    className="whitespace-nowrap"
                                >
                                    <X className="w-4 h-4 mr-2" />
                                    Clear
                                </Button>
                            )}
                            <Button 
                                variant="outline" 
                                onClick={handleExport}
                                disabled={filteredChats.length === 0}
                            >
                                <Download className="w-4 h-4 mr-2" />
                                Export
                            </Button>
                            <Button 
                                variant="outline" 
                                onClick={handleRefresh}
                                disabled={swrLoading}
                            >
                                <RefreshCw className={`w-4 h-4 ${swrLoading ? 'animate-spin' : ''}`} />
                            </Button>
                        </div>
                    </div>

                    {/* Active Filters Display */}
                    {hasActiveFilters && (
                        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
                            <span className="text-sm text-brand-neutral">Active filters:</span>
                            {actionFilter !== 'all' && (
                                <Badge variant="secondary" className="gap-1">
                                    {actionFilter}
                                    <X 
                                        className="w-3 h-3 cursor-pointer hover:text-red-600" 
                                        onClick={() => setActionFilter('all')}
                                    />
                                </Badge>
                            )}
                            {channelFilter !== 'all' && (
                                <Badge variant="secondary" className="gap-1">
                                    {channelFilter}
                                    <X 
                                        className="w-3 h-3 cursor-pointer hover:text-red-600" 
                                        onClick={() => setChannelFilter('all')}
                                    />
                                </Badge>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Chat History Section */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl">
                        Chat History 
                        <span className="text-brand-neutral ml-2">
                            ({filteredChats.length} {filteredChats.length === 1 ? 'session' : 'sessions'})
                        </span>
                    </h3>
                    {isLoadingConsumers && (
                        <div className="flex items-center gap-2 text-sm text-brand-neutral">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Loading consumer data...
                        </div>
                    )}
                </div>

                {displayedChats.length === 0 ? (
                    <EmptyState 
                        message={
                            hasActiveFilters 
                                ? "No chat sessions found matching your filters" 
                                : "No chat sessions found for this agent"
                        } 
                    />
                ) : (
                    <>
                        <div className="space-y-4">
                            <AnimatePresence>
                                {displayedChats.map((chat, index) => (
                                    <ChatHistoryCard 
                                        key={`${chat.sessionId}-${index}`}
                                        chat={chat}
                                        consumer={consumerDetails[chat.consumerId]}
                                        index={index}
                                    />
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Infinite Scroll Trigger */}
                        {hasMore && (
                            <div ref={scrollObserverRef} className="py-8 text-center">
                                <Loader2 className="w-6 h-6 animate-spin mx-auto text-brand-primary" />
                                <p className="text-sm text-brand-neutral mt-2">Loading more...</p>
                            </div>
                        )}

                        {/* End of List */}
                        {!hasMore && displayedChats.length > 0 && (
                            <div className="py-8 text-center">
                                <Separator className="mb-4" />
                                <p className="text-sm text-brand-neutral">
                                    You've reached the end of the list
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
                )}
            </SheetContent>
        </Sheet>
    );
};

export default AgentDetailsPanelRedesign;
