import React, { useState } from "react";
import { cn } from "./ui/utils";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

interface RichTextEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function RichTextEditor({ 
  value = "", 
  onChange, 
  placeholder = "Start typing...",
  className 
}: RichTextEditorProps) {
  const [content, setContent] = useState(value);
  const [activeFormats, setActiveFormats] = useState<Set<string>>(new Set());

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    onChange?.(newContent);
  };

  const toggleFormat = (format: string) => {
    const newFormats = new Set(activeFormats);
    if (newFormats.has(format)) {
      newFormats.delete(format);
    } else {
      newFormats.add(format);
    }
    setActiveFormats(newFormats);
    
    // In a real implementation, you would apply the formatting here
    // This is just a demo showing the UI structure
  };

  const toolbarButtons = [
    {
      group: "format",
      buttons: [
        { id: "bold", icon: "B", tooltip: "Bold", shortcut: "⌘B" },
        { id: "italic", icon: "I", tooltip: "Italic", shortcut: "⌘I" },
        { id: "underline", icon: "U", tooltip: "Underline", shortcut: "⌘U" },
        { id: "strikethrough", icon: "S", tooltip: "Strikethrough" },
      ]
    },
    {
      group: "alignment",
      buttons: [
        { 
          id: "align-left", 
          icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h8m-8 6h16" /></svg>, 
          tooltip: "Align Left" 
        },
        { 
          id: "align-center", 
          icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M8 12h8m-8 6h16" /></svg>, 
          tooltip: "Align Center" 
        },
        { 
          id: "align-right", 
          icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M12 12h8M4 18h16" /></svg>, 
          tooltip: "Align Right" 
        },
      ]
    },
    {
      group: "lists",
      buttons: [
        { 
          id: "bullet-list", 
          icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>, 
          tooltip: "Bullet List" 
        },
        { 
          id: "numbered-list", 
          icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>, 
          tooltip: "Numbered List" 
        },
      ]
    },
    {
      group: "insert",
      buttons: [
        { 
          id: "link", 
          icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>, 
          tooltip: "Insert Link", 
          shortcut: "⌘K" 
        },
        { 
          id: "image", 
          icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>, 
          tooltip: "Insert Image" 
        },
        { 
          id: "table", 
          icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0V6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>, 
          tooltip: "Insert Table" 
        },
      ]
    },
  ];

  return (
    <TooltipProvider>
      <div className={cn("border border-border rounded-lg overflow-hidden bg-white", className)}>
        {/* Toolbar */}
        <div className="border-b border-border p-2 bg-brand-secondary">
          <div className="flex items-center gap-1">
            {toolbarButtons.map((group, groupIndex) => (
              <React.Fragment key={group.group}>
                {groupIndex > 0 && <Separator orientation="vertical" className="h-6 mx-1" />}
                {group.buttons.map((button) => (
                  <Tooltip key={button.id}>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={cn(
                          "h-8 w-8 p-0",
                          activeFormats.has(button.id) && "bg-brand-primary text-white"
                        )}
                        onClick={() => toggleFormat(button.id)}
                      >
                        {typeof button.icon === "string" ? (
                          <span className="font-bold text-sm">{button.icon}</span>
                        ) : (
                          button.icon
                        )}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <div className="flex items-center gap-2">
                        <span>{button.tooltip}</span>
                        {button.shortcut && (
                          <span className="text-xs opacity-60">{button.shortcut}</span>
                        )}
                      </div>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Editor Area */}
        <div className="min-h-48 p-4">
          <textarea
            value={content}
            onChange={(e) => handleContentChange(e.target.value)}
            placeholder={placeholder}
            className="w-full h-full min-h-40 resize-none border-0 outline-none bg-transparent"
          />
        </div>

        {/* Status Bar */}
        <div className="border-t border-border px-4 py-2 bg-brand-secondary text-xs text-brand-neutral flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span>{content.length} characters</span>
            <span>{content.split(/\s+/).filter(word => word.length > 0).length} words</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-brand-neutral-light">Ready</span>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}