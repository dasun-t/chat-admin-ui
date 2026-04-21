'use client'
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import { Label } from "../ui/label";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { 
  ArrowLeft, 
  CheckCircle2,
  Download,
  Copy,
  Package,
  ShoppingCart,
  Zap,
  Check
} from "lucide-react";
import { enqueueSnackbar } from "notistack";

// Type definitions
interface WooCommerceConnection {
  enterpriseId: string;
  pluginLink: string;
  connectedAt?: string;
}

type WooCommerceState = 'not-connected' | 'connected';

export default function WooCommerceIntegrationRedesign() {
  // DEV MODE: Toggle between states for UI testing
  const [devState, setDevState] = useState<WooCommerceState>('not-connected');

  // Mock data - in real implementation, this comes from API
  const mockConnection: WooCommerceConnection = {
    enterpriseId: "ENT-12345-ABCDE",
    pluginLink: "https://example.com/plugin-download",
    connectedAt: "2024-01-15"
  };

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
              WooCommerce Integration
            </h2>
            <p className="text-brand-neutral max-w-3xl">
              Connect your WooCommerce store to manage chats, automate tasks, and enhance efficiency easily.
            </p>
          </div>

          {/* DEV MODE: State Toggle for UI Testing */}
          <div className="flex items-center gap-2 p-2 bg-muted rounded-lg border border-border shrink-0">
            <span className="text-xs text-muted-foreground px-2">Dev Mode:</span>
            <select
              value={devState}
              onChange={(e) => setDevState(e.target.value as WooCommerceState)}
              className="text-xs px-3 py-1.5 border border-border rounded bg-background text-foreground"
            >
              <option value="not-connected">Not Connected</option>
              <option value="connected">Connected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content Section - Full Width */}
      <div className="flex-1 p-6 pt-6 xs:p-5 md:p-10 md:pt-6 overflow-auto scrollbar-thin">
        {devState === 'not-connected' && <NotConnectedView connection={mockConnection} />}
        {devState === 'connected' && <ConnectedView connection={mockConnection} />}
      </div>
    </div>
  );
}

// ==================== NOT CONNECTED VIEW ====================
function NotConnectedView({ connection }: { connection: WooCommerceConnection }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(connection.enterpriseId);
    setCopied(true);
    enqueueSnackbar('Enterprise ID copied to clipboard', { variant: 'success' });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Setup Instructions */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Setup Instructions
            </h3>
            <p className="text-brand-neutral">
              Follow these steps to integrate WooCommerce with your chatbot
            </p>
          </div>

          {/* Step 1 - Download Plugin */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-white">1</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-brand-neutral-dark mb-2">
                    Download Plugin
                  </h4>
                  <p className="text-sm text-brand-neutral mb-4">
                    Download and activate the plugin from WordPress
                  </p>
                  <a href={connection.pluginLink} target="_blank" rel="noopener noreferrer">
                    <Button
                      className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-md"
                      size="lg"
                    >
                      <Download className="w-5 h-5 mr-2" />
                      Download Plugin
                    </Button>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 2 - Enterprise ID */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-white">2</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-brand-neutral-dark mb-2">
                    Enter Enterprise ID
                  </h4>
                  <p className="text-sm text-brand-neutral mb-4">
                    Copy your Enterprise ID and paste it in the plugin settings
                  </p>
                  
                  {/* Enterprise ID Display */}
                  <div className="space-y-2">
                    <Label className="text-sm text-brand-neutral">Your Enterprise ID</Label>
                    <div className="relative">
                      <div className="bg-muted p-3 pr-12 rounded-lg border border-border">
                        <code className="text-sm text-brand-neutral-dark font-mono">
                          {connection.enterpriseId}
                        </code>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={copyToClipboard}
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-8 px-3"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-brand-accent" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Information */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Why Connect WooCommerce?
            </h3>
            <p className="text-brand-neutral">
              Enhance your store with AI automation
            </p>
          </div>

          {/* Benefits Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              <BenefitItem 
                icon={<ShoppingCart className="w-5 h-5 text-purple-600" />}
                title="Order Management"
                description="Automate order tracking and customer notifications"
              />
              <BenefitItem 
                icon={<Package className="w-5 h-5 text-purple-600" />}
                title="Product Support"
                description="Answer product questions and provide recommendations"
              />
              <BenefitItem 
                icon={<Zap className="w-5 h-5 text-purple-600" />}
                title="24/7 Assistance"
                description="Provide instant customer support around the clock"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function BenefitItem({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5">{icon}</div>
      <div>
        <h4 className="text-sm text-brand-neutral-dark mb-1">{title}</h4>
        <p className="text-xs text-brand-neutral">{description}</p>
      </div>
    </div>
  );
}

// ==================== CONNECTED VIEW ====================
function ConnectedView({ connection }: { connection: WooCommerceConnection }) {
  const [isDisconnectDialogOpen, setIsDisconnectDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(connection.enterpriseId);
    setCopied(true);
    enqueueSnackbar('Enterprise ID copied to clipboard', { variant: 'success' });
    setTimeout(() => setCopied(false), 2000);
  };

  // NOTE: In real implementation, this would call the backend API
  const handleDisconnectConfirm = async () => {
    console.log("Disconnect from WooCommerce - actual API call would go here");
    // const response = await fetch(`/api/woocommerce/disconnect`, { method: 'POST' })
    setIsDisconnectDialogOpen(false);
    enqueueSnackbar('Successfully disconnected from WooCommerce', { variant: 'success' });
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
                <h4 className="text-brand-neutral-dark">WooCommerce Connected</h4>
                <p className="text-sm text-brand-neutral">
                  Plugin is active and syncing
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
        {/* Left Column - Plugin Details */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Plugin Details
            </h3>
            <p className="text-brand-neutral">
              Your WooCommerce integration information
            </p>
          </div>

          {/* Plugin Info Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              {/* Enterprise ID Display */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Enterprise ID</Label>
                <div className="relative">
                  <div className="bg-muted p-3 pr-12 rounded-lg border border-border">
                    <code className="text-sm text-brand-neutral-dark font-mono">
                      {connection.enterpriseId}
                    </code>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={copyToClipboard}
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-8 px-3"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-brand-accent" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Connected Date */}
              {connection.connectedAt && (
                <div className="space-y-2">
                  <Label className="text-sm text-brand-neutral">Connected Since</Label>
                  <div className="bg-muted p-3 rounded-lg border border-border">
                    <span className="text-sm text-brand-neutral-dark">
                      {new Date(connection.connectedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                </div>
              )}

              {/* Download Plugin Link */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Plugin Download</Label>
                <a href={connection.pluginLink} target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Latest Version
                  </Button>
                </a>
              </div>

              {/* Disconnect Button */}
              <div className="pt-4 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsDisconnectDialogOpen(true)}
                  className="w-full border-destructive text-destructive hover:bg-destructive hover:text-white"
                >
                  Disconnect Plugin
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Active Features */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Active Features
            </h3>
            <p className="text-brand-neutral">
              What's enabled with your integration
            </p>
          </div>

          {/* Features Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              <ActiveFeatureItem 
                icon={<CheckCircle2 className="w-4 h-4 text-purple-600" />}
                title="Chat Management"
                description="Handle customer conversations seamlessly"
              />
              <ActiveFeatureItem 
                icon={<CheckCircle2 className="w-4 h-4 text-purple-600" />}
                title="Task Automation"
                description="Automate repetitive customer service tasks"
              />
              <ActiveFeatureItem 
                icon={<CheckCircle2 className="w-4 h-4 text-purple-600" />}
                title="Order Updates"
                description="Provide real-time order status information"
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Disconnect Confirmation Dialog */}
      <AlertDialog open={isDisconnectDialogOpen} onOpenChange={setIsDisconnectDialogOpen}>
        <AlertDialogContent className="border-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-brand-neutral-dark">
              Disconnect WooCommerce Plugin?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-brand-neutral">
              This will disconnect your WooCommerce plugin. All automated features will stop working until you reconnect.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-border">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDisconnectConfirm}
              className="bg-destructive hover:bg-destructive/90 text-white"
            >
              Yes, Disconnect
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function ActiveFeatureItem({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5">{icon}</div>
      <div>
        <h4 className="text-sm text-brand-neutral-dark mb-1">{title}</h4>
        <p className="text-xs text-brand-neutral">{description}</p>
      </div>
    </div>
  );
}
