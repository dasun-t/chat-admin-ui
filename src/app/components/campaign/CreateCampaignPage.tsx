import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  MessageSquare,
  Users,
  Send,
  FileText,
  Calendar,
} from "lucide-react";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
} from "../ui/card";
import { SelectTemplateStep } from "./SelectTemplateStep";
import { ConfigureMessageStep } from "./ConfigureMessageStep";
import { SelectAudienceStep } from "./SelectAudienceStep";
import { ReviewScheduleStep } from "./ReviewScheduleStep";
import { templates } from "./templates";

interface CreateCampaignPageProps {
  onBack: () => void;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  type: "text" | "image" | "video" | "document";
  language: string;
  preview: string;
  parameters: string[];
  header?: {
    type: "text" | "image" | "video" | "document";
    content?: string;
  };
  body: string;
  footer?: string;
  buttons?: Array<{
    type: "url" | "phone" | "quick_reply";
    text: string;
    url?: string;
    phone?: string;
  }>;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  lastSeen?: string;
  status?: "online" | "offline";
}

export interface ContactGroup {
  id: string;
  name: string;
  contactCount: number;
  description?: string;
}

export interface CampaignData {
  templateId: string;
  templateParameters: Record<string, string>;
  campaignName: string;
  audience: {
    type: "all" | "segment" | "custom";
    count: number;
    segments: string[];
  };
  scheduling: {
    type: "now" | "scheduled";
    date?: Date;
    time?: string;
  };
  aiChatbot: {
    enabled: boolean;
    persona: string;
  };
}

export default function CreateCampaignPage({
  onBack,
}: CreateCampaignPageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [campaignData, setCampaignData] =
    useState<CampaignData>({
      templateId: "",
      templateParameters: {},
      campaignName: "",
      audience: { type: "all", count: 0, segments: [] },
      scheduling: { type: "now" },
      aiChatbot: { enabled: false, persona: "" },
    });
  const [selectedContacts, setSelectedContacts] = useState<
    Contact[]
  >([]);

  const steps = [
    {
      id: 1,
      title: "Select Template",
      description: "Choose an approved template",
      icon: FileText,
      completed: currentStep > 1,
      active: currentStep === 1,
    },
    {
      id: 2,
      title: "Configure Message",
      description: "Customize your message",
      icon: MessageSquare,
      completed: currentStep > 2,
      active: currentStep === 2,
    },
    {
      id: 3,
      title: "Select Audience",
      description: "Choose your recipients",
      icon: Users,
      completed: currentStep > 3,
      active: currentStep === 3,
    },
    {
      id: 4,
      title: "Review & Schedule",
      description: "Final review and send",
      icon: Send,
      completed: currentStep > 4,
      active: currentStep === 4,
    },
  ];

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceedToNext = () => {
    switch (currentStep) {
      case 1:
        return campaignData.templateId !== "";
      case 2: {
        const selectedTemplate = templates.find(
          (t) => t.id === campaignData.templateId,
        );
        if (!selectedTemplate) return false;
        return selectedTemplate.parameters.every((param) =>
          campaignData.templateParameters[param]?.trim(),
        );
      }
      case 3:
        return selectedContacts.length > 0;
      case 4:
        return campaignData.campaignName.trim() !== "";
      default:
        return false;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <SelectTemplateStep
            campaignData={campaignData}
            setCampaignData={setCampaignData}
          />
        );
      case 2:
        return (
          <ConfigureMessageStep
            campaignData={campaignData}
            setCampaignData={setCampaignData}
          />
        );
      case 3:
        return (
          <SelectAudienceStep
            selectedContacts={selectedContacts}
            setSelectedContacts={setSelectedContacts}
          />
        );
      case 4:
        return (
          <ReviewScheduleStep
            campaignData={campaignData}
            setCampaignData={setCampaignData}
            selectedContacts={selectedContacts}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 w-full min-h-screen overflow-auto">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 -ml-4 text-brand-neutral hover:text-brand-primary"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Campaigns
          </Button>
          <h1 className="text-2xl font-semibold text-brand-neutral-dark mb-2">
            Create New Campaign
          </h1>
          <p className="text-brand-neutral">
            Create and send promotional campaigns to your WhatsApp contacts
          </p>
        </div>

        {/* Stepper */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={step.id} className="flex items-center flex-1">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                          step.completed
                            ? "bg-brand-accent text-white"
                            : step.active
                            ? "bg-brand-primary text-white"
                            : "bg-gray-200 text-gray-500"
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle className="w-6 h-6" />
                        ) : (
                          <IconComponent className="w-6 h-6" />
                        )}
                      </div>
                      <div className="text-center mt-2">
                        <p
                          className={`font-semibold text-sm ${
                            step.active
                              ? "text-brand-primary"
                              : step.completed
                              ? "text-brand-accent"
                              : "text-gray-500"
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="text-xs text-brand-neutral mt-1">
                          {step.description}
                        </p>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`flex-1 h-0.5 mx-4 mt-6 ${
                          step.completed ? "bg-brand-accent" : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Step Content */}
        <div className="mb-8">{renderStepContent()}</div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrevStep}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="text-sm text-brand-neutral">
            Step {currentStep} of {steps.length}
          </div>

          {currentStep < 4 ? (
            <Button
              onClick={handleNextStep}
              disabled={!canProceedToNext()}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={() => {
                // Handle campaign creation/sending
                console.log("Campaign created:", campaignData);
                onBack();
              }}
              disabled={!canProceedToNext()}
              className="bg-brand-accent hover:bg-brand-accent/90 text-white"
            >
              {campaignData.scheduling.type === "now" ? (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Campaign
                </>
              ) : (
                <>
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Campaign
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}