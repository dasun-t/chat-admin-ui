/*
 * (C) Copyright 2010-2025 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 *  These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import {
  User,
  Phone,
  Copy,
  Check,
  MessageCircle,
  Globe,
  Instagram,
  MessageSquare,
  Mail,
  MapPin,
  Calendar,
  Clock,
  Tag,
  Hash,
  Activity,
} from "lucide-react";
import { toast } from "sonner@2.0.3";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface ConsumerLabel {
  id: string;
  name: string;
  color: string;
}

interface CustomFields {
  [key: string]: string | number | boolean;
}

interface ConsumerData {
  consumerId: string;
  name: string;
  phone: string;
  email?: string;
  channel: "web" | "messenger" | "whatsapp" | "instagram";
  status?: "online" | "offline";
  lastSeen?: string;
  totalConversations?: number;
  averageResponseTime?: string;
  satisfactionRating?: number;
  customerSince?: string;
  labels?: ConsumerLabel[];
  customFields?: CustomFields;
}

interface ConsumerDetailsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  consumer: ConsumerData | null;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Format phone number for display
 */
const formatPhoneNumber = (phone: string): string => {
  // Remove any non-digit characters
  const cleaned = phone.replace(/\D/g, "");

  // Format based on length (assuming US/international format)
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  } else if (cleaned.length === 11 && cleaned[0] === "1") {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  } else if (cleaned.length > 10) {
    // International format
    return `+${cleaned.slice(0, cleaned.length - 10)} ${cleaned.slice(cleaned.length - 10, cleaned.length - 7)}-${cleaned.slice(cleaned.length - 7, cleaned.length - 4)}-${cleaned.slice(cleaned.length - 4)}`;
  }
  return phone; // Return original if can't format
};

/**
 * Copy text to clipboard
 */
const copyToClipboard = async (text: string, label: string = "Text") => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard`, {
      duration: 2000,
      position: "bottom-center",
    });
    return true;
  } catch (error) {
    toast.error(`Failed to copy ${label.toLowerCase()}`, {
      duration: 2000,
      position: "bottom-center",
    });
    return false;
  }
};

/**
 * Get channel icon and color
 */
const getChannelInfo = (channel: string) => {
  switch (channel) {
    case "whatsapp":
      return {
        icon: MessageCircle,
        color: "#25D366",
        name: "WhatsApp",
      };
    case "web":
      return {
        icon: Globe,
        color: "var(--brand-primary)",
        name: "Website",
      };
    case "messenger":
      return {
        icon: MessageSquare,
        color: "#006AFF",
        name: "Messenger",
      };
    case "instagram":
      return {
        icon: Instagram,
        color: "#E4405F",
        name: "Instagram",
      };
    default:
      return {
        icon: Globe,
        color: "var(--brand-neutral)",
        name: "Unknown",
      };
  }
};

/**
 * Format date/time for display
 */
const formatDateTime = (dateString: string | undefined): string => {
  if (!dateString) return "N/A";

  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    // Less than 1 minute
    if (diffInSeconds < 60) {
      return "Just now";
    }

    // Less than 1 hour
    if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
    }

    // Less than 24 hours
    if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
    }

    // Less than 7 days
    if (diffInSeconds < 604800) {
      const days = Math.floor(diffInSeconds / 86400);
      return `${days} ${days === 1 ? "day" : "days"} ago`;
    }

    // Otherwise return formatted date
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch (error) {
    return dateString;
  }
};

// ============================================================================
// COMPONENTS
// ============================================================================

/**
 * Copyable Field Component
 */
interface CopyableFieldProps {
  label: string;
  value: string;
  icon: React.ElementType;
  copyValue?: string;
}

const CopyableField: React.FC<CopyableFieldProps> = ({
  label,
  value,
  icon: Icon,
  copyValue,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const textToCopy = copyValue || value;
    const success = await copyToClipboard(textToCopy, label);

    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/40 hover:border-border hover:bg-muted/50 transition-all duration-200 group">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
          <Icon className="w-4 h-4 text-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
          <p className="text-sm text-foreground truncate">{value}</p>
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0"
        onClick={handleCopy}
      >
        {copied ? (
          <Check className="w-4 h-4 text-brand-accent" />
        ) : (
          <Copy className="w-4 h-4 text-muted-foreground" />
        )}
      </Button>
    </div>
  );
};

/**
 * Stat Card Component
 */
interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ElementType;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon: Icon, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className="bg-background rounded-lg border border-border/60 p-4 hover:shadow-sm hover:border-border transition-all duration-200"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-brand-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
          <p className="text-lg text-foreground truncate">{value}</p>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Main Consumer Details Sheet Component
 */
export function ConsumerDetailsSheet({
  isOpen,
  onClose,
  consumer,
}: ConsumerDetailsSheetProps) {
  if (!consumer) return null;

  const channelInfo = getChannelInfo(consumer.channel);
  const ChannelIcon = channelInfo.icon;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:w-[450px] p-0">
        <div className="flex flex-col h-full">
          {/* Header */}
          <SheetHeader className="px-6 pt-6 pb-4 border-b border-border/60">
            <SheetTitle className="text-xl">Consumer Details</SheetTitle>
            <SheetDescription className="text-sm text-muted-foreground">
              Comprehensive information about the consumer
            </SheetDescription>
          </SheetHeader>

          {/* Content */}
          <ScrollArea className="flex-1">
            <div className="px-6 py-4 space-y-6">
              {/* Consumer Profile Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-background rounded-xl border border-border/60 p-4"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-brand-primary/15 text-brand-primary flex items-center justify-center">
                      <span className="text-2xl">
                        {consumer.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    {/* Status Indicator */}
                    {consumer.status && (
                      <div
                        className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-background ${
                          consumer.status === "online"
                            ? "bg-brand-accent"
                            : "bg-muted-foreground"
                        } ${consumer.status === "online" ? "animate-pulse" : ""}`}
                        title={consumer.status === "online" ? "Online" : "Offline"}
                      />
                    )}
                  </div>

                  {/* Name and Last Seen */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg text-foreground truncate mb-1">
                      {consumer.name}
                    </h3>
                    {consumer.lastSeen && (
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>Last seen {formatDateTime(consumer.lastSeen)}</span>
                      </div>
                    )}
                    {/* Channel Badge */}
                    <div className="flex items-center gap-2 mt-2">
                      <div
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-white text-xs"
                        style={{ backgroundColor: channelInfo.color }}
                      >
                        <ChannelIcon className="w-3 h-3" />
                        <span>{channelInfo.name}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Stats Overview */}
              {(consumer.totalConversations ||
                consumer.averageResponseTime ||
                consumer.satisfactionRating) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="space-y-3"
                >
                  <h4 className="text-sm text-muted-foreground flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Stats Overview
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {consumer.totalConversations !== undefined && (
                      <StatCard
                        label="Total Conversations"
                        value={consumer.totalConversations}
                        icon={MessageCircle}
                        delay={0.15}
                      />
                    )}
                    {consumer.averageResponseTime && (
                      <StatCard
                        label="Avg Response Time"
                        value={consumer.averageResponseTime}
                        icon={Clock}
                        delay={0.2}
                      />
                    )}
                  </div>
                  {consumer.satisfactionRating !== undefined && (
                    <StatCard
                      label="Satisfaction Rating"
                      value={`${consumer.satisfactionRating}/5.0`}
                      icon={Activity}
                      delay={0.25}
                    />
                  )}
                </motion.div>
              )}

              {/* Basic Information */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="space-y-3"
              >
                <h4 className="text-sm text-muted-foreground flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Basic Information
                </h4>
                <div className="space-y-2">
                  <CopyableField
                    label="Phone Number"
                    value={formatPhoneNumber(consumer.phone)}
                    icon={Phone}
                    copyValue={consumer.phone}
                  />
                  <CopyableField
                    label="Consumer ID"
                    value={consumer.consumerId}
                    icon={Hash}
                  />
                  {consumer.email && (
                    <CopyableField
                      label="Email"
                      value={consumer.email}
                      icon={Mail}
                    />
                  )}
                  {consumer.customerSince && (
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/40">
                      <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">
                          Customer Since
                        </p>
                        <p className="text-sm text-foreground">
                          {formatDateTime(consumer.customerSince)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Labels */}
              {consumer.labels && consumer.labels.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                  className="space-y-3"
                >
                  <h4 className="text-sm text-muted-foreground flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    Labels
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {consumer.labels.map((label, index) => (
                      <motion.div
                        key={label.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2, delay: 0.35 + index * 0.05 }}
                      >
                        <Badge
                          variant="secondary"
                          className="px-3 py-1.5 text-xs"
                          style={{
                            backgroundColor: `${label.color}20`,
                            color: label.color,
                            borderColor: `${label.color}40`,
                          }}
                        >
                          {label.name}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Custom Fields */}
              {consumer.customFields && Object.keys(consumer.customFields).length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  className="space-y-3"
                >
                  <h4 className="text-sm text-muted-foreground flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Custom Fields
                  </h4>
                  <div className="space-y-2">
                    {Object.entries(consumer.customFields).map(([key, value], index) => (
                      <motion.div
                        key={key}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: 0.45 + index * 0.05 }}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/40"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-muted-foreground mb-0.5 capitalize">
                            {key.replace(/_/g, " ")}
                          </p>
                          <p className="text-sm text-foreground truncate">
                            {String(value)}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Empty States */}
              {!consumer.labels?.length && !consumer.customFields && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                  className="text-center py-8"
                >
                  <div className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center mx-auto mb-3">
                    <User className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    No additional information available
                  </p>
                </motion.div>
              )}
            </div>
          </ScrollArea>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default ConsumerDetailsSheet;
