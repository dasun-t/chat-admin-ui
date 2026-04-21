import React from "react";
import { QuickReplyManager } from "@/components/quickReply/QuickReplyManager";

/**
 * Quick Reply Demo Page
 * 
 * This is a demo page to test the Quick Reply system.
 * You can access it at /quick-replies-demo
 * 
 * Once tested, integrate <QuickReplyManager /> into your actual admin settings page.
 */
export default function QuickRepliesDemo() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl text-card-foreground mb-2">
            Quick Replies Demo
          </h1>
          <p className="text-muted-foreground">
            Test the complete quick reply management system. This page uses mock data.
          </p>
        </div>

        <QuickReplyManager />
      </div>
    </div>
  );
}
