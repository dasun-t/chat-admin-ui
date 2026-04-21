import React, { useState } from "react";
import { EnhancedContactSelection, Contact, ContactGroup } from "../EnhancedContactSelection";

interface SelectAudienceStepProps {
  selectedContacts: Contact[];
  setSelectedContacts: React.Dispatch<
    React.SetStateAction<Contact[]>
  >;
}

export function SelectAudienceStep({
  selectedContacts,
  setSelectedContacts,
}: SelectAudienceStepProps) {
  // Enhanced mock data with better structure
  const mockContacts: Contact[] = [
    {
      id: "1",
      name: "John Doe",
      phone: "+84712245578",
      email: "john.doe@example.com",
      avatar: "",
      lastSeen: "2 minutes ago",
      status: "online",
      groups: ["VIP Customers"],
      isFavorite: true,
      responseRate: 85,
      lastCampaign: "2024-01-15",
      isEligible: true,
      notes: "High-value customer",
    },
    {
      id: "2",
      name: "NewUser",
      phone: "+84756719115",
      email: "newuser@example.com",
      lastSeen: "1 hour ago",
      status: "offline",
      groups: ["New Subscribers"],
      responseRate: 92,
      isEligible: true,
    },
    {
      id: "3",
      name: "sprout-hari",
      phone: "+84756719115",
      email: "hari@sprout.com",
      lastSeen: "5 minutes ago",
      status: "online",
      groups: ["Active Users", "VIP Customers"],
      isFavorite: true,
      responseRate: 78,
      isEligible: true,
    },
    {
      id: "4",
      name: "Sarah Wilson",
      phone: "+84723456789",
      email: "sarah.wilson@example.com",
      lastSeen: "3 hours ago",
      status: "offline",
      groups: ["Active Users"],
      responseRate: 65,
      isEligible: true,
    },
    {
      id: "5",
      name: "Mike Johnson",
      phone: "+84734567890",
      email: "mike.johnson@example.com",
      lastSeen: "30 minutes ago",
      status: "online",
      groups: ["VIP Customers"],
      responseRate: 88,
      isEligible: true,
    },
    {
      id: "6",
      name: "Emily Davis",
      phone: "+84745678901",
      email: "emily.davis@example.com",
      lastSeen: "1 day ago",
      status: "offline",
      groups: [],
      responseRate: 45,
      isEligible: false, // Not eligible for demo purposes
      notes: "Opted out of promotional messages",
    },
  ];

  const mockGroups: ContactGroup[] = [
    {
      id: "1",
      name: "VIP Customers",
      description: "High-value customers with premium status",
      contactCount: 3,
      memberIds: ["1", "3", "5"],
      type: "static",
      responseRate: 84,
      lastUsed: "2024-01-20",
    },
    {
      id: "2",
      name: "New Subscribers",
      description: "Recently joined customers in the last 30 days",
      contactCount: 1,
      memberIds: ["2"],
      type: "dynamic",
      criteria: "joined_date > 30_days_ago",
      responseRate: 92,
      lastUsed: "2024-01-18",
    },
    {
      id: "3",
      name: "Active Users",
      description: "Users with recent app activity",
      contactCount: 2,
      memberIds: ["3", "4"],
      type: "dynamic",
      criteria: "last_activity < 7_days_ago",
      responseRate: 72,
      lastUsed: "2024-01-22",
    },
  ];

  return (
    <div className="space-y-6">
      <EnhancedContactSelection
        contacts={mockContacts}
        groups={mockGroups}
        selectedContacts={selectedContacts}
        onContactsChange={setSelectedContacts}
        campaignType="promotional"
      />
    </div>
  );
}