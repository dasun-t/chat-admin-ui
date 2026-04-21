"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { ConversationInfoPanel } from "./conversation-info-panel";
import { CallRequestDialog } from "./call-request-dialog";
import { ChatReplySection } from "./chat-reply-section";
import ChatMessages from "./ChatMessages";
import { ChatMessageSession } from "../layouts/Conversations";
import { useInternalPersonaContext } from "../contexts/InternalPersonaContext";
import { defaultInternalPersonas } from "../data/mockInternalPersonas";
import type { InternalPersona } from "../types/internal-persona";
import {
  Download,
  Phone,
  Info,
} from "lucide-react";
import { downloadChatAsPDF } from "@/utils/pdfGenerator";
import { mockConversationForPDF } from "@/data/mockConversationData";
import { toast } from "sonner";

interface Message {
  id: string;
  content: string;
  sender: "user" | "agent" | "bot";
  timestamp: string;
  type?: "text" | "image" | "file";
  fileName?: string;
  fileSize?: string;
  imageUrl?: string;
  isRead?: boolean;
}

interface Conversation {
  id: string;
  name: string;
  phone: string;
  lastMessage: string;
  timestamp: string;
  status: string;
  tags: string[];
  agentLive: boolean;
  channel: "web" | "messenger" | "whatsapp" | "instagram";
  chatType: "bot" | "agent";
  totalSessions: number;
  callRequestStatus: "pending" | "accepted" | "declined" | null;
}

interface ConversationViewProps {
  conversation: Conversation;
  showInfoPanel: boolean;
  onToggleInfoPanel: () => void;
  draftMessage?: string;
  onDraftMessageChange?: (message: string) => void;
}

// Mock messages with different types for ChatMessages component
const mockChatMessagesData: ChatMessageSession[] = [
  {
    messageId: "1",
    content: "Hi! I'm interested in your skincare products. Can you help me?",
    role: "user",
    created_on: new Date("2025-11-02T10:30:00"),
    content_type: "TEXT",
  },
  {
    messageId: "2",
    content: "Hello! I'd be happy to help you with our skincare products. What specific concerns are you looking to address?",
    role: "agent",
    created_on: new Date("2025-11-02T10:31:00"),
    content_type: "TEXT",
    agent_display_name: "Sarah Johnson",
  },
  {
    messageId: "3",
    content: "I have sensitive skin and I'm looking for a gentle cleanser.",
    role: "user",
    created_on: new Date("2025-11-02T10:32:00"),
    content_type: "TEXT",
  },
  {
    messageId: "4",
    content: "Perfect! I recommend our **Gentle Foaming Face Wash**. It's formulated specifically for sensitive skin with natural ingredients like:\\n\\n1. Aloe vera\\n2. Chamomile\\n3. Green tea extract\\n\\nWould you like to know more about the ingredients?",
    role: "agent",
    created_on: new Date("2025-11-02T10:33:00"),
    content_type: "TEXT",
    agent_display_name: "Sarah Johnson",
  },
  {
    messageId: "5",
    content: "That sounds great! How much does it cost?",
    role: "user",
    created_on: new Date("2025-11-02T10:34:00"),
    content_type: "TEXT",
  },
  {
    messageId: "6",
    content: "The Gentle Foaming Face Wash is **$24.99** for a 200ml bottle. We also have a promotion right now - buy 2 and get 15% off!\\n\\nCheck out our full catalog: https://example.com/catalog",
    role: "agent",
    created_on: new Date("2025-11-02T10:35:00"),
    content_type: "TEXT",
    agent_display_name: "Sarah Johnson",
  },
  {
    messageId: "7",
    content: "[-33.8688, 151.2093]",
    role: "user",
    created_on: new Date("2025-11-02T10:36:00"),
    content_type: "LOCATION",
  },
  {
    messageId: "8",
    content: "Thanks for sharing your location! I can see you're in Sydney. We offer free shipping to your area!",
    role: "agent",
    created_on: new Date("2025-11-02T10:37:00"),
    content_type: "TEXT",
    agent_display_name: "Sarah Johnson",
  },
  {
    messageId: "9",
    content: "Perfect! Can I get 3 bottles then?",
    role: "user",
    created_on: new Date("2025-11-02T10:38:00"),
    content_type: "TEXT",
  },
  {
    messageId: "10",
    content: "Absolutely! Let me process your order for 3 bottles. Your total with the discount will be **$63.72** (including free shipping). I'll send you the payment link now.",
    role: "assistant",
    created_on: new Date("2025-11-02T10:39:00"),
    content_type: "TEXT",
  },
];

export function ConversationView({
  conversation,
  showInfoPanel,
  onToggleInfoPanel,
  draftMessage = "",
  onDraftMessageChange,
}: ConversationViewProps) {
  const [showCallDialog, setShowCallDialog] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessageSession[]>(mockChatMessagesData);
  
  // Get context for triggering internal consultations
  const { selectPersona } = useInternalPersonaContext();
  
  // Media popup state for viewing images/videos/documents
  const [showPopUp, setShowPopUp] = useState<{
    view: boolean;
    file: {
      type: string;
      url: any;
      useDirectUrl?: boolean;
    } | null;
  }>({
    view: false,
    file: null,
  });

  const handleSendMessage = (msg: string, files?: File[]) => {
    if (msg.trim() || files?.length) {
      // Add user message
      const newMessage: Message = {
        id: `msg-${Date.now()}`,
        content: msg,
        sender: "agent",
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }),
        type: "text",
        isRead: false,
      };
      setMessages((prev) => [...prev, newMessage]);

      // Clear draft message after sending
      if (onDraftMessageChange) {
        onDraftMessageChange("");
      }

      // Simulate agent typing and response
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const autoReply: Message = {
          id: `msg-${Date.now()}-reply`,
          content: "Thank you for your message! How else can I assist you?",
          sender: "user",
          timestamp: new Date().toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          }),
          type: "text",
          isRead: false,
        };
        setMessages((prev) => [...prev, autoReply]);
      }, 2000);
    }
  };

  const handleCloseSession = () => {
    console.log("Closing session for conversation:", conversation.id);
    // Add your session close logic here
  };

  // Internal Consultation Handler - triggers context which is handled in ConversationsPage
  const handleConsultPersona = (persona: InternalPersona, contextMessage: string) => {
    // This triggers the internal chat panel which is now managed at ConversationsPage level
    selectPersona(persona, contextMessage);
    
    // Close info panel if it's open to make room for internal chat panel
    if (showInfoPanel) {
      onToggleInfoPanel();
    }
    
    toast.info(`Opening consultation with ${persona.name}...`);
  };

  // Mock quick replies
  const mockQuickReplies = [
    "Hello! How can I help you today?",
    "Thank you for contacting us!",
    "Our working hours are Monday to Friday, 9 AM to 6 PM EST.",
    "I'll follow up with you shortly regarding your request.",
  ];

  return (
    <div className="flex flex-1 h-full min-w-0 overflow-hidden">
      {/* Chat Area */}
      <motion.div
        className="flex-1 flex flex-col px-4 min-w-0"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl h-full flex flex-col shadow-lg overflow-hidden">
          {/* Chat Header */}
          <motion.div
            className="p-6 border-b border-border/50"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex flex-wrap items-center justify-between gap-y-4 gap-x-20 ">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {/* Animated avatar with status indicator */}
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.05 }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                    }}
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center shadow-md">
                      <span className="text-primary-foreground font-semibold text-sm">
                        {conversation.name
                          .charAt(0)
                          .toUpperCase()}
                      </span>
                    </div>
                    <motion.div
                      className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-card"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        delay: 0.3,
                        type: "spring",
                      }}
                    />
                  </motion.div>
                  <div>
                    <h2 className="font-semibold text-lg">
                      {conversation.name}
                    </h2>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span>Online</span>
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {conversation.agentLive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                      }}
                    >
                      <Badge
                        variant="default"
                        className="bg-green-100 text-green-800 text-xs px-3 py-1 shadow-sm"
                      >
                        <motion.div
                          className="w-2 h-2 bg-green-500 rounded-full mr-2"
                          animate={{ opacity: [1, 0.5, 1] }}
                          transition={{
                            duration: 2,
                            repeat: Number.POSITIVE_INFINITY,
                          }}
                        />
                        Agent Live: David Miller
                      </Badge>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <TooltipProvider>
                <div className="flex items-center justify-between gap-3">
                  {/* Download Button with Tooltip */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-brand-neutral hover:text-brand-primary hover:bg-brand-primary/10 dark:hover:text-brand-primary-light transition-colors"
                          onClick={async () => {
                            try {
                              toast.info("Generating PDF, please wait...");
                              await downloadChatAsPDF(mockConversationForPDF);
                              toast.success("PDF downloaded successfully!");
                            } catch (error) {
                              console.error("Error downloading PDF:", error);
                              toast.error("Failed to generate PDF. Please try again.");
                            }
                          }}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Download Chat History</p>
                    </TooltipContent>
                  </Tooltip>

                  {/* Call Button - WhatsApp only */}
                  {conversation.channel === "whatsapp" && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowCallDialog(true)}
                            className="border-brand-primary/30 text-brand-neutral hover:text-brand-primary hover:border-brand-primary hover:bg-brand-primary/5 dark:hover:text-brand-primary-light transition-colors"
                          >
                            <Phone className="w-4 h-4 mr-2" />
                            Request Call
                          </Button>
                        </motion.div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Request Voice Call</p>
                      </TooltipContent>
                    </Tooltip>
                  )}

                  {/* Info Button */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={onToggleInfoPanel}
                          className={`transition-colors ${
                            showInfoPanel
                              ? "bg-brand-primary text-white hover:bg-brand-primary/90"
                              : "text-brand-neutral hover:text-brand-primary hover:bg-brand-primary/10 dark:hover:text-brand-primary-light"
                          }`}
                        >
                          <Info className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Contact Details</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </TooltipProvider>
            </div>
          </motion.div>

          {/* Messages - With subtle pattern background */}
          <div
            className="flex-1 overflow-y-auto scrollbar-extra-thin scrollbar-auto-hide py-4 relative chat-pattern-dots"
          >
            {/* Render messages using ChatMessages component */}
            {chatMessages.map((msg, index) => (
              <ChatMessages
                key={msg.messageId}
                index={index}
                message={msg}
                showPopUp={showPopUp}
                setShowPopUp={setShowPopUp}
                internalPersonas={defaultInternalPersonas}
                onConsultPersona={handleConsultPersona}
                agentHasActiveControl={conversation.agentLive}
              />
            ))}

            {/* Typing indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  className="flex justify-start px-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div className="max-w-xs lg:max-w-md px-4 py-3 rounded-2xl rounded-bl-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                    <div className="flex items-center gap-1">
                      <motion.div
                        className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1.5,
                          repeat: Number.POSITIVE_INFINITY,
                          delay: 0,
                        }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1.5,
                          repeat: Number.POSITIVE_INFINITY,
                          delay: 0.2,
                        }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1.5,
                          repeat: Number.POSITIVE_INFINITY,
                          delay: 0.4,
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Chat Reply Section */}
          <ChatReplySection
            quickReplies={mockQuickReplies}
            onSendMessage={handleSendMessage}
            onCloseSession={handleCloseSession}
            draftMessage={draftMessage}
            onDraftMessageChange={onDraftMessageChange}
          />
        </div>
      </motion.div>

      {/* Info Panel */}
      <AnimatePresence>
        {showInfoPanel && (
          <div className="w-1/2 lg:w-2/5  max-w-1/2 min-w-100 ">
            <ConversationInfoPanel
              conversation={conversation}
              onClose={() => onToggleInfoPanel()}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Call Request Dialog */}
      <CallRequestDialog
        open={showCallDialog}
        onOpenChange={setShowCallDialog}
        conversation={conversation}
      />

      {/* Media Popup Viewer */}
      <AnimatePresence>
        {showPopUp.view && showPopUp.file && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setShowPopUp({ view: false, file: null })}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-lg overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-2 right-2 z-10 bg-black/50 hover:bg-black/70 text-white"
                onClick={() => setShowPopUp({ view: false, file: null })}
              >
                ✕
              </Button>
              <div className="p-4">
                {showPopUp.file.type === 'image' && (
                  <img
                    src={showPopUp.file.useDirectUrl ? showPopUp.file.url : `/content/${showPopUp.file.url}`}
                    alt="Media preview"
                    className="max-w-full h-auto"
                  />
                )}
                {showPopUp.file.type === 'video' && (
                  <video
                    src={showPopUp.file.useDirectUrl ? showPopUp.file.url : `/content/${showPopUp.file.url}`}
                    controls
                    className="max-w-full h-auto"
                  />
                )}
                {showPopUp.file.type === 'audio' && (
                  <audio
                    src={showPopUp.file.useDirectUrl ? showPopUp.file.url : `/content/${showPopUp.file.url}`}
                    controls
                    className="w-full"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
