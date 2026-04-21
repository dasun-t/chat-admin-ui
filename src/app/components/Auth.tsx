import React, { createContext } from "react";

// Enterprise type
export interface Enterprise {
  id: string;
  name: string;
  website?: string;
  monthly_subscription?: boolean;
}

// Context type
interface EnterpriseContextType {
  enterprise: Enterprise | null;
}

// Create the context
export const EnterpriseContext = createContext<EnterpriseContextType>({
  enterprise: null,
});

// Provider component (stub - in real app this would have more logic)
export function EnterpriseProvider({ children }: { children: React.ReactNode }) {
  // This is a stub - in the real app, this would manage enterprise state
  const value: EnterpriseContextType = {
    enterprise: {
      id: "1",
      name: "Demo Enterprise",
      website: "https://example.com",
      monthly_subscription: true,
    },
  };

  return (
    <EnterpriseContext.Provider value={value}>
      {children}
    </EnterpriseContext.Provider>
  );
}
