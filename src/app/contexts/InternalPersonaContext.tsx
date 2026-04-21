import React, { createContext, useContext, useState, ReactNode } from "react";
import type { InternalPersona } from "../types/internal-persona";

interface InternalPersonaContextValue {
  selectedPersona: InternalPersona | null;
  contextMessage: string | null;
  selectPersona: (persona: InternalPersona, contextMessage?: string) => void;
  clearPersona: () => void;
  hasActivePersona: () => boolean;
}

const InternalPersonaContext = createContext<InternalPersonaContextValue | undefined>(undefined);

interface InternalPersonaProviderProps {
  children: ReactNode;
}

export function InternalPersonaProvider({ children }: InternalPersonaProviderProps) {
  const [selectedPersona, setSelectedPersona] = useState<InternalPersona | null>(null);
  const [contextMessage, setContextMessage] = useState<string | null>(null);

  const selectPersona = (persona: InternalPersona, message?: string) => {
    setSelectedPersona(persona);
    setContextMessage(message || null);
  };

  const clearPersona = () => {
    setSelectedPersona(null);
    setContextMessage(null);
  };

  const hasActivePersona = () => {
    return selectedPersona !== null;
  };

  return (
    <InternalPersonaContext.Provider
      value={{
        selectedPersona,
        contextMessage,
        selectPersona,
        clearPersona,
        hasActivePersona,
      }}
    >
      {children}
    </InternalPersonaContext.Provider>
  );
}

export function useInternalPersonaContext() {
  const context = useContext(InternalPersonaContext);
  if (context === undefined) {
    throw new Error("useInternalPersonaContext must be used within an InternalPersonaProvider");
  }
  return context;
}
