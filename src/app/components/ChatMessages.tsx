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
import { AnimatePresence, motion } from "motion/react";
import { User, UserCog, MapPin, Clock } from "lucide-react";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { format, isToday } from "date-fns";

// Import types and interfaces
import {
  ChatMessageSession,
  WhatsAppActionsConfig,
} from "../layouts/Conversations";

// Import components
import FallbackImage from "../layouts/FallbackImage";
import FallbackVideo from "../layouts/FallbackVideo";
import FallbackAudio from "../layouts/FallbackAudio";
import DocumentPreview from "../layouts/DocumentPreview";
import {
  WhatsAppMessageMenu,
  WhatsAppReplyContext,
  WhatsAppMessageSelectionCheckbox,
} from "./conversations/WhatsAppMessageActions";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

// Import utilities
import { appName, iconPaths } from "../config/iconPaths";
import { MessageActionMenu } from "./e2e/MessageActionMenu";
import type { InternalPersona } from "../types/internal-persona";

// Date parsing utility
const parseCustomDate = (dateString: any): Date => {
  // Already a Date object → just return
  if (dateString instanceof Date) {
    return dateString;
  }

  // Handle "DD/MM/YYYY, HH:MM" format (legacy data)
  if (
    typeof dateString === "string" &&
    dateString.includes("/") &&
    dateString.includes(",")
  ) {
    try {
      const [datePart, timePart] = dateString.split(", ");
      const [day, month, year] = datePart
        .split("/")
        .map((num) => Number.parseInt(num, 10));
      const [hours, minutes] = timePart
        .split(":")
        .map((num) => Number.parseInt(num, 10));

      return new Date(
        Date.UTC(year, month - 1, day, hours - 5, minutes - 30),
      );
    } catch (error) {
      console.error(
        "Error parsing formatted date:",
        dateString,
        error,
      );
      return new Date();
    }
  }

  // Default: try parsing ISO (UTC) or timestamps
  try {
    const parsedDate = new Date(dateString);
    if (!Number.isNaN(parsedDate.getTime())) {
      return parsedDate;
    }
  } catch (error) {
    console.error("Error parsing date:", dateString, error);
  }

  return new Date();
};

// Sender icons with modern styling
const senderIcons = {
  bot: (
    <div className="relative w-8 h-8 min-w-8 min-h-8 rounded-lg bg-muted flex items-center justify-center shadow-sm">
      <Image
        src={iconPaths.senderIcons}
        alt="Bot"
        width={20}
        height={20}
        title={`${appName} Bot`}
        className="rounded object-contain"
      />
    </div>
  ),
  user: (
    <div className="w-8 h-8 min-w-8 min-h-8 rounded-lg bg-muted flex items-center justify-center shadow-sm">
      <User
        className="w-4 h-4 text-muted-foreground"
        title="User"
      />
    </div>
  ),
  agent: (
    <div className="w-8 h-8 min-w-8 min-h-8 rounded-lg bg-accent/10 flex items-center justify-center shadow-sm">
      <UserCog className="w-4 h-4 text-accent" title="Agent" />
    </div>
  ),
};

// Location Display Component
const LocationDisplay = ({ content }: { content: string }) => {
  const handleLocationClick = () => {
    window.open(
      `https://maps.google.com/?q=${content.replaceAll(/[\[\]]/g, "")}`,
      "_blank",
    );
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center gap-3 bg-muted p-4 rounded-xl hover:shadow-md transition-all duration-200 border border-border group"
      onClick={handleLocationClick}
    >
      <div className="w-10 h-10 rounded-lg bg-brand-primary flex items-center justify-center flex-shrink-0 shadow-sm">
        <MapPin className="w-5 h-5 text-primary-foreground" />
      </div>

      <div className="flex flex-col items-start flex-1">
        <span className="text-sm text-foreground">
          Location Shared
        </span>
        <span className="text-xs text-muted-foreground group-hover:underline">
          View on Google Maps
        </span>
      </div>

      <svg
        className="w-5 h-5 text-brand-primary flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
        />
      </svg>
    </motion.button>
  );
};

// Template Message Data Interface
interface TemplateMessageData {
  header?: {
    type: "TEXT" | "IMAGE" | "VIDEO" | "DOCUMENT";
    text?: string;
    mediaUrl?: string;
  };
  body: string;
  footer?: string;
  buttons?: Array<{
    type: "URL" | "PHONE_NUMBER" | "QUICK_REPLY";
    text: string;
    url?: string;
    phoneNumber?: string;
  }>;
}

// Template Message Renderer Component
const TemplateMessageRenderer = ({
  content,
  setShowPopUp,
}: {
  content: string;
  setShowPopUp: (popup: {
    view: boolean;
    file: {
      type: string;
      url: any;
      useDirectUrl?: boolean;
    } | null;
  }) => void;
}) => {
  try {
    const templateData: TemplateMessageData =
      JSON.parse(content);

    return (
      <Card className="overflow-hidden border-0 shadow-sm bg-card">
        <div className="p-4 space-y-3">
          {/* Header Section */}
          {templateData.header && (
            <div className="template-header">
              {templateData.header.type === "TEXT" &&
                templateData.header.text && (
                  <div className="text-base text-card-foreground mb-2">
                    {templateData.header.text}
                  </div>
                )}
              {templateData.header.type === "IMAGE" &&
                templateData.header.mediaUrl && (
                  <button
                    onClick={() =>
                      setShowPopUp({
                        view: true,
                        file: {
                          type: "image",
                          url:
                            templateData.header?.mediaUrl || "",
                          useDirectUrl: true,
                        },
                      })
                    }
                    className="cursor-pointer mb-2 rounded-lg overflow-hidden hover:opacity-90 transition-opacity"
                  >
                    <FallbackImage
                      src={templateData.header?.mediaUrl || ""}
                      alt="Template header"
                      fallbackSrc="/adminv4/assets/error_small.png"
                      mediaCaption=""
                      style={{
                        maxWidth: "100%",
                        borderRadius: "8px",
                      }}
                    />
                  </button>
                )}
              {templateData.header.type === "VIDEO" &&
                templateData.header.mediaUrl && (
                  <button
                    onClick={() =>
                      setShowPopUp({
                        view: true,
                        file: {
                          type: "video",
                          url:
                            templateData.header?.mediaUrl || "",
                          useDirectUrl: true,
                        },
                      })
                    }
                    className="cursor-pointer mb-2 rounded-lg overflow-hidden hover:opacity-90 transition-opacity"
                  >
                    <FallbackVideo
                      src={templateData.header?.mediaUrl || ""}
                      fallbackSrc="/adminv4/assets/error_small.png"
                      mediaCaption=""
                      style={{
                        maxWidth: "100%",
                        borderRadius: "8px",
                      }}
                    />
                  </button>
                )}
              {templateData.header.type === "DOCUMENT" &&
                templateData.header.mediaUrl && (
                  <div className="mb-2">
                    <DocumentPreview
                      src={templateData.header.mediaUrl}
                      docName={
                        templateData.header.mediaUrl
                          .split("/")
                          .pop() || "document"
                      }
                      variant="chat"
                    />
                  </div>
                )}
            </div>
          )}

          {/* Body Section */}
          <div className="template-body text-sm leading-relaxed whitespace-pre-wrap text-card-foreground">
            {templateData.body}
          </div>

          {/* Footer Section */}
          {templateData.footer && (
            <div className="template-footer text-xs text-muted-foreground italic mt-1">
              {templateData.footer}
            </div>
          )}

          {/* Buttons Section */}
          {templateData.buttons &&
            templateData.buttons.length > 0 && (
              <div className="template-buttons flex flex-col gap-2 pt-3 border-t border-border">
                {templateData.buttons.map((button, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (button.type === "URL" && button.url) {
                        window.open(button.url, "_blank");
                      } else if (
                        button.type === "PHONE_NUMBER" &&
                        button.phoneNumber
                      ) {
                        window.open(
                          `tel:${button.phoneNumber}`,
                          "_self",
                        );
                      }
                    }}
                    className={`px-4 py-2.5 rounded-lg text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
                      button.type === "URL"
                        ? "bg-brand-primary hover:bg-brand-primary-dark text-primary-foreground shadow-sm hover:shadow"
                        : button.type === "PHONE_NUMBER"
                          ? "bg-accent hover:bg-accent/90 text-accent-foreground shadow-sm hover:shadow"
                          : "bg-muted hover:bg-muted/80 text-muted-foreground border border-border"
                    }`}
                    disabled={button.type === "QUICK_REPLY"}
                  >
                    {button.type === "URL" && (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    )}
                    {button.type === "PHONE_NUMBER" && (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    )}
                    {button.text}
                  </motion.button>
                ))}
              </div>
            )}
        </div>
      </Card>
    );
  } catch (error) {
    console.error("Error parsing template message:", error);
    return (
      <div className="text-sm text-destructive">
        Error displaying template message
      </div>
    );
  }
};

// ChatMessages Props Interface
interface ChatMessagesProps {
  index: number;
  message: ChatMessageSession;
  whatsAppConfig?: WhatsAppActionsConfig;
  showPopUp: {
    view: boolean;
    file: {
      type: string;
      url: any;
      useDirectUrl?: boolean;
    } | null;
  };
  setShowPopUp: (popup: {
    view: boolean;
    file: {
      type: string;
      url: any;
      useDirectUrl?: boolean;
    } | null;
  }) => void;
  // Internal consultation props
  internalPersonas?: InternalPersona[];
  onConsultPersona?: (
    persona: InternalPersona,
    contextMessage: string,
  ) => void;
  agentHasActiveControl?: boolean;
}

// Main ChatMessages Component
const ChatMessages = React.memo(function ChatMessages({
  index,
  message,
  whatsAppConfig,
  showPopUp,
  setShowPopUp,
  internalPersonas,
  onConsultPersona,
  agentHasActiveControl,
}: ChatMessagesProps) {
  let createdOnDate = parseCustomDate(message.created_on);
  if (Number.isNaN(createdOnDate.getTime())) {
    createdOnDate = new Date();
  }
  const formattedDate = isToday(createdOnDate)
    ? format(createdOnDate, "HH:mm")
    : format(createdOnDate, "dd-MM-yyyy  HH:mm");

  const isTemplateMessage =
    message.content_type === "TEMPLATE_MESSAGE";
  const isJSONContent = message.content_type === "JSON";
  const isContentObject = typeof message.content === "object";
  let mediaItems: Array<{
    type: string;
    url: string;
    caption?: string;
  }> = [];
  let showRawContent = true; // Default to showing raw content

  const [isMenuOpen, setIsMenuOpen] = useState(false); // WhatsApp message action menu

  const isUserMessage = message.role === "user";
  const isAgentMessage =
    message.role === "assistant" || message.role === "agent";

  const handleReplyClick = (
    originalMessage: ChatMessageSession,
  ) => {
    // Scroll to and highlight the original message
    console.log("Clicked on replied message:", originalMessage);

    const messageElement = document.getElementById(
      `message-${originalMessage.messageId}`,
    );
    if (messageElement) {
      // Scroll to the message with smooth animation
      messageElement.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      // Add highlight effect
      messageElement.classList.add("message-highlight");

      // Remove highlight after animation
      setTimeout(() => {
        messageElement.classList.remove("message-highlight");
      }, 2000);
    } else {
      console.warn(
        "Message element not found:",
        originalMessage.messageId,
      );
    }
  };

  // Process JSON content for media items
  if (isJSONContent || isContentObject) {
    console.log("Processing Content:", message.content);
    try {
      let contentToProcess = isContentObject
        ? JSON.stringify(message.content)
        : message.content;

      if (
        contentToProcess.startsWith('"') &&
        contentToProcess.endsWith('"')
      ) {
        try {
          // Remove the outer quotes and unescape
          contentToProcess = contentToProcess
            .slice(1, -1)
            .replace(/\\"/g, '"');
        } catch (unescapeError) {
          console.log(
            "Error unescaping content:",
            unescapeError,
          );
        }
      }

      if (contentToProcess.includes('\\"')) {
        try {
          const unescapedContent = JSON.parse(
            `"${contentToProcess.replace(/^"|"$/g, "")}"`,
          );
          console.log("Unescaped content:", unescapedContent);
          contentToProcess = unescapedContent;
        } catch (unescapeError) {
          console.error(
            "First unescape attempt failed, trying alternate approach",
          );
          contentToProcess = contentToProcess.replace(
            /\\"/g,
            '"',
          );
        }
      }

      // Now handle the array of items
      if (contentToProcess.includes('"type":"RICH_CONTENT"')) {
        // If it's not already an array, wrap it in array brackets
        if (!contentToProcess.trim().startsWith("[")) {
          contentToProcess = `[${contentToProcess}]`;
        }

        try {
          const parsedItems = JSON.parse(contentToProcess);
          console.log(
            "Successfully parsed items:",
            parsedItems,
          );

          mediaItems = parsedItems
            .map((item: any) => {
              if (item.type === "RICH_CONTENT" && item.image) {
                return {
                  type: "image",
                  url: item.image,
                  caption: item.caption || item.text || "",
                };
              } else if (
                item.type === "RICH_CONTENT" &&
                item.video
              ) {
                return {
                  type: "video",
                  url: item.video,
                  caption: item.caption || item.text || "",
                };
              } else if (
                item.type === "RICH_CONTENT" &&
                item.document
              ) {
                return {
                  type: "document",
                  url: item.document,
                  caption: item.caption || item.text || "",
                };
              } else if (
                item.type === "RICH_CONTENT" &&
                item.audio
              ) {
                return {
                  type: "audio",
                  url: item.audio,
                  caption: item.caption || item.text || "",
                };
              }
              return null;
            })
            .filter(Boolean);

          if (mediaItems.length > 0) {
            showRawContent = false;
          }
        } catch (parseError) {
          console.error("Failed to parse content:", parseError);
        }
      }

      console.log(
        "Final mediaItems:",
        mediaItems,
        "showRawContent:",
        showRawContent,
      );
    } catch (outerError) {
      console.error(
        "Outer error processing JSON content:",
        outerError,
      );
    }
  }

  const coordinateRegex =
    /^\[\s*-?(90(\.0+)?|[1-8]?\d(\.\d+)?)\s*,\s*-?(180(\.0+)?|(1[0-7]\d|\d{1,2})(\.\d+)?)\s*]$/;
  const isLocation = coordinateRegex.test(
    message.content.trim(),
  );

  return (
    <motion.div
      id={`message-${message.messageId}`}
      className="message-container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className={`flex ${
          isAgentMessage ? "justify-end" : "justify-start"
        } px-4 mb-1`}
      >
        {/* Forward selection checkbox - only for WhatsApp */}
        <AnimatePresence>
          {whatsAppConfig &&
            whatsAppConfig.isWhatsApp &&
            whatsAppConfig.isForwardModeActive && (
              <WhatsAppMessageSelectionCheckbox
                key={`checkbox-${message.messageId || index}`}
                isSelected={whatsAppConfig.isSelected}
                canSelectMore={whatsAppConfig.canSelectMore}
                onToggle={whatsAppConfig.onToggle}
              />
            )}
        </AnimatePresence>

        <div
          className={`flex items-end gap-2 max-w-[75%] ${isAgentMessage ? "flex-row-reverse" : "flex-row"}`}
        >
          {/* Sender Icon */}
          {isUserMessage && senderIcons.user}
          {message.role === "assistant" && senderIcons.bot}
          {message.role === "agent" && senderIcons.agent}

          {/* Message Content Container */}
          <div className="flex flex-col gap-1 relative group">
            {/* Internal Consultation Message Action Menu */}
            {internalPersonas &&
              internalPersonas.length > 0 &&
              onConsultPersona && (
                <MessageActionMenu
                  message={{
                    id: message.messageId,
                    content:
                      typeof message.content === "string"
                        ? message.content
                        : JSON.stringify(message.content),
                    sender:
                      message.role === "user"
                        ? "user"
                        : message.role === "agent"
                          ? "agent"
                          : "bot",
                    timestamp: formattedDate,
                  }}
                  side={isAgentMessage ? "left" : "right"}
                  internalPersonas={internalPersonas}
                  onConsultPersona={onConsultPersona}
                  agentHasActiveControl={
                    agentHasActiveControl ?? false
                  }
                />
              )}

            {/* WhatsApp Menu - Left side for agent messages */}
            {whatsAppConfig &&
              whatsAppConfig.isWhatsApp &&
              whatsAppConfig.isAgent &&
              whatsAppConfig.isActive &&
              isAgentMessage && (
                <div className="flex justify-end">
                  <WhatsAppMessageMenu
                    message={message}
                    isOpen={isMenuOpen}
                    onToggle={() => setIsMenuOpen(!isMenuOpen)}
                    onClose={() => setIsMenuOpen(false)}
                    onReply={() => {
                      console.log(
                        "=== REPLY CLICKED DEBUG ===",
                      );
                      console.log("Message object:", message);
                      console.log(
                        "Message ID:",
                        message.messageId,
                      );
                      console.log(
                        "External message ID (WhatsApp):",
                        message.external_message_id,
                      );
                      console.log(
                        "Message keys:",
                        Object.keys(message),
                      );
                      console.log(
                        "Setting replyingTo to:",
                        message,
                      );
                      whatsAppConfig.setReplyingTo(message);
                    }}
                    onForward={whatsAppConfig.startForwardMode}
                    config={{
                      enableReply: true,
                      enableForward: true,
                      maxSelectedMessages: 10,
                    }}
                    userType={"agent"}
                  />
                </div>
              )}

            {/* Message Bubble */}
            <motion.div
              whileHover={{ scale: 1.005 }}
              className={`rounded-2xl px-4 py-3 shadow-sm ${
                isAgentMessage
                  ? "bg-brand-primary/10 text-foreground border border-brand-primary/20 rounded-br-sm"
                  : "bg-card text-card-foreground border border-border rounded-bl-sm"
              }`}
            >
              {/* Reply Context */}
              {whatsAppConfig?.repliedToMessage && (
                <div className="mb-2">
                  <WhatsAppReplyContext
                    repliedToMessage={
                      whatsAppConfig.repliedToMessage
                    }
                    onClick={handleReplyClick}
                  />
                </div>
              )}

              {/* Template Message Rendering */}
              {isTemplateMessage && (
                <div className="template-message-container">
                  <TemplateMessageRenderer
                    content={message.content}
                    setShowPopUp={setShowPopUp}
                  />
                </div>
              )}

              {/* Regular Media Items Rendering */}
              {!isTemplateMessage && mediaItems.length > 0 && (
                <div className="flex flex-col gap-3">
                  {mediaItems.map((item, mediaIndex) => (
                    <motion.div
                      key={item.url || mediaIndex}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: mediaIndex * 0.05 }}
                      className="relative media-item group rounded-lg overflow-hidden"
                    >
                      {item.type === "image" && (
                        <button
                          onClick={() => {
                            setShowPopUp({
                              view: true,
                              file: {
                                type: "image",
                                url: item.url,
                              },
                            });
                          }}
                          className="cursor-pointer hover:opacity-95 transition-opacity"
                        >
                          <FallbackImage
                            src={`/content/${item.url}`}
                            alt={`content-${mediaIndex}`}
                            fallbackSrc={`/adminv4/assets/error_small.png`}
                            mediaCaption={item.caption || ""}
                            style={{
                              maxWidth: "280px",
                              borderRadius: "8px",
                            }}
                          />
                        </button>
                      )}
                      {item.type === "video" && (
                        <button
                          onClick={() => {
                            setShowPopUp({
                              view: true,
                              file: {
                                type: "video",
                                url: item.url,
                              },
                            });
                          }}
                          className="cursor-pointer hover:opacity-95 transition-opacity"
                        >
                          <FallbackVideo
                            src={`/content/${item.url}`}
                            fallbackSrc={`/adminv4/assets/error_small.png`}
                            mediaCaption={item.caption || ""}
                            style={{
                              maxWidth: "280px",
                              borderRadius: "8px",
                            }}
                          />
                        </button>
                      )}
                      {item.type === "document" && (
                        <DocumentPreview
                          src={`/content/${item.url}`}
                          docName={item.url}
                          variant="chat"
                        />
                      )}
                      {item.type === "audio" && (
                        <FallbackAudio
                          src={`/content/${item.url}`}
                          fallbackSrc={`/adminv4/assets/error_small.png`}
                          mediaCaption={item.caption || ""}
                          style={{
                            maxWidth: "280px",
                            borderRadius: "8px",
                          }}
                        />
                      )}
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Location Display */}
              {!isTemplateMessage && isLocation && (
                <LocationDisplay content={message.content} />
              )}

              {/* Show text content only if needed and not a template message */}
              {!isTemplateMessage &&
                (mediaItems.length === 0 || showRawContent) &&
                !isLocation && (
                  <div
                    className={`prose prose-sm max-w-none ${
                      isAgentMessage
                        ? "prose-invert"
                        : "prose-gray dark:prose-invert"
                    }`}
                  >
                    <ReactMarkdown
                      components={{
                        ol: ({ children }) => (
                          <ol className="my-2 pl-5 space-y-1">
                            {children}
                          </ol>
                        ),
                        ul: ({ children }) => (
                          <ul className="my-2 pl-5 space-y-1">
                            {children}
                          </ul>
                        ),
                        p: ({ children }) => (
                          <p className="my-1 leading-relaxed break-words">
                            {children}
                          </p>
                        ),
                        a: ({ children, ...props }) => (
                          <a
                            {...props}
                            className="underline hover:opacity-80 transition-opacity text-brand-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {children}
                          </a>
                        ),
                        code: ({ children }) => (
                          <code
                            className={`px-1.5 py-0.5 rounded text-xs ${
                              isAgentMessage
                                ? "bg-brand-primary/20"
                                : "bg-muted"
                            }`}
                          >
                            {children}
                          </code>
                        ),
                      }}
                    >
                      {(() => {
                        // Linkify URLs and preserve line breaks as hard breaks in markdown
                        try {
                          const raw =
                            typeof message.content === "string"
                              ? message.content
                              : "";
                          if (!raw) return raw as any;
                          const text = raw.replace(
                            /\r\n/g,
                            "\n",
                          );
                          const urlRegex =
                            /(https?:\/\/[^\s]+)|(www\.[^\s]+\.[^\s]+)/gi;
                          const linkified = text.replace(
                            urlRegex,
                            (match) => {
                              const href = match.startsWith(
                                "http",
                              )
                                ? match
                                : `https://${match}`;
                              return `[${match}](${href})`;
                            },
                          );
                          // Convert soft line breaks to hard breaks for markdown rendering
                          const withBreaks = linkified.replace(
                            /\n/g,
                            "  \n",
                          );
                          return withBreaks as any;
                        } catch {
                          return message.content as any;
                        }
                      })()}
                    </ReactMarkdown>
                  </div>
                )}
            </motion.div>

            {/* WhatsApp Menu - Right side for user messages */}
            {whatsAppConfig &&
              whatsAppConfig.isWhatsApp &&
              whatsAppConfig.isAgent &&
              whatsAppConfig.isActive &&
              isUserMessage && (
                <div className="flex justify-start">
                  <WhatsAppMessageMenu
                    message={message}
                    isOpen={isMenuOpen}
                    onToggle={() => setIsMenuOpen(!isMenuOpen)}
                    onClose={() => setIsMenuOpen(false)}
                    onReply={() =>
                      whatsAppConfig.setReplyingTo(message)
                    }
                    onForward={whatsAppConfig.startForwardMode}
                    config={{
                      enableReply: true,
                      enableForward: true,
                      maxSelectedMessages: 10,
                    }}
                  />
                </div>
              )}
          </div>
        </div>
      </div>

      {/* Timestamp and Agent Info */}
      <div
        className={`flex items-center gap-2 px-4 mb-3 ${
          isAgentMessage ? "justify-end" : "justify-start"
        } ${isUserMessage ? "ml-10" : isAgentMessage ? "mr-10" : ""}`}
      >
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 px-2 py-0.5 rounded">
          <Clock className="w-3 h-3" />
          <span>{formattedDate}</span>
        </div>
        {message.role === "agent" &&
          message.agent_display_name && (
            <>
              <Badge
                variant="outline"
                className="text-xs border-accent/20 text-accent bg-accent/10"
              >
                {message.agent_display_name}
              </Badge>
            </>
          )}
        {message.role === "agent" &&
          !message.agent_display_name &&
          message.agent_id && (
            <>
              <Badge
                variant="outline"
                className="text-xs border-accent/20 text-accent bg-accent/10"
              >
                {message.agent_id}
              </Badge>
            </>
          )}
      </div>
    </motion.div>
  );
});

export default ChatMessages;