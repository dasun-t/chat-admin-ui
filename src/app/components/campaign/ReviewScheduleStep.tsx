import React, { useState } from "react";
import {
  CheckCircle,
  Users,
  Eye,
  Send,
  DollarSign,
  Bot,
  AlertCircle,
  Image,
  File,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../ui/avatar";
import { Template, Contact, CampaignData } from "./CreateCampaignPage";
import { templates } from "./templates";

interface ReviewScheduleStepProps {
  campaignData: CampaignData;
  setCampaignData: React.Dispatch<React.SetStateAction<CampaignData>>;
  selectedContacts: Contact[];
}

export function ReviewScheduleStep({
  campaignData,
  setCampaignData,
  selectedContacts,
}: ReviewScheduleStepProps) {
  const [showActualPreview, setShowActualPreview] = useState(false);

  // Mock templates data - in a real app, this would come from props or context
  const templates: Template[] = [
    {
      id: "welcome_template",
      name: "Welcome Message",
      category: "marketing",
      type: "text",
      language: "English",
      preview:
        "Welcome to {{company_name}}! We're excited to have you join us. Get started with {{offer_details}}.",
      parameters: ["company_name", "offer_details"],
      header: {
        type: "text",
        content: "Welcome! 🎉",
      },
      body: "Welcome to {{company_name}}! We're excited to have you join us. Get started with {{offer_details}}.",
      footer: "Thank you for choosing us!",
      buttons: [
        {
          type: "url",
          text: "Get Started",
          url: "https://example.com/start",
        },
        {
          type: "phone",
          text: "Call Us",
          phone: "+1234567890",
        },
        { type: "quick_reply", text: "Learn More" },
      ],
    },
    {
      id: "promotion_template",
      name: "Summer Sale",
      category: "marketing",
      type: "image",
      language: "English",
      preview:
        "🌞 Summer Sale Alert! Get {{discount}}% off on all products. Valid until {{expiry_date}}. Shop now!",
      parameters: ["discount", "expiry_date"],
      header: {
        type: "image",
      },
      body: "🌞 Summer Sale Alert! Get {{discount}}% off on all products. Valid until {{expiry_date}}. Shop now!",
      footer: "Limited time offer",
      buttons: [
        {
          type: "url",
          text: "Shop Now",
          url: "https://example.com/shop",
        },
        {
          type: "url",
          text: "View Catalog",
          url: "https://example.com/catalog",
        },
        { type: "quick_reply", text: "Remind Me Later" },
        { type: "quick_reply", text: "Not Interested" },
        {
          type: "phone",
          text: "Call Support",
          phone: "+1234567890",
        },
      ],
    },
    {
      id: "reminder_template",
      name: "Cart Reminder",
      category: "transactional",
      type: "text",
      language: "English",
      preview:
        "Hi {{customer_name}}, you left {{item_count}} items in your cart. Complete your purchase now and save {{discount}}%!",
      parameters: ["customer_name", "item_count", "discount"],
      body: "Hi {{customer_name}}, you left {{item_count}} items in your cart. Complete your purchase now and save {{discount}}%!",
      buttons: [
        {
          type: "url",
          text: "Complete Purchase",
          url: "https://example.com/cart",
        },
        { type: "quick_reply", text: "Save for Later" },
      ],
    },
    {
      id: "video_template",
      name: "Product Demo",
      category: "marketing",
      type: "video",
      language: "English",
      preview:
        "Check out our latest {{product_name}} in action! Watch the demo and get {{discount}}% off your first purchase.",
      parameters: ["product_name", "discount"],
      header: {
        type: "video",
      },
      body: "Check out our latest {{product_name}} in action! Watch the demo and get {{discount}}% off your first purchase.",
      buttons: [
        {
          type: "url",
          text: "Buy Now",
          url: "https://example.com/buy",
        },
        {
          type: "url",
          text: "Learn More",
          url: "https://example.com/learn",
        },
        { type: "quick_reply", text: "Show Similar Products" },
      ],
    },
    {
      id: "support_template",
      name: "Customer Support",
      category: "support",
      type: "text",
      language: "Spanish",
      preview:
        "Hola {{customer_name}}, hemos recibido tu consulta. Te responderemos en {{response_time}}.",
      parameters: ["customer_name", "response_time"],
      body: "Hola {{customer_name}}, hemos recibido tu consulta. Te responderemos en {{response_time}}.",
      buttons: [
        { type: "quick_reply", text: "Hablar con Agente" },
        {
          type: "phone",
          text: "Llamar Ahora",
          phone: "+1234567890",
        },
      ],
    },
    {
      id: "notification_template",
      name: "Order Update",
      category: "notification",
      type: "text",
      language: "English",
      preview:
        "Your order {{order_id}} has been {{status}}. Track your package: {{tracking_link}}",
      parameters: ["order_id", "status", "tracking_link"],
      body: "Your order {{order_id}} has been {{status}}. Track your package: {{tracking_link}}",
      buttons: [
        {
          type: "url",
          text: "Track Package",
          url: "{{tracking_link}}",
        },
        { type: "quick_reply", text: "Contact Support" },
      ],
    },
  ];

  // Mock AI personas
  const aiPersonas = [
    {
      id: "friendly_assistant",
      name: "Friendly Assistant",
      description: "Helpful and conversational tone",
    },
    {
      id: "professional_support",
      name: "Professional Support",
      description: "Formal and solution-oriented",
    },
    {
      id: "sales_expert",
      name: "Sales Expert",
      description: "Persuasive and goal-driven",
    },
    {
      id: "customer_service",
      name: "Customer Service",
      description: "Empathetic and problem-solving",
    },
  ];

  const selectedTemplate = templates.find(
    (t) => t.id === campaignData.templateId,
  );

  // Helper function to replace template parameters
  const replaceParameters = (text: string): string => {
    return text.replace(/\{\{(\w+)\}\}/g, (match, param) => {
      return campaignData.templateParameters[param] || match;
    });
  };

  // Calculate estimated cost
  const calculateCost = () => {
    const costPerMessage = 0.0488; // Example cost per message
    const totalCost = selectedContacts.length * costPerMessage;
    return {
      total: totalCost,
      perContact: costPerMessage,
      currency: "USD",
    };
  };

  const getContactInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  if (!selectedTemplate) return null;

  const cost = calculateCost();

  return (
    <div className="space-y-6">
      {/* Campaign Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Overview</CardTitle>
          <CardDescription>
            Campaign details and cost estimation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Campaign Name */}
            <div className="lg:col-span-2">
              <Label htmlFor="campaignName">Campaign Name *</Label>
              <Input
                id="campaignName"
                placeholder="Enter campaign name..."
                value={campaignData.campaignName}
                onChange={(e) =>
                  setCampaignData((prev) => ({
                    ...prev,
                    campaignName: e.target.value,
                  }))
                }
                className="mt-1"
              />
              {!campaignData.campaignName && (
                <p className="text-sm text-red-500 mt-1">
                  Campaign name is required
                </p>
              )}
            </div>

            {/* Estimated Cost */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">
                    Estimated Cost
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-blue-600">
                    ${cost.total.toFixed(4)}
                  </div>
                  <div className="text-xs text-blue-700">
                    {selectedContacts.length} contacts •{" "}
                    {selectedTemplate?.category?.toUpperCase()} template
                  </div>
                  <div className="text-xs text-blue-600">
                    ~${cost.perContact.toFixed(4)} per contact
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Template & Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Template & Preview</CardTitle>
            <CardDescription>
              Template details and message preview
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Template Information */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h5 className="font-semibold mb-3">Template Information</h5>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-brand-neutral">Name:</span>
                  <p className="font-medium">{selectedTemplate?.name}</p>
                </div>
                <div>
                  <span className="text-brand-neutral">Category:</span>
                  <p className="font-medium">
                    {selectedTemplate?.category?.toUpperCase()}
                  </p>
                </div>
                <div>
                  <span className="text-brand-neutral">Type:</span>
                  <p className="font-medium">
                    {selectedTemplate?.type?.toUpperCase()}
                  </p>
                </div>
                <div>
                  <span className="text-brand-neutral">Language:</span>
                  <p className="font-medium">
                    {selectedTemplate?.language}
                  </p>
                </div>
              </div>

              {/* Parameters */}
              {selectedTemplate?.parameters &&
                selectedTemplate.parameters.length > 0 && (
                  <div className="mt-4">
                    <span className="text-brand-neutral text-sm">
                      Parameters:
                    </span>
                    <div className="mt-1 space-y-1">
                      {selectedTemplate.parameters.map(
                        (param, index) => (
                          <div key={index} className="text-sm">
                            <span className="font-mono bg-gray-200 px-2 py-1 rounded">
                              {param}:
                            </span>
                            <span className="ml-2">
                              {campaignData.templateParameters[param] ||
                                "Not set"}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}
            </div>

            {/* Message Preview */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-semibold">Message Preview</h5>
                <Switch
                  checked={showActualPreview}
                  onCheckedChange={setShowActualPreview}
                />
              </div>

              {/* WhatsApp Preview */}
              <div
                className="bg-[#E5DDD5] rounded-lg p-4 min-h-[300px]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-opacity='0.03'%3E%3Cpath d='M11 18c0 1.657-1.343 3-3 3S5 19.657 5 18s1.343-3 3-3 3 1.343 3 3zm-4.5 0c0 .829.671 1.5 1.5 1.5s1.5-.671 1.5-1.5-.671-1.5-1.5-1.5-1.5.671-1.5 1.5z'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              >
                <div className="max-w-xs mx-auto">
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    {/* Header */}
                    {selectedTemplate?.header && (
                      <div className="border-b border-gray-100">
                        {selectedTemplate.header.type === "text" &&
                          selectedTemplate.header.content && (
                            <div className="p-3 bg-gray-50">
                              <p className="font-semibold text-sm text-gray-800">
                                {replaceParameters(
                                  selectedTemplate.header.content,
                                )}
                              </p>
                            </div>
                          )}
                        {selectedTemplate.header.type === "image" && (
                          <div className="h-32 bg-gray-200 flex items-center justify-center">
                            <Image className="w-6 h-6 text-gray-400" />
                            <span className="ml-2 text-xs text-gray-500">
                              Image
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Body */}
                    <div className="p-3">
                      <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
                        {replaceParameters(selectedTemplate?.body || "")}
                      </p>
                    </div>

                    {/* Footer */}
                    {selectedTemplate?.footer && (
                      <div className="px-3 pb-2">
                        <p className="text-xs text-gray-500">
                          {replaceParameters(selectedTemplate.footer)}
                        </p>
                      </div>
                    )}

                    {/* Buttons */}
                    {selectedTemplate?.buttons &&
                      selectedTemplate.buttons.length > 0 && (
                        <div className="border-t border-gray-100">
                          {selectedTemplate.buttons
                            .slice(
                              0,
                              showActualPreview
                                ? 2
                                : selectedTemplate.buttons.length,
                            )
                            .map((button, index) => (
                              <div
                                key={index}
                                className="w-full text-left px-3 py-2 text-sm text-[#25D366] border-b border-gray-100 last:border-b-0 flex items-center justify-center gap-2"
                              >
                                {button.type === "url" && (
                                  <span>🔗</span>
                                )}
                                {button.type === "phone" && (
                                  <span>📞</span>
                                )}
                                {button.type === "quick_reply" && (
                                  <span>💬</span>
                                )}
                                <span className="font-medium">
                                  {replaceParameters(button.text)}
                                </span>
                              </div>
                            ))}
                          {showActualPreview &&
                            selectedTemplate.buttons.length > 2 && (
                              <div className="w-full text-left px-3 py-2 text-sm text-[#25D366] flex items-center justify-center gap-2">
                                <span>📋</span>
                                <span className="font-medium">
                                  Show more options (
                                  {selectedTemplate.buttons.length - 2})
                                </span>
                              </div>
                            )}
                        </div>
                      )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contacts & Settings */}
        <div className="space-y-6">
          {/* Selected Contacts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Contacts
              </CardTitle>
              <CardDescription>
                {selectedContacts.length} contacts selected
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold text-blue-600">
                        {selectedContacts.length}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-blue-900">
                        Selected Contacts
                      </p>
                      <p className="text-sm text-blue-700">
                        {selectedContacts.length} contacts will receive
                        this message
                      </p>
                    </div>
                  </div>
                  <div className="flex -space-x-2">
                    {selectedContacts.slice(0, 3).map((contact) => (
                      <Avatar
                        key={contact.id}
                        className="w-8 h-8 border-2 border-white"
                      >
                        <AvatarImage src={contact.avatar} />
                        <AvatarFallback className="text-xs">
                          {getContactInitials(contact.name)}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                    {selectedContacts.length > 3 && (
                      <div className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center">
                        <span className="text-xs font-medium">
                          +{selectedContacts.length - 3}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Chatbot Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                AI Chatbot
              </CardTitle>
              <CardDescription>Want Sprout to reply?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="enableChatbot"
                  className="flex items-center gap-2"
                >
                  <span>
                    Enable automated responses for this campaign
                  </span>
                </Label>
                <Switch
                  id="enableChatbot"
                  checked={campaignData.aiChatbot.enabled}
                  onCheckedChange={(checked) =>
                    setCampaignData((prev) => ({
                      ...prev,
                      aiChatbot: {
                        ...prev.aiChatbot,
                        enabled: checked,
                      },
                    }))
                  }
                />
              </div>

              {campaignData.aiChatbot.enabled && (
                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <Label htmlFor="persona">Select AI Persona</Label>
                  <Select
                    value={campaignData.aiChatbot.persona}
                    onValueChange={(value) =>
                      setCampaignData((prev) => ({
                        ...prev,
                        aiChatbot: {
                          ...prev.aiChatbot,
                          persona: value,
                        },
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a persona..." />
                    </SelectTrigger>
                    <SelectContent>
                      {aiPersonas.map((persona) => (
                        <SelectItem key={persona.id} value={persona.id}>
                          <div>
                            <p className="font-medium">{persona.name}</p>
                            <p className="text-sm text-brand-neutral">
                              {persona.description}
                            </p>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Validation Status & Send */}
          <Card>
            <CardHeader>
              <CardTitle>Ready to Send</CardTitle>
              <CardDescription>
                Review and send your campaign
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Validation Status */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  {campaignData.campaignName ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  )}
                  <span
                    className={`text-sm ${
                      campaignData.campaignName
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    Campaign Name
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-600">Template</span>
                </div>
                <div className="flex items-center gap-2">
                  {selectedContacts.length > 0 ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  )}
                  <span
                    className={`text-sm ${
                      selectedContacts.length > 0
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    Contacts
                  </span>
                </div>
              </div>

              {/* Send Button */}
              <Button
                className="w-full"
                size="lg"
                disabled={
                  !campaignData.campaignName ||
                  selectedContacts.length === 0
                }
                onClick={() => {
                  // Handle campaign send
                  alert(
                    `Campaign "${campaignData.campaignName}" sent to ${selectedContacts.length} contacts!`,
                  );
                }}
              >
                <Send className="w-4 h-4 mr-2" />
                Send Campaign
              </Button>

              {(!campaignData.campaignName ||
                selectedContacts.length === 0) && (
                <p className="text-xs text-brand-neutral text-center">
                  Please complete all required fields before sending
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}