import React, { useState } from "react";
import { QuickReply, QuickReplyFilter } from "@/types/quickReply";
import { useQuickReplies } from "@/hooks/useQuickReplies";
import { QuickReplyCard } from "./QuickReplyCard";
import { QuickReplyForm } from "./QuickReplyForm";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Plus, Search, MessageSquare, Image, Video, FileText, Music, Loader2 } from "lucide-react";
import { toast } from "sonner@2.0.3";

export const QuickReplyManager: React.FC = () => {
  const {
    quickReplies,
    allQuickReplies,
    isLoading,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    createQuickReply,
    updateQuickReply,
    deleteQuickReply,
    duplicateQuickReply,
    isShortcutUnique,
  } = useQuickReplies();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingQuickReply, setEditingQuickReply] = useState<QuickReply | null>(null);

  // Filter options
  const filterOptions: { value: QuickReplyFilter; label: string; icon: React.ReactNode }[] = [
    { value: "all", label: "All", icon: <MessageSquare className="size-4" /> },
    { value: "text", label: "Text", icon: <MessageSquare className="size-4" /> },
    { value: "image", label: "Images", icon: <Image className="size-4" /> },
    { value: "video", label: "Videos", icon: <Video className="size-4" /> },
    { value: "document", label: "Documents", icon: <FileText className="size-4" /> },
    { value: "audio", label: "Audio", icon: <Music className="size-4" /> },
  ];

  // Get filter count
  const getFilterCount = (filterValue: QuickReplyFilter): number => {
    if (filterValue === "all") return allQuickReplies.length;
    if (filterValue === "text") {
      return allQuickReplies.filter((qr) => !qr.mediaFiles || qr.mediaFiles.length === 0).length;
    }
    return allQuickReplies.filter((qr) =>
      qr.mediaFiles?.some((m) => m.type === filterValue)
    ).length;
  };

  // Handlers
  const handleCreate = () => {
    setEditingQuickReply(null);
    setIsFormOpen(true);
  };

  const handleEdit = (quickReply: QuickReply) => {
    setEditingQuickReply(quickReply);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    const quickReply = allQuickReplies.find((qr) => qr.id === id);
    
    if (!confirm(`Are you sure you want to delete "${quickReply?.shortcut}"?`)) {
      return;
    }

    try {
      await deleteQuickReply(id);
      toast.success("Quick reply deleted successfully");
    } catch (error) {
      console.error("Error deleting quick reply:", error);
      toast.error("Failed to delete quick reply");
    }
  };

  const handleDuplicate = async (id: string) => {
    try {
      const duplicated = await duplicateQuickReply(id);
      if (duplicated) {
        toast.success(`Quick reply duplicated as "${duplicated.shortcut}"`);
      } else {
        toast.error("Failed to duplicate quick reply");
      }
    } catch (error) {
      console.error("Error duplicating quick reply:", error);
      toast.error("Failed to duplicate quick reply");
    }
  };

  const handleSave = async (data: Omit<QuickReply, "id" | "createdAt" | "updatedAt">) => {
    try {
      if (editingQuickReply) {
        await updateQuickReply(editingQuickReply.id, data);
        toast.success("Quick reply updated successfully");
      } else {
        await createQuickReply(data);
        toast.success("Quick reply created successfully");
      }
    } catch (error) {
      console.error("Error saving quick reply:", error);
      throw error;
    }
  };

  // Get existing shortcuts for validation
  const existingShortcuts = allQuickReplies
    .filter((qr) => qr.id !== editingQuickReply?.id)
    .map((qr) => qr.shortcut);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-card-foreground mb-1">Quick Replies</h2>
          <p className="text-sm text-muted-foreground">
            Create and manage quick reply templates for faster responses
          </p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="size-4 mr-2" />
          Create Quick Reply
        </Button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by shortcut, title, or message..."
            className="pl-10"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {filterOptions.map((option) => {
          const count = getFilterCount(option.value);
          const isActive = filter === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors
                ${isActive
                  ? "bg-brand-primary text-white border-brand-primary"
                  : "bg-card text-card-foreground border-border hover:bg-muted"
                }
              `}
            >
              {option.icon}
              <span>{option.label}</span>
              <Badge
                variant="secondary"
                className={`ml-1 ${isActive ? "bg-white/20 text-white" : ""}`}
              >
                {count}
              </Badge>
            </button>
          );
        })}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="size-8 animate-spin text-brand-primary" />
        </div>
      )}

      {/* Empty State */}
      {!isLoading && quickReplies.length === 0 && (
        <div className="text-center py-12 border border-dashed border-border rounded-lg bg-muted/30">
          {searchQuery || filter !== "all" ? (
            <>
              <MessageSquare className="size-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-card-foreground mb-2">No quick replies found</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Try adjusting your search or filters
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setFilter("all");
                }}
              >
                Clear Filters
              </Button>
            </>
          ) : (
            <>
              <MessageSquare className="size-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-card-foreground mb-2">No quick replies yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Create your first quick reply to save time responding to common questions
              </p>
              <Button onClick={handleCreate}>
                <Plus className="size-4 mr-2" />
                Create Quick Reply
              </Button>
            </>
          )}
        </div>
      )}

      {/* Quick Replies Grid */}
      {!isLoading && quickReplies.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickReplies.map((quickReply) => (
            <QuickReplyCard
              key={quickReply.id}
              quickReply={quickReply}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onDuplicate={handleDuplicate}
            />
          ))}
        </div>
      )}

      {/* Create/Edit Form Modal */}
      <QuickReplyForm
        open={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingQuickReply(null);
        }}
        onSave={handleSave}
        editingQuickReply={editingQuickReply}
        existingShortcuts={existingShortcuts}
      />
    </div>
  );
};
