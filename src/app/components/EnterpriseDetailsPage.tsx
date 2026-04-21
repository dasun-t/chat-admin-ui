import React, { useState } from "react";
import { Button } from "./ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import { ArrowLeft, Building2, BarChart3 } from "lucide-react";
import { useEnterprises } from "./EnterprisesContext";
import EnterpriseDetailsTab from "./EnterpriseDetailsTab";
import EnterpriseAnalyticsTab from "./EnterpriseAnalyticsTab";

interface EnterpriseDetailsPageProps {
  enterpriseId: string;
  onBack: () => void;
}

export default function EnterpriseDetailsPage({
  enterpriseId,
  onBack,
}: EnterpriseDetailsPageProps) {
  const { getEnterprise, updateEnterprise, deleteEnterprise } =
    useEnterprises();
  const [activeTab, setActiveTab] = useState("details");

  const enterprise = getEnterprise(enterpriseId);

  if (!enterprise) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Enterprise Not Found
          </h3>
          <p className="text-muted-foreground mb-4">
            The enterprise you're looking for doesn't exist.
          </p>
          <Button onClick={onBack}>
            <ArrowLeft size={16} className="mr-2" />
            Back to Enterprises
          </Button>
        </div>
      </div>
    );
  }

  const handleUpdate = (updates: any) => {
    updateEnterprise(enterpriseId, updates);
  };

  const handleDelete = () => {
    deleteEnterprise(enterpriseId);
    onBack();
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="">
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={onBack}
                className="p-2 h-auto"
              >
                <ArrowLeft size={20} />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                  <Building2
                    size={24}
                    className="text-brand-primary"
                  />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-foreground">
                    {enterprise.name}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {enterprise.websiteLink}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-1 flex flex-col">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="flex-1 flex flex-col"
        >
          <div className="">
            <div className="px-6">
              <TabsList className="grid w-full max-w-md grid-cols-2 bg-background">
                <TabsTrigger
                  value="details"
                  className="flex items-center gap-2"
                >
                  <Building2 size={16} />
                  Enterprise Details
                </TabsTrigger>
                <TabsTrigger
                  value="analytics"
                  className="flex items-center gap-2"
                >
                  <BarChart3 size={16} />
                  Analytics
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            <TabsContent
              value="details"
              className="h-full mt-0"
            >
              <EnterpriseDetailsTab
                enterprise={enterprise}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            </TabsContent>

            <TabsContent
              value="analytics"
              className="h-full mt-0"
            >
              <div className="p-6">
                <EnterpriseAnalyticsTab
                  enterpriseId={enterpriseId}
                  enterpriseName={enterprise.name}
                  isCurrentEnterprise={false}
                />
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}