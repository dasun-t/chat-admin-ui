import React, { useState } from "react";
import { cn } from "./components/ui/utils";
import { motion, AnimatePresence } from "motion/react";
import { SnackbarProvider } from "notistack@3.0.2";
import CustomSnackbar from "./components/CustomSnackbar";
import { DarkModeProvider } from "./components/DarkModeContext";
import {
  AgentsProvider,
  useAgents,
} from "./components/AgentsContext";
import {
  EnterprisesProvider,
  useEnterprises,
} from "./components/EnterprisesContext";
import {
  NavbarProvider,
  useNavbar,
} from "./components/NavbarContext";
import { WhatsAppIntegrationProvider } from "./components/WhatsAppIntegrationContext";
import { InternalPersonaProvider } from "./contexts/InternalPersonaContext";
import { InternalConsultationProvider } from "./contexts/InternalConsultationContext";
import { EnterpriseProvider } from "./components/Auth";
import TopNavbar from "./components/TopNavbar";
import ModernSidebar, { MobileSidebarTab } from "./components/ModernSidebar";
import EnterpriseSidebar from "./components/EnterpriseSidebar";
import OnboardingFlowPage from "./components/OnboardingFlowPage";
import OrganizationSettingsPage from "./components/OrganizationSettingsPage";
import CreateEnterprisePage from "./components/CreateEnterprisePage";
import EnterpriseDetailsPage from "./components/EnterpriseDetailsPage";

import Dashboard from "./components/Dashboard";
import ConversationsPage from "./components/ConversationsPage";
import InquiryPage from "./components/InquiryPage";
import MyChatbotsPage from "./components/MyChatbotsPage";
import CreateAgentPage from "./components/CreateAgentPage";
import ManualAgentCreationPage from "./components/ManualAgentCreationPage";
import MenuAgentCreationPage from "./components/MenuAgentCreationPage";
import WebsiteScrapingAgentCreationPage from "./components/WebsiteScrapingAgentCreationPage";
import KnowledgeBaseAgentCreationPage from "./components/KnowledgeBaseAgentCreationPage";
import InternalPersonaCreationPage from "./components/InternalPersonaCreationPage";
import AgentDetailsPage from "./components/AgentDetailsPage";
import TestIntegrationPage from "./components/TestIntegrationPage";
import ContactsLeadsPage from "./components/ContactsLeadsPage";
import CustomizePage from "./components/customization/CustomizePage";
import InternalConsultationHistory from "./components/InternalConsultationHistory";
import BroadcasterDashboard from "./components/BroadcasterDashboard";
import BroadcasterReportsPage from "./components/BroadcasterReportsPage";
import TemplatesPage from "./components/TemplatesPage";
import BroadCastorIntergrations from "./components/BroadcastorIntergrations";
import CampaignsPage from "./components/CampaignsPage";
import ContactsPage from "./components/ContactsPage";
import EnhancedContactsPage from "./components/EnhancedContactsPage";
import ComponentsShowcase from "./components/ComponentsShowcase";
import { InternalConsultationDemo } from "./components/e2e/InternalConsultationDemo";
import OnboardingFlow from "./components/OnboardingFlow";
import CopyrightBar from "./components/CopyrightBar";
import NoPermissionPage from "./components/NoPermissionPage";
import SproutBg from "./imports/SproutBg";

function AppContent() {
  const { addAgent } = useAgents();
  const { hideNavbar } = useNavbar();
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [activeItem, setActiveItem] = useState("dashboard");
  const [isSidebarCollapsed, setIsSidebarCollapsed] =
    useState(true);
  const [showEnterpriseSidebar, setShowEnterpriseSidebar] =
    useState(false);
  const [currentEnterprise, setCurrentEnterprise] = useState(
    "Mamaearth Customer Care",
  );
  const [broadcasterMode, setBroadcasterMode] = useState(false);
  const [broadcasterActiveItem, setBroadcasterActiveItem] =
    useState("dashboard");
  const [showComponentsPage, setShowComponentsPage] =
    useState(false);
  const [showAuthPage, setShowAuthPage] = useState(false);
  const [showCreateAgent, setShowCreateAgent] = useState(false);
  const [selectedAgentType, setSelectedAgentType] = useState<
    string | null
  >(null);
  const [viewingAgentId, setViewingAgentId] = useState<
    string | null
  >(null);
  const [showOrganizationSettings, setShowOrganizationSettings] = useState(false);
  const [organizationActiveItem, setOrganizationActiveItem] = useState("enterprises");
  const [showCreateEnterprise, setShowCreateEnterprise] = useState(false);
  const [viewingEnterpriseId, setViewingEnterpriseId] = useState<string | null>(null);
  const [showNoPermissionPage, setShowNoPermissionPage] = useState(false);
  
  // Mobile sidebar state
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  
  // Connection status state (for demo purposes - in real app this would come from WebSocket/API)
  const [connectionStatus, setConnectionStatus] = useState<'PENDING' | 'SUCCESS' | 'ERROR'>('SUCCESS');
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [reconnectAttempts, setReconnectAttempts] = useState(0);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleManualReconnect = () => {
    console.log('🔄 Manual reconnect triggered from sidebar');
    setIsReconnecting(true);
    setReconnectAttempts(prev => prev + 1);
    
    // Simulate reconnection attempt
    setTimeout(() => {
      setIsReconnecting(false);
      setConnectionStatus('SUCCESS');
      setReconnectAttempts(0);
    }, 2000);
  };

  const handleNavigate = (itemId: string) => {
    if (showOrganizationSettings) {
      setOrganizationActiveItem(itemId);
    } else if (broadcasterMode) {
      setBroadcasterActiveItem(itemId);
    } else {
      setActiveItem(itemId);
    }
    // Close enterprise sidebar when navigating to other pages
    if (showEnterpriseSidebar) {
      setShowEnterpriseSidebar(false);
      setIsSidebarCollapsed(true); // Keep sidebar collapsed after closing enterprise sidebar
    }
    // Close components page when navigating
    setShowComponentsPage(false);
    // Close agent creation pages when navigating
    setShowCreateAgent(false);
    setSelectedAgentType(null);
    // Close agent viewing when navigating
    setViewingAgentId(null);
    // Close enterprise creation/viewing when navigating
    setShowCreateEnterprise(false);
    setViewingEnterpriseId(null);
  };

  const handleBroadcasterNavigate = (itemId: string) => {
    setBroadcasterActiveItem(itemId);
  };

  const handleBackToSprout = () => {
    setBroadcasterMode(false);
    setActiveItem("dashboard");
    setShowComponentsPage(false);
    setShowCreateAgent(false);
    setSelectedAgentType(null);
    setViewingAgentId(null);
    setShowCreateEnterprise(false);
    setViewingEnterpriseId(null);
  };

  const handleEnterBroadcaster = () => {
    setBroadcasterMode(true);
    setBroadcasterActiveItem("dashboard");
    setShowComponentsPage(false);
    setShowCreateAgent(false);
    setSelectedAgentType(null);
    setViewingAgentId(null);
    setShowCreateEnterprise(false);
    setViewingEnterpriseId(false);
  };

  const handleShowComponents = () => {
    setShowComponentsPage(true);
    // Exit broadcaster mode if active
    if (broadcasterMode) {
      setBroadcasterMode(false);
    }
    setShowCreateAgent(false);
    setSelectedAgentType(null);
    setViewingAgentId(null);
    setShowCreateEnterprise(false);
    setViewingEnterpriseId(null);
  };

  const handleBackFromComponents = () => {
    setShowComponentsPage(false);
  };

  const handleToggleAuthPage = () => {
    setShowAuthPage(!showAuthPage);
  };

  const handleAuthComplete = () => {
    setShowAuthPage(false);
    // Keep user logged in or handle any auth completion logic
  };

  const handleCreateAgent = () => {
    setShowCreateAgent(true);
    setShowComponentsPage(false);
    setViewingAgentId(null);
    setShowCreateEnterprise(false);
    setViewingEnterpriseId(null);
  };

  const handleBackFromCreateAgent = () => {
    setShowCreateAgent(false);
    setSelectedAgentType(null);
  };

  const handleViewAgent = (agentId: string) => {
    setViewingAgentId(agentId);
    setShowCreateAgent(false);
    setSelectedAgentType(null);
    setShowComponentsPage(false);
    setShowCreateEnterprise(false);
    setViewingEnterpriseId(null);
  };

  const handleBackFromAgentView = () => {
    setViewingAgentId(null);
  };

  const handleCreateEnterprise = () => {
    setShowCreateEnterprise(true);
    setViewingEnterpriseId(null);
    setShowCreateAgent(false);
    setSelectedAgentType(null);
    setViewingAgentId(null);
    setShowComponentsPage(false);
  };

  const handleBackFromCreateEnterprise = () => {
    setShowCreateEnterprise(false);
  };

  const handleViewEnterprise = (enterpriseId: string) => {
    setViewingEnterpriseId(enterpriseId);
    setShowCreateEnterprise(false);
    setShowCreateAgent(false);
    setSelectedAgentType(null);
    setViewingAgentId(null);
    setShowComponentsPage(false);
  };

  const handleBackFromEnterpriseView = () => {
    setViewingEnterpriseId(null);
  };

  const handleSaveEnterprise = (enterpriseData: any) => {
    console.log("Enterprise created:", enterpriseData);
    // Reset state and navigate back to enterprises list
    setShowCreateEnterprise(false);
  };

  const handleSelectAgentType = (type: string) => {
    setSelectedAgentType(type);
  };

  const handleBackFromAgentCreation = () => {
    setSelectedAgentType(null);
  };

  const handleSaveAgent = (agentData: any) => {
    console.log("Saving agent:", agentData);

    // Map agent type correctly
    const agentTypeMap: {
      [key: string]:
        | "manual"
        | "menu"
        | "websiteScraping"
        | "knowledge"
        | "other";
    } = {
      manual: "manual",
      menu: "menu",
      websiteScraping: "websiteScraping",
      knowledge: "knowledge",
    };

    const mappedType =
      agentTypeMap[selectedAgentType || "manual"] || "other";

    // Determine persona type based on isInternal flag
    const personaType: 'external' | 'internal' = agentData.isInternal ? 'internal' : 'external';

    // Create the agent using the context
    const newAgent = addAgent({
      name: agentData.name || "Unnamed Agent",
      type: mappedType,
      description:
        agentData.title || agentData.description || "",
      status: "active",
      personaType: personaType, // NEW: Store persona type
      agentData: {
        ...agentData,
      },
    });

    console.log("Agent created:", newAgent);

    // Reset state and navigate to My Chatbots page
    setShowCreateAgent(false);
    setSelectedAgentType(null);
    setViewingAgentId(null);
    setActiveItem("chatbots");

    // Exit broadcaster mode if active
    if (broadcasterMode) {
      setBroadcasterMode(false);
    }
  };

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleEnterpriseClick = () => {
    if (showEnterpriseSidebar) {
      // If enterprise sidebar is open, close it and restore main sidebar
      setShowEnterpriseSidebar(false);
      // setIsSidebarCollapsed(false);
    } else {
      // If enterprise sidebar is closed, open it and collapse main sidebar
      setIsSidebarCollapsed(true);
      setShowEnterpriseSidebar(true);
    }
  };

  const handleEnterpriseChange = (enterprise: string) => {
    setCurrentEnterprise(enterprise);
    // Keep the enterprise sidebar open when selecting an enterprise
    // Users can manually close it using the X button if needed
  };

  const handleCloseEnterpriseSidebar = () => {
    setShowEnterpriseSidebar(false);
    // Optionally restore sidebar to expanded state
    // setIsSidebarCollapsed(false);
  };

  const handleOrganizationSettings = () => {
    setShowOrganizationSettings(true);
    setOrganizationActiveItem("enterprises");
    setShowComponentsPage(false);
    setShowCreateAgent(false);
    setSelectedAgentType(null);
    setViewingAgentId(null);
    setShowCreateEnterprise(false);
    setViewingEnterpriseId(null);
    if (broadcasterMode) {
      setBroadcasterMode(false);
    }
    if (showEnterpriseSidebar) {
      setShowEnterpriseSidebar(false);
    }
  };

  const handleBackFromOrganizationSettings = () => {
    setShowOrganizationSettings(false);
    setOrganizationActiveItem("enterprises");
  };

  const handleShowNoPermission = () => {
    setShowNoPermissionPage(true);
    // Clear other states
    setShowComponentsPage(false);
    setShowCreateAgent(false);
    setSelectedAgentType(null);
    setViewingAgentId(null);
    setShowOrganizationSettings(false);
    setShowCreateEnterprise(false);
    setViewingEnterpriseId(null);
    if (broadcasterMode) {
      setBroadcasterMode(false);
    }
    if (showEnterpriseSidebar) {
      setShowEnterpriseSidebar(false);
    }
  };

  const handleBackFromNoPermission = () => {
    setShowNoPermissionPage(false);
    setActiveItem("dashboard");
  };

  // Determine if top navbar should be visible
  const shouldShowTopNavbar =
    !hideNavbar &&
    activeItem !== "conversations" &&
    !showCreateAgent &&
    !selectedAgentType &&
    !viewingAgentId &&
    !showOrganizationSettings &&
    !showCreateEnterprise &&
    !viewingEnterpriseId;

  const renderContent = () => {
    // Show no permission page if requested
    if (showNoPermissionPage) {
      return (
        <NoPermissionPage 
          onBackToSprout={handleBackFromNoPermission}
          sproutURL="https://hellosprout.ai"
        />
      );
    }

    // Show enterprise creation if requested
    if (showCreateEnterprise) {
      return (
        <CreateEnterprisePage
          onBack={handleBackFromCreateEnterprise}
          onSave={handleSaveEnterprise}
        />
      );
    }

    // Show enterprise details view
    if (viewingEnterpriseId) {
      return (
        <EnterpriseDetailsPage
          enterpriseId={viewingEnterpriseId}
          onBack={handleBackFromEnterpriseView}
        />
      );
    }

    // Show organization settings if requested
    if (showOrganizationSettings) {
      return (
        <OrganizationSettingsPage
          activeItem={organizationActiveItem}
          onCreateEnterprise={handleCreateEnterprise}
          onViewEnterprise={handleViewEnterprise}
          onCreateUser={() => console.log("Create user functionality - to be implemented")}
        />
      );
    }

    // Show agent details view
    if (viewingAgentId) {
      return (
        <AgentDetailsPage
          agentId={viewingAgentId}
          onBack={handleBackFromAgentView}
        />
      );
    }

    // Show agent creation flow
    if (showCreateAgent || selectedAgentType) {
      if (selectedAgentType === "manual") {
        return (
          <ManualAgentCreationPage
            onBack={handleBackFromAgentCreation}
            onSave={handleSaveAgent}
          />
        );
      } else if (selectedAgentType === "menu") {
        return (
          <MenuAgentCreationPage
            onBack={handleBackFromAgentCreation}
            onSave={handleSaveAgent}
          />
        );
      } else if (selectedAgentType === "websiteScraping") {
        return (
          <WebsiteScrapingAgentCreationPage
            onBack={handleBackFromAgentCreation}
            onSave={handleSaveAgent}
          />
        );
      } else if (selectedAgentType === "knowledge") {
        return (
          <KnowledgeBaseAgentCreationPage
            onBack={handleBackFromAgentCreation}
            onSave={handleSaveAgent}
          />
        );
      } else if (selectedAgentType === "internal") {
        return (
          <InternalPersonaCreationPage
            onBack={handleBackFromAgentCreation}
            onSave={handleSaveAgent}
          />
        );
      } else if (selectedAgentType) {
        // For other agent types, show under development
        return (
          <div className="flex-1 p-8">
            <div className="max-w-7xl mx-auto">
              <div className="bg-background rounded-2xl shadow-lg border border-border p-8 text-center">
                <div className="max-w-md mx-auto">
                  <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-brand-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                    {selectedAgentType.charAt(0).toUpperCase() +
                      selectedAgentType.slice(1)}{" "}
                    Agent Creation
                  </h3>
                  <p className="text-brand-neutral mb-4">
                    This agent type is under development. Please
                    check back soon for updates.
                  </p>
                  <button
                    onClick={handleBackFromAgentCreation}
                    className="text-brand-primary hover:text-brand-primary-dark transition-colors"
                  >
                    ← Back to Agent Types
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      } else {
        return (
          <CreateAgentPage
            onBack={handleBackFromCreateAgent}
            onSelectAgentType={handleSelectAgentType}
          />
        );
      }
    }

    // Show components page if requested
    if (showComponentsPage) {
      return (
        <div className="flex-1 flex flex-col">
          {/* Components page header */}
          <div className="p-4 mt-4">
            <div className="flex items-center gap-4">
              <button
                onClick={handleBackFromComponents}
                className="flex items-center gap-2 text-brand-neutral hover:text-brand-primary transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to App
              </button>
            </div>
          </div>
          <ComponentsShowcase />
        </div>
      );
    }

    if (broadcasterMode) {
      switch (broadcasterActiveItem) {
        case "dashboard":
          return <BroadcasterDashboard />;
        case "reports":
          return <BroadcasterReportsPage />;
        case "templates":
          return (
            <TemplatesPage
              onNavigateToIntegration={() =>
                handleBroadcasterNavigate("integration")
              }
            />
          );
        case "integration":
          return <BroadCastorIntergrations />;
        case "campaign":
          return <CampaignsPage />;
        case "contacts":
          return <EnhancedContactsPage />;
        default:
          return (
            <div className="flex-1 p-8">
              <div className="max-w-7xl mx-auto">
                <div className="bg-background rounded-2xl shadow-lg border border-border p-8 text-center">
                  <div className="max-w-md mx-auto">
                    <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg
                        className="w-8 h-8 text-brand-primary"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-brand-neutral-dark mb-2 capitalize">
                      {broadcasterActiveItem
                        .replace(/([A-Z])/g, " $1")
                        .trim()}
                    </h3>
                    <p className="text-brand-neutral">
                      This section is under development. Please
                      check back soon for updates.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
      }
    }

    switch (activeItem) {
      case "dashboard":
        return <Dashboard />;
      case "chatbots":
        return (
          <MyChatbotsPage
            onCreateAgent={handleCreateAgent}
            onViewAgent={handleViewAgent}
          />
        );
      case "integration":
        return <TestIntegrationPage />;
      case "conversations":
        return <ConversationsPage />;
      case "inquiries":
        return <InquiryPage />;
      case "contacts":
        return <ContactsLeadsPage />;
      case "customize":
        return <CustomizePage />;
      case "aiConsultations":
        return <InternalConsultationHistory />;
      default:
        return (
          <div className="flex-1 p-8">
            <div className="max-w-7xl mx-auto">
              <div className="bg-background rounded-2xl shadow-lg border border-border p-8 text-center">
                <div className="max-w-md mx-auto">
                  <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-brand-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-brand-neutral-dark mb-2 capitalize">
                    {activeItem
                      .replace(/([A-Z])/g, " $1")
                      .trim()}
                  </h3>
                  <p className="text-brand-neutral">
                    This section is under development. Please
                    check back soon for updates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  // Show onboarding flow or main app based on state
  if (showAuthPage) {
    return (
      <DarkModeProvider>
        <OnboardingFlowPage onComplete={handleAuthComplete} onToggleBack={handleToggleAuthPage} />
      </DarkModeProvider>
    );
  }

  return (
    <DarkModeProvider>
      <div className="flex h-screen overflow-auto scrollbar-auto-hide relative ">
        {/* Global Background Layer */}
        <SproutBg />

        {/* Mobile backdrop - shows when sidebar open on mobile */}
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
            onClick={() => {
              setIsMobileSidebarOpen(false);
              // Also close enterprise sidebar if open
              if (showEnterpriseSidebar) {
                setShowEnterpriseSidebar(false);
              }
            }}
          />
        )}

        {/* Mobile pull tab - only when sidebar closed on mobile */}
        {!isMobileSidebarOpen && (
          <MobileSidebarTab onClick={() => setIsMobileSidebarOpen(true)} />
        )}

        {/* Sidebar */}
        <ModernSidebar
          activeItem={
            showOrganizationSettings 
              ? organizationActiveItem 
              : broadcasterMode 
              ? broadcasterActiveItem 
              : activeItem
          }
          onNavigate={handleNavigate}
          isCollapsed={
            isSidebarCollapsed || (showEnterpriseSidebar && !showOrganizationSettings)
          }
          onToggleCollapse={handleToggleSidebar}
          currentEnterprise={currentEnterprise}
          onEnterpriseClick={handleEnterpriseClick}
          showEnterpriseSidebar={showEnterpriseSidebar && !showOrganizationSettings}
          showProfileInSidebar={
            !shouldShowTopNavbar || hideNavbar || showOrganizationSettings
          }
          onEnterBroadcaster={handleEnterBroadcaster}
          broadcasterMode={broadcasterMode}
          onBackToSprout={handleBackToSprout}
          organizationMode={showOrganizationSettings}
          onOrganizationSettings={handleOrganizationSettings}
          onBackFromOrganization={handleBackFromOrganizationSettings}
          connectionStatus={connectionStatus}
          isReconnecting={isReconnecting}
          reconnectAttempts={reconnectAttempts}
          maxReconnectAttempts={5}
          onManualReconnect={handleManualReconnect}
          isMobileOpen={isMobileSidebarOpen}
          onMobileClose={() => setIsMobileSidebarOpen(false)}
        />

        {/* Enterprise Sidebar - Only show in non-broadcaster and non-organization mode */}
        {!broadcasterMode && !showOrganizationSettings && (
          <EnterpriseSidebar
            currentEnterprise={currentEnterprise}
            onEnterpriseChange={handleEnterpriseChange}
            onClose={handleCloseEnterpriseSidebar}
            isVisible={showEnterpriseSidebar}
          />
        )}

        {/* Main Content Area */}
        <div
          className={cn(
            "flex flex-col flex-1 transition-all duration-300 ease-in-out min-h-0",
          )}
        >
          {/* Top Navbar with Animation */}
          <AnimatePresence>
            {shouldShowTopNavbar && (
              <motion.div
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -100, opacity: 0 }}
                transition={{
                  duration: 0.3,
                  ease: "easeInOut",
                }}
              >
                <TopNavbar
                  currentEnterprise={currentEnterprise}
                  onEnterpriseChange={handleEnterpriseChange}
                  isSidebarCollapsed={
                    isSidebarCollapsed || showEnterpriseSidebar
                  }
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Content */}
          <div
            className={cn(
              "flex-1 transition-all duration-300 overflow-auto scrollbar-thin flex flex-col",
              !showComponentsPage && "mt-2",
            )}
          >
            <div className="flex-1">
              {renderContent()}
            </div>
            
            {/* Copyright Bar - Part of main content flow */}
            <CopyrightBar />
          </div>
        </div>

        {/* Fixed Action Buttons - only show when not in components page or agent creation/viewing */}
        {!showComponentsPage &&
          !showCreateAgent &&
          !selectedAgentType &&
          !viewingAgentId &&
          !showOrganizationSettings &&
          !showNoPermissionPage && (
            <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-50">
              {/* Connection Status Test Button */}
              <motion.button
                onClick={() => {
                  // Cycle through connection states
                  if (connectionStatus === 'SUCCESS') {
                    setConnectionStatus('ERROR');
                  } else if (connectionStatus === 'ERROR') {
                    setConnectionStatus('PENDING');
                  } else {
                    setConnectionStatus('SUCCESS');
                  }
                }}
                className={cn(
                  "w-14 h-14 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center",
                  connectionStatus === 'SUCCESS' && "bg-green-500 hover:bg-green-600",
                  connectionStatus === 'ERROR' && "bg-red-500 hover:bg-red-600",
                  connectionStatus === 'PENDING' && "bg-yellow-500 hover:bg-yellow-600"
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 1.6,
                  type: "spring",
                  stiffness: 200,
                }}
                title={`Connection: ${connectionStatus} (Click to change)`}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
                  />
                </svg>
              </motion.button>

              {/* No Permission Test Button */}
              <motion.button
                onClick={handleShowNoPermission}
                className="w-14 h-14 bg-destructive hover:bg-destructive/90 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 1.4,
                  type: "spring",
                  stiffness: 200,
                }}
                title="Test No Permission Page"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m0 0v2m0-2h2m-2 0H10m9-9a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12H9"
                  />
                </svg>
              </motion.button>

              {/* Auth/Login Button */}
              <motion.button
                onClick={handleToggleAuthPage}
                className="w-14 h-14 bg-brand-accent hover:bg-brand-accent/90 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 1.2,
                  type: "spring",
                  stiffness: 200,
                }}
                title="Toggle Login/Auth"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </motion.button>

              {/* Components Button */}
              <motion.button
                onClick={handleShowComponents}
                className="w-14 h-14 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 1,
                  type: "spring",
                  stiffness: 200,
                }}
                title="View Components"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2 2v2M7 7h10"
                  />
                </svg>
              </motion.button>
            </div>
          )}
      </div>
    </DarkModeProvider>
  );
}

export default function App() {
  return (
    <SnackbarProvider
      maxSnack={4}
      autoHideDuration={5000}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      Components={{
        success: CustomSnackbar,
        error: CustomSnackbar,
        warning: CustomSnackbar,
        info: CustomSnackbar,
        achievement: CustomSnackbar,
        saved: CustomSnackbar,
        uploaded: CustomSnackbar,
        deleted: CustomSnackbar,
        loading: CustomSnackbar,
        message: CustomSnackbar,
        user: CustomSnackbar,
        notification: CustomSnackbar,
        system: CustomSnackbar,
        updated: CustomSnackbar,
        security: CustomSnackbar,
        payment: CustomSnackbar,
        analytics: CustomSnackbar,
        network: CustomSnackbar,
        pending: CustomSnackbar,
        alert: CustomSnackbar,
      }}
    >
      <NavbarProvider>
        <AgentsProvider>
          <EnterprisesProvider>
            <WhatsAppIntegrationProvider>
              <EnterpriseProvider>
                <InternalPersonaProvider>
                  <InternalConsultationProvider>
                    <AppContent />
                  </InternalConsultationProvider>
                </InternalPersonaProvider>
              </EnterpriseProvider>
            </WhatsAppIntegrationProvider>
          </EnterprisesProvider>
        </AgentsProvider>
      </NavbarProvider>
    </SnackbarProvider>
  );
}