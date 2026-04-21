import React from "react";
import { motion } from "motion/react";
import { InternalChatContent } from "./InternalChatContent";
import type { InternalPersona, InternalMessage } from "../../types/internal-persona";

interface InternalChatPanelProps {
  isOpen: boolean;
  persona: InternalPersona | null;
  contextMessage?: string;
  messages: InternalMessage[];
  onClose: () => void;
  onSendMessage: (content: string) => void;
  onMessageClick: (messageContent: string) => void;
}

export function InternalChatPanel({
  isOpen,
  persona,
  contextMessage,
  messages,
  onClose,
  onSendMessage,
  onMessageClick,
}: InternalChatPanelProps) {
  if (!isOpen || !persona) return null;

  return (
    <motion.div
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: 420, opacity: 1 }}
      exit={{ width: 0, opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="flex-shrink-0 border-l overflow-hidden relative"
      style={{ width: 420 }}
    >
      {/* Gradient border effect on the left */}
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#BD00FF] via-[#27CDF1] to-[#8E3AFA]" />
      
      <div className="h-full w-[420px] bg-background">
        <InternalChatContent
          persona={persona}
          contextMessage={contextMessage}
          messages={messages}
          onClose={onClose}
          onSendMessage={onSendMessage}
          onMessageClick={onMessageClick}
        />
      </div>
    </motion.div>
  );
}