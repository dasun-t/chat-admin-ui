import React, { useState } from "react";
import {
  MoreVertical,
  Bot,
  Menu,
  Globe,
  Book,
  Layers,
  Lock,
  Users,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import CustomToggle from "./CustomToggle";
import ChannelSettingsModal from "./ChannelSettingsModal";

interface ChatbotCardProps {
  chatbot: {
    id: string;
    name: string;
    title: string;
    image?: string;
    isActive: boolean;
    channels: {
      whatsapp: boolean;
      web: boolean;
      messenger: boolean;
      instagram: boolean;
    };
    type?: string;
    createdAt?: string;
    analytics?: {
      totalConversations: number;
      totalMessages: number;
      avgResponseTime: number;
      satisfactionScore: number;
    };
    personaType?: "external" | "internal";
    isDefault?: boolean;
  };
  onToggleActive: (id: string) => void;
  onUpdateChannels: (id: string, channels: any) => void;
  onCardClick?: (id: string) => void;
}

// Get agent type configuration
const getAgentTypeConfig = (type: string) => {
  const configs = {
    manual: {
      label: "Manual",
      icon: Bot,
      className:
        "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800",
    },
    menu: {
      label: "Menu",
      icon: Menu,
      className:
        "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-400 dark:border-purple-800",
    },
    websiteScraping: {
      label: "Web Scraping",
      icon: Globe,
      className:
        "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800",
    },
    knowledge: {
      label: "Knowledge Base",
      icon: Book,
      className:
        "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-400 dark:border-orange-800",
    },
    other: {
      label: "Other",
      icon: Layers,
      className:
        "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-950/50 dark:text-gray-400 dark:border-gray-800",
    },
  };

  return configs[type as keyof typeof configs] || configs.other;
};

export default function ChatbotCard({
  chatbot,
  onToggleActive,
  onUpdateChannels,
  onCardClick,
}: ChatbotCardProps) {
  const [isChannelModalOpen, setIsChannelModalOpen] = useState(false);

  const activeChannelsCount = Object.values(
    chatbot.channels,
  ).filter(Boolean).length;

  const agentTypeConfig = getAgentTypeConfig(
    chatbot.type || "other",
  );
  const TypeIcon = agentTypeConfig.icon;

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't trigger card click if clicking on interactive elements
    const target = e.target as HTMLElement;
    if (
      target.closest("button") ||
      target.closest('[role="switch"]')
    ) {
      return;
    }

    if (onCardClick) {
      onCardClick(chatbot.id);
    }
  };

  return (
    <div
      className="bg-background rounded-2xl shadow-lg border border-border hover:shadow-xl transition-all duration-300 group p-6 cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Header with Type Badge and Menu */}
      <div className="relative mb-6">
        {/* Agent Type Badge */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-2 flex-wrap">
            <Badge
              variant="outline"
              className={`${agentTypeConfig.className} font-medium text-xs px-2.5 py-1 border`}
            >
              <TypeIcon className="w-3 h-3 mr-1.5" />
              {agentTypeConfig.label}
            </Badge>
            
            {/* Internal/External Badge */}
            {chatbot.personaType === "internal" && (
              <Badge
                variant="secondary"
                className="bg-brand-primary/10 text-brand-primary border-brand-primary/20 font-medium text-xs px-2.5 py-1 border"
              >
                <Lock className="w-3 h-3 mr-1.5" />
                Internal
              </Badge>
            )}
            
            {chatbot.personaType === "external" && (
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800 font-medium text-xs px-2.5 py-1 border"
              >
                <Users className="w-3 h-3 mr-1.5" />
                External
              </Badge>
            )}
          </div>

          {/* Channel Settings Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setIsChannelModalOpen(true);
            }}
            className="h-8 w-8 p-0 text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary opacity-0 group-hover:opacity-100 transition-all duration-200"
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center text-center space-y-4">
        {/* Agent Image with Status Indicator */}
        <div className="relative">
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 ${
              chatbot.isActive
                ? "ring-3 ring-brand-accent ring-offset-2 ring-offset-background shadow-lg shadow-brand-accent/20"
                : "bg-brand-secondary"
            }`}
          >
            <ImageWithFallback
              src={chatbot.image}
              alt={chatbot.name}
              className="w-18 h-18 rounded-full object-cover"
            />
          </div>
          {/* Active Status Dot */}
          {chatbot.isActive && (
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-accent rounded-full border-3 border-background flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          )}
        </div>

        {/* Primary Information - Name and Title */}
        <div className="space-y-1">
          <h3 className="font-semibold text-brand-neutral-dark text-lg leading-tight">
            {chatbot.name}
          </h3>
          {chatbot.title && (
            <p className="text-brand-neutral font-medium text-sm">
              {chatbot.title}
            </p>
          )}
        </div>

        {/* Secondary Information - Channels */}
        <Badge
          variant="secondary"
          className="bg-brand-secondary/50 text-brand-neutral border border-border/50 font-normal"
        >
          {activeChannelsCount} Channel
          {activeChannelsCount !== 1 ? "s" : ""} Active
        </Badge>

        {/* Toggle Control */}
        <div className="w-full pt-2 border-t border-border/30">
          <div className="flex items-center justify-between">
            <span className="text-sm text-brand-neutral-dark font-medium">
              Agent Status
            </span>
            <CustomToggle
              checked={chatbot.isActive}
              onCheckedChange={() => onToggleActive(chatbot.id)}
            />
          </div>
        </div>
      </div>

      {/* Channel Settings Modal */}
      <ChannelSettingsModal
        isOpen={isChannelModalOpen}
        onClose={() => setIsChannelModalOpen(false)}
        chatbot={chatbot}
        onUpdateChannels={onUpdateChannels}
      />
    </div>
  );
}