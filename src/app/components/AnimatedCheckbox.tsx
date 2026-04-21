import React, { useState, useCallback, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface AnimatedCheckboxProps {
    // ============================================================================
    // REQUIRED
    // ============================================================================
    onChange: (checked: boolean) => void;  // Required change handler

    // ============================================================================
    // CORE FUNCTIONALITY
    // ============================================================================
    checked?: boolean;                     // Controlled mode
    defaultChecked?: boolean;             // Uncontrolled mode
    disabled?: boolean;                   // Disabled state
    indeterminate?: boolean;              // Third state (dash instead of check)

    // ============================================================================
    // VISUAL CUSTOMIZATION
    // ============================================================================
    size?: 'sm' | 'md' | 'lg' | string;   // Predefined or custom px value
    color?: 'green' | 'blue' | 'purple' | 'red' | string; // Predefined or hex/rgb
    borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | string;

    // ============================================================================
    // UI ENHANCEMENTS
    // ============================================================================
    label?: string;                       // Associated label text
    error?: boolean;                      // Error state styling
    errorText?: string;                   // Error text
    className?: string;                   // Additional CSS classes

    // ============================================================================
    // ANIMATION CONTROL
    // ============================================================================
    showRipple?: boolean;                 // Click ripple effect
    showGlow?: boolean;                   // Selection glow effect
    showPulse?: boolean;                  // Selection pulse animation
}

// ============================================================================
// CONSTANTS
// ============================================================================

const CHECKMARK_PATH = "M5 13l4 4L19 7";
const INDETERMINATE_PATH = "M6 12h12";

const ANIMATION_CONFIG = {
    RIPPLE_DURATION: 0.3,
    CHECKMARK_DURATION: 0.25,
    SPRING_CONFIG: { stiffness: 300, damping: 15 }
} as const;

const PREDEFINED_SIZES = new Map([
    ['sm', { box: 'w-4 h-4', icon: 'w-3 h-3', stroke: 2 }],
    ['md', { box: 'w-6 h-6', icon: 'w-4 h-4', stroke: 3 }],
    ['lg', { box: 'w-8 h-8', icon: 'w-5 h-5', stroke: 3 }]
]);

const PREDEFINED_COLORS = new Map([
    ['green', { main: '#16a34a', light: '#4ade80' }],
    ['blue', { main: '#2563eb', light: '#60a5fa' }],
    ['purple', { main: '#9333ea', light: '#a855f7' }],
    ['red', { main: '#dc2626', light: '#f87171' }]
]);

const PREDEFINED_RADIUS = new Set(['none', 'sm', 'md', 'lg', 'xl', 'full']);

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Get size classes for the checkbox box and icon
 * Supports both predefined sizes and custom pixel values
 */
const getSizeClasses = (size: string) => {
    const predefined = PREDEFINED_SIZES.get(size);
    if (predefined) return predefined;

    // Custom size - calculate icon as 70% of box
    const iconSize = size.includes('px')
        ? `${Math.round(parseInt(size) * 0.7)}px`
        : size.replace(/\d+/, (match) => `${Math.round(parseInt(match) * 0.7)}`);

    return {
        box: `w-[${size}] h-[${size}]`,
        icon: `w-[${iconSize}] h-[${iconSize}]`,
        stroke: 3
    };
};

/**
 * Generate color data with CSS custom properties for dynamic color support
 * Returns both the color values and a flag for whether it's predefined
 */
const getColorData = (color: string) => {
    const predefined = PREDEFINED_COLORS.get(color);
    if (predefined) {
        return {
            main: predefined.main,
            light: predefined.light
        };
    }

    // For custom hex/rgb values, generate light variant
    const lightColor = createLightVariant(color);

    return {
        main: color,
        light: lightColor
    };
};

/**
 * Create a lighter/transparent variant of any color format
 * Handles hex, rgb, rgba, hsl, hsla color formats
 */
const createLightVariant = (color: string): string => {
    // Early return for colors that already have alpha
    if (color.includes('rgba') || color.includes('hsla') || color.length === 9) {
        return color;
    }

    // Handle hex colors (#fff or #ffffff)
    if (color.startsWith('#')) {
        const hex = color.length === 4
            ? color.replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3')
            : color;
        return hex + '80';
    }

    // Handle RGB colors
    if (color.startsWith('rgb(')) {
        return color.replace('rgb(', 'rgba(').replace(')', ', 0.5)');
    }

    // Handle HSL colors
    if (color.startsWith('hsl(')) {
        return color.replace('hsl(', 'hsla(').replace(')', ', 0.5)');
    }

    // Fallback for other formats or CSS color names
    return `color-mix(in srgb, ${color} 50%, transparent)`;
};

/**
 * Get border radius class
 * Supports both predefined values and custom CSS values
 */
const getRadiusClass = (borderRadius: string): string => {
    return PREDEFINED_RADIUS.has(borderRadius)
        ? borderRadius === 'full' ? 'rounded-full' : `rounded-${borderRadius}`
        : `rounded-[${borderRadius}]`;
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

/**
 * AnimatedCheckbox - A fully-featured, accessible checkbox component with smooth animations
 *
 * Features:
 * - Controlled and uncontrolled modes
 * - Indeterminate state support (third state)
 * - Custom sizes, colors (including hex values), and border radius
 * - Smooth animations with Motion
 * - Full accessibility support (WCAG compliant)
 * - Click ripple effects and glow animations
 * - Error state styling
 * - Keyboard navigation support
 * - TypeScript support with comprehensive prop types
 *
 * @example
 * ```tsx
 * // Basic usage
 * <AnimatedCheckbox onChange={(checked) => setChecked(checked)} />
 *
 * // With custom styling
 * <AnimatedCheckbox
 *   color="#ff6b6b"
 *   size="lg"
 *   label="Accept terms"
 *   onChange={handleChange}
 * />
 *
 * // Controlled with error state
 * <AnimatedCheckbox
 *   checked={isChecked}
 *   error={hasError}
 *   onChange={setIsChecked}
 * />
 * ```
 */
const AnimatedCheckbox = React.memo<AnimatedCheckboxProps>(({
    // Required
    onChange,

    // Core functionality
    checked,
    defaultChecked = false,
    disabled = false,
    indeterminate = false,

    // Visual customization
    size = 'md',
    color = 'green',
    borderRadius = 'full',

    // UI enhancements
    label,
    error = false,
    errorText,
    className = '',

    // Animation control
    showRipple = false,
    showGlow = false,
    showPulse = false
}) => {
    // ============================================================================
    // STATE & DERIVED VALUES
    // ============================================================================

    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const [isClicked, setIsClicked] = useState(false);

    const isControlled = checked !== undefined;
    const checkedValue = isControlled ? checked : internalChecked;

    // Generate unique ID for label association
    const checkboxId = useId();

    // ============================================================================
    // MEMOIZED VALUES
    // ============================================================================

    const sizeClasses = React.useMemo(() => getSizeClasses(size), [size]);
    const colorData = React.useMemo(() => getColorData(color), [color]);
    const radiusClass = React.useMemo(() => getRadiusClass(borderRadius), [borderRadius]);

    // ============================================================================
    // EVENT HANDLERS
    // ============================================================================

    /**
     * Handle checkbox toggle with proper state management
     * Supports both controlled and uncontrolled modes
     */
    const handleToggle = useCallback(() => {
        if (disabled) return;

        const newChecked = !checkedValue;

        // Update internal state if uncontrolled
        if (!isControlled) {
            setInternalChecked(newChecked);
        }

        // Trigger ripple effect
        if (showRipple) {
            setIsClicked(true);
            setTimeout(() => setIsClicked(false), ANIMATION_CONFIG.RIPPLE_DURATION * 1000);
        }

        // Call required onChange callback
        onChange(newChecked);
    }, [disabled, checkedValue, isControlled, onChange, showRipple]);

    /**
     * Handle keyboard events for accessibility
     * Supports Space and Enter keys
     */
    const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            handleToggle();
        }
    }, [handleToggle]);

    // ============================================================================
    // RENDER FUNCTIONS
    // ============================================================================

    /**
     * Render animated checkmark or indeterminate icon
     */
    const renderCheckIcon = () => (
        <AnimatePresence mode="wait">
            {(checkedValue || indeterminate) && (
                <motion.svg
                    key="check-icon"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{
                        duration: ANIMATION_CONFIG.CHECKMARK_DURATION,
                        ease: "backOut",
                        scale: { type: "spring", ...ANIMATION_CONFIG.SPRING_CONFIG }
                    }}
                    className={`${sizeClasses.icon} text-white relative z-20`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <motion.path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={sizeClasses.stroke}
                        d={indeterminate ? INDETERMINATE_PATH : CHECKMARK_PATH}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: ANIMATION_CONFIG.CHECKMARK_DURATION, delay: 0.1 }}
                    />
                </motion.svg>
            )}
        </AnimatePresence>
    );

    /**
     * Render click ripple effect animation
     */
    const renderRippleEffect = () => (
        showRipple && (
            <AnimatePresence>
                {isClicked && (
                    <motion.div
                        className={`absolute inset-0 ${radiusClass} opacity-30`}
                        style={{ backgroundColor: colorData.light }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 2.5, opacity: 0 }}
                        exit={{ scale: 2.5, opacity: 0 }}
                        transition={{ duration: ANIMATION_CONFIG.RIPPLE_DURATION, ease: "easeOut" }}
                    />
                )}
            </AnimatePresence>
        )
    );

    /**
     * Render selection glow effect with optional pulse animation
     */
    const renderGlowEffect = () => (
        showGlow && (
            <AnimatePresence>
                {(checkedValue || indeterminate) && (
                    <motion.div
                        className={`absolute inset-0 ${radiusClass}`}
                        style={{
                            boxShadow: `0 0 6px ${colorData.light}, 0 0 12px ${colorData.light}, 0 0 18px ${colorData.light}`
                        }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 0.3, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3 }}
                    />
                )}
            </AnimatePresence>
        )
    );

    // ============================================================================
    // RENDER
    // ============================================================================

    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <label className="flex items-center cursor-pointer group">
                <div className="relative">
                    {/* Hidden native input for accessibility */}
                    <input
                        id={checkboxId}
                        type="checkbox"
                        checked={checkedValue}
                        onChange={handleToggle}
                        onKeyDown={handleKeyDown}
                        disabled={disabled}
                        className="sr-only"
                        aria-label={label}
                        aria-checked={indeterminate ? 'mixed' : checkedValue}
                    />

                    {renderGlowEffect()}

                    {/* Visual checkbox container */}
                    <div className={`relative overflow-hidden ${radiusClass}`}>
                        <motion.div
                            className={`
                                ${sizeClasses.box} ${radiusClass} border-2 flex items-center justify-center 
                                transition-colors duration-200 ease-in-out relative z-10
                                ${(checkedValue || indeterminate)
                                    ? 'shadow-md'
                                    : `bg-white ${error ? 'border-red-500' : 'border-gray-300'} group-hover:shadow-xs`
                                }
                                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                            `}
                            style={(checkedValue || indeterminate) ? {
                                backgroundColor: colorData.main,
                                borderColor: colorData.main
                            } : (!disabled && !error) ? {
                                borderColor: undefined
                            } : undefined}
                            whileHover={!disabled ? { scale: 1.05 } : {}}
                            whileTap={!disabled ? { scale: 0.95 } : {}}
                            animate={showPulse && checkedValue ? {
                                scale: [1, 1.1, 1],
                                transition: { duration: 0.4, times: [0, 0.6, 1] }
                            } : {}}
                        >
                            {renderRippleEffect()}
                            {renderCheckIcon()}
                        </motion.div>
                    </div>
                </div>
            </label>

            {/* Label text */}
            {label && (
                <label
                    htmlFor={checkboxId}
                    className={`
                        text-sm cursor-pointer select-none
                        ${error ? 'text-red-600' : 'text-gray-700'}
                        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                >
                    {label}
                </label>
            )}

            {/* Error text */}
            {error && errorText && (
                <span id={`${checkboxId}-error`} className="text-red-600 text-xs mt-1">
                    {errorText}
                </span>
            )}
        </div>
    );
});

AnimatedCheckbox.displayName = 'AnimatedCheckbox';

export default AnimatedCheckbox;
