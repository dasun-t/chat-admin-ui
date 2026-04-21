import { useState, useEffect, useMemo } from "react";
import { QuickReply, QuickReplyFilter } from "@/types/quickReply";
import { mockQuickReplies } from "@/data/mockQuickReplies";

// Custom hook for managing quick replies
export const useQuickReplies = () => {
  const [quickReplies, setQuickReplies] = useState<QuickReply[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<QuickReplyFilter>("all");

  // Load mock data (replace with Supabase later)
  useEffect(() => {
    const loadQuickReplies = async () => {
      setIsLoading(true);
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      setQuickReplies(mockQuickReplies);
      setIsLoading(false);
    };

    loadQuickReplies();
  }, []);

  // Filtered quick replies
  const filteredQuickReplies = useMemo(() => {
    let filtered = [...quickReplies];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (qr) =>
          qr.shortcut.toLowerCase().includes(query) ||
          qr.title?.toLowerCase().includes(query) ||
          qr.message?.toLowerCase().includes(query)
      );
    }

    // Apply type filter
    if (filter !== "all") {
      filtered = filtered.filter((qr) => {
        if (filter === "text") {
          // Text only (no media)
          return !qr.mediaFiles || qr.mediaFiles.length === 0;
        } else {
          // Has media of specific type
          return qr.mediaFiles?.some((media) => media.type === filter);
        }
      });
    }

    // Sort by most recent
    filtered.sort(
      (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()
    );

    return filtered;
  }, [quickReplies, searchQuery, filter]);

  // Create quick reply
  const createQuickReply = async (
    quickReply: Omit<QuickReply, "id" | "createdAt" | "updatedAt">
  ): Promise<QuickReply> => {
    // Generate ID
    const id = `qr-${Date.now()}`;

    const newQuickReply: QuickReply = {
      ...quickReply,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Add to state
    setQuickReplies((prev) => [newQuickReply, ...prev]);

    // TODO: Save to Supabase

    return newQuickReply;
  };

  // Update quick reply
  const updateQuickReply = async (
    id: string,
    updates: Partial<QuickReply>
  ): Promise<QuickReply | null> => {
    const index = quickReplies.findIndex((qr) => qr.id === id);
    
    if (index === -1) {
      return null;
    }

    const updatedQuickReply: QuickReply = {
      ...quickReplies[index],
      ...updates,
      updatedAt: new Date(),
    };

    // Update in state
    setQuickReplies((prev) => {
      const newReplies = [...prev];
      newReplies[index] = updatedQuickReply;
      return newReplies;
    });

    // TODO: Update in Supabase

    return updatedQuickReply;
  };

  // Delete quick reply
  const deleteQuickReply = async (id: string): Promise<boolean> => {
    setQuickReplies((prev) => prev.filter((qr) => qr.id !== id));

    // TODO: Delete from Supabase

    return true;
  };

  // Duplicate quick reply
  const duplicateQuickReply = async (id: string): Promise<QuickReply | null> => {
    const original = quickReplies.find((qr) => qr.id === id);
    
    if (!original) {
      return null;
    }

    // Create copy with modified shortcut
    const copy = {
      ...original,
      shortcut: `${original.shortcut}_copy`,
      title: original.title ? `${original.title} (Copy)` : undefined,
    };

    return createQuickReply(copy);
  };

  // Check if shortcut is unique
  const isShortcutUnique = (shortcut: string, excludeId?: string): boolean => {
    const normalized = shortcut.toLowerCase();
    return !quickReplies.some(
      (qr) => qr.id !== excludeId && qr.shortcut.toLowerCase() === normalized
    );
  };

  // Search by shortcut (for autocomplete)
  const searchByShortcut = (query: string): QuickReply[] => {
    if (!query.startsWith("/")) {
      return [];
    }

    const normalized = query.toLowerCase();
    return quickReplies
      .filter((qr) => qr.shortcut.toLowerCase().startsWith(normalized))
      .slice(0, 5); // Limit to 5 results
  };

  return {
    quickReplies: filteredQuickReplies,
    allQuickReplies: quickReplies,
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
    searchByShortcut,
  };
};
