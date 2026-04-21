import React from "react";
import { MoreVertical, MessageCircleQuestion } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import type { InternalPersona, Message } from "../../types/internal-persona";

interface MessageActionMenuProps {
  message: Message;
  side: "left" | "right";
  internalPersonas: InternalPersona[];
  onConsultPersona: (persona: InternalPersona, contextMessage: string) => void;
  agentHasActiveControl: boolean;
}

export function MessageActionMenu({
  message,
  side,
  internalPersonas,
  onConsultPersona,
  agentHasActiveControl,
}: MessageActionMenuProps) {
  if (!agentHasActiveControl) return null;

  const getSubTypeLabel = (subType: string) => {
    const labels: Record<string, string> = {
      manual: "AI",
      menu: "Menu",
      web: "Web",
      knowledge: "Knowledge Base",
    };
    return labels[subType] || subType;
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div
      className={`absolute top-1/2 -translate-y-1/2 ${
        side === "left" ? "-left-8" : "-right-8"
      } opacity-0 group-hover:opacity-100 transition-opacity`}
    >
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 rounded-full hover:bg-brand-primary/10 hover:text-brand-primary"
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={side === "left" ? "start" : "end"}>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <MessageCircleQuestion className="mr-2 h-4 w-4" />
              <span>Consult Internal Persona</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-72 max-h-[400px] overflow-auto">
              {internalPersonas.length === 0 ? (
                <div className="px-2 py-8 text-center">
                  <MessageCircleQuestion className="h-8 w-8 text-brand-neutral/30 mx-auto mb-2" />
                  <p className="text-sm text-brand-neutral">
                    No internal personas available
                  </p>
                </div>
              ) : (
                internalPersonas.map((persona) => (
                  <DropdownMenuItem
                    key={persona.id}
                    className="flex items-center gap-3 p-3 cursor-pointer"
                    onClick={() => onConsultPersona(persona, message.content)}
                  >
                    <Avatar className="h-8 w-8 border border-brand-primary/20">
                      <AvatarFallback className="bg-brand-primary/10 text-brand-primary font-semibold text-xs">
                        {getInitials(persona.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">
                        {persona.name}
                      </p>
                      <p className="text-xs text-brand-neutral truncate">
                        {persona.description}
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-xs flex-shrink-0">
                      {getSubTypeLabel(persona.subType)}
                    </Badge>
                  </DropdownMenuItem>
                ))
              )}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
