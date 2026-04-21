import React, { useEffect, useRef, useState } from "react";
import { QuickReply } from "@/types/quickReply";
import { Badge } from "../ui/badge";
import { MessageSquare, Image, Video, FileText, Music } from "lucide-react";

interface QuickReplyPickerProps {
  quickReplies: QuickReply[];
  onSelect: (quickReply: QuickReply) => void;
  searchQuery: string;
  position?: { top: number; left: number };
}

export const QuickReplyPicker: React.FC<QuickReplyPickerProps> = ({
  quickReplies,
  onSelect,
  searchQuery,
  position,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [quickReplies]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (quickReplies.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % quickReplies.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + quickReplies.length) % quickReplies.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (quickReplies[selectedIndex]) {
          onSelect(quickReplies[selectedIndex]);
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [quickReplies, selectedIndex, onSelect]);

  // Scroll selected item into view
  useEffect(() => {
    if (containerRef.current) {
      const selectedElement = containerRef.current.children[selectedIndex] as HTMLElement;
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }
  }, [selectedIndex]);

  if (quickReplies.length === 0) {
    return (
      <div
        className="absolute z-50 w-full max-w-md bg-card border border-border rounded-lg shadow-lg p-4"
        style={position}
      >
        <p className="text-sm text-muted-foreground text-center">
          No quick replies found for "{searchQuery}"
        </p>
      </div>
    );
  }

  const getMediaIcon = (quickReply: QuickReply) => {
    if (!quickReply.mediaFiles || quickReply.mediaFiles.length === 0) {
      return <MessageSquare className="size-4 text-muted-foreground" />;
    }

    const types = new Set(quickReply.mediaFiles.map((m) => m.type));
    
    if (types.has("image")) {
      return <Image className="size-4 text-blue-600" />;
    }
    if (types.has("video")) {
      return <Video className="size-4 text-purple-600" />;
    }
    if (types.has("document")) {
      return <FileText className="size-4 text-green-600" />;
    }
    if (types.has("audio")) {
      return <Music className="size-4 text-orange-600" />;
    }

    return <MessageSquare className="size-4 text-muted-foreground" />;
  };

  const truncateText = (text: string, maxLength: number = 60): string => {
    if (!text || text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  };

  return (
    <div
      ref={containerRef}
      className="absolute z-50 w-full max-w-md bg-card border border-border rounded-lg shadow-lg overflow-hidden"
      style={position}
    >
      <div className="max-h-80 overflow-y-auto">
        {quickReplies.map((quickReply, index) => (
          <button
            key={quickReply.id}
            type="button"
            onClick={() => onSelect(quickReply)}
            className={`
              w-full text-left px-4 py-3 transition-colors
              ${index === selectedIndex
                ? "bg-brand-primary/10"
                : "hover:bg-muted/50"
              }
              ${index !== quickReplies.length - 1 ? "border-b border-border" : ""}
            `}
          >
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div className="shrink-0 mt-1">
                {getMediaIcon(quickReply)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* Shortcut & Title */}
                <div className="flex items-center gap-2 mb-1">
                  <Badge
                    variant="outline"
                    className="text-xs font-mono bg-brand-primary/5 text-brand-primary border-brand-primary/20"
                  >
                    {quickReply.shortcut}
                  </Badge>
                  {quickReply.title && (
                    <span className="text-sm text-card-foreground truncate">
                      {quickReply.title}
                    </span>
                  )}
                </div>

                {/* Message Preview */}
                {quickReply.message && (
                  <p className="text-sm text-muted-foreground">
                    {truncateText(quickReply.message)}
                  </p>
                )}

                {/* Media Count */}
                {quickReply.mediaFiles && quickReply.mediaFiles.length > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {quickReply.mediaFiles.length} file{quickReply.mediaFiles.length > 1 ? "s" : ""} attached
                  </p>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Footer Hint */}
      <div className="bg-muted/50 px-4 py-2 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Use <kbd className="px-1 py-0.5 bg-card border border-border rounded">↑</kbd>{" "}
          <kbd className="px-1 py-0.5 bg-card border border-border rounded">↓</kbd> to navigate,{" "}
          <kbd className="px-1 py-0.5 bg-card border border-border rounded">Enter</kbd> to select
        </p>
      </div>
    </div>
  );
};