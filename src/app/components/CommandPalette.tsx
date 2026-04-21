import React, { useState, useEffect } from "react";
import { cn } from "./ui/utils";
import { Dialog, DialogContent } from "./ui/dialog";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

interface Command {
  id: string;
  title: string;
  description?: string;
  category: string;
  shortcut?: string;
  icon?: React.ReactNode;
}

const mockCommands: Command[] = [
  {
    id: "dashboard",
    title: "Go to Dashboard",
    description: "View main dashboard",
    category: "Navigation",
    shortcut: "⌘D",
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" /></svg>
  },
  {
    id: "conversations",
    title: "Open Conversations",
    description: "View all conversations",
    category: "Navigation",
    shortcut: "⌘C",
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
  },
  {
    id: "create-chatbot",
    title: "Create New Chatbot",
    description: "Add a new chatbot",
    category: "Actions",
    shortcut: "⌘N",
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
  },
  {
    id: "search-contacts",
    title: "Search Contacts",
    description: "Find contacts and leads",
    category: "Search",
    shortcut: "⌘F",
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
  },
  {
    id: "export-data",
    title: "Export Data",
    description: "Export conversations and analytics",
    category: "Actions",
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
  }
];

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect?: (command: Command) => void;
}

export default function CommandPalette({ isOpen, onClose, onSelect }: CommandPaletteProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredCommands = mockCommands.filter(
    command =>
      command.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      command.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      command.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedCommands = filteredCommands.reduce((acc, command) => {
    if (!acc[command.category]) {
      acc[command.category] = [];
    }
    acc[command.category].push(command);
    return acc;
  }, {} as Record<string, Command[]>);

  useEffect(() => {
    if (isOpen) {
      setSearchQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex(prev => 
            prev < filteredCommands.length - 1 ? prev + 1 : 0
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex(prev => 
            prev > 0 ? prev - 1 : filteredCommands.length - 1
          );
          break;
        case "Enter":
          e.preventDefault();
          if (filteredCommands[selectedIndex]) {
            onSelect?.(filteredCommands[selectedIndex]);
            onClose();
          }
          break;
        case "Escape":
          onClose();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onSelect, onClose]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="p-0 max-w-2xl">
        <div className="flex flex-col">
          {/* Search Input */}
          <div className="p-4 border-b border-border">
            <Input
              placeholder="Type a command or search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-0 focus-visible:ring-0 text-lg"
              autoFocus
            />
          </div>

          {/* Results */}
          <div className="max-h-96 overflow-y-auto">
            {Object.keys(groupedCommands).length === 0 ? (
              <div className="p-8 text-center text-brand-neutral">
                <svg className="w-12 h-12 mx-auto mb-4 text-brand-neutral-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <p>No commands found</p>
                <p className="text-sm text-brand-neutral-light mt-1">
                  Try a different search term
                </p>
              </div>
            ) : (
              Object.entries(groupedCommands).map(([category, commands]) => (
                <div key={category}>
                  <div className="px-4 py-2 bg-brand-secondary text-xs uppercase tracking-wider text-brand-neutral-dark font-medium">
                    {category}
                  </div>
                  {commands.map((command, index) => {
                    const globalIndex = filteredCommands.indexOf(command);
                    return (
                      <div
                        key={command.id}
                        className={cn(
                          "px-4 py-3 cursor-pointer border-b border-border last:border-b-0 transition-colors",
                          globalIndex === selectedIndex
                            ? "bg-brand-primary text-white"
                            : "hover:bg-brand-secondary"
                        )}
                        onClick={() => {
                          onSelect?.(command);
                          onClose();
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            {command.icon && (
                              <div className={cn(
                                "flex items-center justify-center",
                                globalIndex === selectedIndex ? "text-white" : "text-brand-neutral"
                              )}>
                                {command.icon}
                              </div>
                            )}
                            <div>
                              <div className="font-medium">{command.title}</div>
                              {command.description && (
                                <div className={cn(
                                  "text-sm",
                                  globalIndex === selectedIndex ? "text-white/80" : "text-brand-neutral"
                                )}>
                                  {command.description}
                                </div>
                              )}
                            </div>
                          </div>
                          {command.shortcut && (
                            <Badge 
                              variant="outline" 
                              className={cn(
                                "text-xs",
                                globalIndex === selectedIndex 
                                  ? "border-white/30 text-white" 
                                  : "border-brand-neutral-light text-brand-neutral"
                              )}
                            >
                              {command.shortcut}
                            </Badge>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-border bg-brand-secondary text-xs text-brand-neutral">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <Badge variant="outline" className="text-xs">↑↓</Badge>
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <Badge variant="outline" className="text-xs">↵</Badge>
                  Select
                </span>
                <span className="flex items-center gap-1">
                  <Badge variant="outline" className="text-xs">Esc</Badge>
                  Close
                </span>
              </div>
              <span>
                {filteredCommands.length} result{filteredCommands.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}