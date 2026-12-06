import React from "react";

interface HuurbakenLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function HuurbakenLogo({
  variant = "dark",
  className = "h-9 w-auto",
}: HuurbakenLogoProps) {
  const primary = variant === "dark" ? "#0F2439" : "#F8F7F4";
  const foundation = variant === "dark" ? "#1E4D3B" : "#C86D51";
  const rayOpacity = variant === "dark" ? "0.18" : "0.26";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 210 48"
      fill="none"
      className={className}
      role="img"
      aria-label="Huurbaken"
    >
      <g>
        <path
          d="M22 14L38 6V22L22 14Z"
          fill="#C86D51"
          fillOpacity={rayOpacity}
        />
        <path
          d="M4 22.5L22 8L40 22.5"
          stroke={primary}
          strokeWidth="3"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M9 20V39H35V20"
          stroke={primary}
          strokeWidth="2.75"
          strokeLinejoin="miter"
        />
        <path d="M18.5 39L20 21H24L25.5 39H18.5Z" fill={primary} />
        <circle cx="22" cy="16.5" r="3" fill="#C86D51" />
        <line
          x1="4"
          y1="39"
          x2="40"
          y2="39"
          stroke={foundation}
          strokeWidth="2.75"
          strokeLinecap="square"
        />
      </g>
      <text
        x="52"
        y="31.5"
        fill={primary}
        fontFamily="var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif"
        fontSize="24"
        fontWeight="700"
        letterSpacing="-0.03em"
      >
        Huurbaken
      </text>
      <circle cx="183" cy="28" r="2.5" fill="#C86D51" />
    </svg>
  );
}
