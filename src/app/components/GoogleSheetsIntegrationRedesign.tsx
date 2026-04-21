"use client";

import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { 
  ArrowLeft, 
  CheckCircle2,
  Loader2,
  Shield,
  ListChecks,
  Lightbulb,
  ExternalLink,
  Calendar,
  Clock,
  Copy,
  Check,
  FileSpreadsheet,
  Database,
  Zap,
  Users,
  TrendingUp
} from "lucide-react";
import { enqueueSnackbar } from "notistack";
import useSWR from "swr";
import axios from "axios";

// Mock fetcher for development
const fetcher = (url: string) => fetch(url).then(res => res.json());

// State types for the integration
type IntegrationState = "not-connected" | "connected";

interface SheetData {
  Url: string;
  SheetName: string;
  CreatedOn: string;
  LastUpdate: string;
}

interface GoogleSheetsIntegrationProps {
  enterpriseId?: string;
}

export default function GoogleSheetsIntegrationRedesign({ enterpriseId }: GoogleSheetsIntegrationProps) {
  // DEV MODE: Toggle between states for UI testing
  const [devState, setDevState] = useState<IntegrationState>("not-connected");
  const [isConnecting, setIsConnecting] = useState(false);
  
  // Fetch sheet data
  const { data, error, isLoading } = useSWR<SheetData>(
    enterpriseId ? `/adminv2/api/integrations/google-sheet?enterpriseId=${enterpriseId}` : null,
    fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false
    }
  );

  // Update dev state based on actual data
  useEffect(() => {
    if (data && data.Url && data.Url.length > 0) {
      setDevState("connected");
    } else if (error || (data && (!data.Url || data.Url.length === 0))) {
      setDevState("not-connected");
    }
  }, [data, error]);

  const handleBack = () => {
    window.history.back();
  };

  const handleConnect = async () => {
    try {
      setIsConnecting(true);
      const response = await axios.get(`/adminv2/api/integrations/google-sheet/oauth-url?enterpriseId=${enterpriseId}`);
      if (response.status === 200 && response.data) {
        // Redirect to OAuth URL
        window.location.href = response.data;
      }
    } catch (error) {
      console.error('Error generating OAuth URL:', error);
      enqueueSnackbar('Failed to connect to Google Sheets. Please try again.', { variant: 'error' });
      setIsConnecting(false);
    }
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
              Google Sheets Integration
            </h2>
            <p className="text-brand-neutral max-w-3xl">
              Integrate to Google Sheets to automate passing the received contact details. Seamlessly sync your customer data to your spreadsheets.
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
              <option value="connected">Connected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content Section - Full Width Two Column Layout */}
      <div className="flex-1 p-6 pt-6 xs:p-5 md:p-10 md:pt-6 overflow-auto scrollbar-thin">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
          </div>
        ) : devState === "not-connected" ? (
          <NotConnectedView onConnect={handleConnect} isConnecting={isConnecting} />
        ) : (
          <ConnectedView sheetData={data} />
        )}
      </div>
    </div>
  );
}

// ==================== NOT CONNECTED VIEW ====================
function NotConnectedView({ onConnect, isConnecting }: { onConnect: () => void; isConnecting: boolean }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Simple Integration Card */}
        <div className="space-y-6">
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl flex items-center justify-center">
                    <FileSpreadsheet className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="text-brand-neutral-dark">
                      Connect to Google Sheets
                    </h4>
                  </div>
                </div>
                <p className="text-sm text-brand-neutral">
                  Automatically sync contact details and customer data to your Google Sheets spreadsheet in real-time
                </p>
              </div>

              {/* Connect Button */}
              <Button 
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-md"
                size="lg"
                onClick={onConnect}
                disabled={isConnecting}
              >
                {isConnecting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <FileSpreadsheet className="w-5 h-5 mr-2" />
                    Connect to Google Sheets
                  </>
                )}
              </Button>

              {/* Note */}
              <div className="bg-brand-secondary rounded-lg p-4 border border-border">
                <p className="text-sm text-brand-neutral">
                  <strong className="text-brand-neutral-dark">Note:</strong> You'll be redirected to Google to authorize access. Once complete, you'll return here automatically.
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
                <RequirementItem text="Google account with access to Google Sheets" />
                <RequirementItem text="Permission to create and edit spreadsheets" />
                <RequirementItem text="Browser with pop-ups enabled for OAuth" />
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
                title="Click 'Connect to Google Sheets'"
                description="Start the authorization process"
              />
              <SetupStep 
                number={2}
                title="Authorize Access"
                description="Grant necessary permissions in Google"
              />
              <SetupStep 
                number={3}
                title="Start Syncing Data"
                description="Contact details will sync automatically"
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
                  icon={<Database className="w-5 h-5 text-brand-primary" />}
                  title="Automatic Data Sync"
                  description="Contact details are saved automatically to your sheet"
                />
                <BenefitItem 
                  icon={<Zap className="w-5 h-5 text-brand-accent" />}
                  title="Real-Time Updates"
                  description="Data is synced instantly as conversations happen"
                />
                <BenefitItem 
                  icon={<Users className="w-5 h-5 text-chart-3" />}
                  title="Easy Collaboration"
                  description="Share spreadsheet with your team members"
                />
                <BenefitItem 
                  icon={<TrendingUp className="w-5 h-5 text-chart-4" />}
                  title="Data Analysis"
                  description="Use Google Sheets tools to analyze customer data"
                />
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ==================== CONNECTED VIEW ====================
function ConnectedView({ sheetData }: { sheetData?: SheetData }) {
  // Mock connected data for dev mode
  const sheetName = sheetData?.SheetName || "Customer Contacts Sheet";
  const sheetUrl = sheetData?.Url || "https://docs.google.com/spreadsheets/d/1234567890abcdef/edit";
  const createdOn = sheetData?.CreatedOn || "January 15, 2025";
  const lastUpdate = sheetData?.LastUpdate || "March 10, 2025";

  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(sheetUrl);
    setCopiedUrl(true);
    enqueueSnackbar('Sheet URL copied to clipboard', { variant: 'success' });
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleOpenSheet = () => {
    window.open(sheetUrl, "_blank", "noopener,noreferrer");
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
                <h4 className="text-brand-neutral-dark">Google Sheets Connected</h4>
                <p className="text-sm text-brand-neutral">
                  Contact data is being synced automatically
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
        {/* Left Column - Sheet Details */}
        <div className="space-y-6">
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <h4 className="text-brand-neutral-dark">Sheet Details</h4>
                <p className="text-sm text-brand-neutral">
                  Your connected Google Sheets information
                </p>
              </div>

              {/* Sheet Name */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Sheet Name</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-brand-neutral-dark">
                      {sheetName}
                    </span>
                  </div>
                </div>
              </div>

              {/* Sheet URL with Copy */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Sheet URL</Label>
                <div className="flex items-center gap-2">
                  <div className="bg-muted p-3 rounded-lg border border-border flex-1 overflow-hidden">
                    <code className="text-xs text-brand-neutral-dark break-all">
                      {sheetUrl}
                    </code>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleCopyUrl}
                    className="shrink-0"
                  >
                    {copiedUrl ? (
                      <Check className="w-4 h-4 text-brand-accent" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Created On */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Created On</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-brand-neutral" />
                    <span className="text-sm text-brand-neutral-dark">
                      {createdOn}
                    </span>
                  </div>
                </div>
              </div>

              {/* Last Updated */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Last Updated</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-brand-neutral" />
                    <span className="text-sm text-brand-neutral-dark">
                      {lastUpdate}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-border">
                <Button 
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-md"
                  onClick={handleOpenSheet}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open Google Sheet
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Info Cards */}
        <div className="space-y-6">
          {/* What's Syncing Card */}
          <Card className="shadow-lg border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-brand-primary" />
                <CardTitle className="text-brand-neutral-dark">What's Being Synced?</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <SyncItem 
                  title="Contact Information"
                  description="Names, phone numbers, and email addresses"
                />
                <SyncItem 
                  title="Conversation Data"
                  description="Timestamps and message context"
                />
                <SyncItem 
                  title="Custom Fields"
                  description="Any additional data collected from customers"
                />
              </ul>
            </CardContent>
          </Card>

          {/* Tips Card */}
          <Card className="shadow-lg border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-brand-accent" />
                <CardTitle className="text-brand-neutral-dark">Tips & Best Practices</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-brand-neutral">
                <p>
                  <strong className="text-brand-neutral-dark">Don't modify headers:</strong> Avoid changing column headers in the sheet as it may break the sync.
                </p>
                <p>
                  <strong className="text-brand-neutral-dark">Share with team:</strong> Use Google Sheets sharing to collaborate with your team on customer data.
                </p>
                <p>
                  <strong className="text-brand-neutral-dark">Regular backups:</strong> Consider making periodic copies of your sheet for backup purposes.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Important Information Card */}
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
                  <strong className="text-brand-neutral-dark">Data privacy:</strong> Ensure your Google Sheet has appropriate privacy settings and is only shared with authorized team members.
                </p>
                <p>
                  <strong className="text-brand-neutral-dark">Sync frequency:</strong> Data is synced in real-time as new contacts are collected through conversations.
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

function BenefitItem({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <li className="flex items-start gap-3">
      <div className="mt-0.5">{icon}</div>
      <div>
        <h4 className="text-sm text-brand-neutral-dark">{title}</h4>
        <p className="text-xs text-brand-neutral">{description}</p>
      </div>
    </li>
  );
}

function SyncItem({ title, description }: { title: string; description: string }) {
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
