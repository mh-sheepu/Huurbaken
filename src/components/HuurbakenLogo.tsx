import React from "react";
import Image from "next/image";

interface HuurbakenLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function HuurbakenLogo({
  variant = "dark",
  className = "h-9 w-auto",
}: HuurbakenLogoProps) {
  const src =
    variant === "light"
      ? "/huurbaken-logo-light.png"
      : "/huurbaken-logo.png";

  return (
    <Image
      src={src}
      alt="Huurbaken"
      width={821}
      height={207}
      priority
      className={`${className} object-contain`}
    />
  );
}
