"use client";
import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface CheckboxProps extends React.ComponentProps<typeof CheckboxPrimitive.Root> {
  // Core functionality
  onChange?: (checked: boolean) => void; // Optional change handler
  defaultChecked?: boolean; // Uncontrolled mode
  indeterminate?: boolean; // Third state (dash instead of check)
  
  // Visual customization
  size?: "sm" | "md" | "lg" | string; // Predefined or custom px value
  color?: "primary" | "secondary" | "success" | "danger" | "warning" | string; // Predefined or hex/rgb
  borderRadius?: "none" | "xs" | "sm" | "md" | "lg" | "full" | string;
  
  // UI enhancements
  label?: string;
  error?: boolean;
  errorText?: string;
  className?: string;
  
  // Animation control
  showRipple?: boolean;
  showGlow?: boolean;
  showPulse?: boolean;
}

// ============================================================================
// CONSTANTS
// ============================================================================

const CHECKMARK_PATH = "M5 13l4 4L19 7";
const INDETERMINATE_PATH = "M6 12h12";

const ANIMATION_CONFIG = {
  RIPPLE_DURATION: 0.3,
  CHECKMARK_DURATION: 0.25,
  SPRING_CONFIG: { stiffness: 300, damping: 15 },
} as const;

const PREDEFINED_SIZES = new Map([
  ['sm', { box: 'size-3', icon: 'size-2.5', stroke: 2, iconScale: 0.8 }],
  ['md', { box: 'size-4', icon: 'size-3.5', stroke: 3, iconScale: 1 }],
  ['lg', { box: 'size-5', icon: 'size-4', stroke: 3, iconScale: 1.2 }]
]);

const PREDEFINED_COLORS = new Map([
  ['primary', { main: 'var(--primary)', light: 'var(--primary)/50' }],
  ['secondary', { main: 'var(--secondary)', light: 'var(--secondary)/50' }],
  ['success', { main: '#16a34a', light: '#4ade80' }],
  ['danger', { main: '#dc2626', light: '#f87171' }],
  ['warning', { main: '#d97706', light: '#fbbf24' }]
]);

const COLOR_CONFIGS = {
  primary: {
    checked: "data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground",
    unchecked: "bg-input-background dark:bg-input/30 border-border",
    hover: "hover:border-primary/50",
    focus: "focus-visible:ring-primary/50",
    ripple: "bg-primary/20",
    glow: "shadow-primary/50",
  },
  secondary: {
    checked: "data-[state=checked]:bg-secondary data-[state=checked]:border-secondary data-[state=checked]:text-secondary-foreground",
    unchecked: "bg-input-background dark:bg-input/30 border-border",
    hover: "hover:border-secondary/50",
    focus: "focus-visible:ring-secondary/50",
    ripple: "bg-secondary/20",
    glow: "shadow-secondary/50",
  },
  success: {
    checked: "data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600 data-[state=checked]:text-white",
    unchecked: "bg-input-background dark:bg-input/30 border-border",
    hover: "hover:border-green-500/50",
    focus: "focus-visible:ring-green-500/50",
    ripple: "bg-green-500/20",
    glow: "shadow-green-500/50",
  },
  danger: {
    checked: "data-[state=checked]:bg-red-600 data-[state=checked]:border-red-600 data-[state=checked]:text-white",
    unchecked: "bg-input-background dark:bg-input/30 border-border",
    hover: "hover:border-red-500/50",
    focus: "focus-visible:ring-red-500/50",
    ripple: "bg-red-500/20",
    glow: "shadow-red-500/50",
  },
  warning: {
    checked: "data-[state=checked]:bg-yellow-600 data-[state=checked]:border-yellow-600 data-[state=checked]:text-white",
    unchecked: "bg-input-background dark:bg-input/30 border-border",
    hover: "hover:border-yellow-500/50",
    focus: "focus-visible:ring-yellow-500/50",
    ripple: "bg-yellow-500/20",
    glow: "shadow-yellow-500/50",
  },
} as const;

const RADIUS_CONFIGS = {
  none: "rounded-none",
  xs: "rounded-xs",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
} as const;

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Get size classes for the checkbox box and icon
 * Supports both predefined sizes and custom pixel values
 */
const getSizeConfig = (size: string) => {
  const predefined = PREDEFINED_SIZES.get(size);
  if (predefined) return predefined;

  // Custom size - calculate icon as 70% of box
  const iconSize = size.includes('px')
    ? `${Math.round(parseInt(size) * 0.7)}px`
    : size.replace(/\d+/, (match) => `${Math.round(parseInt(match) * 0.7)}`);

  return {
    box: `w-[${size}] h-[${size}]`,
    icon: `w-[${iconSize}] h-[${iconSize}]`,
    stroke: 3,
    iconScale: 1
  };
};

/**
 * Generate color classes and CSS custom properties for dynamic color support
 */
const getColorData = (color: string) => {
  const predefined = PREDEFINED_COLORS.get(color);
  if (predefined) {
    return {
      classes: {
        bg: 'bg-[var(--checkbox-main)]',
        border: 'border-[var(--checkbox-main)]',
        hover: 'hover:border-[var(--checkbox-light)]',
        ripple: 'bg-[var(--checkbox-light)]',
        glow: 'bg-[var(--checkbox-light)]'
      },
      styles: {
        '--checkbox-main': predefined.main,
        '--checkbox-light': predefined.light
      } as React.CSSProperties
    };
  }

  // For custom hex values
  const lightColor = createLightVariant(color);
  return {
    classes: {
      bg: 'bg-[var(--checkbox-main)]',
      border: 'border-[var(--checkbox-main)]',
      hover: 'hover:border-[var(--checkbox-light)]',
      ripple: 'bg-[var(--checkbox-light)]',
      glow: 'bg-[var(--checkbox-light)]'
    },
    styles: {
      '--checkbox-main': color,
      '--checkbox-light': lightColor
    } as React.CSSProperties
  };
};

/**
 * Create a lighter/transparent variant of any color format
 */
const createLightVariant = (color: string): string => {
  if (color.includes('rgba') || color.includes('hsla') || color.length === 9) {
    return color;
  }

  if (color.startsWith('#')) {
    const hex = color.length === 4
      ? color.replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3')
      : color;
    return hex + '80';
  }

  if (color.startsWith('rgb(')) {
    return color.replace('rgb(', 'rgba(').replace(')', ', 0.5)');
  }

  if (color.startsWith('hsl(')) {
    return color.replace('hsl(', 'hsla(').replace(')', ', 0.5)');
  }

  return `color-mix(in srgb, ${color} 50%, transparent)`;
};

const getColorConfig = (color: string) => {
  if (color in COLOR_CONFIGS) {
    return COLOR_CONFIGS[color as keyof typeof COLOR_CONFIGS];
  }
  
  return {
    checked: `data-[state=checked]:border-[${color}]`,
    unchecked: "bg-input-background dark:bg-input/30 border-border",
    hover: `hover:border-[${color}]/50`,
    focus: `focus-visible:ring-[${color}]/50`,
    ripple: `bg-[${color}]/20`,
    glow: `shadow-[${color}]/50`,
  };
};

const getRadiusConfig = (borderRadius: string) => {
  if (borderRadius in RADIUS_CONFIGS) {
    return RADIUS_CONFIGS[borderRadius as keyof typeof RADIUS_CONFIGS];
  }
  return `rounded-[${borderRadius}]`;
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({
  className,
  size = "lg",
  color = "success",
  borderRadius = "sm",
  label,
  error = false,
  errorText,
  indeterminate = false,
  showRipple = false,
  showGlow = false,
  showPulse = false,
  onChange,
  checked,
  defaultChecked = false,
  disabled = false,
  ...props
}, ref) => {
  // ============================================================================
  // STATE & DERIVED VALUES
  // ============================================================================
  
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
  const [isClicked, setIsClicked] = React.useState(false);
  const checkboxId = React.useId();

  const isControlled = checked !== undefined;
  const checkedValue = isControlled ? checked : internalChecked;

  // ============================================================================
  // MEMOIZED VALUES
  // ============================================================================
  
  const sizeConfig = React.useMemo(() => getSizeConfig(size), [size]);
  const colorConfig = React.useMemo(() => getColorConfig(color), [color]);
  const radiusConfig = React.useMemo(() => getRadiusConfig(borderRadius), [borderRadius]);
  const colorData = React.useMemo(() => getColorData(color), [color]);

  // ============================================================================
  // EVENT HANDLERS
  // ============================================================================
  
  const handleCheckedChange = React.useCallback((newChecked: boolean) => {
    // Update internal state if uncontrolled
    if (!isControlled) {
      setInternalChecked(newChecked);
    }

    // Trigger ripple effect
    if (showRipple) {
      setIsClicked(true);
      setTimeout(() => setIsClicked(false), ANIMATION_CONFIG.RIPPLE_DURATION * 1000);
    }

    // Call onChange callback if provided
    if (onChange) {
      onChange(newChecked);
    }
  }, [isControlled, onChange, showRipple]);

  const handleClick = React.useCallback(() => {
    if (showRipple) {
      setIsClicked(true);
      setTimeout(() => setIsClicked(false), ANIMATION_CONFIG.RIPPLE_DURATION * 1000);
    }
  }, [showRipple]);

  // ============================================================================
  // RENDER FUNCTIONS
  // ============================================================================
  
  const renderRippleEffect = () =>
    showRipple && (
      <AnimatePresence>
        {isClicked && (
          <motion.div
            className={`absolute inset-0 ${colorConfig.ripple} ${radiusConfig} opacity-30`}
            style={colorData.styles}
            initial={{ scale: 0 }}
            animate={{ scale: 2.5, opacity: 0 }}
            exit={{ scale: 2.5, opacity: 0 }}
            transition={{
              duration: ANIMATION_CONFIG.RIPPLE_DURATION,
              ease: "easeOut",
            }}
          />
        )}
      </AnimatePresence>
    );

  const renderGlowEffect = () =>
    showGlow && (
      <AnimatePresence>
        {(checkedValue || indeterminate) && (
          <motion.div
            className={`absolute inset-0 ${radiusConfig}`}
            style={{
              ...colorData.styles,
              boxShadow: `0 0 6px var(--checkbox-light), 0 0 12px var(--checkbox-light), 0 0 18px var(--checkbox-light)`
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.3, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
    );

  const renderCheckIcon = () => (
    <CheckboxPrimitive.Indicator
      data-slot="checkbox-indicator"
      className="flex items-center justify-center text-current"
    >
      <AnimatePresence mode="wait">
        {(checkedValue || indeterminate) && (
          <motion.div
            key={indeterminate ? "minus" : "check"}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: sizeConfig.iconScale, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{
              duration: ANIMATION_CONFIG.CHECKMARK_DURATION,
              ease: "backOut",
              scale: { type: "spring", ...ANIMATION_CONFIG.SPRING_CONFIG },
            }}
          >
            {indeterminate ? (
              <svg
                className={sizeConfig.icon}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <motion.path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={sizeConfig.stroke}
                  d={INDETERMINATE_PATH}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: ANIMATION_CONFIG.CHECKMARK_DURATION, delay: 0.1 }}
                />
              </svg>
            ) : (
              <svg
                className={sizeConfig.icon}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <motion.path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={sizeConfig.stroke}
                  d={CHECKMARK_PATH}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: ANIMATION_CONFIG.CHECKMARK_DURATION, delay: 0.1 }}
                />
              </svg>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </CheckboxPrimitive.Indicator>
  );

  // ============================================================================
  // BASE CLASSES
  // ============================================================================
  
  const baseClasses = `
    peer border transition-all duration-200 outline-none relative overflow-hidden
    ${sizeConfig.box} ${radiusConfig}
    ${colorConfig.checked} ${colorConfig.unchecked} ${colorConfig.hover} ${colorConfig.focus}
    focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50
    ${error ? "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive" : ""}
    ${showPulse ? "data-[state=checked]:animate-pulse" : ""}
  `.trim();

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div className={`flex items-center gap-2 ${className || ""}`}>
      <div className="relative">
        {showGlow && renderGlowEffect()}
        
        <motion.div
          whileHover={!disabled ? { scale: 1.05 } : {}}
          whileTap={!disabled ? { scale: 0.95 } : {}}
          className="relative"
          animate={showPulse && (checkedValue || indeterminate) ? {
            scale: [1, 1.1, 1],
            transition: { duration: 0.4, times: [0, 0.6, 1] }
          } : {}}
        >
          <CheckboxPrimitive.Root
            ref={ref}
            id={checkboxId}
            data-slot="checkbox"
            className={baseClasses}
            style={colorData.styles}
            onClick={handleClick}
            checked={indeterminate ? "indeterminate" : checkedValue}
            onCheckedChange={handleCheckedChange}
            disabled={disabled}
            aria-checked={indeterminate ? 'mixed' : checkedValue}
            {...(indeterminate ? { "data-indeterminate": true } : {})}
            {...props}
          >
            {renderRippleEffect()}
            {renderCheckIcon()}
          </CheckboxPrimitive.Root>
        </motion.div>
      </div>

      {/* Label */}
      {label && (
        <label
          htmlFor={checkboxId}
          className={`
            text-sm cursor-pointer select-none
            ${error ? "text-destructive" : "text-foreground"}
            ${disabled ? "opacity-50 cursor-not-allowed" : ""}
          `}
        >
          {label}
        </label>
      )}

      {/* Error text */}
      {error && errorText && (
        <span id={`${checkboxId}-error`} className="text-xs text-destructive">
          {errorText}
        </span>
      )}
    </div>
  );
});

Checkbox.displayName = "Checkbox";

export { Checkbox };
