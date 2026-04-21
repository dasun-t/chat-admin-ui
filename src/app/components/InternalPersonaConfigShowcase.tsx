import React, { useState } from "react";
import InternalPersonaConfig from "./InternalPersonaConfig";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Copy, CheckCircle, Code, Settings } from "lucide-react";
import { Label } from "./ui/label";

export default function InternalPersonaConfigShowcase() {
  const [config, setConfig] = useState<any>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleConfigChange = (newConfig: any) => {
    setConfig(newConfig);
    console.log("Internal Access Config:", newConfig);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const usageCode = `import InternalPersonaConfig from "./components/InternalPersonaConfig";

function PersonaCreationForm() {
  const [internalConfig, setInternalConfig] = useState(null);

  const handleSubmit = () => {
    // Submit persona with internal configuration
    const personaData = {
      name: "Customer Support AI",
      description: "Helps with customer queries",
      internal_access: internalConfig,
      // ... other fields
    };
    
    console.log(personaData);
  };

  return (
    <div>
      <InternalPersonaConfig 
        onChange={setInternalConfig}
      />
      
      <button onClick={handleSubmit}>
        Create Persona
      </button>
    </div>
  );
}`;

  const returnObjectExample = `// When configuration is disabled:
null

// When enabled (This Enterprise Only):
{
  enterprises: ["CURRENT"],
  user_groups: ["ADMIN", "AGENT"],  // When "All" is selected
  users: ["user_001", "user_002", "user_005"]
}

// When enabled (All Enterprises - All selected):
{
  enterprises: ["ALL"],
  user_groups: ["ADMIN"],  // When "Admins" is selected
  users: ["user_001", "user_002"]
}

// When enabled (All Enterprises - Specific ones):
{
  enterprises: ["ent_001", "ent_003", "ent_005"],
  user_groups: ["AGENT"],  // When "Agents" is selected
  users: ["user_005", "user_006", "user_007"]
}`;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 dark:from-brand-primary/20 dark:to-brand-accent/20 p-6 rounded-xl border border-brand-primary/20">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-semibold text-brand-neutral-dark dark:text-brand-neutral-light mb-2">
              Internal Persona Configuration
            </h2>
            <p className="text-brand-neutral dark:text-brand-neutral-light">
              Advanced configuration component for setting up internal persona access control across your umbrella organization
            </p>
          </div>
          <Badge className="bg-gradient-to-r from-brand-primary to-brand-accent text-white">
            Production Ready
          </Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            Progressive Disclosure
          </Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            Multi-Select
          </Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            Search & Filter
          </Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            Smooth Animations
          </Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            Dark Mode
          </Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            Accessible
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="demo" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full max-w-2xl">
          <TabsTrigger value="demo">
            <Settings className="w-4 h-4 mr-2" />
            Live Demo
          </TabsTrigger>
          <TabsTrigger value="usage">
            <Code className="w-4 h-4 mr-2" />
            Usage
          </TabsTrigger>
          <TabsTrigger value="output">
            <CheckCircle className="w-4 h-4 mr-2" />
            Output
          </TabsTrigger>
          <TabsTrigger value="features">
            Features
          </TabsTrigger>
        </TabsList>

        {/* Live Demo Tab */}
        <TabsContent value="demo" className="space-y-6">
          <Card className="p-6 border-2 border-dashed border-brand-accent/40">
            <h3 className="text-lg font-semibold mb-4">Interactive Demo</h3>
            <p className="text-sm text-brand-neutral dark:text-brand-neutral-light mb-6">
              Toggle the switch and configure the internal persona access. Watch the progressive disclosure in action!
            </p>
            
            <InternalPersonaConfig onChange={handleConfigChange} />
          </Card>
        </TabsContent>

        {/* Usage Tab */}
        <TabsContent value="usage" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">How to Use</h3>
              <Button
                size="sm"
                variant="outline"
                onClick={() => copyCode(usageCode)}
              >
                {copiedCode ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Code
                  </>
                )}
              </Button>
            </div>
            
            <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
              <code>{usageCode}</code>
            </pre>

            <div className="mt-6 space-y-4">
              <div>
                <Label className="font-semibold mb-2 block">Props</Label>
                <div className="border border-border rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-brand-secondary/20 dark:bg-slate-800/50">
                      <tr>
                        <th className="text-left p-3 font-semibold">Prop</th>
                        <th className="text-left p-3 font-semibold">Type</th>
                        <th className="text-left p-3 font-semibold">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-border">
                        <td className="p-3 font-mono text-brand-primary">onChange</td>
                        <td className="p-3 font-mono text-xs">(config: InternalAccessConfig | null) =&gt; void</td>
                        <td className="p-3">Callback fired when configuration changes</td>
                      </tr>
                      <tr className="border-t border-border">
                        <td className="p-3 font-mono text-brand-primary">defaultValues</td>
                        <td className="p-3 font-mono text-xs">Partial&lt;InternalAccessConfig&gt;</td>
                        <td className="p-3">Optional default values for the form</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Output Tab */}
        <TabsContent value="output" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Return Object Structure</h3>
            <p className="text-sm text-brand-neutral dark:text-brand-neutral-light mb-4">
              The component returns an <code className="px-2 py-1 bg-brand-secondary/50 dark:bg-slate-800 rounded text-sm">InternalAccessConfig</code> object or <code className="px-2 py-1 bg-brand-secondary/50 dark:bg-slate-800 rounded text-sm">null</code> when disabled.
            </p>
            
            <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-lg text-sm overflow-x-auto mb-4">
              <code>{returnObjectExample}</code>
            </pre>

            <Alert className="bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800">
              <AlertDescription className="text-sm text-blue-800 dark:text-blue-200">
                <strong>Note:</strong> The <code>enterprises</code> array will contain:
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li><code>["CURRENT"]</code> - When "This Enterprise Only" is selected</li>
                  <li><code>["ALL"]</code> - When "All Enterprises" is selected with all checkbox checked</li>
                  <li>Array of enterprise IDs - When specific enterprises are selected</li>
                </ul>
              </AlertDescription>
            </Alert>
          </Card>

          {/* Current Configuration Display */}
          <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800">
            <h3 className="text-lg font-semibold mb-4 text-green-900 dark:text-green-100">
              Current Configuration
            </h3>
            {config ? (
              <pre className="bg-white dark:bg-slate-900 text-green-800 dark:text-green-200 p-4 rounded-lg text-sm overflow-x-auto border border-green-200 dark:border-green-800">
                <code>{JSON.stringify(config, null, 2)}</code>
              </pre>
            ) : (
              <div className="text-center py-8 text-brand-neutral dark:text-brand-neutral-light">
                <p>Internal persona is disabled</p>
                <p className="text-xs mt-2">Toggle the switch in the demo to see configuration</p>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Features Tab */}
        <TabsContent value="features" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                  1
                </span>
                Progressive Disclosure
              </h3>
              <ul className="space-y-2 text-sm text-brand-neutral dark:text-brand-neutral-light">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Sections appear only when relevant</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Smooth expand/collapse animations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Master toggle controls entire configuration visibility</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                  2
                </span>
                Smart Scope Selection
              </h3>
              <ul className="space-y-2 text-sm text-brand-neutral dark:text-brand-neutral-light">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Segmented control for enterprise scope</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Enterprise selection appears conditionally</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>"All" checkbox vs specific selection toggle</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                  3
                </span>
                Role-Based Access
              </h3>
              <ul className="space-y-2 text-sm text-brand-neutral dark:text-brand-neutral-light">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>3-way toggle: Admins, Agents, or All</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Live user count badges</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>User list filters automatically based on role</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                  4
                </span>
                Advanced User Selection
              </h3>
              <ul className="space-y-2 text-sm text-brand-neutral dark:text-brand-neutral-light">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Real-time search by name or email</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Multi-select with checkboxes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Selected users shown as avatar pills</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Select All / Clear All quick actions</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                  5
                </span>
                Elegant UI/UX
              </h3>
              <ul className="space-y-2 text-sm text-brand-neutral dark:text-brand-neutral-light">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Subtle animations using Motion</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Brand color integration (#006489)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Full dark mode support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Responsive design</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                  6
                </span>
                Minimal Clicks
              </h3>
              <ul className="space-y-2 text-sm text-brand-neutral dark:text-brand-neutral-light">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>No "Next" buttons - all in one view</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Instant selection feedback</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>One-click pill removal</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Click anywhere on row to select</span>
                </li>
              </ul>
            </Card>
          </div>

          {/* Design Philosophy */}
          <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border-purple-200 dark:border-purple-800">
            <h3 className="text-lg font-semibold mb-4 text-purple-900 dark:text-purple-100">
              Design Philosophy
            </h3>
            <div className="space-y-3 text-sm text-purple-800 dark:text-purple-200">
              <p>
                <strong>Progressive Disclosure:</strong> Only show what's needed, when it's needed. This reduces cognitive load and keeps the interface clean.
              </p>
              <p>
                <strong>Instant Feedback:</strong> Every interaction provides immediate visual feedback through animations and state changes.
              </p>
              <p>
                <strong>Contextual Grouping:</strong> Related options are visually grouped (e.g., users grouped by role when "All" is selected).
              </p>
              <p>
                <strong>Forgiving UX:</strong> Easy to undo actions (remove pills), search to filter, and bulk operations (Select All / Clear All).
              </p>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
