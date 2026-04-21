// ============================================================
// SECTION 1: IMPORTS & TYPES
// ============================================================
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Separator } from "./ui/separator";
import {
  Edit2,
  Trash2,
  ChevronDown,
  Plus,
  Users,
  Search,
  Filter,
  X,
  Grid3X3,
  List,
  Building2,
  Shield,
  Mail,
} from "lucide-react";
import { cn } from "./ui/utils";
import { enqueueSnackbar } from "notistack";
import CustomSnackbar from "./CustomSnackbar";

// ============================================================
// SECTION 2: INTERFACES & TYPES
// ============================================================
interface CategoryType {
  field: string;
  values: string[];
}

interface Enterprise {
  name: string;
  permissions: string[];
  enterprise_id: string;
  inquiry_permissions?: string[];
  inquiry_permission_names?: string[];
  category_permissions?: CategoryType[];
}

interface User {
  username: string;
  email: string;
  enterprises: Enterprise[];
  role: string;
  permissions: string[];
  inquiry_permissions?: string[];
}

interface UsersManagementPageCopyProps {
  onCreateUser?: () => void;
}

// ============================================================
// SECTION 3: MOCK DATA
// ============================================================
const mockCurrentUserEmail = "dasun1@gmail.com";

const mockAdmins: User[] = [
  {
    username: "Dasun Abeyrathne",
    email: "dasun1@gmail.com",
    role: "Super Admin",
    permissions: [],
    enterprises: [
      {
        name: "dasun",
        enterprise_id: "1",
        permissions: [],
      },
      {
        name: "dasun 2",
        enterprise_id: "2",
        permissions: [],
      },
    ],
  },
];

const mockUsers: User[] = [
  {
    username: "Dasun Kulasuriya",
    email: "dasunkll@gmail.com",
    role: "Admin",
    permissions: [],
    enterprises: [
      {
        name: "dasun",
        enterprise_id: "1",
        permissions: [
          "DASHBOARD",
          "PERSONALS",
          "INTEGRATION",
          "CONTACT",
          "CONVERSATION",
          "INQUIRIES",
          "CUSTOMIZE",
          "SETTINGS",
          "PROMOTION",
        ],
        inquiry_permissions: ["inq1", "inq2", "inq3"],
        inquiry_permission_names: [
          "View All Inquiries",
          "Manage Inquiries",
          "Export Inquiries",
        ],
        category_permissions: [
          {
            field: "Product Type",
            values: ["Electronics", "Furniture"],
          },
          {
            field: "Region",
            values: ["North", "South", "East"],
          },
        ],
      },
      {
        name: "dasun 2",
        enterprise_id: "2",
        permissions: [
          "DASHBOARD",
          "CONTACT",
          "CONVERSATION",
          "INQUIRIES",
          "CUSTOMIZE",
          "SETTINGS",
        ],
        inquiry_permissions: ["inq1"],
        inquiry_permission_names: ["View All Inquiries"],
      },
    ],
  },
  {
    username: "Sarah Johnson",
    email: "sarah.j@example.com",
    role: "Manager",
    permissions: [],
    enterprises: [
      {
        name: "dasun",
        enterprise_id: "1",
        permissions: [
          "DASHBOARD",
          "CONTACT",
          "CONVERSATION",
          "INQUIRIES",
        ],
      },
    ],
  },
  {
    username: "Michael Chen",
    email: "m.chen@example.com",
    role: "Agent",
    permissions: [],
    enterprises: [
      {
        name: "dasun 2",
        enterprise_id: "2",
        permissions: [
          "DASHBOARD",
          "CONVERSATION",
        ],
      },
    ],
  },
];

// ============================================================
// SECTION 4: COMPONENT START
// ============================================================
export default function UsersManagementPageCopy({
  onCreateUser,
}: UsersManagementPageCopyProps) {
  // ============================================================
  // SECTION 5: STATE MANAGEMENT
  // ============================================================
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [enterpriseFilter, setEnterpriseFilter] = useState<string>("all");
  const [expandedPermissions, setExpandedPermissions] = useState<{
    [key: string]: {
      general?: boolean;
      inquiry?: boolean;
      category?: boolean;
    };
  }>({});
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deleteUser, setDeleteUser] = useState<string | null>(null);

  // Use mock data (replace with real data from API/context)
  const currentUserEmail = mockCurrentUserEmail;
  const admins = mockAdmins;
  const users = mockUsers;

  // ============================================================
  // SECTION 6: HELPER FUNCTIONS
  // ============================================================
  const getInitials = (user: User): string => {
    // Try username first
    if (user.username && user.username !== user.email) {
      const names = user.username.split(" ");
      if (names.length >= 2) {
        return (names[0][0] + names[names.length - 1][0]).toUpperCase();
      }
      return user.username.substring(0, 2).toUpperCase();
    }

    // Fallback to email
    const emailPrefix = user.email.split("@")[0];
    return emailPrefix.substring(0, 2).toUpperCase();
  };

  const getAvatarColor = (initials: string): string => {
    const colorVariants = [
      "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
      "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
      "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
      "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
      "bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300",
      "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
    ];

    const charCode = initials.charCodeAt(0) + (initials.charCodeAt(1) || 0);
    const index = charCode % colorVariants.length;
    return colorVariants[index];
  };

  const getRoleColor = (role: string): string => {
    switch (role.toLowerCase()) {
      case "super admin":
        return "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300";
      case "admin":
        return "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300";
      case "manager":
        return "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300";
      case "agent":
        return "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role.toLowerCase()) {
      case "super admin":
      case "admin":
        return Shield;
      default:
        return Users;
    }
  };

  // ============================================================
  // SECTION 7: FILTER LOGIC
  // ============================================================
  const filteredUsers = users.filter((user) => {
    // Search: name or email
    const matchesSearch =
      searchQuery === "" ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());

    // Role filter
    const matchesRole =
      roleFilter === "all" ||
      user.role.toLowerCase() === roleFilter.toLowerCase();

    // Enterprise filter
    const matchesEnterprise =
      enterpriseFilter === "all" ||
      user.enterprises.some((ent) => ent.name === enterpriseFilter);

    return matchesSearch && matchesRole && matchesEnterprise;
  });

  // Get unique enterprises for filter
  const allEnterprises = Array.from(
    new Set([
      ...admins.flatMap((u) => u.enterprises.map((e) => e.name)),
      ...users.flatMap((u) => u.enterprises.map((e) => e.name)),
    ])
  );

  // ============================================================
  // SECTION 8: EVENT HANDLERS
  // ============================================================
  const togglePermission = (
    rowKey: string,
    type: "general" | "inquiry" | "category"
  ) => {
    setExpandedPermissions((prev) => ({
      ...prev,
      [rowKey]: {
        ...prev[rowKey],
        [type]: !prev[rowKey]?.[type],
      },
    }));
  };

  const handleEditClick = (user: User) => {
    setEditingUser(user);
    // TODO: Integrate with EditUserPopup
    console.log("Edit user:", user);
  };

  const handleDeleteClick = (userEmail: string) => {
    setDeleteUser(userEmail);
  };

  const confirmDelete = async () => {
    if (!deleteUser) return;

    try {
      // TODO: Implement actual delete API call
      console.log("Deleting user:", deleteUser);

      enqueueSnackbar({
        message: "User deleted successfully",
        variant: "deleted",
        anchorOrigin: { vertical: "top", horizontal: "right" },
        autoHideDuration: 3000,
        content: (key, message) => (
          <CustomSnackbar
            id={key}
            message={message as string}
            variant="deleted"
            title="User Deleted"
          />
        ),
      });
    } catch (error) {
      enqueueSnackbar({
        message: "Failed to delete user",
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
        autoHideDuration: 3000,
        content: (key, message) => (
          <CustomSnackbar
            id={key}
            message={message as string}
            variant="error"
            title="Error"
          />
        ),
      });
    } finally {
      setDeleteUser(null);
    }
  };

  // ============================================================
  // SECTION 9: GRID VIEW RENDERER
  // ============================================================
  const renderGridView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {/* Admin Cards */}
      {admins.map((admin, index) => {
        const initials = getInitials(admin);
        const avatarColor = getAvatarColor(initials);
        const RoleIcon = getRoleIcon(admin.role);

        return (
          <Card
            key={`admin-${index}`}
            className="hover:shadow-lg transition-shadow duration-200 border border-border"
          >
            <CardHeader className="pb-4">
              <div className="flex items-start gap-3">
                <Avatar className="h-14 w-14 flex-shrink-0">
                  <AvatarFallback className={avatarColor}>
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg truncate">
                    {admin.username}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground truncate">
                    {admin.email}
                  </p>
                  {currentUserEmail === admin.email && (
                    <Badge variant="outline" className="mt-1 text-xs">
                      My Account
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge className={`text-xs ${getRoleColor(admin.role)}`}>
                    <RoleIcon size={12} className="mr-1" />
                    {admin.role}
                  </Badge>
                </div>

                <Separator />

                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Enterprises:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {admin.enterprises.map((enterprise, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {enterprise.name}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-brand-primary font-medium text-sm">
                    Admin Access
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}

      {/* Regular User Cards */}
      {filteredUsers.map((user, index) => {
        const initials = getInitials(user);
        const avatarColor = getAvatarColor(initials);
        const RoleIcon = getRoleIcon(user.role);
        const totalPermissions = user.enterprises.reduce(
          (acc, ent) => acc + ent.permissions.length,
          0
        );

        return (
          <Card
            key={`user-${index}`}
            className="hover:shadow-lg transition-shadow duration-200 border border-border"
          >
            <CardHeader className="pb-4">
              <div className="flex items-start gap-3">
                <Avatar className="h-14 w-14 flex-shrink-0">
                  <AvatarFallback className={avatarColor}>
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg truncate">
                    {user.username}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground truncate">
                    {user.email}
                  </p>
                  {currentUserEmail === user.email && (
                    <Badge variant="outline" className="mt-1 text-xs">
                      My Account
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge className={`text-xs ${getRoleColor(user.role)}`}>
                    <RoleIcon size={12} className="mr-1" />
                    {user.role}
                  </Badge>
                </div>

                <Separator />

                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Enterprises:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {user.enterprises.map((enterprise, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {enterprise.name}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Total Permissions</p>
                    <p className="font-medium">{totalPermissions}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Enterprises</p>
                    <p className="font-medium">{user.enterprises.length}</p>
                  </div>
                </div>

                <Separator />

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditClick(user)}
                    className="flex-1 text-brand-primary hover:bg-brand-primary/10"
                  >
                    <Edit2 className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteClick(user.email)}
                    className="flex-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
                  >
                    <Trash2 className="w-3 h-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );

  // ============================================================
  // SECTION 10: TABLE VIEW RENDERER (LIST)
  // ============================================================
  const renderTableView = () => (
    <Card className="border-border/50">
      <CardContent className="p-0">
        <div className="max-h-[calc(100vh-340px)] overflow-auto">
          <Table>
            <TableHeader className="sticky top-0 z-10 bg-background">
              <TableRow className="bg-muted border-b-2 border-border hover:bg-muted">
                <TableHead className="font-semibold text-foreground">
                  User
                </TableHead>
                <TableHead className="font-semibold text-foreground">
                  Role
                </TableHead>
                <TableHead className="font-semibold text-foreground">
                  Enterprises
                </TableHead>
                <TableHead className="font-semibold text-foreground">
                  Permissions
                </TableHead>
                <TableHead className="w-32 font-semibold text-foreground">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {/* Admin rows */}
              {admins.map((admin, index) => {
                const initials = getInitials(admin);
                const avatarColor = getAvatarColor(initials);

                return (
                  <TableRow
                    key={`admin-${index}`}
                    className="border-b border-border/50 hover:bg-muted/80 transition-colors duration-150"
                  >
                    <TableCell className="py-4">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-10 w-10 flex-shrink-0">
                          <AvatarFallback className={avatarColor}>
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-foreground">
                            {admin.username}
                          </div>
                          <div className="text-sm text-muted-foreground truncate">
                            {admin.email}
                          </div>
                          {currentUserEmail === admin.email && (
                            <div className="text-xs text-muted-foreground mt-0.5">
                              My Account
                            </div>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <Badge className={`text-xs ${getRoleColor(admin.role)}`}>
                        <Shield size={12} className="mr-1" />
                        {admin.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="space-y-1">
                        {admin.enterprises.map((enterprise) => (
                          <div
                            key={enterprise.enterprise_id}
                            className="text-sm text-foreground"
                          >
                            {enterprise.name}
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="text-brand-primary font-medium">
                        Admin Access
                      </div>
                    </TableCell>
                    <TableCell className="py-4 text-center text-muted-foreground">
                      -
                    </TableCell>
                  </TableRow>
                );
              })}

              {/* Regular user rows */}
              {filteredUsers.map((user, userIndex) =>
                user.enterprises.map((enterprise, entIndex) => {
                  const rowKey = `${userIndex}-${entIndex}`;
                  const isGeneralExpanded =
                    expandedPermissions[rowKey]?.general;
                  const isInquiryExpanded =
                    expandedPermissions[rowKey]?.inquiry;
                  const isCategoryExpanded =
                    expandedPermissions[rowKey]?.category;
                  const initials = getInitials(user);
                  const avatarColor = getAvatarColor(initials);

                  return (
                    <TableRow
                      key={rowKey}
                      className="border-b border-border/50 hover:bg-muted/80 transition-colors duration-150"
                    >
                      {/* User column - rowSpan for multi-enterprise users */}
                      {entIndex === 0 && (
                        <TableCell
                          rowSpan={user.enterprises.length}
                          className="py-4 align-top"
                        >
                          <div className="flex items-start gap-3">
                            <Avatar className="h-10 w-10 flex-shrink-0">
                              <AvatarFallback className={avatarColor}>
                                {initials}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-foreground">
                                {user.username}
                              </div>
                              <div className="text-sm text-muted-foreground truncate">
                                {user.email}
                              </div>
                              {currentUserEmail === user.email && (
                                <div className="text-xs text-muted-foreground mt-0.5">
                                  My Account
                                </div>
                              )}
                            </div>
                          </div>
                        </TableCell>
                      )}

                      {/* Role column - rowSpan for multi-enterprise users */}
                      {entIndex === 0 && (
                        <TableCell
                          rowSpan={user.enterprises.length}
                          className="py-4 align-top"
                        >
                          <Badge className={`text-xs ${getRoleColor(user.role)}`}>
                            {getRoleIcon(user.role) === Shield ? (
                              <Shield size={12} className="mr-1" />
                            ) : (
                              <Users size={12} className="mr-1" />
                            )}
                            {user.role}
                          </Badge>
                        </TableCell>
                      )}

                      {/* Enterprise column */}
                      <TableCell className="py-4 align-top">
                        <div className="text-sm text-foreground">
                          {enterprise.name}
                        </div>
                      </TableCell>

                      {/* Permissions column */}
                      <TableCell className="py-4 align-top">
                        <div className="space-y-2">
                          {/* General Permissions */}
                          <div>
                            <button
                              onClick={() =>
                                togglePermission(rowKey, "general")
                              }
                              className="flex items-center justify-between w-full text-left p-2 hover:bg-brand-secondary/50 rounded-md transition-colors"
                            >
                              <span className="text-sm font-medium text-foreground">
                                General Permissions (
                                {enterprise.permissions.length})
                              </span>
                              <ChevronDown
                                className={cn(
                                  "w-4 h-4 transition-transform duration-200 text-muted-foreground",
                                  isGeneralExpanded && "rotate-180"
                                )}
                              />
                            </button>

                            {isGeneralExpanded && (
                              <div className="mt-2 pl-4 border-l-2 border-border space-y-1">
                                {enterprise.permissions.map((perm, i) => (
                                  <div
                                    key={i}
                                    className="text-xs text-muted-foreground py-1"
                                  >
                                    • {perm}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Inquiry Permissions */}
                          {enterprise.inquiry_permission_names &&
                            enterprise.inquiry_permission_names.length > 0 && (
                              <div>
                                <button
                                  onClick={() =>
                                    togglePermission(rowKey, "inquiry")
                                  }
                                  className="flex items-center justify-between w-full text-left p-2 hover:bg-brand-secondary/50 rounded-md transition-colors"
                                >
                                  <span className="text-sm font-medium text-foreground">
                                    Inquiry Permissions (
                                    {enterprise.inquiry_permission_names.length}
                                    )
                                  </span>
                                  <ChevronDown
                                    className={cn(
                                      "w-4 h-4 transition-transform duration-200 text-muted-foreground",
                                      isInquiryExpanded && "rotate-180"
                                    )}
                                  />
                                </button>

                                {isInquiryExpanded && (
                                  <div className="mt-2 pl-4 border-l-2 border-border space-y-1">
                                    {enterprise.inquiry_permission_names.map(
                                      (perm, i) => (
                                        <div
                                          key={i}
                                          className="text-xs text-muted-foreground py-1"
                                        >
                                          • {perm}
                                        </div>
                                      )
                                    )}
                                  </div>
                                )}
                              </div>
                            )}

                          {/* Category Permissions */}
                          {enterprise.category_permissions &&
                            enterprise.category_permissions.reduce(
                              (acc, cat) => acc + (cat.values?.length || 0),
                              0
                            ) > 0 && (
                              <div>
                                <button
                                  onClick={() =>
                                    togglePermission(rowKey, "category")
                                  }
                                  className="flex items-center justify-between w-full text-left p-2 hover:bg-brand-secondary/50 rounded-md transition-colors"
                                >
                                  <span className="text-sm font-medium text-foreground">
                                    Category Permissions (
                                    {enterprise.category_permissions.reduce(
                                      (acc, cat) =>
                                        acc + (cat.values?.length || 0),
                                      0
                                    )}
                                    )
                                  </span>
                                  <ChevronDown
                                    className={cn(
                                      "w-4 h-4 transition-transform duration-200 text-muted-foreground",
                                      isCategoryExpanded && "rotate-180"
                                    )}
                                  />
                                </button>

                                {isCategoryExpanded && (
                                  <div className="mt-2 pl-4 border-l-2 border-border space-y-2">
                                    {enterprise.category_permissions.map(
                                      (category, i) =>
                                        category.values.length > 0 && (
                                          <div key={i}>
                                            <div className="text-xs font-medium text-foreground py-1">
                                              {category.field}:
                                            </div>
                                            <div className="pl-4 space-y-1">
                                              {category.values.map(
                                                (value, j) => (
                                                  <div
                                                    key={j}
                                                    className="text-xs text-muted-foreground py-1"
                                                  >
                                                    • {value}
                                                  </div>
                                                )
                                              )}
                                            </div>
                                          </div>
                                        )
                                    )}
                                  </div>
                                )}
                              </div>
                            )}
                        </div>
                      </TableCell>

                      {/* Actions column - rowSpan for multi-enterprise users */}
                      {entIndex === 0 && (
                        <TableCell
                          rowSpan={user.enterprises.length}
                          className="py-4 align-top"
                        >
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditClick(user)}
                              className="h-8 w-8 p-0 text-brand-primary hover:bg-brand-primary/10"
                              title="Edit user"
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteClick(user.email)}
                              className="h-8 w-8 p-0 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
                              title="Delete user"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      )}
                    </TableRow>
                  );
                })
              )}

              {/* Empty state */}
              {filteredUsers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Users className="w-12 h-12 text-muted-foreground" />
                      <p className="text-muted-foreground">
                        {searchQuery ||
                        roleFilter !== "all" ||
                        enterpriseFilter !== "all"
                          ? "No users match your current filters"
                          : "No users found"}
                      </p>
                      {(!searchQuery &&
                        roleFilter === "all" &&
                        enterpriseFilter === "all") && (
                        <Button
                          onClick={onCreateUser}
                          variant="outline"
                          className="mt-2"
                        >
                          <Plus size={16} className="mr-2" />
                          Add Your First User
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );

  // ============================================================
  // SECTION 11: MAIN RENDER
  // ============================================================
  return (
    <div className="flex-1 flex flex-col">
      {/* ========== HEADER ========== */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">
              Users (copy)
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage user access and permissions across your organization
            </p>
          </div>
          <Button
            onClick={onCreateUser}
            className="bg-brand-primary hover:bg-brand-primary-dark text-white"
          >
            <Plus size={18} className="mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* ========== TOOLBAR - SEARCH, FILTERS, VIEW TOGGLE ========== */}
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center justify-between gap-4">
          {/* Left side: Search & Filters */}
          <div className="flex items-center gap-3 flex-1">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>

            {/* Role Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter size={16} />
                  Role: {roleFilter === "all" ? "All" : roleFilter}
                  <ChevronDown size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setRoleFilter("all")}>
                  All Roles
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setRoleFilter("Super Admin")}>
                  Super Admin
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setRoleFilter("Admin")}>
                  Admin
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setRoleFilter("Manager")}>
                  Manager
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setRoleFilter("Agent")}>
                  Agent
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Enterprise Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Building2 size={16} />
                  Enterprise:{" "}
                  {enterpriseFilter === "all"
                    ? "All"
                    : enterpriseFilter.length > 12
                    ? enterpriseFilter.substring(0, 12) + "..."
                    : enterpriseFilter}
                  <ChevronDown size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setEnterpriseFilter("all")}>
                  All Enterprises
                </DropdownMenuItem>
                {allEnterprises.map((entName) => (
                  <DropdownMenuItem
                    key={entName}
                    onClick={() => setEnterpriseFilter(entName)}
                  >
                    {entName}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Right side: View Toggle */}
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
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="h-8 px-3"
            >
              <List size={16} />
            </Button>
          </div>
        </div>

        {/* Active Filters Display */}
        {(roleFilter !== "all" ||
          enterpriseFilter !== "all" ||
          searchQuery) && (
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <span className="text-sm text-muted-foreground">
              Active filters:
            </span>
            {roleFilter !== "all" && (
              <Badge 
                variant="secondary" 
                className="gap-1 bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800 transition-colors duration-200"
              >
                Role: {roleFilter}
                <X
                  className="w-3 h-3 cursor-pointer hover:scale-110 transition-transform"
                  onClick={() => setRoleFilter("all")}
                />
              </Badge>
            )}
            {enterpriseFilter !== "all" && (
              <Badge 
                variant="secondary" 
                className="gap-1 bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800 transition-colors duration-200"
              >
                Enterprise: {enterpriseFilter}
                <X
                  className="w-3 h-3 cursor-pointer hover:scale-110 transition-transform"
                  onClick={() => setEnterpriseFilter("all")}
                />
              </Badge>
            )}
            {searchQuery && (
              <Badge 
                variant="secondary" 
                className="gap-1 bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800 transition-colors duration-200"
              >
                Search: "{searchQuery}"
                <X
                  className="w-3 h-3 cursor-pointer hover:scale-110 transition-transform"
                  onClick={() => setSearchQuery("")}
                />
              </Badge>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setRoleFilter("all");
                setEnterpriseFilter("all");
              }}
              className="h-7 text-xs gap-1 text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-950/20"
            >
              <X className="w-3 h-3" />
              Clear all
            </Button>
          </div>
        )}

        {/* Results Count */}
        <div className="mt-3 text-sm text-muted-foreground">
          Showing {filteredUsers.length} of {users.length + admins.length}{" "}
          users
        </div>
      </div>

      {/* ========== CONTENT AREA ========== */}
      <div className="flex-1 p-6 overflow-auto">
        {viewMode === "grid" ? renderGridView() : renderTableView()}
      </div>

      {/* ========== DELETE CONFIRMATION DIALOG ========== */}
      <AlertDialog
        open={!!deleteUser}
        onOpenChange={(open) => !open && setDeleteUser(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete User</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the user "{deleteUser}"? This
              action cannot be undone and will remove all their access and
              permissions.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete User
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
