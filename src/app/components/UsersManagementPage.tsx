import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Input } from "./ui/input";
import { Switch } from "./ui/switch";
import { Checkbox } from "./ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Users,
  Mail,
  Building2,
  Shield,
  Edit,
  Trash2,
  UserPlus,
  Grid3X3,
  List,
  Eye,
  Settings,
  Key,
  RotateCcw,
  UserX,
  ChevronDown,
  X,
  ArrowRight,
} from "lucide-react";
import CreateUserPopup from "./CreateUserPopup";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "agent";
  enterprises: string[];
  status: "active" | "inactive";
  lastLogin: string;
  joinedAt: string;
  avatar?: string;
  permissions: string[];
}

const mockUsers: User[] = [
  {
    id: "user-001",
    name: "Dasun Tharanga",
    email: "dasun.t@hsenidmobile.com",
    role: "admin",
    enterprises: ["Mamaearth Customer Care", "TechCorp Solutions"],
    status: "active",
    lastLogin: "2024-09-22",
    joinedAt: "2024-01-15",
    permissions: ["user_management", "enterprise_settings", "billing", "analytics"],
  },
  {
    id: "user-002",
    name: "Sarah Johnson",
    email: "sarah.j@techcorp.com",
    role: "agent",
    enterprises: ["TechCorp Solutions"],
    status: "active",
    lastLogin: "2024-09-21",
    joinedAt: "2024-02-03",
    permissions: ["chat_access", "customer_data"],
  },
  {
    id: "user-003",
    name: "Michael Chen",
    email: "m.chen@healthfirst.com",
    role: "agent",
    enterprises: ["HealthFirst Medical"],
    status: "inactive",
    lastLogin: "2024-08-15",
    joinedAt: "2024-03-10",
    permissions: ["chat_access"],
  },
  {
    id: "user-004",
    name: "Emily Rodriguez",
    email: "e.rodriguez@edutech.com",
    role: "admin",
    enterprises: ["EduTech Academy", "HealthFirst Medical"],
    status: "active",
    lastLogin: "2024-09-20",
    joinedAt: "2024-01-28",
    permissions: ["user_management", "enterprise_settings", "analytics"],
  },
  {
    id: "user-005",
    name: "David Kim",
    email: "d.kim@financemax.com",
    role: "agent",
    enterprises: ["FinanceMax Services"],
    status: "active",
    lastLogin: "2024-09-19",
    joinedAt: "2024-02-20",
    permissions: ["chat_access", "customer_data", "reports"],
  },
];

const availablePermissions = [
  { id: "chat_access", label: "Chat Access", description: "Access to chat interface and conversations" },
  { id: "customer_data", label: "Customer Data", description: "View and manage customer information" },
  { id: "user_management", label: "User Management", description: "Create, edit, and delete users" },
  { id: "enterprise_settings", label: "Enterprise Settings", description: "Manage enterprise configuration" },
  { id: "billing", label: "Billing Management", description: "Access to billing and subscription settings" },
  { id: "analytics", label: "Analytics", description: "View reports and analytics" },
  { id: "reports", label: "Reports", description: "Generate and export reports" },
];

const mockEnterprises = [
  "Mamaearth Customer Care",
  "TechCorp Solutions", 
  "HealthFirst Medical",
  "EduTech Academy",
  "FinanceMax Services"
];

interface UsersManagementPageProps {
  onCreateUser?: () => void;
}

export default function UsersManagementPage({ onCreateUser }: UsersManagementPageProps) {
  const [viewMode, setViewMode] = useState<"grid" | "table">("table");
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [enterpriseFilter, setEnterpriseFilter] = useState<string>("all");
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.enterprises.some(enterprise => enterprise.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    const matchesEnterprise = enterpriseFilter === "all" || user.enterprises.includes(enterpriseFilter);
    return matchesSearch && matchesRole && matchesStatus && matchesEnterprise;
  });

  const getStatusColor = (status: User["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "inactive":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  const getRoleColor = (role: User["role"]) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400";
      case "agent":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  const getRoleIcon = (role: User["role"]) => {
    switch (role) {
      case "admin":
        return Shield;
      case "agent":
        return Users;
      default:
        return Users;
    }
  };

  const getInitials = (name: string) => {
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };

  const toggleUserStatus = (userId: string) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === "active" ? "inactive" : "active" }
        : user
    ));
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(user => user.id));
    }
  };

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleBulkStatusChange = (status: "active" | "inactive") => {
    setUsers(users.map(user => 
      selectedUsers.includes(user.id) 
        ? { ...user, status }
        : user
    ));
    setSelectedUsers([]);
  };

  const handleCreateUser = () => {
    setShowCreateModal(true);
  };

  const handleCloseUserPopup = (notification: string | undefined, variant: any) => {
    setShowCreateModal(false);
    
    // If notification exists, handle success/error messages
    if (notification) {
      console.log(`${variant}: ${notification}`);
      // You can add toast notification here if needed
      // toast[variant](notification);
    }
  };

  const renderGridView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {filteredUsers.map((user) => {
        const RoleIcon = getRoleIcon(user.role);
        
        return (
          <Card key={user.id} className="hover:shadow-lg transition-shadow duration-200 border border-border">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={selectedUsers.includes(user.id)}
                    onCheckedChange={() => handleSelectUser(user.id)}
                  />
                  <Avatar className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-primary-dark">
                    <AvatarFallback className="bg-transparent text-white">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{user.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreVertical size={16} />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye size={16} className="mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit size={16} className="mr-2" />
                      Edit User
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Key size={16} className="mr-2" />
                      Manage Permissions
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <RotateCcw size={16} className="mr-2" />
                      Reset Password
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={() => toggleUserStatus(user.id)}
                      className={user.status === "active" ? "text-orange-600" : "text-green-600"}
                    >
                      <UserX size={16} className="mr-2" />
                      {user.status === "active" ? "Deactivate" : "Activate"}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 size={16} className="mr-2" />
                      Remove User
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 mb-3">
                <Badge className={`text-xs ${getRoleColor(user.role)}`}>
                  <RoleIcon size={12} className="mr-1" />
                  {user.role}
                </Badge>
                <Badge className={`text-xs ${getStatusColor(user.status)}`}>
                  {user.status}
                </Badge>
              </div>
              
              <div className="space-y-2 text-sm mb-3">
                <div>
                  <p className="text-muted-foreground mb-1">Enterprises:</p>
                  <div className="flex flex-wrap gap-1">
                    {user.enterprises.map((enterprise, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {enterprise}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-border">
                <div className="space-y-1 text-xs text-muted-foreground">
                  <div>Last login: {user.lastLogin === "Never" ? "Never" : new Date(user.lastLogin).toLocaleDateString()}</div>
                  <div>Joined: {new Date(user.joinedAt).toLocaleDateString()}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );

  const renderTableView = () => (
    <div className="bg-background border border-border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                onCheckedChange={handleSelectAll}
              />
            </TableHead>
            <TableHead>User</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Enterprises</TableHead>
            <TableHead>Last Login</TableHead>
            <TableHead className="w-12"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredUsers.map((user) => {
            const RoleIcon = getRoleIcon(user.role);
            
            return (
              <TableRow key={user.id} className="hover:bg-muted/50">
                <TableCell>
                  <Checkbox
                    checked={selectedUsers.includes(user.id)}
                    onCheckedChange={() => handleSelectUser(user.id)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-primary-dark">
                      <AvatarFallback className="bg-transparent text-white text-xs">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={`text-xs ${getRoleColor(user.role)}`}>
                    <RoleIcon size={12} className="mr-1" />
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Badge className={`text-xs ${getStatusColor(user.status)}`}>
                      {user.status}
                    </Badge>
                    <Switch
                      checked={user.status === "active"}
                      onCheckedChange={() => toggleUserStatus(user.id)}
                      size="sm"
                    />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1 max-w-48">
                    {user.enterprises.slice(0, 2).map((enterprise, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {enterprise.length > 15 ? `${enterprise.slice(0, 15)}...` : enterprise}
                      </Badge>
                    ))}
                    {user.enterprises.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{user.enterprises.length - 2} more
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {user.lastLogin === "Never" ? "Never" : new Date(user.lastLogin).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye size={16} className="mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit size={16} className="mr-2" />
                        Edit User
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Key size={16} className="mr-2" />
                        Manage Permissions
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <RotateCcw size={16} className="mr-2" />
                        Reset Password
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        onClick={() => toggleUserStatus(user.id)}
                        className={user.status === "active" ? "text-orange-600" : "text-green-600"}
                      >
                        <UserX size={16} className="mr-2" />
                        {user.status === "active" ? "Deactivate" : "Activate"}
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 size={16} className="mr-2" />
                        Remove User
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Users</h1>
            <p className="text-muted-foreground mt-1">
              Manage users across all enterprises in your organization
            </p>
          </div>
          <Button
            onClick={handleCreateUser}
            className="bg-brand-primary hover:bg-brand-primary-dark text-white"
          >
            <UserPlus size={18} className="mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Filters */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter size={18} />
                  Role: {roleFilter === "all" ? "All" : roleFilter}
                  <ChevronDown size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setRoleFilter("all")}>All Roles</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setRoleFilter("admin")}>Admin</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setRoleFilter("agent")}>Agent</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter size={18} />
                  Status: {statusFilter === "all" ? "All" : statusFilter}
                  <ChevronDown size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setStatusFilter("all")}>All Statuses</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("active")}>Active</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("inactive")}>Inactive</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Building2 size={18} />
                  Enterprise: {enterpriseFilter === "all" ? "All" : enterpriseFilter.slice(0, 10) + "..."}
                  <ChevronDown size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setEnterpriseFilter("all")}>All Enterprises</DropdownMenuItem>
                {mockEnterprises.map((enterprise) => (
                  <DropdownMenuItem key={enterprise} onClick={() => setEnterpriseFilter(enterprise)}>
                    {enterprise}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Bulk Actions */}
          {selectedUsers.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {selectedUsers.length} selected
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkStatusChange("active")}
              >
                Activate
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkStatusChange("inactive")}
              >
                Deactivate
              </Button>
            </div>
          )}

          {/* View Toggle */}
          <div className="flex items-center border border-border rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="h-8 px-3"
            >
              <Grid3X3 size={16} />
            </Button>
            <Button
              variant={viewMode === "table" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setViewMode("table")}
              className="h-8 px-3"
            >
              <List size={16} />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6">
        {viewMode === "grid" ? renderGridView() : renderTableView()}

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No users found</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery || roleFilter !== "all" || statusFilter !== "all" || enterpriseFilter !== "all"
                ? "No users match your current filters."
                : "Get started by adding your first user."}
            </p>
            {(!searchQuery && roleFilter === "all" && statusFilter === "all" && enterpriseFilter === "all") && (
              <Button
                onClick={handleCreateUser}
                className="bg-brand-primary hover:bg-brand-primary-dark text-white"
              >
                <UserPlus size={18} className="mr-2" />
                Add User
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Create User Modal */}
      {showCreateModal && (
        <CreateUserPopup onClose={handleCloseUserPopup} />
      )}
    </div>
  );
}