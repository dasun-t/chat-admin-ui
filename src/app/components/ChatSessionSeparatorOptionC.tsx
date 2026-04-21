/*
 * (C) Copyright 2010-2025 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 */
"use client";

import React from "react";
import { motion } from "motion/react";
import { Calendar, Bot, User, Circle } from "lucide-react";
import { format, differenceInCalendarDays } from "date-fns";
import { Badge } from "./ui/badge";
import { ChatMessageSession } from "../layouts/Conversations";
import { cn } from "./ui/utils";

// Date parsing utility
const parseCustomDate = (dateString: any): Date => {
    if (dateString instanceof Date) {
        return dateString;
    }

    if (typeof dateString === "string" && dateString.includes("/") && dateString.includes(",")) {
        try {
            const [datePart, timePart] = dateString.split(", ");
            const [day, month, year] = datePart.split("/").map(num => Number.parseInt(num, 10));
            const [hours, minutes] = timePart.split(":").map(num => Number.parseInt(num, 10));

            return new Date(Date.UTC(year, month - 1, day, hours - 5, minutes - 30));
        } catch (error) {
            console.error("Error parsing formatted date:", dateString, error);
            return new Date();
        }
    }

    try {
        const parsedDate = new Date(dateString);
        if (!Number.isNaN(parsedDate.getTime())) {
            return parsedDate;
        }
    } catch (error) {
        console.error("Error parsing date:", dateString, error);
    }

    return new Date();
};

interface CurrentSession {
    current_agent_id?: string;
}

interface ChatSessionSeparatorProps {
    index: number;
    chatMessageSession: ChatMessageSession[];
    currentSession?: CurrentSession;
}

export function ChatSessionSeparatorOptionC({
    index,
    chatMessageSession,
    currentSession
}: Readonly<ChatSessionSeparatorProps>) {
    if (!chatMessageSession || chatMessageSession.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="px-4 my-4"
            >
                <div className="flex gap-3">
                    {/* Timeline dot */}
                    <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-border" />
                        <div className="w-px h-4 bg-border/50" />
                    </div>
                    
                    {/* Card */}
                    <div className="flex-1 bg-muted/30 rounded-lg px-3 py-2 border border-border/50">
                        <p className="text-xs text-muted-foreground">
                            No messages available
                        </p>
                    </div>
                </div>
            </motion.div>
        );
    }

    const lastIndex = chatMessageSession.length - 1;
    const lastMessage = chatMessageSession[lastIndex];
    
    let createdOnDate = parseCustomDate(lastMessage.created_on);
    if (Number.isNaN(createdOnDate.getTime())) {
        createdOnDate = new Date();
    }

    const now = new Date();
    const dayDiff = differenceInCalendarDays(now, createdOnDate);
    const formattedDate = dayDiff === 0
        ? format(createdOnDate, 'HH:mm')
        : dayDiff < 7
            ? format(createdOnDate, 'EEEE')
            : format(createdOnDate, 'dd-MM-yyyy');

    const personaName = chatMessageSession[0]?.persona_name || "Unknown Persona";
    const agentId = currentSession?.current_agent_id;

    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="px-4 my-4"
        >
            <div className="flex gap-3">
                {/* Timeline with animated dot */}
                <div className="flex flex-col items-center pt-1">
                    <motion.div 
                        className="relative"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.05 + 0.1 }}
                    >
                        {/* Outer ring */}
                        <div className="w-3 h-3 rounded-full bg-brand-primary/20 flex items-center justify-center">
                            {/* Inner dot */}
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                        </div>
                    </motion.div>
                    <div className="w-px flex-1 bg-border/50 mt-1 min-h-[16px]" />
                </div>
                
                {/* Card Content */}
                <div className="flex-1 pb-2">
                    <div className={cn(
                        "bg-card rounded-lg px-3 py-2.5 border border-border shadow-sm",
                        "hover:shadow-md hover:border-brand-primary/30 transition-all duration-200"
                    )}>
                        {/* Header - Date */}
                        <div className="flex items-center gap-2 mb-2">
                            <Calendar className="w-3.5 h-3.5 text-brand-primary" />
                            <span className="text-xs text-foreground font-medium">
                                Session started
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {formattedDate}
                            </span>
                        </div>
                        
                        {/* Persona Info */}
                        <div className="flex items-center gap-2 flex-wrap">
                            <Bot className="w-3.5 h-3.5 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                                with
                            </span>
                            <span className="text-xs text-foreground font-medium">
                                {personaName}
                            </span>
                            {agentId && (
                                <>
                                    <span className="text-xs text-muted-foreground">•</span>
                                    <Badge 
                                        variant="outline" 
                                        className="text-xs h-5 border-accent/20 bg-accent/10 text-accent"
                                    >
                                        <User className="w-3 h-3 mr-1" />
                                        {agentId}
                                    </Badge>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
