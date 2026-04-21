"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { 
  ArrowLeft, 
  CheckCircle2,
  Loader2,
  Trash2,
  Shield,
  Video,
  ListChecks,
  Lightbulb,
  ExternalLink,
  User,
  Calendar,
  Clock,
  Copy,
  Check
} from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";
import { enqueueSnackbar } from "notistack";

// State types for the integration
type IntegrationState = "not-connected" | "processing" | "connected";

export default function TikTokIntegrationRedesign() {
  // DEV MODE: Toggle between states for UI testing
  const [devState, setDevState] = useState<IntegrationState>("not-connected");
  const [showRemoveDialog, setShowRemoveDialog] = useState(false);

  const handleBack = () => {
    window.history.back();
  };

  const handleRemoveAccount = () => {
    console.log("Remove TikTok account");
    setShowRemoveDialog(false);
    setDevState("not-connected");
  };

  const handleConnect = () => {
    console.log("Connecting to TikTok...");
    setDevState("processing");
    // Simulate connection process
    setTimeout(() => {
      setDevState("connected");
    }, 3000);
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
              TikTok Integration
            </h2>
            <p className="text-brand-neutral max-w-3xl">
              Connect with your TikTok audience through automated responses and personalized interactions. Engage users instantly and boost your brand presence.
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

      {/* Content Section - Full Width Two Column Layout */}
      <div className="flex-1 p-6 pt-6 xs:p-5 md:p-10 md:pt-6 overflow-auto scrollbar-thin">
        {devState === "not-connected" && <NotConnectedView onConnect={handleConnect} />}
        {devState === "processing" && <ProcessingView />}
        {devState === "connected" && (
          <ConnectedView onRemove={() => setShowRemoveDialog(true)} />
        )}
      </div>

      {/* Remove Account Confirmation Dialog */}
      <AlertDialog open={showRemoveDialog} onOpenChange={setShowRemoveDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Remove TikTok Account</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove your TikTok account? This action will disconnect your TikTok integration and cannot be undone. Please confirm if you wish to proceed.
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
function NotConnectedView({ onConnect }: { onConnect: () => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Simple Integration Card */}
        <div className="space-y-6">
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/10 to-pink-500/10 rounded-xl flex items-center justify-center">
                    <Video className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h4 className="text-brand-neutral-dark">
                      Connect to TikTok
                    </h4>
                  </div>
                </div>
                <p className="text-sm text-brand-neutral">
                  Integrate your TikTok Business Account to automate responses and engage with your audience 24/7
                </p>
              </div>

              {/* Connect Button */}
              <Button 
                className="w-full bg-gradient-to-r from-cyan-500 to-pink-500 hover:from-cyan-600 hover:to-pink-600 text-white shadow-md"
                size="lg"
                onClick={onConnect}
              >
                <Video className="w-5 h-5 mr-2" />
                Connect to TikTok
              </Button>

              {/* Note */}
              <div className="bg-brand-secondary rounded-lg p-4 border border-border">
                <p className="text-sm text-brand-neutral">
                  <strong className="text-brand-neutral-dark">Note:</strong> You'll be redirected to TikTok to authorize Sprout. Once complete, you'll return here automatically.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Helpful Info Cards */}
        <div className="space-y-6">
          {/* Requirements Card */}
          <Card className="shadow-lg border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-brand-primary" />
                <CardTitle className="text-brand-neutral-dark">Requirements</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <RequirementItem text="TikTok Business Account" />
                <RequirementItem text="Admin access to the account" />
                <RequirementItem text="Advertiser ID from TikTok Ads Manager" />
              </ul>
            </CardContent>
          </Card>

          {/* Setup Guide Card */}
          <Card className="shadow-lg border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-brand-primary" />
                <CardTitle className="text-brand-neutral-dark">Setup Guide</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <SetupStep 
                number={1}
                title="Click 'Connect to TikTok'"
                description="Start the authorization process"
              />
              <SetupStep 
                number={2}
                title="Authorize Sprout"
                description="Grant necessary permissions in TikTok"
              />
              <SetupStep 
                number={3}
                title="Start Managing Messages"
                description="Begin engaging with your audience"
              />
            </CardContent>
          </Card>

          {/* Benefits Card */}
          <Card className="shadow-lg border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-brand-accent" />
                <CardTitle className="text-brand-neutral-dark">Benefits</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <BenefitItem 
                  title="Automated Responses"
                  description="Reply to messages instantly with AI"
                />
                <BenefitItem 
                  title="24/7 Availability"
                  description="Never miss a customer message"
                />
                <BenefitItem 
                  title="Higher Engagement"
                  description="Increase response rates to 95%+"
                />
              </ul>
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
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-500/10 to-pink-500/10 rounded-2xl flex items-center justify-center animate-pulse mx-auto">
              <Video className="w-10 h-10 text-cyan-600" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-blue-100 dark:bg-blue-950 rounded-full flex items-center justify-center border-4 border-background">
              <Loader2 className="w-6 h-6 text-brand-primary animate-spin" />
            </div>
          </div>

          {/* Content */}
          <div className="text-center">
            <h2 className="mb-4 text-brand-neutral-dark">
              Connecting to TikTok
            </h2>
            <p className="text-brand-neutral mb-8">
              Please wait while we configure your TikTok integration. This may take a few moments...
            </p>

            {/* Progress Steps */}
            <div className="space-y-3 max-w-sm mx-auto">
              <ProcessingStep label="Authenticating with TikTok" status="complete" />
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
function ConnectedView({ onRemove }: { onRemove: () => void }) {
  // Mock connected data
  const accountName = "My TikTok Business";
  const advertiserId = "1234567890";
  const connectedDate = "January 15, 2025";
  const status = "Active";

  const [copiedAdvertiserId, setCopiedAdvertiserId] = useState(false);

  const handleCopyAdvertiserId = () => {
    navigator.clipboard.writeText(advertiserId);
    setCopiedAdvertiserId(true);
    enqueueSnackbar('Advertiser ID copied to clipboard', { variant: 'success' });
    setTimeout(() => setCopiedAdvertiserId(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Simple Connection Status Banner */}
      <Card className="shadow-sm border-border bg-brand-accent/5">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-accent/10 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-brand-accent" />
              </div>
              <div>
                <h4 className="text-brand-neutral-dark">TikTok Connected</h4>
                <p className="text-sm text-brand-neutral">
                  Your TikTok account is connected and active
                </p>
              </div>
            </div>
            <Badge variant="outline" className="bg-brand-accent/10 text-brand-accent border-brand-accent/20">
              ACTIVE
            </Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Account Details */}
        <div className="space-y-6">
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <h4 className="text-brand-neutral-dark">Account Details</h4>
                <p className="text-sm text-brand-neutral">
                  Your connected TikTok account information
                </p>
              </div>

              {/* Account Name */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Account Name</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-brand-neutral" />
                    <span className="text-sm text-brand-neutral-dark">
                      {accountName}
                    </span>
                  </div>
                </div>
              </div>

              {/* Advertiser ID with Copy */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Advertiser ID</Label>
                <div className="flex items-center gap-2">
                  <div className="bg-muted p-3 rounded-lg border border-border flex-1">
                    <code className="text-xs text-brand-neutral-dark">
                      {advertiserId}
                    </code>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleCopyAdvertiserId}
                    className="shrink-0"
                  >
                    {copiedAdvertiserId ? (
                      <Check className="w-4 h-4 text-brand-accent" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Status */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Status</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <Badge variant="outline" className="bg-brand-accent/10 text-brand-accent border-brand-accent/20">
                    {status}
                  </Badge>
                </div>
              </div>

              {/* Connected On */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Connected On</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-brand-neutral" />
                    <span className="text-sm text-brand-neutral-dark">
                      {connectedDate}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 space-y-3 border-t border-border">
                <Button 
                  variant="outline"
                  className="w-full"
                  onClick={() => window.open("https://ads.tiktok.com", "_blank")}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open TikTok Ads Manager
                </Button>
                
                <Button 
                  variant="destructive"
                  className="w-full"
                  onClick={onRemove}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove TikTok Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Info Cards */}
        <div className="space-y-6">
          {/* What's Next Card */}
          <Card className="shadow-lg border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-brand-accent" />
                <CardTitle className="text-brand-neutral-dark">What's Next?</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <NextStepItem 
                  title="Configure Your AI Agent"
                  description="Set up responses and conversation flows"
                />
                <NextStepItem 
                  title="Test Your Integration"
                  description="Send test messages to verify everything works"
                />
                <NextStepItem 
                  title="Monitor Performance"
                  description="Track engagement and response metrics"
                />
              </ul>
            </CardContent>
          </Card>

          {/* Tips Card */}
          <Card className="shadow-lg border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-brand-primary" />
                <CardTitle className="text-brand-neutral-dark">Important Information</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-brand-neutral">
                <p>
                  <strong className="text-brand-neutral-dark">Keep credentials secure:</strong> Never share your Advertiser ID or access tokens with unauthorized parties.
                </p>
                <p>
                  <strong className="text-brand-neutral-dark">Monitor activity:</strong> Regularly check your TikTok account for any unusual activity or messages.
                </p>
                <p>
                  <strong className="text-brand-neutral-dark">Stay compliant:</strong> Ensure your automated responses follow TikTok's community guidelines and terms of service.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ==================== HELPER COMPONENTS ====================

function RequirementItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
      <span className="text-sm text-brand-neutral">{text}</span>
    </li>
  );
}

function SetupStep({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-6 h-6 bg-brand-primary text-white rounded-full flex items-center justify-center shrink-0 text-sm">
        {number}
      </div>
      <div>
        <h4 className="text-sm text-brand-neutral-dark">{title}</h4>
        <p className="text-xs text-brand-neutral">{description}</p>
      </div>
    </div>
  );
}

function BenefitItem({ title, description }: { title: string; description: string }) {
  return (
    <li className="flex items-start gap-3">
      <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
      <div>
        <h4 className="text-sm text-brand-neutral-dark">{title}</h4>
        <p className="text-xs text-brand-neutral">{description}</p>
      </div>
    </li>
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

function NextStepItem({ title, description }: { title: string; description: string }) {
  return (
    <li className="flex items-start gap-3">
      <div className="w-5 h-5 rounded-full border-2 border-brand-primary shrink-0 mt-0.5" />
      <div>
        <h4 className="text-sm text-brand-neutral-dark">{title}</h4>
        <p className="text-xs text-brand-neutral">{description}</p>
      </div>
    </li>
  );
}
