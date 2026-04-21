import { QuickReplyMedia, RichContentMessage } from "@/types/quickReply";

// Convert QuickReplyMedia to RichContentMessage format
export const convertToRichContent = (
  media: QuickReplyMedia
): RichContentMessage => {
  const richContent: RichContentMessage = {
    type: "RICH_CONTENT",
  };

  // Set the appropriate media field based on type
  switch (media.type) {
    case "image":
      richContent.image = media.fileName;
      break;
    case "video":
      richContent.video = media.fileName;
      break;
    case "document":
      richContent.document = media.fileName;
      break;
    case "audio":
      richContent.audio = media.fileName;
      break;
  }

  // Add caption if exists
  if (media.caption) {
    richContent.caption = media.caption;
  }

  return richContent;
};

// Convert multiple media files to RichContentMessage array
export const convertMediaArrayToRichContent = (
  mediaFiles: QuickReplyMedia[]
): RichContentMessage[] => {
  return mediaFiles.map(convertToRichContent);
};

// Format for sending (media array + optional text)
export interface SendMessagePayload {
  richContent?: RichContentMessage[];
  textMessage?: string;
}

export const prepareQuickReplyForSending = (
  mediaFiles: QuickReplyMedia[] | undefined,
  message: string | undefined
): SendMessagePayload => {
  const payload: SendMessagePayload = {};

  // Add media if exists
  if (mediaFiles && mediaFiles.length > 0) {
    payload.richContent = convertMediaArrayToRichContent(mediaFiles);
  }

  // Add text message if exists
  if (message && message.trim()) {
    payload.textMessage = message.trim();
  }

  return payload;
};

// Get media icon based on type
export const getMediaIcon = (type: QuickReplyMedia["type"]): string => {
  const icons: Record<QuickReplyMedia["type"], string> = {
    image: "🖼️",
    video: "🎥",
    document: "📄",
    audio: "🎵",
  };
  return icons[type] || "📎";
};

// Get media color based on type (for UI)
export const getMediaColor = (
  type: QuickReplyMedia["type"]
): string => {
  const colors: Record<QuickReplyMedia["type"], string> = {
    image: "text-blue-600",
    video: "text-purple-600",
    document: "text-green-600",
    audio: "text-orange-600",
  };
  return colors[type] || "text-gray-600";
};

// Check if media is displayable (has preview)
export const isPreviewableMedia = (type: QuickReplyMedia["type"]): boolean => {
  return type === "image" || type === "video";
};
