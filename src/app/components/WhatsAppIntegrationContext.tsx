import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface WhatsAppIntegrationData {
  phoneNumber: string;
  businessName: string;
  apiKey: string;
  webhookUrl: string;
  connectedAt: string;
  status: 'active' | 'inactive' | 'pending';
  messagesSent: number;
  messagesReceived: number;
  phoneNumberQuality: 'low' | 'medium' | 'high';
  businessManagerMessagingLimit: number;
}

interface WhatsAppIntegrationContextType {
  isWhatsAppIntegrated: boolean;
  setWhatsAppIntegrated: (integrated: boolean) => void;
  integrationData: WhatsAppIntegrationData | null;
  setIntegrationData: (data: WhatsAppIntegrationData | null) => void;
}

const WhatsAppIntegrationContext = createContext<WhatsAppIntegrationContextType | undefined>(undefined);

export function WhatsAppIntegrationProvider({ children }: { children: ReactNode }) {
  const [isWhatsAppIntegrated, setWhatsAppIntegrated] = useState(false);
  const [integrationData, setIntegrationData] = useState<WhatsAppIntegrationData | null>(null);

  return (
    <WhatsAppIntegrationContext.Provider
      value={{
        isWhatsAppIntegrated,
        setWhatsAppIntegrated,
        integrationData,
        setIntegrationData,
      }}
    >
      {children}
    </WhatsAppIntegrationContext.Provider>
  );
}

export function useWhatsAppIntegration() {
  const context = useContext(WhatsAppIntegrationContext);
  if (context === undefined) {
    throw new Error('useWhatsAppIntegration must be used within a WhatsAppIntegrationProvider');
  }
  return context;
}