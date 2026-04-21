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
import { format } from 'date-fns';
import { cn } from '../ui/utils';
import { Badge } from '../ui/badge';
import { Bot, MessageCircle } from 'lucide-react';

interface InternalConsultationSession {
  sessionId: string;
  personaId: string;
  personaName: string;
  personaType?: string;
  consumerId: string;
  lastMessage?: string;
  lastMessageRole?: string;
  lastMessageDate?: Date;
  createdOn: Date;
  closedOn?: Date;
  messageCount: number;
  status?: 'active' | 'closed';
}

interface InternalConsultationSessionItemProps {
  session: InternalConsultationSession;
  isSelected: boolean;
  onClick: () => void;
}

export const InternalConsultationSessionItem: React.FC<InternalConsultationSessionItemProps> = ({
  session,
  isSelected,
  onClick,
}) => {
  const formatTime = (date: Date) => {
    return format(date, 'HH:mm');
  };

  const lastMessagePreview = session.lastMessage
    ? (session.lastMessage.length > 50
        ? session.lastMessage.substring(0, 50) + '...'
        : session.lastMessage)
    : 'No messages';

  const isActive = session.status === 'active';

  return (
    <div
      className={cn(
        "group relative px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200",
        "hover:bg-brand-primary/5 border border-transparent",
        isSelected && "bg-brand-primary/10 border-brand-primary/20",
        isActive && !isSelected && "bg-green-500/5 border-green-500/20"
      )}
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={cn(
          "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
          isActive ? "bg-green-500/10" : "bg-brand-primary/10"
        )}>
          <Bot className={cn(
            "w-4 h-4",
            isActive ? "text-green-600" : "text-brand-primary"
          )} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-medium text-sm text-foreground truncate">
              {session.personaName}
            </h4>
            {session.lastMessageDate && (
              <span className="text-xs text-brand-neutral flex-shrink-0">
                {formatTime(session.lastMessageDate)}
              </span>
            )}
          </div>

          {/* Last Message Preview */}
          <p className="text-xs text-brand-neutral line-clamp-1 mb-1.5">
            {lastMessagePreview}
          </p>

          {/* Badges */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {session.personaType && (
              <Badge variant="secondary" className="text-xs h-5 px-1.5">
                {session.personaType}
              </Badge>
            )}
            <Badge variant="outline" className="text-xs h-5 px-1.5">
              <MessageCircle className="w-2.5 h-2.5 mr-1" />
              {session.messageCount}
            </Badge>
            {isActive && (
              <Badge variant="outline" className="text-xs h-5 px-1.5 bg-green-500/10 text-green-700 border-green-500/30">
                Active
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Active indicator dot */}
      {isActive && (
        <div className="absolute top-2 right-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600"></span>
          </span>
        </div>
      )}
    </div>
  );
};