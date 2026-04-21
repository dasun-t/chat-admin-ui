import type { InternalPersona } from "../types/internal-persona";

/**
 * Default internal personas (always available)
 * These represent head office expert personas for internal consultation
 */
export const defaultInternalPersonas: InternalPersona[] = [
  {
    id: "ip-1",
    name: "Loan Policy Expert",
    type: "internal",
    subType: "manual",
    description: "Expert on loan products, rates, and policies",
    enterpriseId: "top-level-enterprise-id",
    isActive: true,
    isDefault: true,
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "ip-2",
    name: "Compliance Officer",
    type: "internal",
    subType: "manual",
    description: "Senior compliance and regulatory expert",
    enterpriseId: "top-level-enterprise-id",
    isActive: true,
    isDefault: true,
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "ip-3",
    name: "Head Office Support",
    type: "internal",
    subType: "menu",
    description: "General head office assistance queue",
    enterpriseId: "top-level-enterprise-id",
    isActive: true,
    isDefault: true,
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "ip-4",
    name: "Policy Knowledge Base",
    type: "internal",
    subType: "knowledge",
    description: "Searchable company policy database",
    enterpriseId: "top-level-enterprise-id",
    isActive: true,
    isDefault: true,
    createdAt: new Date("2024-01-15"),
  },
];

/**
 * Mock responses for default internal personas
 * Simulates realistic consultation responses
 */
export const mockInternalResponses: Record<string, string[]> = {
  "ip-1": [
    "For business loans over $500k, the current interest rate is 6.5% with a 10-year term. Customers with credit scores above 720 qualify for a 0.25% discount.",
    "According to our latest policy update, customers with credit scores above 720 qualify for premium rates. The standard rate is 6.5%, but premium customers get 6.25%.",
    "We have three tiers of loan products: Standard (up to $250k), Business Plus ($250k-$500k), and Enterprise ($500k+). Each has different rate structures and requirements.",
    "The customer needs to provide proof of income, business plan, and collateral documentation. Processing time is typically 5-7 business days for loans under $500k.",
    "Our current promotional rate for refinancing is 5.9% for qualified applicants. This promotion runs through the end of the quarter.",
  ],
  "ip-2": [
    "From a compliance perspective, we need to verify identity documents before processing. KYC requirements include government-issued ID, proof of address, and business registration.",
    "Our data retention policy requires keeping all customer records for 7 years minimum, as per regulatory guidelines. Make sure all documentation is properly archived.",
    "This transaction requires additional KYC verification as it exceeds the $10,000 threshold. Please collect enhanced due diligence documentation.",
    "According to anti-money laundering regulations, any transaction over $25,000 must be reported within 24 hours. Please ensure the proper forms are filed.",
    "The customer's request falls under special regulatory scrutiny. Please escalate to the compliance team for approval before proceeding.",
  ],
  "ip-3": [
    "I'm here to help with any head office questions. What specific information do you need?",
    "Let me connect you with the right department. Can you provide more details about the issue?",
    "I've reviewed your request. This typically requires approval from senior management. I'll escalate this for you.",
    "Based on our internal guidelines, here's what you need to do: First, gather all relevant documentation, then submit through the proper channels.",
    "I can assist with that. The standard procedure is outlined in section 4.2 of the operations manual. Would you like me to walk you through it?",
  ],
  "ip-4": [
    "According to our policy database, Section 3.1 states: 'All loan applications require manager approval for amounts exceeding $100,000.'",
    "I found 3 relevant policies related to your query. The primary guideline is: Customers must maintain a minimum balance of $5,000 for premium accounts.",
    "Our refund policy (Policy ID: REF-2024-03) specifies that refunds must be processed within 10 business days of approval.",
    "The employee handbook section 2.4 covers this scenario. Standard protocol requires written authorization from the department head.",
    "Based on our knowledge base, this situation is addressed in the customer service guidelines under 'Complaint Resolution Procedures' - Level 2 escalation required.",
  ],
};

/**
 * Generic responses for newly created internal personas
 * Used as fallback when no specific responses are defined
 */
export const genericInternalResponses = [
  "I'm here to help. What specific information do you need?",
  "Let me look into that for you. Can you provide more context?",
  "Based on our internal guidelines, I can assist you with this query.",
  "I've reviewed the information. Here's what I recommend:",
  "That's a good question. Let me check our latest policies on that.",
  "I can help clarify this for you. What specifically would you like to know?",
  "According to our current procedures, here's the best approach:",
  "I understand your concern. Let me provide you with the relevant information.",
  "This is an important matter. Here's what you need to know:",
  "Is there anything else you'd like me to clarify or additional information you need?",
];

/**
 * Helper function to get all internal personas
 */
export const getInternalPersonas = (
  userCreatedPersonas: InternalPersona[] = []
): InternalPersona[] => {
  return [...defaultInternalPersonas, ...userCreatedPersonas];
};

/**
 * Get response for a persona (with fallback to generic responses)
 */
export const getPersonaResponse = (personaId: string, messageContent: string): string => {
  // Check if it's a default persona with custom responses
  if (mockInternalResponses[personaId]) {
    const responses = mockInternalResponses[personaId];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // For newly created personas, use generic responses
  return genericInternalResponses[
    Math.floor(Math.random() * genericInternalResponses.length)
  ];
};
