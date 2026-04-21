import React from "react";
import { cn } from "./ui/utils";
import { ArrowLeft, Building2, Users, CreditCard } from "lucide-react";

interface OrganizationSidebarProps {
  activeItem: string;
  onNavigate: (item: string) => void;
  onBack: () => void;
}

const navigationItems = [
  {
    id: "enterprises",
    label: "Enterprises",
    icon: Building2,
  },
  {
    id: "users",
    label: "Users",
    icon: Users,
  },
  {
    id: "usersCopy",
    label: "Users (copy)",
    icon: Users,
  },
  {
    id: "billing",
    label: "Billing",
    icon: CreditCard,
  },
  {
    id: "billingCopy",
    label: "Billing (copy)",
    icon: CreditCard,
  },
];

export default function OrganizationSidebar({
  activeItem,
  onNavigate,
  onBack,
}: OrganizationSidebarProps) {
  return (
    <div className="w-64 bg-card border-r border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Back</span>
          </button>
        </div>
        <h2 className="text-xl font-semibold text-foreground">
          Organization Settings
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your organization structure and settings
        </p>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 p-4">
        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-brand-primary text-white shadow-md"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <Icon
                  size={20}
                  className={cn(
                    isActive
                      ? "text-white"
                      : "text-muted-foreground"
                  )}
                />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="text-xs text-muted-foreground">
          Organization ID: ORG-2024-001
        </div>
      </div>
    </div>
  );
}