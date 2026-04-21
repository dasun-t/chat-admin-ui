import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Pin, Send, Check } from "lucide-react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import type {
  InternalPersona,
  InternalMessage,
} from "../../types/internal-persona";

interface InternalChatContentProps {
  persona: InternalPersona;
  contextMessage?: string;
  messages: InternalMessage[];
  onClose: () => void;
  onSendMessage: (content: string) => void;
  onMessageClick: (messageContent: string) => void;
  showCloseButton?: boolean;
}

export function InternalChatContent({
  persona,
  contextMessage,
  messages,
  onClose,
  onSendMessage,
  onMessageClick,
  showCloseButton = true,
}: InternalChatContentProps) {
  const [inputValue, setInputValue] = useState("");
  const [selectedMessageId, setSelectedMessageId] = useState<
    string | null
  >(null);
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const [displayedContent, setDisplayedContent] = useState<Record<string, string>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // Streaming effect for new persona messages
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || lastMessage.sender !== "persona") return;
    
    // Check if this message needs streaming
    if (!displayedContent[lastMessage.id] || displayedContent[lastMessage.id] !== lastMessage.content) {
      setStreamingMessageId(lastMessage.id);
      
      let currentIndex = 0;
      const fullContent = lastMessage.content;
      
      const streamInterval = setInterval(() => {
        if (currentIndex < fullContent.length) {
          currentIndex++;
          setDisplayedContent(prev => ({
            ...prev,
            [lastMessage.id]: fullContent.slice(0, currentIndex)
          }));
        } else {
          clearInterval(streamInterval);
          setStreamingMessageId(null);
        }
      }, 50); // 50ms per character (medium speed)
      
      return () => clearInterval(streamInterval);
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    onSendMessage(inputValue);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Ctrl+Enter to send
    if (e.key === "Enter" && e.ctrlKey) {
      e.preventDefault();
      handleSend();
      return;
    }
    
    // Enter to send (without Shift)
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleMessageClick = (message: InternalMessage) => {
    // Only allow clicking persona messages (not agent's own messages)
    if (message.sender === "persona") {
      setSelectedMessageId(message.id);
      onMessageClick(message.content);

      // Reset after animation
      setTimeout(() => {
        setSelectedMessageId(null);
      }, 1000);
    }
  };

  const getSubTypeLabel = (subType: string) => {
    const labels: Record<string, string> = {
      manual: "AI",
      menu: "Menu",
      web: "Web",
      knowledge: "Knowledge Base",
    };
    return labels[subType] || subType;
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex flex-col h-full relative overflow-hidden rounded-l-2xl">
      {/* Gradient Background Layer */}
      <div className="absolute inset-0 internal-chat-background opacity-30 pointer-events-none" />
      
      {/* Content with glassmorphism */}
      <div className="relative flex flex-col h-full">
        {/* Header */}
        <div className="flex-shrink-0 border-b internal-chat-glass px-4 py-3 transition-all duration-300">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border-2 border-brand-primary/20">
              <AvatarFallback className="bg-gradient-to-br from-brand-primary/20 to-brand-primary-light/20 text-brand-primary font-semibold">
                {getInitials(persona.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-brand-neutral-dark truncate">
                {persona.name}
              </h3>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  {getSubTypeLabel(persona.subType)}
                </Badge>
                <span className="text-xs text-brand-neutral">
                  Internal Consultation
                </span>
              </div>
            </div>
            {showCloseButton && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-8 px-3 hover:bg-destructive/10 hover:text-destructive transition-all duration-200"
              >
                <span className="text-sm font-medium">Close</span>
              </Button>
            )}
          </div>
        </div>

        {/* Context Message (Pinned) */}
        {contextMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-shrink-0 internal-chat-glass border-b border-brand-primary/20 px-4 py-3"
          >
            <div className="flex items-start gap-2">
              <Pin className="h-4 w-4 text-brand-primary mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-brand-neutral-dark mb-1">
                  Original Message
                </p>
                <p className="text-sm text-brand-neutral-dark/80 line-clamp-3">
                  {contextMessage}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Messages Area */}
        <ScrollArea className="flex-1 px-4 py-4">
          <div className="space-y-4">
            {messages.length === 0 && !contextMessage && (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-12 h-12 bg-gradient-to-br from-brand-primary/10 to-brand-primary-light/10 rounded-full flex items-center justify-center mb-3">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-gradient-to-br from-brand-primary/20 to-brand-primary-light/20 text-brand-primary text-xs">
                        {getInitials(persona.name)}
                      </AvatarFallback>
                    </Avatar>
                  </motion.div>
                </div>
                <h4 className="font-medium text-brand-neutral-dark mb-1">
                  Start a conversation
                </h4>
                <p className="text-sm text-brand-neutral max-w-xs">
                  Ask {persona.name} for help with your customer
                  inquiry
                </p>
              </div>
            )}

            <AnimatePresence>
              {messages.map((message) => {
                const isStreaming = streamingMessageId === message.id;
                const content = displayedContent[message.id] || message.content;
                
                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={`flex ${
                      message.sender === "agent"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] ${
                        message.sender === "persona"
                          ? "cursor-pointer group"
                          : ""
                      }`}
                      onClick={() => handleMessageClick(message)}
                    >
                      <div
                        className={`rounded-2xl px-4 py-2.5 relative transition-all duration-300 ${
                          message.sender === "agent"
                            ? "internal-chat-message-agent text-white shadow-lg hover:shadow-xl"
                            : "internal-chat-message-persona border border-brand-primary/30 hover:border-brand-primary/50 shadow-md hover:shadow-lg"
                        } ${
                          selectedMessageId === message.id
                            ? "ring-2 ring-brand-primary ring-offset-2"
                            : ""
                        }`}
                      >
                        <p className={`text-sm whitespace-pre-wrap break-words ${isStreaming ? 'streaming-cursor' : ''}`}>
                          {content}
                        </p>
                        <p
                          className={`text-xs mt-1 ${
                            message.sender === "agent"
                              ? "text-white/70"
                              : "text-brand-neutral"
                          }`}
                        >
                          {new Date(
                            message.timestamp,
                          ).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>

                        {/* Click to add indicator */}
                        {message.sender === "persona" && (
                          <motion.div 
                            initial={{ opacity: 0, y: -5 }}
                            whileHover={{ opacity: 1, y: 0 }}
                            className="absolute -top-8 left-0 transition-opacity"
                          >
                            <div className="bg-brand-neutral-dark text-white text-xs px-2 py-1 rounded whitespace-nowrap shadow-lg">
                              Click to add to input
                            </div>
                          </motion.div>
                        )}

                        {/* Selected feedback */}
                        {selectedMessageId === message.id && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1 shadow-lg"
                          >
                            <Check className="h-3 w-3" />
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Floating Input Area */}
        <div className="flex-shrink-0 border-t internal-chat-glass p-4">
          <div className="relative internal-chat-glass rounded-xl transition-all duration-300 hover:border-brand-primary/40 focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/20">
            <Textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Ask ${persona.name}...`}
              className="min-h-[44px] max-h-[120px] resize-none bg-transparent border-0 focus:border-0 focus:ring-0 focus-visible:ring-0 pr-14 transition-all duration-200"
              rows={1}
            />
            <Button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 h-[36px] w-[36px] p-0 internal-chat-message-agent hover:opacity-90 disabled:opacity-50 shadow-md transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-brand-neutral mt-2">
            Press Enter to send, Shift+Enter for new line, Ctrl+Enter to send
          </p>
        </div>
      </div>
    </div>
  );
}
