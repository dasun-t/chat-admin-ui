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
import React from 'react';
import { InternalConsultationChatHeader } from './InternalConsultationChatHeader';
import { format } from 'date-fns';
import { cn } from '../ui/utils';
import { Bot, User } from 'lucide-react';
import { motion } from 'motion/react';

interface ChatMessageSession {
  messageId: string;
  role: string;
  content: string;
  content_type: string;
  created_on: string;
}

interface InternalConsultationSessionViewProps {
  sessionId: string;
  personaName: string;
  messages: ChatMessageSession[];
  isLoading: boolean;
}

export const InternalConsultationSessionView: React.FC<InternalConsultationSessionViewProps> = ({
  sessionId,
  personaName,
  messages,
  isLoading,
}) => {
  const formatTimestamp = (timestamp: string) => {
    try {
      return format(new Date(timestamp), 'HH:mm');
    } catch {
      return '';
    }
  };

  const renderMessage = (message: ChatMessageSession, index: number) => {
    const isAgent = message.role === 'user' || message.role === 'agent';
    const isPersona = message.role === 'assistant' || message.role === 'persona';

    return (
      <motion.div
        key={message.messageId}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className={cn(
          "flex gap-3 mb-4",
          isAgent && "justify-end"
        )}
      >
        {/* Persona Avatar */}
        {isPersona && (
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-brand-primary/20 to-brand-primary-light/20 flex items-center justify-center">
            <Bot className="w-4 h-4 text-brand-primary" />
          </div>
        )}

        {/* Message Content */}
        <div className={cn(
          "max-w-[70%] rounded-2xl px-4 py-2.5",
          isAgent && "bg-brand-primary text-white",
          isPersona && "bg-muted text-foreground"
        )}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {message.content}
          </p>
          <div className={cn(
            "text-xs mt-1.5 opacity-70",
            isAgent ? "text-white" : "text-brand-neutral"
          )}>
            {formatTimestamp(message.created_on)}
          </div>
        </div>

        {/* Agent Avatar */}
        {isAgent && (
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center">
            <User className="w-4 h-4 text-brand-primary" />
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <InternalConsultationChatHeader
        personaName={personaName}
        status="closed"
        messageCount={messages.length}
      />

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="inline-block w-8 h-8 border-4 border-brand-primary/30 border-t-brand-primary rounded-full animate-spin mb-3"></div>
              <p className="text-sm text-brand-neutral">Loading messages...</p>
            </div>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-brand-neutral text-sm">No messages in this session</p>
          </div>
        ) : (
          <div className="space-y-2">
            {messages.map((message, index) => renderMessage(message, index))}
          </div>
        )}
      </div>
    </div>
  );
};
