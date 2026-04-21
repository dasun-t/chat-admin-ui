import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Enterprise {
  id: string;
  name: string;
  contactNumber: string;
  websiteLink: string;
  customerCount: string;
  logo?: string;
  createdAt: Date;
  status: 'active' | 'inactive';
}

interface EnterprisesContextType {
  enterprises: Enterprise[];
  addEnterprise: (enterprise: Omit<Enterprise, 'id' | 'createdAt'>) => Enterprise;
  updateEnterprise: (id: string, updates: Partial<Omit<Enterprise, 'id' | 'createdAt'>>) => void;
  deleteEnterprise: (id: string) => void;
  getEnterprise: (id: string) => Enterprise | undefined;
}

const EnterprisesContext = createContext<EnterprisesContextType | undefined>(undefined);

// Sample enterprises data
const sampleEnterprises: Enterprise[] = [
  {
    id: "1",
    name: "Mamaearth Customer Care",
    contactNumber: "+1-555-0123",
    websiteLink: "https://mamaearth.in",
    customerCount: "1000+",
    createdAt: new Date("2024-01-15"),
    status: "active",
  },
  {
    id: "2",
    name: "TechCorp Solutions",
    contactNumber: "+1-555-0124",
    websiteLink: "https://techcorp.com",
    customerCount: "500-1000",
    createdAt: new Date("2024-02-10"),
    status: "active",
  },
  {
    id: "3",
    name: "HealthFirst Medical",
    contactNumber: "+1-555-0125",
    websiteLink: "https://healthfirst.com",
    customerCount: "250-500",
    createdAt: new Date("2024-03-05"),
    status: "active",
  },
  {
    id: "4",
    name: "EduTech Academy",
    contactNumber: "+1-555-0126",
    websiteLink: "https://edutech.edu",
    customerCount: "0-250",
    createdAt: new Date("2024-03-20"),
    status: "inactive",
  },
];

interface EnterprisesProviderProps {
  children: ReactNode;
}

export function EnterprisesProvider({ children }: EnterprisesProviderProps) {
  const [enterprises, setEnterprises] = useState<Enterprise[]>(sampleEnterprises);

  const addEnterprise = (enterpriseData: Omit<Enterprise, 'id' | 'createdAt'>): Enterprise => {
    const newEnterprise: Enterprise = {
      ...enterpriseData,
      id: `enterprise-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
    };

    setEnterprises(prev => [newEnterprise, ...prev]);
    return newEnterprise;
  };

  const updateEnterprise = (id: string, updates: Partial<Omit<Enterprise, 'id' | 'createdAt'>>) => {
    setEnterprises(prev =>
      prev.map(enterprise =>
        enterprise.id === id ? { ...enterprise, ...updates } : enterprise
      )
    );
  };

  const deleteEnterprise = (id: string) => {
    setEnterprises(prev => prev.filter(enterprise => enterprise.id !== id));
  };

  const getEnterprise = (id: string): Enterprise | undefined => {
    return enterprises.find(enterprise => enterprise.id === id);
  };

  const value: EnterprisesContextType = {
    enterprises,
    addEnterprise,
    updateEnterprise,
    deleteEnterprise,
    getEnterprise,
  };

  return (
    <EnterprisesContext.Provider value={value}>
      {children}
    </EnterprisesContext.Provider>
  );
}

export function useEnterprises(): EnterprisesContextType {
  const context = useContext(EnterprisesContext);
  if (context === undefined) {
    throw new Error('useEnterprises must be used within an EnterprisesProvider');
  }
  return context;
}