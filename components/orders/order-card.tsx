"use client";

import { motion } from "framer-motion";
import { Star, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { formatCurrency, formatRelativeTime, getCategoryColor, getCategoryIcon } from "@/lib/utils";
import Link from "next/link";

interface Order {
  id: string;
  status: string;
  createdAt: Date | string;
  request: {
    title: string;
    category: string;
    budget: number;
  };
  provider: { id: string; name: string; rating: number; image?: string | null };
}

interface OrderCardProps {
  order: Order;
  index?: number;
  asProvider?: boolean;
}

const statusMap: Record<string, { variant: "default" | "success" | "warning" | "info" | "destructive" | "outline"; label: string }> = {
  PENDING: { variant: "warning", label: "Pending" },
  ACCEPTED: { variant: "info", label: "Accepted" },
  IN_PROGRESS: { variant: "info", label: "In Progress" },
  COMPLETED: { variant: "success", label: "Completed" },
  CANCELLED: { variant: "destructive", label: "Cancelled" },
};

export function OrderCard({ order, index = 0 }: OrderCardProps) {
  const st = statusMap[order.status] ?? { variant: "outline" as const, label: order.status };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/orders/${order.id}`}>
        <div className="group rounded-2xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-glow transition-all duration-300">
          <div className="flex items-center gap-3">
            {/* Icon */}
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${getCategoryColor(order.request.category)} text-xl flex-shrink-0`}>
              {getCategoryIcon(order.request.category)}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
                {order.request.title}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <Avatar name={order.provider.name} size="sm" />
                <span className="text-xs text-muted-foreground">{order.provider.name}</span>
                <div className="flex items-center gap-0.5 ml-auto">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-muted-foreground">{order.provider.rating}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {formatRelativeTime(order.createdAt)}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-green-400">{formatCurrency(order.request.budget)}</span>
              <Badge variant={st.variant}>{st.label}</Badge>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
