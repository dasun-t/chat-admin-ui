'use client'
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import { Label } from "../ui/label";
import { 
  ArrowLeft, 
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Users,
  Workflow,
  BarChart3
} from "lucide-react";
import { enqueueSnackbar } from "notistack";

// Type definitions
interface GoHighLevelConnection {
  companyId: string;
  status: string;
  last_update: string;
}

type GoHighLevelState = 'not-connected' | 'connected';

export default function GoHighLevelIntegrationRedesign() {
  // DEV MODE: Toggle between states for UI testing
  const [devState, setDevState] = useState<GoHighLevelState>('not-connected');

  // Mock data - in real implementation, this comes from API
  const mockConnection: GoHighLevelConnection = {
    companyId: "comp_abc123xyz",
    status: "ACTIVE",
    last_update: "2024-01-15T10:30:00Z"
  };

  const mockAuthUrl = "https://marketplace.gohighlevel.com/oauth/chooselocation?response_type=code&client_id=xxx";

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
              Go High Level Integration
            </h2>
            <p className="text-brand-neutral max-w-3xl">
              Connect your Go High Level CRM to streamline lead management and automate your sales workflows.
            </p>
          </div>

          {/* DEV MODE: State Toggle for UI Testing */}
          <div className="flex items-center gap-2 p-2 bg-muted rounded-lg border border-border shrink-0">
            <span className="text-xs text-muted-foreground px-2">Dev Mode:</span>
            <select
              value={devState}
              onChange={(e) => setDevState(e.target.value as GoHighLevelState)}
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
        {devState === 'not-connected' && <NotConnectedView authUrl={mockAuthUrl} />}
        {devState === 'connected' && <ConnectedView connection={mockConnection} />}
      </div>
    </div>
  );
}

// ==================== NOT CONNECTED VIEW ====================
function NotConnectedView({ authUrl }: { authUrl: string }) {
  const handleConnect = () => {
    if (authUrl) {
      // NOTE: In real implementation, this redirects to OAuth URL
      console.log("Redirecting to Go High Level OAuth:", authUrl);
      // window.location.href = authUrl;
      enqueueSnackbar('Redirecting to Go High Level...', { variant: 'info' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Connection Card */}
        <div className="space-y-6">
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              <div className="space-y-3">
                <h4 className="text-brand-neutral-dark">
                  Connect Your Account
                </h4>
                <p className="text-sm text-brand-neutral">
                  Sync contacts, track leads, and automate workflows with Go High Level CRM.
                </p>
              </div>

              {/* Connect Button */}
              <div className="pt-2">
                <Button 
                  onClick={handleConnect}
                  className="w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white shadow-md"
                  size="lg"
                  disabled={!authUrl}
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Connect Go High Level
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Benefits */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Key Benefits
            </h3>
          </div>

          {/* Benefits Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              <BenefitItem 
                icon={<Users className="w-5 h-5 text-purple-600" />}
                title="Auto-Sync Contacts"
                description="Keep your contacts synced between chatbot and CRM"
              />
              <BenefitItem 
                icon={<BarChart3 className="w-5 h-5 text-violet-600" />}
                title="Real-Time Lead Tracking"
                description="Monitor lead interactions as they happen"
              />
              <BenefitItem 
                icon={<Workflow className="w-5 h-5 text-purple-500" />}
                title="Automated Workflows"
                description="Trigger campaigns based on customer behavior"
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
function ConnectedView({ connection }: { connection: GoHighLevelConnection }) {
  const [copiedCompanyId, setCopiedCompanyId] = useState(false);

  const handleCopyCompanyId = () => {
    navigator.clipboard.writeText(connection.companyId);
    setCopiedCompanyId(true);
    enqueueSnackbar('Company ID copied to clipboard', { variant: 'success' });
    setTimeout(() => setCopiedCompanyId(false), 2000);
  };

  // Format the last update date
  const formattedDate = connection.last_update 
    ? new Date(connection.last_update).toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    : 'N/A';

  // Determine status badge color
  const getStatusBadge = (status: string) => {
    if (status === 'ACTIVE') {
      return (
        <Badge variant="outline" className="bg-brand-accent/10 text-brand-accent border-brand-accent/20">
          {status}
        </Badge>
      );
    } else {
      return (
        <Badge variant="outline" className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
          {status}
        </Badge>
      );
    }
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
                <h4 className="text-brand-neutral-dark">Go High Level Connected</h4>
                <p className="text-sm text-brand-neutral">
                  Company ID: {connection.companyId}
                </p>
              </div>
            </div>
            {getStatusBadge(connection.status)}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Connection Details */}
        <div className="space-y-6">
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              {/* Company ID Display with Copy */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Company ID</Label>
                <div className="flex items-center gap-2">
                  <div className="bg-muted p-3 rounded-lg border border-border flex-1">
                    <code className="text-sm text-brand-neutral-dark">
                      {connection.companyId}
                    </code>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleCopyCompanyId}
                    className="shrink-0"
                  >
                    {copiedCompanyId ? (
                      <Check className="w-4 h-4 text-brand-accent" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Status Display */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Status</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-2">
                    {connection.status === 'ACTIVE' ? (
                      <>
                        <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                        <span className="text-sm text-brand-accent">
                          {connection.status}
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                        <span className="text-sm text-yellow-700">
                          {connection.status}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Last Updated Display */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Last Updated</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <span className="text-sm text-brand-neutral-dark">
                    {formattedDate}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Getting Started Guide */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Getting Started
            </h3>
          </div>

          {/* Guide Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              <GuideStep 
                number="1"
                title="Access Your CRM"
                description="Open Go High Level and navigate to the Contacts section to view synced data"
              />
              <GuideStep 
                number="2"
                title="Set Up Workflows"
                description="Create automated workflows in GHL that trigger when customers interact with your chatbot"
              />
              <GuideStep 
                number="3"
                title="Configure Triggers"
                description="Define custom triggers in GHL to automate follow-ups based on conversation events"
              />
              <GuideStep 
                number="4"
                title="Monitor Performance"
                description="Track lead conversion and engagement metrics in your GHL analytics dashboard"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function GuideStep({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 text-white flex items-center justify-center shrink-0">
        <span className="text-xs">{number}</span>
      </div>
      <div>
        <h4 className="text-sm text-brand-neutral-dark mb-1">{title}</h4>
        <p className="text-xs text-brand-neutral">{description}</p>
      </div>
    </div>
  );
}
