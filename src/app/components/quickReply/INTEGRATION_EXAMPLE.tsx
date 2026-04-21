/**
 * INTEGRATION EXAMPLE - DO NOT USE DIRECTLY
 * 
 * This file shows how to integrate QuickReplyPicker and QuickReplySendModal
 * into your existing AgentReplySection component.
 * 
 * Copy the relevant parts into your actual AgentReplySection.tsx file.
 */

import React, { useState, useRef, useEffect } from "react";
import { QuickReply } from "@/types/quickReply";
import { useQuickReplies } from "@/hooks/useQuickReplies";
import { QuickReplyPicker } from "./QuickReplyPicker";
import { QuickReplySendModal } from "./QuickReplySendModal";
import { detectShortcutInText } from "@/utils/quickReplyIntegration";
import { prepareQuickReplyForSending } from "@/utils/richContentConverter";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Send } from "lucide-react";

/**
 * Example AgentReplySection with Quick Reply Integration
 */
export const AgentReplySectionExample: React.FC = () => {
  // Your existing state
  const [messageText, setMessageText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Quick Reply state
  const { searchByShortcut } = useQuickReplies();
  const [shortcutQuery, setShortcutQuery] = useState("");
  const [selectedQuickReply, setSelectedQuickReply] = useState<QuickReply | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  // Handle text change
  const handleTextChange = (value: string) => {
    setMessageText(value);

    // Detect shortcut
    const detectedShortcut = detectShortcutInText(value);
    
    if (detectedShortcut) {
      setShortcutQuery(detectedShortcut);
      setShowPicker(true);
    } else {
      setShortcutQuery("");
      setShowPicker(false);
    }
  };

  // Handle quick reply selection from picker
  const handleQuickReplySelect = (quickReply: QuickReply) => {
    setShowPicker(false);
    setSelectedQuickReply(quickReply);
    
    // Clear the shortcut from textarea
    if (textareaRef.current) {
      const text = messageText;
      const textWithoutShortcut = text.replace(/\/\w+$/, "");
      setMessageText(textWithoutShortcut);
    }
  };

  // Handle send from quick reply modal
  const handleQuickReplySend = async (
    processedMessage: string | undefined,
    mediaFiles: QuickReply["mediaFiles"]
  ) => {
    try {
      // Send media first (if exists)
      if (mediaFiles && mediaFiles.length > 0) {
        const { richContent } = prepareQuickReplyForSending(mediaFiles, undefined);
        
        if (richContent) {
          // Send to your API
          console.log("Sending media:", richContent);
          // await yourChatAPI.sendMediaMessage(richContent);
          
          // Example format:
          // POST /api/messages
          // Body: { type: "media", content: richContent }
        }
      }

      // Then send text (if exists)
      if (processedMessage) {
        console.log("Sending message:", processedMessage);
        // await yourChatAPI.sendTextMessage(processedMessage);
        
        // Example format:
        // POST /api/messages
        // Body: { type: "text", content: processedMessage }
      }

      // Clear textarea
      setMessageText("");
      setSelectedQuickReply(null);
      
      // Show success notification
      alert("Quick reply sent successfully!");
    } catch (error) {
      console.error("Error sending quick reply:", error);
      alert("Failed to send quick reply");
    }
  };

  // Handle Escape key to close picker
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && showPicker) {
        setShowPicker(false);
        setShortcutQuery("");
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [showPicker]);

  // Get matching quick replies
  const matchingQuickReplies = shortcutQuery ? searchByShortcut(shortcutQuery) : [];

  return (
    <div className="relative">
      {/* Message Input */}
      <div className="relative">
        <Textarea
          ref={textareaRef}
          value={messageText}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder="Type your message... or use / for quick replies"
          className="min-h-[100px] pr-12"
        />

        {/* Send Button */}
        <Button
          type="button"
          size="sm"
          className="absolute bottom-2 right-2"
          disabled={!messageText.trim()}
          onClick={() => {
            // Your regular send logic
            console.log("Sending:", messageText);
            setMessageText("");
          }}
        >
          <Send className="size-4" />
        </Button>
      </div>

      {/* Quick Reply Picker */}
      {showPicker && matchingQuickReplies.length > 0 && (
        <div className="absolute bottom-full mb-2 left-0 right-0">
          <QuickReplyPicker
            quickReplies={matchingQuickReplies}
            onSelect={handleQuickReplySelect}
            searchQuery={shortcutQuery}
          />
        </div>
      )}

      {/* Quick Reply Send Modal */}
      <QuickReplySendModal
        open={!!selectedQuickReply}
        onClose={() => setSelectedQuickReply(null)}
        quickReply={selectedQuickReply}
        onSend={handleQuickReplySend}
      />

      {/* Helper Text */}
      <p className="text-xs text-muted-foreground mt-2">
        💡 Tip: Type <code className="bg-muted px-1 py-0.5 rounded">/</code> to use quick replies
      </p>
    </div>
  );
};

/**
 * INTEGRATION STEPS:
 * 
 * 1. Import required components and hooks:
 *    - import { useQuickReplies } from "@/hooks/useQuickReplies";
 *    - import { QuickReplyPicker } from "@/components/quickReply/QuickReplyPicker";
 *    - import { QuickReplySendModal } from "@/components/quickReply/QuickReplySendModal";
 *    - import { detectShortcutInText } from "@/utils/quickReplyIntegration";
 *    - import { prepareQuickReplyForSending } from "@/utils/richContentConverter";
 * 
 * 2. Add state to your component:
 *    const { searchByShortcut } = useQuickReplies();
 *    const [shortcutQuery, setShortcutQuery] = useState("");
 *    const [selectedQuickReply, setSelectedQuickReply] = useState<QuickReply | null>(null);
 *    const [showPicker, setShowPicker] = useState(false);
 * 
 * 3. Modify your textarea onChange handler to detect shortcuts:
 *    const detectedShortcut = detectShortcutInText(value);
 *    if (detectedShortcut) {
 *      setShortcutQuery(detectedShortcut);
 *      setShowPicker(true);
 *    }
 * 
 * 4. Add QuickReplyPicker component above/below your textarea
 * 
 * 5. Add QuickReplySendModal component
 * 
 * 6. In the onSend handler, format and send the data to your chat API
 * 
 * 7. Test!
 */
