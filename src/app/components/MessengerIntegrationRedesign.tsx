'use client'
import { enqueueSnackbar } from "notistack";
import React, { useContext, useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { 
  ArrowLeft, 
  ExternalLink,
  CheckCircle2,
  Loader2,
  QrCode,
  Calendar,
  User,
  Clock,
  Activity,
  MessageCircle,
  Facebook,
  AlertCircle,
  X
} from "lucide-react";
import QRCode from "react-qr-code";

// Type definitions - keep original names
type FbOnboardStatus = 'NOT_STARTED' | 'STARTED' | 'AUTH_CODE_RECEIVED' | 'ERROR' | 'COMPLETED';

interface EnterpriseFbMessengerConfig {
  pageName: string;
  status: string;
  createdOn: string;
  lastUpdateOn: string;
}

interface TryFbMessengerConfig {
  name: string;
  messengerLink: string;
}

interface MetaConfig {
  appId: string;
  fbMessengerConfigId: string;
}

interface MetaConfigsResponse {
  metaConfig: MetaConfig;
  enterpriseFbConfig?: EnterpriseFbMessengerConfig;
  tryMessengerConfig: TryFbMessengerConfig;
  tryWhatsAppConfig?: any;
}

interface FacebookPage {
  accessToken: string;
  pageName: string;
  pageId: string;
}

export default function MessengerIntegrationRedesign() {
  // DEV MODE: Toggle between states for UI testing
  // NOTE: This is for UI display testing only, not actual logic
  const [devState, setDevState] = useState<FbOnboardStatus>('COMPLETED');

  // Mock data - in real implementation, this comes from API
  const mockMetaConfig: MetaConfigsResponse = {
    metaConfig: {
      appId: "123456789",
      fbMessengerConfigId: "config-123"
    },
    enterpriseFbConfig: {
      pageName: "MyBusiness Official",
      status: "Active",
      createdOn: "Jan 15, 2024",
      lastUpdateOn: "Mar 10, 2024"
    },
    tryMessengerConfig: {
      name: "MyBot",
      messengerLink: "https://m.me/test-page-id"
    }
  };

  const mockPageList: FacebookPage[] = [
    { pageId: "1", pageName: "MyBusiness Official", accessToken: "token1" },
    { pageId: "2", pageName: "Customer Support Page", accessToken: "token2" },
    { pageId: "3", pageName: "Sales Team", accessToken: "token3" }
  ];

  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header Section - Full Width */}
      <div className="p-6 pt-8 xs:p-5 md:p-10 border-b border-border bg-background">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <Button
              variant="ghost"
              onClick={handleBack}
              className="text-brand-primary hover:text-brand-primary-dark hover:bg-brand-primary/5 mb-4 -ml-3"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h2 className="text-brand-neutral-dark mb-2">
              Messenger Integration
            </h2>
            <p className="text-brand-neutral max-w-3xl">
              Manage Facebook Messenger chats for quick responses, reducing distractions and boosting productivity.
            </p>
          </div>

          {/* DEV MODE: State Toggle for UI Testing */}
          <div className="flex items-center gap-2 p-2 bg-muted rounded-lg border border-border shrink-0">
            <span className="text-xs text-muted-foreground px-2">Dev Mode:</span>
            <select
              value={devState}
              onChange={(e) => setDevState(e.target.value as FbOnboardStatus)}
              className="text-xs px-3 py-1.5 border border-border rounded bg-background text-foreground"
            >
              <option value="NOT_STARTED">Not Started</option>
              <option value="STARTED">Processing</option>
              <option value="AUTH_CODE_RECEIVED">Page Selection</option>
              <option value="COMPLETED">Connected</option>
              <option value="ERROR">Error</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content Section - Full Width */}
      <div className="flex-1 p-6 pt-6 xs:p-5 md:p-10 md:pt-6 overflow-auto scrollbar-thin">
        {devState === 'NOT_STARTED' && (
          <FbEmbeddedFlow 
            config={mockMetaConfig} 
            fbInitDone={true}
          />
        )}
        {devState === 'STARTED' && <ProcessingView />}
        {devState === 'AUTH_CODE_RECEIVED' && (
          <FbPageSelectionView 
            authToken="mock-auth-token"
            onIntegrationComplete={() => console.log("Integration complete")}
            pageList={mockPageList}
          />
        )}
        {devState === 'COMPLETED' && (
          <ExistingConfigView 
            config={mockMetaConfig.enterpriseFbConfig!}
            tryMessenger={mockMetaConfig.tryMessengerConfig}
          />
        )}
        {devState === 'ERROR' && <ErrorView />}
      </div>
    </div>
  );
}

// ==================== NOT STARTED VIEW (Original FbEmbeddedFlow) ====================
function FbEmbeddedFlow({ config, fbInitDone }: { config: MetaConfigsResponse, fbInitDone: boolean }) {
  // NOTE: In real implementation, launchMetaSignIn would call FB.login()
  const launchMetaSignIn = () => {
    console.log("Launch Meta sign in - actual FB SDK call would go here");
    // FB.login() would be called here in real implementation
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Test Your Bot */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Test your AI Agent on Messenger
            </h3>
            <p className="text-brand-neutral">
              Scan to test your {config.tryMessengerConfig?.name} bot in Messenger
            </p>
          </div>

          {/* QR Code Card */}
          <Card className="shadow-lg border-border bg-gradient-to-br from-blue-50/50 to-cyan-50/50 dark:from-blue-950/10 dark:to-cyan-950/10">
            <CardContent className="p-8">
              <div className="flex flex-col items-center space-y-6">
                {/* QR Code Display */}
                <div className="bg-background p-6 rounded-xl shadow-md border border-border">
                  <FbMessengerQRandLink data={config.tryMessengerConfig} />
                </div>
                
                <p className="text-sm text-brand-neutral text-center">
                  Scan with your phone camera to test
                </p>

                {/* Or Divider */}
                <div className="relative w-full">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-3 text-brand-neutral">Or</span>
                  </div>
                </div>

                {/* Open Link Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-md"
                  size="lg"
                  onClick={() => window.open(config.tryMessengerConfig.messengerLink, "_blank")}
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Open in Messenger
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Connect Your Account */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Integrate to your Messenger
            </h3>
            <p className="text-brand-neutral">
              Connect your Meta Business Account
            </p>
          </div>

          {/* Connection Card */}
          <Card className="shadow-lg border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl flex items-center justify-center">
                  <Facebook className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-brand-neutral-dark">Connect Facebook</CardTitle>
                  <p className="text-sm text-brand-neutral mt-1">
                    Link your business account to get started
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Benefits List */}
              <div className="space-y-3">
                <BenefitItem 
                  icon={<MessageCircle className="w-5 h-5 text-brand-primary" />}
                  title="Automated Responses"
                  description="Reply to messages instantly with AI-powered conversations"
                />
                <BenefitItem 
                  icon={<Activity className="w-5 h-5 text-brand-accent" />}
                  title="24/7 Availability"
                  description="Never miss a customer message, day or night"
                />
                <BenefitItem 
                  icon={<CheckCircle2 className="w-5 h-5 text-chart-3" />}
                  title="Seamless Integration"
                  description="Connect in minutes with simple authentication"
                />
              </div>

              {/* Connect Button - NOTE: Actual FB.login() call would go here */}
              <div className="pt-2">
                <Button 
                  className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white shadow-md"
                  size="lg"
                  onClick={launchMetaSignIn}
                  disabled={!fbInitDone}
                >
                  <Facebook className="w-5 h-5 mr-2" />
                  {fbInitDone ? "Login With Facebook" : "Loading Facebook SDK..."}
                </Button>
              </div>

              {/* Note */}
              <div className="bg-brand-secondary rounded-lg p-4 border border-border">
                <p className="text-sm text-brand-neutral">
                  <strong className="text-brand-neutral-dark">Note:</strong> You'll be redirected to Facebook for authentication. After approval, you'll return to select your page.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ==================== PROCESSING VIEW (STARTED state) ====================
function ProcessingView() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg border-border">
        <CardContent className="p-12">
          {/* Animated Icon */}
          <div className="relative mb-8 inline-block mx-auto block">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl flex items-center justify-center animate-pulse mx-auto">
              <MessageCircle className="w-10 h-10 text-blue-600" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-blue-100 dark:bg-blue-950 rounded-full flex items-center justify-center border-4 border-background">
              <Loader2 className="w-6 h-6 text-brand-primary animate-spin" />
            </div>
          </div>

          {/* Content */}
          <div className="text-center">
            <h2 className="mb-4 text-brand-neutral-dark">
              Facebook Messenger Configuration in progress
            </h2>
            <p className="text-brand-neutral mb-8">
              Please wait while we configure your Messenger integration. This may take a few moments...
            </p>

            {/* Progress Steps */}
            <div className="space-y-3 max-w-sm mx-auto">
              <ProcessingStep label="Authenticating with Facebook" status="complete" />
              <ProcessingStep label="Fetching page list" status="processing" />
              <ProcessingStep label="Configuring webhooks" status="pending" />
              <ProcessingStep label="Testing connection" status="pending" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ==================== PAGE SELECTION VIEW (AUTH_CODE_RECEIVED state) ====================
function FbPageSelectionView({ 
  authToken, 
  onIntegrationComplete,
  pageList: mockPageList
}: { 
  authToken: string;
  onIntegrationComplete: () => void;
  pageList?: FacebookPage[];
}) {
  // NOTE: In real implementation, this would fetch pages from Facebook API
  type FbPageStatusStatus = 'STARTED' | 'COMPLETED' | 'EMPTY' | 'ERROR';
  const [pageSelectStatus, setPageSelectStatus] = useState<FbPageStatusStatus>('COMPLETED');
  const [pageList, setPageList] = useState<FacebookPage[]>(mockPageList || []);
  const [selectedPageId, setSelectedPageId] = useState(mockPageList?.[0]?.pageId || '');

  // NOTE: Real implementation would call Facebook Graph API
  const getFbPageList = async (authCode: string) => {
    // const response = await fetch('https://graph.facebook.com/me/accounts', ...)
    console.log("Fetch page list from Facebook - actual API call would go here");
  };

  const handlePageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedPageId(event.target.value);
  };

  // NOTE: Real implementation would call backend API to link page
  const linkFacebookPage = async () => {
    console.log("Link Facebook page - actual API call would go here", selectedPageId);
    // const response = await fetch(`/adminv2/api/${enterprise?.id}/fb-embedded-link-page`, ...)
    onIntegrationComplete();
  };

  if (pageSelectStatus === 'STARTED') {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg border-border">
          <CardContent className="p-12 text-center">
            <Loader2 className="w-12 h-12 text-brand-primary animate-spin mx-auto mb-4" />
            <h3 className="text-brand-neutral-dark mb-2">Loading Your Pages</h3>
            <p className="text-brand-neutral">
              Please wait while we load your Facebook pages list...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (pageSelectStatus === 'EMPTY') {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg border-border">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Facebook className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-brand-neutral-dark mb-2">No Facebook Pages Found</h3>
            <p className="text-brand-neutral">
              Please create a Facebook Page and try again.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (pageSelectStatus === 'ERROR') {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg border-border border-destructive/20">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <X className="w-8 h-8 text-destructive" />
            </div>
            <h3 className="text-brand-neutral-dark mb-2">Page Selection Failed</h3>
            <p className="text-brand-neutral mb-6">
              Please try again or contact support if the issue persists.
            </p>
            <Button variant="outline" onClick={() => setPageSelectStatus('COMPLETED')}>
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // COMPLETED state - Show page selection
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg border-border">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl flex items-center justify-center">
              <Facebook className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-brand-neutral-dark">Select Your Facebook Page</CardTitle>
              <p className="text-sm text-brand-neutral mt-1">
                Choose the page to link with your Messenger bot
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Page Selection */}
          <div>
            <label htmlFor="pages" className="block text-sm text-brand-neutral mb-3">
              Choose your Facebook Page to Link:
            </label>
            <select 
              id="pages" 
              name="pages" 
              value={selectedPageId} 
              onChange={handlePageChange}
              className="w-full px-4 py-3 text-base border border-border bg-input rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
            >
              {pageList.map((page, index) => (
                <option key={index} value={page.pageId}>
                  {page.pageName}
                </option>
              ))}
            </select>
          </div>

          {/* Selected Page Preview */}
          {selectedPageId && (
            <div className="bg-brand-secondary rounded-lg p-4 border border-border">
              <h4 className="text-sm text-brand-neutral-dark mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-accent" />
                Selected Page
              </h4>
              <p className="text-sm text-brand-neutral">
                {pageList.find(p => p.pageId === selectedPageId)?.pageName}
              </p>
            </div>
          )}

          {/* Link Button - NOTE: Actual API call would go here */}
          <Button 
            onClick={linkFacebookPage}
            className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white shadow-md"
            size="lg"
          >
            <Facebook className="w-5 h-5 mr-2" />
            Link Page
          </Button>

          {/* Info Note */}
          <div className="bg-muted rounded-lg p-4">
            <p className="text-xs text-brand-neutral">
              After linking, your bot will be able to receive and respond to messages on this page.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ==================== CONNECTED VIEW (COMPLETED state - Original ExistingConfigView) ====================
function ExistingConfigView({ 
  config, 
  tryMessenger 
}: { 
  config: EnterpriseFbMessengerConfig;
  tryMessenger: TryFbMessengerConfig;
}) {
  return (
    <div className="space-y-6">
      {/* Connection Status Banner */}
      <Card className="shadow-sm border-border bg-brand-accent/5">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-accent/10 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-brand-accent" />
              </div>
              <div>
                <h4 className="text-brand-neutral-dark">Messenger Connected</h4>
                <p className="text-sm text-brand-neutral">
                  {config.pageName} • Last updated {config.lastUpdateOn}
                </p>
              </div>
            </div>
            <Badge variant="outline" className="bg-brand-accent/10 text-brand-accent border-brand-accent/20">
              {config.status}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Your AI Agent on Messenger */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Your AI Agent on Messenger
            </h3>
            <p className="text-brand-neutral">
              Scan to chat with your {tryMessenger?.name} bot in Messenger
            </p>
          </div>

          {/* QR Code Card */}
          <Card className="shadow-lg border-border bg-gradient-to-br from-blue-50/50 to-cyan-50/50 dark:from-blue-950/10 dark:to-cyan-950/10">
            <CardContent className="p-8">
              <div className="flex flex-col items-center space-y-6">
                {/* QR Code Display */}
                <div className="bg-background p-6 rounded-xl shadow-md border border-border">
                  <FbMessengerQRandLink data={tryMessenger} />
                </div>
                
                <p className="text-sm text-brand-neutral text-center">
                  Scan with your phone camera
                </p>

                {/* Or Divider */}
                <div className="relative w-full">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-3 text-brand-neutral">Or</span>
                  </div>
                </div>

                {/* Open Link Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-md"
                  onClick={() => window.open(tryMessenger.messengerLink, "_blank")}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Open in Messenger
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Account Details */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Account Details
            </h3>
            <p className="text-brand-neutral">
              Connected account information
            </p>
          </div>

          {/* Account Info Card */}
          <Card className="shadow-lg border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                  <Facebook className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-brand-neutral-dark">Facebook Page</CardTitle>
                  <p className="text-sm text-brand-neutral mt-1">
                    Connection details and settings
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Account Info Grid */}
              <div className="space-y-3">
                <AccountInfoRow 
                  label="Page Name" 
                  value={config.pageName}
                  icon={<User className="w-4 h-4 text-brand-neutral" />}
                />
                <AccountInfoRow 
                  label="Status" 
                  value={config.status}
                  badge={true}
                  badgeColor="bg-brand-accent/10 text-brand-accent"
                />
                <AccountInfoRow 
                  label="Created On" 
                  value={config.createdOn}
                  icon={<Calendar className="w-4 h-4 text-brand-neutral" />}
                />
                <AccountInfoRow 
                  label="Last Updated On" 
                  value={config.lastUpdateOn}
                  icon={<Clock className="w-4 h-4 text-brand-neutral" />}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ==================== ERROR VIEW ====================
function ErrorView() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg border-border border-destructive/20">
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-destructive" />
          </div>
          <h3 className="text-brand-neutral-dark mb-2">Configuration Failed</h3>
          <p className="text-brand-neutral mb-6">
            There was an error configuring your Facebook Messenger integration. Please try again or contact support.
          </p>
          <Button variant="outline" className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white">
            Try Again
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// ==================== QR CODE COMPONENT (Original FbMessengerQRandLink) ====================
function FbMessengerQRandLink({ data }: { data: TryFbMessengerConfig }) {
  if (data) {
    return (
      <QRCode
        size={220}
        value={data.messengerLink}
        className="w-full h-auto"
      />
    );
  } else {
    return null;
  }
}

// ==================== HELPER COMPONENTS ====================

function BenefitItem({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start gap-3 p-3 bg-background rounded-lg border border-border">
      <div className="mt-0.5">{icon}</div>
      <div>
        <h4 className="text-sm text-brand-neutral-dark">{title}</h4>
        <p className="text-xs text-brand-neutral">{description}</p>
      </div>
    </div>
  );
}

function ProcessingStep({ label, status }: { label: string; status: "complete" | "processing" | "pending" }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border">
      {status === "complete" && <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0" />}
      {status === "processing" && <Loader2 className="w-5 h-5 text-brand-primary animate-spin shrink-0" />}
      {status === "pending" && <div className="w-5 h-5 rounded-full border-2 border-border shrink-0" />}
      <span className={`text-sm ${status === "pending" ? "text-brand-neutral" : "text-brand-neutral-dark"}`}>
        {label}
      </span>
    </div>
  );
}

function AccountInfoRow({ 
  label, 
  value, 
  icon, 
  badge, 
  badgeColor
}: { 
  label: string; 
  value: string; 
  icon?: React.ReactNode; 
  badge?: boolean;
  badgeColor?: string;
}) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm text-brand-neutral">{label}</span>
      </div>
      {badge ? (
        <Badge variant="outline" className={`${badgeColor} border-transparent`}>
          {value}
        </Badge>
      ) : (
        <span className="text-sm text-brand-neutral-dark">{value}</span>
      )}
    </div>
  );
}
