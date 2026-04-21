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
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Bot, X, Settings2 } from 'lucide-react';
import { cn } from '../ui/utils';

interface InternalConsultationChatHeaderProps {
  personaName: string;
  personaType?: string;
  status?: 'active' | 'closed';
  messageCount?: number;
  onClose?: () => void;
  className?: string;
}

export const InternalConsultationChatHeader: React.FC<InternalConsultationChatHeaderProps> = ({
  personaName,
  personaType,
  status = 'active',
  messageCount,
  onClose,
  className,
}) => {
  return (
    <div className={cn(
      "flex items-center justify-between px-4 py-3 border-b bg-background",
      className
    )}>
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {/* Persona Avatar */}
        <Avatar className="h-10 w-10 border-2 border-brand-primary/20">
          <AvatarFallback className="bg-gradient-to-br from-brand-primary/20 to-brand-primary-light/20 text-brand-primary font-semibold">
            <Bot className="w-5 h-5" />
          </AvatarFallback>
        </Avatar>

        {/* Persona Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">
            {personaName}
          </h3>
          <div className="flex items-center gap-2 flex-wrap">
            {personaType && (
              <Badge variant="secondary" className="text-xs">
                {personaType}
              </Badge>
            )}
            {status === 'active' ? (
              <Badge variant="outline" className="text-xs bg-green-500/10 text-green-700 border-green-500/30">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5 animate-pulse"></span>
                Active
              </Badge>
            ) : (
              <Badge variant="secondary" className="text-xs">
                Closed
              </Badge>
            )}
            {messageCount !== undefined && (
              <span className="text-xs text-brand-neutral">
                {messageCount} {messageCount === 1 ? 'message' : 'messages'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        {onClose && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
};