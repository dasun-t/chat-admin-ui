import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Plus,
  Search,
  Filter,
  Building2,
  Users,
  Activity,
  Globe,
  Phone,
} from "lucide-react";
import { Input } from "./ui/input";
import { useEnterprises } from "./EnterprisesContext";

interface EnterprisesManagementPageProps {
  onCreateEnterprise: () => void;
  onViewEnterprise: (enterpriseId: string) => void;
}

export default function EnterprisesManagementPage({
  onCreateEnterprise,
  onViewEnterprise,
}: EnterprisesManagementPageProps) {
  const { enterprises } = useEnterprises();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredEnterprises = enterprises.filter((enterprise) => {
    const matchesSearch = enterprise.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase()) ||
      enterprise.websiteLink
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || enterprise.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: "active" | "inactive") => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "inactive":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">
              Enterprises
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage all enterprises within your organization
            </p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search enterprises..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter size={18} />
                Status: {statusFilter === "all" ? "All" : statusFilter}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setStatusFilter("all")}>
                All Statuses
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("active")}>
                Active
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("inactive")}>
                Inactive
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Enterprises Grid */}
      <div className="flex-1 p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Create Enterprise Card - First Item */}
          <Card
            className="border-2 border-dashed border-brand-primary/30 hover:border-brand-primary/60 hover:bg-brand-secondary/40 transition-all duration-200 cursor-pointer hover:scale-[1.02] bg-brand-secondary/20"
            onClick={onCreateEnterprise}
          >
            <CardContent className="flex flex-col items-center justify-center h-full min-h-[280px] p-6">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mb-4">
                <Plus size={32} className="text-brand-primary" />
              </div>
              <h3 className="text-lg font-semibold text-brand-neutral-dark mb-2">
                Create New Enterprise
              </h3>
              <p className="text-sm text-brand-neutral text-center">
                Add a new enterprise to your organization
              </p>
            </CardContent>
          </Card>

          {/* Existing Enterprise Cards */}
          {filteredEnterprises.map((enterprise) => (
            <Card
              key={enterprise.id}
              className="hover:shadow-lg transition-all duration-200 border border-border cursor-pointer hover:border-brand-primary/50"
              onClick={() => onViewEnterprise(enterprise.id)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                      <Building2 size={24} className="text-brand-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{enterprise.name}</CardTitle>
                      <Badge className={cn("mt-1", getStatusColor(enterprise.status))}>
                        {enterprise.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone size={14} />
                    <span>{enterprise.contactNumber}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Globe size={14} />
                    <span className="truncate">{enterprise.websiteLink}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users size={14} />
                    <span>{enterprise.customerCount} customers/month</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Created: {new Date(enterprise.createdAt).toLocaleDateString()}</span>
                    <div className="flex items-center gap-1">
                      <Activity size={12} />
                      <span>{enterprise.status}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredEnterprises.length === 0 && (
          <div className="text-center py-12">
            <Building2 size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No enterprises found
            </h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery || statusFilter !== "all"
                ? "No enterprises match your current filters."
                : "Get started by creating your first enterprise."}
            </p>
            {(!searchQuery && statusFilter === "all") && (
              <Button
                onClick={onCreateEnterprise}
                className="bg-brand-primary hover:bg-brand-primary-dark text-white"
              >
                <Plus size={18} className="mr-2" />
                Create Enterprise
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}