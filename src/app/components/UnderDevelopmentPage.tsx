import React from "react";
import {
  ArrowLeft,
  Construction,
  Clock,
  Bell,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

interface UnderDevelopmentPageProps {
  onBack: () => void;
  integrationTitle: string;
  integrationIcon: React.ComponentType<any>;
}

export default function UnderDevelopmentPage({
  onBack,
  integrationTitle,
  integrationIcon: Icon,
}: UnderDevelopmentPageProps) {
  return (
    <div className="flex-1 p-8 overflow-auto">
      <div className="max-w-4xl mx-auto">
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
        </div>

        {/* Main Content */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto border-border shadow-lg">
            <CardContent className="p-12">
              {/* Icon and Construction Symbol */}
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-brand-neutral-light/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-10 h-10 text-brand-neutral" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center border-4 border-white">
                  <Construction className="w-6 h-6 text-orange-600" />
                </div>
              </div>

              {/* Content */}
              <h1 className="text-2xl font-semibold text-brand-neutral-dark mb-4">
                {integrationTitle} Integration
              </h1>
              <p className="text-brand-neutral mb-8 max-w-md mx-auto">
                We're working hard to bring you the{" "}
                {integrationTitle} integration. This feature is
                currently under development and will be
                available soon.
              </p>

              {/* Features Coming Soon */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-left">
                <div className="flex items-start gap-3 p-4 bg-brand-secondary rounded-lg">
                  <Clock className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-brand-neutral-dark text-sm mb-1">
                      Coming Soon
                    </h3>
                    <p className="text-xs text-brand-neutral">
                      Expected release in the next quarter
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-brand-secondary rounded-lg">
                  <Bell className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-brand-neutral-dark text-sm mb-1">
                      Get Notified
                    </h3>
                    <p className="text-xs text-brand-neutral">
                      We'll notify you when it's ready
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                >
                  <Bell className="w-4 h-4 mr-2" />
                  Notify Me When Ready
                </Button>
                <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white">
                  Request Priority Access
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Additional Info */}
          <div className="mt-8 max-w-md mx-auto">
            <p className="text-sm text-brand-neutral">
              In the meantime, check out our other available
              integrations or contact our support team if you
              have specific requirements for {integrationTitle}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}