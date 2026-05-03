"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Gavel, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatRelativeTime, getCategoryColor, getCategoryIcon } from "@/lib/utils";

interface Request {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  isBidding: boolean;
  status: string;
  location?: string | null;
  createdAt: Date | string;
  createdBy: { id: string; name: string; rating: number };
  bids: Array<{ id: string; price: number; eta: string; provider: { name: string; rating: number }; message?: string | null }>;
}

interface RequestCardProps {
  request: Request;
  showBidCount?: boolean;
  index?: number;
}

export function RequestCard({ request, showBidCount = true, index = 0 }: RequestCardProps) {
  const statusMap: Record<string, { variant: "default" | "success" | "warning" | "info" | "destructive" | "outline"; label: string }> = {
    OPEN: { variant: "success", label: "Open" },
    BIDDING: { variant: "info", label: "Bidding" },
    ACCEPTED: { variant: "default", label: "Accepted" },
    IN_PROGRESS: { variant: "warning", label: "In Progress" },
    COMPLETED: { variant: "success", label: "Done" },
    CANCELLED: { variant: "destructive", label: "Cancelled" },
  };
  const status = statusMap[request.status] ?? { variant: "outline" as const, label: request.status };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/request/${request.id}`}>
        <div className="group rounded-2xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-glow transition-all duration-300">
          <div className="flex items-start gap-3">
            {/* Category Icon */}
            <div
              className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${getCategoryColor(request.category)} text-xl shadow-sm`}
            >
              {getCategoryIcon(request.category)}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-sm leading-snug line-clamp-1 group-hover:text-primary transition-colors">
                  {request.title}
                </h3>
                <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5 group-hover:text-primary transition-colors" />
              </div>

              <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                {request.description}
              </p>

              <div className="mt-2 flex items-center flex-wrap gap-2">
                <Badge variant={status.variant}>{status.label}</Badge>
                {request.isBidding && (
                  <Badge variant="info">
                    <Gavel className="h-2.5 w-2.5 mr-1" />
                    Bidding
                  </Badge>
                )}
                {showBidCount && request.bids.length > 0 && (
                  <span className="text-xs text-muted-foreground">
                    {request.bids.length} bid{request.bids.length !== 1 ? "s" : ""}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span className="line-clamp-1 max-w-[120px]">{request.location ?? "Campus"}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{formatRelativeTime(request.createdAt)}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 font-semibold text-sm">
              <span className="text-green-400">
                {formatCurrency(request.budget)}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
