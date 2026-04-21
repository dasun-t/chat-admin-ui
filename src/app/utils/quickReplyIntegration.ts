/**
 * Quick Reply Integration Utilities
 * 
 * Helper functions to integrate quick replies with your chat/agent reply system
 */

import { QuickReply, RichContentMessage } from "@/types/quickReply";
import { prepareQuickReplyForSending } from "@/utils/richContentConverter";
import { replaceVariables } from "@/utils/quickReplyFormatter";

/**
 * Example: How to send a quick reply through your chat API
 * 
 * This is a reference implementation. Adapt it to your actual chat API.
 */
export const sendQuickReplyToChat = async (
  quickReply: QuickReply,
  variableValues: Record<string, string>,
  chatApi: {
    sendTextMessage: (message: string) => Promise<void>;
    sendMediaMessage: (richContent: RichContentMessage[]) => Promise<void>;
  }
) => {
  // Process message with variables
  const processedMessage = quickReply.message
    ? replaceVariables(quickReply.message, variableValues)
    : undefined;

  // Send media first (if exists)
  if (quickReply.mediaFiles && quickReply.mediaFiles.length > 0) {
    const { richContent } = prepareQuickReplyForSending(
      quickReply.mediaFiles,
      undefined // Don't include text with media
    );

    if (richContent) {
      await chatApi.sendMediaMessage(richContent);
    }
  }

  // Then send text message (if exists)
  if (processedMessage) {
    await chatApi.sendTextMessage(processedMessage);
  }
};

/**
 * Detect if user is typing a shortcut
 * 
 * Call this in your textarea's onChange handler
 */
export const detectShortcutInText = (text: string): string | null => {
  // Get the last word
  const words = text.split(/\s/);
  const lastWord = words[words.length - 1];

  // Check if it starts with /
  if (lastWord && lastWord.startsWith("/") && lastWord.length > 1) {
    return lastWord;
  }

  return null;
};

/**
 * Get cursor position for QuickReplyPicker placement
 * 
 * Call this to position the picker near the cursor
 */
export const getCursorPosition = (textarea: HTMLTextAreaElement): { top: number; left: number } => {
  const { selectionStart } = textarea;
  const rect = textarea.getBoundingClientRect();
  const lineHeight = parseInt(window.getComputedStyle(textarea).lineHeight);

  // This is a simplified version - you may need to adjust based on your layout
  return {
    top: rect.top + lineHeight,
    left: rect.left,
  };
};

/**
 * Insert quick reply into text at cursor position
 * 
 * Use this if you want to insert the shortcut/message directly into the textarea
 * instead of using the send modal
 */
export const insertQuickReplyAtCursor = (
  textarea: HTMLTextAreaElement,
  quickReply: QuickReply,
  currentText: string
): string => {
  const { selectionStart, selectionEnd } = textarea;
  
  // Get the text before and after cursor
  const textBefore = currentText.substring(0, selectionStart);
  const textAfter = currentText.substring(selectionEnd);

  // Remove the shortcut that was typed
  const textBeforeWithoutShortcut = textBefore.replace(/\/\w+$/, "");

  // Insert the quick reply message (or shortcut if no message)
  const insertText = quickReply.message || quickReply.shortcut;
  
  return textBeforeWithoutShortcut + insertText + textAfter;
};

/**
 * Example integration with AgentReplySection
 * 
 * This shows how you might integrate the quick reply picker
 */
export class QuickReplyTextareaManager {
  private textarea: HTMLTextAreaElement;
  private onShortcutDetected: (shortcut: string) => void;
  private onShortcutCleared: () => void;

  constructor(
    textarea: HTMLTextAreaElement,
    callbacks: {
      onShortcutDetected: (shortcut: string) => void;
      onShortcutCleared: () => void;
    }
  ) {
    this.textarea = textarea;
    this.onShortcutDetected = callbacks.onShortcutDetected;
    this.onShortcutCleared = callbacks.onShortcutCleared;
    
    this.attachListeners();
  }

  private attachListeners() {
    this.textarea.addEventListener("input", this.handleInput);
    this.textarea.addEventListener("keydown", this.handleKeydown);
  }

  private handleInput = (e: Event) => {
    const target = e.target as HTMLTextAreaElement;
    const shortcut = detectShortcutInText(target.value);

    if (shortcut) {
      this.onShortcutDetected(shortcut);
    } else {
      this.onShortcutCleared();
    }
  };

  private handleKeydown = (e: KeyboardEvent) => {
    // Don't interfere with picker navigation when it's open
    // Your picker component handles these keys
    if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter") {
      // Let the picker handle it
      return;
    }

    // Escape closes the picker
    if (e.key === "Escape") {
      this.onShortcutCleared();
    }
  };

  public destroy() {
    this.textarea.removeEventListener("input", this.handleInput);
    this.textarea.removeEventListener("keydown", this.handleKeydown);
  }
}

/**
 * Format display text for chat bubble
 * 
 * Shows how the message will appear in the chat (with media indicators)
 */
export const formatQuickReplyForDisplay = (quickReply: QuickReply): string => {
  const parts: string[] = [];

  // Add media indicators
  if (quickReply.mediaFiles && quickReply.mediaFiles.length > 0) {
    quickReply.mediaFiles.forEach((media) => {
      const typeLabel = media.type.charAt(0).toUpperCase() + media.type.slice(1);
      parts.push(`[${typeLabel}${media.caption ? `: ${media.caption}` : ""}]`);
    });
  }

  // Add message
  if (quickReply.message) {
    parts.push(quickReply.message);
  }

  return parts.join("\n\n");
};
