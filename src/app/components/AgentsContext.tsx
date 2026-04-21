import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// FAQ interface for all agent types
export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

// Document interface for knowledge base agents
export interface UploadedDocument {
  id: number;
  name: string;
  size: string;
  type: string;
}

export interface Agent {
  id: string;
  name: string;
  type: 'manual' | 'menu' | 'websiteScraping' | 'knowledge' | 'other';
  description: string; // This maps to 'title' in creation forms
  status: 'active' | 'inactive' | 'training';
  createdAt: string;
  updatedAt: string;
  avatar?: string;
  personaType?: 'external' | 'internal'; // NEW: Indicates if this is an internal persona
  // Agent-specific data based on type - comprehensive fields from creation pages
  agentData?: {
    // Basic details (all types)
    name?: string;
    title?: string; // Agent title/description
    gender?: string;
    welcomeMessage?: string;
    image?: File | null;
    welcomeImage?: File | null;
    
    // Manual agent specific fields
    location?: string;
    companyDescription?: string;
    productFeatures?: string;
    agentTasks?: string;
    additionalInformation?: string;
    sessionTimeoutMessage?: string;
    
    // Website scraping agent specific fields
    industryCategory?: string;
    websiteSitemapUrl?: string;
    contactNumber?: string;
    contactEmail?: string;
    pathsToScrape?: string;
    scrapeConfigs?: string;
    
    // Knowledge base agent specific fields
    uploadedDocuments?: UploadedDocument[];
    
    // Common to multiple types
    startingPopupFAQs?: FAQ[];
    
    // Legacy fields (for backward compatibility)
    personality?: string;
    instructions?: string;
    knowledgeBase?: string[];
    menuStructure?: any[];
    popupMessages?: Array<{id: string; text: string}>;
    targetUrls?: string[];
    scrapingRules?: any[];
    knowledgeSources?: string[];
    trainingData?: any[];
  };
  
  // Analytics data
  analytics?: {
    totalConversations: number;
    totalMessages: number;
    avgResponseTime: number;
    satisfactionScore: number;
  };
}

interface AgentsContextType {
  agents: Agent[];
  addAgent: (agentData: Omit<Agent, 'id' | 'createdAt' | 'updatedAt'>) => Agent;
  updateAgent: (id: string, updates: Partial<Agent>) => void;
  removeAgent: (id: string) => void;
  getAgent: (id: string) => Agent | undefined;
  getAgentsByType: (type: Agent['type']) => Agent[];
  getActiveAgents: () => Agent[];
}

const AgentsContext = createContext<AgentsContextType | undefined>(undefined);

export const useAgents = () => {
  const context = useContext(AgentsContext);
  if (context === undefined) {
    throw new Error('useAgents must be used within an AgentsProvider');
  }
  return context;
};

interface AgentsProviderProps {
  children: ReactNode;
}

// Sample demo data for initial agents
const generateSampleAgents = (): Agent[] => [
  {
    id: 'agent-1',
    name: 'Customer Support Bot',
    type: 'manual',
    description: 'Handles general customer inquiries and support requests',
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
    agentData: {
      personality: 'Friendly and helpful',
      instructions: 'Always greet customers warmly and try to resolve their issues quickly.',
      knowledgeBase: ['FAQ', 'Product Catalog', 'Support Tickets']
    },
    analytics: {
      totalConversations: 1247,
      totalMessages: 8934,
      avgResponseTime: 1.2,
      satisfactionScore: 4.7
    }
  },
  {
    id: 'agent-2',
    name: 'Sales Assistant',
    type: 'menu',
    description: 'Guides customers through product selection and purchase process',
    status: 'active',
    createdAt: '2024-01-10T09:15:00Z',
    updatedAt: '2024-01-18T16:45:00Z',
    agentData: {
      menuStructure: [
        { id: '1', label: 'Product Information', action: 'show_products' },
        { id: '2', label: 'Pricing', action: 'show_pricing' },
        { id: '3', label: 'Contact Sales', action: 'contact_sales' }
      ]
    },
    analytics: {
      totalConversations: 856,
      totalMessages: 3421,
      avgResponseTime: 0.8,
      satisfactionScore: 4.5
    }
  },
  {
    id: 'agent-3',
    name: 'Product Knowledge Bot',
    type: 'websiteScraping',
    description: 'Answers product questions based on website content',
    status: 'training',
    createdAt: '2024-01-22T11:30:00Z',
    updatedAt: '2024-01-22T11:30:00Z',
    agentData: {
      targetUrls: ['https://example.com/products', 'https://example.com/docs'],
      scrapingRules: [
        { selector: '.product-info', type: 'text' },
        { selector: '.specifications', type: 'table' }
      ]
    },
    analytics: {
      totalConversations: 23,
      totalMessages: 67,
      avgResponseTime: 2.1,
      satisfactionScore: 4.2
    }
  },
  {
    id: 'agent-4',
    name: 'FAQ Assistant',
    type: 'knowledge',
    description: 'Comprehensive FAQ support with intelligent search capabilities',
    status: 'active',
    createdAt: '2024-01-12T14:20:00Z',
    updatedAt: '2024-01-19T10:15:00Z',
    agentData: {
      knowledgeSources: ['Knowledge Base', 'Help Center', 'User Manual'],
      trainingData: ['faq_dataset.json', 'help_articles.json']
    },
    analytics: {
      totalConversations: 1534,
      totalMessages: 4892,
      avgResponseTime: 0.6,
      satisfactionScore: 4.8
    }
  },
  {
    id: 'agent-5',
    name: 'Order Tracking Bot',
    type: 'manual',
    description: 'Helps customers track orders and resolve shipping issues',
    status: 'active',
    createdAt: '2024-01-08T16:45:00Z',
    updatedAt: '2024-01-21T12:30:00Z',
    agentData: {
      personality: 'Professional and efficient',
      instructions: 'Provide accurate order status and help with shipping inquiries.',
      knowledgeBase: ['Order System', 'Shipping Policies', 'Return Guidelines']
    },
    analytics: {
      totalConversations: 892,
      totalMessages: 2156,
      avgResponseTime: 1.0,
      satisfactionScore: 4.6
    }
  },
  {
    id: 'agent-6',
    name: 'Technical Support',
    type: 'knowledge',
    description: 'Advanced technical support for complex product issues',
    status: 'active',
    createdAt: '2024-01-05T11:10:00Z',
    updatedAt: '2024-01-18T15:20:00Z',
    agentData: {
      knowledgeSources: ['Technical Docs', 'Troubleshooting Guide', 'API Documentation'],
      trainingData: ['tech_support.json', 'error_codes.json']
    },
    analytics: {
      totalConversations: 567,
      totalMessages: 2234,
      avgResponseTime: 2.3,
      satisfactionScore: 4.4
    }
  },
  {
    id: 'agent-7',
    name: 'Booking Assistant',
    type: 'menu',
    description: 'Streamlined appointment and reservation booking system',
    status: 'active',
    createdAt: '2024-01-03T09:25:00Z',
    updatedAt: '2024-01-20T08:45:00Z',
    agentData: {
      menuStructure: [
        { id: '1', label: 'Book Appointment', action: 'book_appointment' },
        { id: '2', label: 'Check Availability', action: 'check_availability' },
        { id: '3', label: 'Reschedule', action: 'reschedule' },
        { id: '4', label: 'Cancel Booking', action: 'cancel_booking' }
      ]
    },
    analytics: {
      totalConversations: 1245,
      totalMessages: 3789,
      avgResponseTime: 0.9,
      satisfactionScore: 4.7
    }
  },
  {
    id: 'agent-8',
    name: 'E-commerce Helper',
    type: 'websiteScraping',
    description: 'Product recommendations based on live catalog data',
    status: 'active',
    createdAt: '2024-01-01T12:00:00Z',
    updatedAt: '2024-01-22T14:10:00Z',
    agentData: {
      targetUrls: ['https://shop.example.com/catalog', 'https://shop.example.com/deals'],
      scrapingRules: [
        { selector: '.product-card', type: 'structured' },
        { selector: '.price', type: 'text' },
        { selector: '.availability', type: 'text' }
      ]
    },
    analytics: {
      totalConversations: 2103,
      totalMessages: 7892,
      avgResponseTime: 1.4,
      satisfactionScore: 4.5
    }
  },
  {
    id: 'agent-9',
    name: 'Lead Qualification Bot',
    type: 'manual',
    description: 'Qualifies and routes potential leads to appropriate teams',
    status: 'active',
    createdAt: '2023-12-28T13:15:00Z',
    updatedAt: '2024-01-19T16:25:00Z',
    agentData: {
      personality: 'Professional and engaging',
      instructions: 'Gather lead information and assess qualification criteria.',
      knowledgeBase: ['Lead Scoring', 'Company Info', 'Service Offerings']
    },
    analytics: {
      totalConversations: 678,
      totalMessages: 2045,
      avgResponseTime: 1.8,
      satisfactionScore: 4.3
    }
  },
  {
    id: 'agent-10',
    name: 'Feedback Collector',
    type: 'menu',
    description: 'Gathers customer feedback and satisfaction surveys',
    status: 'inactive',
    createdAt: '2023-12-25T10:30:00Z',
    updatedAt: '2024-01-15T11:20:00Z',
    agentData: {
      menuStructure: [
        { id: '1', label: 'Rate Service', action: 'rate_service' },
        { id: '2', label: 'Leave Feedback', action: 'leave_feedback' },
        { id: '3', label: 'Report Issue', action: 'report_issue' }
      ]
    },
    analytics: {
      totalConversations: 445,
      totalMessages: 1234,
      avgResponseTime: 1.1,
      satisfactionScore: 4.2
    }
  },
  {
    id: 'agent-11',
    name: 'HR Assistant',
    type: 'knowledge',
    description: 'Employee HR queries and policy information',
    status: 'training',
    createdAt: '2023-12-20T14:45:00Z',
    updatedAt: '2024-01-10T09:30:00Z',
    agentData: {
      knowledgeSources: ['HR Policies', 'Employee Handbook', 'Benefits Guide'],
      trainingData: ['hr_policies.json', 'benefits_data.json']
    },
    analytics: {
      totalConversations: 156,
      totalMessages: 478,
      avgResponseTime: 1.7,
      satisfactionScore: 4.1
    }
  },
  {
    id: 'agent-12',
    name: 'Event Registration',
    type: 'menu',
    description: 'Manages event registrations and attendee information',
    status: 'active',
    createdAt: '2023-12-18T16:20:00Z',
    updatedAt: '2024-01-17T13:40:00Z',
    agentData: {
      menuStructure: [
        { id: '1', label: 'Register for Event', action: 'register_event' },
        { id: '2', label: 'Event Information', action: 'event_info' },
        { id: '3', label: 'View Schedule', action: 'view_schedule' },
        { id: '4', label: 'Contact Organizer', action: 'contact_organizer' }
      ]
    },
    analytics: {
      totalConversations: 789,
      totalMessages: 2367,
      avgResponseTime: 1.3,
      satisfactionScore: 4.6
    }
  },
  {
    id: 'agent-13',
    name: 'Insurance Helper',
    type: 'websiteScraping',
    description: 'Provides insurance quotes and policy information',
    status: 'active',
    createdAt: '2023-12-15T11:55:00Z',
    updatedAt: '2024-01-21T15:15:00Z',
    agentData: {
      targetUrls: ['https://insurance.example.com/quotes', 'https://insurance.example.com/policies'],
      scrapingRules: [
        { selector: '.quote-form', type: 'form' },
        { selector: '.policy-details', type: 'structured' }
      ]
    },
    analytics: {
      totalConversations: 934,
      totalMessages: 3456,
      avgResponseTime: 2.0,
      satisfactionScore: 4.4
    }
  }
];

export const AgentsProvider: React.FC<AgentsProviderProps> = ({ children }) => {
  const [agents, setAgents] = useState<Agent[]>([]);

  // Load agents from localStorage on mount
  useEffect(() => {
    const savedAgents = localStorage.getItem('chatbot-agents');
    if (savedAgents) {
      try {
        setAgents(JSON.parse(savedAgents));
      } catch (error) {
        console.error('Error loading agents from localStorage:', error);
        // If there's an error, initialize with sample data
        setAgents(generateSampleAgents());
      }
    } else {
      // Initialize with sample data if no saved agents
      setAgents(generateSampleAgents());
    }
  }, []);

  // Save agents to localStorage whenever agents change
  useEffect(() => {
    localStorage.setItem('chatbot-agents', JSON.stringify(agents));
  }, [agents]);

  const addAgent = (agentData: Omit<Agent, 'id' | 'createdAt' | 'updatedAt'>): Agent => {
    const newAgent: Agent = {
      ...agentData,
      id: `agent-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      analytics: {
        totalConversations: 0,
        totalMessages: 0,
        avgResponseTime: 0,
        satisfactionScore: 0
      }
    };

    setAgents(prevAgents => [...prevAgents, newAgent]);
    return newAgent;
  };

  const updateAgent = (id: string, updates: Partial<Agent>) => {
    setAgents(prevAgents =>
      prevAgents.map(agent =>
        agent.id === id
          ? { ...agent, ...updates, updatedAt: new Date().toISOString() }
          : agent
      )
    );
  };

  const removeAgent = (id: string) => {
    setAgents(prevAgents => prevAgents.filter(agent => agent.id !== id));
  };

  const getAgent = (id: string): Agent | undefined => {
    return agents.find(agent => agent.id === id);
  };

  const getAgentsByType = (type: Agent['type']): Agent[] => {
    return agents.filter(agent => agent.type === type);
  };

  const getActiveAgents = (): Agent[] => {
    return agents.filter(agent => agent.status === 'active');
  };

  const value: AgentsContextType = {
    agents,
    addAgent,
    updateAgent,
    removeAgent,
    getAgent,
    getAgentsByType,
    getActiveAgents
  };

  return (
    <AgentsContext.Provider value={value}>
      {children}
    </AgentsContext.Provider>
  );
};