import React from "react";
import { motion } from "motion/react";

interface AppLogoProps {
  className?: string;
  size?: number | string;
}

export const AppLogo: React.FC<AppLogoProps> = ({ className = "w-10 h-10", size }) => {
  return (
    <motion.div
      className={`relative inline-block ${className}`}
      style={size ? { width: size, height: size } : undefined}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_15px_rgba(139,92,246,0.25)]"
      >
        <defs>
          {/* N Gradient: Silver white to vibrant deep blue */}
          <linearGradient id="silver-blue-grad" x1="120" y1="130" x2="180" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#E0E7FF" />
            <stop offset="70%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          {/* X Diagonal 1 Gradient: Deep pink to violet */}
          <linearGradient id="purple-pink-grad" x1="215" y1="130" x2="275" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F472B6" />
            <stop offset="50%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>

          {/* X Diagonal 2 Gradient: Vibrant neon cyan to blue */}
          <linearGradient id="cyan-blue-grad" x1="310" y1="130" x2="210" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>

          {/* Orbit Ring Gradient: Cyan to purple to magenta */}
          <linearGradient id="ring-grad" x1="110" y1="180" x2="310" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00F2FE" />
            <stop offset="50%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>

          {/* Star flare radial glow */}
          <radialGradient id="star-flare" cx="315" cy="130" r="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#F472B6" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0C0822" stopOpacity="0" />
          </radialGradient>

          {/* Outer glow filter for holographic neon effect */}
          <filter id="glow-heavy" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glow-light" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Orbit Ring - BACK HALF (gently curves behind the main letters for depth) */}
        <path
          d="M 110,240 Q 200,165 310,205"
          fill="none"
          stroke="url(#ring-grad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* 2. THE "N" EMBLEM */}
        {/* Left Vertical Column of N */}
        <path
          d="M 120,130 L 155,130 L 155,255 L 120,275 Z"
          fill="url(#silver-blue-grad)"
        />
        {/* Inner edge overlay for 3D bevel look */}
        <path
          d="M 120,130 L 132,130 L 132,267 L 120,275 Z"
          fill="#FFFFFF"
          opacity="0.15"
        />
        {/* Diagonal connection bar of N */}
        <path
          d="M 155,130 L 230,265 L 205,280 L 155,190 Z"
          fill="url(#silver-blue-grad)"
        />

        {/* 3. THE "X" EMBLEM - BACK DIAGONAL (Top-Left to Bottom-Right) */}
        <path
          d="M 215,130 L 310,280 L 275,280 L 180,130 Z"
          fill="url(#purple-pink-grad)"
        />

        {/* 4. THE "X" EMBLEM - FRONT DIAGONAL (Bottom-Left to Top-Right - overlaps both N & X back) */}
        <path
          d="M 195,280 L 310,130 L 345,130 L 230,280 Z"
          fill="url(#cyan-blue-grad)"
          filter="url(#glow-light)"
        />
        {/* Highlight strip for that polished glassy sheen */}
        <path
          d="M 195,280 L 205,280 L 320,130 L 310,130 Z"
          fill="#FFFFFF"
          opacity="0.2"
        />

        {/* 5. Orbit Ring - FRONT HALF (curves in front of the letters, establishing the 3D loop) */}
        <motion.path
          d="M 310,205 Q 200,285 110,240"
          fill="none"
          stroke="url(#ring-grad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0.9 }}
          animate={{ pathLength: [0.9, 1, 0.9] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* 6. Orbiting Node / Satellite on the ring (White glowing dot) */}
        <circle
          cx="311"
          cy="214"
          r="5"
          fill="#FFFFFF"
          filter="url(#glow-light)"
          className="animate-pulse"
        />

        {/* 7. Star Sparkle lens-flare at Top-Right tip of X */}
        {/* Star glow radial backing */}
        <circle
          cx="315"
          cy="130"
          r="35"
          fill="url(#star-flare)"
          pointerEvents="none"
          className="animate-pulse"
        />
        {/* Sharp 4-Point Flare Sparkle */}
        <path
          d="M 315,95 Q 315,130 280,130 Q 315,130 315,165 Q 315,130 350,130 Q 315,130 315,95 Z"
          fill="#FFFFFF"
          filter="url(#glow-light)"
        />
        {/* Inner white core star */}
        <path
          d="M 315,115 Q 315,130 300,130 Q 315,130 315,145 Q 315,130 330,130 Q 315,130 315,115 Z"
          fill="#FFFFFF"
        />
      </svg>
    </motion.div>
  );
};
