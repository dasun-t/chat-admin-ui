"use client";
import { useState, useRef, useEffect } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Bot,
  User,
  Globe,
  MessageCircle,
  Phone,
  Instagram,
  X,
  Plus,
} from "lucide-react";
import { cn } from "./ui/utils";

// Legacy interface for backward compatibility with ConversationsPanel
export interface ContactCardProps {
  id: string;
  name: string;
  phoneNumber: string;
  conversationType: "bot" | "agent" | "assistant";
  channel: "web" | "whatsapp" | "messenger" | "instagram";
  labels: Array<
    "important" | "follow-up" | "new-client" | "lead" | "paid"
  >;
  lastMessage?: string;
  timestamp: string;
  isActive?: boolean;
  isAgentLive?: boolean;
  isSelected?: boolean;
  onClick?: () => void;
  unreadCount?: number;
}

// New types for the updated component
type ConversationType = "bot" | "agent" | "assistant";
type Channel = "web" | "messenger" | "whatsapp" | "instagram";
type Label =
  | "Important"
  | "Follow Up"
  | "New client"
  | "Lead"
  | "Paid";

interface Contact {
  id: string;
  name: string;
  phone: string;
  conversationType: ConversationType;
  channel: Channel;
  labels: Label[];
  isAgentEngaged: boolean;
  engagedAgentName?: string;
  unreadCount?: number;
}

interface NewContactCardProps {
  contact: Contact;
  isActive?: boolean;
  isSelected?: boolean;
  onClick?: () => void;
}

const channelConfigs = {
  web: {
    icon: Globe,
    className:
      "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-950/50 dark:text-gray-400 dark:border-gray-800",
  },
  messenger: {
    icon: MessageCircle,
    className:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800",
  },
  whatsapp: {
    icon: Phone,
    className:
      "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800",
  },
  instagram: {
    icon: Instagram,
    className:
      "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/50 dark:text-pink-400 dark:border-pink-800",
  },
};

const conversationConfigs = {
  bot: {
    icon: Bot,
    className:
      "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-400 dark:border-orange-800",
  },
  agent: {
    icon: User,
    className:
      "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-400 dark:border-indigo-800",
  },
  assistant: {
    icon: User,
    className:
      "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-400 dark:border-purple-800",
  },
};

const labelConfigs = {
  Important: {
    className:
      "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-800",
  },
  "Follow Up": {
    className:
      "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950/50 dark:text-yellow-400 dark:border-yellow-800",
  },
  "New client": {
    className:
      "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800",
  },
  Lead: {
    className:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800",
  },
  Paid: {
    className:
      "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-400 dark:border-purple-800",
  },
};

// Map legacy labels to new labels
const legacyLabelMap: Record<string, Label> = {
  important: "Important",
  "follow-up": "Follow Up",
  "new-client": "New client",
  lead: "Lead",
  paid: "Paid",
};

const availableLabels: Label[] = [
  "Important",
  "Follow Up",
  "New client",
  "Lead",
  "Paid",
];

export function ContactCard(props: ContactCardProps) {
  // Handle legacy props structure from ConversationsPanel
  const {
    id,
    name,
    phoneNumber,
    conversationType,
    channel,
    labels: legacyLabels,
    isActive = false,
    isSelected = false,
    onClick,
    unreadCount = 0,
    isAgentLive = false,
  } = props;

  // Convert legacy labels to new format
  const [labels, setLabels] = useState<Label[]>(
    legacyLabels
      ? legacyLabels.map(
          (label) => legacyLabelMap[label] || "Lead",
        )
      : [],
  );
  const [showLabelMenu, setShowLabelMenu] = useState(false);
  const labelMenuRef = useRef<HTMLDivElement>(null);

  const ChannelIcon = channelConfigs[channel].icon;
  const ConversationIcon =
    conversationConfigs[conversationType].icon;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        labelMenuRef.current &&
        !labelMenuRef.current.contains(event.target as Node)
      ) {
        setShowLabelMenu(false);
      }
    };
    if (showLabelMenu) {
      document.addEventListener(
        "mousedown",
        handleClickOutside,
      );
    }
    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
    };
  }, [showLabelMenu]);

  const addLabel = (label: Label) => {
    if (!labels.includes(label)) {
      setLabels([...labels, label]);
    }
    setShowLabelMenu(false);
  };

  const removeLabel = (labelToRemove: Label) => {
    setLabels(
      labels.filter((label) => label !== labelToRemove),
    );
  };

  const availableLabelsToAdd = availableLabels.filter(
    (label) => !labels.includes(label),
  );

  return (
    <Card
      className={cn(
        "p-4 pb-2 rounded-xl border transition-all duration-200 relative cursor-pointer hover:shadow-lg border-l-4",
        isSelected
          ? "border-l-brand-primary shadow-lg ring-1 ring-brand-primary/20"
          : "border-l-transparent hover:border-l-brand-primary/40 border-border hover:border-border",
      )}
      onClick={onClick}
    >
      {/* Main Content - 4 Rows */}
      <div className="flex flex-col gap-2">
        {/* Row 1: Name + Channel Icon */}
        <div className="flex items-center justify-between gap-3">
          <h3
            className={cn(
              "flex-1 min-w-0 truncate font-semibold",
              isSelected
                ? "text-brand-primary-dark"
                : "text-brand-neutral-dark",
            )}
          >
            {name}
          </h3>
          <div
            className={cn(
              "p-1.5 rounded-md flex-shrink-0",
              channelConfigs[channel].className,
            )}
          >
            <ChannelIcon className="w-4 h-4" />
          </div>
        </div>

        {/* Row 2: Phone Number */}
        <div className="flex items-center">
          <p
            className={cn(
              "text-sm truncate",
              isSelected
                ? "text-brand-primary"
                : "text-brand-neutral",
            )}
          >
            {phoneNumber}
          </p>
        </div>

        {/* Row 3: Last Message + Agent/Sprout Badge */}
        <div className="flex items-start gap-2 min-h-[20px]">
          {props.lastMessage && (
            <p className="flex-1 min-w-0 text-sm text-muted-foreground truncate w-10">
              {props.lastMessage}
            </p>
          )}
          <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
            {conversationType === "agent" && isAgentLive && (
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800 text-xs px-2 py-0.5 whitespace-nowrap"
              >
                Agent:{" "}
                {props.isAgentLive ? "Live Agent" : "Agent"}
              </Badge>
            )}
            {(conversationType === "bot" ||
              conversationType === "assistant") && (
              <Badge
                variant="outline"
                className="bg-brand-primary/10 text-brand-primary border-brand-primary/30 dark:bg-brand-primary/20 dark:text-brand-primary-light dark:border-brand-primary/40 text-xs px-2 py-0.5 flex items-center gap-1 whitespace-nowrap"
              >
                <Bot className="w-3 h-3" />
                Sprout
              </Badge>
            )}
            {unreadCount > 0 && (
              <Badge className="bg-brand-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full min-w-[20px] h-5 flex items-center justify-center">
                {unreadCount > 99 ? "99+" : unreadCount}
              </Badge>
            )}
          </div>
        </div>

        {/* Row 4: Labels + Date */}
        <div className="flex items-center justify-between gap-3 mt-1 flex-wrap">
          {/* Labels Section */}
          <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0">
            {labels.map((label) => (
              <Badge
                key={label}
                variant="outline"
                className={cn(
                  "text-xs px-2 py-0.5 rounded-md border transition-all duration-150 hover:shadow-sm",
                  labelConfigs[label].className,
                )}
              >
                {label}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeLabel(label);
                  }}
                  className="ml-1 hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
            {availableLabelsToAdd.length > 0 && (
              <div className="relative" ref={labelMenuRef}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowLabelMenu(!showLabelMenu);
                  }}
                  className={cn(
                    "h-6 text-xs border-dashed border-border text-muted-foreground hover:border-border hover:text-foreground",
                    labels.length <= 1 ? "" : "px-2",
                  )}
                >
                  <Plus className="w-3 h-3" />
                  {labels.length <= 1 && (
                    <span className="ml-1">Add Label</span>
                  )}
                </Button>
                {showLabelMenu && (
                  <div className="absolute top-full left-0 mt-1 bg-background border border-border rounded-md shadow-lg z-10 min-w-32">
                    {availableLabelsToAdd.map((label) => (
                      <button
                        key={label}
                        onClick={(e) => {
                          e.stopPropagation();
                          addLabel(label);
                        }}
                        className="block w-full text-left px-3 py-2 text-xs hover:bg-accent hover:text-accent-foreground first:rounded-t-md last:rounded-b-md"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Timestamp */}
          <div className="flex-shrink-0">
            <p className="text-xs text-muted-foreground whitespace-nowrap">
              {props.timestamp}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default ContactCard;