"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search, X as XIcon, MessageSquare, FileImage, Video, FileText, ArrowRight } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";
import { useQuickReplies } from "@/hooks/useQuickReplies";
import { QuickReply } from "@/types/quickReply";
import { Badge } from "./ui/badge";

interface QuickRepliesTabProps {
  quickReplies: string[];
  onSendMessage: (message: string) => void;
  onCloseSession: () => void;
  onLoadQuickReply?: (quickReply: QuickReply) => void;
}

export function QuickRepliesTab({
  quickReplies,
  onSendMessage,
  onCloseSession,
  onLoadQuickReply,
}: QuickRepliesTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const { quickReplies: allQuickReplies, searchByShortcut } = useQuickReplies();

  // Filter replies based on search query
  const filteredReplies = searchQuery
    ? allQuickReplies.filter(
        (reply) =>
          reply.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          reply.shortcut.toLowerCase().includes(searchQuery.toLowerCase()) ||
          reply.message?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allQuickReplies;

  const handleLoadQuickReply = (quickReply: QuickReply) => {
    if (onLoadQuickReply) {
      onLoadQuickReply(quickReply);
    }
  };

  // Get media type icon
  const getMediaIcon = (quickReply: QuickReply) => {
    if (!quickReply.mediaFiles || quickReply.mediaFiles.length === 0) {
      return null;
    }

    const mediaTypes = new Set(quickReply.mediaFiles.map((m) => m.type));
    
    if (mediaTypes.has("image")) {
      return <FileImage className="w-3.5 h-3.5" />;
    }
    if (mediaTypes.has("video")) {
      return <Video className="w-3.5 h-3.5" />;
    }
    if (mediaTypes.has("document")) {
      return <FileText className="w-3.5 h-3.5" />;
    }
    
    return null;
  };

  // Count variables in message
  const countVariables = (message?: string) => {
    if (!message) return 0;
    const matches = message.match(/\{\{(\w+)\}\}/g);
    return matches ? matches.length : 0;
  };

  return (
    <motion.div
      className="flex flex-col h-[400px]"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      {/* Search Bar */}
      <div className="p-4 border-b border-border/50">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-neutral" />
          <Input
            placeholder="Search quick replies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10 rounded-xl border-border/50 focus:border-brand-primary transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-neutral hover:text-brand-neutral-dark transition-colors"
            >
              <XIcon className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Replies List */}
      <ScrollArea className="flex-1 px-4 scrollbar-thin">
        <div className="py-4 space-y-3">
          {filteredReplies.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-brand-neutral" />
              </div>
              <p className="text-brand-neutral text-sm">
                No quick replies found
              </p>
              <p className="text-brand-neutral text-xs mt-1">
                Try a different search term or create a new quick reply
              </p>
            </motion.div>
          ) : (
            filteredReplies.map((reply, index) => {
              const hasMedia = reply.mediaFiles && reply.mediaFiles.length > 0;
              const mediaCount = reply.mediaFiles?.length || 0;
              const variableCount = countVariables(reply.message);
              const MediaIcon = getMediaIcon(reply);

              return (
                <motion.div
                  key={reply.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-background rounded-xl border border-border/60 hover:border-brand-primary/50 hover:shadow-md transition-all duration-200 cursor-pointer group"
                  onClick={() => handleLoadQuickReply(reply)}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-brand-neutral-dark">
                            {reply.title || "Untitled"}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge
                            variant="secondary"
                            className="text-xs px-2 py-0.5 bg-brand-primary/10 text-brand-primary border-0"
                          >
                            {reply.shortcut}
                          </Badge>
                          {hasMedia && (
                            <Badge
                              variant="outline"
                              className="text-xs px-2 py-0.5 flex items-center gap-1"
                            >
                              {MediaIcon}
                              {mediaCount} {mediaCount === 1 ? "file" : "files"}
                            </Badge>
                          )}
                          {variableCount > 0 && (
                            <Badge
                              variant="outline"
                              className="text-xs px-2 py-0.5 text-chart-2 border-chart-2/30"
                            >
                              {variableCount} {variableCount === 1 ? "variable" : "variables"}
                            </Badge>
                          )}
                        </div>
                        {reply.message && (
                          <p className="text-sm text-brand-neutral leading-relaxed line-clamp-2">
                            {reply.message}
                          </p>
                        )}
                      </div>
                      <motion.div
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          size="sm"
                          className="rounded-lg shadow-sm hover:shadow-md transition-all flex-shrink-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLoadQuickReply(reply);
                          }}
                        >
                          <ArrowRight className="w-3 h-3 mr-1" />
                          Load
                        </Button>
                      </motion.div>
                    </div>

                    {/* Media Preview */}
                    {hasMedia && reply.mediaFiles && reply.mediaFiles.length > 0 && (
                      <div className="flex gap-2 mt-3 overflow-x-auto">
                        {reply.mediaFiles.slice(0, 3).map((media) => (
                          <div
                            key={media.id}
                            className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-muted border border-border/50"
                          >
                            {media.type === "image" && (
                              <img
                                src={media.fileUrl}
                                alt={media.fileName}
                                className="w-full h-full object-cover"
                              />
                            )}
                            {media.type === "video" && (
                              <div className="w-full h-full flex items-center justify-center bg-muted">
                                <Video className="w-6 h-6 text-brand-neutral" />
                              </div>
                            )}
                            {media.type === "document" && (
                              <div className="w-full h-full flex items-center justify-center bg-muted">
                                <FileText className="w-6 h-6 text-brand-neutral" />
                              </div>
                            )}
                          </div>
                        ))}
                        {reply.mediaFiles.length > 3 && (
                          <div className="flex-shrink-0 w-16 h-16 rounded-lg flex items-center justify-center bg-muted border border-border/50">
                            <span className="text-xs text-brand-neutral">
                              +{reply.mediaFiles.length - 3}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </ScrollArea>

      {/* Bottom Action Bar */}
      <div className="p-4 border-t border-border/50 flex items-center justify-between">
        <div className="text-sm text-brand-neutral">
          {filteredReplies.length} quick{" "}
          {filteredReplies.length === 1 ? "reply" : "replies"} available
        </div>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={onCloseSession}
            variant="outline"
            size="sm"
            className="rounded-xl shadow-sm hover:shadow-md transition-all border-destructive/50 text-destructive hover:bg-destructive/10"
          >
            <XIcon className="w-4 h-4 mr-2" />
            Close
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
