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
import React, { useState, useEffect, useCallback, useContext } from 'react';
import { EnterpriseContext } from './Auth';
import Loading from './Loading';
import { InternalConsultationLayout } from './e2e/InternalConsultationLayout';
import { InternalConsultationSidebar } from './e2e/InternalConsultationSidebar';
import { InternalConsultationEmptyState } from './e2e/InternalConsultationEmptyState';
import { InternalChatContent } from './e2e/InternalChatContent';
import { InternalConsultationChatHeader } from './e2e/InternalConsultationChatHeader';
import { InternalConsultationSessionView } from './e2e/InternalConsultationSessionView';
import { useInternalPersonaContext } from '../contexts/InternalPersonaContext';
import { useInternalConsultationContext } from '../contexts/InternalConsultationContext';
import { cn } from './ui/utils';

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

interface ChatMessageSession {
  messageId: string;
  role: string;
  content: string;
  content_type: string;
  created_on: string;
}

interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const InternalConsultationHistory: React.FC = () => {
  const { enterprise } = useContext(EnterpriseContext);
  const internalPersonaContext = useInternalPersonaContext();
  const internalConsultation = useInternalConsultationContext();
  const [isLoading, setIsLoading] = useState(true);
  const [sessions, setSessions] = useState<InternalConsultationSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<InternalConsultationSession | null>(null);
  const [sessionMessages, setSessionMessages] = useState<ChatMessageSession[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [pagination, setPagination] = useState<PaginationInfo>({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [viewMode, setViewMode] = useState<'active' | 'history' | null>(null);

  // Mock personas for demo
  const mockPersonas = React.useMemo(() => [
    {
      _id: 'persona-1',
      name: 'Legal Advisor AI',
      type: 'internal',
      subType: 'legal',
      description: 'Expert assistance with legal documents, contracts, and compliance matters',
    },
    {
      _id: 'persona-2',
      name: 'Technical Support AI',
      type: 'internal',
      subType: 'technical',
      description: 'Technical troubleshooting and deployment assistance for your projects',
    },
    {
      _id: 'persona-3',
      name: 'HR Policy Assistant',
      type: 'internal',
      subType: 'hr',
      description: 'Human resources guidance on policies, benefits, and employee relations',
    },
    {
      _id: 'persona-4',
      name: 'Marketing Strategy AI',
      type: 'internal',
      subType: 'marketing',
      description: 'Marketing insights, campaign strategies, and analytics support',
    },
    {
      _id: 'persona-5',
      name: 'Finance Advisor AI',
      type: 'internal',
      subType: 'default',
      description: 'Financial planning, budgeting, and expense management guidance',
    },
    {
      _id: 'persona-6',
      name: 'Customer Success AI',
      type: 'internal',
      subType: 'default',
      description: 'Customer relationship management and success strategies',
    },
  ], []);

  // Fetch sessions
  const fetchSessions = useCallback(async (page: number = 1, append: boolean = false) => {
    if (!enterprise?.id) return;

    const limit = 20;

    try {
      if (append) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
      }

      // Mock data for demo purposes
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate API delay

      // Generate mock sessions
      const mockSessions: InternalConsultationSession[] = [
        {
          sessionId: 'session-1',
          personaId: 'persona-1',
          personaName: 'Legal Advisor AI',
          personaType: 'internal',
          consumerId: 'consumer-1',
          lastMessage: 'Can you help me review this contract?',
          lastMessageRole: 'user',
          lastMessageDate: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          createdOn: new Date(Date.now() - 3 * 60 * 60 * 1000),
          closedOn: new Date(Date.now() - 1 * 60 * 60 * 1000),
          messageCount: 12,
          status: 'closed',
        },
        {
          sessionId: 'session-2',
          personaId: 'persona-2',
          personaName: 'Technical Support AI',
          personaType: 'internal',
          consumerId: 'consumer-2',
          lastMessage: 'The deployment was successful!',
          lastMessageRole: 'assistant',
          lastMessageDate: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
          createdOn: new Date(Date.now() - 6 * 60 * 60 * 1000),
          closedOn: new Date(Date.now() - 4 * 60 * 60 * 1000),
          messageCount: 8,
          status: 'closed',
        },
        {
          sessionId: 'session-3',
          personaId: 'persona-3',
          personaName: 'HR Policy Assistant',
          personaType: 'internal',
          consumerId: 'consumer-3',
          lastMessage: 'What is the leave policy for new employees?',
          lastMessageRole: 'user',
          lastMessageDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
          createdOn: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 - 30 * 60 * 1000),
          closedOn: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 15 * 60 * 1000),
          messageCount: 6,
          status: 'closed',
        },
        {
          sessionId: 'session-4',
          personaId: 'persona-1',
          personaName: 'Legal Advisor AI',
          personaType: 'internal',
          consumerId: 'consumer-4',
          lastMessage: 'Thanks for the clarification on the NDA terms.',
          lastMessageRole: 'user',
          lastMessageDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
          createdOn: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 - 1 * 60 * 60 * 1000),
          closedOn: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000),
          messageCount: 15,
          status: 'closed',
        },
        {
          sessionId: 'session-5',
          personaId: 'persona-4',
          personaName: 'Marketing Strategy AI',
          personaType: 'internal',
          consumerId: 'consumer-5',
          lastMessage: 'Here are the campaign analytics you requested.',
          lastMessageRole: 'assistant',
          lastMessageDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
          createdOn: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 - 2 * 60 * 60 * 1000),
          closedOn: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 1 * 60 * 60 * 1000),
          messageCount: 20,
          status: 'closed',
        },
      ];

      if (append) {
        setSessions(prev => [...prev, ...mockSessions]);
      } else {
        setSessions(mockSessions);
      }

      setPagination({
        page,
        limit,
        total: mockSessions.length,
        totalPages: 1,
      });
    } catch (error) {
      console.error('Error fetching sessions:', error);
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }, [enterprise?.id]);

  // Fetch messages for selected session
  const fetchSessionMessages = useCallback(async (sessionId: string) => {
    if (!enterprise?.id) return;

    setIsLoadingMessages(true);
    setSessionMessages([]);

    try {
      // Mock data for demo purposes
      await new Promise(resolve => setTimeout(resolve, 600)); // Simulate API delay

      // Generate mock messages based on sessionId
      const mockMessages: ChatMessageSession[] = [
        {
          messageId: `${sessionId}-msg-1`,
          role: 'user',
          content: 'Hello! I need some assistance with our project.',
          content_type: 'text',
          created_on: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        },
        {
          messageId: `${sessionId}-msg-2`,
          role: 'assistant',
          content: 'Hello! I\'d be happy to help you with your project. Could you please provide more details about what you need assistance with?',
          content_type: 'text',
          created_on: new Date(Date.now() - 29 * 60 * 1000).toISOString(),
        },
        {
          messageId: `${sessionId}-msg-3`,
          role: 'user',
          content: 'I\'m working on the deployment process and I\'m encountering some issues with the configuration.',
          content_type: 'text',
          created_on: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
        },
        {
          messageId: `${sessionId}-msg-4`,
          role: 'assistant',
          content: 'I can help you with that. What specific configuration issues are you facing? Are you seeing any error messages?',
          content_type: 'text',
          created_on: new Date(Date.now() - 24 * 60 * 1000).toISOString(),
        },
        {
          messageId: `${sessionId}-msg-5`,
          role: 'user',
          content: 'The environment variables don\'t seem to be loading properly in the production environment.',
          content_type: 'text',
          created_on: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
        },
        {
          messageId: `${sessionId}-msg-6`,
          role: 'assistant',
          content: 'This is a common issue. Let me guide you through the steps to properly configure environment variables:\n\n1. Check your .env file location\n2. Verify the variable names match exactly\n3. Ensure proper escaping of special characters\n4. Restart your application after making changes\n\nWould you like me to walk you through each step?',
          content_type: 'text',
          created_on: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
        },
        {
          messageId: `${sessionId}-msg-7`,
          role: 'user',
          content: 'Yes, that would be great! Let\'s start with step 1.',
          content_type: 'text',
          created_on: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        },
        {
          messageId: `${sessionId}-msg-8`,
          role: 'assistant',
          content: 'Perfect! For step 1, your .env file should be located in the root directory of your project. Make sure it\'s not inside any subdirectories. Can you confirm the location of your .env file?',
          content_type: 'text',
          created_on: new Date(Date.now() - 14 * 60 * 1000).toISOString(),
        },
      ];

      setSessionMessages(mockMessages);
    } catch (error) {
      console.error('Error fetching session messages:', error);
      setSessionMessages([]);
    } finally {
      setIsLoadingMessages(false);
    }
  }, [enterprise?.id]);

  // Load sessions on mount
  useEffect(() => {
    fetchSessions(1, false);
  }, [fetchSessions]);

  // Mobile view resize handler
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-set viewMode to 'active' when persona is selected and consultation starts
  useEffect(() => {
    if (internalPersonaContext.selectedPersona && internalConsultation.activeConsultation) {
      setViewMode('active');
      setSelectedSession(null);
    } else if (!internalConsultation.activeConsultation && viewMode === 'active') {
      setViewMode(null);
      setSelectedSession(null);
      fetchSessions(1, false);
    }
  }, [internalPersonaContext.selectedPersona, internalConsultation.activeConsultation, viewMode, fetchSessions]);

  // Create active session object from consultation context
  const activeSession: InternalConsultationSession | null = React.useMemo(() => {
    if (!internalConsultation.activeConsultation || !internalPersonaContext.selectedPersona) {
      return null;
    }

    const chatMessages = internalConsultation.chatMessages || [];
    const lastMessage = chatMessages.length > 0 ? chatMessages.at(-1) : null;

    let lastMessageText: string | undefined;
    if (lastMessage) {
      if (typeof lastMessage.text === 'string') {
        lastMessageText = lastMessage.text;
      } else if (typeof lastMessage.text === 'object') {
        lastMessageText = JSON.stringify(lastMessage.text);
      }
    }

    return {
      sessionId: internalConsultation.chatSessionId || `active-${internalConsultation.activeConsultation.id}`,
      personaId: internalPersonaContext.selectedPersona._id,
      personaName: internalPersonaContext.selectedPersona.name,
      personaType: internalPersonaContext.selectedPersona.type,
      consumerId: internalConsultation.consumerId || '',
      lastMessage: lastMessageText || internalConsultation.activeConsultation.contextMessage,
      lastMessageRole: lastMessage?.from || 'agent',
      lastMessageDate: new Date(),
      createdOn: internalConsultation.activeConsultation.createdAt || new Date(),
      messageCount: chatMessages.length,
      status: 'active' as const,
    };
  }, [
    internalConsultation.activeConsultation,
    internalConsultation.chatSessionId,
    internalConsultation.consumerId,
    internalConsultation.chatMessages,
    internalPersonaContext.selectedPersona,
  ]);

  // Handle session selection
  const handleSessionSelect = (session: InternalConsultationSession) => {
    if (session.status === 'active') {
      setViewMode('active');
      setSelectedSession(null);
      setSessionMessages([]);
    } else {
      setViewMode('history');
      setSelectedSession(session);
      fetchSessionMessages(session.sessionId);
    }
  };

  // Handle load more
  const handleLoadMore = () => {
    if (pagination.page < pagination.totalPages && !isLoadingMore) {
      fetchSessions(pagination.page + 1, true);
    }
  };

  // Handle persona selection from empty state
  const handlePersonaSelect = (persona: any) => {
    // Set the selected persona in context (this should trigger the consultation flow)
    if (internalPersonaContext.setSelectedPersona) {
      internalPersonaContext.setSelectedPersona(persona);
      
      // Start a consultation with a default context message
      if (internalConsultation.startConsultation) {
        internalConsultation.startConsultation({
          id: `consultation-${Date.now()}`,
          contextMessage: `Starting consultation with ${persona.name}. How can I assist you today?`,
          createdAt: new Date(),
        });
      }
      
      setViewMode('active');
    }
  };

  if (isLoading && sessions.length === 0) {
    return <Loading />;
  }

  return (
    <div className="h-full bg-background">
      <InternalConsultationLayout
        isMobile={isMobile}
        sidebar={
          <InternalConsultationSidebar
            sessions={sessions}
            activeSession={activeSession}
            selectedSessionId={viewMode === 'active' ? activeSession?.sessionId || null : selectedSession?.sessionId || null}
            onSessionSelect={handleSessionSelect}
            onLoadMore={handleLoadMore}
            hasMore={pagination.page < pagination.totalPages}
            isLoadingMore={isLoadingMore}
            totalCount={pagination.total}
          />
        }
        main={
          <>
            {/* Active Consultation View */}
            {viewMode === 'active' && activeSession && internalPersonaContext.selectedPersona && (
              <div className="flex flex-col h-full">
                <InternalConsultationChatHeader
                  personaName={activeSession.personaName}
                  personaType={activeSession.personaType}
                  status="active"
                  messageCount={activeSession.messageCount}
                  onClose={() => {
                    internalConsultation.closeConsultation();
                    setViewMode(null);
                  }}
                />
                <div className="flex-1 overflow-hidden">
                  <InternalChatContent
                    persona={internalPersonaContext.selectedPersona}
                    contextMessage={internalConsultation.activeConsultation?.contextMessage}
                    messages={internalConsultation.messages}
                    onClose={() => {
                      internalConsultation.closeConsultation();
                      setViewMode(null);
                    }}
                    onSendMessage={internalConsultation.sendMessage}
                    onMessageClick={(messageContent) => {
                      console.log('Message clicked:', messageContent);
                    }}
                  />
                </div>
              </div>
            )}

            {/* History Session View */}
            {viewMode === 'history' && selectedSession && (
              <InternalConsultationSessionView
                sessionId={selectedSession.sessionId}
                personaName={selectedSession.personaName}
                messages={sessionMessages}
                isLoading={isLoadingMessages}
              />
            )}

            {/* Empty State */}
            {viewMode === null && (
              <InternalConsultationEmptyState
                personas={mockPersonas}
                onPersonaSelect={handlePersonaSelect}
              />
            )}
          </>
        }
      />
    </div>
  );
};

export default InternalConsultationHistory;