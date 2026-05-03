"use client";

import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface AvatarProps {
  name: string;
  image?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showRating?: boolean;
  rating?: number;
}

export function Avatar({ name, image, size = "md", className, showRating, rating }: AvatarProps) {
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-base",
    xl: "h-20 w-20 text-xl",
  };

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className={cn("relative inline-flex", className)}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full font-semibold text-white ring-2 ring-border",
          "bg-gradient-to-br from-violet-500 to-blue-600",
          sizes[size]
        )}
      >
        {image ? (
          <img src={image} alt={name} className="h-full w-full rounded-full object-cover" />
        ) : (
          <span>{initials}</span>
        )}
      </div>
      {showRating && rating !== undefined && (
        <div className="absolute -bottom-1 -right-1 flex items-center gap-0.5 rounded-full bg-yellow-500/20 border border-yellow-500/30 px-1 py-0.5">
          <Star className="h-2.5 w-2.5 fill-yellow-400 text-yellow-400" />
          <span className="text-[10px] font-bold text-yellow-400">{rating.toFixed(1)}</span>
        </div>
      )}
    </div>
  );
}
