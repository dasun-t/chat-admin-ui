import React from "react";
import { cn } from "./ui/utils";
import { Building, ChevronLeft, X } from "lucide-react";
import { Button } from "./ui/button";

interface Enterprise {
  id: string;
  name: string;
  description?: string;
}

interface EnterpriseSidebarProps {
  currentEnterprise?: string;
  onEnterpriseChange?: (enterprise: string) => void;
  onClose?: () => void;
  isVisible?: boolean;
}

export default function EnterpriseSidebar({
  currentEnterprise = "Mamaearth Customer Care",
  onEnterpriseChange,
  onClose,
  isVisible = false,
}: EnterpriseSidebarProps) {
  const enterprises: Enterprise[] = [
    {
      id: "mamaearth",
      name: "Mamaearth Customer Care",
      description: "Beauty & Personal Care",
    },
    {
      id: "testpage",
      name: "Test page, test...",
      description: "Development Environment",
    },
    {
      id: "demo",
      name: "Demo Enterprise",
      description: "Demo & Training",
    },
    {
      id: "healthcare",
      name: "HealthTech Solutions",
      description: "Healthcare & Wellness",
    },
    {
      id: "ecommerce",
      name: "E-Commerce Platform",
      description: "Online Retail Solutions",
    },
    {
      id: "fintech",
      name: "FinTech Services",
      description: "Financial Technology",
    },
  ];

  const handleEnterpriseSelect = (enterprise: Enterprise) => {
    onEnterpriseChange?.(enterprise.name);
  };

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        "w-64 h-screen bg-background shadow-xl flex flex-col transition-all duration-300 ease-in-out",
        "border border-border/20 border-l-0 rounded-r-2xl rounded-l-none",
        
        // Desktop: normal flow, positioned next to sidebar
        "md:mt-4 md:mr-4 md:relative md:translate-x-0 md:z-40",
        isVisible ? "md:visible md:pointer-events-auto" : "md:invisible md:pointer-events-none",
        
        // Mobile: fixed, positioned next to collapsed sidebar (left-18 = 72px)
        "fixed left-18 top-0 z-50",
        isVisible ? "translate-x-0" : "-translate-x-full",
      )}
      style={{
        height: typeof window !== 'undefined' && window.innerWidth >= 768 ? "calc(100vh - 2rem)" : "100vh"
      }}
    >
      {/* Header with Close Button */}
      <div className="p-6 border-b border-border/20">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-brand-neutral-dark">
            Select Enterprise
          </h3>
          <button
            onClick={onClose}
            className="p-2 text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary rounded-lg transition-all duration-200"
          >
            <X size={16} />
          </button>
        </div>
        <p className="text-sm text-brand-neutral">
          Choose the enterprise you want to manage
        </p>
      </div>

      {/* Enterprise List */}
      <div className="flex-1 px-6 pt-6 pb-2 space-y-2 overflow-y-auto scrollbar-auto-hide">
        {enterprises.map((enterprise) => {
          const isActive =
            currentEnterprise === enterprise.name;

          return (
            <button
              key={enterprise.id}
              onClick={() => handleEnterpriseSelect(enterprise)}
              className={cn(
                "w-full flex items-start gap-3 px-4 py-4 rounded-xl transition-all duration-200 text-left relative group border items-center",
                isActive
                  ? "bg-brand-secondary text-brand-primary border-2 border-brand-primary shadow-sm "
                  : "text-brand-neutral-dark hover:bg-brand-secondary hover:text-brand-primary border border-transparent",
              )}
            >
              <Building
                size={18}
                className={cn(
                  "transition-colors flex-shrink-0 mt-0.5",
                  isActive
                    ? "text-brand-primary"
                    : "text-brand-neutral",
                )}
              />
              <div className="flex-1 min-w-0">
                <div
                  className={cn(
                    "font-medium truncate",
                    isActive
                      ? "text-brand-primary"
                      : "text-brand-neutral-dark",
                  )}
                >
                  {enterprise.name}
                </div>
                {enterprise.description && (
                  <div
                    className={cn(
                      "text-sm mt-1 truncate",
                      isActive
                        ? "text-brand-primary/80"
                        : "text-brand-neutral",
                    )}
                  >
                    {enterprise.description}
                  </div>
                )}
              </div>
              {isActive && (
                <div className="flex-shrink-0 w-2 h-2 bg-brand-primary rounded-full mt-2" />
              )}
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-border/20">
        <div className="text-xs text-brand-neutral text-center">
          {enterprises.length} enterprises available
        </div>
      </div>
    </div>
  );
}