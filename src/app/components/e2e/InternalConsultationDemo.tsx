import React, { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import { MessageSquare, ArrowLeft } from "lucide-react";
import { InternalChatSheet } from "./InternalChatSheet";
import { InternalChatPopover } from "./InternalChatPopover";
import { MessageActionMenu } from "./MessageActionMenu";
import { SidebarInternalSupport } from "./SidebarInternalSupport";
import { useInternalConsultation } from "../../hooks/useInternalConsultation";
import { defaultInternalPersonas } from "../../data/mockInternalPersonas";
import type { InternalPersona, Message } from "../../types/internal-persona";

export function InternalConsultationDemo() {
  const [mainChatInput, setMainChatInput] = useState("");
  const [selectedPersona, setSelectedPersona] = useState<InternalPersona | null>(null);
  const [demoMode, setDemoMode] = useState<"sheet" | "popover">("sheet");

  const {
    activeConsultation,
    isSheetOpen,
    isPopoverOpen,
    messages,
    startConsultation,
    sendMessage,
    closeConsultation,
  } = useInternalConsultation();

  // Mock customer messages for demo
  const mockMessages: Message[] = [
    {
      id: "msg-1",
      content: "Hi, I need information about business loan interest rates for amounts over $500,000.",
      sender: "user",
      timestamp: "10:30 AM",
    },
    {
      id: "msg-2",
      content: "Can you tell me what the requirements are?",
      sender: "user",
      timestamp: "10:31 AM",
    },
    {
      id: "msg-3",
      content: "I'm not sure about the exact policies for large business loans. Let me check with our head office.",
      sender: "agent",
      timestamp: "10:32 AM",
    },
  ];

  const handleConsultPersona = (persona: InternalPersona, contextMessage: string) => {
    setSelectedPersona(persona);
    startConsultation(
      persona,
      "demo-conversation-123",
      "demo-agent-456",
      contextMessage,
      demoMode === "sheet"
    );
  };

  const handleSidebarPersonaSelect = (persona: InternalPersona) => {
    setSelectedPersona(persona);
    startConsultation(
      persona,
      "demo-conversation-123",
      "demo-agent-456",
      undefined,
      demoMode === "sheet"
    );
  };

  const handleMessageClick = (messageContent: string) => {
    // Append to main chat input
    setMainChatInput((prev) => {
      if (prev) {
        return `${prev}\n\n${messageContent}`;
      }
      return messageContent;
    });
  };

  const handleClose = () => {
    closeConsultation();
    setSelectedPersona(null);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-brand-neutral-dark mb-2">
            Internal Consultation System Demo
          </h1>
          <p className="text-brand-neutral">
            Test the internal consultation feature with mock data
          </p>
        </div>

        {/* Mode Selector */}
        <Card className="p-6">
          <h2 className="font-semibold text-brand-neutral-dark mb-4">Demo Mode</h2>
          <div className="flex gap-4">
            <Button
              variant={demoMode === "sheet" ? "default" : "outline"}
              onClick={() => setDemoMode("sheet")}
            >
              Sheet Mode (Conversation Page)
            </Button>
            <Button
              variant={demoMode === "popover" ? "default" : "outline"}
              onClick={() => setDemoMode("popover")}
            >
              Popover Mode (Other Pages)
            </Button>
          </div>
        </Card>

        {/* Sidebar Internal Support Demo */}
        <Card className="p-6">
          <h2 className="font-semibold text-brand-neutral-dark mb-4">
            1. Sidebar Internal Support
          </h2>
          <p className="text-sm text-brand-neutral mb-4">
            Click to open persona selector (simulates sidebar button)
          </p>
          <div className="max-w-xs">
            <SidebarInternalSupport
              isCollapsed={false}
              onSelectPersona={handleSidebarPersonaSelect}
            />
          </div>
        </Card>

        {/* Message Action Menu Demo */}
        <Card className="p-6">
          <h2 className="font-semibold text-brand-neutral-dark mb-4">
            2. Message Action Menu (Contextual)
          </h2>
          <p className="text-sm text-brand-neutral mb-4">
            Hover over messages to see the three-dot menu and select a persona
          </p>
          <div className="space-y-4 max-w-2xl">
            {mockMessages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "agent" ? "justify-end" : "justify-start"
                }`}
              >
                <div className="relative group max-w-[80%]">
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.sender === "agent"
                        ? "bg-brand-primary text-white"
                        : "bg-card border border-border"
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === "agent"
                          ? "text-white/70"
                          : "text-brand-neutral"
                      }`}
                    >
                      {message.timestamp}
                    </p>
                  </div>
                  <MessageActionMenu
                    message={message}
                    side={message.sender === "agent" ? "right" : "left"}
                    internalPersonas={defaultInternalPersonas}
                    onConsultPersona={handleConsultPersona}
                    agentHasActiveControl={true}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Main Chat Input Demo */}
        <Card className="p-6">
          <h2 className="font-semibold text-brand-neutral-dark mb-4">
            3. Main Chat Input
          </h2>
          <p className="text-sm text-brand-neutral mb-4">
            When you click messages in the internal chat, they will appear here
          </p>
          <textarea
            value={mainChatInput}
            onChange={(e) => setMainChatInput(e.target.value)}
            placeholder="Agent reply..."
            className="w-full min-h-[120px] p-4 border border-border rounded-xl bg-background focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none"
          />
        </Card>

        {/* Status */}
        {activeConsultation && (
          <Card className="p-6 bg-brand-primary/5 border-brand-primary/20">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-5 w-5 text-brand-primary" />
              <div>
                <h3 className="font-semibold text-brand-neutral-dark">
                  Active Consultation
                </h3>
                <p className="text-sm text-brand-neutral">
                  Consulting with {selectedPersona?.name} •{" "}
                  <Badge variant="secondary" className="text-xs">
                    {messages.length} messages
                  </Badge>
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Internal Chat Sheet */}
      <InternalChatSheet
        isOpen={isSheetOpen}
        persona={selectedPersona}
        contextMessage={activeConsultation?.contextMessage}
        messages={messages}
        onClose={handleClose}
        onSendMessage={sendMessage}
        onMessageClick={handleMessageClick}
      />

      {/* Internal Chat Popover */}
      <InternalChatPopover
        isOpen={isPopoverOpen}
        persona={selectedPersona}
        messages={messages}
        onClose={handleClose}
        onSendMessage={sendMessage}
        onMessageClick={handleMessageClick}
      />
    </div>
  );
}
