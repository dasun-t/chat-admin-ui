'use client'
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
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
  Store,
  AlertCircle,
  HelpCircle,
  X,
  ShoppingBag,
  Package,
  TrendingUp
} from "lucide-react";
import { enqueueSnackbar } from "notistack";

// Type definitions
interface ShopifyConnection {
  shopId: string;
  connectedAt?: string;
}

type ShopifyState = 'not-connected' | 'connected';

export default function ShopifyIntegrationRedesign() {
  // DEV MODE: Toggle between states for UI testing
  const [devState, setDevState] = useState<ShopifyState>('connected');

  // Mock data - in real implementation, this comes from API
  const mockConnection: ShopifyConnection = {
    shopId: "my-awesome-store",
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
              Shopify Integration
            </h2>
            <p className="text-brand-neutral max-w-3xl">
              Connect your Shopify store to provide automated customer support and order assistance.
            </p>
          </div>

          {/* DEV MODE: State Toggle for UI Testing */}
          <div className="flex items-center gap-2 p-2 bg-muted rounded-lg border border-border shrink-0">
            <span className="text-xs text-muted-foreground px-2">Dev Mode:</span>
            <select
              value={devState}
              onChange={(e) => setDevState(e.target.value as ShopifyState)}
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
        {devState === 'not-connected' && <NotConnectedView />}
        {devState === 'connected' && <ConnectedView connection={mockConnection} />}
      </div>
    </div>
  );
}

// ==================== NOT CONNECTED VIEW ====================
function NotConnectedView() {
  const [shopId, setShopId] = useState("");
  const [validationError, setValidationError] = useState("");
  const [showGuide, setShowGuide] = useState(false);

  // Validate Shop ID format
  const validateShopId = (value: string): boolean => {
    // Shopify shop IDs are typically lowercase alphanumeric with hyphens
    // Example: my-store-name or mystorename
    const shopIdRegex = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/;
    
    if (!value) {
      setValidationError("Shop ID is required");
      return false;
    }
    
    if (value.length < 3) {
      setValidationError("Shop ID must be at least 3 characters");
      return false;
    }
    
    if (value.length > 60) {
      setValidationError("Shop ID must be less than 60 characters");
      return false;
    }
    
    if (!shopIdRegex.test(value)) {
      setValidationError("Shop ID can only contain lowercase letters, numbers, and hyphens");
      return false;
    }
    
    if (value.startsWith('-') || value.endsWith('-')) {
      setValidationError("Shop ID cannot start or end with a hyphen");
      return false;
    }
    
    if (value.includes('--')) {
      setValidationError("Shop ID cannot contain consecutive hyphens");
      return false;
    }
    
    setValidationError("");
    return true;
  };

  const handleShopIdChange = (value: string) => {
    setShopId(value);
    if (value) {
      validateShopId(value);
    } else {
      setValidationError("");
    }
  };

  // NOTE: In real implementation, this would call the backend API
  const handleConnect = async () => {
    if (!validateShopId(shopId)) {
      return;
    }

    console.log("Connect to Shopify - actual API call would go here", { shopId });
    // const response = await fetch(`/api/shopify/connect`, { method: 'POST', body: JSON.stringify({ shopId }) })
    enqueueSnackbar('Successfully connected to Shopify store', { variant: 'success' });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Connection Form */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Connect Your Shopify Store
            </h3>
            <p className="text-brand-neutral">
              Enter your Shopify Shop ID to integrate your store
            </p>
          </div>

          {/* Connection Form Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              {/* Shop ID Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="shopId" className="text-brand-neutral-dark">
                    Shopify Shop ID
                  </Label>
                  <button
                    type="button"
                    onClick={() => setShowGuide(!showGuide)}
                    className="flex items-center gap-1 text-xs text-brand-primary hover:text-brand-primary-dark transition-colors"
                  >
                    <HelpCircle className="w-3 h-3" />
                    Where to find this?
                  </button>
                </div>
                
                <div className="relative">
                  <Input
                    id="shopId"
                    type="text"
                    value={shopId}
                    onChange={(e) => handleShopIdChange(e.target.value)}
                    placeholder="my-store-name"
                    className={`pr-24 ${validationError ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground pointer-events-none">
                    .myshopify.com
                  </span>
                </div>
                
                {/* Validation Error */}
                {validationError && (
                  <div className="flex items-start gap-2 p-2 bg-destructive/10 rounded-lg border border-destructive/20">
                    <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                    <p className="text-xs text-destructive">{validationError}</p>
                  </div>
                )}
                
                {/* Helper Text */}
                <p className="text-xs text-brand-neutral">
                  Your Shop ID is the unique identifier for your Shopify store (e.g., if your store URL is <span className="font-mono bg-muted px-1 rounded">my-store.myshopify.com</span>, your Shop ID is <span className="font-mono bg-muted px-1 rounded">my-store</span>)
                </p>
              </div>

              {/* Guide Collapsible */}
              {showGuide && (
                <div className="bg-muted rounded-lg p-4 border border-border space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm text-brand-neutral-dark flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-brand-primary" />
                      How to Find Your Shop ID
                    </h4>
                    <button
                      onClick={() => setShowGuide(false)}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <ol className="space-y-2 text-xs text-brand-neutral">
                    <li className="flex gap-2">
                      <span className="text-brand-primary shrink-0">1.</span>
                      <span>Log in to your Shopify admin panel</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-brand-primary shrink-0">2.</span>
                      <span>Look at your browser's address bar</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-brand-primary shrink-0">3.</span>
                      <span>Your URL will be: <span className="font-mono bg-muted px-1 rounded">your-store.myshopify.com/admin</span></span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-brand-primary shrink-0">4.</span>
                      <span>Your Shop ID is the part before <span className="font-mono">.myshopify.com</span></span>
                    </li>
                  </ol>
                </div>
              )}

              {/* Connect Button */}
              <div className="pt-2">
                <Button 
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-md"
                  size="lg"
                  onClick={handleConnect}
                  disabled={!shopId || !!validationError}
                >
                  <Store className="w-5 h-5 mr-2" />
                  Connect Store
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Information */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Why Connect Shopify?
            </h3>
            <p className="text-brand-neutral">
              Automate your store operations
            </p>
          </div>

          {/* Benefits Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              <BenefitItem 
                icon={<ShoppingBag className="w-5 h-5 text-green-600" />}
                title="Order Tracking"
                description="Provide real-time order status updates to customers"
              />
              <BenefitItem 
                icon={<Package className="w-5 h-5 text-green-600" />}
                title="Product Information"
                description="Answer questions about products and inventory"
              />
              <BenefitItem 
                icon={<TrendingUp className="w-5 h-5 text-green-600" />}
                title="Smart Recommendations"
                description="Suggest products based on customer inquiries"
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
function ConnectedView({ connection }: { connection: ShopifyConnection }) {
  const [isDisconnectDialogOpen, setIsDisconnectDialogOpen] = useState(false);

  // NOTE: In real implementation, this would call the backend API
  const handleDisconnectConfirm = async () => {
    console.log("Disconnect from Shopify - actual API call would go here");
    // const response = await fetch(`/api/shopify/disconnect`, { method: 'POST' })
    setIsDisconnectDialogOpen(false);
    enqueueSnackbar('Successfully disconnected from Shopify store', { variant: 'success' });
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
                <h4 className="text-brand-neutral-dark">Shopify Connected</h4>
                <p className="text-sm text-brand-neutral">
                  {connection.shopId}.myshopify.com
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
        {/* Left Column - Store Details */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Store Details
            </h3>
            <p className="text-brand-neutral">
              Your connected Shopify store information
            </p>
          </div>

          {/* Store Info Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              {/* Shop ID Display */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Shop ID</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <code className="text-sm text-brand-neutral-dark">
                    {connection.shopId}.myshopify.com
                  </code>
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

              {/* Disconnect Button */}
              <div className="pt-4 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsDisconnectDialogOpen(true)}
                  className="w-full border-destructive text-destructive hover:bg-destructive hover:text-white"
                >
                  <X className="w-4 h-4 mr-2" />
                  Disconnect Store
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
                icon={<CheckCircle2 className="w-4 h-4 text-green-600" />}
                title="Order Tracking"
                description="Real-time order status and tracking updates"
              />
              <ActiveFeatureItem 
                icon={<CheckCircle2 className="w-4 h-4 text-green-600" />}
                title="Product Information"
                description="Instant access to product details and availability"
              />
              <ActiveFeatureItem 
                icon={<CheckCircle2 className="w-4 h-4 text-green-600" />}
                title="Customer Support"
                description="Automated responses to common inquiries"
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Disconnect Confirmation Dialog */}
      <AlertDialog open={isDisconnectDialogOpen} onOpenChange={setIsDisconnectDialogOpen}>
        <AlertDialogContent className="border-border">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-destructive/10 rounded-xl flex items-center justify-center">
                <X className="w-6 h-6 text-destructive" />
              </div>
              <AlertDialogTitle className="text-brand-neutral-dark">
                Disconnect Shopify Store?
              </AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-brand-neutral">
              This will disconnect your Shopify store from the chatbot. All automated features like order tracking and product information will stop working until you reconnect.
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


