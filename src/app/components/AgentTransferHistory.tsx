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
import React, { useState, useEffect, useRef } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';
import { Skeleton } from './ui/skeleton';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { 
    Check, 
    X, 
    ArrowRightLeft, 
    UserCheck, 
    History, 
    Filter, 
    Download,
    ChevronDown,
    ChevronUp,
    Users,
    Activity,
    Calendar,
    Clock,
    MessageSquare,
    Loader2,
    FileText
} from 'lucide-react';

// ============================================================================
// MOCK DATA FOR VISUAL TESTING
// ============================================================================

const MOCK_ENTERPRISE_USERS = [
    { _id: 'john@example.com', name: 'John Doe' },
    { _id: 'sarah@example.com', name: 'Sarah Smith' },
    { _id: 'mike@example.com', name: 'Mike Johnson' },
];

const MOCK_TRANSFER_HISTORY: SessionData[] = [
    {
        sessionId: 'session_12345678',
        createdOn: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).getTime(), // 2 days ago
        totalEvents: 5,
        sessionStatusHistory: [
            {
                agent_id: 'john@example.com',
                event: 'AGENT_ACCEPT',
                request_time: String(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).getTime())
            },
            {
                agent_id: 'john@example.com',
                event: 'CHAT_INITIATE_TO_sarah@example.com',
                request_time: String(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).getTime())
            },
            {
                agent_id: 'sarah@example.com',
                event: 'AGENT_ACCEPT',
                request_time: String(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 32 * 60 * 1000).getTime())
            },
            {
                agent_id: 'sarah@example.com',
                event: 'CHAT_INITIATE_TO_mike@example.com',
                request_time: String(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000).getTime())
            },
            {
                agent_id: 'mike@example.com',
                event: 'AGENT_REJECT',
                request_time: String(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 62 * 60 * 1000).getTime())
            }
        ]
    },
    {
        sessionId: 'session_23456789',
        createdOn: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).getTime(), // 1 day ago
        totalEvents: 3,
        sessionStatusHistory: [
            {
                agent_id: 'sarah@example.com',
                event: 'AGENT_TAKE_CONTROL',
                request_time: String(new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).getTime())
            },
            {
                agent_id: 'sarah@example.com',
                event: 'CHAT_INITIATE_TO_john@example.com',
                request_time: String(new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 20 * 60 * 1000).getTime())
            },
            {
                agent_id: 'john@example.com',
                event: 'AGENT_ACCEPT',
                request_time: String(new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 22 * 60 * 1000).getTime())
            }
        ]
    },
    {
        sessionId: 'session_34567890',
        createdOn: new Date(Date.now() - 3 * 60 * 60 * 1000).getTime(), // 3 hours ago
        totalEvents: 2,
        sessionStatusHistory: [
            {
                agent_id: 'mike@example.com',
                event: 'AGENT_ACCEPT',
                request_time: String(new Date(Date.now() - 3 * 60 * 60 * 1000).getTime())
            },
            {
                agent_id: 'mike@example.com',
                event: 'AGENT_TAKE_CONTROL',
                request_time: String(new Date(Date.now() - 2.5 * 60 * 60 * 1000).getTime())
            }
        ]
    },
    {
        sessionId: 'session_45678901',
        createdOn: new Date(Date.now() - 30 * 60 * 1000).getTime(), // 30 mins ago
        totalEvents: 8,
        sessionStatusHistory: [
            {
                agent_id: 'john@example.com',
                event: 'AGENT_ACCEPT',
                request_time: String(new Date(Date.now() - 30 * 60 * 1000).getTime())
            },
            {
                agent_id: 'john@example.com',
                event: 'CHAT_INITIATE_TO_sarah@example.com',
                request_time: String(new Date(Date.now() - 28 * 60 * 1000).getTime())
            },
            {
                agent_id: 'sarah@example.com',
                event: 'AGENT_REJECT',
                request_time: String(new Date(Date.now() - 27 * 60 * 1000).getTime())
            },
            {
                agent_id: 'john@example.com',
                event: 'CHAT_INITIATE_TO_mike@example.com',
                request_time: String(new Date(Date.now() - 25 * 60 * 1000).getTime())
            },
            {
                agent_id: 'mike@example.com',
                event: 'AGENT_ACCEPT',
                request_time: String(new Date(Date.now() - 24 * 60 * 1000).getTime())
            },
            {
                agent_id: 'mike@example.com',
                event: 'AGENT_TAKE_CONTROL',
                request_time: String(new Date(Date.now() - 20 * 60 * 1000).getTime())
            },
            {
                agent_id: 'mike@example.com',
                event: 'CHAT_INITIATE_TO_john@example.com',
                request_time: String(new Date(Date.now() - 15 * 60 * 1000).getTime())
            },
            {
                agent_id: 'john@example.com',
                event: 'AGENT_ACCEPT',
                request_time: String(new Date(Date.now() - 14 * 60 * 1000).getTime())
            }
        ]
    }
];

const MOCK_PAGINATION: PaginationInfo = {
    currentPage: 1,
    pageSize: 10,
    totalSessions: 4,
    totalPages: 1,
    hasMore: false,
    fetchedCount: 4
};

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface TransferHistoryData {
    agent_id: string;
    event: string;
    request_time: string;
}

interface SessionData {
    sessionId: string;
    createdOn: string | Date;
    sessionStatusHistory: TransferHistoryData[];
    totalEvents: number;
}

interface PaginationInfo {
    currentPage: number;
    pageSize: number;
    totalSessions: number;
    totalPages: number;
    hasMore: boolean;
    fetchedCount: number;
}

interface FilterState {
    eventType: string | null;
    agentId: string | null;
    startDate: string | null;
    endDate: string | null;
}

interface AgentTransferHistoryProps {
    isOpen: boolean;
    transferHistoryData: SessionData[];
    isTransferHistoryLoading: boolean;
    pagination: PaginationInfo | null;
    filters: FilterState;
    enterpriseUsers: any[];
    onClose: () => void;
    onFetchTransferHistory: (consumerId: string, enterpriseId: string, page?: number, append?: boolean, filters?: FilterState) => Promise<void>;
    onLoadMore: () => void;
    onApplyFilters: (filters: Partial<FilterState>) => Promise<void>;
    onClearFilters: () => Promise<void>;
}

// ============================================================================
// AGENT TRANSFER HISTORY COMPONENT
// ============================================================================

const AgentTransferHistory: React.FC<AgentTransferHistoryProps> = ({
    isOpen,
    transferHistoryData = MOCK_TRANSFER_HISTORY,
    isTransferHistoryLoading = false,
    pagination = MOCK_PAGINATION,
    filters,
    enterpriseUsers = MOCK_ENTERPRISE_USERS,
    onClose,
    onFetchTransferHistory,
    onLoadMore,
    onApplyFilters,
    onClearFilters,
}) => {
    
    // Local filter state for UI (synced with parent filters)
    const [localEventType, setLocalEventType] = useState<string>('all');
    const [localAgentId, setLocalAgentId] = useState<string>('');
    const [localStartDate, setLocalStartDate] = useState<string>('');
    const [localEndDate, setLocalEndDate] = useState<string>('');
    const [isFilterExpanded, setIsFilterExpanded] = useState<boolean>(false);

    // Sync local state with parent filters when they change
    useEffect(() => {
        setLocalEventType(filters?.eventType || 'all');
        setLocalAgentId(filters?.agentId || '');
        setLocalStartDate(filters?.startDate || '');
        setLocalEndDate(filters?.endDate || '');
    }, [filters]);

    // Handle apply filters
    const handleApplyFilters = () => {
        onApplyFilters?.({
            eventType: localEventType === 'all' ? null : localEventType,
            agentId: localAgentId.trim() || null,
            startDate: localStartDate || null,
            endDate: localEndDate || null
        });
    };

    // Handle clear filters
    const handleClearFilters = () => {
        setLocalEventType('all');
        setLocalAgentId('');
        setLocalStartDate('');
        setLocalEndDate('');
        onClearFilters?.();
    };

    // Check if any filters are active
    const hasActiveFilters = localEventType !== 'all' || localAgentId.trim() !== '' || localStartDate !== '' || localEndDate !== '';

    // Calculate total events across all sessions
    const totalEvents = transferHistoryData.reduce((sum, session) => {
        const filteredEvents = session.sessionStatusHistory.filter(s => s.event !== 'AGENT_REQUEST');
        return sum + filteredEvents.length;
    }, 0);

    // Export to CSV
    const exportToCSV = () => {
        const headers = ['Session ID', 'Session Date', 'Event Time', 'Event Type', 'Agent ID', 'Transferred To'];
        const rows: string[][] = [];

        transferHistoryData.forEach(session => {
            session.sessionStatusHistory
                .filter(status => status.event !== 'AGENT_REQUEST')
                .forEach(status => {
                    const transferredTo = status.event.startsWith('CHAT_INITIATE_TO_') 
                        ? status.event.replace('CHAT_INITIATE_TO_', '') 
                        : '-';
                    
                    rows.push([
                        session.sessionId,
                        formatTimestamp(session.createdOn),
                        formatTimestamp(status.request_time),
                        status.event,
                        status.agent_id,
                        transferredTo
                    ]);
                });
        });

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `transfer-history-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    };

    // Export to PDF (Actual PDF Format)
    const exportToPDF = async () => {
        // Dynamically import jsPDF and autoTable
        const { default: jsPDF } = await import('jspdf');
        const autoTable = (await import('jspdf-autotable')).default;

        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const primaryColor = [0, 100, 137]; // #006489 in RGB
        const accentColor = [76, 175, 80]; // Green for success
        const rejectColor = [244, 67, 54]; // Red for reject

        // ============ HEADER SECTION ============
        // Title with gradient-like effect using rectangles
        doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.rect(0, 0, pageWidth, 35, 'F');
        
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text('Agent Transfer History', pageWidth / 2, 15, { align: 'center' });
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Generated on ${new Date().toLocaleString()}`, pageWidth / 2, 25, { align: 'center' });

        // ============ SUMMARY STATS ============
        let yPosition = 45;
        
        // Stats boxes
        const statsData = [
            { label: 'Total Sessions', value: String(pagination?.totalSessions || 0) },
            { label: 'Total Events', value: String(totalEvents) },
            { label: 'Date Range', value: formatTimestamp(new Date()) }
        ];

        doc.setFillColor(245, 247, 250);
        doc.rect(14, yPosition - 5, pageWidth - 28, 25, 'F');
        
        doc.setTextColor(100, 100, 100);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        
        const statSpacing = (pageWidth - 28) / 3;
        statsData.forEach((stat, index) => {
            const xPos = 14 + (statSpacing * index) + (statSpacing / 2);
            doc.text(stat.label, xPos, yPosition + 3, { align: 'center' });
            doc.setFontSize(12);
            doc.setTextColor(0, 0, 0);
            doc.text(stat.value, xPos, yPosition + 11, { align: 'center' });
            doc.setFontSize(9);
            doc.setTextColor(100, 100, 100);
        });

        yPosition += 35;

        // ============ SESSION DETAILS TABLE ============
        transferHistoryData.forEach((session, sessionIndex) => {
            const filteredEvents = session.sessionStatusHistory.filter(s => s.event !== 'AGENT_REQUEST');
            
            // Check if we need a new page
            if (yPosition > pageHeight - 60) {
                doc.addPage();
                yPosition = 20;
            }

            // Session header
            doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.rect(14, yPosition, pageWidth - 28, 8, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.text(`Session ${sessionIndex + 1}: ${session.sessionId}`, 16, yPosition + 5.5);
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(8);
            doc.text(`Created: ${formatTimestamp(session.createdOn)} | Events: ${filteredEvents.length}`, pageWidth - 16, yPosition + 5.5, { align: 'right' });

            yPosition += 10;

            // Events table
            const tableData = filteredEvents.map(status => {
                const eventType = status.event;
                const agentName = enterpriseUsers.find(u => u._id === status.agent_id)?.name || status.agent_id;
                const transferredTo = eventType.startsWith('CHAT_INITIATE_TO_') 
                    ? (enterpriseUsers.find(u => u._id === eventType.replace('CHAT_INITIATE_TO_', ''))?.name || eventType.replace('CHAT_INITIATE_TO_', ''))
                    : '-';

                return [
                    formatTimestamp(status.request_time),
                    eventType.replace('CHAT_INITIATE_TO_', 'TRANSFER → ').replace(/_/g, ' '),
                    agentName,
                    transferredTo
                ];
            });

            autoTable(doc, {
                startY: yPosition,
                head: [['Time', 'Event Type', 'Agent', 'Transferred To']],
                body: tableData,
                theme: 'striped',
                headStyles: {
                    fillColor: [240, 240, 240],
                    textColor: [60, 60, 60],
                    fontStyle: 'bold',
                    fontSize: 9,
                },
                bodyStyles: {
                    fontSize: 8,
                    textColor: [40, 40, 40],
                },
                alternateRowStyles: {
                    fillColor: [250, 250, 250],
                },
                margin: { left: 14, right: 14 },
                didParseCell: function(data) {
                    // Color code event types
                    if (data.column.index === 1 && data.section === 'body') {
                        const eventText = String(data.cell.raw);
                        if (eventText.includes('ACCEPT') || eventText.includes('COMPLETE')) {
                            data.cell.styles.textColor = accentColor;
                        } else if (eventText.includes('REJECT')) {
                            data.cell.styles.textColor = rejectColor;
                        } else if (eventText.includes('TRANSFER')) {
                            data.cell.styles.textColor = primaryColor;
                        }
                    }
                },
            });

            yPosition = (doc as any).lastAutoTable.finalY + 8;
        });

        // ============ FOOTER ============
        const totalPages = (doc as any).internal.pages.length - 1;
        for (let i = 1; i <= totalPages; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(150, 150, 150);
            doc.text(
                `Page ${i} of ${totalPages}`,
                pageWidth / 2,
                pageHeight - 10,
                { align: 'center' }
            );
        }

        // ============ SAVE PDF ============
        doc.save(`agent-transfer-history-${new Date().toISOString().split('T')[0]}.pdf`);
    };

    // Handle export - downloads both formats
    const handleExport = () => {
        exportToCSV();
        setTimeout(() => exportToPDF(), 100); // Small delay to ensure both downloads trigger
    };

    // Helper function to safely parse dates
    const formatTimestamp = (timestamp: string | number | Date | undefined | null): string => {
        if (timestamp === undefined || timestamp === null || timestamp === '') return 'N/A';
        try {
            let date: Date;

            if (timestamp instanceof Date) {
                date = timestamp;
            } else if (typeof timestamp === 'number') {
                const asMs = timestamp > 1e12 ? timestamp : timestamp * 1000;
                date = new Date(asMs);
            } else if (/^\d+$/.test(timestamp)) {
                const numeric = Number(timestamp);
                const asMs = numeric > 1e12 ? numeric : numeric * 1000;
                date = new Date(asMs);
            } else {
                const parsed = new Date(timestamp);
                if (isNaN(parsed.getTime())) {
                    return String(timestamp) || 'Invalid Date';
                }
                date = parsed;
            }

            const dd = String(date.getDate()).padStart(2, '0');
            const mm = String(date.getMonth() + 1).padStart(2, '0');
            const yyyy = String(date.getFullYear());
            const hh = String(date.getHours()).padStart(2, '0');
            const min = String(date.getMinutes()).padStart(2, '0');
            const ss = String(date.getSeconds()).padStart(2, '0');
            return `${dd}-${mm}-${yyyy} ${hh}:${min}:${ss}`;
        } catch (error) {
            console.error('Error parsing timestamp:', timestamp, error);
            return String(timestamp) || 'Invalid Date';
        }
    };

    // Get event styling
    const getEventStyles = (eventType: string) => {
        switch (eventType) {
            case 'AGENT_ACCEPT':
                return {
                    bgClass: 'bg-green-50 dark:bg-green-950/30 border-green-400 dark:border-green-600',
                    iconBgClass: 'bg-green-500 dark:bg-green-600',
                    badgeClass: 'bg-green-200 dark:bg-green-900 text-green-700 dark:text-green-300',
                    icon: Check
                };
            case 'AGENT_REJECT':
                return {
                    bgClass: 'bg-red-50 dark:bg-red-950/30 border-red-400 dark:border-red-600',
                    iconBgClass: 'bg-red-500 dark:bg-red-600',
                    badgeClass: 'bg-red-200 dark:bg-red-900 text-red-700 dark:text-red-300',
                    icon: X
                };
            case 'AGENT_TAKE_CONTROL':
                return {
                    bgClass: 'bg-blue-50 dark:bg-blue-950/30 border-blue-400 dark:border-blue-600',
                    iconBgClass: 'bg-blue-500 dark:bg-blue-600',
                    badgeClass: 'bg-blue-200 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
                    icon: UserCheck
                };
            default: // CHAT_INITIATE_TO
                return {
                    bgClass: 'bg-purple-50 dark:bg-purple-950/30 border-purple-400 dark:border-purple-600',
                    iconBgClass: 'bg-purple-500 dark:bg-purple-600',
                    badgeClass: 'bg-purple-200 dark:bg-purple-900 text-purple-700 dark:text-purple-300',
                    icon: ArrowRightLeft
                };
        }
    };

    // Get event display name
    const getEventDisplayName = (eventType: string): string => {
        switch (eventType) {
            case 'AGENT_ACCEPT': return 'Accepted';
            case 'AGENT_REJECT': return 'Rejected';
            case 'AGENT_TAKE_CONTROL': return 'Take Control';
            default: 
                if (eventType.startsWith('CHAT_INITIATE_TO_')) return 'Transferred';
                return eventType.replace(/_/g, ' ');
        }
    };

    return (
        <Sheet
            open={isOpen}
            onOpenChange={(open) => {
                if (!open) onClose?.();
            }}
        >
            <SheetContent
                side="right"
                className="w-1/2 p-0 flex flex-col bg-white dark:bg-gray-950"
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                {/* Header */}
                <SheetHeader className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                                <History className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                            </div>
                            <div>
                                <SheetTitle className="text-gray-900 dark:text-gray-100">Transfer History</SheetTitle>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Agent conversation tracking</p>
                            </div>
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button
                                    disabled={transferHistoryData.length === 0}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <Download className="w-4 h-4" />
                                    <span className="text-sm">Export</span>
                                    <ChevronDown className="w-3 h-3 ml-1" />
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-40">
                                <DropdownMenuItem onClick={exportToPDF} className="cursor-pointer">
                                    <FileText className="w-4 h-4 mr-2" />
                                    Export as PDF
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={exportToCSV} className="cursor-pointer">
                                    <FileText className="w-4 h-4 mr-2" />
                                    Export as CSV
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </SheetHeader>

                {/* Summary Section - Visual Stats */}
                {pagination && transferHistoryData.length > 0 && (
                    <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 bg-primary-50/50 dark:bg-primary-950/20">
                        <div className="grid grid-cols-3 gap-3">
                            {/* Total Sessions */}
                            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-3 hover:shadow-sm transition-shadow">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                        <History className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <Badge variant="secondary" className="text-xs">
                                        Total
                                    </Badge>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-2xl text-gray-900 dark:text-gray-100">{pagination.totalSessions}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Sessions</p>
                                </div>
                            </div>

                            {/* Loaded Sessions with Progress */}
                            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-3 hover:shadow-sm transition-shadow">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <MessageSquare className="w-4 h-4 text-green-600 dark:text-green-400" />
                                    </div>
                                    <Badge variant="secondary" className="text-xs">
                                        {Math.round((transferHistoryData.length / pagination.totalSessions) * 100)}%
                                    </Badge>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-2xl text-gray-900 dark:text-gray-100">{transferHistoryData.length}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Loaded</p>
                                </div>
                                {/* Mini Progress Bar */}
                                <div className="mt-2 w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full bg-green-500 dark:bg-green-600 rounded-full transition-all duration-300"
                                        style={{ width: `${Math.min((transferHistoryData.length / pagination.totalSessions) * 100, 100)}%` }}
                                    />
                                </div>
                            </div>

                            {/* Current Page */}
                            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-3 hover:shadow-sm transition-shadow">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                        <FileText className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <Badge variant="secondary" className="text-xs">
                                        Page
                                    </Badge>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-2xl text-gray-900 dark:text-gray-100">{pagination.currentPage}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">of {pagination.totalPages}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Filter Section */}
                <div className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
                    <button
                        onClick={() => setIsFilterExpanded(!isFilterExpanded)}
                        className="w-full px-6 py-3 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <Filter className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">
                                Filter History
                            </span>
                            {hasActiveFilters && (
                                <Badge className="bg-primary-600 dark:bg-primary-700 text-white">
                                    Active
                                </Badge>
                            )}
                        </div>
                        {isFilterExpanded ? (
                            <ChevronUp className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        ) : (
                            <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        )}
                    </button>

                    {isFilterExpanded && (
                        <div className="px-6 pb-4 space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs text-gray-700 dark:text-gray-300 mb-1.5">
                                        Event Type
                                    </label>
                                    <select
                                        value={localEventType}
                                        onChange={(e) => setLocalEventType(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    >
                                        <option value="all">All Events</option>
                                        <option value="AGENT_ACCEPT">Agent Accept</option>
                                        <option value="AGENT_REJECT">Agent Reject</option>
                                        <option value="AGENT_TAKE_CONTROL">Agent Take Control</option>
                                        <option value="CHAT_INITIATE_TO">Agent Transfers</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs text-gray-700 dark:text-gray-300 mb-1.5">
                                        Agent
                                    </label>
                                    <select
                                        value={localAgentId}
                                        onChange={(e) => setLocalAgentId(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    >
                                        <option value="">All Agents</option>
                                        {enterpriseUsers.map((user: any) => (
                                            <option key={user._id} value={user._id}>
                                                {user._id.split('@')[0]}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs text-gray-700 dark:text-gray-300 mb-1.5">
                                        Start Date
                                    </label>
                                    <input
                                        type="date"
                                        value={localStartDate}
                                        onChange={(e) => setLocalStartDate(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-700 dark:text-gray-300 mb-1.5">
                                        End Date
                                    </label>
                                    <input
                                        type="date"
                                        value={localEndDate}
                                        onChange={(e) => setLocalEndDate(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button
                                    onClick={handleApplyFilters}
                                    className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
                                >
                                    <Filter className="w-4 h-4" />
                                    Apply Filters
                                </button>
                                {hasActiveFilters && (
                                    <button
                                        onClick={handleClearFilters}
                                        className="px-4 py-2 border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm transition-colors"
                                    >
                                        Clear
                                    </button>
                                )}
                            </div>

                            {hasActiveFilters && (
                                <div className="pt-2 border-t border-gray-200 dark:border-gray-800">
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">Active Filters:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {localEventType !== 'all' && (
                                            <Badge variant="secondary" className="bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                                                {localEventType === 'CHAT_INITIATE_TO' ? 'Transfers' : localEventType.replace('AGENT_', '').replace(/_/g, ' ')}
                                            </Badge>
                                        )}
                                        {localAgentId && (
                                            <Badge variant="secondary" className="bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                                                {localAgentId.split('@')[0]}
                                            </Badge>
                                        )}
                                        {localStartDate && (
                                            <Badge variant="secondary" className="bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                                                From: {localStartDate}
                                            </Badge>
                                        )}
                                        {localEndDate && (
                                            <Badge variant="secondary" className="bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                                                To: {localEndDate}
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Content */}
                <ScrollArea className="flex-1 px-6">
                    {isTransferHistoryLoading && transferHistoryData.length === 0 ? (
                        <div className="py-12 flex flex-col items-center justify-center">
                            <Loader2 className="w-12 h-12 text-primary-600 dark:text-primary-400 animate-spin mb-4" />
                            <p className="text-gray-600 dark:text-gray-400">Loading transfer history...</p>
                        </div>
                    ) : transferHistoryData.length === 0 ? (
                        <div className="py-12 flex flex-col items-center justify-center text-center">
                            <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                                <FileText className="w-10 h-10 text-gray-400 dark:text-gray-600" />
                            </div>
                            <p className="text-gray-900 dark:text-gray-100 mb-2">No transfer history found</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                                This conversation has no recorded transfer events matching your current filters.
                            </p>
                        </div>
                    ) : (
                        <div className="py-6 space-y-6">
                            {transferHistoryData.map((session, sessionIndex) => {
                                const filteredEvents = session.sessionStatusHistory.filter((status: any) => status.event !== 'AGENT_REQUEST');
                                
                                return (
                                    <div key={`${session.sessionId}-${sessionIndex}`} className="space-y-3">
                                        {/* Session Header - Sticky */}
                                        <div className="sticky top-0 z-10 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="flex items-center gap-3 min-w-0 flex-1">
                                                    <div className="w-10 h-10 rounded-lg bg-[var(--color-primary)]/10 dark:bg-[var(--color-primary)]/20 flex items-center justify-center flex-shrink-0">
                                                        <MessageSquare className="w-5 h-5 text-[var(--color-primary)]" />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <h4 className="text-gray-900 dark:text-gray-100 truncate">
                                                            Session {sessionIndex + 1}
                                                        </h4>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                                            {filteredEvents.length} events • ID: {String(session.sessionId).slice(-8)}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 flex-shrink-0">
                                                    <Clock className="w-3.5 h-3.5" />
                                                    <span className="whitespace-nowrap">
                                                        {formatTimestamp(
                                                            session.createdOn instanceof Date 
                                                                ? session.createdOn.getTime() 
                                                                : session.createdOn
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Timeline Events */}
                                        {filteredEvents.length === 0 ? (
                                            <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm">
                                                No transfer events in this session
                                            </div>
                                        ) : (
                                            <div className="relative ml-5 space-y-4">
                                                {/* Timeline Line */}
                                                <div className="absolute left-4 top-8 bottom-8 w-0.5 bg-gradient-to-b from-gray-300 via-gray-200 to-gray-300 dark:from-gray-700 dark:via-gray-800 dark:to-gray-700"></div>

                                                {filteredEvents.map((status: any, index: number) => {
                                                    const styles = getEventStyles(status.event.startsWith('CHAT_INITIATE_TO_') ? 'CHAT_INITIATE_TO' : status.event);
                                                    const Icon = styles.icon;

                                                    return (
                                                        <div key={`${session.sessionId}_${status.agent_id}_${index}`} className="relative flex items-start gap-4">
                                                            {/* Timeline Icon */}
                                                            <div className={`relative z-10 w-8 h-8 rounded-full ${styles.iconBgClass} flex items-center justify-center flex-shrink-0 shadow-md`}>
                                                                <Icon className="w-4 h-4 text-white" />
                                                            </div>

                                                            {/* Event Card */}
                                                            <Card className={`flex-1 border-l-4 shadow-sm hover:shadow-md transition-shadow ${styles.bgClass}`}>
                                                                <CardContent className="p-4">
                                                                    <div className="flex items-start justify-between gap-3 mb-2">
                                                                        <Badge className={styles.badgeClass}>
                                                                            {getEventDisplayName(status.event)}
                                                                        </Badge>
                                                                        <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                                                                            <Clock className="w-3 h-3" />
                                                                            {formatTimestamp(status.request_time)}
                                                                        </div>
                                                                    </div>

                                                                    <div className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                                        {status.event.startsWith('CHAT_INITIATE_TO_') ? (
                                                                            <>
                                                                                <div className="flex items-center gap-2">
                                                                                    <span className="text-gray-500 dark:text-gray-400">From:</span>
                                                                                    <span className="text-gray-900 dark:text-gray-100">{status.agent_id}</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2">
                                                                                    <span className="text-gray-500 dark:text-gray-400">To:</span>
                                                                                    <span className="text-gray-900 dark:text-gray-100">{status.event.replace('CHAT_INITIATE_TO_', '')}</span>
                                                                                </div>
                                                                            </>
                                                                        ) : (
                                                                            <div className="flex items-center gap-2">
                                                                                <span className="text-gray-500 dark:text-gray-400">Agent:</span>
                                                                                <span className="text-gray-900 dark:text-gray-100">{status.agent_id}</span>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </CardContent>
                                                            </Card>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            {/* Load More Button */}
                            {pagination && pagination.hasMore && !isTransferHistoryLoading && (
                                <div className="text-center py-6">
                                    <button
                                        onClick={onLoadMore}
                                        className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors flex items-center gap-2 mx-auto shadow-md"
                                    >
                                        <History className="w-4 h-4" />
                                        Load More ({pagination.totalSessions - transferHistoryData.length} remaining)
                                    </button>
                                </div>
                            )}

                            {/* Loading More Indicator */}
                            {isTransferHistoryLoading && transferHistoryData.length > 0 && (
                                <div className="text-center py-6">
                                    <Loader2 className="w-8 h-8 text-primary-600 dark:text-primary-400 animate-spin mx-auto mb-3" />
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Loading more sessions...</p>
                                </div>
                            )}

                            {/* All Loaded Indicator */}
                            {pagination && !pagination.hasMore && transferHistoryData.length > 0 && (
                                <div className="text-center py-6 text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-600"></div>
                                    All {pagination.totalSessions} sessions loaded
                                    <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-600"></div>
                                </div>
                            )}
                        </div>
                    )}
                </ScrollArea>
            </SheetContent>
        </Sheet>
    );
};

export default AgentTransferHistory;
