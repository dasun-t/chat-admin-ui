import React, { useState } from "react";
import { ArrowRight, Play, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import WebsiteIntegrationPage from "./WebsiteIntegrationPage";
import UnderDevelopmentPage from "./UnderDevelopmentPage";
import WhatsAppIntegrationDetails from "./WhatsAppIntegrationDetails";
import { WhatsappIcon1 } from "../imports/Icons-202-222";

interface Integration {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  isIntegrated: boolean;
  isAvailable: boolean;
}

export default function BroadcastorIntegrations() {
  const [selectedIntegration, setSelectedIntegration] =
    useState<string | null>(null);
  const [selectedIntegrationData, setSelectedIntegrationData] =
    useState<Integration | null>(null);

  const integrations: Integration[] = [
    {
      id: "whatsapp",
      title: "WhatsApp",
      description:
        "Connect your chatbot to WhatsApp Business API for seamless customer communication.",
      icon: WhatsappIcon1,
      isIntegrated: true,
      isAvailable: true,
    },
  ];

  const handleCardClick = (
    integrationId: string,
    isAvailable: boolean,
  ) => {
    if (!isAvailable) return;
    const integration = integrations.find(
      (i) => i.id === integrationId,
    );
    setSelectedIntegrationData(integration || null);
    if (integrationId === "website") {
      setSelectedIntegration("website");
    } else if (integrationId === "whatsapp") {
      setSelectedIntegration("whatsapp");
    } else {
      setSelectedIntegration("under-development");
    }
  };

  const handleBackToIntegrations = () => {
    setSelectedIntegration(null);
    setSelectedIntegrationData(null);
  };

  if (selectedIntegration === "website") {
    return (
      <WebsiteIntegrationPage
        onBack={handleBackToIntegrations}
      />
    );
  }

  if (selectedIntegration === "whatsapp") {
    return (
      <WhatsAppIntegrationDetails
        onBack={handleBackToIntegrations}
        mode="broadcaster"
      />
    );
  }

  if (
    selectedIntegration === "under-development" &&
    selectedIntegrationData
  ) {
    return (
      <UnderDevelopmentPage
        onBack={handleBackToIntegrations}
        integrationTitle={selectedIntegrationData.title}
        integrationIcon={selectedIntegrationData.icon}
      />
    );
  }

  return (
    <div className="flex-1 w-full min-h-screen overflow-auto flex">
      <div className="flex-col justify-betwen w-full h-full p-4 sm:p-6 lg:p-8 grow">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-brand-neutral-dark mb-2">
            Broadcaster Integrations
          </h1>
          <p className="text-brand-neutral">
            Connect and integrate with WhatsApp to enhance your
            broadcasting functionality.
          </p>
        </div>

        {/* Integration Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 flex-1">
          {integrations.map((integration) => {
            const IconComponent = integration.icon;
            return (
              <div
                key={integration.id}
                onClick={() =>
                  handleCardClick(
                    integration.id,
                    integration.isAvailable,
                  )
                }
                className="flex content-between flex-wrap bg-background rounded-2xl border border-border p-6 transition-all duration-300 group relative overflow-hidden cursor-pointer hover:shadow-xl hover:border-brand-primary/30 hover:-translate-y-1"
              >
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  {integration.isIntegrated ? (
                    <Badge className="bg-brand-accent/5 text-brand-accent border border-brand-accent">
                      Integrated
                    </Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="border-brand-primary text-brand-primary"
                    >
                      Available
                    </Badge>
                  )}
                </div>

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 transition-colors p-3 ${
                    integration.isIntegrated
                      ? "bg-brand-accent/10"
                      : "bg-brand-primary/10 group-hover:bg-brand-primary/20"
                  }`}
                >
                  <IconComponent className="w-10 h-10" />
                </div>

                {/* Content */}
                <div className="mb-6">
                  <h3 className="font-semibold text-lg text-brand-neutral-dark mb-2">
                    {integration.title}
                  </h3>
                  <p className="text-sm text-brand-neutral leading-relaxed">
                    {integration.description}
                  </p>
                </div>

                {/* Action Area */}
                <div className="mt-auto">
                  {integration.isIntegrated ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardClick(integration.id, true);
                      }}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="w-full bg-white text-brand-primary border border-brand-primary hover:text-white hover:bg-brand-primary group-hover:shadow-md"
                    >
                      <ArrowRight className="w-4 h-4 mr-2 transition-transform group-hover:translate-x-1" />
                      Integrate Now
                    </Button>
                  )}
                </div>

                {/* Hover Indicator */}
                {integration.isAvailable && (
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-primary/20 rounded-2xl transition-all duration-300 pointer-events-none" />
                )}
              </div>
            );
          })}
        </div>

        {/* Help Section */}
        <div className="mt-12 bg-gradient-to-r from-brand-primary/5 to-brand-accent/5 rounded-2xl p-8 border border-brand-primary/10">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-semibold text-brand-neutral-dark mb-2">
              Need Help with WhatsApp Integration?
            </h3>
            <p className="text-brand-neutral mb-6">
              Our documentation provides step-by-step guides for
              WhatsApp integration. If you need additional
              support, our team is here to help you get
              connected.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
              >
                View Documentation
              </Button>
              <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white">
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}