/*
 * (C) Copyright 2010-2026 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 * These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

"use client";
import React, { useState, useMemo } from 'react';
import { Button } from '../ui/button';
import { Plus, Filter, LoaderCircle } from 'lucide-react';
import { InternalConsultationSearchBar } from './InternalConsultationSearchBar';
import { InternalConsultationSessionGroup } from './InternalConsultationSessionGroup';
import { InternalConsultationSessionItem } from './InternalConsultationSessionItem';
import { differenceInCalendarDays, differenceInMonths, format } from 'date-fns';
import { cn } from '../ui/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

interface InternalConsultationSession {
  sessionId: string;
  personaId: string;
  personaName: string;
  personaType?: string;
  consumerId: string;
  lastMessage?: string;
  lastMessageRole?: string;
  lastMessageDate?: Date;
  createdOn: Date;
  closedOn?: Date;
  messageCount: number;
  status?: 'active' | 'closed';
}

interface InternalConsultationSidebarProps {
  sessions: InternalConsultationSession[];
  activeSession: InternalConsultationSession | null;
  selectedSessionId: string | null;
  onSessionSelect: (session: InternalConsultationSession) => void;
  onNewConsultation?: () => void;
  onLoadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  totalCount?: number;
  className?: string;
}

type FilterType = 'all' | 'active' | 'closed';

export const InternalConsultationSidebar: React.FC<InternalConsultationSidebarProps> = ({
  sessions,
  activeSession,
  selectedSessionId,
  onSessionSelect,
  onNewConsultation,
  onLoadMore,
  hasMore = false,
  isLoadingMore = false,
  totalCount = 0,
  className,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  // Combine active session with history sessions
  const allSessions = useMemo(() => {
    const combined = [...sessions];
    if (activeSession && !sessions.find(s => s.sessionId === activeSession.sessionId)) {
      combined.unshift(activeSession);
    }
    return combined;
  }, [sessions, activeSession]);

  // Filter sessions
  const filteredSessions = useMemo(() => {
    let filtered = allSessions;

    // Apply status filter
    if (filter === 'active') {
      filtered = filtered.filter(s => s.status === 'active');
    } else if (filter === 'closed') {
      filtered = filtered.filter(s => s.status === 'closed');
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(s =>
        s.personaName.toLowerCase().includes(query) ||
        s.personaType?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [allSessions, filter, searchQuery]);

  // Group sessions by time
  const groupedSessions = useMemo(() => {
    const now = new Date();
    const groups: { [key: string]: InternalConsultationSession[] } = {
      today: [],
      yesterday: [],
      previous7Days: [],
      previous30Days: [],
      older: {},
    };

    filteredSessions.forEach(session => {
      const daysDiff = differenceInCalendarDays(now, session.createdOn);

      if (daysDiff === 0) {
        groups.today.push(session);
      } else if (daysDiff === 1) {
        groups.yesterday.push(session);
      } else if (daysDiff < 7) {
        groups.previous7Days.push(session);
      } else if (daysDiff < 30) {
        groups.previous30Days.push(session);
      } else {
        // Group by month
        const monthKey = format(session.createdOn, 'MMMM yyyy');
        if (!groups.older[monthKey]) {
          groups.older[monthKey] = [];
        }
        groups.older[monthKey].push(session);
      }
    });

    return groups;
  }, [filteredSessions]);

  const getFilterLabel = () => {
    switch (filter) {
      case 'active': return 'Active Only';
      case 'closed': return 'Closed Only';
      default: return 'All Sessions';
    }
  };

  return (
    <div className={cn("flex flex-col h-full bg-background border-r", className)}>
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b space-y-3">
        {/* New Consultation Button */}
        {onNewConsultation && (
          <Button
            onClick={onNewConsultation}
            className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white"
            size="sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Consultation
          </Button>
        )}

        {/* Search and Filter */}
        <div className="flex gap-2">
          <InternalConsultationSearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            className="flex-1"
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="flex-shrink-0">
                <Filter className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setFilter('all')}>
                All Sessions
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilter('active')}>
                Active Only
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilter('closed')}>
                Closed Only
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Filter indicator */}
        {filter !== 'all' && (
          <div className="text-xs text-brand-neutral">
            Showing: <span className="font-medium">{getFilterLabel()}</span>
          </div>
        )}
      </div>

      {/* Sessions List */}
      <div className="flex-1 overflow-y-auto scrollbar-extra-thin p-4">
        {filteredSessions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-brand-neutral text-sm">
              {searchQuery ? 'No sessions found' : 'No consultation sessions yet'}
            </p>
          </div>
        ) : (
          <>
            {/* Today */}
            {groupedSessions.today.length > 0 && (
              <InternalConsultationSessionGroup
                title="Today"
                count={groupedSessions.today.length}
                defaultExpanded={true}
              >
                {groupedSessions.today.map(session => (
                  <InternalConsultationSessionItem
                    key={session.sessionId}
                    session={session}
                    isSelected={selectedSessionId === session.sessionId}
                    onClick={() => onSessionSelect(session)}
                  />
                ))}
              </InternalConsultationSessionGroup>
            )}

            {/* Yesterday */}
            {groupedSessions.yesterday.length > 0 && (
              <InternalConsultationSessionGroup
                title="Yesterday"
                count={groupedSessions.yesterday.length}
                defaultExpanded={true}
              >
                {groupedSessions.yesterday.map(session => (
                  <InternalConsultationSessionItem
                    key={session.sessionId}
                    session={session}
                    isSelected={selectedSessionId === session.sessionId}
                    onClick={() => onSessionSelect(session)}
                  />
                ))}
              </InternalConsultationSessionGroup>
            )}

            {/* Previous 7 Days */}
            {groupedSessions.previous7Days.length > 0 && (
              <InternalConsultationSessionGroup
                title="Previous 7 Days"
                count={groupedSessions.previous7Days.length}
                defaultExpanded={true}
              >
                {groupedSessions.previous7Days.map(session => (
                  <InternalConsultationSessionItem
                    key={session.sessionId}
                    session={session}
                    isSelected={selectedSessionId === session.sessionId}
                    onClick={() => onSessionSelect(session)}
                  />
                ))}
              </InternalConsultationSessionGroup>
            )}

            {/* Previous 30 Days */}
            {groupedSessions.previous30Days.length > 0 && (
              <InternalConsultationSessionGroup
                title="Previous 30 Days"
                count={groupedSessions.previous30Days.length}
                defaultExpanded={false}
              >
                {groupedSessions.previous30Days.map(session => (
                  <InternalConsultationSessionItem
                    key={session.sessionId}
                    session={session}
                    isSelected={selectedSessionId === session.sessionId}
                    onClick={() => onSessionSelect(session)}
                  />
                ))}
              </InternalConsultationSessionGroup>
            )}

            {/* Older (by month) */}
            {Object.keys(groupedSessions.older).length > 0 && (
              <>
                {Object.entries(groupedSessions.older).map(([monthKey, sessions]) => (
                  <InternalConsultationSessionGroup
                    key={monthKey}
                    title={monthKey}
                    count={sessions.length}
                    defaultExpanded={false}
                  >
                    {sessions.map(session => (
                      <InternalConsultationSessionItem
                        key={session.sessionId}
                        session={session}
                        isSelected={selectedSessionId === session.sessionId}
                        onClick={() => onSessionSelect(session)}
                      />
                    ))}
                  </InternalConsultationSessionGroup>
                ))}
              </>
            )}

            {/* Load More Button */}
            {hasMore && onLoadMore && (
              <div className="flex justify-center pt-4">
                <Button
                  variant="outline"
                  onClick={onLoadMore}
                  disabled={isLoadingMore}
                  size="sm"
                >
                  {isLoadingMore ? (
                    <>
                      <LoaderCircle className="w-4 h-4 mr-2 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    'Load More'
                  )}
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      {totalCount > 0 && (
        <div className="flex-shrink-0 px-4 py-3 border-t">
          <p className="text-xs text-brand-neutral text-center">
            {filteredSessions.length} of {totalCount} session{totalCount === 1 ? '' : 's'}
          </p>
        </div>
      )}
    </div>
  );
};