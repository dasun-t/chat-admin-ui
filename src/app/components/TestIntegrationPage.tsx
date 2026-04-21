import React, { useState } from "react";
import { ArrowRight, Play, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import WebsiteIntegrationPage from "./WebsiteIntegrationPage";
import UnderDevelopmentPage from "./UnderDevelopmentPage";
import WhatsAppIntegrationDetails from "./WhatsAppIntegrationDetails";
import InstagramIntegrationRedesign from "./InstagramIntegrationRedesign";
import MessengerIntegrationRedesign from "./MessengerIntegrationRedesign";
import TikTokIntegrationRedesign from "./TikTokIntegrationRedesign";
import ZapierIntegrationRedesign from "./ZapierIntegrationRedesign";
import ShopifyIntegrationRedesign from "./integrations/ShopifyIntegrationRedesign";
import WooCommerceIntegrationRedesign from "./integrations/WooCommerceIntegrationRedesign";
import GoogleCalendarIntegrationRedesign from "./integrations/GoogleCalendarIntegrationRedesign";
import GoHighLevelIntegrationRedesign from "./integrations/GoHighLevelIntegrationRedesign";
import OrderTracking from "./integrations/OrderTracking";
import GoogleSheetsIntegrationRedesign from "./GoogleSheetsIntegrationRedesign";
import { useNavbar } from "./NavbarContext";
import { cn } from "./ui/utils";
import {
  WebIcon1,
  WhatsappIcon1,
  WoocommerceLogo1,
  ZapierIcon1,
  GoHighLevel1,
  GoogleCalendar1,
  OrderTracking1,
  TiktokIcon1,
  ShopifyLogo1,
  Spreadsheet1,
  InstagramIcon1,
  MessengerIcon1,
} from "../imports/Icons-202-222";

interface Integration {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  isIntegrated: boolean;
  isAvailable: boolean;
}

export default function TestIntegrationPage() {
  const { hideNavbar } = useNavbar();
  const [selectedIntegration, setSelectedIntegration] =
    useState<string | null>(null);
  const [selectedIntegrationData, setSelectedIntegrationData] =
    useState<Integration | null>(null);

  const integrations: Integration[] = [
    {
      id: "website",
      title: "Website",
      description:
        "Embed your chatbot directly on your website with our simple JavaScript snippet.",
      icon: WebIcon1,
      isIntegrated: true,
      isAvailable: true,
    },
    {
      id: "whatsapp",
      title: "WhatsApp",
      description:
        "Connect your chatbot to WhatsApp Business API for seamless customer communication.",
      icon: WhatsappIcon1,
      isIntegrated: true,
      isAvailable: true,
    },
    {
      id: "instagram",
      title: "Instagram",
      description:
        "Automate Instagram DMs and engage with your followers through your chatbot.",
      icon: InstagramIcon1,
      isIntegrated: false,
      isAvailable: true,
    },
    {
      id: "messenger",
      title: "Messenger",
      description:
        "Connect your Facebook Messenger to provide instant responses and automated support.",
      icon: MessengerIcon1,
      isIntegrated: false,
      isAvailable: true,
    },
    {
      id: "tiktok",
      title: "TikTok",
      description:
        "Engage with your TikTok audience through automated messaging and responses.",
      icon: TiktokIcon1,
      isIntegrated: false,
      isAvailable: true,
    },
    {
      id: "shopify",
      title: "Shopify",
      description:
        "Integrate with your Shopify store to provide automated customer support and order assistance.",
      icon: ShopifyLogo1,
      isIntegrated: true,
      isAvailable: true,
    },
    {
      id: "woocommerce",
      title: "WooCommerce",
      description:
        "Connect your WooCommerce store to automate customer support and order inquiries.",
      icon: WoocommerceLogo1,
      isIntegrated: false,
      isAvailable: true,
    },
    {
      id: "zapier",
      title: "Zapier",
      description:
        "Connect your chatbot to thousands of apps through Zapier automations.",
      icon: ZapierIcon1,
      isIntegrated: true,
      isAvailable: true,
    },
    {
      id: "google-calendar",
      title: "Google Calendar",
      description:
        "Allow customers to book appointments and schedule meetings directly through your chatbot.",
      icon: GoogleCalendar1,
      isIntegrated: false,
      isAvailable: true,
    },
    {
      id: "google-sheets",
      title: "Google Sheets",
      description:
        "Store and manage customer data, leads, and interactions in Google Sheets automatically.",
      icon: Spreadsheet1,
      isIntegrated: true,
      isAvailable: true,
    },
    {
      id: "go-high-level",
      title: "Go High Level",
      description:
        "Integrate with Go High Level CRM to streamline your sales and marketing automation.",
      icon: GoHighLevel1,
      isIntegrated: false,
      isAvailable: true,
    },
    {
      id: "order-tracking",
      title: "Order Tracking",
      description:
        "Provide real-time order status updates and tracking information to your customers.",
      icon: OrderTracking1,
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
    } else if (integrationId === "instagram") {
      setSelectedIntegration("instagram");
    } else if (integrationId === "messenger") {
      setSelectedIntegration("messenger");
    } else if (integrationId === "tiktok") {
      setSelectedIntegration("tiktok");
    } else if (integrationId === "zapier") {
      setSelectedIntegration("zapier");
    } else if (integrationId === "shopify") {
      setSelectedIntegration("shopify");
    } else if (integrationId === "woocommerce") {
      setSelectedIntegration("woocommerce");
    } else if (integrationId === "google-calendar") {
      setSelectedIntegration("google-calendar");
    } else if (integrationId === "go-high-level") {
      setSelectedIntegration("go-high-level");
    } else if (integrationId === "order-tracking") {
      setSelectedIntegration("order-tracking");
    } else if (integrationId === "google-sheets") {
      setSelectedIntegration("google-sheets");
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
        mode="admin"
      />
    );
  }

  if (selectedIntegration === "instagram") {
    return (
      <InstagramIntegrationRedesign />
    );
  }

  if (selectedIntegration === "messenger") {
    return (
      <MessengerIntegrationRedesign />
    );
  }

  if (selectedIntegration === "tiktok") {
    return (
      <TikTokIntegrationRedesign />
    );
  }

  if (selectedIntegration === "zapier") {
    return (
      <ZapierIntegrationRedesign />
    );
  }

  if (selectedIntegration === "shopify") {
    return (
      <ShopifyIntegrationRedesign />
    );
  }

  if (selectedIntegration === "woocommerce") {
    return (
      <WooCommerceIntegrationRedesign />
    );
  }

  if (selectedIntegration === "google-calendar") {
    return (
      <GoogleCalendarIntegrationRedesign />
    );
  }

  if (selectedIntegration === "go-high-level") {
    return (
      <GoHighLevelIntegrationRedesign />
    );
  }

  if (selectedIntegration === "order-tracking") {
    return (
      <OrderTracking />
    );
  }

  if (selectedIntegration === "google-sheets") {
    return (
      <GoogleSheetsIntegrationRedesign />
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
    <div className="flex-1 w-full min-h-screen overflow-auto">
      <div className={cn("w-full p-4 sm:p-6 lg:p-8", hideNavbar && "pt-0")}>
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-brand-neutral-dark mb-2">
            Test & Integration
          </h1>
          <p className="text-brand-neutral">
            Test and integrate with your favorite applications
            and services to enhance your chatbot functionality.
          </p>
        </div>

        {/* Integration Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
                      className="w-full bg-background text-brand-primary border border-brand-primary hover:text-white hover:bg-brand-primary group-hover:shadow-md"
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
              Need Help with Integration?
            </h3>
            <p className="text-brand-neutral mb-6">
              Our documentation provides step-by-step guides for
              each integration. If you need additional support,
              our team is here to help you get connected.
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