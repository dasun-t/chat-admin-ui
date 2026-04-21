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

import React from "react";
import { motion } from "motion/react";
import { Calendar, Bot, User } from "lucide-react";
import { format, differenceInCalendarDays } from "date-fns";
import { Badge } from "./ui/badge";
import { ChatMessageSession } from "../layouts/Conversations";

// Date parsing utility
const parseCustomDate = (dateString: any): Date => {
    // Already a Date object → just return
    if (dateString instanceof Date) {
        return dateString;
    }

    // Handle "DD/MM/YYYY, HH:MM" format (legacy data)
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

    // Default: try parsing ISO (UTC) or timestamps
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

export function ChatSessionSeparator({
    index,
    chatMessageSession,
    currentSession
}: Readonly<ChatSessionSeparatorProps>) {
    // Check if chatMessageSession array has elements
    if (!chatMessageSession || chatMessageSession.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="px-4 my-6"
            >
                <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="h-px bg-border flex-1" />
                    <span className="text-xs">No messages available</span>
                    <div className="h-px bg-border flex-1" />
                </div>
            </motion.div>
        );
    }

    // Use the latest message in the session for timestamp
    const lastIndex = chatMessageSession.length - 1;
    const lastMessage = chatMessageSession[lastIndex];
    
    // Robustly parse display date for header
    let createdOnDate = parseCustomDate(lastMessage.created_on);
    if (Number.isNaN(createdOnDate.getTime())) {
        createdOnDate = new Date();
    }

    const now = new Date();
    
    // Use calendar-day difference for consistent labels across timezones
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
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="px-4 my-6"
        >
            {/* Modern Divider with Date */}
            <div className="flex items-center gap-3 mb-3">
                <div className="h-px bg-border flex-1" />
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-muted/50">
                    <Calendar className="w-3 h-3 text-brand-primary" />
                    <span className="text-xs text-foreground font-medium">
                        {formattedDate}
                    </span>
                </div>
                <div className="h-px bg-border flex-1" />
            </div>

            {/* Persona Info - Centered */}
            <div className="flex items-center justify-center gap-2">
                <Bot className="w-3.5 h-3.5 text-brand-primary" />
                <span className="text-xs text-muted-foreground">
                    Session with
                </span>
                <span className="text-xs text-foreground font-medium">
                    {personaName}
                </span>
                {agentId && (
                    <>
                        <span className="text-xs text-muted-foreground">•</span>
                        <div className="flex items-center gap-1">
                            <User className="w-3 h-3 text-accent" />
                            <span className="text-xs text-accent font-medium">
                                {agentId}
                            </span>
                        </div>
                    </>
                )}
            </div>
        </motion.div>
    );
}
