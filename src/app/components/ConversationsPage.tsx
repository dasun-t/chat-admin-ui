import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import ConversationsPanel from "./ConversationsPanel";
import ChatView from "./ChatView";
import { Button } from "./ui/button";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { InternalChatPanel } from "./e2e/InternalChatPanel";
import { useInternalConsultation } from "../hooks/useInternalConsultation";
import { useInternalPersonaContext } from "../contexts/InternalPersonaContext";
import type { InternalPersona } from "../types/internal-persona";
import { toast } from "sonner@2.0.3";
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

export default function ConversationsPage() {
  const [selectedConversationId, setSelectedConversationId] =
    useState<string>();
  const [showMobileChat, setShowMobileChat] = useState(false);

  // Internal Consultation Management (moved from ConversationView)
  const {
    activeConsultation,
    isSheetOpen,
    messages: consultationMessages,
    startConsultation,
    sendMessage: sendConsultationMessage,
    closeConsultation,
  } = useInternalConsultation();

  const [selectedPersona, setSelectedPersona] = useState<InternalPersona | null>(null);
  
  // Draft message state for inserting internal chat responses
  const [draftMessage, setDraftMessage] = useState<string>("");

  // Watch for persona selection from sidebar
  const { selectedPersona: contextSelectedPersona, contextMessage: contextContextMessage, clearPersona } = useInternalPersonaContext();
  
  // Confirmation dialog state
  const [showReplaceDialog, setShowReplaceDialog] = useState(false);
  const [pendingPersona, setPendingPersona] = useState<InternalPersona | null>(null);
  const [pendingContextMessage, setPendingContextMessage] = useState<string | null>(null);

  // useEffect to watch for persona selection from context (e.g., from sidebar)
  useEffect(() => {
    if (contextSelectedPersona) {
      // Check if there's already an active consultation
      if (isSheetOpen && activeConsultation) {
        // Show confirmation dialog
        setPendingPersona(contextSelectedPersona);
        setPendingContextMessage(contextContextMessage || null);
        setShowReplaceDialog(true);
      } else {
        // No active consultation, open directly
        handleStartConsultation(contextSelectedPersona, contextContextMessage || "");
      }
      // Clear from context after handling
      clearPersona();
    }
  }, [contextSelectedPersona, contextContextMessage]);

  const handleStartConsultation = (persona: InternalPersona, contextMessage: string) => {
    setSelectedPersona(persona);
    startConsultation(
      persona,
      selectedConversationId || "no-conversation",
      "current-agent-id",
      contextMessage,
      true // Open in sheet
    );
  };

  // Handler for confirming replacement
  const handleConfirmReplace = () => {
    if (pendingPersona) {
      // Close existing consultation and open new one
      closeConsultation();
      handleStartConsultation(pendingPersona, pendingContextMessage || "");
      toast.success(`Switched to consultation with ${pendingPersona.name}`);
    }
    setShowReplaceDialog(false);
    setPendingPersona(null);
    setPendingContextMessage(null);
  };

  const handleMessageClick = (messageContent: string) => {
    // Add the message content to draft
    setDraftMessage((prev) => {
      const separator = prev.trim() ? "\n\n" : "";
      return prev + separator + messageContent;
    });
    toast.success("Response added to your reply!");
  };

  const handleSelectConversation = (conversationId: string) => {
    setSelectedConversationId(conversationId);
    setShowMobileChat(true);
  };

  const handleBackToList = () => {
    setShowMobileChat(false);
    setSelectedConversationId(undefined);
  };

  const getContactName = (id: string) => {
    const contactMap: Record<string, string> = {
      "1": "dasun",
      "2": "test",
      "3": "dasun",
      "4": "Sarah Johnson",
      "5": "Mike Chen",
      "6": "Emma Davis",
      "7": "Alex Thompson",
      "8": "Lisa Wilson",
    };
    return contactMap[id] || "Unknown";
  };

  const getContactPhone = (id: string) => {
    const phoneMap: Record<string, string> = {
      "1": "(17069097466)",
      "2": "07669885533",
      "3": "07748885858",
      "4": "(555) 123-4567",
      "5": "+1 234 567 8901",
      "6": "+1 345 678 9012",
      "7": "+1 456 789 0123",
      "8": "+1 567 890 1234",
    };
    return phoneMap[id] || "Unknown";
  };

  return (
    <div className="flex h-[calc(100vh-2rem)] w-full mt-3 overflow-hidden">
      {/* Desktop Layout - Proper Flexbox with responsive widths */}
      <div className="hidden md:flex w-full h-full min-w-0">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 min-w-[250px] w-1/3 lg:w-1/4 max-w-[450px]"
        >
          <ConversationsPanel
            selectedConversationId={selectedConversationId}
            onSelectConversation={handleSelectConversation}
          />
        </motion.div>
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex-1 min-w-0"
        >
          <ChatView
            conversationId={selectedConversationId}
            contactName={
              selectedConversationId
                ? getContactName(selectedConversationId)
                : undefined
            }
            contactPhone={
              selectedConversationId
                ? getContactPhone(selectedConversationId)
                : undefined
            }
            conversationType="agent"
            draftMessage={draftMessage}
            onDraftMessageChange={setDraftMessage}
          />
        </motion.div>
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden w-full h-full">
        {!showMobileChat ? (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <div className="flex items-center gap-3 p-4 border-b border-border bg-background">
              <MessageSquare className="w-6 h-6 text-brand-primary" />
              <h1 className="font-semibold text-brand-neutral-dark">
                Conversations
              </h1>
            </div>
            <ConversationsPanel
              selectedConversationId={selectedConversationId}
              onSelectConversation={handleSelectConversation}
            />
          </motion.div>
        ) : (
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full flex flex-col"
          >
            <div className="flex items-center gap-3 p-4 border-b border-border bg-background">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBackToList}
                className="p-2 hover:bg-brand-primary/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h2 className="font-semibold text-brand-neutral-dark">
                {selectedConversationId
                  ? getContactName(selectedConversationId)
                  : "Chat"}
              </h2>
            </div>
            <div className="flex-1">
              <ChatView
                conversationId={selectedConversationId}
                contactName={
                  selectedConversationId
                    ? getContactName(selectedConversationId)
                    : undefined
                }
                contactPhone={
                  selectedConversationId
                    ? getContactPhone(selectedConversationId)
                    : undefined
                }
                conversationType="agent"
                draftMessage={draftMessage}
                onDraftMessageChange={setDraftMessage}
              />
            </div>
          </motion.div>
        )}
      </div>

      {/* Internal Chat Panel */}
      <AnimatePresence>
        {isSheetOpen && (
          <InternalChatPanel
            isOpen={isSheetOpen}
            persona={selectedPersona}
            contextMessage={activeConsultation?.contextMessage}
            messages={consultationMessages}
            onSendMessage={sendConsultationMessage}
            onClose={closeConsultation}
            onMessageClick={handleMessageClick}
          />
        )}
      </AnimatePresence>

      {/* Confirmation Dialog */}
      <AlertDialog open={showReplaceDialog} onOpenChange={setShowReplaceDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Replace Consultation</AlertDialogTitle>
            <AlertDialogDescription>
              You have an active consultation with{" "}
              <span className="font-semibold">{selectedPersona?.name || "a persona"}</span>. 
              Do you want to replace it with a consultation with{" "}
              <span className="font-semibold">{pendingPersona?.name || "another persona"}</span>?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => {
              setShowReplaceDialog(false);
              setPendingPersona(null);
              setPendingContextMessage(null);
              clearPersona();
            }}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmReplace}>
              Replace
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}