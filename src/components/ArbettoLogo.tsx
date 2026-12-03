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
    sm: "h-4 w-auto",
    md: "h-[22px] w-auto",
    lg: "h-12 w-auto",
  };

  const textSizes = {
    sm: "text-[15px]",
    md: "text-[21px]",
    lg: "text-2xl",
  };

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <img
        src="/logo-arbetto.svg"
        alt="Arbetto"
        className={`${iconSizes[size]} shrink-0 object-contain`}
      />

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
