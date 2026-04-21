import React, { useState } from "react";
import {
  Plus,
  Eye,
  Edit3,
  Clock,
  CheckCircle,
  Send,
  Users,
  MessageSquare,
  TrendingUp,
  Calendar,
  Filter,
  Search,
  MoreVertical,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import CreateCampaignPage from "./campaign/CreateCampaignPage";

interface Campaign {
  id: string;
  name: string;
  status: "completed" | "scheduled" | "draft" | "sending";
  scheduledFor?: Date;
  completedAt?: Date;
  metrics: {
    sent: number;
    delivered: number;
    read: number;
    replied: number;
  };
  recipients: number;
  template: string;
  createdAt: Date;
}

export default function CampaignsPage() {
  const [selectedTab, setSelectedTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showCreateCampaign, setShowCreateCampaign] = useState(false);

  // Mock campaign data
  const campaigns: Campaign[] = [
    {
      id: "1",
      name: "Summer Sale Promotion",
      status: "completed",
      completedAt: new Date("2024-01-10"),
      metrics: {
        sent: 856,
        delivered: 843,
        read: 721,
        replied: 89,
      },
      recipients: 856,
      template: "summer_sale_template",
      createdAt: new Date("2024-01-08"),
    },
    {
      id: "2",
      name: "Product Launch Announcement",
      status: "scheduled",
      scheduledFor: new Date("2024-01-15T10:00:00"),
      metrics: {
        sent: 0,
        delivered: 0,
        read: 0,
        replied: 0,
      },
      recipients: 1234,
      template: "product_launch_template",
      createdAt: new Date("2024-01-12"),
    },
    {
      id: "3",
      name: "Welcome Series - Week 1",
      status: "completed",
      completedAt: new Date("2024-01-05"),
      metrics: {
        sent: 432,
        delivered: 428,
        read: 356,
        replied: 45,
      },
      recipients: 432,
      template: "welcome_template",
      createdAt: new Date("2024-01-04"),
    },
    {
      id: "4",
      name: "Cart Abandonment Reminder",
      status: "scheduled",
      scheduledFor: new Date("2024-01-16T14:30:00"),
      metrics: {
        sent: 0,
        delivered: 0,
        read: 0,
        replied: 0,
      },
      recipients: 567,
      template: "cart_reminder_template",
      createdAt: new Date("2024-01-13"),
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge className="bg-brand-accent/10 text-brand-accent border border-brand-accent">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completed
          </Badge>
        );
      case "scheduled":
        return (
          <Badge className="bg-orange-500/10 text-orange-500 border border-orange-500">
            <Clock className="w-3 h-3 mr-1" />
            Scheduled
          </Badge>
        );
      case "sending":
        return (
          <Badge className="bg-blue-500/10 text-blue-500 border border-blue-500">
            <Send className="w-3 h-3 mr-1" />
            Sending
          </Badge>
        );
      default:
        return (
          <Badge variant="outline">
            <Edit3 className="w-3 h-3 mr-1" />
            Draft
          </Badge>
        );
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getDeliveryRate = (metrics: Campaign["metrics"]) => {
    if (metrics.sent === 0) return 0;
    return Math.round((metrics.delivered / metrics.sent) * 100);
  };

  const getReadRate = (metrics: Campaign["metrics"]) => {
    if (metrics.delivered === 0) return 0;
    return Math.round((metrics.read / metrics.delivered) * 100);
  };

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch = campaign.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      campaign.status === statusFilter;
    const matchesTab =
      selectedTab === "all" ||
      (selectedTab === "completed" &&
        campaign.status === "completed") ||
      (selectedTab === "scheduled" &&
        campaign.status === "scheduled");

    return matchesSearch && matchesStatus && matchesTab;
  });

  const handleCreateCampaign = () => {
    setShowCreateCampaign(true);
  };

  const handleBackFromCreateCampaign = () => {
    setShowCreateCampaign(false);
  };

  const handlePreviewCampaign = (campaignId: string) => {
    // TODO: Implement campaign preview
    console.log("Preview campaign:", campaignId);
  };

  const handleEditCampaign = (campaignId: string) => {
    // TODO: Implement campaign editing
    console.log("Edit campaign:", campaignId);
  };

  if (showCreateCampaign) {
    return <CreateCampaignPage onBack={handleBackFromCreateCampaign} />;
  }

  return (
    <div className="flex-1 w-full min-h-screen overflow-auto">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-brand-neutral-dark mb-2">
              Campaigns
            </h1>
            <p className="text-brand-neutral">
              Manage and monitor your WhatsApp broadcast
              campaigns
            </p>
          </div>
          <Button
            onClick={handleCreateCampaign}
            className="bg-brand-primary hover:bg-brand-primary-dark text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create New Campaign
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-brand-neutral mb-1">
                    Total Campaigns
                  </p>
                  <p className="text-2xl font-semibold text-brand-neutral-dark">
                    {campaigns.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-brand-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-brand-neutral mb-1">
                    Active Campaigns
                  </p>
                  <p className="text-2xl font-semibold text-brand-neutral-dark">
                    {
                      campaigns.filter(
                        (c) =>
                          c.status === "scheduled" ||
                          c.status === "sending",
                      ).length
                    }
                  </p>
                </div>
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-orange-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-brand-neutral mb-1">
                    Messages Sent
                  </p>
                  <p className="text-2xl font-semibold text-brand-neutral-dark">
                    {campaigns
                      .reduce(
                        (sum, c) => sum + c.metrics.sent,
                        0,
                      )
                      .toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-brand-accent/10 rounded-xl flex items-center justify-center">
                  <Send className="w-6 h-6 text-brand-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-brand-neutral mb-1">
                    Avg. Read Rate
                  </p>
                  <p className="text-2xl font-semibold text-brand-neutral-dark">
                    {Math.round(
                      campaigns
                        .filter((c) => c.metrics.sent > 0)
                        .reduce(
                          (sum, c) =>
                            sum + getReadRate(c.metrics),
                          0,
                        ) /
                        campaigns.filter(
                          (c) => c.metrics.sent > 0,
                        ).length || 0,
                    )}
                    %
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-brand-neutral" />
              <Input
                placeholder="Search campaigns..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select
            value={statusFilter}
            onValueChange={setStatusFilter}
          >
            <SelectTrigger className="w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">
                Completed
              </SelectItem>
              <SelectItem value="scheduled">
                Scheduled
              </SelectItem>
              <SelectItem value="sending">Sending</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tabs */}
        <Tabs
          value={selectedTab}
          onValueChange={setSelectedTab}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-3 max-w-md bg-background">
            <TabsTrigger value="all">All Campaigns</TabsTrigger>
            <TabsTrigger value="completed">
              Completed
            </TabsTrigger>
            <TabsTrigger value="scheduled">
              Scheduled
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value={selectedTab}
            className="space-y-6 mt-6"
          >
            {/* Campaign Cards */}
            {filteredCampaigns.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="w-16 h-16 bg-brand-neutral/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="w-8 h-8 text-brand-neutral" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-neutral-dark mb-2">
                    No campaigns found
                  </h3>
                  <p className="text-brand-neutral mb-6">
                    {searchQuery || statusFilter !== "all"
                      ? "Try adjusting your search or filters"
                      : "Create your first campaign to get started"}
                  </p>
                  {!searchQuery && statusFilter === "all" && (
                    <Button
                      onClick={handleCreateCampaign}
                      className="bg-brand-primary hover:bg-brand-primary-dark text-white"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Campaign
                    </Button>
                  )}
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredCampaigns.map((campaign) => (
                  <Card
                    key={campaign.id}
                    className="hover:shadow-lg transition-all duration-200"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-brand-neutral-dark">
                              {campaign.name}
                            </h3>
                            {getStatusBadge(campaign.status)}
                          </div>
                          <div className="flex items-center gap-6 text-sm text-brand-neutral">
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {campaign.recipients.toLocaleString()}{" "}
                              recipients
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {campaign.status ===
                                "scheduled" &&
                              campaign.scheduledFor
                                ? `Scheduled for ${formatDate(campaign.scheduledFor)}`
                                : campaign.status ===
                                      "completed" &&
                                    campaign.completedAt
                                  ? `Completed ${formatDate(campaign.completedAt)}`
                                  : `Created ${formatDate(campaign.createdAt)}`}
                            </div>
                          </div>
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() =>
                                handlePreviewCampaign(
                                  campaign.id,
                                )
                              }
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              Preview
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                handleEditCampaign(campaign.id)
                              }
                            >
                              <Edit3 className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {/* Campaign Metrics */}
                      {campaign.status === "completed" && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
                          <div className="text-center">
                            <p className="text-sm text-brand-neutral mb-1">
                              Sent
                            </p>
                            <p className="text-xl font-semibold text-brand-neutral-dark">
                              {campaign.metrics.sent.toLocaleString()}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-brand-neutral mb-1">
                              Delivered
                            </p>
                            <p className="text-xl font-semibold text-brand-accent">
                              {campaign.metrics.delivered.toLocaleString()}
                            </p>
                            <p className="text-xs text-brand-neutral">
                              {getDeliveryRate(
                                campaign.metrics,
                              )}
                              % rate
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-brand-neutral mb-1">
                              Read
                            </p>
                            <p className="text-xl font-semibold text-blue-500">
                              {campaign.metrics.read.toLocaleString()}
                            </p>
                            <p className="text-xs text-brand-neutral">
                              {getReadRate(campaign.metrics)}%
                              rate
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-brand-neutral mb-1">
                              Replied
                            </p>
                            <p className="text-xl font-semibold text-orange-500">
                              {campaign.metrics.replied.toLocaleString()}
                            </p>
                            <p className="text-xs text-brand-neutral">
                              {campaign.metrics.delivered > 0
                                ? Math.round(
                                    (campaign.metrics.replied /
                                      campaign.metrics
                                        .delivered) *
                                      100,
                                  )
                                : 0}
                              % rate
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Scheduled Campaign Info */}
                      {campaign.status === "scheduled" && (
                        <div className="pt-4 border-t border-border">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm text-brand-neutral">
                              <Clock className="w-4 h-4" />
                              Ready to send to{" "}
                              {campaign.recipients.toLocaleString()}{" "}
                              recipients
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  handlePreviewCampaign(
                                    campaign.id,
                                  )
                                }
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                Preview
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  handleEditCampaign(
                                    campaign.id,
                                  )
                                }
                              >
                                <Edit3 className="w-4 h-4 mr-1" />
                                Edit
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}