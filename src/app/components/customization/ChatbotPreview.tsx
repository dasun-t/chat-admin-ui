import React, { useState } from "react";
import { motion } from "motion/react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Badge } from "../ui/badge";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../ui/avatar";
import {
  useChatbotCustomization,
  DEMO_PERSONAS,
  DEMO_CONVERSATIONS,
} from "./ChatbotCustomizationContext";
import {
  MessageCircle,
  X,
  Minus,
  Send,
  Paperclip,
  Clock,
  Users,
  Globe,
  Zap,
} from "lucide-react";

interface ChatbotPreviewProps {
  viewMode: "chat-bubble" | "chat-window" | "form" | "general";
  className?: string;
}

export function ChatbotPreview({
  viewMode,
  className = "",
}: ChatbotPreviewProps) {
  const { settings } = useChatbotCustomization();
  const [isMinimized, setIsMinimized] = useState(false);
  const [userMessage, setUserMessage] = useState("");
  const [formData, setFormData] = useState<
    Record<string, string>
  >({});

  // Get demo conversation based on selected language
  const demoConversation =
    DEMO_CONVERSATIONS[
      settings.chatView
        .selectedLanguage as keyof typeof DEMO_CONVERSATIONS
    ] || DEMO_CONVERSATIONS.en;

  // Get selected persona
  const selectedPersona =
    DEMO_PERSONAS.find(
      (p) => p.id === settings.chatView.selectedPersona,
    ) || DEMO_PERSONAS[0];

  const renderChatBubble = () => (
    <div
      className={`flex items-end p-4 h-full ${
        settings.chatWindow.position === "bottom-right"
          ? "justify-end"
          : settings.chatWindow.position === "bottom-left"
            ? "justify-start"
            : "justify-center items-center"
      }`}
    >
      <motion.div
        className="relative"
        animate={{ scale: isMinimized ? 0.8 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          className="w-16 h-16 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          style={{
            backgroundColor: settings.chatView.primaryColor,
            color: "#ffffff",
          }}
          onClick={() => setIsMinimized(!isMinimized)}
        >
          <MessageCircle className="w-6 h-6" />
        </Button>

        {/* Chat bubble notification */}
        <motion.div
          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: "spring" }}
        >
          3
        </motion.div>
      </motion.div>
    </div>
  );

  const renderChatWindow = () => {
    const sizeClasses = {
      small: "w-80 h-96",
      medium: "w-96 h-[500px]",
      large: "w-[450px] h-[600px]",
    };

    return (
      <Card
        className={`${sizeClasses[settings.chatWindow.size]} shadow-2xl border-0 overflow-hidden`}
        style={{ borderRadius: settings.chatView.borderRadius }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between p-4"
          style={{
            backgroundColor: settings.chatWindow.headerColor,
            color: settings.chatWindow.headerTextColor,
          }}
        >
          <div className="flex items-center gap-3">
            {settings.chatView.showAvatar && (
              <Avatar className="w-8 h-8">
                <AvatarImage
                  src={settings.chatView.avatarUrl}
                />
                <AvatarFallback
                  style={{
                    backgroundColor:
                      settings.chatView.secondaryColor,
                  }}
                >
                  AI
                </AvatarFallback>
              </Avatar>
            )}
            <div>
              <h3 className="font-medium">
                {settings.chatWindow.windowTitle}
              </h3>
              <p className="text-xs opacity-80">
                Online • {selectedPersona.personality}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {settings.chatWindow.showMinimizeButton && (
              <Button
                variant="ghost"
                size="sm"
                className="w-8 h-8 p-0 hover:bg-white/10"
                style={{
                  color: settings.chatWindow.headerTextColor,
                }}
                onClick={() => setIsMinimized(!isMinimized)}
              >
                <Minus className="w-4 h-4" />
              </Button>
            )}
            {settings.chatWindow.showCloseButton && (
              <Button
                variant="ghost"
                size="sm"
                className="w-8 h-8 p-0 hover:bg-white/10"
                style={{
                  color: settings.chatWindow.headerTextColor,
                }}
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Chat Content */}
        {!isMinimized && (
          <div className="flex flex-col h-full">
            {/* Messages */}
            <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-background">
              {demoConversation.map((msg, index) => (
                <motion.div
                  key={index}
                  className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.5 }}
                >
                  <div
                    className="max-w-[80%] px-3 py-2 rounded-lg"
                    style={{
                      backgroundColor:
                        msg.type === "user"
                          ? settings.chatView.userBgColor ||
                            settings.chatView.primaryColor ||
                            "#22c55e"
                          : settings.chatView.botBgColor ||
                            "#006489",
                      color:
                        msg.type === "user"
                          ? settings.chatView.userTextColor ||
                            "#ffffff"
                          : settings.chatView.botTextColor ||
                            "#ffffff",
                      borderRadius:
                        settings.chatView.borderRadius,
                      fontFamily: settings.chatView.fontFamily,
                      fontSize: settings.chatView.fontSize,
                    }}
                  >
                    {msg.message}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {settings.general.enableTypingIndicator && (
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                >
                  <div className="bg-gray-100 px-3 py-2 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  placeholder={
                    settings.chatView.placeholderText
                  }
                  value={userMessage}
                  onChange={(e) =>
                    setUserMessage(e.target.value)
                  }
                  className="flex-1"
                  style={{
                    fontFamily: settings.chatView.fontFamily,
                    fontSize: settings.chatView.fontSize,
                  }}
                />
                {settings.general.enableFileUploads && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="px-3"
                  >
                    <Paperclip className="w-4 h-4" />
                  </Button>
                )}
                <Button
                  size="sm"
                  className="px-3"
                  style={{
                    backgroundColor:
                      settings.chatView.primaryColor,
                  }}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>
    );
  };

  const renderForm = () => (
    <Card className="w-full max-w-md mx-auto p-6 space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          {settings.form.formTitle}
        </h3>
        <p className="text-sm text-muted-foreground">
          {settings.form.formDescription}
        </p>
      </div>

      {settings.form.showProgressBar && (
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all duration-300"
            style={{
              backgroundColor: settings.chatView.primaryColor,
              width: `${(Object.keys(formData).length / settings.form.formFields.length) * 100}%`,
            }}
          />
        </div>
      )}

      <div className="space-y-4">
        {settings.form.formFields.map((field) => (
          <div key={field.id} className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              {field.label}
              {field.required && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </label>

            {field.type === "select" ? (
              <Select
                value={formData[field.id] || ""}
                onValueChange={(value) =>
                  setFormData((prev) => ({
                    ...prev,
                    [field.id]: value,
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue
                    placeholder={field.placeholder}
                  />
                </SelectTrigger>
                <SelectContent>
                  {field.options?.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : field.type === "textarea" ? (
              <Textarea
                placeholder={field.placeholder}
                value={formData[field.id] || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    [field.id]: e.target.value,
                  }))
                }
                className="min-h-[80px]"
              />
            ) : (
              <Input
                type={field.type}
                placeholder={field.placeholder}
                value={formData[field.id] || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    [field.id]: e.target.value,
                  }))
                }
              />
            )}
          </div>
        ))}
      </div>

      <Button
        className="w-full"
        style={{
          backgroundColor: settings.chatView.primaryColor,
        }}
      >
        {settings.form.submitButtonText}
      </Button>
    </Card>
  );

  const renderGeneral = () => renderChatWindow();

  return (
    <div
      className={`h-full ${className}`}
    >
      <div className="w-full h-full">
        {viewMode === "chat-bubble" && renderChatBubble()}
        {viewMode === "chat-window" && (
          <div className="h-full flex items-center justify-center p-4">
            {renderChatWindow()}
          </div>
        )}
        {viewMode === "form" && (
          <div className="h-full flex items-center justify-center p-4">
            {renderForm()}
          </div>
        )}
        {viewMode === "general" && (
          <div className="h-full flex items-center justify-center p-4">
            {renderGeneral()}
          </div>
        )}
      </div>
    </div>
  );
}
