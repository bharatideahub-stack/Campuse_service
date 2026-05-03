"use client";

import { BottomNav } from "./bottom-nav";
import { cn } from "@/lib/utils";

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
  noNav?: boolean;
  noPadding?: boolean;
}

export function PageShell({ children, className, noNav, noPadding }: PageShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <main
        className={cn(
          "mx-auto max-w-md",
          !noPadding && "px-4",
          !noNav && "pb-24",
          className
        )}
      >
        {children}
      </main>
      {!noNav && <BottomNav />}
    </div>
  );
}
