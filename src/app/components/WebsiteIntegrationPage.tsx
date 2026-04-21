import React, { useState } from "react";
import {
  ArrowLeft,
  Copy,
  Check,
  Globe,
  Code,
  Zap,
  Shield,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

interface WebsiteIntegrationPageProps {
  onBack: () => void;
}

export default function WebsiteIntegrationPage({
  onBack,
}: WebsiteIntegrationPageProps) {
  const [copiedSteps, setCopiedSteps] = useState<{
    [key: string]: boolean;
  }>({});

  const copyToClipboard = (text: string, stepId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSteps((prev) => ({ ...prev, [stepId]: true }));
    setTimeout(() => {
      setCopiedSteps((prev) => ({ ...prev, [stepId]: false }));
    }, 2000);
  };

  const step1Code = `<script src="http://localhost:3090/chat/assets/chat-bubble.js"></script>`;

  const step2Code = `<script>
window.sproutWebChat.init({
  "hostUrl": "http://localhost:3090/chat",
  "chatId": "q760a887-ac34-4900-a864-7c3efe121d7a"
});
</script>`;

  const features = [
    {
      icon: Zap,
      title: "Real-time Chat",
      description:
        "Instant messaging with your website visitors",
    },
    {
      icon: Globe,
      title: "Multi-device Support",
      description: "Works seamlessly across desktop and mobile",
    },
    {
      icon: Shield,
      title: "Secure Integration",
      description:
        "Enterprise-grade security and data protection",
    },
    {
      icon: Code,
      title: "Easy Implementation",
      description:
        "Simple script integration with customization options",
    },
  ];

  return (
    <div className="flex-1 p-8 overflow-auto">
      <div className="w-full">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-6 text-brand-primary hover:text-brand-primary-dark hover:bg-brand-primary/5"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Integrations
          </Button>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center">
              <Globe className="w-8 h-8 text-brand-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-brand-neutral-dark">
                Website Integration
              </h1>
              <p className="text-brand-neutral">
                Integrate your website with Sprout to manage
                chats, automate workflows, and boost efficiency
                effortlessly.
              </p>
            </div>
            <Badge className="bg-brand-accent text-white border-brand-accent ml-auto">
              Integrated
            </Badge>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="border-border hover:border-brand-primary/30 transition-colors"
              >
                <CardContent className="p-4 text-center">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-5 h-5 text-brand-primary" />
                  </div>
                  <h3 className="font-medium text-brand-neutral-dark mb-1 text-sm">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-brand-neutral">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Implementation Steps */}
        <div className="space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold text-brand-neutral-dark mb-2">
              Implementation Guide
            </h2>
            <p className="text-brand-neutral">
              Follow these simple steps to integrate the chat
              widget into your website
            </p>
          </div>

          {/* Step 1 */}
          <Card className="border border-border shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center font-medium text-sm flex-shrink-0">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-brand-neutral-dark mb-2">
                    Add the following script tag in the
                    &lt;head&gt; of your HTML page
                  </h3>
                  <div className="bg-brand-neutral-dark rounded-lg p-4 relative group">
                    <pre className="text-sm text-green-400 font-mono overflow-x-auto">
                      <code>{step1Code}</code>
                    </pre>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        copyToClipboard(step1Code, "step1")
                      }
                      className="absolute top-3 right-3 h-8 w-8 p-0 bg-white/10 border-white/20 text-white hover:bg-white/20"
                    >
                      {copiedSteps.step1 ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 2 */}
          <Card className="border border-border shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center font-medium text-sm flex-shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-brand-neutral-dark mb-2">
                    Add following code before the closing
                    &lt;/body&gt; tag in your web site's HTML
                    page
                  </h3>
                  <div className="bg-brand-neutral-dark rounded-lg p-4 relative group">
                    <pre className="text-sm text-green-400 font-mono overflow-x-auto whitespace-pre-wrap">
                      <code>{step2Code}</code>
                    </pre>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        copyToClipboard(step2Code, "step2")
                      }
                      className="absolute top-3 right-3 h-8 w-8 p-0 bg-white/10 border-white/20 text-white hover:bg-white/20"
                    >
                      {copiedSteps.step2 ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 3 */}
          <Card className="border border-border shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center font-medium text-sm flex-shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-brand-neutral-dark mb-2">
                    Test Your Integration
                  </h3>
                  <p className="text-brand-neutral mb-4">
                    Save your HTML file and open it in a web
                    browser. The chat widget should appear in
                    the bottom right corner of your page.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Badge
                      variant="outline"
                      className="text-brand-primary border-brand-primary"
                    >
                      ✓ Chat bubble visible
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-brand-primary border-brand-primary"
                    >
                      ✓ Responsive design
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-brand-primary border-brand-primary"
                    >
                      ✓ Interactive messaging
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Options */}
        <Card className="mt-8 bg-white border-brand-primary/20">
          <CardContent className="p-6">
            <h3 className="font-semibold text-brand-neutral-dark mb-4">
              Need Help or Customization?
            </h3>
            <p className="text-brand-neutral mb-6">
              Our team can help you customize the chat widget
              appearance, set up advanced features, or
              troubleshoot any integration issues.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="outline"
                className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
              >
                View Documentation
              </Button>
              <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white">
                Contact Support
              </Button>
              <Button
                variant="outline"
                className="border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white"
              >
                Advanced Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}