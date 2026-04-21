// Temporary type definitions for ChatMessages component demo
// This file provides the types needed for the ChatMessages component

export interface ChatMessageSession {
    messageId: string;
    external_message_id?: string; // WhatsApp message ID for context replies
    replied_to_external_message_id?: string; // External message ID of the message being replied to
    enterprise_id?: string;
    consumer_id?: string;
    session_id?: string;
    persona_id?: string;
    content: string;
    content_type?: 'TEXT' | 'IMAGE' | 'VIDEO' | 'AUDIO' | 'DOCUMENT' | 'LOCATION' | 'JSON' | 'TEMPLATE_MESSAGE';
    role: 'user' | 'agent' | 'assistant';
    created_on: string | Date;
    persona_name?: string;
    session_status?: string;
    agent_id?: string; // Agent ID when message is sent by an agent
    agent_display_name?: string; // Agent display name
    // For media
    media_url?: string;
    caption?: string;
}

export interface WhatsAppActionsConfig {
    isWhatsApp: boolean;
    isAgent: boolean;
    isActive: boolean;
    isForwardModeActive: boolean;
    isSelected: boolean;
    canSelectMore: boolean;
    onToggle: () => void;
    setReplyingTo: (message: ChatMessageSession) => void;
    startForwardMode: () => void;
    repliedToMessage?: ChatMessageSession;
}

export interface ChatMessage {
    enterprise_id?: string;
    consumer_id?: string;
    message_sessionId?: string;
    persona_id?: string;
    role?: string;
    content?: string;
    created_on?: Date;
    total_messages?: string;
    first_name?: string;
    mobile_number?: string;
    label_ids?: string[];
    last_chat_type?: string;
    last_chat_channel: string;
    session_status?: string;
    agent_assignment_status?: string;
    current_agent_id?: string;
    content_type?: 'TEXT' | 'JSON' | 'TEMPLATE_MESSAGE';
}

export interface Sessions {
    message_sess: ChatMessageSession[];
}

export interface ChatConversation {
    messages: ChatMessageSession[];
}

export interface ChatConversationsByConsumer {
    consumerId: string;
    currentSession: ChatMessage;
    currentMessages: ChatMessageSession[] | undefined;
    read: boolean;
    history: ChatConversation[] | undefined;
}

export interface AgentStatus {
    id: string;
    name: string;
    email: string;
}