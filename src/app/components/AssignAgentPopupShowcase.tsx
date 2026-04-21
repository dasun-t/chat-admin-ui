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

import React, { useState } from "react";
import AssignAgentPopupModern from "./AssignAgentPopupModern";
import { ChatMessage, AgentStatus } from "@/layouts/Conversations";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

// Mock data for testing
const mockConversation: ChatMessage = {
    first_name: "John Doe",
    mobile_number: "+1 (234) 567-8900",
    last_chat_channel: "WhatsApp"
};

const mockAvailableAgents: AgentStatus[] = [
    { id: "1", name: "Sarah Johnson", email: "sarah.johnson@company.com" },
    { id: "2", name: "Michael Chen", email: "michael.chen@company.com" },
    { id: "3", name: "Emma Wilson", email: "emma.wilson@company.com" },
    { id: "4", name: "David Martinez", email: "david.martinez@company.com" },
    { id: "5", name: "Lisa Anderson", email: "lisa.anderson@company.com" },
    { id: "6", name: "James Taylor", email: "james.taylor@company.com" },
    { id: "7", name: "Sophie Brown", email: "sophie.brown@company.com" },
    { id: "8", name: "Ryan O'Connor", email: "ryan.oconnor@company.com" },
];

export default function AssignAgentPopupShowcase() {
    const [open, setOpen] = useState(false);
    const [currentState, setCurrentState] = useState<'normal' | 'loading' | 'error' | 'empty'>('normal');
    const [isAssigning, setIsAssigning] = useState(false);

    const handleAssignAgent = (agentId: string, agentName: string) => {
        console.log(`Assigning agent: ${agentName} (${agentId})`);
        setIsAssigning(true);
        
        // Simulate API call
        setTimeout(() => {
            setIsAssigning(false);
            setOpen(false);
            alert(`Successfully assigned to ${agentName}!`);
        }, 1500);
    };

    const handleMutateAgentStatus = () => {
        console.log('Refreshing agent status...');
        // In real app, this would trigger a refetch
        alert('Agent list refreshed!');
    };

    const getPropsForState = () => {
        const baseProps = {
            open,
            conversation: mockConversation,
            onClose: () => setOpen(false),
            onAssignAgent: handleAssignAgent,
            mutateAgentStatus: handleMutateAgentStatus,
            isAssigning,
        };

        switch (currentState) {
            case 'loading':
                return {
                    ...baseProps,
                    availableAgents: [],
                    isLoading: true,
                    error: null,
                };
            case 'error':
                return {
                    ...baseProps,
                    availableAgents: [],
                    isLoading: false,
                    error: 'Failed to load available agents. Please try again.',
                };
            case 'empty':
                return {
                    ...baseProps,
                    availableAgents: [],
                    isLoading: false,
                    error: null,
                };
            default:
                return {
                    ...baseProps,
                    availableAgents: mockAvailableAgents,
                    isLoading: false,
                    error: null,
                };
        }
    };

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="space-y-2">
                    <h1 className="text-3xl text-foreground">Assign Agent Popup Showcase</h1>
                    <p className="text-muted-foreground">
                        Test the modernized Assign Agent popup with different states
                    </p>
                </div>

                {/* State Selector */}
                <Card className="p-6 space-y-4">
                    <h2 className="text-xl text-card-foreground">Test Different States</h2>
                    <div className="flex flex-wrap gap-3">
                        <Button
                            variant={currentState === 'normal' ? 'default' : 'outline'}
                            onClick={() => setCurrentState('normal')}
                        >
                            Normal (8 Agents)
                        </Button>
                        <Button
                            variant={currentState === 'loading' ? 'default' : 'outline'}
                            onClick={() => setCurrentState('loading')}
                        >
                            Loading State
                        </Button>
                        <Button
                            variant={currentState === 'error' ? 'default' : 'outline'}
                            onClick={() => setCurrentState('error')}
                        >
                            Error State
                        </Button>
                        <Button
                            variant={currentState === 'empty' ? 'default' : 'outline'}
                            onClick={() => setCurrentState('empty')}
                        >
                            Empty State
                        </Button>
                    </div>
                </Card>

                {/* Open Popup Button */}
                <Card className="p-6 space-y-4">
                    <h2 className="text-xl text-card-foreground">Open Popup</h2>
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <Button onClick={() => setOpen(true)} size="lg">
                                Open Assign Agent Popup
                            </Button>
                            <Badge variant="outline">
                                Current State: {currentState}
                            </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground space-y-1">
                            <p>• Test the search functionality with multiple agents</p>
                            <p>• Try the refresh button to refetch agent list</p>
                            <p>• Test keyboard navigation (Tab, Enter, Space)</p>
                            <p>• Test on mobile by resizing your browser</p>
                        </div>
                    </div>
                </Card>

                {/* Mock Conversation Details */}
                <Card className="p-6 space-y-4">
                    <h2 className="text-xl text-card-foreground">Mock Conversation Details</h2>
                    <div className="space-y-2 text-sm">
                        <div className="flex gap-2">
                            <span className="text-muted-foreground min-w-[120px]">Customer:</span>
                            <span className="text-foreground">{mockConversation.first_name}</span>
                        </div>
                        <div className="flex gap-2">
                            <span className="text-muted-foreground min-w-[120px]">Mobile Number:</span>
                            <span className="text-foreground">{mockConversation.mobile_number}</span>
                        </div>
                        <div className="flex gap-2">
                            <span className="text-muted-foreground min-w-[120px]">Channel:</span>
                            <Badge variant="outline">{mockConversation.last_chat_channel}</Badge>
                        </div>
                    </div>
                </Card>

                {/* Mock Agents List */}
                <Card className="p-6 space-y-4">
                    <h2 className="text-xl text-card-foreground">Mock Available Agents ({mockAvailableAgents.length})</h2>
                    <div className="grid gap-2 sm:grid-cols-2">
                        {mockAvailableAgents.map((agent) => (
                            <div key={agent.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-border">
                                <div className="w-2 h-2 bg-accent rounded-full" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-foreground truncate">{agent.name}</p>
                                    <p className="text-xs text-muted-foreground truncate">{agent.email}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Popup */}
            <AssignAgentPopupModern {...getPropsForState()} />
        </div>
    );
}
