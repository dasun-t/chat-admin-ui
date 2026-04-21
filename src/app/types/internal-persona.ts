/**
 * Internal Persona Types
 * For internal consultation/escalation system between enterprises
 */

export type PersonaType = "external" | "internal";

export type PersonaSubType = "manual" | "menu" | "web" | "knowledge";

export interface InternalPersona {
  id: string;
  name: string;
  type: PersonaType;
  subType: PersonaSubType;
  description: string;
  enterpriseId: string; // Top-level enterprise only
  isActive: boolean;
  avatarUrl?: string;
  isDefault?: boolean; // Indicates pre-built internal persona
  createdAt?: Date;
}

export interface InternalConsultation {
  id: string;
  conversationId: string; // Main customer conversation ID
  personaId: string;
  agentId: string;
  messages: InternalMessage[];
  contextMessage?: string; // Optional initial message context
  status: "active" | "closed";
  createdAt: Date;
  closedAt?: Date;
}

export interface InternalMessage {
  id: string;
  consultationId: string;
  content: string;
  sender: "agent" | "persona";
  timestamp: Date;
  isSelected?: boolean; // For visual feedback when clicked
}

export interface Message {
  id: string;
  content: string;
  sender: "user" | "agent" | "bot";
  timestamp: string;
  isRead?: boolean;
}
