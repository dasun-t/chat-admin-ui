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
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, User, UserPlus, Search, RefreshCw } from "lucide-react";
import { ChatMessage, AgentStatus } from "@/layouts/Conversations";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Skeleton } from "./ui/skeleton";

// Assign Agent Popup Component
interface AssignAgentPopupProps {
    open: boolean;
    conversation: ChatMessage | null;
    availableAgents: AgentStatus[];
    isLoading: boolean;
    error: string | null;
    isAssigning: boolean;
    onClose: () => void;
    onAssignAgent: (agentId: string, agentName: string) => void;
    mutateAgentStatus?: () => void; // Function to refresh agent status
}

const AssignAgentPopupModern: React.FC<AssignAgentPopupProps> = ({
    open,
    conversation,
    availableAgents,
    isLoading,
    error,
    isAssigning,
    onClose,
    onAssignAgent,
    mutateAgentStatus
}) => {
    const [searchTerm, setSearchTerm] = useState('');

    // Clear search when popup closes
    useEffect(() => {
        if (!open) {
            setSearchTerm('');
        }
    }, [open]);

    if (!open || !conversation) return null;

    // Filter agents based on search term
    const filteredAgents = availableAgents.filter(agent =>
        agent.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px] p-0 gap-0 max-h-[90vh] overflow-hidden">
                {/* Header */}
                <DialogHeader className="bg-brand-primary text-primary-foreground px-6 py-4 space-y-2">
                    <DialogTitle className="flex items-center gap-2 text-xl">
                        <UserPlus className="w-5 h-5" />
                        Assign Agent
                    </DialogTitle>
                    <DialogDescription className="text-primary-foreground/90 text-sm">
                        Assign a missed chat to an available agent
                    </DialogDescription>
                </DialogHeader>

                {/* Content */}
                <div className="px-6 py-4 space-y-4 overflow-y-auto max-h-[calc(90vh-200px)]">
                    {/* Conversation Info */}
                    <div className="bg-muted/30 rounded-lg p-4 border border-border space-y-2">
                        <h4 className="text-sm text-card-foreground mb-3">Conversation Details</h4>
                        <div className="space-y-1.5 text-sm">
                            <div className="flex items-start gap-2">
                                <span className="text-muted-foreground min-w-[100px]">Customer:</span>
                                <span className="text-foreground">{conversation.first_name || 'Anonymous'}</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <span className="text-muted-foreground min-w-[100px]">Mobile Number:</span>
                                <span className="text-foreground">{conversation.mobile_number || 'N/A'}</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <span className="text-muted-foreground min-w-[100px]">Channel:</span>
                                <Badge variant="outline" className="h-5">
                                    {conversation.last_chat_channel}
                                </Badge>
                            </div>
                        </div>
                    </div>

                    {/* Available Agents Section */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h4 className="text-sm text-card-foreground">Available Agents</h4>
                            {/* Refresh button */}
                            {!isLoading && !error && mutateAgentStatus && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                        console.log('🔄 Manual refresh agent status...');
                                        mutateAgentStatus();
                                    }}
                                    className="h-8 gap-1.5 text-brand-primary hover:text-brand-primary hover:bg-brand-primary/10"
                                >
                                    <RefreshCw className="w-3.5 h-3.5" />
                                    Refresh
                                </Button>
                            )}
                        </div>

                        {/* Search Bar */}
                        {!isLoading && !error && availableAgents.length > 0 && (
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    type="text"
                                    placeholder="Search agents by name..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-9 pr-9 h-10"
                                />
                                {searchTerm && (
                                    <button
                                        onClick={() => setSearchTerm('')}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Loading State */}
                        {isLoading && (
                            <div className="space-y-3 py-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 border border-border rounded-lg">
                                        <Skeleton className="w-10 h-10 rounded-full" />
                                        <div className="flex-1 space-y-2">
                                            <Skeleton className="h-4 w-32" />
                                            <Skeleton className="h-3 w-48" />
                                        </div>
                                        <Skeleton className="w-3 h-3 rounded-full" />
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Error State */}
                        {error && (
                            <div className="text-center py-8 space-y-3">
                                <p className="text-sm text-destructive">{error}</p>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => globalThis.location.reload()}
                                    className="text-brand-primary hover:text-brand-primary"
                                >
                                    Try again
                                </Button>
                            </div>
                        )}

                        {/* Empty State - No Agents */}
                        {!isLoading && !error && availableAgents.length === 0 && (
                            <div className="text-center py-8 space-y-2">
                                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-2">
                                    <User className="w-6 h-6 text-muted-foreground" />
                                </div>
                                <p className="text-sm text-muted-foreground">No available agents at the moment</p>
                            </div>
                        )}

                        {/* Empty State - No Search Results */}
                        {!isLoading && !error && availableAgents.length > 0 && filteredAgents.length === 0 && searchTerm && (
                            <div className="text-center py-8 space-y-2">
                                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-2">
                                    <Search className="w-6 h-6 text-muted-foreground" />
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    No agents found matching "{searchTerm}"
                                </p>
                            </div>
                        )}

                        {/* Agent List */}
                        {!isLoading && !error && availableAgents.length > 0 && filteredAgents.length > 0 && (
                            <>
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-muted-foreground">
                                        {searchTerm
                                            ? `Showing ${filteredAgents.length} of ${availableAgents.length} agents`
                                            : `${availableAgents.length} available ${availableAgents.length === 1 ? 'agent' : 'agents'}`
                                        }
                                    </span>
                                    {filteredAgents.length > 3 && (
                                        <span className="text-brand-primary">Scrollable</span>
                                    )}
                                </div>

                                <ScrollArea className="h-[280px] pr-4">
                                    <div className="space-y-2">
                                        {filteredAgents.map((agent, index) => (
                                            <motion.button
                                                key={agent.id}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                                whileHover={!isAssigning ? { scale: 1.01 } : {}}
                                                whileTap={!isAssigning ? { scale: 0.99 } : {}}
                                                className={`w-full flex items-center justify-between p-3 border border-border rounded-lg transition-all ${
                                                    isAssigning
                                                        ? 'opacity-50 cursor-not-allowed bg-card'
                                                        : 'hover:bg-muted/50 hover:border-brand-primary/30 cursor-pointer bg-card'
                                                }`}
                                                onClick={() => !isAssigning && onAssignAgent(agent.id, agent.name)}
                                                onKeyDown={(e) => {
                                                    if ((e.key === 'Enter' || e.key === ' ') && !isAssigning) {
                                                        e.preventDefault();
                                                        onAssignAgent(agent.id, agent.name);
                                                    }
                                                }}
                                                tabIndex={isAssigning ? -1 : 0}
                                                aria-label={`Assign to agent ${agent.name}`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                                                        <User className="w-5 h-5 text-accent" />
                                                    </div>
                                                    <div className="text-left">
                                                        <p className="text-sm text-card-foreground">{agent.name}</p>
                                                        <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                                                            {agent.email}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <div className="w-2.5 h-2.5 bg-accent rounded-full" title="Available"></div>
                                                </div>
                                            </motion.button>
                                        ))}
                                    </div>
                                </ScrollArea>
                            </>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <DialogFooter className="bg-muted/20 px-6 py-3 border-t border-border">
                    <Button
                        variant="ghost"
                        onClick={onClose}
                        className="text-muted-foreground hover:text-foreground"
                    >
                        Cancel
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default AssignAgentPopupModern;
