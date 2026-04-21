import { format } from "date-fns";
import { AVAILABLE_VARIABLES } from "@/types/quickReply";

// Extract variables from text
export const extractVariables = (text: string): string[] => {
  if (!text) return [];
  
  const regex = /\{\{([^}]+)\}\}/g;
  const matches: string[] = [];
  let match;

  while ((match = regex.exec(text)) !== null) {
    const variable = match[1].trim();
    if (!matches.includes(variable)) {
      matches.push(variable);
    }
  }

  return matches;
};

// Check if text contains variables
export const hasVariables = (text: string): boolean => {
  if (!text) return false;
  return /\{\{([^}]+)\}\}/.test(text);
};

// Replace variables with values
export const replaceVariables = (
  text: string,
  values: Record<string, string>
): string => {
  if (!text) return "";

  let result = text;

  // Auto-fill date and time
  const autoValues = {
    date: format(new Date(), "MMM dd, yyyy"),
    time: format(new Date(), "hh:mm a"),
    ...values,
  };

  // Replace all variables
  Object.entries(autoValues).forEach(([key, value]) => {
    const regex = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, "gi");
    result = result.replace(regex, value || `{{${key}}}`);
  });

  return result;
};

// Get variable info
export const getVariableInfo = (variableKey: string) => {
  return AVAILABLE_VARIABLES.find(v => v.key === variableKey);
};

// WhatsApp formatting patterns
const WHATSAPP_FORMATTING = {
  bold: { pattern: /\*(.*?)\*/g, replacement: "<strong>$1</strong>" },
  italic: { pattern: /_(.*?)_/g, replacement: "<em>$1</em>" },
  strikethrough: { pattern: /~(.*?)~/g, replacement: "<del>$1</del>" },
  monospace: { pattern: /```(.*?)```/g, replacement: "<code>$1</code>" },
};

// Convert WhatsApp markdown to HTML for preview
export const formatWhatsAppMarkdownToHtml = (text: string): string => {
  if (!text) return "";

  let formatted = text;

  // Apply formatting (order matters)
  formatted = formatted.replace(
    WHATSAPP_FORMATTING.monospace.pattern,
    WHATSAPP_FORMATTING.monospace.replacement
  );
  formatted = formatted.replace(
    WHATSAPP_FORMATTING.bold.pattern,
    WHATSAPP_FORMATTING.bold.replacement
  );
  formatted = formatted.replace(
    WHATSAPP_FORMATTING.italic.pattern,
    WHATSAPP_FORMATTING.italic.replacement
  );
  formatted = formatted.replace(
    WHATSAPP_FORMATTING.strikethrough.pattern,
    WHATSAPP_FORMATTING.strikethrough.replacement
  );

  // Convert line breaks
  formatted = formatted.replace(/\n/g, "<br />");

  return formatted;
};

// Check if text has WhatsApp formatting
export const hasWhatsAppFormatting = (text: string): boolean => {
  if (!text) return false;

  return (
    WHATSAPP_FORMATTING.bold.pattern.test(text) ||
    WHATSAPP_FORMATTING.italic.pattern.test(text) ||
    WHATSAPP_FORMATTING.strikethrough.pattern.test(text) ||
    WHATSAPP_FORMATTING.monospace.pattern.test(text)
  );
};

// Strip all formatting (for plain text)
export const stripFormatting = (text: string): string => {
  if (!text) return "";

  let stripped = text;

  // Remove WhatsApp formatting markers
  stripped = stripped.replace(/\*/g, "");
  stripped = stripped.replace(/_/g, "");
  stripped = stripped.replace(/~/g, "");
  stripped = stripped.replace(/```/g, "");

  return stripped;
};

// Count characters (for limit checking)
export const getCharacterCount = (text: string): number => {
  return text ? text.length : 0;
};

// Check if approaching character limit
export const isApproachingLimit = (
  text: string,
  limit: number = 4096,
  threshold: number = 0.9
): boolean => {
  const count = getCharacterCount(text);
  return count >= limit * threshold;
};

// Get remaining characters
export const getRemainingCharacters = (
  text: string,
  limit: number = 4096
): number => {
  const count = getCharacterCount(text);
  return Math.max(0, limit - count);
};
