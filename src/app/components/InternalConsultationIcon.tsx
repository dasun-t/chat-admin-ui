import React from "react";
import { motion } from "motion/react";

interface InternalConsultationIconProps {
  size?: number;
  className?: string;
  animated?: boolean;
  animationType?: "rotate" | "pulse" | "glow" | "breathe" | "spin-reverse" | "wobble";
  variant?: "conic" | "conic-smooth" | "conic-vibrant" | "conic-dual" | "conic-triple" | "gradient" | "radial" | "ring";
  style?: "filled" | "outlined";
}

export function InternalConsultationIcon({
  size = 24,
  className = "",
  animated = false,
  animationType = "rotate",
  variant = "conic",
  style = "filled",
}: InternalConsultationIconProps) {
  const iconId = `icon-${variant}-${Math.random().toString(36).substr(2, 9)}`;

  // Animation variants
  const getAnimation = () => {
    if (!animated) return {};

    switch (animationType) {
      case "rotate":
        return {
          animate: { rotate: 360 },
          transition: { duration: 8, repeat: Infinity, ease: "linear" },
        };
      case "spin-reverse":
        return {
          animate: { rotate: -360 },
          transition: { duration: 6, repeat: Infinity, ease: "linear" },
        };
      case "pulse":
        return {
          animate: { scale: [1, 1.1, 1] },
          transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        };
      case "glow":
        return {
          animate: { opacity: [1, 0.7, 1] },
          transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        };
      case "breathe":
        return {
          animate: { scale: [1, 1.05, 1], opacity: [1, 0.85, 1] },
          transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
        };
      case "wobble":
        return {
          animate: { rotate: [0, 5, -5, 0] },
          transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        };
      default:
        return {};
    }
  };

  const strokeWidth = style === "outlined" ? 12 : 0;
  const radius = style === "outlined" ? 38 : 45;

  // Option 1: Angular Gradient Circle (Original - 4 quadrants)
  if (variant === "conic") {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        {...getAnimation()}
      >
        <defs>
          <linearGradient id={`${iconId}-conic1`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00FCDE" />
            <stop offset="100%" stopColor="#27CDF1" />
          </linearGradient>
          <linearGradient id={`${iconId}-conic2`} x1="100%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#27CDF1" />
            <stop offset="100%" stopColor="#BD00FF" />
          </linearGradient>
          <linearGradient id={`${iconId}-conic3`} x1="100%" y1="100%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#BD00FF" />
            <stop offset="100%" stopColor="#8E3AFA" />
          </linearGradient>
          <linearGradient id={`${iconId}-conic4`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#8E3AFA" />
            <stop offset="100%" stopColor="#00FCDE" />
          </linearGradient>
        </defs>

        {style === "filled" ? (
          <>
            <circle cx="50" cy="50" r={radius} fill={`url(#${iconId}-conic1)`} />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill={`url(#${iconId}-conic2)`}
              style={{ mixBlendMode: "screen" }}
              opacity="0.8"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill={`url(#${iconId}-conic3)`}
              style={{ mixBlendMode: "screen" }}
              opacity="0.6"
            />
          </>
        ) : (
          <>
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={`url(#${iconId}-conic1)`}
              strokeWidth={strokeWidth}
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={`url(#${iconId}-conic2)`}
              strokeWidth={strokeWidth}
              fill="none"
              style={{ mixBlendMode: "screen" }}
              opacity="0.8"
            />
          </>
        )}
      </motion.svg>
    );
  }

  // Option 2: Smooth Angular Gradient (8 sections)
  if (variant === "conic-smooth") {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        {...getAnimation()}
      >
        <defs>
          <linearGradient id={`${iconId}-smooth1`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00FCDE" />
            <stop offset="50%" stopColor="#27CDF1" />
            <stop offset="100%" stopColor="#5BABEF" />
          </linearGradient>
          <linearGradient id={`${iconId}-smooth2`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5BABEF" />
            <stop offset="50%" stopColor="#BD00FF" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
          <linearGradient id={`${iconId}-smooth3`} x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="50%" stopColor="#8E3AFA" />
            <stop offset="100%" stopColor="#00FCDE" />
          </linearGradient>
        </defs>

        {style === "filled" ? (
          <>
            <circle cx="50" cy="50" r={radius} fill={`url(#${iconId}-smooth1)`} />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill={`url(#${iconId}-smooth2)`}
              style={{ mixBlendMode: "screen" }}
              opacity="0.7"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill={`url(#${iconId}-smooth3)`}
              style={{ mixBlendMode: "screen" }}
              opacity="0.5"
            />
          </>
        ) : (
          <>
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={`url(#${iconId}-smooth1)`}
              strokeWidth={strokeWidth}
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={`url(#${iconId}-smooth2)`}
              strokeWidth={strokeWidth}
              fill="none"
              style={{ mixBlendMode: "screen" }}
              opacity="0.7"
            />
          </>
        )}
      </motion.svg>
    );
  }

  // Option 3: Vibrant Angular Gradient (High contrast)
  if (variant === "conic-vibrant") {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        {...getAnimation()}
      >
        <defs>
          <linearGradient id={`${iconId}-vibrant1`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00FCDE" />
            <stop offset="100%" stopColor="#BD00FF" />
          </linearGradient>
          <linearGradient id={`${iconId}-vibrant2`} x1="100%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BD00FF" />
            <stop offset="100%" stopColor="#00FCDE" />
          </linearGradient>
          <linearGradient id={`${iconId}-vibrant3`} x1="100%" y1="100%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00FCDE" />
            <stop offset="100%" stopColor="#8E3AFA" />
          </linearGradient>
        </defs>

        {style === "filled" ? (
          <>
            <circle cx="50" cy="50" r={radius} fill={`url(#${iconId}-vibrant1)`} />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill={`url(#${iconId}-vibrant2)`}
              style={{ mixBlendMode: "screen" }}
              opacity="0.9"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill={`url(#${iconId}-vibrant3)`}
              style={{ mixBlendMode: "screen" }}
              opacity="0.7"
            />
          </>
        ) : (
          <>
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={`url(#${iconId}-vibrant1)`}
              strokeWidth={strokeWidth}
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={`url(#${iconId}-vibrant2)`}
              strokeWidth={strokeWidth}
              fill="none"
              style={{ mixBlendMode: "screen" }}
              opacity="0.9"
            />
          </>
        )}
      </motion.svg>
    );
  }

  // Option 4: Dual Angular Gradient
  if (variant === "conic-dual") {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        {...getAnimation()}
      >
        <defs>
          <linearGradient id={`${iconId}-dual1`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00FCDE" />
            <stop offset="50%" stopColor="#27CDF1" />
            <stop offset="100%" stopColor="#BD00FF" />
          </linearGradient>
          <linearGradient id={`${iconId}-dual2`} x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#8E3AFA" />
            <stop offset="50%" stopColor="#BD00FF" />
            <stop offset="100%" stopColor="#27CDF1" />
          </linearGradient>
        </defs>

        {style === "filled" ? (
          <>
            <circle cx="50" cy="50" r={radius} fill={`url(#${iconId}-dual1)`} />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill={`url(#${iconId}-dual2)`}
              style={{ mixBlendMode: "screen" }}
              opacity="0.75"
            />
          </>
        ) : (
          <>
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={`url(#${iconId}-dual1)`}
              strokeWidth={strokeWidth}
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={`url(#${iconId}-dual2)`}
              strokeWidth={strokeWidth}
              fill="none"
              style={{ mixBlendMode: "screen" }}
              opacity="0.75"
            />
          </>
        )}
      </motion.svg>
    );
  }

  // Option 5: Triple Angular Gradient
  if (variant === "conic-triple") {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        {...getAnimation()}
      >
        <defs>
          <linearGradient id={`${iconId}-triple1`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#00FCDE" />
            <stop offset="100%" stopColor="#27CDF1" />
          </linearGradient>
          <linearGradient id={`${iconId}-triple2`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#BD00FF" />
            <stop offset="100%" stopColor="#8E3AFA" />
          </linearGradient>
          <linearGradient id={`${iconId}-triple3`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#27CDF1" />
            <stop offset="100%" stopColor="#BD00FF" />
          </linearGradient>
        </defs>

        {style === "filled" ? (
          <>
            <circle cx="50" cy="50" r={radius} fill={`url(#${iconId}-triple1)`} />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill={`url(#${iconId}-triple2)`}
              style={{ mixBlendMode: "screen" }}
              opacity="0.8"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill={`url(#${iconId}-triple3)`}
              style={{ mixBlendMode: "screen" }}
              opacity="0.6"
            />
          </>
        ) : (
          <>
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={`url(#${iconId}-triple1)`}
              strokeWidth={strokeWidth}
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={`url(#${iconId}-triple2)`}
              strokeWidth={strokeWidth}
              fill="none"
              style={{ mixBlendMode: "screen" }}
              opacity="0.8"
            />
          </>
        )}
      </motion.svg>
    );
  }

  // Fallback: Simple Linear Gradient
  if (variant === "gradient") {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        {...getAnimation()}
      >
        <defs>
          <linearGradient id={`${iconId}-gradient`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00FCDE" />
            <stop offset="33%" stopColor="#27CDF1" />
            <stop offset="66%" stopColor="#BD00FF" />
            <stop offset="100%" stopColor="#8E3AFA" />
          </linearGradient>
        </defs>

        {style === "filled" ? (
          <circle cx="50" cy="50" r={radius} fill={`url(#${iconId}-gradient)`} />
        ) : (
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke={`url(#${iconId}-gradient)`}
            strokeWidth={strokeWidth}
            fill="none"
          />
        )}
      </motion.svg>
    );
  }

  // Radial Gradient
  if (variant === "radial") {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        {...getAnimation()}
      >
        <defs>
          <radialGradient id={`${iconId}-radial`}>
            <stop offset="0%" stopColor="#00FCDE" />
            <stop offset="40%" stopColor="#27CDF1" />
            <stop offset="70%" stopColor="#BD00FF" />
            <stop offset="100%" stopColor="#8E3AFA" />
          </radialGradient>
        </defs>

        {style === "filled" ? (
          <circle cx="50" cy="50" r={radius} fill={`url(#${iconId}-radial)`} />
        ) : (
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke={`url(#${iconId}-radial)`}
            strokeWidth={strokeWidth}
            fill="none"
          />
        )}
      </motion.svg>
    );
  }

  // Gradient Ring
  if (variant === "ring") {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        {...getAnimation()}
      >
        <defs>
          <linearGradient id={`${iconId}-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00FCDE" />
            <stop offset="33%" stopColor="#27CDF1" />
            <stop offset="66%" stopColor="#BD00FF" />
            <stop offset="100%" stopColor="#8E3AFA" />
          </linearGradient>
          <radialGradient id={`${iconId}-inner`}>
            <stop offset="0%" stopColor="#BD00FF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#27CDF1" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="50" cy="50" r={radius} fill={`url(#${iconId}-inner)`} opacity="0.3" />
        <circle
          cx="50"
          cy="50"
          r={38}
          stroke={`url(#${iconId}-ring)`}
          strokeWidth={12}
          fill="none"
        />
      </motion.svg>
    );
  }

  return null;
}
