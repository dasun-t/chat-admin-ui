import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { InternalChatContent } from "./InternalChatContent";
import type { InternalPersona, InternalMessage } from "../../types/internal-persona";

interface InternalChatPopoverProps {
  isOpen: boolean;
  persona: InternalPersona | null;
  messages: InternalMessage[];
  onClose: () => void;
  onSendMessage: (content: string) => void;
  onMessageClick: (messageContent: string) => void;
}

export function InternalChatPopover({
  isOpen,
  persona,
  messages,
  onClose,
  onSendMessage,
  onMessageClick,
}: InternalChatPopoverProps) {
  if (!persona) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            onClick={onClose}
          />

          {/* Popover Window with gradient border */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ 
              duration: 0.3, 
              ease: [0.4, 0, 0.2, 1],
              opacity: { duration: 0.2 }
            }}
            className="fixed bottom-4 left-4 w-[380px] h-[600px] z-[70] overflow-hidden"
          >
            {/* Gradient border wrapper */}
            <div className="relative w-full h-full rounded-2xl p-[2px] bg-gradient-to-br from-[#BD00FF] via-[#27CDF1] to-[#8E3AFA] shadow-2xl">
              {/* Inner content with background */}
              <div className="w-full h-full rounded-2xl overflow-hidden bg-background">
                <InternalChatContent
                  persona={persona}
                  messages={messages}
                  onClose={onClose}
                  onSendMessage={onSendMessage}
                  onMessageClick={onMessageClick}
                />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
