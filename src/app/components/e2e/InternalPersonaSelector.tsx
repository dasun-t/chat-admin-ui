import React from "react";
import { motion } from "motion/react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { MessageCircleQuestion, ChevronRight } from "lucide-react";
import type { InternalPersona } from "../../types/internal-persona";

interface InternalPersonaSelectorProps {
  personas: InternalPersona[];
  onSelectPersona: (persona: InternalPersona) => void;
  isCollapsed?: boolean;
}

export function InternalPersonaSelector({
  personas,
  onSelectPersona,
  isCollapsed = false,
}: InternalPersonaSelectorProps) {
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

  if (isCollapsed) {
    return (
      <Popover>
        <PopoverTrigger asChild>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center shadow-lg hover:shadow-xl hover:bg-brand-primary-dark transition-all duration-300"
          >
            <MessageCircleQuestion className="w-6 h-6 text-white" />
          </motion.button>
        </PopoverTrigger>
        <PopoverContent
          side="right"
          align="start"
          className="w-80 p-0 ml-2"
        >
          <PersonaSelectorContent
            personas={personas}
            onSelectPersona={onSelectPersona}
            getSubTypeLabel={getSubTypeLabel}
            getInitials={getInitials}
          />
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className="w-full flex items-center gap-3 px-4 py-3 h-auto justify-start bg-gradient-to-r from-brand-primary/5 to-brand-accent/5 hover:from-brand-primary/10 hover:to-brand-accent/10 border border-brand-primary/20 rounded-xl transition-all duration-200 group"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <MessageCircleQuestion className="w-5 h-5 text-brand-primary" />
          </motion.div>
          <span className="text-brand-neutral-dark font-medium">
            Internal Support
          </span>
          <ChevronRight className="w-4 h-4 ml-auto text-brand-neutral group-hover:text-brand-primary transition-colors" />
        </Button>
      </PopoverTrigger>
      <PopoverContent side="right" align="start" className="w-80 p-0 ml-2">
        <PersonaSelectorContent
          personas={personas}
          onSelectPersona={onSelectPersona}
          getSubTypeLabel={getSubTypeLabel}
          getInitials={getInitials}
        />
      </PopoverContent>
    </Popover>
  );
}

interface PersonaSelectorContentProps {
  personas: InternalPersona[];
  onSelectPersona: (persona: InternalPersona) => void;
  getSubTypeLabel: (subType: string) => string;
  getInitials: (name: string) => string;
}

function PersonaSelectorContent({
  personas,
  onSelectPersona,
  getSubTypeLabel,
  getInitials,
}: PersonaSelectorContentProps) {
  return (
    <div className="max-h-[400px] overflow-auto">
      {/* Header */}
      <div className="sticky top-0 bg-card border-b border-border px-4 py-3 z-10">
        <h3 className="font-semibold text-brand-neutral-dark">
          Select Internal Persona
        </h3>
        <p className="text-xs text-brand-neutral mt-1">
          Get help from head office experts
        </p>
      </div>

      {/* Persona List */}
      <div className="p-2">
        {personas.length === 0 ? (
          <div className="text-center py-8 px-4">
            <MessageCircleQuestion className="w-12 h-12 text-brand-neutral/30 mx-auto mb-2" />
            <p className="text-sm text-brand-neutral">
              No internal personas available
            </p>
          </div>
        ) : (
          personas.map((persona, index) => (
            <motion.button
              key={persona.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onSelectPersona(persona)}
              className="w-full flex items-center gap-3 p-3 hover:bg-brand-primary/5 rounded-xl transition-colors group"
            >
              <Avatar className="h-10 w-10 border-2 border-brand-primary/20 group-hover:border-brand-primary/40 transition-colors">
                <AvatarFallback className="bg-brand-primary/10 text-brand-primary font-semibold text-sm">
                  {getInitials(persona.name)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-left min-w-0">
                <p className="font-medium text-brand-neutral-dark text-sm truncate">
                  {persona.name}
                </p>
                <p className="text-xs text-brand-neutral truncate">
                  {persona.description}
                </p>
              </div>
              <Badge variant="secondary" className="text-xs flex-shrink-0">
                {getSubTypeLabel(persona.subType)}
              </Badge>
            </motion.button>
          ))
        )}
      </div>
    </div>
  );
}
