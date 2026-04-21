"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Check, AlertCircle } from "lucide-react";
import { AVAILABLE_VARIABLES } from "@/types/quickReply";

interface VariableFillerProps {
  message: string;
  onFill: (filledVariables: Record<string, string>) => void;
  onCancel?: () => void;
}

// Extract variables from message like {{customer_name}}, {{order_id}}
function extractVariables(message: string): string[] {
  const regex = /\{\{(\w+)\}\}/g;
  const variables = new Set<string>();
  let match;
  
  while ((match = regex.exec(message)) !== null) {
    variables.add(match[1]);
  }
  
  return Array.from(variables);
}

// Auto-fill variables that can be auto-filled
function getAutoFilledValues(): Record<string, string> {
  const now = new Date();
  return {
    date: now.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric", 
      year: "numeric" 
    }),
    time: now.toLocaleTimeString("en-US", { 
      hour: "numeric", 
      minute: "2-digit",
      hour12: true 
    }),
  };
}

export function VariableFiller({ message, onFill, onCancel }: VariableFillerProps) {
  const variables = extractVariables(message);
  const [values, setValues] = useState<Record<string, string>>(() => {
    // Auto-fill date and time
    return getAutoFilledValues();
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  // Check if all required variables are filled
  const allFilled = variables.every(
    (varKey) => values[varKey] && values[varKey].trim() !== ""
  );

  const handleValueChange = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    // Clear error when user types
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleFill = () => {
    // Check for empty required fields
    const newErrors: Record<string, boolean> = {};
    let hasErrors = false;

    variables.forEach((varKey) => {
      // Skip auto-filled variables
      if (varKey === "date" || varKey === "time") return;
      
      if (!values[varKey] || values[varKey].trim() === "") {
        newErrors[varKey] = true;
        hasErrors = true;
      }
    });

    if (hasErrors) {
      setErrors(newErrors);
      return;
    }

    onFill(values);
  };

  const handleKeyPress = (e: React.KeyboardEvent, isLast: boolean) => {
    if (e.key === "Enter" && isLast && allFilled) {
      handleFill();
    }
  };

  if (variables.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-muted/50 border border-border/50 rounded-xl p-4 mb-4"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-1">
          <AlertCircle className="w-5 h-5 text-chart-2" />
        </div>
        
        <div className="flex-1 space-y-3">
          <div>
            <h4 className="font-medium text-brand-neutral-dark mb-1">
              Fill Required Variables
            </h4>
            <p className="text-sm text-brand-neutral">
              Please provide values for the following variables before sending:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {variables.map((varKey, index) => {
              const varInfo = AVAILABLE_VARIABLES.find((v) => v.key === varKey);
              const isAutoFilled = varKey === "date" || varKey === "time";
              const isLast = index === variables.length - 1;

              return (
                <div key={varKey} className="space-y-1.5">
                  <label className="text-sm font-medium text-brand-neutral-dark">
                    {varInfo?.label || varKey}
                    {!isAutoFilled && (
                      <span className="text-destructive ml-1">*</span>
                    )}
                  </label>
                  <Input
                    value={values[varKey] || ""}
                    onChange={(e) => handleValueChange(varKey, e.target.value)}
                    onKeyDown={(e) => handleKeyPress(e, isLast)}
                    placeholder={
                      varInfo?.placeholder || `Enter ${varKey.replace(/_/g, " ")}`
                    }
                    disabled={isAutoFilled}
                    className={`rounded-lg ${
                      errors[varKey]
                        ? "border-destructive focus:border-destructive"
                        : ""
                    } ${isAutoFilled ? "bg-muted/50 cursor-not-allowed" : ""}`}
                  />
                  {errors[varKey] && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-destructive"
                    >
                      This field is required
                    </motion.p>
                  )}
                  {isAutoFilled && (
                    <p className="text-xs text-brand-neutral">
                      Auto-filled with current {varKey}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Button
              onClick={handleFill}
              disabled={!allFilled}
              size="sm"
              className="rounded-lg"
            >
              <Check className="w-4 h-4 mr-1.5" />
              Fill Variables
            </Button>
            {onCancel && (
              <Button
                onClick={onCancel}
                variant="outline"
                size="sm"
                className="rounded-lg"
              >
                Cancel
              </Button>
            )}
            {!allFilled && (
              <span className="text-xs text-brand-neutral ml-2">
                Fill all required fields to continue
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
