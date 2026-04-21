"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { ScrollArea } from "./ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";
import AgentTransferHistory from "./AgentTransferHistory";
import ConsumerDetailsSheet from "./ConsumerDetailsSheet";
import {
  X,
  FileText,
  Phone,
  User,
  ChevronRight,
  Download,
  MessageCircle,
  Calendar,
  Activity,
  CheckCircle2,
  Globe,
  Instagram,
  MessageSquare,
  StickyNote,
  History,
  Grid3X3,
  List,
  Image,
  File,
  Filter,
  Plus,
  Clock,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  AlertCircle,
  BarChart3,
  TrendingUp,
  Target,
  Heart,
  Brain,
  Timer,
  MessageCircleQuestion,
  Star,
  Zap,
  ThumbsUp,
  ThumbsDown,
  Users,
  ShoppingBag,
  Calendar as CalendarIcon,
  MapPin,
  Tag,
  Award,
  Lightbulb,
  Send,
  BookOpen,
  Eye,
  Shield,
  ArrowLeft,
  XCircle,
  Archive,
  Files,
} from "lucide-react";

interface Conversation {
  id: string;
  name: string;
  phone: string;
  channel: "web" | "messenger" | "whatsapp" | "instagram";
  chatType: "bot" | "agent";
  totalSessions: number;
  callRequestStatus: "pending" | "accepted" | "declined" | null;
}

interface ConversationInfoPanelProps {
  conversation: Conversation;
  onClose: () => void;
}

type FileViewMode = "grid" | "list";

// Mock data
const mockFiles = [
  {
    id: "1",
    name: "product-catalog.pdf",
    size: "2.4 MB",
    type: "pdf",
  },
  {
    id: "2",
    name: "skincare-routine.jpg",
    size: "1.2 MB",
    type: "image",
  },
  {
    id: "3",
    name: "order-form.pdf",
    size: "856 KB",
    type: "pdf",
  },
];

const mockRequests = [
  {
    id: "1",
    type: "Product Information",
    status: "accepted",
    requestedAt: "2024-01-15 10:30 AM",
    handledBy: "David Miller",
    handledAt: "2024-01-15 10:32 AM",
  },
  {
    id: "2",
    type: "Pricing Details",
    status: "declined",
    requestedAt: "2024-01-15 09:15 AM",
    handledBy: "Sarah Johnson",
    handledAt: "2024-01-15 09:20 AM",
    reason: "Customer not qualified for special pricing",
  },
  {
    id: "3",
    type: "Technical Support",
    status: "missed",
    requestedAt: "2024-01-14 16:45 PM",
    handledBy: null,
    handledAt: null,
  },
];

const mockCallHistory = [
  {
    id: "1",
    type: "outgoing",
    duration: "5:23",
    timestamp: "2024-01-15 11:30 AM",
    status: "completed",
  },
  {
    id: "2",
    type: "incoming",
    duration: "2:15",
    timestamp: "2024-01-14 14:20 PM",
    status: "completed",
  },
  {
    id: "3",
    type: "outgoing",
    duration: "0:00",
    timestamp: "2024-01-14 10:15 AM",
    status: "missed",
  },
];

// ============================================================================
// MOCK DATA FOR AGENT TRANSFER HISTORY
// NOTE: This is mock data for UI testing purposes only.
// In real implementation, pass actual data from your API:
// - transferHistoryData: from your session history endpoint
// - enterpriseUsers: from your users/agents endpoint
// - pagination: from your API pagination response
// ============================================================================

const MOCK_TRANSFER_ENTERPRISE_USERS = [
  { _id: "agent1@company.com", name: "Emma Watson" },
  { _id: "agent2@company.com", name: "Michael Chen" },
  { _id: "agent3@company.com", name: "Sarah Johnson" },
  { _id: "agent4@company.com", name: "David Martinez" },
  { _id: "agent5@company.com", name: "Lisa Anderson" },
];

const MOCK_TRANSFER_HISTORY_DATA = [
  {
    sessionId: "session_conv_001",
    createdOn: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).getTime(), // 3 days ago
    totalEvents: 6,
    sessionStatusHistory: [
      {
        agent_id: "agent1@company.com",
        event: "AGENT_ACCEPT",
        request_time: String(
          new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).getTime()
        ),
      },
      {
        agent_id: "agent1@company.com",
        event: "CHAT_INITIATE_TO_agent2@company.com",
        request_time: String(
          new Date(
            Date.now() - 3 * 24 * 60 * 60 * 1000 + 15 * 60 * 1000
          ).getTime()
        ),
      },
      {
        agent_id: "agent2@company.com",
        event: "AGENT_ACCEPT",
        request_time: String(
          new Date(
            Date.now() - 3 * 24 * 60 * 60 * 1000 + 17 * 60 * 1000
          ).getTime()
        ),
      },
      {
        agent_id: "agent2@company.com",
        event: "CHAT_INITIATE_TO_agent3@company.com",
        request_time: String(
          new Date(
            Date.now() - 3 * 24 * 60 * 60 * 1000 + 45 * 60 * 1000
          ).getTime()
        ),
      },
      {
        agent_id: "agent3@company.com",
        event: "AGENT_REJECT",
        request_time: String(
          new Date(
            Date.now() - 3 * 24 * 60 * 60 * 1000 + 47 * 60 * 1000
          ).getTime()
        ),
      },
      {
        agent_id: "agent2@company.com",
        event: "AGENT_TAKE_CONTROL",
        request_time: String(
          new Date(
            Date.now() - 3 * 24 * 60 * 60 * 1000 + 50 * 60 * 1000
          ).getTime()
        ),
      },
    ],
  },
  {
    sessionId: "session_conv_002",
    createdOn: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).getTime(), // 2 days ago
    totalEvents: 4,
    sessionStatusHistory: [
      {
        agent_id: "agent4@company.com",
        event: "AGENT_TAKE_CONTROL",
        request_time: String(
          new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).getTime()
        ),
      },
      {
        agent_id: "agent4@company.com",
        event: "CHAT_INITIATE_TO_agent5@company.com",
        request_time: String(
          new Date(
            Date.now() - 2 * 24 * 60 * 60 * 1000 + 25 * 60 * 1000
          ).getTime()
        ),
      },
      {
        agent_id: "agent5@company.com",
        event: "AGENT_ACCEPT",
        request_time: String(
          new Date(
            Date.now() - 2 * 24 * 60 * 60 * 1000 + 27 * 60 * 1000
          ).getTime()
        ),
      },
      {
        agent_id: "agent5@company.com",
        event: "CHAT_COMPLETE",
        request_time: String(
          new Date(
            Date.now() - 2 * 24 * 60 * 60 * 1000 + 55 * 60 * 1000
          ).getTime()
        ),
      },
    ],
  },
  {
    sessionId: "session_conv_003",
    createdOn: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).getTime(), // 1 day ago
    totalEvents: 3,
    sessionStatusHistory: [
      {
        agent_id: "agent1@company.com",
        event: "AGENT_ACCEPT",
        request_time: String(
          new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).getTime()
        ),
      },
      {
        agent_id: "agent1@company.com",
        event: "CHAT_INITIATE_TO_agent3@company.com",
        request_time: String(
          new Date(
            Date.now() - 1 * 24 * 60 * 60 * 1000 + 10 * 60 * 1000
          ).getTime()
        ),
      },
      {
        agent_id: "agent3@company.com",
        event: "AGENT_ACCEPT",
        request_time: String(
          new Date(
            Date.now() - 1 * 24 * 60 * 60 * 1000 + 12 * 60 * 1000
          ).getTime()
        ),
      },
    ],
  },
  {
    sessionId: "session_conv_004",
    createdOn: new Date(Date.now() - 6 * 60 * 60 * 1000).getTime(), // 6 hours ago
    totalEvents: 5,
    sessionStatusHistory: [
      {
        agent_id: "agent2@company.com",
        event: "AGENT_TAKE_CONTROL",
        request_time: String(new Date(Date.now() - 6 * 60 * 60 * 1000).getTime()),
      },
      {
        agent_id: "agent2@company.com",
        event: "CHAT_INITIATE_TO_agent4@company.com",
        request_time: String(
          new Date(Date.now() - 6 * 60 * 60 * 1000 + 20 * 60 * 1000).getTime()
        ),
      },
      {
        agent_id: "agent4@company.com",
        event: "AGENT_REJECT",
        request_time: String(
          new Date(Date.now() - 6 * 60 * 60 * 1000 + 22 * 60 * 1000).getTime()
        ),
      },
      {
        agent_id: "agent2@company.com",
        event: "CHAT_INITIATE_TO_agent1@company.com",
        request_time: String(
          new Date(Date.now() - 6 * 60 * 60 * 1000 + 25 * 60 * 1000).getTime()
        ),
      },
      {
        agent_id: "agent1@company.com",
        event: "AGENT_ACCEPT",
        request_time: String(
          new Date(Date.now() - 6 * 60 * 60 * 1000 + 26 * 60 * 1000).getTime()
        ),
      },
    ],
  },
];

const MOCK_TRANSFER_PAGINATION = {
  currentPage: 1,
  pageSize: 10,
  totalSessions: 4,
  totalPages: 1,
  hasMore: false,
  fetchedCount: 4,
};

export function ConversationInfoPanel({
  conversation,
  onClose,
}: ConversationInfoPanelProps) {
  const [internalNote, setInternalNote] = useState("");
  const [fileViewMode, setFileViewMode] =
    useState<FileViewMode>("list");

  // Sheet states for quick actions
  const [
    showConversationAnalytics,
    setShowConversationAnalytics,
  ] = useState(false);
  const [showConsumerAnalytics, setShowConsumerAnalytics] =
    useState(false);
  const [showConsumerInfo, setShowConsumerInfo] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showRequests, setShowRequests] = useState(false);
  const [showCalls, setShowCalls] = useState(false);

  // Agent Transfer History states
  const [transferHistoryFilters, setTransferHistoryFilters] = useState({
    eventType: null,
    agentId: null,
    startDate: null,
    endDate: null,
  });

  const getChannelName = (channel: string) => {
    switch (channel) {
      case "whatsapp":
        return "WhatsApp";
      case "web":
        return "Website";
      case "messenger":
        return "Messenger";
      case "instagram":
        return "Instagram";
      default:
        return channel;
    }
  };

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case "whatsapp":
        return MessageCircle;
      case "web":
        return Globe;
      case "messenger":
        return MessageSquare;
      case "instagram":
        return Instagram;
      default:
        return Globe;
    }
  };

  const getChannelColor = (channel: string) => {
    switch (channel) {
      case "whatsapp":
        return "#25D366";
      case "web":
        return "var(--brand-primary)";
      case "messenger":
        return "#006AFF";
      case "instagram":
        return "#E4405F";
      default:
        return "var(--brand-neutral)";
    }
  };

  // Helper to get status info
  const getStatusInfo = () => {
    // Mock status - in real app this would come from conversation data
    const status = "active"; // can be "active", "missed", "closed"

    switch (status) {
      case "active":
        return {
          value: "Active",
          icon: Activity,
          color: "var(--brand-accent)",
          isPulsing: true,
        };
      case "missed":
        return {
          value: "Missed",
          icon: XCircle,
          color: "#f59e0b",
          isPulsing: false,
        };
      case "closed":
        return {
          value: "Closed",
          icon: Archive,
          color: "var(--brand-neutral)",
          isPulsing: false,
        };
      default:
        return {
          value: "Active",
          icon: Activity,
          color: "var(--brand-accent)",
          isPulsing: true,
        };
    }
  };

  const getStatsCards = () => {
    const statusInfo = getStatusInfo();

    return [
      {
        title: "Total Sessions",
        value: conversation.totalSessions.toString(),
        icon: Activity,
        color: "var(--brand-primary)",
      },
      {
        title: "Channel",
        value: getChannelName(conversation.channel),
        icon: getChannelIcon(conversation.channel),
        color: getChannelColor(conversation.channel),
      },
      {
        title: "Chat Type",
        value:
          conversation.chatType.charAt(0).toUpperCase() +
          conversation.chatType.slice(1),
        icon: User,
        color: "var(--chart-4)",
      },
      {
        title: "Status",
        value: statusInfo.value,
        icon: statusInfo.icon,
        color: statusInfo.color,
        isPulsing: statusInfo.isPulsing,
      },
    ];
  };

  const StatsCard = ({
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
        transition={{ delay: 0.3 + index * 0.1 }}
        className="relative bg-background rounded-xl border-2 hover:border-border transition-all duration-300 p-4 group"
        style={{
          borderColor: `color-mix(in srgb, ${data.color} 25%, transparent)`,
          boxShadow: `0 2px 8px color-mix(in srgb, ${data.color} 8%, transparent), 0 1px 3px color-mix(in srgb, ${data.color} 6%, transparent)`,
        }}
      >
        {/* Icon or Pulsating Dot - Top Right */}
        {data.isPulsing ? (
          <div className="absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center">
            <div
              className="w-3 h-3 rounded-full animate-pulse"
              style={{ backgroundColor: data.color }}
            />
          </div>
        ) : (
          <div
            className="absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `color-mix(in srgb, ${data.color} 15%, transparent)` }}
          >
            <IconComponent
              size={16}
              style={{ color: data.color }}
            />
          </div>
        )}

        {/* Content */}
        <div className="pr-10">
          <h4 className="text-brand-neutral text-xs font-medium mb-2">
            {data.title}
          </h4>
          <div className="text-lg font-semibold text-brand-neutral-dark mb-1">
            {data.value}
          </div>
        </div>
      </motion.div>
    );
  };

  const renderInfoView = () => (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* User Profile */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-background rounded-xl border border-border/60 p-4 hover:shadow-sm transition-all duration-300"
      >
        <div className="flex items-center gap-4">
          {/* Avatar with background glow */}
          <div className="relative flex-shrink-0">
            <motion.div
              className="relative w-12 h-12 bg-brand-primary/15 text-brand-primary rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                delay: 0.2,
                type: "spring",
                stiffness: 200,
              }}
            >
              <span className="font-semibold text-lg">
                {conversation.name.charAt(0).toUpperCase()}
              </span>
            </motion.div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-brand-neutral-dark truncate">
                {conversation.name}
              </h3>
              <div
                className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"
                title="Online"
              />
            </div>
            <div className="flex items-center gap-1 text-sm text-brand-neutral">
              <Phone className="w-3 h-3" />
              <span>{conversation.phone}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {getStatsCards().map((card, index) => (
          <StatsCard key={index} data={card} index={index} />
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        className="space-y-4 bg-primary/5 rounded-xl p-4 border border-border/60 shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-xl bg-brand-primary/10 flex items-center justify-center">
            <Zap className="w-4 h-4 text-brand-primary" />
          </div>
          <h4 className="font-semibold text-brand-neutral-dark">
            Quick Actions
          </h4>
        </div>
        <div className="space-y-2">
          {[
            {
              label: "Conversation Analytics",
              onClick: () => setShowConversationAnalytics(true),
              icon: BarChart3,
              color: "var(--chart-1)",
            },
            {
              label: "Consumer Analytics",
              onClick: () => setShowConsumerAnalytics(true),
              icon: TrendingUp,
              color: "var(--chart-2)",
            },
            {
              label: "Consumer Info",
              onClick: () => setShowConsumerInfo(true),
              icon: User,
              color: "var(--accent)",
            },
            {
              label: "Internal Notes",
              onClick: () => setShowNotes(true),
              icon: StickyNote,
              color: "var(--brand-primary)",
            },
            {
              label: "Request History",
              onClick: () => setShowRequests(true),
              icon: History,
              color: "var(--brand-accent)",
            },
            ...(conversation.channel === "whatsapp"
              ? [
                  {
                    label: "Call History",
                    onClick: () => setShowCalls(true),
                    icon: Phone,
                    color: "var(--chart-4)",
                  },
                ]
              : []),
          ].map((action, index) => (
            <motion.button
              key={action.label}
              className="w-full flex items-center justify-between p-3 text-left rounded-lg border border-border/60 hover:border-border hover:shadow-md hover:bg-secondary transition-all duration-200 group bg-background"
              onClick={action.onClick}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: `${action.color}15`,
                  }}
                >
                  <action.icon
                    className="w-5 h-5"
                    style={{ color: action.color }}
                  />
                </div>
                <span className="font-medium text-brand-neutral-dark">
                  {action.label}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-brand-neutral group-hover:text-brand-neutral-dark transition-colors group-hover:translate-x-0.5" />
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Shared Files */}
      <motion.div
        className="space-y-4 bg-muted/30 rounded-xl p-4 border border-border/60 shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-chart-3/10 flex items-center justify-center">
              <Files className="w-4 h-4 text-chart-3" />
            </div>
            <h4 className="font-semibold text-brand-neutral-dark">
              Shared Files
            </h4>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-background rounded-lg p-1 border border-border/40">
              <button
                onClick={() => setFileViewMode("list")}
                className={`p-1.5 rounded transition-colors ${
                  fileViewMode === "list"
                    ? "bg-brand-primary/10 shadow-sm text-brand-primary"
                    : "text-brand-neutral hover:text-brand-neutral-dark"
                }`}
              >
                <List className="w-3 h-3" />
              </button>
              <button
                onClick={() => setFileViewMode("grid")}
                className={`p-1.5 rounded transition-colors ${
                  fileViewMode === "grid"
                    ? "bg-brand-primary/10 shadow-sm text-brand-primary"
                    : "text-brand-neutral hover:text-brand-neutral-dark"
                }`}
              >
                <Grid3X3 className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Files Display */}
        {mockFiles.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-8"
          >
            <div className="w-12 h-12 rounded-xl bg-chart-3/15 flex items-center justify-center mx-auto mb-3">
              <FileText className="w-6 h-6 text-chart-3" />
            </div>
            <p className="text-brand-neutral text-sm">
              No files shared yet
            </p>
          </motion.div>
        ) : fileViewMode === "list" ? (
          <div className="space-y-2">
            {mockFiles.map((file, index) => {
              const getFileIcon = (type: string) => {
                switch (type) {
                  case "image":
                    return Image;
                  default:
                    return File;
                }
              };
              const FileIcon = getFileIcon(file.type);

              return (
                <motion.div
                  key={file.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-border/60 hover:border-border hover:shadow-md hover:bg-secondary transition-all duration-200 group bg-background cursor-pointer"
                  whileHover={{ x: 2 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 + index * 0.1 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-chart-3/15 flex items-center justify-center">
                      <FileIcon className="w-4 h-4 text-chart-3" />
                    </div>
                    <div>
                      <p className="font-medium text-brand-neutral-dark text-sm">
                        {file.name}
                      </p>
                      <p className="text-xs text-brand-neutral">
                        {file.size}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    className="w-7 h-7 rounded-lg bg-brand-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Download className="w-3 h-3 text-brand-primary" />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {mockFiles.map((file, index) => {
              const getFileIcon = (type: string) => {
                switch (type) {
                  case "image":
                    return Image;
                  default:
                    return File;
                }
              };
              const FileIcon = getFileIcon(file.type);

              return (
                <motion.div
                  key={file.id}
                  className="p-3 rounded-lg border border-border/60 hover:border-border hover:shadow-md hover:bg-secondary transition-all duration-200 group bg-background cursor-pointer relative"
                  whileHover={{ scale: 1.02 }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1 + index * 0.1 }}
                >
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-lg bg-chart-3/15 flex items-center justify-center mx-auto mb-2">
                      <FileIcon className="w-5 h-5 text-chart-3" />
                    </div>
                    <p className="font-medium text-brand-neutral-dark text-xs mb-1 truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-brand-neutral">
                      {file.size}
                    </p>
                  </div>
                  <motion.div
                    className="absolute top-2 right-2 w-6 h-6 rounded bg-brand-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Download className="w-3 h-3 text-brand-primary" />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Files Counter */}
        {mockFiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="text-xs text-brand-neutral text-center mt-3"
          >
            {mockFiles.length} file
            {mockFiles.length === 1 ? "" : "s"} shared
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );

  const renderConversationAnalyticsView = () => (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="space-y-6">
        {/* Key Metrics */}
        <motion.div
          className="grid grid-cols-2 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {[
            {
              label: "Total Messages",
              value: "47",
              icon: MessageCircle,
              color: "var(--chart-1)",
            },
            {
              label: "Duration",
              value: "12m 34s",
              icon: Timer,
              color: "var(--chart-2)",
            },
            {
              label: "Satisfaction Score",
              value: "8.7/10",
              icon: Star,
              color: "var(--chart-3)",
            },
            {
              label: "Status",
              value: "Resolved",
              icon: CheckCircle2,
              color: "var(--brand-accent)",
            },
          ].map((metric, index) => (
            <motion.div
              key={metric.label}
              className="bg-background rounded-xl border border-border/50 p-4 hover:shadow-sm transition-all duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-medium text-brand-neutral uppercase tracking-wider">
                  {metric.label}
                </h4>
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${metric.color} 15%, transparent)`,
                  }}
                >
                  <metric.icon
                    className="w-3 h-3"
                    style={{ color: metric.color }}
                  />
                </div>
              </div>
              <div className="text-lg font-semibold text-brand-neutral-dark">
                {metric.value}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Conversation Flow */}
        <motion.div
          className="bg-background rounded-xl border border-border/50 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-xl bg-chart-1/15 flex items-center justify-center">
              <MessageCircleQuestion className="w-4 h-4 text-chart-1" />
            </div>
            <h4 className="font-medium text-brand-neutral-dark">
              Conversation Flow
            </h4>
          </div>

          <div className="space-y-3">
            {[
              {
                type: "User",
                content: "I need help with my order status",
                time: "10:30",
                color: "var(--brand-neutral)",
              },
              {
                type: "Bot",
                content:
                  "Hi! Happy to help. Can you provide your order number?",
                time: "10:30",
                color: "var(--chart-4)",
              },
              {
                type: "User",
                content: "Order #12345",
                time: "10:32",
                color: "var(--brand-neutral)",
              },
              {
                type: "Bot",
                content:
                  "Your order is being prepared and will ship tomorrow",
                time: "10:33",
                color: "var(--chart-4)",
              },
            ].map((message, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/30"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-medium"
                  style={{ backgroundColor: message.color }}
                >
                  {message.type === "User" ? "U" : "B"}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-brand-neutral-dark text-sm">
                      {message.type}
                    </span>
                    <span className="text-xs text-brand-neutral">
                      {message.time}
                    </span>
                  </div>
                  <p className="text-brand-neutral-dark text-sm">
                    {message.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Performance Metrics */}
        <motion.div
          className="bg-background rounded-xl border border-border/50 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-xl bg-chart-2/15 flex items-center justify-center">
              <Target className="w-4 h-4 text-chart-2" />
            </div>
            <h4 className="font-medium text-brand-neutral-dark">
              Performance Metrics
            </h4>
          </div>

          <div className="space-y-3">
            {[
              {
                label: "Response Time",
                value: "Excellent",
                score: 95,
                color: "var(--brand-accent)",
              },
              {
                label: "Accuracy",
                value: "Good",
                score: 85,
                color: "var(--chart-3)",
              },
              {
                label: "Helpfulness",
                value: "Excellent",
                score: 92,
                color: "var(--brand-accent)",
              },
              {
                label: "Resolution Rate",
                value: "Perfect",
                score: 100,
                color: "var(--brand-accent)",
              },
            ].map((metric, index) => (
              <motion.div
                key={metric.label}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <span className="font-medium text-brand-neutral-dark text-sm">
                  {metric.label}
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        backgroundColor: metric.color,
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.score}%` }}
                      transition={{
                        delay: 0.8 + index * 0.1,
                        duration: 0.8,
                      }}
                    />
                  </div>
                  <span
                    className="text-sm font-medium"
                    style={{ color: metric.color }}
                  >
                    {metric.value}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sentiment Analysis */}
        <motion.div
          className="bg-background rounded-xl border border-border/50 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-xl bg-chart-5/15 flex items-center justify-center">
              <Heart className="w-4 h-4 text-chart-5" />
            </div>
            <h4 className="font-medium text-brand-neutral-dark">
              Sentiment Analysis
            </h4>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ThumbsUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-brand-neutral-dark">
                Positive
              </span>
            </div>
            <div className="text-2xl font-semibold text-green-500">
              87%
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );

  const renderConsumerAnalyticsView = () => (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="space-y-6">
        {/* Consumer Profile */}
        <motion.div
          className="bg-background rounded-xl border border-border/50 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h4 className="font-medium text-brand-neutral-dark mb-4">
            Consumer Profile
          </h4>

          <div className="grid grid-cols-2 gap-4">
            {[
              {
                label: "Consumer",
                value: conversation.name,
                icon: Users,
                color: "var(--brand-primary)",
              },
              {
                label: "Enterprise",
                value: "King's Bakery",
                icon: ShoppingBag,
                color: "var(--chart-3)",
              },
              {
                label: "Conversations",
                value: "8",
                icon: MessageCircle,
                color: "var(--chart-1)",
              },
              {
                label: "Sentiment",
                value: "95% Positive",
                icon: Heart,
                color: "var(--chart-5)",
              },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${item.color} 15%, transparent)`,
                  }}
                >
                  <item.icon
                    className="w-4 h-4"
                    style={{ color: item.color }}
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-brand-neutral uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="font-semibold text-brand-neutral-dark">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Journey Timeline */}
        <motion.div
          className="bg-background rounded-xl border border-border/50 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              className="w-8 h-8 rounded-xl bg-chart-2/15 flex items-center justify-center"
            >
              <MapPin className="w-4 h-4 text-chart-2" />
            </div>
            <h4 className="font-medium text-brand-neutral-dark">
              Journey Timeline
            </h4>
          </div>

          <div className="space-y-4">
            {[
              {
                step: "1st",
                label: "Cupcake Inquiry",
                color: "var(--chart-1)",
              },
              {
                step: "2nd",
                label: "Pricing Info",
                color: "var(--chart-2)",
              },
              {
                step: "3rd",
                label: "Special Orders",
                color: "var(--chart-3)",
              },
              {
                step: "4th",
                label: "Custom Design",
                color: "var(--chart-4)",
              },
              {
                step: "5th",
                label: "Order Confirm",
                color: "var(--chart-5)",
              },
            ].map((stage, index) => (
              <motion.div
                key={stage.step}
                className="flex items-center gap-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-semibold text-sm"
                  style={{ backgroundColor: stage.color }}
                >
                  {stage.step}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-brand-neutral-dark">
                    {stage.label}
                  </p>
                </div>
                {index < 4 && (
                  <div className="w-8 h-0.5 bg-border rounded-full" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Consumer Insights */}
        <motion.div
          className="bg-background rounded-xl border border-border/50 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-xl bg-chart-4/15 flex items-center justify-center">
              <Brain className="w-4 h-4 text-chart-4" />
            </div>
            <h4 className="font-medium text-brand-neutral-dark">
              Consumer Insights
            </h4>
          </div>

          <div className="space-y-3">
            {[
              {
                insight:
                  "High engagement with special order services",
                color: "var(--chart-5)",
                icon: Star,
              },
              {
                insight: "Prefers WhatsApp communication",
                color: "#25D366",
                icon: MessageCircle,
              },
              {
                insight: "Shows interest in custom designs",
                color: "var(--chart-3)",
                icon: Award,
              },
              {
                insight: "Satisfied with response quality",
                color: "var(--brand-accent)",
                icon: CheckCircle2,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${item.color} 15%, transparent)`,
                  }}
                >
                  <item.icon
                    className="w-3 h-3"
                    style={{ color: item.color }}
                  />
                </div>
                <p className="text-sm text-brand-neutral-dark">
                  {item.insight}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recommended Actions */}
        <motion.div
          className="bg-background rounded-xl border border-border/50 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-xl bg-brand-accent/15 flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-brand-accent" />
            </div>
            <h4 className="font-medium text-brand-neutral-dark">
              Recommended Actions
            </h4>
          </div>

          <div className="space-y-3">
            {[
              {
                action: "Send special order catalog",
                reason: "High interest in special orders",
                color: "var(--chart-1)",
                icon: Send,
              },
              {
                action: "Offer custom design consultation",
                reason: "Engaged with design options",
                color: "var(--chart-2)",
                icon: Eye,
              },
              {
                action: "Follow up via WhatsApp",
                reason: "Preferred communication channel",
                color: "#25D366",
                icon: MessageCircle,
              },
              {
                action: "Add to VIP customer list",
                reason: "High engagement and satisfaction",
                color: "var(--chart-5)",
                icon: Award,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="p-3 rounded-lg border border-border/50 hover:border-border hover:shadow-sm transition-all duration-200"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${item.color} 15%, transparent)`,
                    }}
                  >
                    <item.icon
                      className="w-3 h-3"
                      style={{ color: item.color }}
                    />
                  </div>
                  <div>
                    <p className="font-medium text-brand-neutral-dark text-sm">
                      {item.action}
                    </p>
                    <p className="text-xs text-brand-neutral mt-1">
                      {item.reason}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );

  const renderNotesView = () => (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Filter Button */}
      <div className="flex justify-end">
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Button
            variant="ghost"
            size="sm"
            className="hover:bg-muted p-2"
          >
            <Filter className="w-5 h-5 text-brand-neutral" />
          </Button>
        </motion.div>
      </div>

      {/* Add New Note Section */}
      <motion.div
        className="bg-background rounded-xl border border-border/50 p-4 space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center font-semibold">
            DM
          </div>
          <span className="text-brand-neutral-dark font-medium">
            Add new note
          </span>
        </div>

        <Textarea
          placeholder="Add internal note about this conversation..."
          value={internalNote}
          onChange={(e) => setInternalNote(e.target.value)}
          className="min-h-[80px] rounded-lg border-border/50 focus:border-brand-primary transition-colors resize-none"
        />

        {/* Tags */}
        <div className="flex items-center gap-2 flex-wrap">
          {[
            "#urgent",
            "#billing",
            "#technical",
            "#follow-up",
          ].map((tag) => (
            <motion.button
              key={tag}
              className="px-3 py-1 text-xs rounded-full border border-border/50 text-brand-neutral hover:bg-brand-primary/10 hover:text-brand-primary hover:border-brand-primary/20 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tag}
            </motion.button>
          ))}
        </div>

        <div className="flex justify-end">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button className="rounded-lg px-6">
              Add Note
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Timeline Section */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h4 className="text-xs font-medium text-brand-neutral uppercase tracking-wider">
          TIMELINE
        </h4>

        <div className="space-y-4">
          {[
            {
              id: "1",
              author: "David Miller",
              initials: "DM",
              time: "2 hours ago",
              color: "var(--brand-primary)",
              text: "Customer is interested in sensitive skin products. Recommended gentle cleanser and provided detailed skincare routine. Follow-up scheduled for next we...",
              tags: ["#skincare", "#recommendation"],
              expanded: false,
            },
            {
              id: "2",
              author: "Sarah Johnson",
              initials: "SJ",
              time: "4 hours ago",
              color: "var(--brand-accent)",
              text: "Customer reported allergic reaction to recommended product. Immediate callback required. Medical history shows sensitivity to fragrances.",
              tags: [],
              expanded: false,
            },
          ].map((note, index) => (
            <motion.div
              key={note.id}
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              {/* Timeline line */}
              <div
                className="absolute left-5 top-12 bottom-0 w-0.5"
                style={{ backgroundColor: `color-mix(in srgb, ${note.color} 30%, transparent)` }}
              />

              <div className="bg-background rounded-xl border border-border/50 hover:border-border p-4 transition-all duration-200 hover:shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-full text-white flex items-center justify-center font-semibold text-sm"
                    style={{ backgroundColor: note.color }}
                  >
                    {note.initials}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-brand-neutral-dark">
                        {note.author}
                      </span>
                      <span className="text-xs text-brand-neutral">
                        {note.time}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="ml-13">
                  <p className="text-brand-neutral-dark leading-relaxed mb-3">
                    {note.text}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {note.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs rounded-full text-brand-primary"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${note.color} 15%, transparent)`,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <motion.button
                      className="text-xs text-brand-primary hover:text-brand-primary-dark font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Read more
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );

  const renderRequestsView = () => (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <ScrollArea className="h-[calc(100vh-200px)] pr-2">
        <div className="space-y-4">
          {[
            {
              id: "1",
              timestamp: "2024-01-15 10:30 AM",
              status: "accepted",
              statusLabel: "Accepted",
              agent: "David Miller",
              duration: "2 min",
              borderColor: "var(--brand-accent)",
              bgColor: "var(--brand-accent)08",
            },
            {
              id: "2",
              timestamp: "2024-01-15 09:15 AM",
              status: "reassigned",
              statusLabel: "Reassigned",
              agent: "Sarah Johnson",
              reassignedTo: "Mike Chen",
              borderColor: "#3b82f6",
              bgColor: "#3b82f608",
            },
            {
              id: "3",
              timestamp: "2024-01-14 16:45 PM",
              status: "missed",
              statusLabel: "Missed",
              agent: null,
              description: "No agent available",
              borderColor: "#ef4444",
              bgColor: "#ef444408",
            },
          ].map((request, index) => (
            <motion.div
              key={request.id}
              className="bg-background rounded-xl border border-border/50 p-4 hover:shadow-sm transition-all duration-200"
              style={{
                borderLeft: `4px solid ${request.borderColor}`,
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className="text-xs"
                    style={{
                      backgroundColor: request.bgColor,
                      color: request.borderColor,
                      border: `1px solid ${request.borderColor}20`,
                    }}
                  >
                    {request.statusLabel}
                  </Badge>
                  <span className="text-sm text-brand-neutral">
                    {request.timestamp}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                {request.agent && (
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-brand-neutral" />
                    <span className="text-sm text-brand-neutral-dark">
                      Handled by: {request.agent}
                    </span>
                  </div>
                )}

                {request.duration && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-brand-neutral" />
                    <span className="text-sm text-brand-neutral-dark">
                      Duration: {request.duration}
                    </span>
                  </div>
                )}

                {request.reassignedTo && (
                  <div className="flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4 text-brand-neutral rotate-180" />
                    <span className="text-sm text-brand-neutral-dark">
                      Reassigned to: {request.reassignedTo}
                    </span>
                  </div>
                )}

                {request.description && (
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-brand-neutral" />
                    <span className="text-sm text-brand-neutral-dark">
                      {request.description}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </ScrollArea>
    </motion.div>
  );

  const renderCallsView = () => (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <ScrollArea className="h-[calc(100vh-200px)] pr-2">
        <div className="space-y-4">
          {mockCallHistory.map((call, index) => {
            const getCallIcon = (type: string) => {
              switch (type) {
                case "incoming":
                  return PhoneIncoming;
                case "outgoing":
                  return PhoneOutgoing;
                default:
                  return Phone;
              }
            };

            const getCallColor = (status: string) => {
              switch (status) {
                case "completed":
                  return "var(--brand-accent)";
                case "missed":
                  return "#ef4444";
                default:
                  return "var(--brand-neutral)";
              }
            };

            const CallIcon = getCallIcon(call.type);
            const callColor = getCallColor(call.status);

            return (
              <motion.div
                key={call.id}
                className="bg-background rounded-xl border border-border/50 p-4 hover:shadow-sm transition-all duration-200"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: `${callColor}15`,
                    }}
                  >
                    <CallIcon
                      className="w-6 h-6"
                      style={{ color: callColor }}
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-brand-neutral-dark capitalize">
                        {call.type} Call
                      </span>
                      <Badge
                        variant="secondary"
                        className="text-xs capitalize"
                        style={{
                          backgroundColor: `${callColor}10`,
                          color: callColor,
                        }}
                      >
                        {call.status}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-brand-neutral">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{call.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{call.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </ScrollArea>
    </motion.div>
  );

  return (
    <motion.div
      className="w-full h-full bg-background border-l border-border flex flex-col rounded-xl overflow-hidden shadow-lg mr-3"
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-background/95 backdrop-blur-sm">
        <h2 className="font-semibold text-brand-neutral-dark">
          Conversation Info
        </h2>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-extra-thin p-4">
        {renderInfoView()}
      </div>

      {/* Conversation Analytics Sheet */}
      <Sheet
        open={showConversationAnalytics}
        onOpenChange={setShowConversationAnalytics}
      >
        <SheetContent
          side="right"
          className="rounded-l-2xl w-[90vw] sm:w-[600px] md:w-[700px] p-0 flex flex-col"
        >
          <SheetHeader className="px-6 py-4 border-b border-border">
            <SheetTitle className="text-xl text-brand-neutral-dark">
              Conversation Analytics
            </SheetTitle>
            <SheetDescription className="text-xs text-brand-neutral">
              Deep dive analysis of conversation ID:
              CONV-2024-001234
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {renderConversationAnalyticsView()}
          </div>
        </SheetContent>
      </Sheet>

      {/* Consumer Analytics Sheet */}
      <Sheet
        open={showConsumerAnalytics}
        onOpenChange={setShowConsumerAnalytics}
      >
        <SheetContent
          side="right"
          className="rounded-l-2xl w-[90vw] sm:w-[600px] md:w-[700px] p-0 flex flex-col"
        >
          <SheetHeader className="px-6 py-4 border-b border-border">
            <SheetTitle className="text-xl text-brand-neutral-dark">
              Consumer Analytics
            </SheetTitle>
            <SheetDescription className="text-xs text-brand-neutral">
              Last 30 Days • All Personas • All Channels
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {renderConsumerAnalyticsView()}
          </div>
        </SheetContent>
      </Sheet>

      {/* Internal Notes Sheet */}
      <Sheet open={showNotes} onOpenChange={setShowNotes}>
        <SheetContent
          side="right"
          className="rounded-l-2xl w-[90vw] sm:w-[500px] md:w-[550px] p-0 flex flex-col"
        >
          <SheetHeader className="px-6 py-4 border-b border-border">
            <SheetTitle className="text-xl text-brand-neutral-dark">
              Internal Notes
            </SheetTitle>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {renderNotesView()}
          </div>
        </SheetContent>
      </Sheet>

      {/* Agent Transfer History Sheet */}
      {/* ================================================================
          MOCK DATA INTEGRATION - FOR UI TESTING ONLY
          ================================================================
          In real implementation, replace with actual props:
          
          1. transferHistoryData: Fetch from your session history API
             Example: GET /api/conversations/{conversationId}/transfer-history
          
          2. enterpriseUsers: Fetch from your users/agents API
             Example: GET /api/enterprise/{enterpriseId}/users
          
          3. pagination: Pass pagination state from your API response
          
          4. onFetchTransferHistory: Connect to your actual API endpoint
             Pass: consumerId, enterpriseId, page, filters
          
          5. onLoadMore: Implement pagination logic
          
          6. onApplyFilters/onClearFilters: Connect to your API with filters
          ================================================================ */}
      <AgentTransferHistory
        isOpen={showRequests}
        onClose={() => setShowRequests(false)}
        transferHistoryData={MOCK_TRANSFER_HISTORY_DATA}
        isTransferHistoryLoading={false}
        pagination={MOCK_TRANSFER_PAGINATION}
        filters={transferHistoryFilters}
        enterpriseUsers={MOCK_TRANSFER_ENTERPRISE_USERS}
        onFetchTransferHistory={async (consumerId, enterpriseId, page, append, filters) => {
          // TODO: Replace with actual API call
          // Example:
          // const response = await fetch(`/api/conversations/${consumerId}/transfer-history`, {
          //   method: 'POST',
          //   body: JSON.stringify({ enterpriseId, page, filters })
          // });
          console.log('Mock: Fetching transfer history...', { consumerId, enterpriseId, page, filters });
        }}
        onLoadMore={() => {
          // TODO: Replace with actual pagination logic
          // Example: fetchNextPage()
          console.log('Mock: Loading more transfer history...');
        }}
        onApplyFilters={async (filters) => {
          // TODO: Replace with actual filter API call
          setTransferHistoryFilters((prev) => ({ ...prev, ...filters }));
          console.log('Mock: Applying filters:', filters);
        }}
        onClearFilters={async () => {
          // TODO: Replace with actual clear filters logic
          setTransferHistoryFilters({
            eventType: null,
            agentId: null,
            startDate: null,
            endDate: null,
          });
          console.log('Mock: Clearing filters...');
        }}
      />

      {/* Call History Sheet */}
      <Sheet open={showCalls} onOpenChange={setShowCalls}>
        <SheetContent
          side="right"
          className="rounded-l-2xl w-[90vw] sm:w-[500px] md:w-[550px] p-0 flex flex-col"
        >
          <SheetHeader className="px-6 py-4 border-b border-border">
            <SheetTitle className="text-xl text-brand-neutral-dark">
              Call History
            </SheetTitle>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {renderCallsView()}
          </div>
        </SheetContent>
      </Sheet>

      {/* Consumer Details Sheet */}
      <ConsumerDetailsSheet
        isOpen={showConsumerInfo}
        onClose={() => setShowConsumerInfo(false)}
        consumer={{
          consumerId: conversation.id,
          name: conversation.name,
          phone: conversation.phone,
          channel: conversation.channel,
          status: "online",
          lastSeen: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
          totalConversations: conversation.totalSessions,
          averageResponseTime: "2m 30s",
          satisfactionRating: 4.5,
          customerSince: "2023-01-10T00:00:00Z",
          email: `${conversation.name.toLowerCase().replace(/\s+/g, ".")}@example.com`,
          labels: [
            { id: "urgent", name: "Urgent", color: "#EF4444" },
            { id: "vip", name: "VIP Customer", color: "#F59E0B" },
            { id: "support", name: "Support", color: "#3B82F6" },
          ],
          customFields: {
            company_name: "Acme Corporation",
            department: "Sales",
            account_type: "Premium",
            last_purchase: "2024-10-15",
            customer_tier: "Gold",
          },
        }}
      />
    </motion.div>
  );
}