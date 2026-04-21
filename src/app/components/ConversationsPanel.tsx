import React, { useState } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import { ScrollArea } from "./ui/scroll-area";
import ContactCard, { ContactCardProps } from "./ContactCard";
import FilterSection from "./FilterSection";
import AgentStatus from "./AgentStatus";

interface ConversationsPanelProps {
  selectedConversationId?: string;
  onSelectConversation?: (conversationId: string) => void;
}

// Mock data for demonstration
const mockConversations: (ContactCardProps & {
  status: "active" | "pending" | "closed" | "missed";
  assignedTo: "mine" | "other";
})[] = [
  {
    id: "1",
    name: "dasun",
    phoneNumber: "(17069097466)",
    conversationType: "agent",
    channel: "web",
    labels: ["important", "lead"],
    lastMessage:
      "Booking Confirmed Doctor's Name: Dr Luthru-Rajavaruna Appointment Date: 10-7-2025 Appointment Time: 12:00 Service Type: Teeth-Cleaning",
    timestamp: "25-07-2025 13:08",
    isActive: true,
    isAgentLive: true,
    unreadCount: 0,
    status: "active",
    assignedTo: "mine",
  },
  {
    id: "2",
    name: "test",
    phoneNumber: "07669885533",
    conversationType: "agent",
    channel: "whatsapp",
    labels: ["follow-up"],
    lastMessage:
      "Welcome Smile Dental Hospitals Select a service",
    timestamp: "25-07-2025 13:15",
    isActive: false,
    unreadCount: 1,
    status: "closed",
    assignedTo: "other",
  },
  {
    id: "3",
    name: "dasun",
    phoneNumber: "07748885858",
    conversationType: "bot",
    channel: "messenger",
    labels: ["new-client", "paid"],
    lastMessage:
      "Thank you for choosing our dental services. How can I help you today?",
    timestamp: "25-07-2025 14:18",
    isActive: true,
    unreadCount: 5,
    status: "active",
    assignedTo: "other",
  },
  {
    id: "4",
    name: "Sarah Johnson",
    phoneNumber: "(555) 123-4567",
    conversationType: "assistant",
    channel: "instagram",
    labels: ["important"],
    lastMessage:
      "I need to reschedule my appointment for next week.",
    timestamp: "25-07-2025 11:45",
    isActive: false,
    unreadCount: 0,
    status: "closed",
    assignedTo: "mine",
  },
  {
    id: "5",
    name: "Mike Chen",
    phoneNumber: "+1 234 567 8901",
    conversationType: "bot",
    channel: "web",
    labels: ["new-client"],
    lastMessage:
      "Hi, I'm interested in your dental insurance plans. Can you provide more information?",
    timestamp: "25-07-2025 15:30",
    isActive: true,
    unreadCount: 2,
    status: "active",
    assignedTo: "mine",
  },
  {
    id: "6",
    name: "Emma Davis",
    phoneNumber: "+1 345 678 9012",
    conversationType: "agent",
    channel: "whatsapp",
    labels: ["follow-up", "paid"],
    lastMessage:
      "Thank you for the treatment. Everything looks great!",
    timestamp: "25-07-2025 16:45",
    isActive: false,
    unreadCount: 0,
    status: "closed",
    assignedTo: "other",
  },
  {
    id: "7",
    name: "Alex Thompson",
    phoneNumber: "+1 456 789 0123",
    conversationType: "assistant",
    channel: "messenger",
    labels: ["important", "lead"],
    lastMessage:
      "Is it possible to schedule an emergency appointment?",
    timestamp: "25-07-2025 17:20",
    isActive: true,
    unreadCount: 7,
    status: "active",
    assignedTo: "other",
  },
  {
    id: "8",
    name: "Lisa Wilson",
    phoneNumber: "+1 567 890 1234",
    conversationType: "bot",
    channel: "instagram",
    labels: ["new-client"],
    lastMessage:
      "I saw your post about teeth whitening. What are the prices?",
    timestamp: "25-07-2025 18:10",
    isActive: false,
    unreadCount: 1,
    status: "missed",
    assignedTo: "mine",
  },
  {
    id: "9",
    name: "John Miller",
    phoneNumber: "+1 678 901 2345",
    conversationType: "agent",
    channel: "web",
    labels: ["pending"],
    lastMessage:
      "I just sent you my insurance information. Can you check if it's valid?",
    timestamp: "25-07-2025 19:00",
    isActive: true,
    unreadCount: 3,
    status: "pending",
    assignedTo: "mine",
  },
  {
    id: "10",
    name: "Rachel Green",
    phoneNumber: "+1 789 012 3456",
    conversationType: "bot",
    channel: "whatsapp",
    labels: ["new-client"],
    lastMessage:
      "Waiting for confirmation on my appointment request.",
    timestamp: "25-07-2025 19:15",
    isActive: true,
    unreadCount: 1,
    status: "pending",
    assignedTo: "other",
  },
  {
    id: "11",
    name: "David Kim",
    phoneNumber: "+1 890 123 4567",
    conversationType: "assistant",
    channel: "messenger",
    labels: ["follow-up"],
    lastMessage:
      "Can someone please get back to me about my query?",
    timestamp: "25-07-2025 19:30",
    isActive: false,
    unreadCount: 2,
    status: "pending",
    assignedTo: "mine",
  },
  {
    id: "12",
    name: "Maria Garcia",
    phoneNumber: "+1 901 234 5678",
    conversationType: "agent",
    channel: "instagram",
    labels: ["important"],
    lastMessage:
      "I tried calling but no one answered. Please call me back.",
    timestamp: "25-07-2025 10:30",
    isActive: false,
    unreadCount: 4,
    status: "missed",
    assignedTo: "other",
  },
];

export default function ConversationsPanel({
  selectedConversationId,
  onSelectConversation,
}: ConversationsPanelProps) {
  const [activeTab, setActiveTab] = useState<
    "active" | "pending" | "closed" | "missed"
  >("active");
  const [activeSubTab, setActiveSubTab] = useState<
    "mine" | "all"
  >("mine");
  const [filteredConversations, setFilteredConversations] =
    useState(mockConversations);

  const handleFilterChange = (filters: any) => {
    // Apply filtering logic here
    console.log("Applying filters:", filters);
    // For demo purposes, we'll just use the original data
    setFilteredConversations(mockConversations);
  };

  const getConversationsByTab = (
    tab: "active" | "pending" | "closed" | "missed",
    scope?: "mine" | "all",
  ) => {
    let conversations = filteredConversations.filter(
      (conv) => conv.status === tab,
    );

    // Apply scope filter only for active tab
    if (tab === "active" && scope === "mine") {
      conversations = conversations.filter(
        (conv) => conv.assignedTo === "mine",
      );
    }

    return conversations;
  };

  const activeConversations = getConversationsByTab(
    "active",
    activeSubTab,
  );
  const pendingConversations = getConversationsByTab("pending");
  const closedConversations = getConversationsByTab("closed");
  const missedConversations = getConversationsByTab("missed");

  // Calculate counts for main tabs
  const activeCount = filteredConversations.filter(
    (c) => c.status === "active",
  ).length;
  const pendingCount = filteredConversations.filter(
    (c) => c.status === "pending",
  ).length;
  const closedCount = filteredConversations.filter(
    (c) => c.status === "closed",
  ).length;
  const missedCount = filteredConversations.filter(
    (c) => c.status === "missed",
  ).length;

  // Calculate counts for sub-tabs (Active only)
  const mineCount = filteredConversations.filter(
    (c) => c.status === "active" && c.assignedTo === "mine",
  ).length;
  const allCount = filteredConversations.filter(
    (c) => c.status === "active",
  ).length;

  return (
    <div className="w-full flex flex-col h-full overflow-hidden">
      {/* Filter Section */}
      <FilterSection onFilterChange={handleFilterChange} />

      {/* Conversations Tabs */}
      <div className="flex-1 flex flex-col min-h-0">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="flex-1 flex flex-col"
        >
          <TabsList className="grid w-full grid-cols-4 mt-3 bg-background h-auto">
            <TabsTrigger
              value="active"
              className="data-[state=active]:border-brand-primary data-[state=active]:text-brand-primary text-xs relative py-2 px-1 flex items-center justify-center gap-1"
            >
              <span>Active</span>
              {activeCount > 0 && (
                <span className="bg-brand-primary/20 text-brand-primary data-[state=active]:bg-background/30 data-[state=active]:text-white text-xs px-1.5 py-1 rounded-full min-w-[10px] text-center leading-none">
                  {activeCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="pending"
              className="data-[state=active]:border-brand-primary data-[state=active]:text-brand-primary text-xs py-2 px-1 flex items-center justify-center gap-1"
            >
              <span>Pending</span>
              {pendingCount > 0 && (
                <span className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 data-[state=active]:bg-background/30 data-[state=active]:text-white text-xs px-1.5 py-1 rounded-full min-w-[10px] text-center leading-none">
                  {pendingCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="closed"
              className="data-[state=active]:border-brand-primary data-[state=active]:text-brand-primary text-xs py-2 px-1 flex items-center justify-center gap-1"
            >
              <span>Closed</span>
              {closedCount > 0 && (
                <span className="bg-brand-primary/20 text-brand-primary data-[state=active]:bg-background/30 data-[state=active]:text-white text-xs px-1.5 py-1 rounded-full min-w-[10px] text-center leading-none">
                  {closedCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="missed"
              className="data-[state=active]:border-brand-primary data-[state=active]:text-brand-primary text-xs py-2 px-1 flex items-center justify-center gap-1"
            >
              <span>Missed</span>
              {missedCount > 0 && (
                <span className="bg-red-500 text-white text-xs px-1.5 py-1 rounded-full min-w-[10px] text-center leading-none">
                  {missedCount}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Sub-tabs: Only show for Active tab */}
          {activeTab === "active" && (
            <div className="">
              <Tabs
                value={activeSubTab}
                onValueChange={setActiveSubTab}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-2 bg-background h-auto">
                  <TabsTrigger
                    value="mine"
                    className="data-[state=active]:border-brand-primary data-[state=active]:text-brand-primary text-xs py-1 px-1 flex items-center justify-center gap-1"
                  >
                    <span>My Chats</span>
                    {mineCount > 0 && (
                      <span className="bg-brand-primary/20 text-brand-primary data-[state=active]:bg-background/30 data-[state=active]:text-white text-xs px-1.5 py-1 rounded-full min-w-[10px] text-center leading-none">
                        {mineCount}
                      </span>
                    )}
                  </TabsTrigger>
                  <TabsTrigger
                    value="all"
                    className="data-[state=active]:border-brand-primary data-[state=active]:text-brand-primary text-xs py-1 px-1 flex items-center justify-center gap-1"
                  >
                    <span>All Chats</span>
                    {allCount > 0 && (
                      <span className="bg-brand-primary/20 text-brand-primary data-[state=active]:bg-background/30 data-[state=active]:text-white text-xs px-1.5 py-1 rounded-full min-w-[10px] text-center leading-none">
                        {allCount}
                      </span>
                    )}
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          )}

          <TabsContent
            value="active"
            className="flex-1 mt-0 overflow-hidden"
          >
            <ScrollArea className="h-full">
              <div className="py-2 space-y-2">
                {activeConversations.map((conversation) => (
                  <ContactCard
                    key={conversation.id}
                    {...conversation}
                    isSelected={
                      selectedConversationId === conversation.id
                    }
                    onClick={() =>
                      onSelectConversation?.(conversation.id)
                    }
                  />
                ))}
                {activeConversations.length === 0 && (
                  <div className="flex items-center justify-center h-32">
                    <p className="text-brand-neutral text-center text-sm">
                      No active conversations{" "}
                      {activeSubTab === "mine"
                        ? "assigned to you"
                        : ""}
                    </p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent
            value="pending"
            className="flex-1 mt-0 overflow-hidden"
          >
            <ScrollArea className="h-full">
              <div className="py-2 space-y-2">
                {pendingConversations.map((conversation) => (
                  <ContactCard
                    key={conversation.id}
                    {...conversation}
                    isSelected={
                      selectedConversationId === conversation.id
                    }
                    onClick={() =>
                      onSelectConversation?.(conversation.id)
                    }
                  />
                ))}
                {pendingConversations.length === 0 && (
                  <div className="flex items-center justify-center h-32">
                    <p className="text-brand-neutral text-center text-sm">
                      No pending conversations
                    </p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent
            value="closed"
            className="flex-1 mt-0 overflow-hidden"
          >
            <ScrollArea className="h-full">
              <div className="py-2 space-y-2">
                {closedConversations.map((conversation) => (
                  <ContactCard
                    key={conversation.id}
                    {...conversation}
                    isSelected={
                      selectedConversationId === conversation.id
                    }
                    onClick={() =>
                      onSelectConversation?.(conversation.id)
                    }
                  />
                ))}
                {closedConversations.length === 0 && (
                  <div className="flex items-center justify-center h-32">
                    <p className="text-brand-neutral text-center text-sm">
                      No closed conversations
                    </p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent
            value="missed"
            className="flex-1 mt-0 overflow-hidden"
          >
            <ScrollArea className="h-full">
              <div className="p-2 space-y-2">
                {missedConversations.map((conversation) => (
                  <ContactCard
                    key={conversation.id}
                    {...conversation}
                    isSelected={
                      selectedConversationId === conversation.id
                    }
                    onClick={() =>
                      onSelectConversation?.(conversation.id)
                    }
                  />
                ))}
                {missedConversations.length === 0 && (
                  <div className="flex items-center justify-center h-32">
                    <p className="text-brand-neutral text-center text-sm">
                      No missed conversations
                    </p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}