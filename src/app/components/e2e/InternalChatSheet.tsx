import React from "react";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "../ui/sheet";
import { InternalChatContent } from "./InternalChatContent";
import type { InternalPersona, InternalMessage } from "../../types/internal-persona";

interface InternalChatSheetProps {
  isOpen: boolean;
  persona: InternalPersona | null;
  contextMessage?: string;
  messages: InternalMessage[];
  onClose: () => void;
  onSendMessage: (content: string) => void;
  onMessageClick: (messageContent: string) => void;
}

export function InternalChatSheet({
  isOpen,
  persona,
  contextMessage,
  messages,
  onClose,
  onSendMessage,
  onMessageClick,
}: InternalChatSheetProps) {
  if (!persona) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:w-[420px] p-0 flex flex-col" aria-describedby={undefined}>
        <SheetTitle className="sr-only">
          Internal Consultation with {persona.name}
        </SheetTitle>
        <InternalChatContent
          persona={persona}
          contextMessage={contextMessage}
          messages={messages}
          onClose={onClose}
          onSendMessage={onSendMessage}
          onMessageClick={onMessageClick}
        />
      </SheetContent>
    </Sheet>
  );
}