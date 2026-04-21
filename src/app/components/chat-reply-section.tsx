"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ReplyTab } from "./reply-tab";
import { QuickRepliesTab } from "./quick-replies-tab";
import { QuickReply } from "@/types/quickReply";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

interface ChatReplySectionProps {
  quickReplies?: string[];
  onSendMessage: (message: string, files?: File[]) => void;
  onCloseSession: () => void;
  draftMessage?: string;
  onDraftMessageChange?: (message: string) => void;
}

export function ChatReplySection({
  quickReplies = [],
  onSendMessage,
  onCloseSession,
  draftMessage = "",
  onDraftMessageChange,
}: ChatReplySectionProps) {
  const [activeTab, setActiveTab] = useState<"reply" | "quickReplies">("reply");
  const [showCloseDialog, setShowCloseDialog] = useState(false);
  const [loadedQuickReply, setLoadedQuickReply] = useState<QuickReply | null>(
    null
  );

  const tabs = [
    { id: "reply" as const, label: "Reply" },
    { id: "quickReplies" as const, label: "Quick Replies" },
  ];

  const handleCloseSession = () => {
    setShowCloseDialog(true);
  };

  const confirmCloseSession = () => {
    setShowCloseDialog(false);
    onCloseSession();
  };

  // Handle quick reply loading from Quick Replies tab
  const handleLoadQuickReply = (quickReply: QuickReply) => {
    setLoadedQuickReply(quickReply);
    // Switch to Reply tab
    setActiveTab("reply");
  };

  // Clear loaded quick reply after it's been loaded
  const handleQuickReplyLoaded = () => {
    setLoadedQuickReply(null);
  };

  return (
    <>
      <motion.div
        className="border-t border-border/50 bg-background"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* Tabs */}
        <div className="px-6 pt-4 flex items-center gap-6 border-b border-border/50">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 px-1 relative transition-colors ${
                activeTab === tab.id
                  ? "text-brand-primary"
                  : "text-brand-neutral hover:text-brand-neutral-dark"
              }`}
            >
              <span className="font-medium">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary"
                  layoutId="activeTab"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "reply" ? (
            <ReplyTab
              key="reply"
              onSendMessage={onSendMessage}
              onCloseSession={handleCloseSession}
              loadedQuickReply={loadedQuickReply}
              onQuickReplyLoaded={handleQuickReplyLoaded}
              draftMessage={draftMessage}
              onDraftMessageChange={onDraftMessageChange}
            />
          ) : (
            <QuickRepliesTab
              key="quickReplies"
              quickReplies={quickReplies}
              onSendMessage={onSendMessage}
              onCloseSession={handleCloseSession}
              onLoadQuickReply={handleLoadQuickReply}
            />
          )}
        </AnimatePresence>
      </motion.div>

      {/* Close Session Confirmation Dialog */}
      <AlertDialog open={showCloseDialog} onOpenChange={setShowCloseDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Close Session?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to close this session? This action will end
              the current conversation.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmCloseSession}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              Close Session
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}