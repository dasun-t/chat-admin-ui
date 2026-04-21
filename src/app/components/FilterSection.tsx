import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Calendar } from "./ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import { CalendarDays, X, Search } from "lucide-react";
import { cn } from "./ui/utils";

interface FilterSectionProps {
  onFilterChange?: (filters: any) => void;
}

export default function FilterSection({
  onFilterChange,
}: FilterSectionProps) {
  const [filterType, setFilterType] = useState<
    "name" | "phone" | "channel" | "label"
  >("name");
  const [filterValue, setFilterValue] = useState("");
  const [showDateFilter, setShowDateFilter] = useState(false);
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  const channelOptions = [
    { value: "web", label: "Web" },
    { value: "whatsapp", label: "WhatsApp" },
    { value: "messenger", label: "Messenger" },
    { value: "instagram", label: "Instagram" },
  ];

  const labelOptions = [
    { value: "important", label: "Important" },
    { value: "follow-up", label: "Follow Up" },
    { value: "new-client", label: "New Client" },
    { value: "lead", label: "Lead" },
    { value: "paid", label: "Paid" },
  ];

  const handleClearFilters = () => {
    setFilterValue("");
    setStartDate("");
    setEndDate("");
    setShowDateFilter(false);
    onFilterChange?.({});
  };

  const handleApplyFilter = () => {
    const filters = {
      type: filterType,
      value: filterValue,
      ...(showDateFilter && { startDate, endDate }),
    };
    onFilterChange?.(filters);
  };

  const renderFilterInput = () => {
    if (filterType === "name" || filterType === "phone") {
      return (
        <Input
          placeholder={`Search ${filterType}...`}
          value={filterValue}
          onChange={(e) => setFilterValue(e.target.value)}
          className="h-8 text-sm"
        />
      );
    } else if (filterType === "channel") {
      return (
        <Select
          value={filterValue}
          onValueChange={setFilterValue}
        >
          <SelectTrigger className="h-8 text-sm">
            <SelectValue placeholder="Channel..." />
          </SelectTrigger>
          <SelectContent>
            {channelOptions.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    } else if (filterType === "label") {
      return (
        <Select
          value={filterValue}
          onValueChange={setFilterValue}
        >
          <SelectTrigger className="h-8 text-sm">
            <SelectValue placeholder="Label..." />
          </SelectTrigger>
          <SelectContent>
            {labelOptions.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }
  };

  return (
    <div className="p-3 bg-background rounded-xl">
      {/* Compact filter row */}
      <div
        className={cn(
          "flex items-center gap-2",
          showDateFilter ? "mb-2" : "",
        )}
      >
        <div className="flex items-center gap-2 flex-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDateFilter(!showDateFilter)}
            className={cn(
              "h-8 px-3 text-xs font-medium border",
              showDateFilter
                ? "bg-brand-primary text-white"
                : "bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20",
            )}
          >
            <CalendarDays size={14} />
          </Button>
          <Select
            value={filterType}
            onValueChange={(value: any) => setFilterType(value)}
          >
            <SelectTrigger className="h-8 w-24 text-sm bg-brand-primary/5 text-brand-primary font-medium border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="phone">Phone</SelectItem>
              <SelectItem value="channel">Channel</SelectItem>
              <SelectItem value="label">Label</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex-1">{renderFilterInput()}</div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearFilters}
            className={cn(
              "h-8 px-3 text-xs font-medium transition-all border",
              filterValue || startDate || endDate
                ? "bg-red-50 text-red-600 hover:bg-red-100"
                : "bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-red-500",
            )}
          >
            <X size={14} className="mr-1" />
            Reset
          </Button>
        </div>
      </div>

      {/* Date filter section */}
      {showDateFilter && (
        <div className="flex items-center gap-2 pt-2 border-t border-border/50">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  "h-8 px-3 text-xs justify-start text-left font-normal",
                  !startDate && "text-muted-foreground",
                )}
              >
                <CalendarDays className="mr-2 h-3 w-3" />
                {startDate
                  ? new Date(startDate).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric" },
                    )
                  : "Start date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={
                  startDate
                    ? new Date(startDate + "T00:00:00")
                    : undefined
                }
                onSelect={(date) => {
                  if (date) {
                    const year = date.getFullYear();
                    const month = String(
                      date.getMonth() + 1,
                    ).padStart(2, "0");
                    const day = String(date.getDate()).padStart(
                      2,
                      "0",
                    );
                    setStartDate(`${year}-${month}-${day}`);
                  } else {
                    setStartDate("");
                  }
                }}
              />
            </PopoverContent>
          </Popover>

          <span className="text-xs font-medium text-brand-neutral-dark">
            to
          </span>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  "h-8 px-3 text-xs justify-start text-left font-normal",
                  !endDate && "text-muted-foreground",
                )}
              >
                <CalendarDays className="mr-2 h-3 w-3" />
                {endDate
                  ? new Date(endDate).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric" },
                    )
                  : "End date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={
                  endDate
                    ? new Date(endDate + "T00:00:00")
                    : undefined
                }
                onSelect={(date) => {
                  if (date) {
                    const year = date.getFullYear();
                    const month = String(
                      date.getMonth() + 1,
                    ).padStart(2, "0");
                    const day = String(date.getDate()).padStart(
                      2,
                      "0",
                    );
                    setEndDate(`${year}-${month}-${day}`);
                  } else {
                    setEndDate("");
                  }
                }}
                className="text-center"
              />
            </PopoverContent>
          </Popover>

          <Button
            onClick={handleApplyFilter}
            size="sm"
            className="h-8 px-4 text-xs font-medium bg-brand-primary hover:bg-brand-primary-dark text-white"
          >
            Apply Filter
          </Button>
        </div>
      )}
    </div>
  );
}