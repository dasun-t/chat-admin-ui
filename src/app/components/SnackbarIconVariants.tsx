import React from "react";
import { X, Check, XCircle, AlertTriangle, Info } from "lucide-react";
import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

// Demo snackbar variants to showcase different icon styles

// Option 1: Outlined Circle (Subtle & Modern)
export const SnackbarOption1 = ({ variant = "success" }: { variant?: string }) => {
  const config = {
    success: {
      icon: <Check className="w-5 h-5" />,
      borderColor: "border-green-500",
      iconColor: "text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950/30",
      titleColor: "text-green-700 dark:text-green-400",
      cardBorder: "border-green-200 dark:border-green-800",
    },
    error: {
      icon: <XCircle className="w-5 h-5" />,
      borderColor: "border-red-500",
      iconColor: "text-red-500",
      bgColor: "bg-red-50 dark:bg-red-950/30",
      titleColor: "text-red-700 dark:text-red-400",
      cardBorder: "border-red-200 dark:border-red-800",
    },
  }[variant] || {
    icon: <Check className="w-5 h-5" />,
    borderColor: "border-green-500",
    iconColor: "text-green-500",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    titleColor: "text-green-700 dark:text-green-400",
    cardBorder: "border-green-200 dark:border-green-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        ${config.bgColor} 
        ${config.cardBorder}
        border rounded-xl shadow-lg p-4 
        flex items-start gap-3
        w-full max-w-[400px]
      `}
    >
      {/* Outlined Circle Icon */}
      <div className={`
        w-10 h-10 rounded-full 
        border-2 ${config.borderColor}
        flex items-center justify-center flex-shrink-0
        ${config.iconColor}
      `}>
        {config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-0.5">
        <div className={`font-semibold ${config.titleColor} mb-0.5`}>
          Success!
        </div>
        <div className="text-sm text-brand-neutral-dark dark:text-brand-neutral-light leading-relaxed">
          Operation completed successfully
        </div>
      </div>

      {/* Close Button */}
      <button className="text-brand-neutral hover:text-brand-neutral-dark dark:text-brand-neutral-light dark:hover:text-brand-neutral-dark transition-colors flex-shrink-0 p-1 -mr-1 -mt-1">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// Option 2: No Background Circle (Minimal)
export const SnackbarOption2 = ({ variant = "success" }: { variant?: string }) => {
  const config = {
    success: {
      icon: <Check className="w-6 h-6" />,
      iconColor: "text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950/30",
      titleColor: "text-green-700 dark:text-green-400",
      cardBorder: "border-green-200 dark:border-green-800",
    },
    error: {
      icon: <XCircle className="w-6 h-6" />,
      iconColor: "text-red-500",
      bgColor: "bg-red-50 dark:bg-red-950/30",
      titleColor: "text-red-700 dark:text-red-400",
      cardBorder: "border-red-200 dark:border-red-800",
    },
  }[variant] || {
    icon: <Check className="w-6 h-6" />,
    iconColor: "text-green-500",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    titleColor: "text-green-700 dark:text-green-400",
    cardBorder: "border-green-200 dark:border-green-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        ${config.bgColor} 
        ${config.cardBorder}
        border rounded-xl shadow-lg p-4 
        flex items-start gap-3
        w-full max-w-[400px]
      `}
    >
      {/* Icon Only - No Background */}
      <div className={`flex-shrink-0 ${config.iconColor}`}>
        {config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className={`font-semibold ${config.titleColor} mb-0.5`}>
          Success!
        </div>
        <div className="text-sm text-brand-neutral-dark dark:text-brand-neutral-light leading-relaxed">
          Operation completed successfully
        </div>
      </div>

      {/* Close Button */}
      <button className="text-brand-neutral hover:text-brand-neutral-dark dark:text-brand-neutral-light dark:hover:text-brand-neutral-dark transition-colors flex-shrink-0 p-1 -mr-1 -mt-1">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// Option 3: Soft Background (Balanced)
export const SnackbarOption3 = ({ variant = "success" }: { variant?: string }) => {
  const config = {
    success: {
      icon: <Check className="w-5 h-5" />,
      iconBg: "bg-green-500/15 dark:bg-green-500/20",
      iconColor: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-50 dark:bg-green-950/30",
      titleColor: "text-green-700 dark:text-green-400",
      cardBorder: "border-green-200 dark:border-green-800",
    },
    error: {
      icon: <XCircle className="w-5 h-5" />,
      iconBg: "bg-red-500/15 dark:bg-red-500/20",
      iconColor: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-50 dark:bg-red-950/30",
      titleColor: "text-red-700 dark:text-red-400",
      cardBorder: "border-red-200 dark:border-red-800",
    },
  }[variant] || {
    icon: <Check className="w-5 h-5" />,
    iconBg: "bg-green-500/15 dark:bg-green-500/20",
    iconColor: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    titleColor: "text-green-700 dark:text-green-400",
    cardBorder: "border-green-200 dark:border-green-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        ${config.bgColor} 
        ${config.cardBorder}
        border rounded-xl shadow-lg p-4 
        flex items-start gap-3
        w-full max-w-[400px]
      `}
    >
      {/* Soft Background Circle */}
      <div className={`
        w-10 h-10 rounded-full 
        ${config.iconBg}
        flex items-center justify-center flex-shrink-0
        ${config.iconColor}
      `}>
        {config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-0.5">
        <div className={`font-semibold ${config.titleColor} mb-0.5`}>
          Success!
        </div>
        <div className="text-sm text-brand-neutral-dark dark:text-brand-neutral-light leading-relaxed">
          Operation completed successfully
        </div>
      </div>

      {/* Close Button */}
      <button className="text-brand-neutral hover:text-brand-neutral-dark dark:text-brand-neutral-light dark:hover:text-brand-neutral-dark transition-colors flex-shrink-0 p-1 -mr-1 -mt-1">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// Option 4: Monochrome/Neutral
export const SnackbarOption4 = ({ variant = "success" }: { variant?: string }) => {
  const config = {
    success: {
      icon: <Check className="w-5 h-5" />,
      bgColor: "bg-green-50 dark:bg-green-950/30",
      titleColor: "text-green-700 dark:text-green-400",
      cardBorder: "border-green-200 dark:border-green-800",
    },
    error: {
      icon: <XCircle className="w-5 h-5" />,
      bgColor: "bg-red-50 dark:bg-red-950/30",
      titleColor: "text-red-700 dark:text-red-400",
      cardBorder: "border-red-200 dark:border-red-800",
    },
  }[variant] || {
    icon: <Check className="w-5 h-5" />,
    bgColor: "bg-green-50 dark:bg-green-950/30",
    titleColor: "text-green-700 dark:text-green-400",
    cardBorder: "border-green-200 dark:border-green-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        ${config.bgColor} 
        ${config.cardBorder}
        border rounded-xl shadow-lg p-4 
        flex items-start gap-3
        w-full max-w-[400px]
      `}
    >
      {/* Neutral Gray Circle */}
      <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center flex-shrink-0 text-slate-600 dark:text-slate-300">
        {config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-0.5">
        <div className={`font-semibold ${config.titleColor} mb-0.5`}>
          Success!
        </div>
        <div className="text-sm text-brand-neutral-dark dark:text-brand-neutral-light leading-relaxed">
          Operation completed successfully
        </div>
      </div>

      {/* Close Button */}
      <button className="text-brand-neutral hover:text-brand-neutral-dark dark:text-brand-neutral-light dark:hover:text-brand-neutral-dark transition-colors flex-shrink-0 p-1 -mr-1 -mt-1">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// Option 5: Small Solid Dot + Icon (Hybrid)
export const SnackbarOption5 = ({ variant = "success" }: { variant?: string }) => {
  const config = {
    success: {
      icon: <Check className="w-5 h-5" />,
      dotColor: "bg-green-500",
      bgColor: "bg-green-50 dark:bg-green-950/30",
      titleColor: "text-green-700 dark:text-green-400",
      cardBorder: "border-green-200 dark:border-green-800",
    },
    error: {
      icon: <XCircle className="w-5 h-5" />,
      dotColor: "bg-red-500",
      bgColor: "bg-red-50 dark:bg-red-950/30",
      titleColor: "text-red-700 dark:text-red-400",
      cardBorder: "border-red-200 dark:border-red-800",
    },
  }[variant] || {
    icon: <Check className="w-5 h-5" />,
    dotColor: "bg-green-500",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    titleColor: "text-green-700 dark:text-green-400",
    cardBorder: "border-green-200 dark:border-green-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        ${config.bgColor} 
        ${config.cardBorder}
        border rounded-xl shadow-lg p-4 
        flex items-start gap-3
        w-full max-w-[400px]
      `}
    >
      {/* Dot + Icon Hybrid */}
      <div className="flex items-center gap-2 flex-shrink-0 pt-0.5">
        <div className={`w-2 h-2 rounded-full ${config.dotColor}`} />
        <div className="text-slate-600 dark:text-slate-300">
          {config.icon}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-0.5">
        <div className={`font-semibold ${config.titleColor} mb-0.5`}>
          Success!
        </div>
        <div className="text-sm text-brand-neutral-dark dark:text-brand-neutral-light leading-relaxed">
          Operation completed successfully
        </div>
      </div>

      {/* Close Button */}
      <button className="text-brand-neutral hover:text-brand-neutral-dark dark:text-brand-neutral-light dark:hover:text-brand-neutral-dark transition-colors flex-shrink-0 p-1 -mr-1 -mt-1">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// Option 6: Border Square (Different Shape)
export const SnackbarOption6 = ({ variant = "success" }: { variant?: string }) => {
  const config = {
    success: {
      icon: <Check className="w-5 h-5" />,
      borderColor: "border-green-500",
      iconColor: "text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950/30",
      titleColor: "text-green-700 dark:text-green-400",
      cardBorder: "border-green-200 dark:border-green-800",
    },
    error: {
      icon: <XCircle className="w-5 h-5" />,
      borderColor: "border-red-500",
      iconColor: "text-red-500",
      bgColor: "bg-red-50 dark:bg-red-950/30",
      titleColor: "text-red-700 dark:text-red-400",
      cardBorder: "border-red-200 dark:border-red-800",
    },
  }[variant] || {
    icon: <Check className="w-5 h-5" />,
    borderColor: "border-green-500",
    iconColor: "text-green-500",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    titleColor: "text-green-700 dark:text-green-400",
    cardBorder: "border-green-200 dark:border-green-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        ${config.bgColor} 
        ${config.cardBorder}
        border rounded-xl shadow-lg p-4 
        flex items-start gap-3
        w-full max-w-[400px]
      `}
    >
      {/* Rounded Square Border */}
      <div className={`
        w-10 h-10 rounded-lg 
        border-2 ${config.borderColor}
        flex items-center justify-center flex-shrink-0
        ${config.iconColor}
      `}>
        {config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-0.5">
        <div className={`font-semibold ${config.titleColor} mb-0.5`}>
          Success!
        </div>
        <div className="text-sm text-brand-neutral-dark dark:text-brand-neutral-light leading-relaxed">
          Operation completed successfully
        </div>
      </div>

      {/* Close Button */}
      <button className="text-brand-neutral hover:text-brand-neutral-dark dark:text-brand-neutral-light dark:hover:text-brand-neutral-dark transition-colors flex-shrink-0 p-1 -mr-1 -mt-1">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// Option 7: Gradient Background
export const SnackbarOption7 = ({ variant = "success" }: { variant?: string }) => {
  const config = {
    success: {
      icon: <Check className="w-5 h-5" />,
      gradientFrom: "from-green-500/20",
      gradientTo: "to-green-500/5",
      iconColor: "text-green-700 dark:text-green-300",
      bgColor: "bg-green-50 dark:bg-green-950/30",
      titleColor: "text-green-700 dark:text-green-400",
      cardBorder: "border-green-200 dark:border-green-800",
    },
    error: {
      icon: <XCircle className="w-5 h-5" />,
      gradientFrom: "from-red-500/20",
      gradientTo: "to-red-500/5",
      iconColor: "text-red-700 dark:text-red-300",
      bgColor: "bg-red-50 dark:bg-red-950/30",
      titleColor: "text-red-700 dark:text-red-400",
      cardBorder: "border-red-200 dark:border-red-800",
    },
  }[variant] || {
    icon: <Check className="w-5 h-5" />,
    gradientFrom: "from-green-500/20",
    gradientTo: "to-green-500/5",
    iconColor: "text-green-700 dark:text-green-300",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    titleColor: "text-green-700 dark:text-green-400",
    cardBorder: "border-green-200 dark:border-green-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        ${config.bgColor} 
        ${config.cardBorder}
        border rounded-xl shadow-lg p-4 
        flex items-start gap-3
        w-full max-w-[400px]
      `}
    >
      {/* Gradient Background */}
      <div className={`
        w-10 h-10 rounded-full 
        bg-gradient-to-br ${config.gradientFrom} ${config.gradientTo}
        flex items-center justify-center flex-shrink-0
        ${config.iconColor}
      `}>
        {config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-0.5">
        <div className={`font-semibold ${config.titleColor} mb-0.5`}>
          Success!
        </div>
        <div className="text-sm text-brand-neutral-dark dark:text-brand-neutral-light leading-relaxed">
          Operation completed successfully
        </div>
      </div>

      {/* Close Button */}
      <button className="text-brand-neutral hover:text-brand-neutral-dark dark:text-brand-neutral-light dark:hover:text-brand-neutral-dark transition-colors flex-shrink-0 p-1 -mr-1 -mt-1">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// Option 8: Icon Color Only (Same BG as notification)
export const SnackbarOption8 = ({ variant = "success" }: { variant?: string }) => {
  const config = {
    success: {
      icon: <Check className="w-5 h-5" />,
      iconColor: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-50 dark:bg-green-950/30",
      titleColor: "text-green-700 dark:text-green-400",
      cardBorder: "border-green-200 dark:border-green-800",
    },
    error: {
      icon: <XCircle className="w-5 h-5" />,
      iconColor: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-50 dark:bg-red-950/30",
      titleColor: "text-red-700 dark:text-red-400",
      cardBorder: "border-red-200 dark:border-red-800",
    },
  }[variant] || {
    icon: <Check className="w-5 h-5" />,
    iconColor: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    titleColor: "text-green-700 dark:text-green-400",
    cardBorder: "border-green-200 dark:border-green-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        ${config.bgColor} 
        ${config.cardBorder}
        border rounded-xl shadow-lg p-4 
        flex items-start gap-3
        w-full max-w-[400px]
      `}
    >
      {/* Same Background as Card */}
      <div className={`
        w-10 h-10 rounded-full 
        ${config.bgColor}
        flex items-center justify-center flex-shrink-0
        ${config.iconColor}
      `}>
        {config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-0.5">
        <div className={`font-semibold ${config.titleColor} mb-0.5`}>
          Success!
        </div>
        <div className="text-sm text-brand-neutral-dark dark:text-brand-neutral-light leading-relaxed">
          Operation completed successfully
        </div>
      </div>

      {/* Close Button */}
      <button className="text-brand-neutral hover:text-brand-neutral-dark dark:text-brand-neutral-light dark:hover:text-brand-neutral-dark transition-colors flex-shrink-0 p-1 -mr-1 -mt-1">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// YOUR REQUEST: Bigger icon, colored border, low opacity bg, colored text like badge
export const SnackbarYourRequest = ({ variant = "success" }: { variant?: string }) => {
  const config = {
    success: {
      icon: <Check className="w-6 h-6" />,
      borderColor: "border-green-500/60",
      iconBg: "bg-green-500/10 dark:bg-green-500/15",
      iconColor: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-50 dark:bg-green-950/30",
      titleColor: "text-green-700 dark:text-green-400",
      cardBorder: "border-green-200 dark:border-green-800",
    },
    error: {
      icon: <XCircle className="w-6 h-6" />,
      borderColor: "border-red-500/60",
      iconBg: "bg-red-500/10 dark:bg-red-500/15",
      iconColor: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-50 dark:bg-red-950/30",
      titleColor: "text-red-700 dark:text-red-400",
      cardBorder: "border-red-200 dark:border-red-800",
    },
  }[variant] || {
    icon: <Check className="w-6 h-6" />,
    borderColor: "border-green-500/60",
    iconBg: "bg-green-500/10 dark:bg-green-500/15",
    iconColor: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    titleColor: "text-green-700 dark:text-green-400",
    cardBorder: "border-green-200 dark:border-green-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        ${config.bgColor} 
        ${config.cardBorder}
        border rounded-xl shadow-lg p-4 
        flex items-start gap-3
        w-full max-w-[400px]
      `}
    >
      {/* Bigger icon, colored border, low opacity bg - badge-like */}
      <div className={`
        w-12 h-12 rounded-full 
        border-2 ${config.borderColor}
        ${config.iconBg}
        flex items-center justify-center flex-shrink-0
        ${config.iconColor}
      `}>
        {config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-1">
        <div className={`font-semibold ${config.titleColor} mb-0.5`}>
          Success!
        </div>
        <div className="text-sm text-brand-neutral-dark dark:text-brand-neutral-light leading-relaxed">
          Operation completed successfully
        </div>
      </div>

      {/* Close Button */}
      <button className="text-brand-neutral hover:text-brand-neutral-dark dark:text-brand-neutral-light dark:hover:text-brand-neutral-dark transition-colors flex-shrink-0 p-1 -mr-1 -mt-1">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// SURPRISE: Left accent bar with minimal icon (Slack/Linear style)
export const SnackbarSurprise = ({ variant = "success" }: { variant?: string }) => {
  const config = {
    success: {
      icon: <Check className="w-5 h-5" />,
      accentColor: "bg-green-500",
      iconColor: "text-green-600 dark:text-green-400",
      bgColor: "bg-white dark:bg-slate-800",
      titleColor: "text-slate-900 dark:text-slate-100",
      borderColor: "border-slate-200 dark:border-slate-700",
    },
    error: {
      icon: <XCircle className="w-5 h-5" />,
      accentColor: "bg-red-500",
      iconColor: "text-red-600 dark:text-red-400",
      bgColor: "bg-white dark:bg-slate-800",
      titleColor: "text-slate-900 dark:text-slate-100",
      borderColor: "border-slate-200 dark:border-slate-700",
    },
  }[variant] || {
    icon: <Check className="w-5 h-5" />,
    accentColor: "bg-green-500",
    iconColor: "text-green-600 dark:text-green-400",
    bgColor: "bg-white dark:bg-slate-800",
    titleColor: "text-slate-900 dark:text-slate-100",
    borderColor: "border-slate-200 dark:border-slate-700",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`
        ${config.bgColor} 
        ${config.borderColor}
        border rounded-xl shadow-lg
        flex items-start
        w-full max-w-[400px]
        overflow-hidden
      `}
    >
      {/* Left Accent Bar */}
      <div className={`w-1 ${config.accentColor} self-stretch flex-shrink-0`} />
      
      <div className="flex items-start gap-3 p-4 flex-1">
        {/* Minimal Icon */}
        <div className={`flex-shrink-0 ${config.iconColor}`}>
          {config.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className={`font-semibold ${config.titleColor} mb-0.5`}>
            Success!
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Operation completed successfully
          </div>
        </div>

        {/* Close Button */}
        <button className="text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors flex-shrink-0 p-1 -mr-1 -mt-1">
          <X className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

// Demo Grid Component
export const SnackbarVariantsShowcase = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-semibold text-brand-neutral-dark dark:text-brand-neutral-light">
          Snackbar Icon Style Options
        </h2>
        <p className="text-brand-neutral dark:text-brand-neutral-light max-w-2xl mx-auto">
          Compare all 8 design options plus your custom request and a surprise design. 
          Each shown with both success and error variants.
        </p>
      </div>

      {/* Option 1 */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="flex items-center gap-2 mb-2">
              <Badge className="bg-brand-primary text-white">Option 1</Badge>
              <span>Outlined Circle</span>
            </h3>
            <p className="text-sm text-brand-neutral">
              Circular border in variant color, no fill. Clean and modern.
            </p>
          </div>
          <Badge variant="outline" className="bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400 border-green-300 dark:border-green-700">
            Recommended
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SnackbarOption1 variant="success" />
          <SnackbarOption1 variant="error" />
        </div>
      </Card>

      {/* Option 2 */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="flex items-center gap-2 mb-2">
              <Badge className="bg-brand-primary text-white">Option 2</Badge>
              <span>No Background (Minimal)</span>
            </h3>
            <p className="text-sm text-brand-neutral">
              Icon only, larger size. Very minimal and Notion-style.
            </p>
          </div>
          <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border-blue-300 dark:border-blue-700">
            Most Subtle
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SnackbarOption2 variant="success" />
          <SnackbarOption2 variant="error" />
        </div>
      </Card>

      {/* Option 3 */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="flex items-center gap-2 mb-2">
            <Badge className="bg-brand-primary text-white">Option 3</Badge>
            <span>Soft Background</span>
          </h3>
          <p className="text-sm text-brand-neutral">
            Subtle background (10-15% opacity) with colored icon. Balanced approach.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SnackbarOption3 variant="success" />
          <SnackbarOption3 variant="error" />
        </div>
      </Card>

      {/* Option 4 */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="flex items-center gap-2 mb-2">
            <Badge className="bg-brand-primary text-white">Option 4</Badge>
            <span>Monochrome/Neutral</span>
          </h3>
          <p className="text-sm text-brand-neutral">
            Neutral gray icon background, color only in title. Enterprise feel.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SnackbarOption4 variant="success" />
          <SnackbarOption4 variant="error" />
        </div>
      </Card>

      {/* Option 5 */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="flex items-center gap-2 mb-2">
            <Badge className="bg-brand-primary text-white">Option 5</Badge>
            <span>Small Dot + Icon (Hybrid)</span>
          </h3>
          <p className="text-sm text-brand-neutral">
            Small colored dot beside neutral icon. Unique and playful.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SnackbarOption5 variant="success" />
          <SnackbarOption5 variant="error" />
        </div>
      </Card>

      {/* Option 6 */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="flex items-center gap-2 mb-2">
            <Badge className="bg-brand-primary text-white">Option 6</Badge>
            <span>Border Square</span>
          </h3>
          <p className="text-sm text-brand-neutral">
            Rounded square outline instead of circle. Different and modern.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SnackbarOption6 variant="success" />
          <SnackbarOption6 variant="error" />
        </div>
      </Card>

      {/* Option 7 */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="flex items-center gap-2 mb-2">
            <Badge className="bg-brand-primary text-white">Option 7</Badge>
            <span>Gradient Background</span>
          </h3>
          <p className="text-sm text-brand-neutral">
            Subtle gradient from variant color. Premium feel.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SnackbarOption7 variant="success" />
          <SnackbarOption7 variant="error" />
        </div>
      </Card>

      {/* Option 8 */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="flex items-center gap-2 mb-2">
            <Badge className="bg-brand-primary text-white">Option 8</Badge>
            <span>Icon Color Only</span>
          </h3>
          <p className="text-sm text-brand-neutral">
            Icon background matches notification. Maximum subtlety.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SnackbarOption8 variant="success" />
          <SnackbarOption8 variant="error" />
        </div>
      </Card>

      {/* Your Request */}
      <Card className="p-6 space-y-4 border-2 border-brand-primary/30 bg-gradient-to-br from-brand-primary/5 to-brand-accent/5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="flex items-center gap-2 mb-2">
              <Badge className="bg-brand-accent text-white">Your Request</Badge>
              <span>Badge-Style Icon</span>
            </h3>
            <p className="text-sm text-brand-neutral">
              Bigger icon (48px), colored border, low opacity background, colored text. Badge-like appearance.
            </p>
          </div>
          <Badge variant="outline" className="bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400 border-purple-300 dark:border-purple-700">
            Custom Request
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SnackbarYourRequest variant="success" />
          <SnackbarYourRequest variant="error" />
        </div>
      </Card>

      {/* Surprise */}
      <Card className="p-6 space-y-4 border-2 border-brand-accent/30 bg-gradient-to-br from-brand-accent/5 to-brand-primary/5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="flex items-center gap-2 mb-2">
              <Badge className="bg-gradient-to-r from-brand-primary to-brand-accent text-white">🎁 Surprise</Badge>
              <span>Left Accent Bar (Slack/Linear Style)</span>
            </h3>
            <p className="text-sm text-brand-neutral">
              Clean white/dark card with colored left accent bar. Minimal icon. Professional and unique.
            </p>
          </div>
          <Badge variant="outline" className="bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-700">
            AI Choice ✨
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SnackbarSurprise variant="success" />
          <SnackbarSurprise variant="error" />
        </div>
      </Card>
    </div>
  );
};
