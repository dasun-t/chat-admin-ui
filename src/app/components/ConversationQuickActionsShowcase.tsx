import React, { useState } from "react";
import { cn } from "./ui/utils";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Separator } from "./ui/separator";
import { BarChart3, MessageSquare, Clock, X, Phone, ChevronDown, ChevronUp, Search, Filter, TrendingUp, Users } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// Mock data for charts
const mockChartData = [
  { name: "Mon", messages: 45 },
  { name: "Tue", messages: 52 },
  { name: "Wed", messages: 48 },
  { name: "Thu", messages: 61 },
  { name: "Fri", messages: 55 },
  { name: "Sat", messages: 38 },
  { name: "Sun", messages: 42 },
];

// Option 1: Custom Styled Modal/Dialog
const Option1CustomModal = () => {
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <Button onClick={() => setShowAnalytics(true)} variant="outline" size="sm">
          <BarChart3 className="w-4 h-4 mr-2" />
          Analytics
        </Button>
        <Button onClick={() => setShowNotes(true)} variant="outline" size="sm">
          <MessageSquare className="w-4 h-4 mr-2" />
          Notes
        </Button>
        <Button variant="outline" size="sm">
          <Clock className="w-4 h-4 mr-2" />
          History
        </Button>
      </div>

      {/* Analytics Dialog - Large */}
      <Dialog open={showAnalytics} onOpenChange={setShowAnalytics}>
        <DialogContent className="max-w-4xl rounded-xl backdrop-blur-sm">
          <DialogHeader>
            <DialogTitle>Conversation Analytics</DialogTitle>
            <DialogDescription>Performance metrics and insights for this conversation</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-brand-secondary/30 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-brand-neutral mb-1">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-xs">Total Messages</span>
                </div>
                <div className="text-2xl">341</div>
              </div>
              <div className="bg-brand-secondary/30 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-brand-neutral mb-1">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs">Avg Response</span>
                </div>
                <div className="text-2xl">2.3m</div>
              </div>
              <div className="bg-brand-secondary/30 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-brand-neutral mb-1">
                  <Users className="w-4 h-4" />
                  <span className="text-xs">Satisfaction</span>
                </div>
                <div className="text-2xl">94%</div>
              </div>
              <div className="bg-brand-secondary/30 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-brand-neutral mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs">Duration</span>
                </div>
                <div className="text-2xl">18m</div>
              </div>
            </div>

            {/* Chart */}
            <div className="h-64 bg-brand-secondary/20 rounded-lg p-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData}>
                  <defs>
                    <linearGradient id="colorMessages" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--brand-primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--brand-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--brand-neutral)" />
                  <YAxis stroke="var(--brand-neutral)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--background)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="messages"
                    stroke="var(--brand-primary)"
                    fillOpacity={1}
                    fill="url(#colorMessages)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Notes Dialog - Small */}
      <Dialog open={showNotes} onOpenChange={setShowNotes}>
        <DialogContent className="max-w-lg rounded-xl backdrop-blur-sm">
          <DialogHeader>
            <DialogTitle>Internal Notes</DialogTitle>
            <DialogDescription>Private notes about this conversation</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-3">
              <div className="bg-brand-secondary/30 p-3 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Customer seems interested in premium plan</span>
                  <Badge variant="outline" className="text-xs">Today</Badge>
                </div>
                <span className="text-xs text-brand-neutral">Added by John Doe</span>
              </div>
              <div className="bg-brand-secondary/30 p-3 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Follow up required next week</span>
                  <Badge variant="outline" className="text-xs">Yesterday</Badge>
                </div>
                <span className="text-xs text-brand-neutral">Added by Jane Smith</span>
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              <Input placeholder="Add a new note..." />
              <Button size="sm" className="w-full">Add Note</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Option 2: Custom Right Panel (not using Sheet)
const Option2CustomPanel = () => {
  const [showPanel, setShowPanel] = useState<"analytics" | "notes" | null>(null);

  return (
    <div className="relative h-[600px] border border-border rounded-lg overflow-hidden bg-background">
      {/* Main Conversation Area */}
      <div className={cn(
        "absolute inset-0 bg-background p-6 transition-all duration-300",
        showPanel ? "mr-[450px]" : "mr-0"
      )}>
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3>Conversation with Customer #1234</h3>
            <div className="flex gap-2">
              <Button
                onClick={() => setShowPanel(showPanel === "analytics" ? null : "analytics")}
                variant={showPanel === "analytics" ? "default" : "outline"}
                size="sm"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </Button>
              <Button
                onClick={() => setShowPanel(showPanel === "notes" ? null : "notes")}
                variant={showPanel === "notes" ? "default" : "outline"}
                size="sm"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Notes
              </Button>
            </div>
          </div>
          <div className="flex-1 bg-brand-secondary/20 rounded-lg p-4 overflow-y-auto">
            <div className="space-y-3">
              <div className="bg-white dark:bg-slate-800 p-3 rounded-lg max-w-sm">
                <p className="text-sm">Hi, I'd like to know more about your pricing.</p>
                <span className="text-xs text-brand-neutral">10:23 AM</span>
              </div>
              <div className="bg-brand-primary/10 p-3 rounded-lg max-w-sm ml-auto">
                <p className="text-sm">Of course! Let me share our pricing plans...</p>
                <span className="text-xs text-brand-neutral">10:24 AM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Right Panel */}
      <div
        className={cn(
          "absolute top-0 right-0 bottom-0 w-[450px] bg-background border-l border-border transition-transform duration-300 rounded-l-2xl shadow-2xl",
          showPanel ? "translate-x-0" : "translate-x-full"
        )}
      >
        {showPanel && (
          <div className="h-full flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3>{showPanel === "analytics" ? "Analytics" : "Notes"}</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowPanel(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {showPanel === "analytics" ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-brand-secondary/30 p-3 rounded-lg">
                      <div className="text-xs text-brand-neutral mb-1">Messages</div>
                      <div className="text-xl">341</div>
                    </div>
                    <div className="bg-brand-secondary/30 p-3 rounded-lg">
                      <div className="text-xs text-brand-neutral mb-1">Response</div>
                      <div className="text-xl">2.3m</div>
                    </div>
                  </div>
                  <div className="h-48 bg-brand-secondary/20 rounded-lg p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={mockChartData}>
                        <Area type="monotone" dataKey="messages" stroke="var(--brand-primary)" fill="var(--brand-primary)" fillOpacity={0.3} />
                        <XAxis dataKey="name" stroke="var(--brand-neutral)" style={{ fontSize: "10px" }} />
                        <Tooltip />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="bg-brand-secondary/30 p-3 rounded-lg">
                    <div className="text-sm mb-1">Customer seems interested</div>
                    <span className="text-xs text-brand-neutral">John Doe - Today</span>
                  </div>
                  <div className="bg-brand-secondary/30 p-3 rounded-lg">
                    <div className="text-sm mb-1">Follow up next week</div>
                    <span className="text-xs text-brand-neutral">Jane Smith - Yesterday</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Option 3: Expandable Sections (Accordion)
const Option3ExpandableSections = () => {
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      {/* Conversation Header */}
      <div className="bg-background p-4 border-b border-border">
        <h3>Conversation with Customer #1234</h3>
        <p className="text-sm text-brand-neutral">Last activity: 5 minutes ago</p>
      </div>

      {/* Main Conversation */}
      <div className="bg-brand-secondary/20 p-4 min-h-[200px]">
        <div className="space-y-3">
          <div className="bg-white dark:bg-slate-800 p-3 rounded-lg max-w-sm">
            <p className="text-sm">Hi, I'd like to know more about your pricing.</p>
          </div>
          <div className="bg-brand-primary/10 p-3 rounded-lg max-w-sm ml-auto">
            <p className="text-sm">Of course! Let me share our pricing plans...</p>
          </div>
        </div>
      </div>

      {/* Expandable Quick Actions */}
      <div className="bg-background">
        <Collapsible
          open={openSection === "analytics"}
          onOpenChange={() => setOpenSection(openSection === "analytics" ? null : "analytics")}
        >
          <CollapsibleTrigger className="w-full flex items-center justify-between p-4 hover:bg-brand-secondary/30 transition-colors border-t border-border">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </div>
            {openSection === "analytics" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="p-4 bg-brand-secondary/20 border-t border-border">
              <div className="grid grid-cols-4 gap-3 mb-4">
                <div className="bg-white dark:bg-slate-800 p-3 rounded-lg text-center">
                  <div className="text-xs text-brand-neutral mb-1">Messages</div>
                  <div className="text-lg">341</div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-3 rounded-lg text-center">
                  <div className="text-xs text-brand-neutral mb-1">Response</div>
                  <div className="text-lg">2.3m</div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-3 rounded-lg text-center">
                  <div className="text-xs text-brand-neutral mb-1">Satisfaction</div>
                  <div className="text-lg">94%</div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-3 rounded-lg text-center">
                  <div className="text-xs text-brand-neutral mb-1">Duration</div>
                  <div className="text-lg">18m</div>
                </div>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible
          open={openSection === "notes"}
          onOpenChange={() => setOpenSection(openSection === "notes" ? null : "notes")}
        >
          <CollapsibleTrigger className="w-full flex items-center justify-between p-4 hover:bg-brand-secondary/30 transition-colors border-t border-border">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              <span>Internal Notes</span>
            </div>
            {openSection === "notes" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="p-4 bg-brand-secondary/20 border-t border-border space-y-3">
              <div className="bg-white dark:bg-slate-800 p-3 rounded-lg">
                <div className="text-sm mb-1">Customer seems interested in premium plan</div>
                <span className="text-xs text-brand-neutral">John Doe - Today</span>
              </div>
              <div className="bg-white dark:bg-slate-800 p-3 rounded-lg">
                <div className="text-sm mb-1">Follow up required next week</div>
                <span className="text-xs text-brand-neutral">Jane Smith - Yesterday</span>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible
          open={openSection === "history"}
          onOpenChange={() => setOpenSection(openSection === "history" ? null : "history")}
        >
          <CollapsibleTrigger className="w-full flex items-center justify-between p-4 hover:bg-brand-secondary/30 transition-colors border-t border-border">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>History</span>
            </div>
            {openSection === "history" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="p-4 bg-brand-secondary/20 border-t border-border space-y-2">
              <div className="text-sm p-2 bg-white dark:bg-slate-800 rounded">
                <span className="text-brand-neutral">Mar 15, 10:30 AM</span> - Conversation started
              </div>
              <div className="text-sm p-2 bg-white dark:bg-slate-800 rounded">
                <span className="text-brand-neutral">Mar 15, 10:45 AM</span> - Agent transferred
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
};

// Option 4: Tabbed Interface
const Option4TabbedInterface = () => {
  const [activeTab, setActiveTab] = useState("conversation");

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="border-b border-border bg-background px-4">
          <TabsList className="w-full justify-start bg-transparent h-auto p-0 space-x-6">
            <TabsTrigger
              value="conversation"
              className={cn(
                "data-[state=active]:bg-transparent rounded-none border-b-2 px-3 py-3",
                "data-[state=active]:border-brand-primary data-[state=active]:text-brand-primary",
                "data-[state=inactive]:border-transparent"
              )}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Conversation
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className={cn(
                "data-[state=active]:bg-transparent rounded-none border-b-2 px-3 py-3",
                "data-[state=active]:border-brand-primary data-[state=active]:text-brand-primary",
                "data-[state=inactive]:border-transparent"
              )}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger
              value="notes"
              className={cn(
                "data-[state=active]:bg-transparent rounded-none border-b-2 px-3 py-3",
                "data-[state=active]:border-brand-primary data-[state=active]:text-brand-primary",
                "data-[state=inactive]:border-transparent"
              )}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Notes
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className={cn(
                "data-[state=active]:bg-transparent rounded-none border-b-2 px-3 py-3",
                "data-[state=active]:border-brand-primary data-[state=active]:text-brand-primary",
                "data-[state=inactive]:border-transparent"
              )}
            >
              <Clock className="w-4 h-4 mr-2" />
              History
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="conversation" className="mt-0 p-4 min-h-[400px]">
          <div className="space-y-3">
            <div className="bg-white dark:bg-slate-800 p-3 rounded-lg max-w-sm">
              <p className="text-sm">Hi, I'd like to know more about your pricing.</p>
              <span className="text-xs text-brand-neutral">10:23 AM</span>
            </div>
            <div className="bg-brand-primary/10 p-3 rounded-lg max-w-sm ml-auto">
              <p className="text-sm">Of course! Let me share our pricing plans...</p>
              <span className="text-xs text-brand-neutral">10:24 AM</span>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="mt-0 p-4 min-h-[400px]">
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-brand-secondary/30 p-4 rounded-lg text-center">
                <div className="text-xs text-brand-neutral mb-1">Messages</div>
                <div className="text-2xl">341</div>
              </div>
              <div className="bg-brand-secondary/30 p-4 rounded-lg text-center">
                <div className="text-xs text-brand-neutral mb-1">Response</div>
                <div className="text-2xl">2.3m</div>
              </div>
              <div className="bg-brand-secondary/30 p-4 rounded-lg text-center">
                <div className="text-xs text-brand-neutral mb-1">Satisfaction</div>
                <div className="text-2xl">94%</div>
              </div>
              <div className="bg-brand-secondary/30 p-4 rounded-lg text-center">
                <div className="text-xs text-brand-neutral mb-1">Duration</div>
                <div className="text-2xl">18m</div>
              </div>
            </div>
            <div className="h-64 bg-brand-secondary/20 rounded-lg p-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData}>
                  <defs>
                    <linearGradient id="colorMessagesTab" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--brand-primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--brand-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--brand-neutral)" />
                  <YAxis stroke="var(--brand-neutral)" />
                  <Tooltip />
                  <Area type="monotone" dataKey="messages" stroke="var(--brand-primary)" fillOpacity={1} fill="url(#colorMessagesTab)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="notes" className="mt-0 p-4 min-h-[400px]">
          <div className="space-y-3">
            <div className="bg-brand-secondary/30 p-3 rounded-lg">
              <div className="text-sm mb-1">Customer seems interested in premium plan</div>
              <span className="text-xs text-brand-neutral">John Doe - Today</span>
            </div>
            <div className="bg-brand-secondary/30 p-3 rounded-lg">
              <div className="text-sm mb-1">Follow up required next week</div>
              <span className="text-xs text-brand-neutral">Jane Smith - Yesterday</span>
            </div>
            <Separator className="my-4" />
            <div className="space-y-2">
              <Input placeholder="Add a new note..." />
              <Button size="sm" className="w-full">Add Note</Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="history" className="mt-0 p-4 min-h-[400px]">
          <div className="space-y-2">
            <div className="text-sm p-3 bg-brand-secondary/30 rounded-lg">
              <span className="text-brand-neutral">Mar 15, 10:30 AM</span> - Conversation started
            </div>
            <div className="text-sm p-3 bg-brand-secondary/30 rounded-lg">
              <span className="text-brand-neutral">Mar 15, 10:45 AM</span> - Agent transferred
            </div>
            <div className="text-sm p-3 bg-brand-secondary/30 rounded-lg">
              <span className="text-brand-neutral">Mar 15, 11:00 AM</span> - Issue resolved
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Option 5: Hybrid Approach (Popovers + Dialogs)
const Option5HybridApproach = () => {
  const [showAnalyticsDialog, setShowAnalyticsDialog] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        {/* Heavy data - use Dialog */}
        <Button onClick={() => setShowAnalyticsDialog(true)} variant="outline" size="sm">
          <BarChart3 className="w-4 h-4 mr-2" />
          Full Analytics
        </Button>

        {/* Quick stats - use Popover */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              <TrendingUp className="w-4 h-4 mr-2" />
              Quick Stats
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-72 rounded-xl" align="start">
            <div className="space-y-3">
              <h4 className="text-sm">Quick Statistics</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-brand-secondary/30 p-2 rounded text-center">
                  <div className="text-xs text-brand-neutral">Messages</div>
                  <div className="text-lg">341</div>
                </div>
                <div className="bg-brand-secondary/30 p-2 rounded text-center">
                  <div className="text-xs text-brand-neutral">Response</div>
                  <div className="text-lg">2.3m</div>
                </div>
              </div>
              <Button size="sm" variant="outline" className="w-full" onClick={() => setShowAnalyticsDialog(true)}>
                View Full Analytics →
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        {/* Quick notes - use Popover */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              <MessageSquare className="w-4 h-4 mr-2" />
              Quick Note
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 rounded-xl" align="start">
            <div className="space-y-3">
              <h4 className="text-sm">Add Quick Note</h4>
              <Input placeholder="Type your note..." className="text-sm" />
              <Button size="sm" className="w-full">Save Note</Button>
            </div>
          </PopoverContent>
        </Popover>

        {/* Recent notes - use Popover */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              <MessageSquare className="w-4 h-4 mr-2" />
              Recent Notes
              <Badge className="ml-2" variant="secondary">3</Badge>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-96 rounded-xl" align="start">
            <div className="space-y-3">
              <h4 className="text-sm">Recent Notes</h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                <div className="bg-brand-secondary/30 p-2 rounded-lg">
                  <div className="text-sm mb-1">Customer seems interested</div>
                  <span className="text-xs text-brand-neutral">Today, 2:30 PM</span>
                </div>
                <div className="bg-brand-secondary/30 p-2 rounded-lg">
                  <div className="text-sm mb-1">Follow up next week</div>
                  <span className="text-xs text-brand-neutral">Yesterday, 4:15 PM</span>
                </div>
                <div className="bg-brand-secondary/30 p-2 rounded-lg">
                  <div className="text-sm mb-1">Pricing discussion</div>
                  <span className="text-xs text-brand-neutral">2 days ago</span>
                </div>
              </div>
              <Button size="sm" variant="outline" className="w-full">
                View All Notes
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Full Analytics Dialog */}
      <Dialog open={showAnalyticsDialog} onOpenChange={setShowAnalyticsDialog}>
        <DialogContent className="max-w-4xl rounded-xl backdrop-blur-sm">
          <DialogHeader>
            <DialogTitle>Complete Analytics Dashboard</DialogTitle>
            <DialogDescription>In-depth performance metrics and insights</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-brand-secondary/30 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-brand-neutral mb-1">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-xs">Total Messages</span>
                </div>
                <div className="text-2xl">341</div>
                <div className="text-xs text-green-600 mt-1">+12% from last week</div>
              </div>
              <div className="bg-brand-secondary/30 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-brand-neutral mb-1">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs">Avg Response</span>
                </div>
                <div className="text-2xl">2.3m</div>
                <div className="text-xs text-green-600 mt-1">-0.5m faster</div>
              </div>
              <div className="bg-brand-secondary/30 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-brand-neutral mb-1">
                  <Users className="w-4 h-4" />
                  <span className="text-xs">Satisfaction</span>
                </div>
                <div className="text-2xl">94%</div>
                <div className="text-xs text-green-600 mt-1">+3% improvement</div>
              </div>
              <div className="bg-brand-secondary/30 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-brand-neutral mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs">Duration</span>
                </div>
                <div className="text-2xl">18m</div>
                <div className="text-xs text-brand-neutral mt-1">Average session</div>
              </div>
            </div>

            <div className="h-64 bg-brand-secondary/20 rounded-lg p-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData}>
                  <defs>
                    <linearGradient id="colorMessagesHybrid" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--brand-primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--brand-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--brand-neutral)" />
                  <YAxis stroke="var(--brand-neutral)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--background)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="messages"
                    stroke="var(--brand-primary)"
                    fillOpacity={1}
                    fill="url(#colorMessagesHybrid)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Main Showcase Component
export default function ConversationQuickActionsShowcase() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 dark:from-brand-primary/20 dark:to-brand-accent/20 p-6 rounded-xl border border-brand-primary/20">
        <h2 className="text-2xl text-brand-neutral-dark dark:text-brand-neutral-light mb-2">
          Conversation Quick Actions - Design Options
        </h2>
        <p className="text-brand-neutral dark:text-brand-neutral-light mb-4">
          Compare 5 different approaches for displaying quick actions (Analytics, Notes, History, etc.) in the Conversations page.
          Each option has different trade-offs for space usage, user experience, and visual design.
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">5 Options</Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">Interactive Demos</Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">CSS Variables</Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">Dark Mode</Badge>
        </div>
      </div>

      {/* Option 1: Custom Styled Modal/Dialog */}
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="flex items-center gap-2 mb-3">
            <span className="bg-brand-primary text-white w-7 h-7 rounded-full flex items-center justify-center text-sm">1</span>
            Custom Styled Modal/Dialog
          </h3>
          <p className="text-sm text-brand-neutral mb-3">
            Centered modals with <code className="px-2 py-1 bg-brand-secondary/50 rounded text-xs">rounded-xl</code>,
            backdrop blur, and floating card design. Different sizes for different content types.
          </p>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <strong className="text-brand-primary">✓ Pros:</strong>
              <ul className="list-disc list-inside text-brand-neutral mt-1 space-y-1">
                <li>Has border radius - modern aesthetic</li>
                <li>Feels lighter than Sheets</li>
                <li>Backdrop blur for premium feel</li>
                <li>Appropriately sized per content</li>
                <li>Familiar UX pattern</li>
              </ul>
            </div>
            <div>
              <strong className="text-red-600">✗ Cons:</strong>
              <ul className="list-disc list-inside text-brand-neutral mt-1 space-y-1">
                <li>Covers conversation view</li>
                <li>Requires dismissal to see conversation</li>
                <li>Context switching between views</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-2 border-dashed border-brand-primary/30 rounded-lg p-6 bg-brand-secondary/10">
          <Option1CustomModal />
        </div>
        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-xs"><strong>Best for:</strong> Quick peeks at data, when conversation context isn't needed simultaneously</p>
        </div>
      </Card>

      {/* Option 2: Custom Right Panel */}
      <Card className="p-6 border-2 border-brand-accent/30 bg-gradient-to-br from-brand-accent/5 to-transparent">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="flex items-center gap-2 mb-3">
              <span className="bg-brand-accent text-white w-7 h-7 rounded-full flex items-center justify-center text-sm">2</span>
              Custom Right Panel with Border Radius ⭐
            </h3>
            <p className="text-sm text-brand-neutral mb-3">
              Custom slide-in panel with <code className="px-2 py-1 bg-brand-secondary/50 rounded text-xs">rounded-l-2xl</code> on the left side.
              Keeps conversation visible on the left while showing details on the right.
            </p>
          </div>
          <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">You wanted to try this!</Badge>
        </div>
        <div className="grid grid-cols-2 gap-4 text-xs mb-6">
          <div>
            <strong className="text-brand-primary">✓ Pros:</strong>
            <ul className="list-disc list-inside text-brand-neutral mt-1 space-y-1">
              <li>Has border radius - modern look!</li>
              <li>Conversation stays visible</li>
              <li>Smooth slide animation</li>
              <li>Can reference chat while viewing data</li>
              <li>Professional dashboard feel</li>
            </ul>
          </div>
          <div>
            <strong className="text-red-600">✗ Cons:</strong>
            <ul className="list-disc list-inside text-brand-neutral mt-1 space-y-1">
              <li>Takes horizontal space</li>
              <li>Conversation area gets narrower</li>
              <li>More custom code to maintain</li>
              <li>Might feel cramped on smaller screens</li>
            </ul>
          </div>
        </div>
        <div className="border-2 border-dashed border-brand-accent/50 rounded-lg p-2 bg-white dark:bg-slate-950">
          <Option2CustomPanel />
        </div>
        <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-800">
          <p className="text-xs"><strong>Best for:</strong> When users need to see conversation AND data simultaneously (e.g., checking analytics while chatting)</p>
        </div>
      </Card>

      {/* Option 3: Expandable Sections */}
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="flex items-center gap-2 mb-3">
            <span className="bg-brand-primary text-white w-7 h-7 rounded-full flex items-center justify-center text-sm">3</span>
            Expandable Sections (Accordion)
          </h3>
          <p className="text-sm text-brand-neutral mb-3">
            Uses Collapsible/Accordion components to expand sections inline below the conversation.
            Everything in one vertical flow.
          </p>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <strong className="text-brand-primary">✓ Pros:</strong>
              <ul className="list-disc list-inside text-brand-neutral mt-1 space-y-1">
                <li>Very space efficient</li>
                <li>No overlays or panels</li>
                <li>Clean, minimal approach</li>
                <li>Everything in one view</li>
                <li>Mobile-friendly</li>
              </ul>
            </div>
            <div>
              <strong className="text-red-600">✗ Cons:</strong>
              <ul className="list-disc list-inside text-brand-neutral mt-1 space-y-1">
                <li>Can feel cramped for analytics</li>
                <li>Pushes conversation content around</li>
                <li>Not ideal for complex data/charts</li>
                <li>Limited space for detailed views</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-2 border-dashed border-brand-primary/30 rounded-lg p-6 bg-brand-secondary/10">
          <Option3ExpandableSections />
        </div>
        <div className="mt-4 p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
          <p className="text-xs"><strong>Best for:</strong> Simple data, minimal designs, mobile-first experiences, when screen space is limited</p>
        </div>
      </Card>

      {/* Option 4: Tabbed Interface */}
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="flex items-center gap-2 mb-3">
            <span className="bg-brand-primary text-white w-7 h-7 rounded-full flex items-center justify-center text-sm">4</span>
            Tabbed Interface (Underline Style)
          </h3>
          <p className="text-sm text-brand-neutral mb-3">
            Uses your preferred underline tab design. Conversation, Analytics, Notes, and History all as separate tabs
            in the same space.
          </p>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <strong className="text-brand-primary">✓ Pros:</strong>
              <ul className="list-disc list-inside text-brand-neutral mt-1 space-y-1">
                <li>Uses your underline tab style!</li>
                <li>Everything in cohesive space</li>
                <li>Consistent with recent updates</li>
                <li>Full space for each view</li>
                <li>Clear navigation</li>
              </ul>
            </div>
            <div>
              <strong className="text-red-600">✗ Cons:</strong>
              <ul className="list-disc list-inside text-brand-neutral mt-1 space-y-1">
                <li>Hides conversation when viewing other tabs</li>
                <li>Can't reference chat while viewing analytics</li>
                <li>Context switching required</li>
                <li>Not ideal if users need both views</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-2 border-dashed border-brand-primary/30 rounded-lg p-0 bg-brand-secondary/10 overflow-hidden">
          <Option4TabbedInterface />
        </div>
        <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg border border-purple-200 dark:border-purple-800">
          <p className="text-xs"><strong>Best for:</strong> When features are equally important, users focus on one thing at a time, consistent with tab-heavy designs</p>
        </div>
      </Card>

      {/* Option 5: Hybrid Approach */}
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="flex items-center gap-2 mb-3">
            <span className="bg-brand-primary text-white w-7 h-7 rounded-full flex items-center justify-center text-sm">5</span>
            Hybrid Approach (Popovers + Dialogs)
          </h3>
          <p className="text-sm text-brand-neutral mb-3">
            Uses lightweight Popovers for quick actions and stats, Dialogs for heavy data visualization.
            Right-sized for each interaction type.
          </p>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <strong className="text-brand-primary">✓ Pros:</strong>
              <ul className="list-disc list-inside text-brand-neutral mt-1 space-y-1">
                <li>Lightweight for quick actions</li>
                <li>Dialogs have border radius!</li>
                <li>Very flexible and modern</li>
                <li>Progressive disclosure</li>
                <li>Unobtrusive popovers</li>
              </ul>
            </div>
            <div>
              <strong className="text-red-600">✗ Cons:</strong>
              <ul className="list-disc list-inside text-brand-neutral mt-1 space-y-1">
                <li>Inconsistent patterns (popover vs dialog)</li>
                <li>Users need to learn two interactions</li>
                <li>Might be confusing which is which</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-2 border-dashed border-brand-primary/30 rounded-lg p-6 bg-brand-secondary/10">
          <Option5HybridApproach />
        </div>
        <div className="mt-4 p-4 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg border border-indigo-200 dark:border-indigo-800">
          <p className="text-xs"><strong>Best for:</strong> Varied action types, power users, when some actions are quick and others are complex</p>
        </div>
      </Card>

      {/* Comparison Table */}
      <Card className="p-6 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950">
        <h3 className="mb-4">Quick Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3">Option</th>
                <th className="text-center p-3">Border Radius</th>
                <th className="text-center p-3">Space Efficient</th>
                <th className="text-center p-3">Conversation Visible</th>
                <th className="text-center p-3">Modern Feel</th>
                <th className="text-center p-3">Complex Data</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border hover:bg-brand-secondary/20">
                <td className="p-3">1. Custom Modal</td>
                <td className="text-center p-3">✅ Yes</td>
                <td className="text-center p-3">⭐⭐⭐</td>
                <td className="text-center p-3">❌ No</td>
                <td className="text-center p-3">⭐⭐⭐⭐⭐</td>
                <td className="text-center p-3">⭐⭐⭐⭐⭐</td>
              </tr>
              <tr className="border-b border-border hover:bg-brand-secondary/20 bg-amber-50 dark:bg-amber-950/20">
                <td className="p-3">2. Custom Panel ⭐</td>
                <td className="text-center p-3">✅ Yes</td>
                <td className="text-center p-3">⭐⭐⭐</td>
                <td className="text-center p-3">✅ Yes</td>
                <td className="text-center p-3">⭐⭐⭐⭐⭐</td>
                <td className="text-center p-3">⭐⭐⭐⭐</td>
              </tr>
              <tr className="border-b border-border hover:bg-brand-secondary/20">
                <td className="p-3">3. Expandable</td>
                <td className="text-center p-3">✅ Yes</td>
                <td className="text-center p-3">⭐⭐⭐⭐⭐</td>
                <td className="text-center p-3">✅ Yes</td>
                <td className="text-center p-3">⭐⭐⭐</td>
                <td className="text-center p-3">⭐⭐</td>
              </tr>
              <tr className="border-b border-border hover:bg-brand-secondary/20">
                <td className="p-3">4. Tabbed</td>
                <td className="text-center p-3">✅ Yes</td>
                <td className="text-center p-3">⭐⭐⭐⭐</td>
                <td className="text-center p-3">❌ No</td>
                <td className="text-center p-3">⭐⭐⭐⭐</td>
                <td className="text-center p-3">⭐⭐⭐⭐⭐</td>
              </tr>
              <tr className="hover:bg-brand-secondary/20">
                <td className="p-3">5. Hybrid</td>
                <td className="text-center p-3">✅ Yes</td>
                <td className="text-center p-3">⭐⭐⭐⭐</td>
                <td className="text-center p-3">✅ Mostly</td>
                <td className="text-center p-3">⭐⭐⭐⭐⭐</td>
                <td className="text-center p-3">⭐⭐⭐��</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Recommendation */}
      <Card className="p-6 border-2 border-brand-primary/50 bg-gradient-to-r from-brand-primary/5 to-brand-accent/5">
        <h3 className="mb-4">💡 My Recommendation</h3>
        <p className="text-sm text-brand-neutral mb-4">
          Based on your concern about the "boxy" Sheet component and wanting to maintain a modern aesthetic with border radius,
          I recommend <strong className="text-brand-primary">Option 2: Custom Right Panel</strong>.
        </p>
        <div className="space-y-2 text-sm">
          <p><strong>Why Option 2?</strong></p>
          <ul className="list-disc list-inside space-y-1 text-brand-neutral">
            <li>Solves the "no border radius" problem with <code className="px-2 py-1 bg-brand-secondary/50 rounded text-xs">rounded-l-2xl</code></li>
            <li>Keeps conversation visible while viewing analytics/notes (important for context)</li>
            <li>Feels modern and premium with slide animation</li>
            <li>Matches your existing dashboard aesthetic</li>
            <li>More flexible than Sheet but not as intrusive as full modals</li>
          </ul>
          <p className="mt-4 italic text-xs text-brand-neutral">
            <strong>Alternative:</strong> If users rarely need to see conversation + data simultaneously, go with Option 1 (Custom Modal) for its lighter, more focused approach.
          </p>
        </div>
      </Card>
    </div>
  );
}
