// Quick Reply Type Definitions

export interface QuickReply {
  id: string;
  shortcut: string; // Required, unique, starts with "/", e.g., "/ship"
  title?: string; // Optional, e.g., "Shipping Policy"
  message?: string; // Optional text (can contain {{variables}})
  
  // Media files (max 5)
  mediaFiles?: QuickReplyMedia[];
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  createdBy: string; // Agent ID/email
}

export interface QuickReplyMedia {
  id: string; // Unique file ID
  type: 'image' | 'video' | 'document' | 'audio';
  fileName: string; // Original file name
  fileUrl: string; // Supabase storage URL
  fileSize: number; // Size in bytes
  mimeType: string; // e.g., "image/jpeg", "video/mp4"
  caption?: string; // Individual caption for this media item
}

// For sending to chat API
export interface RichContentMessage {
  type: 'RICH_CONTENT';
  image?: string;
  video?: string;
  document?: string;
  audio?: string;
  caption?: string;
}

// Variable definition
export interface QuickReplyVariable {
  key: string; // e.g., "customer_name"
  label: string; // e.g., "Customer Name"
  example: string; // e.g., "John Doe"
  placeholder?: string; // Input placeholder
}

// Preview data for send modal
export interface QuickReplyPreviewData {
  quickReply: QuickReply;
  variableValues: Record<string, string>;
  processedMessage: string;
  processedMediaFiles: QuickReplyMedia[];
}

// Filter options
export type QuickReplyFilter = 'all' | 'text' | 'image' | 'video' | 'document' | 'audio';

// Available variables
export const AVAILABLE_VARIABLES: QuickReplyVariable[] = [
  { 
    key: "customer_name", 
    label: "Customer Name", 
    example: "John Doe",
    placeholder: "Enter customer name"
  },
  { 
    key: "first_name", 
    label: "First Name", 
    example: "John",
    placeholder: "Enter first name"
  },
  { 
    key: "order_id", 
    label: "Order ID", 
    example: "12345",
    placeholder: "Enter order ID"
  },
  { 
    key: "agent_name", 
    label: "Agent Name", 
    example: "Sarah",
    placeholder: "Your name"
  },
  { 
    key: "date", 
    label: "Current Date", 
    example: "Nov 23, 2025",
    placeholder: "Auto-filled with current date"
  },
  { 
    key: "time", 
    label: "Current Time", 
    example: "10:30 AM",
    placeholder: "Auto-filled with current time"
  },
  { 
    key: "company_name", 
    label: "Company Name", 
    example: "Acme Corp",
    placeholder: "Enter company name"
  },
];
