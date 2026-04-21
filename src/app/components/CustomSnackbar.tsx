import React, { useEffect } from "react";
import { useSnackbar, VariantType } from "notistack";
import {
  Check,
  XCircle,
  AlertTriangle,
  Info,
  X,
  Trophy,
  Save,
  Upload,
  Trash2,
  Loader2,
  Mail,
  User,
  Bell,
  Settings,
  RefreshCw,
  Shield,
  CreditCard,
  BarChart3,
  Wifi,
  Clock,
  AlertCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";

// Sound effects (optional - can be triggered for specific variants)
const playSound = (type: "success" | "error" | "info" | "warning") => {
  // Create different frequency tones for different notification types
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  // Different tones for different types
  const frequencies: Record<string, number[]> = {
    success: [523.25, 659.25], // C5 -> E5 (pleasant upward)
    error: [329.63, 261.63], // E4 -> C4 (descending alert)
    warning: [440, 440], // A4 -> A4 (neutral warning)
    info: [523.25], // C5 (single neutral tone)
  };

  const freqs = frequencies[type] || frequencies.info;
  let currentFreq = 0;

  oscillator.frequency.value = freqs[currentFreq];
  oscillator.type = "sine";

  // Volume envelope
  gainNode.gain.setValueAtTime(0, audioContext.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);

  oscillator.start(audioContext.currentTime);
  
  // Play second note for success/error
  if (freqs.length > 1) {
    setTimeout(() => {
      oscillator.frequency.value = freqs[1];
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
    }, 100);
  }

  oscillator.stop(audioContext.currentTime + 0.25);
};

// Variant configuration with icons and colors (Option 3: Soft Background)
const variantConfig: Record<
  string,
  {
    icon: React.ReactNode;
    bgColor: string;
    iconBgColor: string;
    iconColor: string;
    titleColor: string;
    borderColor: string;
  }
> = {
  success: {
    icon: <Check className="w-5 h-5" />,
    bgColor: "bg-green-50 dark:bg-green-950/30",
    iconBgColor: "bg-green-500/15 dark:bg-green-500/20",
    iconColor: "text-green-600 dark:text-green-400",
    titleColor: "text-green-700 dark:text-green-400",
    borderColor: "border-green-200 dark:border-green-800",
  },
  error: {
    icon: <XCircle className="w-5 h-5" />,
    bgColor: "bg-red-50 dark:bg-red-950/30",
    iconBgColor: "bg-red-500/15 dark:bg-red-500/20",
    iconColor: "text-red-600 dark:text-red-400",
    titleColor: "text-red-700 dark:text-red-400",
    borderColor: "border-red-200 dark:border-red-800",
  },
  warning: {
    icon: <AlertTriangle className="w-5 h-5" />,
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
    iconBgColor: "bg-amber-500/15 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    titleColor: "text-amber-700 dark:text-amber-400",
    borderColor: "border-amber-200 dark:border-amber-800",
  },
  info: {
    icon: <Info className="w-5 h-5" />,
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
    iconBgColor: "bg-brand-primary/15 dark:bg-brand-primary/20",
    iconColor: "text-brand-primary dark:text-brand-primary",
    titleColor: "text-brand-primary dark:text-brand-primary",
    borderColor: "border-blue-200 dark:border-blue-800",
  },
  achievement: {
    icon: <Trophy className="w-5 h-5" />,
    bgColor: "bg-purple-50 dark:bg-purple-950/30",
    iconBgColor: "bg-purple-500/15 dark:bg-purple-500/20",
    iconColor: "text-purple-600 dark:text-purple-400",
    titleColor: "text-purple-700 dark:text-purple-400",
    borderColor: "border-purple-200 dark:border-purple-800",
  },
  saved: {
    icon: <Save className="w-5 h-5" />,
    bgColor: "bg-teal-50 dark:bg-teal-950/30",
    iconBgColor: "bg-teal-500/15 dark:bg-teal-500/20",
    iconColor: "text-teal-600 dark:text-teal-400",
    titleColor: "text-teal-700 dark:text-teal-400",
    borderColor: "border-teal-200 dark:border-teal-800",
  },
  uploaded: {
    icon: <Upload className="w-5 h-5" />,
    bgColor: "bg-indigo-50 dark:bg-indigo-950/30",
    iconBgColor: "bg-indigo-500/15 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    titleColor: "text-indigo-700 dark:text-indigo-400",
    borderColor: "border-indigo-200 dark:border-indigo-800",
  },
  deleted: {
    icon: <Trash2 className="w-5 h-5" />,
    bgColor: "bg-rose-50 dark:bg-rose-950/30",
    iconBgColor: "bg-rose-500/15 dark:bg-rose-500/20",
    iconColor: "text-rose-600 dark:text-rose-400",
    titleColor: "text-rose-700 dark:text-rose-400",
    borderColor: "border-rose-200 dark:border-rose-800",
  },
  loading: {
    icon: <Loader2 className="w-5 h-5 animate-spin" />,
    bgColor: "bg-gray-50 dark:bg-gray-950/30",
    iconBgColor: "bg-gray-500/15 dark:bg-gray-500/20",
    iconColor: "text-gray-600 dark:text-gray-400",
    titleColor: "text-gray-700 dark:text-gray-400",
    borderColor: "border-gray-200 dark:border-gray-800",
  },
  message: {
    icon: <Mail className="w-5 h-5" />,
    bgColor: "bg-sky-50 dark:bg-sky-950/30",
    iconBgColor: "bg-sky-500/15 dark:bg-sky-500/20",
    iconColor: "text-sky-600 dark:text-sky-400",
    titleColor: "text-sky-700 dark:text-sky-400",
    borderColor: "border-sky-200 dark:border-sky-800",
  },
  user: {
    icon: <User className="w-5 h-5" />,
    bgColor: "bg-cyan-50 dark:bg-cyan-950/30",
    iconBgColor: "bg-cyan-500/15 dark:bg-cyan-500/20",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    titleColor: "text-cyan-700 dark:text-cyan-400",
    borderColor: "border-cyan-200 dark:border-cyan-800",
  },
  notification: {
    icon: <Bell className="w-5 h-5" />,
    bgColor: "bg-yellow-50 dark:bg-yellow-950/30",
    iconBgColor: "bg-yellow-500/15 dark:bg-yellow-500/20",
    iconColor: "text-yellow-600 dark:text-yellow-400",
    titleColor: "text-yellow-700 dark:text-yellow-400",
    borderColor: "border-yellow-200 dark:border-yellow-800",
  },
  system: {
    icon: <Settings className="w-5 h-5" />,
    bgColor: "bg-slate-50 dark:bg-slate-950/30",
    iconBgColor: "bg-slate-500/15 dark:bg-slate-500/20",
    iconColor: "text-slate-600 dark:text-slate-400",
    titleColor: "text-slate-700 dark:text-slate-400",
    borderColor: "border-slate-200 dark:border-slate-800",
  },
  updated: {
    icon: <RefreshCw className="w-5 h-5" />,
    bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
    iconBgColor: "bg-emerald-500/15 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    titleColor: "text-emerald-700 dark:text-emerald-400",
    borderColor: "border-emerald-200 dark:border-emerald-800",
  },
  security: {
    icon: <Shield className="w-5 h-5" />,
    bgColor: "bg-orange-50 dark:bg-orange-950/30",
    iconBgColor: "bg-orange-500/15 dark:bg-orange-500/20",
    iconColor: "text-orange-600 dark:text-orange-400",
    titleColor: "text-orange-700 dark:text-orange-400",
    borderColor: "border-orange-200 dark:border-orange-800",
  },
  payment: {
    icon: <CreditCard className="w-5 h-5" />,
    bgColor: "bg-green-50 dark:bg-green-950/30",
    iconBgColor: "bg-green-600/15 dark:bg-green-600/20",
    iconColor: "text-green-700 dark:text-green-400",
    titleColor: "text-green-700 dark:text-green-400",
    borderColor: "border-green-200 dark:border-green-800",
  },
  analytics: {
    icon: <BarChart3 className="w-5 h-5" />,
    bgColor: "bg-violet-50 dark:bg-violet-950/30",
    iconBgColor: "bg-violet-500/15 dark:bg-violet-500/20",
    iconColor: "text-violet-600 dark:text-violet-400",
    titleColor: "text-violet-700 dark:text-violet-400",
    borderColor: "border-violet-200 dark:border-violet-800",
  },
  network: {
    icon: <Wifi className="w-5 h-5" />,
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
    iconBgColor: "bg-blue-600/15 dark:bg-blue-600/20",
    iconColor: "text-blue-700 dark:text-blue-400",
    titleColor: "text-blue-700 dark:text-blue-400",
    borderColor: "border-blue-200 dark:border-blue-800",
  },
  pending: {
    icon: <Clock className="w-5 h-5" />,
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
    iconBgColor: "bg-amber-600/15 dark:bg-amber-600/20",
    iconColor: "text-amber-700 dark:text-amber-400",
    titleColor: "text-amber-700 dark:text-amber-400",
    borderColor: "border-amber-200 dark:border-amber-800",
  },
  alert: {
    icon: <AlertCircle className="w-5 h-5" />,
    bgColor: "bg-red-50 dark:bg-red-950/30",
    iconBgColor: "bg-red-600/15 dark:bg-red-600/20",
    iconColor: "text-red-700 dark:text-red-400",
    titleColor: "text-red-700 dark:text-red-400",
    borderColor: "border-red-200 dark:border-red-800",
  },
};

export interface CustomSnackbarProps {
  id: string | number;
  message?: string;
  title?: string;
  variant?: string;
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  hideCloseButton?: boolean;
  persist?: boolean;
  progress?: number; // 0-100 for progress bar
  withSound?: boolean; // Play sound on mount
  showTimeBar?: boolean; // Show reducing time indicator (default: false)
}

const CustomSnackbar = React.forwardRef<HTMLDivElement, CustomSnackbarProps>(
  (
    {
      id,
      message,
      title,
      variant = "info",
      icon,
      action,
      secondaryAction,
      hideCloseButton = false,
      persist = false,
      progress,
      withSound = false,
      showTimeBar = false,
    },
    ref
  ) => {
    const { closeSnackbar } = useSnackbar();
    const config = variantConfig[variant] || variantConfig.info;

    // Auto-generate title if not provided
    const displayTitle =
      title ||
      variant.charAt(0).toUpperCase() + variant.slice(1).replace(/([A-Z])/g, " $1");

    // Play sound on mount if enabled
    useEffect(() => {
      if (withSound) {
        const soundType = ["success", "error", "warning", "info"].includes(variant)
          ? (variant as "success" | "error" | "warning" | "info")
          : "info";
        playSound(soundType);
      }
    }, [withSound, variant]);

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={`
          ${config.bgColor} 
          ${config.borderColor}
          border rounded-xl shadow-lg p-4 
          flex items-start gap-3
          w-[90vw] sm:w-[400px] max-w-[400px]
          backdrop-blur-sm
          relative
        `}
      >
        {/* Icon Circle - Soft Background (Option 3) */}
        <div
          className={`
          ${config.iconBgColor} 
          ${config.iconColor}
          w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
        `}
        >
          {icon || config.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 pt-0.5">
          {/* Title */}
          <div className={`font-semibold ${config.titleColor} mb-0.5`}>
            {displayTitle}
          </div>

          {/* Message */}
          {message && (
            <div className="text-sm text-brand-neutral-dark dark:text-brand-neutral-light leading-relaxed">
              {message}
            </div>
          )}

          {/* Progress Bar */}
          {progress !== undefined && (
            <div className="mt-2 w-full bg-brand-neutral-light/30 dark:bg-brand-neutral/30 rounded-full h-1.5 overflow-hidden">
              <motion.div
                className={config.iconBgColor}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
                style={{ height: "100%" }}
              />
            </div>
          )}

          {/* Actions */}
          {(action || secondaryAction) && (
            <div className="flex gap-2 mt-3">
              {action && (
                <Button
                  onClick={() => {
                    action.onClick();
                    if (!persist) closeSnackbar(id);
                  }}
                  size="sm"
                  className={`
                    ${config.iconBgColor} 
                    hover:opacity-90 
                    text-white 
                    h-7 px-3 text-xs
                    shadow-sm
                  `}
                >
                  {action.label}
                </Button>
              )}
              {secondaryAction && (
                <Button
                  onClick={() => {
                    secondaryAction.onClick();
                    if (!persist) closeSnackbar(id);
                  }}
                  variant="outline"
                  size="sm"
                  className="h-7 px-3 text-xs border-border dark:border-border"
                >
                  {secondaryAction.label}
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Close Button */}
        {!hideCloseButton && (
          <button
            onClick={() => closeSnackbar(id)}
            className="
              text-brand-neutral hover:text-brand-neutral-dark 
              dark:text-brand-neutral-light dark:hover:text-brand-neutral-dark
              transition-colors flex-shrink-0 p-1 -mr-1 -mt-1
              hover:bg-black/5 dark:hover:bg-white/5 rounded-lg
            "
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Time Bar - Reducing indicator (Optional) */}
        {showTimeBar && !persist && (
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-black/10 dark:bg-white/10 overflow-hidden rounded-b-xl">
            <div
              className={`
                h-full 
                ${config.iconColor.replace('text-', 'bg-')}
                animate-time-bar
              `}
              style={{
                animation: 'time-bar-reduce 5000ms linear forwards'
              }}
            />
          </div>
        )}
      </motion.div>
    );
  }
);

CustomSnackbar.displayName = "CustomSnackbar";

export default CustomSnackbar;
