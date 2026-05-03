"use client";

import { ArrowLeft, Bell } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface TopBarProps {
  title?: string;
  showBack?: boolean;
  showNotif?: boolean;
  className?: string;
  rightAction?: React.ReactNode;
}

export function TopBar({ title, showBack, showNotif = true, className, rightAction }: TopBarProps) {
  const router = useRouter();

  return (
    <header className={cn("sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl", className)}>
      <div className="mx-auto flex h-14 max-w-md items-center justify-between px-4">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={() => router.back()}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border hover:bg-accent transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
          {title && (
            <h1 className="text-base font-semibold">{title}</h1>
          )}
        </div>
        <div className="flex items-center gap-2">
          {rightAction}
          {showNotif && (
            <button className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border hover:bg-accent transition-colors">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
