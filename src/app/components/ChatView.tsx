"use client";

import React, { useState } from "react";
import { ConversationView } from "./ConversationView";
import { cn } from "./ui/utils";

interface Message {
  id: string;
  content: string;
  sender: "user" | "agent" | "bot";
  timestamp: string;
  isRead?: boolean;
}

interface ChatViewProps {
  conversationId?: string;
  contactName?: string;
  contactPhone?: string;
  conversationType?:
    | "agent"
    | "bot"
    | "lead"
    | "customer"
    | "prospect";
  showContactInfo?: boolean;
  setShowContactInfo?: (show: boolean) => void;
  draftMessage?: string;
  onDraftMessageChange?: (message: string) => void;
}

export default function ChatView({
  conversationId,
  contactName = "Select a conversation",
  contactPhone = "",
  conversationType = "agent",
  showContactInfo = false,
  setShowContactInfo,
  draftMessage = "",
  onDraftMessageChange,
}: ChatViewProps) {
  const [showInfoPanel, setShowInfoPanel] = useState(showContactInfo);

  // Create a mock conversation object that matches ConversationView interface
  const mockConversation = {
    id: conversationId || "",
    name: contactName || "Unknown Contact",
    phone: contactPhone || "",
    lastMessage: "Last message content",
    timestamp: "10:30 AM",
    status: "active",
    tags: ["customer", "priority"],
    agentLive: true,
    channel: "whatsapp" as const,
    chatType: conversationType === "bot" ? "bot" as const : "agent" as const,
    totalSessions: 5,
    callRequestStatus: null as const,
  };

  const handleToggleInfoPanel = () => {
    const newState = !showInfoPanel;
    setShowInfoPanel(newState);
    if (setShowContactInfo) {
      setShowContactInfo(newState);
    }
  };

  // Show empty state when no conversation is selected
  if (!conversationId) {
    return (
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <div className="bg-background rounded-2xl shadow-lg border border-border flex flex-col h-full mx-4 overflow-hidden">
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-brand-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                Select a conversation
              </h3>
              <p className="text-brand-neutral">
                Choose a conversation from the left panel to start chatting
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ConversationView
      conversation={mockConversation}
      showInfoPanel={showInfoPanel}
      onToggleInfoPanel={handleToggleInfoPanel}
      draftMessage={draftMessage}
      onDraftMessageChange={onDraftMessageChange}
    />
  );
}