import React from "react";

interface ArbettoLogoProps {
  variant?: "dark" | "light";
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ArbettoLogo({
  variant = "dark",
  showText = true,
  size = "md",
  className = "",
}: ArbettoLogoProps) {
  const iconSizes = {
    sm: "w-6 h-6",
    md: "w-7 h-7",
    lg: "w-14 h-14",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-[21px]",
    lg: "text-2xl",
  };

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconSizes[size]}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="arbetto-grad-1" x1="4" y1="34" x2="26" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="50%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#5B21B6" />
          </linearGradient>
          <linearGradient id="arbetto-grad-2" x1="16" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="60%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>
        </defs>
        {/* Left swooshing ribbon leg */}
        <path
          d="M5.5 31.5C8.5 23.5 14.5 10.5 18.8 6.8C20.4 5.4 22.8 6.2 22.1 8.4C19.8 15.6 15.2 25.4 11.4 31.8C9.8 34.4 4.4 34.4 5.5 31.5Z"
          fill="url(#arbetto-grad-1)"
        />
        {/* Right overlapping ribbon leg + crossbar */}
        <path
          d="M19.2 7.2C21.2 5.2 24.4 6.2 25.8 9.2L34.2 29.8C35.2 32.2 32.6 34.4 30.2 32.8C27.4 31 24.6 26.8 21.8 24.2C18.8 21.4 15.2 21.8 13.4 23.4C16.2 18.2 18.2 12.2 19.2 7.2Z"
          fill="url(#arbetto-grad-2)"
        />
        {/* Soft highlight */}
        <path
          d="M19.6 8.2C20.8 7 22.8 7.5 23.8 9.6L28.5 20.5C25.5 18.2 21.5 18.2 18.2 19.5C18.9 15.5 19.3 11.5 19.6 8.2Z"
          fill="white"
          fillOpacity="0.22"
        />
      </svg>

      {showText && (
        <span
          className={`font-bold tracking-tight ${textSizes[size]} ${
            variant === "light" ? "text-white" : "text-[#111827]"
          }`}
        >
          Arbetto
        </span>
      )}
    </div>
  );
}

