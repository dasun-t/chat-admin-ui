'use client'
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { 
  ArrowLeft, 
  Copy,
  CheckCircle2,
  Loader2,
  Eye,
  EyeOff,
  RefreshCw,
  Zap,
  ExternalLink,
  Workflow,
  Link2,
  Shield
} from "lucide-react";
import { enqueueSnackbar } from "notistack";

// Type definitions - keep original structure
interface ZapierApiKey {
  apiKey: string;
}

type ZapierState = 'loading' | 'not-connected' | 'connected';

export default function ZapierIntegrationRedesign() {
  // DEV MODE: Toggle between states for UI testing
  const [devState, setDevState] = useState<ZapierState>('connected');

  // Mock data - in real implementation, this comes from API
  const mockApiKey = "zap_abc123def456ghi789jkl012mno345pqr678stu901vwx234yz";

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
              Zapier Integration
            </h2>
            <p className="text-brand-neutral max-w-3xl">
              Zapier and Flows automate workflows, removing manual contact exports from chat.
            </p>
          </div>

          {/* DEV MODE: State Toggle for UI Testing */}
          <div className="flex items-center gap-2 p-2 bg-muted rounded-lg border border-border shrink-0">
            <span className="text-xs text-muted-foreground px-2">Dev Mode:</span>
            <select
              value={devState}
              onChange={(e) => setDevState(e.target.value as ZapierState)}
              className="text-xs px-3 py-1.5 border border-border rounded bg-background text-foreground"
            >
              <option value="loading">Loading</option>
              <option value="not-connected">Not Connected</option>
              <option value="connected">Connected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content Section - Full Width */}
      <div className="flex-1 p-6 pt-6 xs:p-5 md:p-10 md:pt-6 overflow-auto scrollbar-thin">
        {devState === 'loading' && <LoadingView />}
        {devState === 'not-connected' && <NotConnectedView />}
        {devState === 'connected' && <ConnectedView apiKey={mockApiKey} />}
      </div>
    </div>
  );
}

// ==================== LOADING VIEW ====================
function LoadingView() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg border-border">
        <CardContent className="p-12 text-center">
          <Loader2 className="w-12 h-12 text-brand-primary animate-spin mx-auto mb-4" />
          <h3 className="text-brand-neutral-dark mb-2">Loading Zapier Integration</h3>
          <p className="text-brand-neutral">
            Please wait while we load your integration details...
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

// ==================== NOT CONNECTED VIEW (No API Key) ====================
function NotConnectedView() {
  // NOTE: In real implementation, this would call the backend API
  const handleGenerateApiKey = async () => {
    console.log("Generate API key - actual API call would go here");
    // const response = await fetch(`/adminv2/api/${enterprise?.id}/zapier-api-key`, {...})
    enqueueSnackbar('Successfully generated API KEY for Zapier Integration', { variant: 'success' });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Integration Info */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Connect Your Workflows
            </h3>
            <p className="text-brand-neutral">
              Automate your workflows by connecting with thousands of apps through Zapier
            </p>
          </div>

          {/* Info Card */}
          <Card className="shadow-lg border-border bg-gradient-to-br from-orange-50/50 to-red-50/50 dark:from-orange-950/10 dark:to-red-950/10">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <CardTitle className="text-brand-neutral-dark">Zapier Automation</CardTitle>
                  <p className="text-sm text-brand-neutral mt-1">
                    Generate your API key to get started
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Benefits List */}
              <div className="space-y-3">
                <BenefitItem 
                  icon={<Workflow className="w-5 h-5 text-brand-primary" />}
                  title="Automated Workflows"
                  description="Create powerful automations across 5,000+ apps"
                />
                <BenefitItem 
                  icon={<Link2 className="w-5 h-5 text-brand-accent" />}
                  title="Seamless Integration"
                  description="Connect your favorite tools in minutes"
                />
                <BenefitItem 
                  icon={<Shield className="w-5 h-5 text-chart-3" />}
                  title="Secure Connection"
                  description="Enterprise-grade security for your data"
                />
              </div>

              {/* Generate Button */}
              <div className="pt-2">
                <Button 
                  className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white shadow-md"
                  size="lg"
                  onClick={handleGenerateApiKey}
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Generate API Key
                </Button>
              </div>

              {/* Info Note */}
              <div className="bg-background rounded-lg p-4 border border-border">
                <p className="text-sm text-brand-neutral">
                  <strong className="text-brand-neutral-dark">Note:</strong> After generating your API key, you'll be able to use it in your Zapier workflows to connect with our platform.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - How it Works */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              How It Works
            </h3>
            <p className="text-brand-neutral">
              Simple steps to connect your workflows
            </p>
          </div>

          {/* Steps Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              <StepItem 
                number="1"
                title="Generate API Key"
                description="Click the button to create your unique API key"
              />
              <StepItem 
                number="2"
                title="Copy Your Key"
                description="Securely copy the generated API key"
              />
              <StepItem 
                number="3"
                title="Connect in Zapier"
                description="Use the key to authenticate in your Zaps"
              />
              <StepItem 
                number="4"
                title="Automate Workflows"
                description="Start building powerful automations"
              />

              {/* Learn More Link */}
              <div className="pt-4 border-t border-border">
                <a 
                  href="https://zapier.com/workflows" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-brand-primary hover:text-brand-primary-dark transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Learn more about Zapier workflows</span>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ==================== CONNECTED VIEW (Has API Key) ====================
function ConnectedView({ apiKey }: { apiKey: string }) {
  const [showFullKey, setShowFullKey] = useState(false);
  const [isRegenerateDialogOpen, setIsRegenerateDialogOpen] = useState(false);

  // Mask API key
  const getMaskedKey = () => {
    const asterix = '*'.repeat(apiKey.length - 6);
    return `${apiKey.slice(0, 3)}${asterix}${apiKey.slice(-3)}`;
  };

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    enqueueSnackbar('API Key copied to clipboard.', { variant: 'success' });
  };

  // NOTE: In real implementation, this would call the backend API
  const handleRegenerateConfirm = async () => {
    console.log("Regenerate API key - actual API call would go here");
    // const response = await fetch(`/adminv2/api/${enterprise?.id}/zapier-api-key`, {...})
    setIsRegenerateDialogOpen(false);
    enqueueSnackbar('Successfully regenerated API KEY for Zapier Integration', { variant: 'success' });
  };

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
                <h4 className="text-brand-neutral-dark">Zapier Connected</h4>
                <p className="text-sm text-brand-neutral">
                  Your API key is active and ready to use
                </p>
              </div>
            </div>
            <Badge variant="outline" className="bg-brand-accent/10 text-brand-accent border-brand-accent/20">
              Active
            </Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - API Key Display */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Your Zapier API Key
            </h3>
            <p className="text-brand-neutral">
              Use this key to authenticate your Zapier workflows
            </p>
          </div>

          {/* API Key Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              {/* API Key Display */}
              <div className="relative bg-muted p-4 rounded-lg border border-border font-mono text-sm break-all">
                <code className="text-brand-neutral-dark">
                  {showFullKey ? apiKey : getMaskedKey()}
                </code>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFullKey(!showFullKey)}
                  className="flex-1 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                >
                  {showFullKey ? (
                    <>
                      <EyeOff className="w-4 h-4 mr-2" />
                      Hide Key
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4 mr-2" />
                      Show Key
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyKey}
                  className="flex-1 border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>

              {/* Regenerate Button */}
              <div className="pt-2 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsRegenerateDialogOpen(true)}
                  className="w-full border-destructive text-destructive hover:bg-destructive hover:text-white"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Regenerate API Key
                </Button>
              </div>

              {/* Security Warning */}
              <div className="bg-orange-50 dark:bg-orange-950/20 rounded-lg p-4 border border-orange-200 dark:border-orange-900/30">
                <div className="flex gap-3">
                  <Shield className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm text-brand-neutral-dark mb-1">Keep Your Key Secure</h4>
                    <p className="text-xs text-brand-neutral">
                      Never share your API key publicly. If compromised, regenerate it immediately.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Integration Guide */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Using Your API Key
            </h3>
            <p className="text-brand-neutral">
              Follow these steps to connect with Zapier
            </p>
          </div>

          {/* Usage Guide Card */}
          <Card className="shadow-lg border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-xl flex items-center justify-center">
                  <Workflow className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <CardTitle className="text-brand-neutral-dark">Integration Steps</CardTitle>
                  <p className="text-sm text-brand-neutral mt-1">
                    Connect in just a few minutes
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <UsageStepItem 
                number="1"
                title="Open Zapier"
                description="Go to zapier.com and create a new Zap"
              />
              <UsageStepItem 
                number="2"
                title="Search for App"
                description="Find our app in the Zapier directory"
              />
              <UsageStepItem 
                number="3"
                title="Authenticate"
                description="Paste your API key when prompted"
              />
              <UsageStepItem 
                number="4"
                title="Build Workflow"
                description="Configure your automation triggers and actions"
              />

              {/* Documentation Link */}
              <div className="pt-4 border-t border-border space-y-3">
                <a 
                  href="https://zapier.com/workflows" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button 
                    variant="outline"
                    className="w-full border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Documentation
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Quick Links Card */}
          <Card className="shadow-lg border-border bg-gradient-to-br from-orange-50/30 to-red-50/30 dark:from-orange-950/5 dark:to-red-950/5">
            <CardContent className="p-6">
              <h4 className="text-brand-neutral-dark mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-orange-600" />
                Quick Links
              </h4>
              <div className="space-y-2">
                <QuickLinkItem 
                  href="https://zapier.com/workflows"
                  title="Browse Workflows"
                />
                <QuickLinkItem 
                  href="https://zapier.com/workflows"
                  title="Popular Integrations"
                />
                <QuickLinkItem 
                  href="https://zapier.com/workflows"
                  title="Support & Help"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Regenerate Confirmation Dialog */}
      <AlertDialog open={isRegenerateDialogOpen} onOpenChange={setIsRegenerateDialogOpen}>
        <AlertDialogContent className="border-border">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-destructive/10 rounded-xl flex items-center justify-center">
                <RefreshCw className="w-6 h-6 text-destructive" />
              </div>
              <AlertDialogTitle className="text-brand-neutral-dark">
                Regenerate API Key?
              </AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-brand-neutral">
              This will invalidate your current API key and generate a new one. Any existing Zapier integrations using the old key will stop working until you update them with the new key.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-border">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleRegenerateConfirm}
              className="bg-destructive hover:bg-destructive/90 text-white"
            >
              Yes, Regenerate
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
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

function StepItem({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-8 h-8 bg-gradient-to-br from-orange-600 to-red-600 rounded-lg flex items-center justify-center shrink-0">
        <span className="text-white font-medium text-sm">{number}</span>
      </div>
      <div>
        <h4 className="text-sm text-brand-neutral-dark mb-1">{title}</h4>
        <p className="text-xs text-brand-neutral">{description}</p>
      </div>
    </div>
  );
}

function UsageStepItem({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="flex items-start gap-4 p-3 bg-background rounded-lg border border-border">
      <div className="w-7 h-7 bg-brand-primary/10 rounded-lg flex items-center justify-center shrink-0">
        <span className="text-brand-primary font-medium text-sm">{number}</span>
      </div>
      <div>
        <h4 className="text-sm text-brand-neutral-dark mb-1">{title}</h4>
        <p className="text-xs text-brand-neutral">{description}</p>
      </div>
    </div>
  );
}

function QuickLinkItem({ href, title }: { href: string; title: string }) {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between p-2 rounded-lg hover:bg-background transition-colors group"
    >
      <span className="text-sm text-brand-neutral-dark group-hover:text-brand-primary transition-colors">
        {title}
      </span>
      <ExternalLink className="w-3 h-3 text-brand-neutral group-hover:text-brand-primary transition-colors" />
    </a>
  );
}
