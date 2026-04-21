/*
 * (C) Copyright 2010-2026 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 * These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

"use client";
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { ScrollArea } from './ui/scroll-area';
import { Phone, Clock, Globe, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WeeklyOperatingHour {
  dayOfWeek: string;
  openTime: string;
  closeTime: string;
}

interface EnableCallingModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (data: {
    timezoneId: string;
    enableCallbackPermission: boolean;
    weeklyOperatingHours: WeeklyOperatingHour[];
  }) => void;
  isSubmitting?: boolean;
}

const DAYS_OF_WEEK = [
  { key: 'MONDAY', label: 'Monday' },
  { key: 'TUESDAY', label: 'Tuesday' },
  { key: 'WEDNESDAY', label: 'Wednesday' },
  { key: 'THURSDAY', label: 'Thursday' },
  { key: 'FRIDAY', label: 'Friday' },
  { key: 'SATURDAY', label: 'Saturday' },
  { key: 'SUNDAY', label: 'Sunday' },
];

const TIMEZONES = [
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
  { value: 'America/Denver', label: 'Mountain Time (MT)' },
  { value: 'America/Chicago', label: 'Central Time (CT)' },
  { value: 'America/New_York', label: 'Eastern Time (ET)' },
  { value: 'Europe/London', label: 'London (GMT)' },
  { value: 'Europe/Paris', label: 'Central European Time (CET)' },
  { value: 'Asia/Dubai', label: 'Dubai (GST)' },
  { value: 'Asia/Kolkata', label: 'India (IST)' },
  { value: 'Asia/Singapore', label: 'Singapore (SGT)' },
  { value: 'Asia/Tokyo', label: 'Japan (JST)' },
  { value: 'Australia/Sydney', label: 'Sydney (AEDT)' },
];

const TIME_OPTIONS = Array.from({ length: 48 }, (_, i) => {
  const hours = Math.floor(i / 2);
  const minutes = i % 2 === 0 ? '00' : '30';
  const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  const period = hours < 12 ? 'AM' : 'PM';
  return {
    value: `${String(hours).padStart(2, '0')}:${minutes}`,
    label: `${displayHours}:${minutes} ${period}`,
  };
});

export function EnableCallingModal({
  isOpen,
  onOpenChange,
  onConfirm,
  isSubmitting = false,
}: EnableCallingModalProps) {
  const [timezoneId, setTimezoneId] = useState('America/New_York');
  const [enableCallbackPermission, setEnableCallbackPermission] = useState(false);
  const [activeDays, setActiveDays] = useState<Record<string, boolean>>({
    MONDAY: true,
    TUESDAY: true,
    WEDNESDAY: true,
    THURSDAY: true,
    FRIDAY: true,
    SATURDAY: false,
    SUNDAY: false,
  });
  const [dayTimes, setDayTimes] = useState<Record<string, { openTime: string; closeTime: string }>>({
    MONDAY: { openTime: '09:00', closeTime: '17:00' },
    TUESDAY: { openTime: '09:00', closeTime: '17:00' },
    WEDNESDAY: { openTime: '09:00', closeTime: '17:00' },
    THURSDAY: { openTime: '09:00', closeTime: '17:00' },
    FRIDAY: { openTime: '09:00', closeTime: '17:00' },
    SATURDAY: { openTime: '10:00', closeTime: '14:00' },
    SUNDAY: { openTime: '10:00', closeTime: '14:00' },
  });

  // Reset form when dialog closes
  useEffect(() => {
    if (!isOpen) {
      setTimezoneId('America/New_York');
      setEnableCallbackPermission(false);
      setActiveDays({
        MONDAY: true,
        TUESDAY: true,
        WEDNESDAY: true,
        THURSDAY: true,
        FRIDAY: true,
        SATURDAY: false,
        SUNDAY: false,
      });
      setDayTimes({
        MONDAY: { openTime: '09:00', closeTime: '17:00' },
        TUESDAY: { openTime: '09:00', closeTime: '17:00' },
        WEDNESDAY: { openTime: '09:00', closeTime: '17:00' },
        THURSDAY: { openTime: '09:00', closeTime: '17:00' },
        FRIDAY: { openTime: '09:00', closeTime: '17:00' },
        SATURDAY: { openTime: '10:00', closeTime: '14:00' },
        SUNDAY: { openTime: '10:00', closeTime: '14:00' },
      });
    }
  }, [isOpen]);

  const handleDayToggle = (day: string) => {
    setActiveDays(prev => ({ ...prev, [day]: !prev[day] }));
  };

  const handleTimeChange = (day: string, field: 'openTime' | 'closeTime', value: string) => {
    setDayTimes(prev => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }));
  };

  const handleSubmit = () => {
    const weeklyOperatingHours: WeeklyOperatingHour[] = Object.entries(activeDays)
      .filter(([_, isActive]) => isActive)
      .map(([day, _]) => ({
        dayOfWeek: day,
        openTime: dayTimes[day].openTime,
        closeTime: dayTimes[day].closeTime,
      }));

    onConfirm({
      timezoneId,
      enableCallbackPermission,
      weeklyOperatingHours,
    });
  };

  const hasAtLeastOneDay = Object.values(activeDays).some(isActive => isActive);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90dvh] p-0">
        <DialogHeader className="p-6 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center">
              <Phone className="w-6 h-6 text-brand-primary" />
            </div>
            <div>
              <DialogTitle className="text-xl text-brand-neutral-dark">Enable WhatsApp Calling</DialogTitle>
              <p className="text-sm text-brand-neutral mt-1">
                Configure your calling hours and preferences
              </p>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[60dvh] px-6">
          <div className="space-y-6 py-2">
            {/* Timezone Selection */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-brand-neutral" />
                <Label className="text-brand-neutral-dark font-medium">Timezone</Label>
              </div>
              <Select value={timezoneId} onValueChange={setTimezoneId}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select timezone" />
                </SelectTrigger>
                <SelectContent>
                  {TIMEZONES.map(tz => (
                    <SelectItem key={tz.value} value={tz.value}>
                      {tz.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Weekly Operating Hours */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-neutral" />
                <Label className="text-brand-neutral-dark font-medium">Call Accepted Times</Label>
              </div>
              <p className="text-sm text-brand-neutral">
                Select the days and times when you're available to receive calls
              </p>

              <div className="space-y-2">
                {DAYS_OF_WEEK.map(day => {
                  const isActive = activeDays[day.key];
                  return (
                    <div
                      key={day.key}
                      className="border border-border rounded-lg overflow-hidden transition-all"
                    >
                      {/* Day Header */}
                      <div className="flex items-center gap-3 p-3 bg-brand-secondary/30">
                        <Checkbox
                          id={`day-${day.key}`}
                          checked={isActive}
                          onCheckedChange={() => handleDayToggle(day.key)}
                          disabled={isSubmitting}
                        />
                        <label
                          htmlFor={`day-${day.key}`}
                          className="flex-1 font-medium text-brand-neutral-dark cursor-pointer select-none"
                        >
                          {day.label}
                        </label>
                        {isActive && (
                          <CheckCircle2 className="w-4 h-4 text-brand-primary" />
                        )}
                      </div>

                      {/* Time Pickers (only show when active) */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="p-3 pt-2 bg-white grid grid-cols-2 gap-3">
                              <div className="space-y-2">
                                <Label className="text-xs text-brand-neutral">Open Time</Label>
                                <Select
                                  value={dayTimes[day.key].openTime}
                                  onValueChange={(value) => handleTimeChange(day.key, 'openTime', value)}
                                  disabled={isSubmitting}
                                >
                                  <SelectTrigger className="w-full">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {TIME_OPTIONS.map(time => (
                                      <SelectItem key={time.value} value={time.value}>
                                        {time.label}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              <div className="space-y-2">
                                <Label className="text-xs text-brand-neutral">Close Time</Label>
                                <Select
                                  value={dayTimes[day.key].closeTime}
                                  onValueChange={(value) => handleTimeChange(day.key, 'closeTime', value)}
                                  disabled={isSubmitting}
                                >
                                  <SelectTrigger className="w-full">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {TIME_OPTIONS.map(time => (
                                      <SelectItem key={time.value} value={time.value}>
                                        {time.label}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Callback Permission */}
            <div className="flex items-start gap-3 p-4 border border-border rounded-lg bg-brand-secondary/20">
              <Checkbox
                id="callback-permission"
                checked={enableCallbackPermission}
                onCheckedChange={(checked) => setEnableCallbackPermission(checked as boolean)}
                disabled={isSubmitting}
                className="mt-0.5"
              />
              <div className="flex-1">
                <label
                  htmlFor="callback-permission"
                  className="font-medium text-brand-neutral-dark cursor-pointer select-none block"
                >
                  Enable Callback Permission
                </label>
                <p className="text-xs text-brand-neutral mt-1">
                  Allow the system to automatically call back customers who request it
                </p>
              </div>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className="p-6 pt-4 border-t border-border">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!hasAtLeastOneDay || isSubmitting}
            className="bg-brand-primary hover:bg-brand-primary-dark text-white"
          >
            {isSubmitting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full"
                />
                Enabling...
              </>
            ) : (
              <>
                <Phone className="w-4 h-4 mr-2" />
                Enable Calling
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
