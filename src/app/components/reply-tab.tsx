"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import {
  Paperclip,
  Image as ImageIcon,
  Video,
  FileText,
  Smile,
  MoreVertical,
  Send,
  X as XIcon,
} from "lucide-react";
import EmojiPicker, { EmojiClickData } from "emoji-picker-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { QuickReplyPicker } from "./quickReply/QuickReplyPicker";
import { QuickReplySendModal } from "./quickReply/QuickReplySendModal";
import { VariableFiller } from "./quickReply/VariableFiller";
import { useQuickReplies } from "@/hooks/useQuickReplies";
import { QuickReply } from "@/types/quickReply";
import { detectShortcutInText } from "@/utils/quickReplyIntegration";
import { toast } from "sonner@2.0.3";

interface ReplyTabProps {
  onSendMessage: (message: string, files?: File[]) => void;
  onCloseSession: () => void;
  loadedQuickReply?: QuickReply | null;
  onQuickReplyLoaded?: () => void;
  draftMessage?: string;
  onDraftMessageChange?: (message: string) => void;
}

export function ReplyTab({ 
  onSendMessage, 
  onCloseSession,
  loadedQuickReply,
  onQuickReplyLoaded,
  draftMessage = "",
  onDraftMessageChange,
}: ReplyTabProps) {
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showVariableFiller, setShowVariableFiller] = useState(false);
  const [loadedMediaCaptions, setLoadedMediaCaptions] = useState<Record<string, string>>({});
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);

  // Quick Reply states
  const [showQuickReplyPicker, setShowQuickReplyPicker] = useState(false);
  const [shortcutQuery, setShortcutQuery] = useState("");
  const [selectedQuickReply, setSelectedQuickReply] = useState<QuickReply | null>(null);
  const [showSendModal, setShowSendModal] = useState(false);
  const [variableValues, setVariableValues] = useState<Record<string, string>>({});
  const { searchByShortcut } = useQuickReplies();

  // Sync with external draft message when it changes
  useEffect(() => {
    if (draftMessage && draftMessage !== message) {
      setMessage(draftMessage);
      // Focus and scroll to end of textarea
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.focus();
          textareaRef.current.setSelectionRange(draftMessage.length, draftMessage.length);
        }
      }, 100);
    }
  }, [draftMessage]);

  // Update parent when message changes
  const handleMessageChange = (newMessage: string) => {
    setMessage(newMessage);
    if (onDraftMessageChange) {
      onDraftMessageChange(newMessage);
    }
  };

  // File size limits in bytes
  const FILE_SIZE_LIMITS = {
    image: 10 * 1024 * 1024, // 10MB
    video: 50 * 1024 * 1024, // 50MB
    document: 25 * 1024 * 1024, // 25MB
    other: 25 * 1024 * 1024, // 25MB
  };

  // Load quick reply into reply area (inline load method)
  useEffect(() => {
    if (loadedQuickReply) {
      // Load message text
      setMessage(loadedQuickReply.message || "");
      
      // Load media files (convert URLs to File objects - in real app, would fetch and convert)
      // For now, we'll create placeholder File objects
      if (loadedQuickReply.mediaFiles && loadedQuickReply.mediaFiles.length > 0) {
        const captions: Record<string, string> = {};
        loadedQuickReply.mediaFiles.forEach((media) => {
          if (media.caption) {
            captions[media.id] = media.caption;
          }
        });
        setLoadedMediaCaptions(captions);
        
        // In a real app, you would fetch the media files from URLs and convert to File objects
        // For this demo, we'll show a toast indicating media is loaded
        toast.success(
          `Loaded quick reply with ${loadedQuickReply.mediaFiles.length} media file(s)`
        );
      }
      
      // Check if message has variables
      const hasVariables = loadedQuickReply.message?.includes("{{");
      if (hasVariables) {
        setShowVariableFiller(true);
      }
      
      // Focus textarea
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 100);
      
      // Notify parent that quick reply was loaded
      if (onQuickReplyLoaded) {
        onQuickReplyLoaded();
      }
      
      toast.info("Quick reply loaded - review and edit before sending");
    }
  }, [loadedQuickReply, onQuickReplyLoaded]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  // Detect shortcut in message
  useEffect(() => {
    const shortcut = detectShortcutInText(message);
    if (shortcut) {
      setShortcutQuery(shortcut);
      setShowQuickReplyPicker(true);
    } else {
      setShowQuickReplyPicker(false);
      setShortcutQuery("");
    }
  }, [message]);

  const handleEmojiClick = (emojiData: EmojiClickData) => {
    setMessage((prev) => prev + emojiData.emoji);
    setShowEmojiPicker(false);
  };

  const handleFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>,
    type: keyof typeof FILE_SIZE_LIMITS
  ) => {
    const selectedFiles = Array.from(event.target.files || []);
    const validFiles: File[] = [];
    const limit = FILE_SIZE_LIMITS[type];

    selectedFiles.forEach((file) => {
      if (file.size <= limit) {
        validFiles.push(file);
      } else {
        alert(
          `File "${file.name}" exceeds the size limit of ${limit / (1024 * 1024)}MB`
        );
      }
    });

    setFiles((prev) => [...prev, ...validFiles]);
    event.target.value = ""; // Reset input
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSend = () => {
    if (message.trim() || files.length > 0) {
      onSendMessage(message.trim(), files);
      setMessage("");
      setFiles([]);
      setShowVariableFiller(false);
      setVariableValues({});
      setLoadedMediaCaptions({});
    }
  };

  // Handle variable filling
  const handleVariableFill = (filledValues: Record<string, string>) => {
    let processedMessage = message;
    
    // Replace all variables with their values
    Object.entries(filledValues).forEach(([key, value]) => {
      const regex = new RegExp(`\\{\\{${key}\\}\\}`, "g");
      processedMessage = processedMessage.replace(regex, value);
    });
    
    setMessage(processedMessage);
    setShowVariableFiller(false);
    setVariableValues({});
    
    toast.success("Variables filled successfully!");
  };

  const handleCancelVariableFiller = () => {
    setShowVariableFiller(false);
    // Optionally clear the message if user cancels
    // setMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Don't send on Enter if quick reply picker is open
    if (showQuickReplyPicker && (e.key === "Enter" || e.key === "ArrowUp" || e.key === "ArrowDown")) {
      return; // Let the picker handle navigation
    }

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }

    if (e.key === "Escape" && showQuickReplyPicker) {
      setShowQuickReplyPicker(false);
      setShortcutQuery("");
    }
  };

  const handleQuickReplySelect = (quickReply: QuickReply) => {
    setSelectedQuickReply(quickReply);
    setShowQuickReplyPicker(false);
    setShortcutQuery("");
    
    // Remove the shortcut from the message
    const messageWithoutShortcut = message.replace(/\/\w+$/, "").trim();
    setMessage(messageWithoutShortcut);
    
    // Open send modal for variable replacement and preview
    setShowSendModal(true);
  };

  const handleQuickReplySend = (processedMessage: string, mediaFiles: File[]) => {
    // Send the processed quick reply
    onSendMessage(processedMessage, mediaFiles);
    setShowSendModal(false);
    setSelectedQuickReply(null);
    toast.success("Quick reply sent successfully!");
  };

  // Get filtered quick replies
  const filteredQuickReplies = shortcutQuery ? searchByShortcut(shortcutQuery) : [];

  const actionButtons = [
    {
      icon: Paperclip,
      label: "Attach file",
      color: "text-brand-neutral",
      onClick: () => fileInputRef.current?.click(),
    },
    {
      icon: ImageIcon,
      label: "Send image",
      color: "text-chart-3",
      onClick: () => imageInputRef.current?.click(),
    },
    {
      icon: Video,
      label: "Send video",
      color: "text-chart-4",
      onClick: () => videoInputRef.current?.click(),
    },
    {
      icon: FileText,
      label: "Send document",
      color: "text-chart-1",
      onClick: () => documentInputRef.current?.click(),
    },
  ];

  return (
    <motion.div
      className="p-6 space-y-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      {/* Variable Filler */}
      <AnimatePresence>
        {showVariableFiller && (
          <VariableFiller
            message={message}
            onFill={handleVariableFill}
            onCancel={handleCancelVariableFiller}
          />
        )}
      </AnimatePresence>

      {/* File Previews */}
      {files.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {files.map((file, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="flex items-center gap-2 bg-muted px-3 py-2 rounded-lg border border-border"
            >
              <FileText className="w-4 h-4 text-brand-neutral" />
              <span className="text-sm text-brand-neutral-dark truncate max-w-[150px]">
                {file.name}
              </span>
              <button
                onClick={() => removeFile(index)}
                className="text-brand-neutral hover:text-destructive transition-colors"
              >
                <XIcon className="w-3 h-3" />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Textarea */}
      <div className="relative">
        <Textarea
          ref={textareaRef}
          placeholder="Start with a '/' to add a Canned response..."
          value={message}
          onChange={(e) => handleMessageChange(e.target.value)}
          onKeyDown={handleKeyPress}
          className="min-h-[80px] max-h-[200px] resize-none rounded-xl border-border/50 focus:border-brand-primary transition-colors pr-12"
          rows={3}
        />
        
        {/* Quick Reply Picker */}
        <AnimatePresence>
          {showQuickReplyPicker && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute bottom-full left-0 mb-2 z-50"
            >
              <QuickReplyPicker
                quickReplies={filteredQuickReplies}
                onSelect={handleQuickReplySelect}
                searchQuery={shortcutQuery}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between gap-3">
        {/* Left: Action Buttons */}
        <div className="flex items-center gap-2">
          {actionButtons.map((button, index) => (
            <motion.button
              key={index}
              onClick={button.onClick}
              className={`p-2 rounded-lg hover:bg-muted transition-colors ${button.color} hover:${button.color}/80`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title={button.label}
            >
              <button.icon className="w-5 h-5" />
            </motion.button>
          ))}

          {/* Emoji Picker */}
          <Popover open={showEmojiPicker} onOpenChange={setShowEmojiPicker}>
            <PopoverTrigger asChild>
              <motion.button
                className="p-2 rounded-lg hover:bg-muted transition-colors text-chart-5"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Add emoji"
              >
                <Smile className="w-5 h-5" />
              </motion.button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 border-0" align="start">
              <EmojiPicker
                onEmojiClick={handleEmojiClick}
                width={350}
                height={400}
              />
            </PopoverContent>
          </Popover>

          {/* More Options */}
          <motion.button
            className="p-2 rounded-lg hover:bg-muted transition-colors text-brand-neutral"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="More options"
          >
            <MoreVertical className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Right: Send and Close Buttons */}
        <div className="flex items-center gap-2">
          {/* Send Button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            animate={message.trim() || files.length > 0 ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            <Button
              onClick={handleSend}
              disabled={!message.trim() && files.length === 0}
              className="rounded-xl px-6 shadow-sm hover:shadow-md transition-all"
            >
              <Send className="w-4 h-4 mr-2" />
              Send
            </Button>
          </motion.div>

          {/* Close Session Button */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={onCloseSession}
              variant="outline"
              className="rounded-xl px-6 shadow-sm hover:shadow-md transition-all border-destructive/50 text-destructive hover:bg-destructive/10"
            >
              <XIcon className="w-4 h-4 mr-2" />
              Close
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        multiple
        onChange={(e) => handleFileSelect(e, "other")}
      />
      <input
        ref={imageInputRef}
        type="file"
        className="hidden"
        accept="image/*"
        multiple
        onChange={(e) => handleFileSelect(e, "image")}
      />
      <input
        ref={videoInputRef}
        type="file"
        className="hidden"
        accept="video/*"
        multiple
        onChange={(e) => handleFileSelect(e, "video")}
      />
      <input
        ref={documentInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"
        multiple
        onChange={(e) => handleFileSelect(e, "document")}
      />

      {/* Quick Reply Send Modal */}
      {selectedQuickReply && (
        <QuickReplySendModal
          open={showSendModal}
          onOpenChange={setShowSendModal}
          quickReply={selectedQuickReply}
          onSend={handleQuickReplySend}
        />
      )}
    </motion.div>
  );
}