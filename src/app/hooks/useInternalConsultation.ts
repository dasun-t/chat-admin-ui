import { useState, useCallback } from "react";
import type {
  InternalPersona,
  InternalConsultation,
  InternalMessage,
} from "../types/internal-persona";
import { getPersonaResponse } from "../data/mockInternalPersonas";

export function useInternalConsultation() {
  const [activeConsultation, setActiveConsultation] =
    useState<InternalConsultation | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [messages, setMessages] = useState<InternalMessage[]>([]);

  /**
   * Start a new internal consultation
   */
  const startConsultation = useCallback(
    (
      persona: InternalPersona,
      conversationId: string,
      agentId: string,
      contextMessage?: string,
      openInSheet: boolean = true
    ) => {
      const consultationId = `consult-${Date.now()}`;

      const newConsultation: InternalConsultation = {
        id: consultationId,
        conversationId,
        personaId: persona.id,
        agentId,
        messages: [],
        contextMessage,
        status: "active",
        createdAt: new Date(),
      };

      setActiveConsultation(newConsultation);
      setMessages([]);

      if (openInSheet) {
        setIsSheetOpen(true);
        setIsPopoverOpen(false);
      } else {
        setIsPopoverOpen(true);
        setIsSheetOpen(false);
      }

      // If there's a context message, send it automatically
      if (contextMessage) {
        setTimeout(() => {
          const contextMsg: InternalMessage = {
            id: `msg-${Date.now()}-context`,
            consultationId,
            content: contextMessage,
            sender: "agent",
            timestamp: new Date(),
          };
          setMessages([contextMsg]);

          // Simulate persona response
          setTimeout(() => {
            const response = getPersonaResponse(persona.id, contextMessage);
            const responseMsg: InternalMessage = {
              id: `msg-${Date.now()}-response`,
              consultationId,
              content: response,
              sender: "persona",
              timestamp: new Date(),
            };
            setMessages((prev) => [...prev, responseMsg]);
          }, 1500 + Math.random() * 1500); // 1.5-3 second delay
        }, 100);
      }
    },
    []
  );

  /**
   * Send a message in the active consultation
   */
  const sendMessage = useCallback(
    (content: string) => {
      if (!activeConsultation || !content.trim()) return;

      const agentMessage: InternalMessage = {
        id: `msg-${Date.now()}`,
        consultationId: activeConsultation.id,
        content: content.trim(),
        sender: "agent",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, agentMessage]);

      // Simulate persona response after delay
      setTimeout(() => {
        const response = getPersonaResponse(
          activeConsultation.personaId,
          content
        );
        const personaMessage: InternalMessage = {
          id: `msg-${Date.now() + 1}`,
          consultationId: activeConsultation.id,
          content: response,
          sender: "persona",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, personaMessage]);
      }, 1000 + Math.random() * 2000); // 1-3 second delay
    },
    [activeConsultation]
  );

  /**
   * Close the active consultation
   */
  const closeConsultation = useCallback(() => {
    if (activeConsultation) {
      setActiveConsultation({
        ...activeConsultation,
        status: "closed",
        closedAt: new Date(),
      });
    }
    setIsSheetOpen(false);
    setIsPopoverOpen(false);
    setMessages([]);
  }, [activeConsultation]);

  /**
   * Mark a message as selected (for visual feedback)
   */
  const markMessageSelected = useCallback((messageId: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, isSelected: true } : msg
      )
    );

    // Reset selection after animation
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId ? { ...msg, isSelected: false } : msg
        )
      );
    }, 1000);
  }, []);

  return {
    activeConsultation,
    isSheetOpen,
    isPopoverOpen,
    messages,
    startConsultation,
    sendMessage,
    closeConsultation,
    markMessageSelected,
  };
}
