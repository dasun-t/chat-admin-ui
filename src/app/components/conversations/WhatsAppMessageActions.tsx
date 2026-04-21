import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Reply, Forward, Check } from 'lucide-react';
import { ChatMessageSession } from '../../layouts/Conversations';
import { Button } from '../ui/button';

// WhatsApp Message Menu Component
interface WhatsAppMessageMenuProps {
    message: ChatMessageSession;
    isOpen: boolean;
    onToggle: () => void;
    onClose: () => void;
    onReply: () => void;
    onForward: () => void;
    config?: {
        enableReply?: boolean;
        enableForward?: boolean;
        maxSelectedMessages?: number;
    };
    userType?: 'user' | 'agent';
}

export const WhatsAppMessageMenu: React.FC<WhatsAppMessageMenuProps> = ({
    message,
    isOpen,
    onToggle,
    onClose,
    onReply,
    onForward,
    config = {},
    userType = 'agent'
}) => {
    const { enableReply = true, enableForward = true } = config;

    return (
        <div className="relative">
            <Button
                variant="ghost"
                size="sm"
                onClick={onToggle}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
                •••
            </Button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        className="absolute top-full mt-1 right-0 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-1 z-50 min-w-[140px]"
                    >
                        {enableReply && (
                            <button
                                onClick={() => {
                                    onReply();
                                    onClose();
                                }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                            >
                                <Reply className="w-4 h-4" />
                                Reply
                            </button>
                        )}
                        {enableForward && (
                            <button
                                onClick={() => {
                                    onForward();
                                    onClose();
                                }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                            >
                                <Forward className="w-4 h-4" />
                                Forward
                            </button>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// WhatsApp Reply Context Component
interface WhatsAppReplyContextProps {
    repliedToMessage: ChatMessageSession;
    onClick?: (message: ChatMessageSession) => void;
}

export const WhatsAppReplyContext: React.FC<WhatsAppReplyContextProps> = ({
    repliedToMessage,
    onClick
}) => {
    return (
        <div
            onClick={() => onClick?.(repliedToMessage)}
            className="bg-gray-100 dark:bg-gray-700 border-l-4 border-primary-500 rounded px-3 py-2 mb-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
            <p className="text-xs text-primary-600 dark:text-primary-400">
                {repliedToMessage.role === 'user' ? 'User' : 'You'}
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                {repliedToMessage.content}
            </p>
        </div>
    );
};

// WhatsApp Message Selection Checkbox Component
interface WhatsAppMessageSelectionCheckboxProps {
    isSelected: boolean;
    canSelectMore: boolean;
    onToggle: () => void;
}

export const WhatsAppMessageSelectionCheckbox: React.FC<WhatsAppMessageSelectionCheckboxProps> = ({
    isSelected,
    canSelectMore,
    onToggle
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex items-center mr-2"
        >
            <button
                onClick={onToggle}
                disabled={!canSelectMore && !isSelected}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    isSelected
                        ? 'bg-primary-600 border-primary-600'
                        : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                } ${!canSelectMore && !isSelected ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
                {isSelected && <Check className="w-3 h-3 text-white" />}
            </button>
        </motion.div>
    );
};
