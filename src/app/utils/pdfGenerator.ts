import jsPDF from "jspdf";
import { format } from "date-fns";
import { ChatConversationsByConsumer, ChatMessageSession } from "@/layouts/Conversations";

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

interface SessionGroup {
    name: string;
    startTime: Date;
    messages: ChatMessageSession[];
}

export const downloadChatAsPDF = async (conversation: ChatConversationsByConsumer) => {
    try {
        const doc = new jsPDF({
            orientation: "portrait",
            format: "a4",
            unit: "mm"
        });

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const marginX = 15;
        const bottomMargin = 15;
        const maxBubbleWidth = 130; // Max width for message bubbles
        const bubblePadding = 4;
        const messageSpacing = 8;
        const lineHeight = 5;
        const timestampHeight = 5;
        const downloadTimestamp = new Date();

        // Brand Colors
        const primaryColor = [0, 100, 137];           // #006489
        const userBubbleColor = [240, 240, 240];      // Light gray
        const assistantBubbleColor = [225, 245, 254]; // Light blue
        const agentBubbleColor = [230, 242, 248];     // Brand primary/10
        const replyContextBorder = [0, 100, 137];     // Brand primary
        const replyContextFill = [240, 248, 252];     // Very light blue

        // Helper: Format timestamp
        const formatTimestamp = (timestamp: string | Date | undefined | null): string => {
            if (!timestamp) return "N/A";
            const parsed = parseCustomDate(timestamp);
            if (Number.isNaN(parsed.getTime())) return "Invalid Date";
            return format(parsed, "dd MMM yyyy, HH:mm");
        };

        // Helper: Format session date
        const formatSessionDate = (date: Date): string => {
            return format(date, "dd MMM yyyy, HH:mm");
        };

        // Helper: Sanitize text (remove emojis/special chars that don't render in PDF)
        const sanitizeText = (text: string): string => {
            if (!text) return "";
            // Remove emojis and special unicode characters
            return text
                .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, "")
                .replace(/[\u2600-\u26FF]/g, "")
                .replace(/[\u2700-\u27BF]/g, "")
                .replace(/[\u{1F300}-\u{1F9FF}]/gu, "")
                .trim();
        };

        // Helper: Split text into lines with proper wrapping
        const splitIntoLines = (text: string, maxWidth: number): string[] => {
            const sanitized = sanitizeText(text);
            if (!sanitized) return [""];
            
            const rawLines = sanitized.split(/\r?\n/);
            const renderedLines: string[] = [];
            
            rawLines.forEach(line => {
                if (line.trim().length === 0) {
                    renderedLines.push("");
                } else {
                    const wrapped = doc.splitTextToSize(line.trim(), maxWidth);
                    renderedLines.push(...(Array.isArray(wrapped) ? wrapped : [wrapped]));
                }
            });
            
            return renderedLines.length > 0 ? renderedLines : [""];
        };

        // Helper: Check if location message
        const isLocationMessage = (message: ChatMessageSession) => {
            if (!message.content || typeof message.content !== "string") return false;
            const trimmed = message.content.trim();
            return /^\[\s*-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?\s*]$/.test(trimmed);
        };

        // Helper: Get media indicator
        const getMediaIndicator = (mediaType: string, caption?: string): string[] => {
            const indicators: { [key: string]: string } = {
                image: "[Image Attachment]",
                video: "[Video Attachment]",
                audio: "[Audio Message]",
                document: "[Document]"
            };

            const lines = [indicators[mediaType] || "[Attachment]"];
            if (caption && caption.trim()) {
                lines.push(`Caption: ${caption}`);
            }
            return lines;
        };

        // Helper: Extract media summaries
        const extractMediaSummaries = (message: ChatMessageSession): { type: string; caption?: string }[] => {
            try {
                if (message.content_type !== "JSON" && typeof message.content !== "object") {
                    return [];
                }
                let rawContent = typeof message.content === "string"
                    ? message.content
                    : JSON.stringify(message.content);

                if (!rawContent.trim()) return [];

                let parsedContent: any;
                try {
                    parsedContent = JSON.parse(rawContent);
                } catch {
                    const normalized = rawContent.trim().startsWith("[") ? rawContent : `[${rawContent}]`;
                    parsedContent = JSON.parse(normalized);
                }

                const items = Array.isArray(parsedContent) ? parsedContent : [parsedContent];
                const summaries: { type: string; caption?: string }[] = [];

                items.forEach((item: any) => {
                    if (item?.type === "RICH_CONTENT") {
                        if (item.image) {
                            summaries.push({ type: "image", caption: item.caption || item.text });
                        } else if (item.video) {
                            summaries.push({ type: "video", caption: item.caption || item.text });
                        } else if (item.document) {
                            summaries.push({ type: "document", caption: item.caption || item.text });
                        } else if (item.audio) {
                            summaries.push({ type: "audio", caption: item.caption || item.text });
                        }
                    }
                });

                return summaries;
            } catch {
                return [];
            }
        };

        // Helper: Find message by external ID (for replies)
        const findMessageByExternalId = (externalId: string, allSessions: SessionGroup[]): ChatMessageSession | null => {
            for (const session of allSessions) {
                const found = session.messages.find(msg => msg.external_message_id === externalId);
                if (found) return found;
            }
            return null;
        };

        // Helper: Render reply context box (Option B - Bordered style)
        const renderReplyContext = (
            originalMessage: ChatMessageSession,
            bubbleX: number,
            currentY: number,
            bubbleWidth: number
        ): number => {
            const contextHeight = 12;
            const contextPadding = 2;

            // Draw bordered box
            doc.setDrawColor(replyContextBorder[0], replyContextBorder[1], replyContextBorder[2]);
            doc.setLineWidth(0.5);
            doc.setFillColor(replyContextFill[0], replyContextFill[1], replyContextFill[2]);
            doc.roundedRect(bubbleX, currentY, bubbleWidth, contextHeight, 2, 2, "FD");

            // Header: "↩ REPLY TO:"
            doc.setFontSize(7);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.text("↩ REPLY TO:", bubbleX + contextPadding, currentY + 4);

            // Original message preview (first 60 chars)
            const originalContent = typeof originalMessage.content === "string"
                ? originalMessage.content
                : JSON.stringify(originalMessage.content);
            const preview = sanitizeText(originalContent).slice(0, 60);
            const previewText = preview.length < originalContent.length ? `"${preview}..."` : `"${preview}"`;

            doc.setFont("helvetica", "normal");
            doc.setFontSize(7);
            doc.setTextColor(60, 60, 60);
            const previewLines = doc.splitTextToSize(previewText, bubbleWidth - (contextPadding * 2));
            doc.text(previewLines[0] || previewText, bubbleX + contextPadding, currentY + 8);

            return contextHeight + 2; // Return height used + small gap
        };

        // Organize messages into session groups
        const sessionGroups: SessionGroup[] = [];

        if (conversation.history && Array.isArray(conversation.history)) {
            conversation.history.forEach((prevConversation, index) => {
                const historyMessages = (prevConversation.messages || []) as ChatMessageSession[];
                if (historyMessages.length) {
                    const sorted = [...historyMessages].sort((a, b) =>
                        parseCustomDate(a.created_on).getTime() - parseCustomDate(b.created_on).getTime()
                    );
                    sessionGroups.push({
                        name: `Session ${index + 1}`,
                        startTime: parseCustomDate(sorted[0]?.created_on),
                        messages: sorted
                    });
                }
            });
        }

        if (conversation.currentMessages && conversation.currentMessages.length > 0) {
            const currentMessages = [...conversation.currentMessages].sort((a, b) =>
                parseCustomDate(a.created_on).getTime() - parseCustomDate(b.created_on).getTime()
            );
            sessionGroups.push({
                name: "Current Session",
                startTime: parseCustomDate(currentMessages[0]?.created_on),
                messages: currentMessages as ChatMessageSession[]
            });
        }

        if (!sessionGroups.length) {
            throw new Error("No messages to include in PDF");
        }

        // Calculate stats
        const totalMessages = sessionGroups.reduce((sum, group) => sum + group.messages.length, 0);
        const userMessages = sessionGroups.reduce(
            (sum, group) => sum + group.messages.filter(msg => msg.role === "user").length,
            0
        );
        const botAgentMessages = Math.max(totalMessages - userMessages, 0);

        // Helper: Get sender metadata
        const getSenderMeta = (message: ChatMessageSession) => {
            const isUser = message.role === "user";
            const isAgent = message.role === "agent";
            const bgColor = isUser
                ? userBubbleColor
                : isAgent
                    ? agentBubbleColor
                    : assistantBubbleColor;
            return { isUser, isAgent, bgColor };
        };

        // Helper: Build message lines
        const buildMessageLines = (message: ChatMessageSession) => {
            const boldLineIndexes = new Set<number>();
            const lines: string[] = [];

            // Template messages
            if (message.content_type === "TEMPLATE_MESSAGE") {
                lines.push("[Template Message]");
                boldLineIndexes.add(0);

                try {
                    const templateData = JSON.parse(String(message.content || "{}"));

                    if (templateData.header?.text) {
                        lines.push(...splitIntoLines(`Header: ${templateData.header.text}`, maxBubbleWidth - (bubblePadding * 2)));
                    }

                    if (templateData.body) {
                        lines.push(...splitIntoLines(templateData.body, maxBubbleWidth - (bubblePadding * 2)));
                    }

                    if (templateData.footer) {
                        lines.push(...splitIntoLines(`Footer: ${templateData.footer}`, maxBubbleWidth - (bubblePadding * 2)));
                    }

                    if (Array.isArray(templateData.buttons)) {
                        templateData.buttons.forEach((button: any, index: number) => {
                            lines.push(`[Button ${index + 1}] ${button.text || button.type}`);
                        });
                    }
                } catch {
                    lines.push("Unable to parse template content.");
                }

                return { lines: lines.length ? lines : ["Template content not available."], boldLineIndexes };
            }

            // Media messages
            const mediaSummaries = extractMediaSummaries(message);
            if (mediaSummaries.length) {
                mediaSummaries.forEach(media => {
                    const mediaLines = getMediaIndicator(media.type, media.caption);
                    if (lines.length === 0) {
                        boldLineIndexes.add(0);
                    }
                    lines.push(...mediaLines.flatMap(line => splitIntoLines(line, maxBubbleWidth - (bubblePadding * 2))));
                });
                return { lines, boldLineIndexes };
            }

            // Location messages
            if (isLocationMessage(message)) {
                lines.push("[Location Shared]");
                boldLineIndexes.add(0);
                lines.push(sanitizeText(String(message.content || "")));
                return { lines, boldLineIndexes };
            }

            // Regular text messages
            const contentValue = typeof message.content === "string"
                ? message.content
                : JSON.stringify(message.content || "", null, 2);
            const textLines = splitIntoLines(contentValue || "", maxBubbleWidth - (bubblePadding * 2));
            return { lines: textLines, boldLineIndexes };
        };

        // Helper: Get message height
        const getMessageHeight = (linesCount: number, hasReply: boolean) => {
            const baseHeight = (bubblePadding * 2) + (linesCount * lineHeight) + timestampHeight + 2;
            const replyHeight = hasReply ? 14 : 0; // Reply context height + gap
            return baseHeight + replyHeight;
        };

        // Helper: Draw header
        const drawHeader = (includeStats: boolean) => {
            doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.rect(0, 0, pageWidth, 25, "F");

            doc.setTextColor(255, 255, 255);
            doc.setFontSize(15);
            doc.setFont("helvetica", "bold");
            doc.text("Chat History", pageWidth / 2, 12.5, { align: "center" });

            doc.setFontSize(9);
            doc.setFont("helvetica", "normal");
            doc.text(`Consumer: ${conversation.consumerId ?? "Unknown"}`, pageWidth / 2, 19, { align: "center" });

            doc.setTextColor(0, 0, 0);
            let nextY = 32;

            if (includeStats) {
                const boxWidth = (pageWidth - (marginX * 2) - 10) / 3;
                const boxHeight = 16;
                const labels = [
                    { label: "Total Messages", value: String(totalMessages) },
                    { label: "User Messages", value: String(userMessages) },
                    { label: "Bot/Agent Messages", value: String(botAgentMessages) },
                ];

                labels.forEach((stat, index) => {
                    const boxX = marginX + (boxWidth + 5) * index;
                    doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
                    doc.setFillColor(248, 250, 252);
                    doc.setLineWidth(0.3);
                    doc.roundedRect(boxX, nextY, boxWidth, boxHeight, 2, 2, "FD");

                    doc.setFontSize(8);
                    doc.setTextColor(120, 120, 120);
                    doc.text(stat.label, boxX + (boxWidth / 2), nextY + 5.5, { align: "center" });
                    doc.setFontSize(11);
                    doc.setTextColor(0, 0, 0);
                    doc.text(stat.value, boxX + (boxWidth / 2), nextY + 12, { align: "center" });
                });

                nextY += boxHeight + 10;
            }

            return nextY;
        };

        // Helper: Ensure space on page
        const ensureSpace = (requiredHeight: number, includeStatsOnNewPage = false) => {
            if (currentY + requiredHeight > pageHeight - bottomMargin) {
                doc.addPage();
                pageNumber += 1;
                currentY = drawHeader(includeStatsOnNewPage);
            }
        };

        // Helper: Draw session header
        const drawSessionHeader = (session: SessionGroup) => {
            ensureSpace(20);
            doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.setLineWidth(0.3);
            doc.line(marginX, currentY, pageWidth - marginX, currentY);
            currentY += 4;

            doc.setFontSize(10);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            const label = `${session.name} - Started ${formatSessionDate(session.startTime)}`;
            doc.text(label, pageWidth / 2, currentY, { align: "center" });
            currentY += 5;

            doc.line(marginX, currentY, pageWidth - marginX, currentY);
            currentY += 4;
            doc.setTextColor(0, 0, 0);
        };

        // Helper: Draw message
        const drawMessage = (message: ChatMessageSession, linesInfo: { lines: string[]; boldLineIndexes: Set<number> }) => {
            const { isUser, isAgent, bgColor } = getSenderMeta(message);
            const bubbleX = isUser ? marginX : pageWidth - marginX - maxBubbleWidth;

            // Check for reply context
            const repliedToMessage = message.replied_to_external_message_id
                ? findMessageByExternalId(message.replied_to_external_message_id, sessionGroups)
                : null;

            let replyContextHeight = 0;
            if (repliedToMessage) {
                replyContextHeight = renderReplyContext(repliedToMessage, bubbleX, currentY, maxBubbleWidth);
                currentY += replyContextHeight;
            }

            const linesCount = linesInfo.lines.length;
            const bubbleHeight = (bubblePadding * 2) + (linesCount * lineHeight) + timestampHeight + 2;

            // Draw message bubble
            doc.setFillColor(bgColor[0], bgColor[1], bgColor[2]);
            doc.setDrawColor(255, 255, 255);
            doc.roundedRect(bubbleX, currentY, maxBubbleWidth, bubbleHeight, 2.5, 2.5, "F");

            let textY = currentY + bubblePadding + lineHeight;

            // Render message lines
            linesInfo.lines.forEach((line, index) => {
                doc.setFontSize(9);
                doc.setFont("helvetica", linesInfo.boldLineIndexes.has(index) ? "bold" : "normal");
                doc.setTextColor(20, 20, 20);
                if (isUser) {
                    doc.text(line || " ", bubbleX + bubblePadding, textY, { align: "left" });
                } else {
                    doc.text(line || " ", bubbleX + maxBubbleWidth - bubblePadding, textY, { align: "right" });
                }
                textY += lineHeight;
            });

            // Timestamp and Agent info (inline)
            doc.setFontSize(7);
            doc.setFont("helvetica", "normal");
            doc.setTextColor(110, 110, 110);
            const timestampText = formatTimestamp(message.created_on);

            if (isAgent && message.agent_id) {
                // Agent message: "Agent: [id] • [timestamp]"
                const agentText = `Agent: ${message.agent_id} • ${timestampText}`;
                doc.text(agentText, bubbleX + maxBubbleWidth - bubblePadding, textY + 1.5, { align: "right" });
            } else {
                // User/Bot message: just timestamp
                if (isUser) {
                    doc.text(timestampText, bubbleX + bubblePadding, textY + 1.5);
                } else {
                    doc.text(timestampText, bubbleX + maxBubbleWidth - bubblePadding, textY + 1.5, { align: "right" });
                }
            }

            currentY += bubbleHeight + messageSpacing;
        };

        // Main rendering
        let pageNumber = 1;
        let currentY = drawHeader(true);

        sessionGroups.forEach((session, index) => {
            drawSessionHeader(session);

            session.messages.forEach(message => {
                const linesInfo = buildMessageLines(message);
                const hasReply = !!message.replied_to_external_message_id;
                const requiredHeight = getMessageHeight(linesInfo.lines.length, hasReply) + messageSpacing;
                ensureSpace(requiredHeight, false);
                drawMessage(message, linesInfo);
            });

            if (index !== sessionGroups.length - 1) {
                currentY += 2;
            }
        });

        // Add footers to all pages
        const totalPages = doc.getNumberOfPages();
        const footerTimestamp = formatTimestamp(downloadTimestamp);
        for (let pageIndex = 1; pageIndex <= totalPages; pageIndex++) {
            doc.setPage(pageIndex);
            doc.setFontSize(8);
            doc.setFont("helvetica", "normal");
            doc.setTextColor(110, 110, 110);
            doc.text(`Page ${pageIndex} of ${totalPages}`, pageWidth / 2, pageHeight - 6, { align: "center" });
            doc.text(`Downloaded: ${footerTimestamp}`, marginX, pageHeight - 6);
        }

        // Save PDF
        doc.save(`chat-history-${conversation.consumerId ?? "conversation"}.pdf`);
        return { success: true, message: "PDF downloaded successfully" };
    } catch (error) {
        console.error("Error generating PDF:", error);
        throw error;
    }
};