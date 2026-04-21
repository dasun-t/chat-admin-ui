/*
 * (C) Copyright 2010-2025 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 *  These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */
"use client";
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import AnimatedCheckbox from "../AnimatedCheckbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { ScrollArea } from "../ui/scroll-area";
import { Badge } from "../ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import {
  MoreVertical,
  CornerUpLeft,
  Forward,
  X,
  MessageCircle,
  Search,
  Users,
  Video,
  Volume2,
  FileText,
  MapPin,
  MessageSquare,
  Globe,
  Instagram,
  Mail,
  Phone as PhoneIcon,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner@2.0.3";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface ChatMessageSession {
    messageId: string;
    external_message_id?: string; // WhatsApp message ID for context replies
    replied_to_external_message_id?: string; // External message ID of the message being replied to
    enterprise_id: string;
    consumer_id: string;
    session_id: string;
    persona_id: string;
    role: string;
    content: string;
    content_type: string;
    created_on: Date;
    persona_name: string;
    session_status?: string;
}

interface ChatMessage {
    enterprise_id: string;
    consumer_id: string;
    message_sessionId: string;
    persona_id: string;
    role: string;
    content: string;
    created_on: Date;
    total_messages: string;
    first_name: string;
    mobile_number: string;
    label_ids: string[];
    last_chat_type: string;
    last_chat_channel: string;
    session_status?: string;
    content_type?: 'TEXT' | 'JSON';
}

interface ChatConversationsByConsumer {
    consumerId: string;
    currentSession: ChatMessage;
    currentMessages: ChatMessageSession[] | undefined;
}

interface WhatsAppActionsConfig {
    enableReply: boolean;
    enableForward: boolean;
    maxSelectedMessages: number;
}

interface ForwardStatus {
    contactId: string;
    status: 'pending' | 'loading' | 'success' | 'error';
    errorMessage?: string;
}

interface WhatsAppState {
    replyingTo: ChatMessageSession | null;
    isForwardMode: boolean;
    selectedMessages: Set<string>;
    isContactSelectionOpen: boolean;
    selectedContacts: Set<string>;
    forwardStatuses: Map<string, ForwardStatus>;
}

interface ContactInfo {
    consumerId: string;
    firstName: string;
    mobileNumber: string;
    lastChatChannel: string;
    lastChatType: string;
}

interface WhatsAppActions {
    // Reply actions
    setReplyingTo: (message: ChatMessageSession | null) => void;
    clearReply: () => void;

    // Forward actions
    startForwardMode: () => void;
    exitForwardMode: () => void;
    toggleMessageSelection: (messageId: string) => void;
    confirmSelection: () => string[];
    openContactSelection: () => void;
    closeContactSelection: () => void;
    toggleContactSelection: (contactId: string) => void;
    clearAllContacts: () => void;
    startForwarding: () => void;
    closeForwarding: () => void;
    updateForwardStatus: (contactId: string, status: ForwardStatus) => void;
}

interface WhatsAppComputed {
    selectedCount: number;
    canSelectMore: boolean;
    hasReply: boolean;
    selectedContactsCount: number;
    hasSelectedContacts: boolean;
}

// ============================================================================
// CENTRALIZED STATE MANAGEMENT HOOK
// ============================================================================

/**
 * Single source of truth for all WhatsApp message actions
 */
const useWhatsAppState = (maxSelectedMessages: number = 10) => {
    const [state, setState] = useState<WhatsAppState>({
        replyingTo: null,
        isForwardMode: false,
        selectedMessages: new Set(),
        isContactSelectionOpen: false,
        selectedContacts: new Set(),
        forwardStatuses: new Map()
    });

    const actions: WhatsAppActions = useMemo(() => ({
        setReplyingTo: (message: ChatMessageSession | null) => {
            setState(prev => Object.assign({}, prev, { replyingTo: message }));
        },

        clearReply: () => {
            setState(prev => Object.assign({}, prev, { replyingTo: null }));
        },

        startForwardMode: () => {
            setState(prev => Object.assign({}, prev, {
                isForwardMode: true,
                selectedMessages: new Set()
            }));
        },

        exitForwardMode: () => {
            setState(prev => Object.assign({}, prev, {
                isForwardMode: false,
                selectedMessages: new Set(),
                isContactSelectionOpen: false,
                selectedContacts: new Set(),
                forwardStatuses: new Map()
            }));
        },

        toggleMessageSelection: (messageId: string) => {
            setState(prev => {
                const newSelected = new Set(prev.selectedMessages);
                if (newSelected.has(messageId)) {
                    newSelected.delete(messageId);
                } else if (newSelected.size < maxSelectedMessages) {
                    newSelected.add(messageId);
                }
                return Object.assign({}, prev, { selectedMessages: newSelected });
            });
        },

        confirmSelection: () => {
            const selectedArray = Array.from(state.selectedMessages);
            setState(prev => Object.assign({}, prev, {
                isContactSelectionOpen: true
            }));
            return selectedArray;
        },

        openContactSelection: () => {
            setState(prev => Object.assign({}, prev, { isContactSelectionOpen: true }));
        },

        closeContactSelection: () => {
            setState(prev => Object.assign({}, prev, {
                isContactSelectionOpen: false,
                selectedContacts: new Set(),
                forwardStatuses: new Map()
            }));
        },

        toggleContactSelection: (contactId: string) => {
            setState(prev => {
                const newSelected = new Set(prev.selectedContacts);
                if (newSelected.has(contactId)) {
                    newSelected.delete(contactId);
                } else {
                    newSelected.add(contactId);
                }
                return Object.assign({}, prev, { selectedContacts: newSelected });
            });
        },

        clearAllContacts: () => {
            setState(prev => Object.assign({}, prev, { selectedContacts: new Set() }));
        },

        startForwarding: () => {
            setState(prev => Object.assign({}, prev, {
                isContactSelectionOpen: true,
                isForwardMode: true,
            }));
        },

        closeForwarding: () => {
            setState(prev => Object.assign({}, prev, {
                isForwardMode: false,
                selectedMessages: new Set(),
                selectedContacts: new Set(),
                forwardStatuses: new Map()
            }));
        },

        updateForwardStatus: (contactId: string, status: ForwardStatus) => {
            setState(prev => Object.assign({}, prev, {
                forwardStatuses: new Map(prev.forwardStatuses).set(contactId, status)
            }));
        }
    }), [state, maxSelectedMessages]);

    // Computed values
    const computed: WhatsAppComputed = useMemo(() => ({
        selectedCount: state.selectedMessages.size,
        canSelectMore: state.selectedMessages.size < maxSelectedMessages,
        hasReply: !!state.replyingTo,
        selectedContactsCount: state.selectedContacts.size,
        hasSelectedContacts: state.selectedContacts.size > 0
    }), [state, maxSelectedMessages]);

    return { state, actions, computed };
};

// ============================================================================
// UTILITY HOOKS
// ============================================================================

/**
 * Hook for handling click outside behavior
 */
const useClickOutside = (
    ref: React.RefObject<HTMLElement>,
    handler: () => void,
    enabled: boolean = true
) => {
    useEffect(() => {
        if (!enabled) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                handler();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [ref, handler, enabled]);
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const WhatsAppUtils = {
    truncateText: (text: string, maxLength: number = 50): string => {
        return text.length <= maxLength ? text : `${text.substring(0, maxLength)}...`;
    },

    findRepliedMessage: (
        replied_to_external_message_id: string | undefined,
        messages: ChatMessageSession[] | undefined
    ): ChatMessageSession | null => {
        if (!replied_to_external_message_id || !messages) {
            return null;
        }
        const foundMessage = messages.find(msg => msg.external_message_id === replied_to_external_message_id);
        return foundMessage || null;
    },
};

// ============================================================================
// COMPONENTS
// ============================================================================

/**
 * Message Menu Component - Using shadcn DropdownMenu
 */
interface MessageMenuProps {
    message: ChatMessageSession;
    onReply: (message: ChatMessageSession) => void;
    onForward: () => void;
    config: WhatsAppActionsConfig;
    userType?: 'user' | 'agent' | 'assistant';
}

const MessageMenu: React.FC<MessageMenuProps> = React.memo(({
    message,
    onReply,
    onForward,
    config,
    userType = 'user'
}) => {
    const isReplyDisabled = message.role === 'agent' && (!message.external_message_id || message.external_message_id.trim() === '');
    const isRightAligned = userType === 'user';

    const handleReply = useCallback(() => {
        onReply(message);
    }, [message, onReply]);

    const handleForward = useCallback(() => {
        onForward();
    }, [onForward]);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full hover:bg-muted"
                    aria-label="Message options"
                >
                    <MoreVertical className="h-4 w-4 text-muted-foreground" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={isRightAligned ? "end" : "start"} className="w-40">
                {config.enableReply && (
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <div>
                                    <DropdownMenuItem
                                        onClick={handleReply}
                                        disabled={isReplyDisabled}
                                        className="cursor-pointer"
                                    >
                                        <CornerUpLeft className="mr-2 h-4 w-4 text-whatsapp" />
                                        <span>Reply</span>
                                    </DropdownMenuItem>
                                </div>
                            </TooltipTrigger>
                            {isReplyDisabled && (
                                <TooltipContent>
                                    <p>Cannot reply to agent messages without WhatsApp ID</p>
                                </TooltipContent>
                            )}
                        </Tooltip>
                    </TooltipProvider>
                )}
                {config.enableForward && (
                    <DropdownMenuItem onClick={handleForward} className="cursor-pointer">
                        <Forward className="mr-2 h-4 w-4 text-whatsapp" />
                        <span>Forward</span>
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
});

MessageMenu.displayName = 'WhatsAppMessageMenu';

/**
 * Reply Preview Component
 */
interface ReplyPreviewProps {
    replyingTo: ChatMessageSession | null;
    onClear: () => void;
    senderName: string;
    className?: string;
}

const ReplyPreview: React.FC<ReplyPreviewProps> = React.memo(({
    replyingTo,
    onClear,
    senderName,
    className = ""
}) => {
    if (!replyingTo) return null;

    // Try to detect media
    let previewMedia: { type: 'image' | 'video' | 'audio' | 'document' | 'location'; url: string; caption?: string; coordinates?: string } | null = null;
    try {
        const raw = replyingTo.content;
        const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
        const first = Array.isArray(parsed) ? parsed[0] : parsed;
        if (first && typeof first === 'object') {
            if (first.type === 'RICH_CONTENT') {
                if (first.image) previewMedia = { type: 'image', url: first.image, caption: first.caption };
                else if (first.video) previewMedia = { type: 'video', url: first.video, caption: first.caption };
                else if (first.audio) previewMedia = { type: 'audio', url: first.audio, caption: first.caption };
                else if (first.document) previewMedia = { type: 'document', url: first.document, caption: first.caption };
                else if (first.location) previewMedia = { type: 'location', url: first.location, caption: first.caption, coordinates: first.coordinates };
            } else {
                if (first.image) previewMedia = { type: 'image', url: first.image, caption: first.caption };
                else if (first.video) previewMedia = { type: 'video', url: first.video, caption: first.caption };
                else if (first.audio) previewMedia = { type: 'audio', url: first.audio, caption: first.caption };
                else if (first.document) previewMedia = { type: 'document', url: first.document, caption: first.caption };
                else if (first.location) previewMedia = { type: 'location', url: first.location, caption: first.caption, coordinates: first.coordinates };
            }
        }
    } catch (_) {
        // Not JSON
    }

    // Check for location coordinates in text
    if (!previewMedia) {
        const content = replyingTo.content;
        const coordinateMatch = content.match(/\[(-?\d+\.?\d*),(-?\d+\.?\d*)\]/);
        if (coordinateMatch) {
            previewMedia = {
                type: 'location',
                url: '',
                caption: 'Location',
                coordinates: coordinateMatch[0]
            };
        }
    }

    const truncatedContent = WhatsAppUtils.truncateText(replyingTo.content);

    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`bg-whatsapp/10 border-l-4 border-whatsapp rounded-lg p-3 mb-2 mx-1 mt-1 ${className}`}
            role="region"
            aria-label="Reply preview"
        >
            <div className="flex justify-between items-start gap-3">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <MessageSquare className="w-3 h-3 text-whatsapp" />
                        <span className="text-xs text-whatsapp-dark">
                            Replying to {senderName}
                        </span>
                    </div>
                    {previewMedia ? (
                        <div className="flex items-center gap-2">
                            {previewMedia.type === 'image' && (
                                <>
                                    <img
                                        src={`/content/${previewMedia.url}`}
                                        alt={previewMedia.caption || 'Image'}
                                        className="rounded-md border max-h-14 object-cover"
                                    />
                                    {previewMedia.caption && (
                                        <span className="text-sm text-muted-foreground truncate">
                                            {WhatsAppUtils.truncateText(previewMedia.caption, 60)}
                                        </span>
                                    )}
                                </>
                            )}
                            {previewMedia.type === 'video' && (
                                <>
                                    <div className="flex items-center gap-1 text-whatsapp">
                                        <Video className="w-5 h-5" />
                                        <span className="text-sm">Video</span>
                                    </div>
                                    {previewMedia.caption && (
                                        <span className="text-sm text-muted-foreground truncate">
                                            {WhatsAppUtils.truncateText(previewMedia.caption, 60)}
                                        </span>
                                    )}
                                </>
                            )}
                            {previewMedia.type === 'audio' && (
                                <div className="flex items-center gap-1 text-whatsapp">
                                    <Volume2 className="w-5 h-5" />
                                    <span className="text-sm">Audio</span>
                                </div>
                            )}
                            {previewMedia.type === 'document' && (
                                <div className="flex items-center gap-1 text-whatsapp">
                                    <FileText className="w-5 h-5" />
                                    <span className="text-sm">Document</span>
                                </div>
                            )}
                            {previewMedia.type === 'location' && (
                                <div className="flex items-center gap-1 text-whatsapp">
                                    <MapPin className="w-4 h-4" />
                                    <span className="text-sm">
                                        {previewMedia.coordinates || 'Location'}
                                    </span>
                                </div>
                            )}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground truncate">
                            {truncatedContent}
                        </p>
                    )}
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClear}
                    className="h-6 w-6 rounded-full hover:bg-whatsapp/20"
                    title="Clear reply"
                    aria-label="Clear reply preview"
                >
                    <X className="w-3 h-3 text-muted-foreground" />
                </Button>
            </div>
        </motion.div>
    );
});

ReplyPreview.displayName = 'WhatsAppReplyPreview';

/**
 * Reply Context Component
 */
interface ReplyContextProps {
    repliedToMessage: ChatMessageSession | null;
    className?: string;
    onClick?: (originalMessage: ChatMessageSession) => void;
}

const ReplyContext: React.FC<ReplyContextProps> = React.memo(({
    repliedToMessage,
    className = "",
    onClick
}) => {
    if (!repliedToMessage) return null;

    const handleClick = () => {
        if (onClick && repliedToMessage) {
            onClick(repliedToMessage);
        }
    };

    // Try to detect media
    let previewMedia: { type: 'image' | 'video' | 'audio' | 'document' | 'location'; url: string; caption?: string; coordinates?: string } | null = null;
    try {
        const raw = repliedToMessage.content;
        const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
        const first = Array.isArray(parsed) ? parsed[0] : parsed;
        if (first && typeof first === 'object') {
            if (first.type === 'RICH_CONTENT') {
                if (first.image) previewMedia = { type: 'image', url: first.image, caption: first.caption || first.text };
                else if (first.video) previewMedia = { type: 'video', url: first.video, caption: first.caption || first.text };
                else if (first.audio) previewMedia = { type: 'audio', url: first.audio, caption: first.caption || first.text };
                else if (first.document) previewMedia = { type: 'document', url: first.document, caption: first.caption || first.text };
                else if (first.location) previewMedia = { type: 'location', url: first.location, caption: first.caption || first.text, coordinates: first.coordinates };
            } else {
                if (first.image) previewMedia = { type: 'image', url: first.image, caption: first.caption };
                else if (first.video) previewMedia = { type: 'video', url: first.video, caption: first.caption };
                else if (first.audio) previewMedia = { type: 'audio', url: first.audio, caption: first.caption };
                else if (first.document) previewMedia = { type: 'document', url: first.document, caption: first.caption };
                else if (first.location) previewMedia = { type: 'location', url: first.location, caption: first.caption, coordinates: first.coordinates };
            }
        }
    } catch (_) {
        // Not JSON
    }

    // Check for location coordinates
    if (!previewMedia) {
        const content = repliedToMessage.content;
        const coordinateMatch = content.match(/\[(-?\d+\.?\d*),(-?\d+\.?\d*)\]/);
        if (coordinateMatch) {
            previewMedia = {
                type: 'location',
                url: '',
                caption: 'Location',
                coordinates: coordinateMatch[0]
            };
        }
    }

    const truncatedContent = repliedToMessage.content.length <= 60
        ? repliedToMessage.content
        : `${repliedToMessage.content.substring(0, 60)}...`;

    return (
        <motion.div
            className={`mb-2 ml-4 ${className}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
        >
            <div
                className={`bg-accent/10 border-l-4 border-accent rounded-lg p-2 px-3 ${
                    onClick ? 'cursor-pointer hover:bg-accent/20 transition-colors group' : ''
                }`}
                onClick={handleClick}
                role={onClick ? 'button' : undefined}
                tabIndex={onClick ? 0 : undefined}
                onKeyDown={onClick ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleClick();
                    }
                } : undefined}
            >
                <div className="flex items-start gap-2">
                    <div className="shrink-0 mt-0.5">
                        <CornerUpLeft className="w-3.5 h-3.5 text-accent" />
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="text-xs text-accent mb-1">
                            {repliedToMessage.role || 'Reply to'}
                        </div>

                        {previewMedia ? (
                            <div className="flex items-center gap-2">
                                {previewMedia.type === 'image' && (
                                    <>
                                        <img
                                            src={`/content/${previewMedia.url}`}
                                            alt={previewMedia.caption || 'Image'}
                                            className="rounded-md border max-h-14 object-cover"
                                        />
                                        {previewMedia.caption && (
                                            <span className="text-sm text-muted-foreground truncate">
                                                {WhatsAppUtils.truncateText(previewMedia.caption, 40)}
                                            </span>
                                        )}
                                    </>
                                )}
                                {previewMedia.type === 'video' && (
                                    <>
                                        <div className="flex items-center gap-1 text-muted-foreground">
                                            <Video className="w-5 h-5" />
                                            <span className="text-sm">Video</span>
                                        </div>
                                        {previewMedia.caption && (
                                            <span className="text-sm text-muted-foreground truncate">
                                                {WhatsAppUtils.truncateText(previewMedia.caption, 40)}
                                            </span>
                                        )}
                                    </>
                                )}
                                {previewMedia.type === 'audio' && (
                                    <div className="flex items-center gap-1 text-muted-foreground">
                                        <Volume2 className="w-5 h-5" />
                                        <span className="text-sm">Audio</span>
                                    </div>
                                )}
                                {previewMedia.type === 'document' && (
                                    <div className="flex items-center gap-1 text-muted-foreground">
                                        <FileText className="w-5 h-5" />
                                        <span className="text-sm">Document</span>
                                    </div>
                                )}
                                {previewMedia.type === 'location' && (
                                    <div className="flex items-center gap-1 text-muted-foreground">
                                        <MapPin className="w-4 h-4" />
                                        <span className="text-sm">
                                            {previewMedia.coordinates || 'Location'}
                                        </span>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-sm text-muted-foreground">
                                {truncatedContent}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
});

ReplyContext.displayName = 'WhatsAppReplyContext';

/**
 * Message Selection Checkbox
 */
interface MessageSelectionCheckboxProps {
    isSelected: boolean;
    canSelectMore: boolean;
    onToggle: () => void;
}

const MessageSelectionCheckbox: React.FC<MessageSelectionCheckboxProps> = ({
    isSelected,
    canSelectMore,
    onToggle
}) => {
    return (
        <motion.div
            className="mr-2 flex items-center"
            initial={{ opacity: 0, scale: 0.8, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -20 }}
            transition={{
                duration: 0.3,
                ease: "easeOut",
                type: "spring",
                stiffness: 300,
                damping: 25
            }}
        >
            <AnimatedCheckbox
                checked={isSelected}
                onChange={onToggle}
                disabled={!isSelected && !canSelectMore}
                size="md"
                color="hsl(var(--whatsapp))"
                borderRadius="lg"
                showRipple={true}
                showGlow={false}
                showPulse={false}
            />
            <span className="sr-only">
                {isSelected ? 'Deselect' : 'Select'} message for forwarding
            </span>
        </motion.div>
    );
};

/**
 * Forward Control Bar
 */
interface ForwardMessageSelectionPopupProps {
    selectedCount: number;
    onCancel: () => void;
    onConfirm: () => void;
    isVisible: boolean;
}

const ForwardMessageSelectionPopup: React.FC<ForwardMessageSelectionPopupProps> = ({
    selectedCount,
    onCancel,
    onConfirm,
    isVisible,
}) => {
    return (
        <AnimatePresence mode="wait" initial={false}>
            {isVisible && (
                <motion.div
                    key="forward-bar"
                    initial={{ opacity: 0, y: 100, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 100, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25, duration: 0.4 }}
                    className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-card border border-border rounded-xl shadow-2xl px-6 py-4 z-40"
                    role="toolbar"
                    aria-label="Forward message controls"
                >
                    <div className="flex items-center gap-5">
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.15 }}
                        >
                            <MessageCircle className="w-6 h-6 text-whatsapp" />
                        </motion.div>

                        <motion.span
                            className="font-semibold text-foreground"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, duration: 0.25 }}
                        >
                            Forward{' '}
                            <motion.span
                                key={selectedCount}
                                initial={{ scale: 1.3, color: 'hsl(var(--whatsapp))' }}
                                animate={{ scale: 1, color: 'hsl(var(--foreground))' }}
                                transition={{ duration: 0.25 }}
                                className="font-bold"
                            >
                                {selectedCount}
                            </motion.span>{' '}
                            message{selectedCount !== 1 ? 's' : ''}
                        </motion.span>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.25, duration: 0.25 }}
                        >
                            <Button
                                onClick={onCancel}
                                variant="outline"
                            >
                                Cancel
                            </Button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3, duration: 0.25 }}
                        >
                            <Button
                                onClick={onConfirm}
                                disabled={selectedCount === 0}
                                className="bg-whatsapp hover:bg-whatsapp-hover text-white"
                            >
                                Forward ({selectedCount})
                            </Button>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

// ============================================================================
// CONTACT SELECTION POPUP COMPONENT
// ============================================================================

interface ContactItemProps {
    contact: ContactInfo;
    isSelected: boolean;
    onToggle: (contactId: string) => void;
    index: number;
}

const ContactItem: React.FC<ContactItemProps> = ({
    contact,
    isSelected,
    onToggle,
    index
}) => {
    const agentIcons: Record<string, string> = {
        'agent': '👨‍💼',
        'bot': '🤖',
        'system': '⚙️',
        'user': '👤'
    };

    const getChannelIcon = (channel: string) => {
        const channelLower = channel?.toLowerCase() || '';
        if (channelLower === 'whatsapp') return <MessageCircle className="text-whatsapp w-4 h-4" />;
        if (channelLower === 'web') return <Globe className="text-brand-primary w-4 h-4" />;
        if (channelLower === 'instagram') return <Instagram className="text-pink-500 w-4 h-4" />;
        if (channelLower === 'email') return <Mail className="text-muted-foreground w-4 h-4" />;
        return <MessageSquare className="text-muted-foreground w-4 h-4" />;
    };

    return (
        <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.05 * index }}
            className={`py-3 px-4 mb-2 cursor-pointer transition-all duration-150 ease-in-out hover:shadow-md hover:bg-accent/50 ${
                isSelected
                    ? "bg-accent/20 border-l-4 border-whatsapp shadow-sm"
                    : "bg-card"
            } rounded-lg border flex flex-col`}
            onClick={() => onToggle(contact.consumerId)}
        >
            <div className="flex flex-row justify-between items-center mb-2">
                <div className="text-left flex-1 min-w-0">
                    <p className="text-sm text-foreground truncate">
                        {contact.firstName || 'Anonymous'}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                        {contact.mobileNumber || `(${contact.consumerId.slice(-12)})`}
                    </p>
                </div>

                <div className="flex flex-row items-center space-x-2 ml-2">
                    <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-lg">
                        <div className="text-xl">
                            {agentIcons[contact.lastChatType] || '👤'}
                        </div>
                    </div>

                    <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-lg">
                        {getChannelIcon(contact.lastChatChannel)}
                    </div>

                    <div className="ml-2">
                        <AnimatedCheckbox
                            checked={isSelected}
                            onChange={() => onToggle(contact.consumerId)}
                            size="md"
                            color="hsl(var(--whatsapp))"
                            borderRadius="lg"
                            showRipple={true}
                            showGlow={true}
                            showPulse={false}
                        />
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

interface ContactSelectionPopupProps {
    isOpen: boolean;
    conversations: ChatConversationsByConsumer[];
    selectedContacts: Set<string>;
    onClose: () => void;
    onToggleContact: (contactId: string) => void;
    onClearAll: () => void;
    onConfirm: () => void;
    selectedCount: number;
}

const ContactSelectionPopup: React.FC<ContactSelectionPopupProps> = ({
    isOpen,
    conversations,
    selectedContacts,
    onClose,
    onToggleContact,
    onClearAll,
    onConfirm,
    selectedCount
}) => {
    const [searchQuery, setSearchQuery] = useState("");

    const contacts: ContactInfo[] = React.useMemo(() => {
        const renderedIds = new Set<string>();
        const result = conversations
            .map((conversation): ContactInfo | null => {
                if (!conversation?.currentSession?.consumer_id) {
                    return null;
                }
                if (renderedIds.has(conversation.currentSession.consumer_id)) {
                    return null;
                }
                renderedIds.add(conversation.currentSession.consumer_id);
                return {
                    consumerId: conversation.currentSession.consumer_id,
                    firstName: conversation.currentSession.first_name || 'Anonymous',
                    mobileNumber: conversation.currentSession.mobile_number || '',
                    lastChatType: conversation.currentSession.last_chat_type || 'user',
                    lastChatChannel: conversation.currentSession.last_chat_channel || 'web'
                };
            })
            .filter((contact): contact is ContactInfo => contact !== null);
        return result;
    }, [conversations]);

    const filteredContacts = useMemo(() => {
        if (!searchQuery) return contacts;
        const query = searchQuery.toLowerCase();
        return contacts.filter(contact =>
            contact.firstName.toLowerCase().includes(query) ||
            contact.mobileNumber.includes(query)
        );
    }, [contacts, searchQuery]);

    const allSelected = contacts.length > 0 && selectedContacts.size === contacts.length;
    const someSelected = selectedContacts.size > 0 && selectedContacts.size < contacts.length;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <MessageCircle className="w-5 h-5 text-whatsapp" />
                        Forward Messages
                    </DialogTitle>
                    <DialogDescription>
                        Select contacts to forward {selectedCount} message{selectedCount !== 1 ? 's' : ''}
                    </DialogDescription>
                </DialogHeader>

                {/* Search Input */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search contacts..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                    />
                </div>

                {/* Select All Checkbox */}
                <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg">
                    <AnimatedCheckbox
                        checked={allSelected}
                        indeterminate={someSelected}
                        onChange={() => {
                            if (allSelected || someSelected) {
                                onClearAll();
                            } else {
                                contacts.forEach(contact => {
                                    if (!selectedContacts.has(contact.consumerId)) {
                                        onToggleContact(contact.consumerId);
                                    }
                                });
                            }
                        }}
                        size="md"
                        color="hsl(var(--whatsapp))"
                        borderRadius="lg"
                    />
                    <span className="text-foreground">
                        Select All Contacts ({contacts.length})
                    </span>
                </div>

                {/* Contacts List */}
                <ScrollArea className="h-96">
                    {filteredContacts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <Users className="w-12 h-12 text-muted-foreground mb-3" />
                            <p className="text-muted-foreground">
                                {searchQuery ? 'No contacts found' : 'No contacts available'}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-2 p-1">
                            {filteredContacts.map((contact, index) => (
                                <ContactItem
                                    key={contact.consumerId}
                                    contact={contact}
                                    isSelected={selectedContacts.has(contact.consumerId)}
                                    onToggle={onToggleContact}
                                    index={index}
                                />
                            ))}
                        </div>
                    )}
                </ScrollArea>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button
                        onClick={onConfirm}
                        disabled={selectedContacts.size === 0}
                        className="bg-whatsapp hover:bg-whatsapp-hover text-white"
                    >
                        Forward to {selectedContacts.size} contact{selectedContacts.size !== 1 ? 's' : ''}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

// ============================================================================
// EXPORTS
// ============================================================================

export {
    useWhatsAppState,
    useClickOutside,
    WhatsAppUtils,
    MessageMenu as WhatsAppMessageMenu,
    ReplyPreview as WhatsAppReplyPreview,
    ReplyContext as WhatsAppReplyContext,
    MessageSelectionCheckbox as WhatsAppMessageSelectionCheckbox,
    ForwardMessageSelectionPopup as WhatsAppForwardMessageSelectionPopup,
    ContactSelectionPopup as WhatsAppContactSelectionPopup,
};

export type {
    ChatMessageSession,
    WhatsAppActionsConfig,
    WhatsAppState,
    WhatsAppActions,
    WhatsAppComputed
};
