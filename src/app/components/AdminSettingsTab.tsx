import React, { useState } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Shield, Tag, MessageSquare } from "lucide-react";
import LabelsTab from "./LabelsTab";
import QuickRepliesTab from "./QuickRepliesTab";

export default function AdminSettingsTab() {
  const [activeSubTab, setActiveSubTab] = useState("labels");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center pb-4">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-brand-primary" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-brand-neutral-dark">
              Admin Settings
            </h3>
            <p className="text-brand-neutral text-sm">
              Manage labels, quick replies, and other administrative features
            </p>
          </div>
        </div>
      </div>

      {/* Admin Sub-tabs */}
      <Card className="border-border/50">
        <CardContent className="p-6">
          <Tabs
            value={activeSubTab}
            onValueChange={setActiveSubTab}
            className="w-full"
          >
            <TabsList className="mb-6 bg-brand-secondary">
              <TabsTrigger value="labels" className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Labels
              </TabsTrigger>
              <TabsTrigger value="quick-replies" className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Quick Replies
              </TabsTrigger>
            </TabsList>

            <TabsContent value="labels" className="mt-0">
              <LabelsTab />
            </TabsContent>

            <TabsContent value="quick-replies" className="mt-0">
              <QuickRepliesTab />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}