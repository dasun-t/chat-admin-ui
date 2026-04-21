/*
 * (C) Copyright 2010-2026 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 * These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

"use client";
import React, { createContext, useContext, useState, useCallback } from 'react';
import type { InternalPersona, InternalMessage } from '../types/internal-persona';
import { getPersonaResponse } from '../data/mockInternalPersonas';

interface ChatMessage {
  id: string;
  text: string | object;
  from: 'agent' | 'persona';
  timestamp: Date;
  isSelected?: boolean;
}

interface ActiveConsultation {
  id: string;
  contextMessage?: string;
  createdAt: Date;
}

interface InternalConsultationContextType {
  activeConsultation: ActiveConsultation | null;
  chatSessionId: string | null;
  consumerId: string | null;
  messages: InternalMessage[];
  chatMessages: ChatMessage[];
  startConsultation: (persona: InternalPersona, contextMessage?: string, consumerId?: string) => void;
  sendMessage: (content: string) => Promise<void>;
  closeConsultation: () => void;
  addMessageToCustomerChat: (message: string) => void;
}

const InternalConsultationContext = createContext<InternalConsultationContextType | undefined>(undefined);

export function InternalConsultationProvider({ children }: { children: React.ReactNode }) {
  const [activeConsultation, setActiveConsultation] = useState<ActiveConsultation | null>(null);
  const [chatSessionId, setChatSessionId] = useState<string | null>(null);
  const [consumerId, setConsumerId] = useState<string | null>(null);
  const [messages, setMessages] = useState<InternalMessage[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentPersona, setCurrentPersona] = useState<InternalPersona | null>(null);

  const startConsultation = useCallback((persona: InternalPersona, contextMessage?: string, consumerIdParam?: string) => {
    const consultationId = `consult-${Date.now()}`;
    const sessionId = `session-${Date.now()}`;

    setActiveConsultation({
      id: consultationId,
      contextMessage,
      createdAt: new Date(),
    });
    setChatSessionId(sessionId);
    setConsumerId(consumerIdParam || null);
    setCurrentPersona(persona);
    setMessages([]);
    setChatMessages([]);

    // If there's a context message, send it automatically
    if (contextMessage) {
      setTimeout(() => {
        const contextMsg: ChatMessage = {
          id: `msg-${Date.now()}-context`,
          text: contextMessage,
          from: 'agent',
          timestamp: new Date(),
        };
        setChatMessages([contextMsg]);

        // Simulate persona response
        setTimeout(() => {
          const response = getPersonaResponse(persona.id, contextMessage);
          const responseMsg: ChatMessage = {
            id: `msg-${Date.now()}-response`,
            text: response,
            from: 'persona',
            timestamp: new Date(),
          };
          setChatMessages(prev => [...prev, responseMsg]);
        }, 1500 + Math.random() * 1500);
      }, 100);
    }
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!activeConsultation || !content.trim() || !currentPersona) return;

    const agentMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      text: content.trim(),
      from: 'agent',
      timestamp: new Date(),
    };

    setChatMessages(prev => [...prev, agentMessage]);

    const internalMsg: InternalMessage = {
      id: agentMessage.id,
      consultationId: activeConsultation.id,
      content: content.trim(),
      sender: 'agent',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, internalMsg]);

    // Simulate persona response
    setTimeout(() => {
      const response = getPersonaResponse(currentPersona.id, content);
      const personaMessage: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        text: response,
        from: 'persona',
        timestamp: new Date(),
      };
      setChatMessages(prev => [...prev, personaMessage]);

      const personaInternalMsg: InternalMessage = {
        id: personaMessage.id,
        consultationId: activeConsultation.id,
        content: response,
        sender: 'persona',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, personaInternalMsg]);
    }, 1000 + Math.random() * 2000);
  }, [activeConsultation, currentPersona]);

  const closeConsultation = useCallback(() => {
    setActiveConsultation(null);
    setChatSessionId(null);
    setConsumerId(null);
    setMessages([]);
    setChatMessages([]);
    setCurrentPersona(null);
  }, []);

  const addMessageToCustomerChat = useCallback((message: string) => {
    // This would integrate with the customer chat system
    console.log('Adding message to customer chat:', message);
    // TODO: Implement actual integration
  }, []);

  return (
    <InternalConsultationContext.Provider
      value={{
        activeConsultation,
        chatSessionId,
        consumerId,
        messages,
        chatMessages,
        startConsultation,
        sendMessage,
        closeConsultation,
        addMessageToCustomerChat,
      }}
    >
      {children}
    </InternalConsultationContext.Provider>
  );
}

export function useInternalConsultationContext() {
  const context = useContext(InternalConsultationContext);
  if (!context) {
    throw new Error('useInternalConsultationContext must be used within InternalConsultationProvider');
  }
  return context;
}
