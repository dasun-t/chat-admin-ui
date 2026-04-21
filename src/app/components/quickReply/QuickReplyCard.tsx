import React from "react";
import { QuickReply } from "@/types/quickReply";
import { getMediaIcon, getMediaColor } from "@/utils/richContentConverter";
import { formatDistanceToNow } from "date-fns";
import { Copy, Edit, Trash2, MessageSquare, ImageIcon, Video, FileText, Music } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

interface QuickReplyCardProps {
  quickReply: QuickReply;
  onEdit: (quickReply: QuickReply) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}

export const QuickReplyCard: React.FC<QuickReplyCardProps> = ({
  quickReply,
  onEdit,
  onDelete,
  onDuplicate,
}) => {
  const hasMedia = quickReply.mediaFiles && quickReply.mediaFiles.length > 0;
  const hasMessage = quickReply.message && quickReply.message.trim().length > 0;

  // Get content type label
  const getContentTypeLabel = (): string => {
    if (hasMedia && hasMessage) {
      return `${quickReply.mediaFiles!.length} File${quickReply.mediaFiles!.length > 1 ? "s" : ""} + Text`;
    }
    if (hasMedia) {
      return `${quickReply.mediaFiles!.length} File${quickReply.mediaFiles!.length > 1 ? "s" : ""}`;
    }
    return "Text Only";
  };

  // Get media type icons
  const getMediaTypeIcons = () => {
    if (!hasMedia) return null;

    const types = new Set(quickReply.mediaFiles!.map((m) => m.type));
    const iconMap: Record<string, React.ReactNode> = {
      image: <ImageIcon className="size-4" />,
      video: <Video className="size-4" />,
      document: <FileText className="size-4" />,
      audio: <Music className="size-4" />,
    };

    return (
      <div className="flex items-center gap-1">
        {Array.from(types).map((type) => (
          <span key={type} className={getMediaColor(type)}>
            {iconMap[type]}
          </span>
        ))}
      </div>
    );
  };

  // Truncate message
  const truncateMessage = (text: string, maxLength: number = 120): string => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  };

  return (
    <div className="border border-border rounded-lg p-4 bg-card hover:shadow-md transition-shadow group">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          {/* Shortcut Badge */}
          <div className="flex items-center gap-2 mb-2">
            <Badge
              variant="outline"
              className="bg-brand-primary/10 text-brand-primary border-brand-primary/20 font-mono"
            >
              {quickReply.shortcut}
            </Badge>
            {getMediaTypeIcons()}
          </div>

          {/* Title */}
          {quickReply.title && (
            <h3 className="text-card-foreground mb-1 truncate">
              {quickReply.title}
            </h3>
          )}

          {/* Content Type */}
          <p className="text-sm text-muted-foreground">
            {getContentTypeLabel()}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(quickReply)}
            title="Edit"
          >
            <Edit className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDuplicate(quickReply.id)}
            title="Duplicate"
          >
            <Copy className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(quickReply.id)}
            title="Delete"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>

      {/* Message Preview */}
      {hasMessage && (
        <div className="bg-muted/50 rounded p-3 mb-3">
          <div className="flex items-start gap-2">
            <MessageSquare className="size-4 text-muted-foreground shrink-0 mt-0.5" />
            <p className="text-sm text-card-foreground whitespace-pre-wrap break-words">
              {truncateMessage(quickReply.message!)}
            </p>
          </div>
        </div>
      )}

      {/* Media Thumbnails */}
      {hasMedia && (
        <div className="grid grid-cols-3 gap-2 mb-3">
          {quickReply.mediaFiles!.slice(0, 3).map((media) => (
            <div
              key={media.id}
              className="relative aspect-square rounded overflow-hidden bg-muted"
            >
              {media.type === "image" ? (
                <img
                  src={media.fileUrl}
                  alt={media.fileName}
                  className="w-full h-full object-cover"
                />
              ) : media.type === "video" ? (
                <div className="w-full h-full flex items-center justify-center bg-purple-100">
                  <Video className="size-8 text-purple-600" />
                </div>
              ) : media.type === "document" ? (
                <div className="w-full h-full flex items-center justify-center bg-green-100">
                  <FileText className="size-8 text-green-600" />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-orange-100">
                  <Music className="size-8 text-orange-600" />
                </div>
              )}
              {media.caption && (
                <div className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-xs p-1 truncate">
                  {media.caption}
                </div>
              )}
            </div>
          ))}
          {quickReply.mediaFiles!.length > 3 && (
            <div className="aspect-square rounded bg-muted flex items-center justify-center">
              <p className="text-sm text-muted-foreground">
                +{quickReply.mediaFiles!.length - 3} more
              </p>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
        <span>
          Updated {formatDistanceToNow(quickReply.updatedAt, { addSuffix: true })}
        </span>
        <span className="truncate ml-2">{quickReply.createdBy}</span>
      </div>
    </div>
  );
};
