import React, { useState, useEffect, useMemo } from "react";
import { X, Download, CheckSquare, Square, MinusSquare } from "lucide-react";
import { Button } from "./ui/button";

export interface DownloadField {
  id: string;
  label: string;
  category: "table" | "customer" | "form";
  selected: boolean;
}

interface DownloadFieldSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: (selectedFields: DownloadField[]) => void;
  fields: DownloadField[];
}

export default function DownloadFieldSelectorModal({
  isOpen,
  onClose,
  onDownload,
  fields: initialFields,
}: DownloadFieldSelectorModalProps) {
  const [fields, setFields] = useState<DownloadField[]>(initialFields);

  // Update fields when initialFields changes
  useEffect(() => {
    setFields(initialFields);
  }, [initialFields]);

  // Calculate category states
  const categoryStates = useMemo(() => {
    const categories = ["table", "customer", "form"] as const;
    return categories.map((category) => {
      const categoryFields = fields.filter((f) => f.category === category);
      const selectedCount = categoryFields.filter((f) => f.selected).length;
      const totalCount = categoryFields.length;

      return {
        category,
        selected: selectedCount === totalCount && totalCount > 0,
        indeterminate: selectedCount > 0 && selectedCount < totalCount,
        count: totalCount,
        selectedCount,
      };
    });
  }, [fields]);

  // Calculate overall stats
  const selectedCount = fields.filter((f) => f.selected).length;
  const totalCount = fields.length;

  // Toggle individual field
  const toggleField = (fieldId: string) => {
    setFields((prev) =>
      prev.map((f) => (f.id === fieldId ? { ...f, selected: !f.selected } : f))
    );
  };

  // Toggle category
  const toggleCategory = (category: DownloadField["category"]) => {
    const categoryState = categoryStates.find((c) => c.category === category);
    if (!categoryState) return;

    const newSelectedState = !categoryState.selected;
    setFields((prev) =>
      prev.map((f) =>
        f.category === category ? { ...f, selected: newSelectedState } : f
      )
    );
  };

  // Select/Deselect all
  const selectAll = () => {
    setFields((prev) => prev.map((f) => ({ ...f, selected: true })));
  };

  const deselectAll = () => {
    setFields((prev) => prev.map((f) => ({ ...f, selected: false })));
  };

  const handleDownload = () => {
    onDownload(fields.filter((f) => f.selected));
  };

  if (!isOpen) return null;

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "table":
        return "Table Fields";
      case "customer":
        return "Customer Details";
      case "form":
        return "Form Fields";
      default:
        return category;
    }
  };

  const getCategoryIcon = (state: {
    selected: boolean;
    indeterminate: boolean;
  }) => {
    if (state.indeterminate) {
      return <MinusSquare className="w-5 h-5 text-brand-primary" />;
    }
    if (state.selected) {
      return <CheckSquare className="w-5 h-5 text-brand-primary" />;
    }
    return <Square className="w-5 h-5 text-brand-neutral" />;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col border border-border">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-brand-neutral-dark">
              Select Fields to Download
            </h2>
            <p className="text-sm text-brand-neutral mt-1">
              Choose which fields to include in your CSV export
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-brand-neutral hover:text-brand-neutral-dark transition-colors p-2 hover:bg-muted rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/30">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={selectAll}
              className="text-brand-primary border-brand-primary/30 hover:bg-brand-primary/10"
            >
              Select All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={deselectAll}
              className="border-border hover:bg-muted"
            >
              Deselect All
            </Button>
          </div>
          <div className="text-sm font-medium text-brand-neutral-dark">
            {selectedCount} of {totalCount} fields selected
          </div>
        </div>

        {/* Fields List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {categoryStates.map((categoryState) => {
            const categoryFields = fields.filter(
              (f) => f.category === categoryState.category
            );

            if (categoryFields.length === 0) return null;

            return (
              <div key={categoryState.category}>
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(categoryState.category)}
                  className="flex items-center gap-3 mb-3 w-full hover:bg-muted/50 p-2 rounded-lg transition-colors group"
                >
                  {getCategoryIcon(categoryState)}
                  <span className="font-semibold text-brand-neutral-dark group-hover:text-brand-primary transition-colors">
                    {getCategoryLabel(categoryState.category)}
                  </span>
                  <span className="text-sm text-brand-neutral ml-auto">
                    {categoryState.selectedCount}/{categoryState.count}
                  </span>
                </button>

                {/* Category Fields */}
                <div className="space-y-2 ml-8">
                  {categoryFields.map((field) => (
                    <button
                      key={field.id}
                      onClick={() => toggleField(field.id)}
                      className="flex items-center gap-3 w-full hover:bg-muted/50 p-2 rounded-lg transition-colors group"
                    >
                      {field.selected ? (
                        <CheckSquare className="w-4 h-4 text-brand-primary" />
                      ) : (
                        <Square className="w-4 h-4 text-brand-neutral" />
                      )}
                      <span
                        className={`text-sm ${
                          field.selected
                            ? "text-brand-neutral-dark font-medium"
                            : "text-brand-neutral"
                        } group-hover:text-brand-neutral-dark transition-colors`}
                      >
                        {field.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-border bg-muted/30">
          <Button variant="outline" onClick={onClose} className="border-border">
            Cancel
          </Button>
          <Button
            onClick={handleDownload}
            disabled={selectedCount === 0}
            className="bg-brand-primary hover:bg-brand-primary/90 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4 mr-2" />
            Download ({selectedCount} fields)
          </Button>
        </div>
      </div>
    </div>
  );
}
