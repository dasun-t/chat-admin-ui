/*
 * (C) Copyright 2010-2025 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 */
"use client";
import React, { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import {
  WhatsAppMessageMenu,
  WhatsAppReplyPreview,
  WhatsAppReplyContext,
  WhatsAppMessageSelectionCheckbox,
  WhatsAppForwardMessageSelectionPopup,
  WhatsAppContactSelectionPopup,
  useWhatsAppState,
  type ChatMessageSession,
  type ChatConversationsByConsumer,
  type WhatsAppActionsConfig,
} from "./WhatsAppMessageActionsRedesign";
import { MessageCircle, Info, Sparkles } from "lucide-react";

// Mock Data
const mockMessage: ChatMessageSession = {
  messageId: "msg_1",
  external_message_id: "wa_ext_1",
  enterprise_id: "ent_1",
  consumer_id: "cons_1",
  session_id: "sess_1",
  persona_id: "persona_1",
  role: "user",
  content: "Hey, I need help with my order #12345. Can you check the status?",
  content_type: "TEXT",
  created_on: new Date("2024-11-03T10:30:00Z"),
  persona_name: "Customer Support Bot"
};

const mockAgentMessage: ChatMessageSession = {
  messageId: "msg_2",
  external_message_id: "wa_ext_2",
  replied_to_external_message_id: "wa_ext_1",
  enterprise_id: "ent_1",
  consumer_id: "cons_1",
  session_id: "sess_1",
  persona_id: "persona_1",
  role: "agent",
  content: "Sure! Let me check that for you. I'll need just a moment.",
  content_type: "TEXT",
  created_on: new Date("2024-11-03T10:31:00Z"),
  persona_name: "Customer Support Bot"
};

const mockImageMessage: ChatMessageSession = {
  messageId: "msg_3",
  external_message_id: "wa_ext_3",
  enterprise_id: "ent_1",
  consumer_id: "cons_1",
  session_id: "sess_1",
  persona_id: "persona_1",
  role: "user",
  content: JSON.stringify([{
    type: "RICH_CONTENT",
    image: "sample-image.jpg",
    caption: "Here's a screenshot of the issue I'm experiencing"
  }]),
  content_type: "JSON",
  created_on: new Date("2024-11-03T10:32:00Z"),
  persona_name: "Customer Support Bot"
};

const mockLocationMessage: ChatMessageSession = {
  messageId: "msg_4",
  external_message_id: "wa_ext_4",
  enterprise_id: "ent_1",
  consumer_id: "cons_1",
  session_id: "sess_1",
  persona_id: "persona_1",
  role: "user",
  content: "Location: [40.7128,-74.0060]",
  content_type: "TEXT",
  created_on: new Date("2024-11-03T10:33:00Z"),
  persona_name: "Customer Support Bot"
};

const mockConversations: ChatConversationsByConsumer[] = [
  {
    consumerId: "cons_1",
    currentSession: {
      enterprise_id: "ent_1",
      consumer_id: "cons_1",
      message_sessionId: "sess_1",
      persona_id: "persona_1",
      role: "user",
      content: "Last message",
      created_on: new Date(),
      total_messages: "5",
      first_name: "John Doe",
      mobile_number: "+1 (555) 123-4567",
      label_ids: [],
      last_chat_type: "user",
      last_chat_channel: "whatsapp"
    },
    currentMessages: [mockMessage, mockAgentMessage]
  },
  {
    consumerId: "cons_2",
    currentSession: {
      enterprise_id: "ent_1",
      consumer_id: "cons_2",
      message_sessionId: "sess_2",
      persona_id: "persona_1",
      role: "user",
      content: "Another conversation",
      created_on: new Date(),
      total_messages: "3",
      first_name: "Jane Smith",
      mobile_number: "+1 (555) 987-6543",
      label_ids: [],
      last_chat_type: "agent",
      last_chat_channel: "whatsapp"
    },
    currentMessages: []
  },
  {
    consumerId: "cons_3",
    currentSession: {
      enterprise_id: "ent_1",
      consumer_id: "cons_3",
      message_sessionId: "sess_3",
      persona_id: "persona_1",
      role: "user",
      content: "Third conversation",
      created_on: new Date(),
      total_messages: "7",
      first_name: "Mike Johnson",
      mobile_number: "+1 (555) 456-7890",
      label_ids: [],
      last_chat_type: "bot",
      last_chat_channel: "web"
    },
    currentMessages: []
  },
  {
    consumerId: "cons_4",
    currentSession: {
      enterprise_id: "ent_1",
      consumer_id: "cons_4",
      message_sessionId: "sess_4",
      persona_id: "persona_1",
      role: "user",
      content: "Fourth conversation",
      created_on: new Date(),
      total_messages: "2",
      first_name: "Sarah Williams",
      mobile_number: "+1 (555) 321-0987",
      label_ids: [],
      last_chat_type: "user",
      last_chat_channel: "instagram"
    },
    currentMessages: []
  },
];

const config: WhatsAppActionsConfig = {
  enableReply: true,
  enableForward: true,
  maxSelectedMessages: 10
};

export default function WhatsAppMessageActionsShowcase() {
  const [selectedDemo, setSelectedDemo] = useState("menu");
  const whatsappState = useWhatsAppState(10);

  return (
    <div className="space-y-8 p-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-whatsapp/10 to-whatsapp-dark/10 dark:from-whatsapp/20 dark:to-whatsapp-dark/20 p-6 rounded-xl border border-whatsapp/20">
        <h2 className="text-2xl font-semibold text-foreground mb-2 flex items-center gap-2">
          <MessageCircle className="w-7 h-7 text-whatsapp" />
          WhatsApp Message Actions - Redesigned
        </h2>
        <p className="text-muted-foreground mb-4">
          Modern, accessible WhatsApp-themed message interactions using semantic design tokens and shadcn components.
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="bg-background/50">
            <Sparkles className="w-3 h-3 mr-1" />
            Semantic Tokens
          </Badge>
          <Badge variant="outline" className="bg-background/50">
            Lucide Icons
          </Badge>
          <Badge variant="outline" className="bg-background/50">
            Shadcn Components
          </Badge>
          <Badge variant="outline" className="bg-background/50">
            WhatsApp Theme
          </Badge>
          <Badge variant="outline" className="bg-background/50">
            Dark Mode
          </Badge>
        </div>
      </div>

      <Tabs value={selectedDemo} onValueChange={setSelectedDemo} className="space-y-6">
        <TabsList className="grid grid-cols-6 w-full">
          <TabsTrigger value="menu">Message Menu</TabsTrigger>
          <TabsTrigger value="reply-preview">Reply Preview</TabsTrigger>
          <TabsTrigger value="reply-context">Reply Context</TabsTrigger>
          <TabsTrigger value="selection">Message Selection</TabsTrigger>
          <TabsTrigger value="forward-bar">Forward Bar</TabsTrigger>
          <TabsTrigger value="contact-modal">Contact Modal</TabsTrigger>
        </TabsList>

        {/* Message Menu Demo */}
        <TabsContent value="menu" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-whatsapp text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
              <h3>Message Menu (DropdownMenu)</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Clean dropdown menu using shadcn DropdownMenu component with WhatsApp-themed icons and proper accessibility.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* User Message (Right) */}
              <div className="space-y-3">
                <Label className="text-sm">User Message (Right-aligned)</Label>
                <div className="flex justify-end">
                  <div className="bg-whatsapp text-white rounded-lg p-3 max-w-xs flex items-start gap-2">
                    <div className="flex-1">
                      {mockMessage.content}
                    </div>
                    <WhatsAppMessageMenu
                      message={mockMessage}
                      onReply={(msg) => {
                        whatsappState.actions.setReplyingTo(msg);
                        toast.success(`Replying to: ${msg.content.substring(0, 30)}...`);
                      }}
                      onForward={() => {
                        whatsappState.actions.startForwardMode();
                        toast.info("Forward mode activated");
                      }}
                      config={config}
                      userType="user"
                    />
                  </div>
                </div>
              </div>

              {/* Agent Message (Left) */}
              <div className="space-y-3">
                <Label className="text-sm">Agent Message (Left-aligned)</Label>
                <div className="flex justify-start">
                  <div className="bg-muted text-foreground rounded-lg p-3 max-w-xs flex items-start gap-2">
                    <WhatsAppMessageMenu
                      message={mockAgentMessage}
                      onReply={(msg) => {
                        whatsappState.actions.setReplyingTo(msg);
                        toast.success(`Replying to: ${msg.content.substring(0, 30)}...`);
                      }}
                      onForward={() => {
                        whatsappState.actions.startForwardMode();
                        toast.info("Forward mode activated");
                      }}
                      config={config}
                      userType="agent"
                    />
                    <div className="flex-1">
                      {mockAgentMessage.content}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <h4 className="text-sm font-semibold text-accent mb-2 flex items-center gap-2">
                <Info className="w-4 h-4" />
                Improvements
              </h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>✅ Replaced FontAwesome with lucide-react icons (MoreVertical, CornerUpLeft, Forward)</li>
                <li>✅ Using shadcn DropdownMenu for better accessibility and animations</li>
                <li>✅ Semantic colors: hover:bg-muted, text-muted-foreground</li>
                <li>✅ WhatsApp green accent on action icons</li>
                <li>✅ Tooltip for disabled reply button</li>
                <li>✅ Proper keyboard navigation</li>
              </ul>
            </div>
          </Card>
        </TabsContent>

        {/* Reply Preview Demo */}
        <TabsContent value="reply-preview" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-whatsapp text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
              <h3>Reply Preview (Input Area)</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Shows which message you're replying to, appears above the input field with WhatsApp-themed styling.
            </p>

            <div className="space-y-6">
              {/* Text Reply */}
              <div className="space-y-3">
                <Label className="text-sm">Text Message Reply</Label>
                <div className="border rounded-lg p-4 bg-background">
                  <WhatsAppReplyPreview
                    replyingTo={mockMessage}
                    onClear={() => {
                      whatsappState.actions.clearReply();
                      toast.info("Reply cleared");
                    }}
                    senderName="John Doe"
                  />
                  <div className="h-10 bg-muted rounded-lg flex items-center px-3 text-sm text-muted-foreground">
                    Type your reply here...
                  </div>
                </div>
              </div>

              {/* Image Reply */}
              <div className="space-y-3">
                <Label className="text-sm">Image Message Reply</Label>
                <div className="border rounded-lg p-4 bg-background">
                  <WhatsAppReplyPreview
                    replyingTo={mockImageMessage}
                    onClear={() => {
                      whatsappState.actions.clearReply();
                      toast.info("Reply cleared");
                    }}
                    senderName="Jane Smith"
                  />
                  <div className="h-10 bg-muted rounded-lg flex items-center px-3 text-sm text-muted-foreground">
                    Type your reply here...
                  </div>
                </div>
              </div>

              {/* Location Reply */}
              <div className="space-y-3">
                <Label className="text-sm">Location Message Reply</Label>
                <div className="border rounded-lg p-4 bg-background">
                  <WhatsAppReplyPreview
                    replyingTo={mockLocationMessage}
                    onClear={() => {
                      whatsappState.actions.clearReply();
                      toast.info("Reply cleared");
                    }}
                    senderName="Mike Johnson"
                  />
                  <div className="h-10 bg-muted rounded-lg flex items-center px-3 text-sm text-muted-foreground">
                    Type your reply here...
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <h4 className="text-sm font-semibold text-accent mb-2 flex items-center gap-2">
                <Info className="w-4 h-4" />
                Improvements
              </h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>✅ Semantic tokens: bg-whatsapp/10, border-whatsapp, text-whatsapp-dark</li>
                <li>✅ Lucide icons for media types (Video, Volume2, FileText, MapPin)</li>
                <li>✅ Better media thumbnail display</li>
                <li>✅ Smooth fade-in animation</li>
                <li>✅ Improved close button with hover state</li>
              </ul>
            </div>
          </Card>
        </TabsContent>

        {/* Reply Context Demo */}
        <TabsContent value="reply-context" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-whatsapp text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
              <h3>Reply Context (In Message Bubble)</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Shows the original message being replied to within the chat message itself.
            </p>

            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-sm">With Text Context</Label>
                <div className="border rounded-lg p-4 bg-background">
                  <WhatsAppReplyContext
                    repliedToMessage={mockMessage}
                    onClick={(msg) => toast.info(`Scrolling to: ${msg.content.substring(0, 30)}...`)}
                  />
                  <div className="bg-muted p-3 rounded-lg ml-4">
                    {mockAgentMessage.content}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-sm">With Image Context</Label>
                <div className="border rounded-lg p-4 bg-background">
                  <WhatsAppReplyContext
                    repliedToMessage={mockImageMessage}
                    onClick={(msg) => toast.info(`Scrolling to: ${msg.messageId}`)}
                  />
                  <div className="bg-muted p-3 rounded-lg ml-4">
                    Got it! Let me review the screenshot you sent.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <h4 className="text-sm font-semibold text-accent mb-2 flex items-center gap-2">
                <Info className="w-4 h-4" />
                Improvements
              </h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>✅ Semantic tokens: bg-accent/10, border-accent</li>
                <li>✅ CornerUpLeft icon from lucide-react</li>
                <li>✅ Better hover state when clickable</li>
                <li>✅ Smooth animation on appear</li>
                <li>✅ Improved keyboard accessibility</li>
              </ul>
            </div>
          </Card>
        </TabsContent>

        {/* Message Selection Demo */}
        <TabsContent value="selection" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-whatsapp text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
              <h3>Message Selection Checkboxes</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Animated checkboxes for selecting messages to forward with WhatsApp green theme.
            </p>

            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-sm flex items-center justify-between">
                  <span>Interactive Selection Demo</span>
                  <Badge variant="secondary">{whatsappState.computed.selectedCount} selected</Badge>
                </Label>
                
                <div className="border rounded-lg p-4 bg-background space-y-2">
                  {[mockMessage, mockAgentMessage, mockImageMessage].map((msg, idx) => (
                    <div key={msg.messageId} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <WhatsAppMessageSelectionCheckbox
                        isSelected={whatsappState.state.selectedMessages.has(msg.messageId)}
                        canSelectMore={whatsappState.computed.canSelectMore}
                        onToggle={() => whatsappState.actions.toggleMessageSelection(msg.messageId)}
                      />
                      <div className="flex-1 text-sm text-foreground truncate">
                        {msg.content.substring(0, 60)}...
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={() => {
                    whatsappState.actions.exitForwardMode();
                    toast.info("Selection cleared");
                  }}
                  variant="outline"
                  size="sm"
                  className="w-full"
                  disabled={whatsappState.computed.selectedCount === 0}
                >
                  Clear Selection
                </Button>
              </div>
            </div>

            <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <h4 className="text-sm font-semibold text-accent mb-2 flex items-center gap-2">
                <Info className="w-4 h-4" />
                Improvements
              </h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>✅ WhatsApp green color using CSS variable: hsl(var(--whatsapp))</li>
                <li>✅ Smooth entrance animation with spring physics</li>
                <li>✅ Proper disabled state styling</li>
                <li>✅ Screen reader support</li>
              </ul>
            </div>
          </Card>
        </TabsContent>

        {/* Forward Bar Demo */}
        <TabsContent value="forward-bar" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-whatsapp text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">5</span>
              <h3>Forward Bottom Bar</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Floating action bar that appears at the bottom when messages are selected for forwarding.
            </p>

            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-sm">Toggle Forward Bar</Label>
                <div className="flex items-center gap-3">
                  <Switch
                    id="forward-bar-toggle"
                    checked={whatsappState.state.isForwardMode && whatsappState.computed.selectedCount > 0}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        whatsappState.actions.startForwardMode();
                        whatsappState.actions.toggleMessageSelection(mockMessage.messageId);
                        whatsappState.actions.toggleMessageSelection(mockAgentMessage.messageId);
                      } else {
                        whatsappState.actions.exitForwardMode();
                      }
                    }}
                  />
                  <Label htmlFor="forward-bar-toggle" className="cursor-pointer">
                    Show forward bar with 2 messages selected
                  </Label>
                </div>
              </div>

              <div className="border-2 border-dashed border-whatsapp/30 rounded-lg p-8 bg-muted/30 min-h-[200px] relative">
                <p className="text-sm text-muted-foreground text-center">
                  The forward bar will appear at the bottom of the viewport when messages are selected.
                  <br />
                  Toggle the switch above to preview.
                </p>
                
                <WhatsAppForwardMessageSelectionPopup
                  selectedCount={whatsappState.computed.selectedCount}
                  onCancel={() => {
                    whatsappState.actions.exitForwardMode();
                    toast.info("Forward cancelled");
                  }}
                  onConfirm={() => {
                    whatsappState.actions.openContactSelection();
                    toast.success("Opening contact selection...");
                  }}
                  isVisible={whatsappState.state.isForwardMode && whatsappState.computed.selectedCount > 0}
                />
              </div>
            </div>

            <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <h4 className="text-sm font-semibold text-accent mb-2 flex items-center gap-2">
                <Info className="w-4 h-4" />
                Improvements
              </h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>✅ Semantic tokens: bg-card, border-border, text-foreground</li>
                <li>✅ Lucide MessageCircle icon</li>
                <li>✅ WhatsApp green for primary action button</li>
                <li>✅ Better shadow and elevation</li>
                <li>✅ Improved slide-up animation</li>
                <li>✅ Animated counter with color transition</li>
              </ul>
            </div>
          </Card>
        </TabsContent>

        {/* Contact Modal Demo */}
        <TabsContent value="contact-modal" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-whatsapp text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">6</span>
              <h3>Contact Selection Modal</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Modern dialog for selecting contacts to forward messages to, with search functionality and better UX.
            </p>

            <div className="space-y-6">
              <Button
                onClick={() => {
                  whatsappState.actions.startForwardMode();
                  whatsappState.actions.toggleMessageSelection(mockMessage.messageId);
                  whatsappState.actions.openContactSelection();
                }}
                className="w-full bg-whatsapp hover:bg-whatsapp-hover text-white"
              >
                Open Contact Selection Modal
              </Button>

              <WhatsAppContactSelectionPopup
                isOpen={whatsappState.state.isContactSelectionOpen}
                conversations={mockConversations}
                selectedContacts={whatsappState.state.selectedContacts}
                onClose={() => {
                  whatsappState.actions.closeContactSelection();
                  toast.info("Contact selection closed");
                }}
                onToggleContact={(contactId) => {
                  whatsappState.actions.toggleContactSelection(contactId);
                }}
                onClearAll={() => {
                  whatsappState.actions.clearAllContacts();
                  toast.info("All contacts deselected");
                }}
                onConfirm={() => {
                  const count = whatsappState.state.selectedContacts.size;
                  whatsappState.actions.closeContactSelection();
                  whatsappState.actions.exitForwardMode();
                  toast.success(`Messages forwarded to ${count} contact${count !== 1 ? 's' : ''}!`);
                }}
                selectedCount={whatsappState.computed.selectedCount || 1}
              />
            </div>

            <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <h4 className="text-sm font-semibold text-accent mb-2 flex items-center gap-2">
                <Info className="w-4 h-4" />
                Improvements
              </h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>✅ Using shadcn Dialog instead of custom modal</li>
                <li>✅ Search functionality with real-time filtering</li>
                <li>✅ Lucide icons (Search, Users, MessageCircle, Globe, Instagram, Mail)</li>
                <li>✅ Better contact card design with hover effects</li>
                <li>✅ Select all/none functionality</li>
                <li>✅ Empty state with icon</li>
                <li>✅ Semantic color tokens throughout</li>
                <li>✅ WhatsApp green theme for primary actions</li>
              </ul>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Summary Card */}
      <Card className="p-6 border-2 border-whatsapp/30 bg-whatsapp/5">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-whatsapp" />
          Summary of Changes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-foreground mb-2">Design System</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>✅ All hardcoded colors → Semantic tokens</li>
              <li>✅ FontAwesome → lucide-react icons</li>
              <li>✅ Custom components → shadcn components</li>
              <li>✅ WhatsApp HSL colors in globals.css</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">User Experience</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>✅ Better accessibility (ARIA, keyboard nav)</li>
              <li>✅ Improved animations and transitions</li>
              <li>✅ Search functionality in contact modal</li>
              <li>✅ Loading states and error handling</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
