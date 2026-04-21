import React, { useState } from "react";
import { ArrowLeft, Edit, User, MessageSquare, Target, HelpCircle, Building2, Globe, BookOpen, Upload, FileText, BarChart3 } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAgents, Agent } from "./AgentsContext";
import AgentAnalyticsTab from "./AgentAnalyticsTab";

// Get agent type configuration
const getAgentTypeConfig = (type: string) => {
  const configs = {
    manual: {
      label: 'Manual',
      icon: User,
      className: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800'
    },
    menu: {
      label: 'Menu',
      icon: MessageSquare,
      className: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-400 dark:border-purple-800'
    },
    websiteScraping: {
      label: 'Web Scraping',
      icon: Globe,
      className: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800'
    },
    knowledge: {
      label: 'Knowledge Base',
      icon: BookOpen,
      className: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-400 dark:border-orange-800'
    },
    other: {
      label: 'Other',
      icon: User,
      className: 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-950/50 dark:text-gray-400 dark:border-gray-800'
    }
  };
  
  return configs[type as keyof typeof configs] || configs.other;
};

interface AgentDetailsPageProps {
  agentId: string;
  onBack: () => void;
  onEdit: () => void;
}

export default function AgentDetailsPage({ agentId, onBack, onEdit }: AgentDetailsPageProps) {
  const { getAgent } = useAgents();
  const agent = getAgent(agentId);
  const [activeTab, setActiveTab] = useState("details");

  if (!agent) {
    return (
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-background rounded-2xl shadow-lg border border-border p-8 text-center">
            <div className="max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                Agent Not Found
              </h3>
              <p className="text-brand-neutral mb-4">
                The requested agent could not be found.
              </p>
              <Button onClick={onBack} variant="outline">
                ← Back to Chatbots
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const agentTypeConfig = getAgentTypeConfig(agent.type);
  const TypeIcon = agentTypeConfig.icon;

  // Get agent data with fallbacks
  const agentName = agent.agentData?.name || agent.name;
  const agentTitle = agent.agentData?.title || agent.description;
  const gender = agent.agentData?.gender;
  const welcomeMessage = agent.agentData?.welcomeMessage || "Hello! How can I help you today?";
  const startingPopupFAQs = agent.agentData?.startingPopupFAQs || [];
  
  // Manual agent specific data
  const location = agent.agentData?.location;
  const companyDescription = agent.agentData?.companyDescription;
  const productFeatures = agent.agentData?.productFeatures;
  const agentTasks = agent.agentData?.agentTasks;
  const additionalInformation = agent.agentData?.additionalInformation;
  const sessionTimeoutMessage = agent.agentData?.sessionTimeoutMessage;
  
  // Website scraping agent specific data
  const industryCategory = agent.agentData?.industryCategory;
  const websiteSitemapUrl = agent.agentData?.websiteSitemapUrl;
  const contactNumber = agent.agentData?.contactNumber;
  const contactEmail = agent.agentData?.contactEmail;
  const pathsToScrape = agent.agentData?.pathsToScrape;
  const scrapeConfigs = agent.agentData?.scrapeConfigs;
  
  // Knowledge base agent specific data
  const uploadedDocuments = agent.agentData?.uploadedDocuments || [];

  // Default bot SVG component
  const DefaultBotIcon = () => (
    <svg
      viewBox="0 0 64 64"
      className="w-full h-full text-brand-primary/60"
      fill="currentColor"
    >
      <circle cx="32" cy="20" r="12" opacity="0.3" />
      <circle cx="26" cy="17" r="2" />
      <circle cx="38" cy="17" r="2" />
      <path
        d="M24 22 Q32 26 40 22"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <rect
        x="20"
        y="32"
        width="24"
        height="20"
        rx="4"
        opacity="0.3"
      />
      <rect
        x="12"
        y="36"
        width="8"
        height="4"
        rx="2"
        opacity="0.5"
      />
      <rect
        x="44"
        y="36"
        width="8"
        height="4"
        rx="2"
        opacity="0.5"
      />
      <circle cx="28" cy="42" r="1" />
      <circle cx="32" cy="42" r="1" />
      <circle cx="36" cy="42" r="1" />
    </svg>
  );

  const ReadOnlyField = ({ label, value, className = "" }: { label: string; value: string; className?: string }) => (
    <div>
      <label className="block text-sm font-medium text-brand-neutral-dark mb-2">
        {label}
      </label>
      <div className={`text-brand-neutral-dark bg-brand-secondary/30 rounded-lg px-3 py-2 border border-border/30 ${className}`}>
        {value || "Not specified"}
      </div>
    </div>
  );

  const renderAgentDetailsContent = () => (
    <div className="space-y-8">
      {/* Agent Identity and Preview Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent Identity - Left Side (2 columns) */}
        <div className="lg:col-span-2">
          <Card className="shadow-lg border-0">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <CardTitle className="text-brand-neutral-dark">
                    Agent Basic Details
                  </CardTitle>
                  <p className="text-sm text-brand-neutral mt-1">
                    Basic information about your agent
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Name and Title - same row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ReadOnlyField label="Agent Name" value={agentName} />
                <ReadOnlyField label="Agent Title" value={agentTitle} />
              </div>

              {/* Gender - separate row */}
              <ReadOnlyField label="Gender" value={gender || ""} />
            </CardContent>
          </Card>
        </div>

        {/* Agent Preview - Right Side (1 column) */}
        <Card className="border-2 border-dashed border-brand-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-brand-primary">
              <Target className="w-5 h-5" />
              Agent Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              {/* Agent Avatar with Edit Icon */}
              <div className="relative group">
                <div className="w-20 h-20 mx-auto rounded-full border-2 border-dashed border-brand-primary/30 overflow-hidden bg-gradient-to-br from-brand-primary/5 to-brand-primary/10">
                  {agent.avatar ? (
                    <ImageWithFallback
                      src={agent.avatar}
                      alt={agentName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-2">
                      <DefaultBotIcon />
                    </div>
                  )}
                </div>
                {/* Edit Pencil Icon */}
                <button
                  onClick={onEdit}
                  className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center group-hover:scale-110"
                  title="Edit agent image"
                >
                  <Edit className="w-3 h-3" />
                </button>
              </div>

              {/* Agent Info */}
              <div>
                <h4 className="font-semibold text-brand-neutral-dark">
                  {agentName}
                </h4>
                <p className="text-sm text-brand-neutral">
                  {agentTitle}
                </p>
                {gender && (
                  <p className="text-xs text-brand-neutral mt-1">
                    Gender: {gender}
                  </p>
                )}
              </div>

              {/* Status Badge */}
              <div>
                <Badge 
                  variant={agent.status === 'active' ? 'default' : 'secondary'}
                  className={
                    agent.status === 'active' 
                      ? 'bg-brand-accent text-white' 
                      : 'bg-brand-secondary text-brand-neutral'
                  }
                >
                  {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Company Context - Manual agents only */}
      {agent.type === 'manual' && (
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <CardTitle className="text-brand-neutral-dark">
                  Company Context
                </CardTitle>
                <p className="text-sm text-brand-neutral mt-1">
                  Your business information and services
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Company Description and Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ReadOnlyField 
                label="Company Description" 
                value={companyDescription || ""} 
                className="min-h-[120px] whitespace-pre-wrap"
              />
              <ReadOnlyField 
                label="Location" 
                value={location || ""} 
                className="min-h-[120px] whitespace-pre-wrap"
              />
            </div>

            {/* Product Features */}
            <ReadOnlyField 
              label="Product Features" 
              value={productFeatures || ""} 
              className="min-h-[120px] whitespace-pre-wrap"
            />
          </CardContent>
        </Card>
      )}

      {/* Agent Configuration - Website Scraping agents only */}
      {agent.type === 'websiteScraping' && (
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <CardTitle className="text-brand-neutral-dark">
                  Include Your agent details here
                </CardTitle>
                <p className="text-sm text-brand-neutral mt-1">
                  Configure agent behavior and settings
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Welcome Image Display */}
            <div>
              <label className="block text-sm font-medium text-brand-neutral-dark mb-2">
                Welcome Image
              </label>
              {agent.agentData?.welcomeImage ? (
                <div className="border border-border/30 rounded-lg p-4 bg-brand-secondary/20">
                  <div className="text-center">
                    <ImageWithFallback
                      src={typeof agent.agentData.welcomeImage === 'string' ? agent.agentData.welcomeImage : ''}
                      alt="Welcome Image"
                      className="max-h-32 mx-auto rounded-lg"
                    />
                  </div>
                </div>
              ) : (
                <div className="text-brand-neutral-dark bg-brand-secondary/30 rounded-lg px-3 py-2 border border-border/30 min-h-[80px] flex items-center justify-center">
                  <div className="text-center">
                    <Upload className="w-8 h-8 text-brand-neutral mx-auto mb-2" />
                    <p className="text-sm text-brand-neutral">No welcome image uploaded</p>
                  </div>
                </div>
              )}
            </div>

            {/* Industry Category and Website URL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ReadOnlyField label="Industry Category" value={industryCategory || ""} />
              <ReadOnlyField label="Web Site Sitemap URL" value={websiteSitemapUrl || ""} />
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ReadOnlyField label="Contact Number" value={contactNumber || ""} />
              <ReadOnlyField label="Contact Email" value={contactEmail || ""} />
            </div>

            {/* Scraping Configuration */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ReadOnlyField 
                label="Paths to Scrape" 
                value={pathsToScrape || ""} 
                className="min-h-[120px] whitespace-pre-wrap"
              />
              <ReadOnlyField 
                label="Scrape Configurations" 
                value={scrapeConfigs || ""} 
                className="min-h-[120px] whitespace-pre-wrap"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Agent Behavior - Manual, Website Scraping, and Knowledge agents */}
      {(agent.type === 'manual' || agent.type === 'websiteScraping' || agent.type === 'knowledge') && (
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <CardTitle className="text-brand-neutral-dark">
                  {agent.type === 'knowledge' ? 'Include Your agent details here' : 'Agent Behavior'}
                </CardTitle>
                <p className="text-sm text-brand-neutral mt-1">
                  How your agent communicates and responds
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Welcome Image - Knowledge base agents */}
            {agent.type === 'knowledge' && (
              <div>
                <label className="block text-sm font-medium text-brand-neutral-dark mb-2">
                  Upload Welcome Image (Optional)
                </label>
                {agent.agentData?.welcomeImage ? (
                  <div className="border border-border/30 rounded-lg p-4 bg-brand-secondary/20">
                    <div className="text-center">
                      <ImageWithFallback
                        src={typeof agent.agentData.welcomeImage === 'string' ? agent.agentData.welcomeImage : ''}
                        alt="Welcome Image"
                        className="max-h-32 mx-auto rounded-lg"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="text-brand-neutral-dark bg-brand-secondary/30 rounded-lg px-3 py-2 border border-border/30 min-h-[80px] flex items-center justify-center">
                    <div className="text-center">
                      <Upload className="w-8 h-8 text-brand-neutral mx-auto mb-2" />
                      <p className="text-sm text-brand-neutral">No welcome image uploaded</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Agent Tasks - Manual agents */}
            {agent.type === 'manual' && (
              <ReadOnlyField 
                label="Agent Tasks" 
                value={agentTasks || ""} 
                className="min-h-[120px] whitespace-pre-wrap"
              />
            )}

            {/* Additional Information */}
            <ReadOnlyField 
              label="Additional Information" 
              value={additionalInformation || ""} 
              className="min-h-[120px] whitespace-pre-wrap"
            />

            {/* Session Timeout Message */}
            <ReadOnlyField 
              label="Session Timeout Message" 
              value={sessionTimeoutMessage || ""} 
              className="min-h-[100px] whitespace-pre-wrap"
            />
          </CardContent>
        </Card>
      )}

      {/* Welcome Message */}
      <Card className="shadow-lg border-0">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <CardTitle className="text-brand-neutral-dark">
                Welcome Message
              </CardTitle>
              <p className="text-sm text-brand-neutral mt-1">
                Initial message shown to users
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <ReadOnlyField 
            label="Welcome Message" 
            value={welcomeMessage} 
            className="min-h-[100px] whitespace-pre-wrap"
          />

          {/* Go to Menu Designer Button - Only for menu agents */}
          {agent.type === 'menu' && (
            <div className="mt-4">
              <Button
                variant="outline"
                className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
              >
                Go to Menu Designer
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Document Upload - Knowledge base agents only */}
      {agent.type === 'knowledge' && (
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <CardTitle className="text-brand-neutral-dark">
                  Document Upload
                </CardTitle>
                <p className="text-sm text-brand-neutral mt-1">
                  Upload documents to upgrade knowledge base
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-brand-neutral-dark mb-2">
                Upload documents to upgrade knowledge base
              </label>
              {uploadedDocuments.length > 0 ? (
                <div className="space-y-3">
                  {uploadedDocuments.map((doc, index) => (
                    <div
                      key={doc.id}
                      className="border border-border/30 rounded-lg p-4 bg-brand-secondary/20"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-brand-neutral-dark">
                            {doc.name}
                          </h4>
                          <p className="text-sm text-brand-neutral">
                            Size: {doc.size} | Type: {doc.type}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-brand-neutral-dark bg-brand-secondary/30 rounded-lg px-3 py-2 border border-border/30 min-h-[100px] flex items-center justify-center">
                  <div className="text-center">
                    <FileText className="w-8 h-8 text-brand-neutral mx-auto mb-2" />
                    <p className="text-sm text-brand-neutral">No documents uploaded yet</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Starting Popup Messages - Always show for all agent types */}
      <Card className="shadow-lg border-0">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <CardTitle className="text-brand-neutral-dark">
                Starting Popup Messages
              </CardTitle>
              <p className="text-sm text-brand-neutral mt-1">
                Add FAQ set for common questions
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {startingPopupFAQs.length > 0 ? (
            startingPopupFAQs.map((faq, index) => (
              <div
                key={faq.id}
                className="border border-border/30 rounded-lg p-4 space-y-3 bg-brand-secondary/20"
              >
                <h4 className="font-medium text-brand-neutral-dark">
                  Question {index + 1}
                </h4>
                
                <ReadOnlyField label="Question" value={faq.question || ""} />
                
                {/* Show answer only for non-menu agents */}
                {agent.type !== 'menu' && (
                  <ReadOnlyField 
                    label="Answer" 
                    value={faq.answer || ""} 
                    className="min-h-[80px] whitespace-pre-wrap"
                  />
                )}
              </div>
            ))
          ) : (
            <div className="text-brand-neutral-dark bg-brand-secondary/30 rounded-lg px-3 py-2 border border-border/30 min-h-[80px] flex items-center justify-center">
              <div className="text-center">
                <HelpCircle className="w-8 h-8 text-brand-neutral mx-auto mb-2" />
                <p className="text-sm text-brand-neutral">No popup messages configured yet</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="flex-1 w-full h-full relative">
      <div className="w-full relative z-10">
        <div className="p-4 pb-0 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="ghost"
                onClick={onBack}
                className="flex items-center gap-2 text-brand-neutral hover:text-brand-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </div>

            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-brand-neutral-dark mb-2">
                  {agentName}
                </h1>
                <p className="text-brand-neutral">
                  View agent details and analytics for comprehensive insights.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Badge
                  variant="secondary"
                  className="bg-brand-primary/10 text-brand-primary border-0"
                >
                  <TypeIcon className="w-3 h-3 mr-1" />
                  {agentTypeConfig.label}
                </Badge>
                <Button
                  onClick={onEdit}
                  className="bg-brand-primary hover:bg-brand-primary-dark text-white px-6"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </div>

            {/* Tabs Navigation */}
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="mb-8 bg-background">
                <TabsTrigger value="details" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Agent Details
                </TabsTrigger>
                <TabsTrigger value="analytics" className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Agent Analytics
                </TabsTrigger>
              </TabsList>

              {/* Agent Details Tab */}
              <TabsContent value="details" className="mt-0">
                {renderAgentDetailsContent()}
              </TabsContent>

              {/* Agent Analytics Tab */}
              <TabsContent value="analytics" className="mt-0">
                <AgentAnalyticsTab 
                  agentId={agentId}
                  agentName={agentName}
                  agentType={agent.type}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}