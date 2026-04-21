'use client'
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { 
  ArrowLeft, 
  CheckCircle2,
  Calendar,
  AlertCircle,
  HelpCircle,
  X,
  Clock,
  Globe,
  Zap
} from "lucide-react";
import { enqueueSnackbar } from "notistack";

// Constants
const TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Moscow",
  "Africa/Johannesburg",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Colombo",
  "Asia/Bangkok",
  "Asia/Singapore",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Australia/Sydney",
  "Pacific/Auckland"
];

const SLOT_LENGTHS = [
  { label: "30 min", value: 30 },
  { label: "1 hr", value: 60 },
  { label: "1.5 hr", value: 90 },
  { label: "2 hr", value: 120 }
];

// Type definitions
interface GoogleCalendarConnection {
  timezone: string;
  slotMinutes: number;
  calendarId: string;
  connectedAt?: string;
}

type GoogleCalendarState = 'not-connected' | 'connected';

export default function GoogleCalendarIntegrationRedesign() {
  // DEV MODE: Toggle between states for UI testing
  const [devState, setDevState] = useState<GoogleCalendarState>('not-connected');

  // Mock data - in real implementation, this comes from API
  const mockConnection: GoogleCalendarConnection = {
    timezone: "Asia/Colombo",
    slotMinutes: 60,
    calendarId: "user@example.com",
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
              Google Calendar Integration
            </h2>
            <p className="text-brand-neutral max-w-3xl">
              Manage your appointment scheduling settings for faster scheduling, fewer distractions, and greater productivity.
            </p>
          </div>

          {/* DEV MODE: State Toggle for UI Testing */}
          <div className="flex items-center gap-2 p-2 bg-muted rounded-lg border border-border shrink-0">
            <span className="text-xs text-muted-foreground px-2">Dev Mode:</span>
            <select
              value={devState}
              onChange={(e) => setDevState(e.target.value as GoogleCalendarState)}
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
  const [timezone, setTimezone] = useState(TIMEZONES[0]);
  const [slotLength, setSlotLength] = useState(SLOT_LENGTHS[0].value);
  const [calendarId, setCalendarId] = useState("");
  const [showGuide, setShowGuide] = useState(false);

  // Validation errors
  const [timezoneError, setTimezoneError] = useState("");
  const [slotLengthError, setSlotLengthError] = useState("");
  const [calendarIdError, setCalendarIdError] = useState("");

  // Real-time validation for Calendar ID
  const handleCalendarIdChange = (value: string) => {
    setCalendarId(value);
    
    if (!value.trim()) {
      setCalendarIdError("Calendar ID cannot be empty");
    } else if (!value.includes('@')) {
      setCalendarIdError("Calendar ID should be a valid email format");
    } else {
      setCalendarIdError("");
    }
  };

  const validateInputs = () => {
    let isValid = true;
    setTimezoneError("");
    setSlotLengthError("");
    setCalendarIdError("");

    if (!timezone || !TIMEZONES.includes(timezone)) {
      setTimezoneError("Please select a valid timezone");
      isValid = false;
    }
    if (!slotLength || !SLOT_LENGTHS.some(slot => slot.value === slotLength)) {
      setSlotLengthError("Please select a valid slot length");
      isValid = false;
    }
    if (!calendarId.trim()) {
      setCalendarIdError("Calendar ID cannot be empty");
      isValid = false;
    } else if (!calendarId.includes('@')) {
      setCalendarIdError("Calendar ID should be a valid email format");
      isValid = false;
    }
    
    return isValid;
  };

  // NOTE: In real implementation, this would call the backend API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateInputs()) {
      return;
    }

    console.log("Save Google Calendar integration - actual API call would go here", {
      timezone,
      slotMinutes: slotLength,
      calendarId
    });
    // const response = await fetch(`/api/google-calendar`, { method: 'POST', body: JSON.stringify({ timezone, slotMinutes: slotLength, calendarId }) })
    enqueueSnackbar('Google Calendar integration created!', { variant: 'success' });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Configuration Form */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Configure Calendar Settings
            </h3>
            <p className="text-brand-neutral">
              Set up your scheduling preferences
            </p>
          </div>

          {/* Configuration Form Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Timezone Select */}
                <div className="space-y-2">
                  <Label htmlFor="timezone" className="text-brand-neutral-dark">
                    Timezone
                  </Label>
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger 
                      id="timezone"
                      className={`w-full ${timezoneError ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                    >
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      {TIMEZONES.map((tz) => (
                        <SelectItem key={tz} value={tz}>
                          {tz}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {timezoneError && (
                    <div className="flex items-start gap-2 p-2 bg-destructive/10 rounded-lg border border-destructive/20">
                      <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                      <p className="text-xs text-destructive">{timezoneError}</p>
                    </div>
                  )}
                </div>

                {/* Slot Length Select */}
                <div className="space-y-2">
                  <Label htmlFor="slotLength" className="text-brand-neutral-dark">
                    Appointment Slot Length
                  </Label>
                  <Select 
                    value={slotLength.toString()} 
                    onValueChange={(value) => setSlotLength(Number(value))}
                  >
                    <SelectTrigger 
                      id="slotLength"
                      className={`w-full ${slotLengthError ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                    >
                      <SelectValue placeholder="Select slot length" />
                    </SelectTrigger>
                    <SelectContent>
                      {SLOT_LENGTHS.map((slot) => (
                        <SelectItem key={slot.value} value={slot.value.toString()}>
                          {slot.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {slotLengthError && (
                    <div className="flex items-start gap-2 p-2 bg-destructive/10 rounded-lg border border-destructive/20">
                      <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                      <p className="text-xs text-destructive">{slotLengthError}</p>
                    </div>
                  )}
                </div>

                {/* Calendar ID Input */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="calendarId" className="text-brand-neutral-dark">
                      Calendar ID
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
                  
                  <Input
                    id="calendarId"
                    type="text"
                    value={calendarId}
                    onChange={(e) => handleCalendarIdChange(e.target.value)}
                    placeholder="user@example.com"
                    className={calendarIdError ? 'border-destructive focus-visible:ring-destructive' : ''}
                  />
                  
                  {/* Validation Error */}
                  {calendarIdError && (
                    <div className="flex items-start gap-2 p-2 bg-destructive/10 rounded-lg border border-destructive/20">
                      <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                      <p className="text-xs text-destructive">{calendarIdError}</p>
                    </div>
                  )}
                  
                  {/* Helper Text */}
                  <p className="text-xs text-brand-neutral">
                    Enter your Google Calendar ID (usually your email address)
                  </p>
                </div>

                {/* Guide Collapsible */}
                {showGuide && (
                  <div className="bg-muted rounded-lg p-4 border border-border space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm text-brand-neutral-dark flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-brand-primary" />
                        How to Find Your Calendar ID
                      </h4>
                      <button
                        type="button"
                        onClick={() => setShowGuide(false)}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <ol className="space-y-2 text-xs text-brand-neutral">
                      <li className="flex gap-2">
                        <span className="text-brand-primary shrink-0">1.</span>
                        <span>Open Google Calendar in your browser</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-brand-primary shrink-0">2.</span>
                        <span>Click on the calendar you want to use</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-brand-primary shrink-0">3.</span>
                        <span>Go to Settings and scroll to "Integrate calendar"</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-brand-primary shrink-0">4.</span>
                        <span>Copy the Calendar ID (usually your email address)</span>
                      </li>
                    </ol>
                  </div>
                )}

                {/* Save Button */}
                <div className="pt-2">
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-md"
                    size="lg"
                    disabled={!calendarId || !!calendarIdError}
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Save Integration
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Information */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Why Connect Google Calendar?
            </h3>
            <p className="text-brand-neutral">
              Streamline your appointment management
            </p>
          </div>

          {/* Benefits Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              <BenefitItem 
                icon={<Clock className="w-5 h-5 text-blue-600" />}
                title="Automated Scheduling"
                description="Let customers book appointments directly through chat"
              />
              <BenefitItem 
                icon={<Calendar className="w-5 h-5 text-red-500" />}
                title="Appointment Management"
                description="Sync all bookings with your Google Calendar automatically"
              />
              <BenefitItem 
                icon={<Zap className="w-5 h-5 text-yellow-600" />}
                title="Productivity Boost"
                description="Reduce manual scheduling work and eliminate double-bookings"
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
function ConnectedView({ connection }: { connection: GoogleCalendarConnection }) {
  const slotLabel = SLOT_LENGTHS.find(s => s.value === connection.slotMinutes)?.label || `${connection.slotMinutes} min`;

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
                <h4 className="text-brand-neutral-dark">Google Calendar Connected</h4>
                <p className="text-sm text-brand-neutral">
                  {connection.calendarId}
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
        {/* Left Column - Integration Details */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Integration Details
            </h3>
            <p className="text-brand-neutral">
              Your current calendar configuration
            </p>
          </div>

          {/* Details Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-4">
              {/* Calendar ID Display */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Calendar ID</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <code className="text-sm text-brand-neutral-dark">
                    {connection.calendarId}
                  </code>
                </div>
              </div>

              {/* Timezone Display */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Timezone</Label>
                <div className="bg-muted p-3 rounded-lg border border-border flex items-center gap-2">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-brand-neutral-dark">
                    {connection.timezone}
                  </span>
                </div>
              </div>

              {/* Slot Length Display */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Appointment Slot Length</Label>
                <div className="bg-muted p-3 rounded-lg border border-border flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-brand-neutral-dark">
                    {slotLabel}
                  </span>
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
                icon={<CheckCircle2 className="w-4 h-4 text-blue-600" />}
                title="Real-time Scheduling"
                description="Appointments are synced instantly with your calendar"
              />
              <ActiveFeatureItem 
                icon={<CheckCircle2 className="w-4 h-4 text-red-500" />}
                title="Calendar Sync"
                description="Two-way synchronization with Google Calendar"
              />
              <ActiveFeatureItem 
                icon={<CheckCircle2 className="w-4 h-4 text-yellow-600" />}
                title="Appointment Notifications"
                description="Automatic reminders for upcoming appointments"
              />
            </CardContent>
          </Card>
        </div>
      </div>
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
