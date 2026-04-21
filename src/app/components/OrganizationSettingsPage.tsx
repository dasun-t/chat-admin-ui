import React, { useState } from "react";
import EnterprisesManagementPage from "./EnterprisesManagementPage";
import UsersManagementPage from "./UsersManagementPage";
import UsersManagementPageCopy from "./UsersManagementPageCopy";
import BillingManagementPage from "./BillingManagementPage";
import BillingPageRedesign from "./BillingPageRedesign";
import UmbrellaAnalyticsTab from "./UmbrellaAnalyticsTab";

interface OrganizationSettingsPageProps {
  activeItem?: string;
  onCreateEnterprise?: () => void;
  onViewEnterprise?: (enterpriseId: string) => void;
  onCreateUser?: () => void;
}

export default function OrganizationSettingsPage({
  activeItem = "enterprises",
  onCreateEnterprise = () => console.log("Create enterprise"),
  onViewEnterprise = (id) => console.log("View enterprise:", id),
  onCreateUser = () => console.log("Create user"),
}: OrganizationSettingsPageProps) {

  const renderContent = () => {
    switch (activeItem) {
      case "enterprises":
        return (
          <EnterprisesManagementPage
            onCreateEnterprise={onCreateEnterprise}
            onViewEnterprise={onViewEnterprise}
          />
        );
      case "users":
        return (
          <UsersManagementPage
            onCreateUser={onCreateUser}
          />
        );
      case "usersCopy":
        return (
          <UsersManagementPageCopy
            onCreateUser={onCreateUser}
          />
        );
      case "billing":
        return <BillingManagementPage />;
      case "billingCopy":
        return <BillingPageRedesign />;
      case "analytics":
        return <UmbrellaAnalyticsTab />;
      default:
        return (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Under Development
              </h3>
              <p className="text-muted-foreground">
                This section is coming soon.
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {renderContent()}
    </div>
  );
}