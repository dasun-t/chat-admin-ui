/**
 * Quick Reply Test Helpers
 * 
 * Utility functions to help test the quick reply system
 */

import { QuickReply, QuickReplyMedia } from "@/types/quickReply";

/**
 * Generate a test quick reply
 */
export const createTestQuickReply = (
  overrides?: Partial<QuickReply>
): QuickReply => {
  const id = `qr-test-${Date.now()}`;
  
  return {
    id,
    shortcut: "/test",
    title: "Test Quick Reply",
    message: "This is a test message with {{customer_name}}",
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "test@example.com",
    ...overrides,
  };
};

/**
 * Generate a test media file
 */
export const createTestMedia = (
  type: QuickReplyMedia["type"],
  overrides?: Partial<QuickReplyMedia>
): QuickReplyMedia => {
  const id = `media-test-${Date.now()}`;
  
  const fileNames: Record<QuickReplyMedia["type"], string> = {
    image: "test-image.jpg",
    video: "test-video.mp4",
    document: "test-document.pdf",
    audio: "test-audio.mp3",
  };

  const mimeTypes: Record<QuickReplyMedia["type"], string> = {
    image: "image/jpeg",
    video: "video/mp4",
    document: "application/pdf",
    audio: "audio/mpeg",
  };

  return {
    id,
    type,
    fileName: fileNames[type],
    fileUrl: `https://example.com/${fileNames[type]}`,
    fileSize: 1024 * 100, // 100 KB
    mimeType: mimeTypes[type],
    caption: "Test caption",
    ...overrides,
  };
};

/**
 * Mock file for testing uploads
 */
export const createMockFile = (
  name: string,
  type: string,
  size: number
): File => {
  const blob = new Blob(["test content"], { type });
  return new File([blob], name, { type });
};

/**
 * Validate quick reply format
 */
export const isValidQuickReply = (quickReply: any): quickReply is QuickReply => {
  if (!quickReply || typeof quickReply !== "object") {
    console.error("Quick reply is not an object");
    return false;
  }

  if (typeof quickReply.id !== "string") {
    console.error("Quick reply id must be a string");
    return false;
  }

  if (typeof quickReply.shortcut !== "string" || !quickReply.shortcut.startsWith("/")) {
    console.error("Quick reply shortcut must be a string starting with /");
    return false;
  }

  if (quickReply.message !== undefined && typeof quickReply.message !== "string") {
    console.error("Quick reply message must be a string or undefined");
    return false;
  }

  if (quickReply.mediaFiles !== undefined) {
    if (!Array.isArray(quickReply.mediaFiles)) {
      console.error("Quick reply mediaFiles must be an array or undefined");
      return false;
    }

    for (const media of quickReply.mediaFiles) {
      if (!isValidQuickReplyMedia(media)) {
        return false;
      }
    }
  }

  return true;
};

/**
 * Validate quick reply media format
 */
export const isValidQuickReplyMedia = (media: any): media is QuickReplyMedia => {
  if (!media || typeof media !== "object") {
    console.error("Media is not an object");
    return false;
  }

  const validTypes = ["image", "video", "document", "audio"];
  if (!validTypes.includes(media.type)) {
    console.error(`Media type must be one of: ${validTypes.join(", ")}`);
    return false;
  }

  if (typeof media.fileName !== "string") {
    console.error("Media fileName must be a string");
    return false;
  }

  if (typeof media.fileUrl !== "string") {
    console.error("Media fileUrl must be a string");
    return false;
  }

  if (typeof media.fileSize !== "number") {
    console.error("Media fileSize must be a number");
    return false;
  }

  if (typeof media.mimeType !== "string") {
    console.error("Media mimeType must be a string");
    return false;
  }

  return true;
};

/**
 * Log quick reply details (for debugging)
 */
export const logQuickReply = (quickReply: QuickReply): void => {
  console.group(`📝 Quick Reply: ${quickReply.shortcut}`);
  console.log("ID:", quickReply.id);
  console.log("Shortcut:", quickReply.shortcut);
  console.log("Title:", quickReply.title || "(none)");
  console.log("Message:", quickReply.message || "(none)");
  
  if (quickReply.mediaFiles && quickReply.mediaFiles.length > 0) {
    console.log(`Media Files (${quickReply.mediaFiles.length}):`);
    quickReply.mediaFiles.forEach((media, index) => {
      console.log(`  ${index + 1}. ${media.type}: ${media.fileName}`);
      if (media.caption) {
        console.log(`     Caption: ${media.caption}`);
      }
    });
  } else {
    console.log("Media Files: (none)");
  }
  
  console.log("Created:", quickReply.createdAt.toISOString());
  console.log("Updated:", quickReply.updatedAt.toISOString());
  console.log("Created By:", quickReply.createdBy);
  console.groupEnd();
};

/**
 * Simulate API delay (for testing loading states)
 */
export const simulateApiDelay = (ms: number = 1000): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Generate multiple test quick replies
 */
export const generateTestQuickReplies = (count: number): QuickReply[] => {
  const templates = [
    { shortcut: "/welcome", title: "Welcome Message", message: "Hi {{customer_name}}!" },
    { shortcut: "/thanks", title: "Thank You", message: "Thank you for your message!" },
    { shortcut: "/hours", title: "Business Hours", message: "We're open Mon-Fri 9-5" },
    { shortcut: "/help", title: "Help Message", message: "How can I help you?" },
    { shortcut: "/bye", title: "Goodbye", message: "Have a great day!" },
  ];

  const quickReplies: QuickReply[] = [];

  for (let i = 0; i < count; i++) {
    const template = templates[i % templates.length];
    quickReplies.push(
      createTestQuickReply({
        id: `qr-test-${i}`,
        shortcut: `${template.shortcut}_${i}`,
        title: `${template.title} ${i + 1}`,
        message: template.message,
      })
    );
  }

  return quickReplies;
};
