import React, { createContext, useContext, useState, ReactNode } from 'react';

interface NavbarContextType {
  hideNavbar: boolean;
  setHideNavbar: (value: boolean) => void;
}

const NavbarContext = createContext<NavbarContextType | undefined>(undefined);

export const useNavbar = () => {
  const context = useContext(NavbarContext);
  if (context === undefined) {
    throw new Error('useNavbar must be used within a NavbarProvider');
  }
  return context;
};

interface NavbarProviderProps {
  children: ReactNode;
}

export const NavbarProvider: React.FC<NavbarProviderProps> = ({ children }) => {
  const [hideNavbar, setHideNavbar] = useState(true); // Default to navbar hidden

  return (
    <NavbarContext.Provider value={{ hideNavbar, setHideNavbar }}>
      {children}
    </NavbarContext.Provider>
  );
};