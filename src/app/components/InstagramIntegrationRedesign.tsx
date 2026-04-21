import React, { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { 
  ArrowLeft, 
  ExternalLink,
  Instagram,
  CheckCircle2,
  AlertCircle,
  Loader2,
  QrCode,
  Trash2,
  X,
  Calendar,
  User,
  Shield,
  Activity,
  RefreshCw,
  Link as LinkIcon,
  TrendingUp,
  MessageSquare,
  Zap,
  Clock,
  BarChart3,
  Users
} from "lucide-react";
import QRCode from "react-qr-code";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";

// Mock data types (matching actual API structure)
interface InstagramConfig {
  userName: string;
  igUserName: string;
  accountType: string;
  status: string;
  createdOn: string;
  lastUpdateOn: string;
  userId: string;
}

interface TryInstagramConfig {
  name: string;
  instagramLink: string;
  instagramBusinessLoginLink: string;
}

interface InstagramStats {
  messagesReceived: number;
  messagesReplied: number;
  responseRate: number;
  lastSyncTime: string;
  connectionHealth: "excellent" | "good" | "warning" | "error";
}

// State types for the integration
type IntegrationState = "not-connected" | "processing" | "connected";

export default function InstagramIntegrationRedesign() {
  // DEV MODE: Toggle between states for UI testing
  // NOTE: This is for UI display testing only, not actual logic
  const [devState, setDevState] = useState<IntegrationState>("connected");
  const [showRemoveDialog, setShowRemoveDialog] = useState(false);

  // Mock data - in real implementation, this comes from API
  const mockConnectedConfig: InstagramConfig = {
    userName: "Sarah Johnson",
    igUserName: "@mybusiness.official",
    accountType: "Business",
    status: "Active",
    createdOn: "Jan 15, 2024",
    lastUpdateOn: "Mar 10, 2024",
    userId: "123456789"
  };

  const mockTryConfig: TryInstagramConfig = {
    name: "MyBot",
    instagramLink: "https://instagram.com/test-bot-link",
    instagramBusinessLoginLink: "https://instagram.com/oauth/authorize"
  };

  const mockStats: InstagramStats = {
    messagesReceived: 1247,
    messagesReplied: 1189,
    responseRate: 95.3,
    lastSyncTime: "2 minutes ago",
    connectionHealth: "excellent"
  };

  const handleBack = () => {
    window.history.back();
  };

  const handleRemoveAccount = () => {
    // NOTE: Actual removal logic would go here
    console.log("Remove Instagram account");
    setShowRemoveDialog(false);
    // After successful removal, would change state to "not-connected"
  };

  const handleReconnect = () => {
    // NOTE: Actual reconnection logic would go here
    console.log("Reconnect Instagram account");
  };

  const handleTestConnection = () => {
    // NOTE: Actual test connection logic would go here
    console.log("Test Instagram connection");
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
              Instagram Integration
            </h2>
            <p className="text-brand-neutral max-w-3xl">
              Engage your audience with instant replies and personalized product recommendations through DMs. Strengthen relationships and boost conversions.
            </p>
          </div>

          {/* DEV MODE: State Toggle for UI Testing */}
          <div className="flex items-center gap-2 p-2 bg-muted rounded-lg border border-border shrink-0">
            <span className="text-xs text-muted-foreground px-2">Dev Mode:</span>
            <select
              value={devState}
              onChange={(e) => setDevState(e.target.value as IntegrationState)}
              className="text-xs px-3 py-1.5 border border-border rounded bg-background text-foreground"
            >
              <option value="not-connected">Not Connected</option>
              <option value="processing">Processing</option>
              <option value="connected">Connected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content Section - Full Width */}
      <div className="flex-1 p-6 pt-6 xs:p-5 md:p-10 md:pt-6 overflow-auto scrollbar-thin">
        {devState === "not-connected" && <NotConnectedView tryConfig={mockTryConfig} />}
        {devState === "processing" && <ProcessingView />}
        {devState === "connected" && (
          <ConnectedView 
            config={mockConnectedConfig}
            tryConfig={mockTryConfig}
            stats={mockStats}
            onRemove={() => setShowRemoveDialog(true)}
            onReconnect={handleReconnect}
            onTestConnection={handleTestConnection}
          />
        )}
      </div>

      {/* Remove Account Confirmation Dialog */}
      <AlertDialog open={showRemoveDialog} onOpenChange={setShowRemoveDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Remove Instagram Account</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove your Instagram account? This action will permanently delete your account and cannot be undone. Please confirm if you wish to proceed with the deletion.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleRemoveAccount}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Remove Account
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

// ==================== NOT CONNECTED VIEW ====================
function NotConnectedView({ tryConfig }: { tryConfig: TryInstagramConfig }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Test Your Bot */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Test your AI Agent on Instagram
            </h3>
            <p className="text-brand-neutral">
              Scan to test your {tryConfig.name} bot in Instagram
            </p>
          </div>

          {/* QR Code Card */}
          <Card className="shadow-lg border-border bg-gradient-to-br from-pink-50/50 to-purple-50/50 dark:from-pink-950/10 dark:to-purple-950/10">
            <CardContent className="p-8">
              <div className="flex flex-col items-center space-y-6">
                {/* QR Code Display */}
                <div className="bg-background p-6 rounded-xl shadow-md border border-border">
                  <QRCode
                    size={220}
                    value={tryConfig.instagramLink}
                    className="w-full h-auto"
                  />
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
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white shadow-md"
                  size="lg"
                  onClick={() => window.open(tryConfig.instagramLink, "_blank")}
                >
                  <Instagram className="w-5 h-5 mr-2" />
                  Open in Instagram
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
              Integrate to your Instagram
            </h3>
            <p className="text-brand-neutral">
              Connect your Instagram Account
            </p>
          </div>

          {/* Connection Card */}
          <Card className="shadow-lg border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500/10 to-purple-500/10 rounded-xl flex items-center justify-center">
                  <LinkIcon className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <CardTitle className="text-brand-neutral-dark">Connect Your Instagram</CardTitle>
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
                  icon={<MessageSquare className="w-5 h-5 text-brand-primary" />}
                  title="Automated Responses"
                  description="Reply to DMs instantly with AI-powered conversations"
                />
                <BenefitItem 
                  icon={<Zap className="w-5 h-5 text-brand-accent" />}
                  title="24/7 Availability"
                  description="Never miss a customer message, day or night"
                />
                <BenefitItem 
                  icon={<TrendingUp className="w-5 h-5 text-chart-3" />}
                  title="Engagement Boost"
                  description="Increase your response rate to 95%+"
                />
              </div>

              {/* Connect Button */}
              <div className="pt-2">
                <Button 
                  className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white shadow-md"
                  size="lg"
                  onClick={() => window.open(tryConfig.instagramBusinessLoginLink, "_blank")}
                >
                  <Instagram className="w-5 h-5 mr-2" />
                  Login with Instagram
                </Button>
              </div>

              {/* Note */}
              <div className="bg-brand-secondary rounded-lg p-4 border border-border">
                <p className="text-sm text-brand-neutral">
                  <strong className="text-brand-neutral-dark">Note:</strong> Click 'Login with Instagram' to begin the onboarding process. Once authentication is complete, you'll be redirected back to this dashboard.
                </p>
              </div>

              {/* Requirements */}
              <div className="bg-muted rounded-lg p-4 border border-border">
                <h4 className="text-sm text-brand-neutral-dark mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-brand-primary" />
                  Requirements
                </h4>
                <ul className="text-xs text-brand-neutral space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                    Instagram Business or Creator Account
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                    Connected Facebook Page
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                    Admin access to the account
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ==================== PROCESSING VIEW ====================
function ProcessingView() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg border-border">
        <CardContent className="p-12">
          {/* Animated Icon */}
          <div className="relative mb-8 inline-block mx-auto block">
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500/10 to-purple-500/10 rounded-2xl flex items-center justify-center animate-pulse mx-auto">
              <Instagram className="w-10 h-10 text-pink-600" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-blue-100 dark:bg-blue-950 rounded-full flex items-center justify-center border-4 border-background">
              <Loader2 className="w-6 h-6 text-brand-primary animate-spin" />
            </div>
          </div>

          {/* Content */}
          <div className="text-center">
            <h2 className="mb-4 text-brand-neutral-dark">
              Instagram Configuration in progress
            </h2>
            <p className="text-brand-neutral mb-8">
              Please wait while we configure your Instagram integration. This may take a few moments...
            </p>

            {/* Progress Steps */}
            <div className="space-y-3 max-w-sm mx-auto">
              <ProcessingStep label="Authenticating with Instagram" status="complete" />
              <ProcessingStep label="Configuring webhooks" status="processing" />
              <ProcessingStep label="Setting up message handlers" status="pending" />
              <ProcessingStep label="Testing connection" status="pending" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ==================== CONNECTED VIEW ====================
function ConnectedView({ 
  config, 
  tryConfig, 
  stats,
  onRemove,
  onReconnect,
  onTestConnection
}: { 
  config: InstagramConfig;
  tryConfig: TryInstagramConfig;
  stats: InstagramStats;
  onRemove: () => void;
  onReconnect: () => void;
  onTestConnection: () => void;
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
                <h4 className="text-brand-neutral-dark">Instagram Connected</h4>
                <p className="text-sm text-brand-neutral">
                  {config.igUserName} • Last updated {config.lastUpdateOn}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ConnectionHealthBadge health={stats.connectionHealth} />
              <Badge variant="outline" className="bg-brand-accent/10 text-brand-accent border-brand-accent/20">
                {config.status}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats - NOTE: Only displays if stats data is available */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard
            icon={<MessageSquare className="w-5 h-5 text-brand-primary" />}
            label="Messages Received"
            value={stats.messagesReceived.toLocaleString()}
            bgColor="bg-brand-primary/5"
          />
          <StatCard
            icon={<CheckCircle2 className="w-5 h-5 text-brand-accent" />}
            label="Messages Replied"
            value={stats.messagesReplied.toLocaleString()}
            bgColor="bg-brand-accent/5"
          />
          <StatCard
            icon={<BarChart3 className="w-5 h-5 text-chart-3" />}
            label="Response Rate"
            value={`${stats.responseRate}%`}
            bgColor="bg-chart-3/5"
          />
          <StatCard
            icon={<Clock className="w-5 h-5 text-chart-4" />}
            label="Last Sync"
            value={stats.lastSyncTime}
            bgColor="bg-chart-4/5"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Your AI Agent on Instagram */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Your AI Agent on Instagram
            </h3>
            <p className="text-brand-neutral">
              Scan to chat with your {tryConfig.name} bot in Instagram
            </p>
          </div>

          {/* QR Code Card */}
          <Card className="shadow-lg border-border bg-gradient-to-br from-pink-50/50 to-purple-50/50 dark:from-pink-950/10 dark:to-purple-950/10">
            <CardContent className="p-8">
              <div className="flex flex-col items-center space-y-6">
                {/* QR Code Display */}
                <div className="bg-background p-6 rounded-xl shadow-md border border-border">
                  <QRCode
                    size={220}
                    value={tryConfig.instagramLink}
                    className="w-full h-auto"
                  />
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
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white shadow-md"
                  onClick={() => window.open(tryConfig.instagramLink, "_blank")}
                >
                  <Instagram className="w-4 h-4 mr-2" />
                  Open in Instagram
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
                  <User className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <CardTitle className="text-brand-neutral-dark">Instagram Account</CardTitle>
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
                  label="User Name" 
                  value={config.userName}
                  icon={<User className="w-4 h-4 text-brand-neutral" />}
                />
                <AccountInfoRow 
                  label="Account User Name" 
                  value={config.igUserName}
                  icon={<Instagram className="w-4 h-4 text-pink-600" />}
                />
                <AccountInfoRow 
                  label="Account Type" 
                  value={config.accountType}
                  badge={true}
                  badgeColor="bg-brand-primary/10 text-brand-primary"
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

              {/* Action Buttons */}
              <div className="pt-4 space-y-3 border-t border-border">
                {/* NOTE: Test Connection button - actual logic would go in onClick */}
                <Button 
                  variant="outline"
                  className="w-full border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                  onClick={onTestConnection}
                >
                  <Activity className="w-4 h-4 mr-2" />
                  Test Connection
                </Button>
                
                {/* NOTE: Reconnect button - actual reconnection logic would go in onClick */}
                <Button 
                  variant="outline"
                  className="w-full"
                  onClick={onReconnect}
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Reconnect Account
                </Button>
                
                {/* NOTE: Remove button - triggers confirmation dialog */}
                <Button 
                  variant="destructive"
                  className="w-full"
                  onClick={onRemove}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove Instagram Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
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

function StatCard({ icon, label, value, bgColor }: { icon: React.ReactNode; label: string; value: string; bgColor: string }) {
  return (
    <Card className="shadow-sm border-border">
      <CardContent className="p-4">
        <div className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center mb-3`}>
          {icon}
        </div>
        <div className="text-brand-neutral-dark mb-1">{value}</div>
        <div className="text-xs text-brand-neutral">{label}</div>
      </CardContent>
    </Card>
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

function ConnectionHealthBadge({ health }: { health: "excellent" | "good" | "warning" | "error" }) {
  const config = {
    excellent: {
      label: "Excellent",
      className: "bg-brand-accent/10 text-brand-accent border-brand-accent/20",
      icon: <Activity className="w-3 h-3 mr-1" />
    },
    good: {
      label: "Good",
      className: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-400",
      icon: <Activity className="w-3 h-3 mr-1" />
    },
    warning: {
      label: "Warning",
      className: "bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-400",
      icon: <AlertCircle className="w-3 h-3 mr-1" />
    },
    error: {
      label: "Error",
      className: "bg-destructive/10 text-destructive border-destructive/20",
      icon: <AlertCircle className="w-3 h-3 mr-1" />
    }
  };

  const currentConfig = config[health];

  return (
    <Badge variant="outline" className={currentConfig.className}>
      {currentConfig.icon}
      {currentConfig.label}
    </Badge>
  );
}
