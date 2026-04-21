"use client";
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "./utils";

// Temporary simplified calendar component to avoid date-fns build issues
// This is a placeholder until the date-fns dependency issues are resolved
function Calendar({
  className,
  selected,
  onSelect,
  mode = "single",
  ...props
}: {
  className?: string;
  selected?: Date;
  onSelect?: (date: Date | undefined) => void;
  mode?: "single" | "range";
} & React.HTMLAttributes<HTMLDivElement>) {
  const [currentDate, setCurrentDate] = React.useState(
    new Date(),
  );

  const handleDateSelect = (day: number) => {
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day,
    );
    onSelect?.(newDate);
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0,
    ).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(
      date.getFullYear(),
      date.getMonth(),
      1,
    ).getDay();
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const days = [];
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);

  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    days.push(
      <div key={`empty-${i}`} className="w-8 h-8"></div>,
    );
  }

  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const isSelected =
      selected &&
      selected.getDate() === day &&
      selected.getMonth() === currentDate.getMonth() &&
      selected.getFullYear() === currentDate.getFullYear();

    days.push(
      <button
        key={day}
        onClick={() => handleDateSelect(day)}
        className={cn(
          "w-8 h-8 text-sm rounded-md hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring flex justify-center items-center",
          isSelected && "bg-primary text-primary-foreground",
        )}
      >
        {day}
      </button>,
    );
  }

  const navigatePrevious = () => {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - 1,
        1,
      ),
    );
  };

  const navigateNext = () => {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        1,
      ),
    );
  };

  return (
    <div className={cn("p-3", className)} {...props}>
      <div className="flex flex-col gap-4">
        <div className="flex justify-center pt-1 relative items-center w-full">
          <button
            onClick={navigatePrevious}
            className="absolute left-1 h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 border border-input rounded-md flex items-center justify-center"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="text-sm font-medium">
            {monthNames[currentDate.getMonth()]}{" "}
            {currentDate.getFullYear()}
          </div>
          <button
            onClick={navigateNext}
            className="absolute right-1 h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 border border-input rounded-md flex items-center justify-center"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="w-full">
          <div className="flex mb-2">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(
              (day) => (
                <div
                  key={day}
                  className="text-muted-foreground w-8 text-center text-xs font-normal"
                >
                  {day}
                </div>
              ),
            )}
          </div>
          <div className="grid grid-cols-7 gap-1">{days}</div>
        </div>
      </div>
    </div>
  );
}

export { Calendar };
